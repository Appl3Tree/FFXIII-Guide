import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { User } from 'firebase/auth';
import type { FirebaseServices } from '../lib/firebase';
import { firebaseEnabled, GUIDE_SLUG } from '../lib/firebaseConfig';
import {
  applyMissionResultToChecked,
  type MissionResultState,
} from '../lib/routeContext';
import {
  createDefaultState,
  getLocalStorageKey,
  hashPersistedState,
  isSafeStorageKey,
  LOCAL_STORAGE_KEY,
  MAX_CHECKED_KEYS,
  MAX_NOTE_KEYS,
  MAX_NOTE_LENGTH,
  parseAndValidateBackupJson,
  parsePersistedState,
  serializeBackupJson,
} from '../lib/storage';
import {
  GuideSyncEngine,
  type CloudSyncAdapter,
  type ConditionalWriteResult,
} from '../lib/syncEngine';
import type {
  GuidePersistedState,
  GuidePreferences,
  ScopeTag,
  SyncConflict,
  SyncStatus,
} from '../types/guide';

const SYNC_DEBOUNCE_MS = 900;

interface GuideProgressContextValue {
  state: GuidePersistedState;
  user: User | null;
  firebaseEnabled: boolean;
  syncStatus: SyncStatus;
  syncError: string | null;
  conflict: SyncConflict | null;
  isChecked: (id: string) => boolean;
  toggleChecked: (id: string) => void;
  setCheckedMany: (ids: string[], value: boolean) => void;
  setMissionResult: (missionNumber: number, result: MissionResultState) => void;
  setNote: (key: string, text: string) => void;
  updatePreferences: (patch: Partial<GuidePreferences>) => void;
  toggleScope: (scope: ScopeTag) => void;
  resetProgress: () => void;
  exportBackup: () => string;
  importBackup: (rawJson: string) => { checkedCount: number; notesCount: number };
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signInGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  retrySync: () => Promise<void>;
  resolveConflict: (choice: 'local' | 'cloud' | 'merge') => Promise<void>;
  clearSyncError: () => void;
}

const GuideProgressContext = createContext<GuideProgressContextValue | null>(null);

function readScopedLocalState(uid: string | null): GuidePersistedState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const scopedKey = getLocalStorageKey(uid);
    const raw = window.localStorage.getItem(scopedKey);
    if (raw) {
      return parsePersistedState(JSON.parse(raw));
    }
    if (uid === null) {
      const legacy = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (legacy) {
        return parsePersistedState(JSON.parse(legacy));
      }
    }
    return createDefaultState();
  } catch {
    return createDefaultState();
  }
}

function hasScopedLocalRecord(uid: string | null): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(getLocalStorageKey(uid)) !== null;
  } catch {
    return false;
  }
}

function writeScopedLocalState(uid: string | null, next: GuidePersistedState): boolean {
  if (typeof window === 'undefined') return true;
  try {
    window.localStorage.setItem(getLocalStorageKey(uid), JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

function formatAuthError(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const code = String(err.code ?? '');
    switch (code) {
      case 'auth/popup-blocked':
        return 'Sign-in popup was blocked by your browser. Allow popups for this site or use Email/Password sign-in.';
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return 'Google sign-in popup was closed before completing.';
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'Invalid email or password.';
      case 'auth/email-already-in-use':
        return 'Unable to complete registration with that email. Try signing in or resetting your password.';
      case 'auth/weak-password':
        return 'Password must be at least 6 characters.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please wait a moment before trying again.';
      case 'auth/network-request-failed':
        return 'Network error while contacting Firebase. Check your connection and try again.';
      default:
        return `Authentication error (${code}).`;
    }
  }
  return err instanceof Error ? err.message : 'Unexpected authentication error.';
}

async function loadFirebaseServices(): Promise<FirebaseServices | null> {
  if (!firebaseEnabled) return null;
  const mod = await import('../lib/firebase');
  return mod.getFirebaseServices();
}

export function GuideProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GuidePersistedState>(() => readScopedLocalState(null));
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    firebaseEnabled ? 'signed-out' : 'local-only',
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);

  const latestStateRef = useRef<GuidePersistedState>(state);
  const lastExternalHashRef = useRef<string | null>(null);
  const servicesRef = useRef<FirebaseServices | null>(null);
  const debounceTimerRef = useRef<number | null>(null);
  const engineRef = useRef<GuideSyncEngine | null>(null);

  if (!engineRef.current) {
    const adapter: CloudSyncAdapter = {
      readCloud: async (uid: string) => {
        const svc = servicesRef.current ?? (await loadFirebaseServices());
        if (!svc || !firebaseEnabled) return null;
        servicesRef.current = svc;
        const ref = svc.doc(svc.db, 'users', uid, 'guides', GUIDE_SLUG);
        const snap = await svc.getDoc(ref);
        if (!snap.exists()) return null;
        return parsePersistedState(snap.data());
      },
      writeCloudConditional: async (
        uid: string,
        nextState: GuidePersistedState,
        expectedRemoteHash: string | null,
      ): Promise<ConditionalWriteResult> => {
        const svc = servicesRef.current ?? (await loadFirebaseServices());
        if (!svc || !firebaseEnabled) {
          throw new Error('Firebase is not configured.');
        }
        servicesRef.current = svc;
        const ref = svc.doc(svc.db, 'users', uid, 'guides', GUIDE_SLUG);
        const sanitizedNext = parsePersistedState(nextState);
        const nextHash = hashPersistedState(sanitizedNext);

        return svc.runTransaction(svc.db, async (tx) => {
          const snap = await tx.get(ref);
          const remoteState = snap.exists() ? parsePersistedState(snap.data()) : null;
          const remoteHash = remoteState ? hashPersistedState(remoteState) : null;

          if (remoteHash === nextHash) {
            return { status: 'saved', hash: nextHash };
          }
          if (remoteHash !== expectedRemoteHash && remoteState !== null) {
            return { status: 'conflict', remoteState, remoteHash: remoteHash! };
          }

          tx.set(ref, {
            checked: sanitizedNext.checked,
            notes: sanitizedNext.notes,
            preferences: sanitizedNext.preferences,
            guideSlug: GUIDE_SLUG,
            schemaVersion: 2,
            updatedAt: svc.serverTimestamp(),
          });
          return { status: 'saved', hash: nextHash };
        });
      },
      readLocal: readScopedLocalState,
      hasLocalRecord: hasScopedLocalRecord,
      writeLocal: writeScopedLocalState,
    };

    engineRef.current = new GuideSyncEngine(state, adapter, {
      onStateChange: (next) => {
        latestStateRef.current = next;
        setState(next);
      },
      onStatusChange: setSyncStatus,
      onErrorChange: setSyncError,
      onConflictChange: setConflict,
    });
  }

  const applyUserMutation = useCallback(
    (updater: (prev: GuidePersistedState) => GuidePersistedState) => {
      setState((prev) => {
        const next = updater(prev);
        if (next === prev) return prev;
        lastExternalHashRef.current = null;
        latestStateRef.current = next;
        const ok = engineRef.current?.setLocalState(next, true) ?? true;
        if (!ok) {
          setSyncError(
            'Browser storage is full or unavailable — download a backup to keep your progress safe.',
          );
        }
        return next;
      });
    },
    [],
  );

  // Cross-tab LocalStorage sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      const persistUid = engineRef.current?.getPersistUid() ?? null;
      const expectedKey = getLocalStorageKey(persistUid);
      if (e.key !== expectedKey || !e.newValue) return;
      try {
        const external = parsePersistedState(JSON.parse(e.newValue));
        const extHash = hashPersistedState(external);
        if (extHash !== hashPersistedState(latestStateRef.current)) {
          lastExternalHashRef.current = extHash;
          latestStateRef.current = external;
          engineRef.current?.applyExternalStorageState(external);
          setState(external);
        }
      } catch {
        // Ignore corrupted cross-tab value
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Apply light/dark root class synchronously before paint
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (state.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.preferences.theme]);

  const triggerBestEffortFlush = useCallback((): void => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const engine = engineRef.current;
    if (!engine || !firebaseEnabled || !engine.isCloudReady()) return;
    if (hashPersistedState(latestStateRef.current) === engine.getLastSyncedHash()) return;
    void engine.drainCloudWrites();
  }, []);

  // Dynamically load Firebase Auth + Firestore Lite ONLY when firebaseEnabled === true
  useEffect(() => {
    if (!firebaseEnabled) return;
    let disposed = false;
    let unsub: (() => void) | null = null;
    const engine = engineRef.current!;

    void loadFirebaseServices().then((svc) => {
      if (disposed || !svc) return;
      servicesRef.current = svc;

      unsub = svc.onAuthStateChanged(svc.auth, async (nextUser) => {
        if (debounceTimerRef.current !== null) {
          window.clearTimeout(debounceTimerRef.current);
          debounceTimerRef.current = null;
        }
        setUser(nextUser);
        await engine.handleAuthChange(nextUser?.uid ?? null);
      });
    });

    return () => {
      disposed = true;
      engine.dispose();
      unsub?.();
    };
  }, []);

  // Debounced cloud sync (skips follower-tab storage echoes & error-state loops)
  useEffect(() => {
    const engine = engineRef.current;
    if (
      !firebaseEnabled ||
      !user ||
      !engine ||
      !engine.isCloudReady() ||
      conflict ||
      syncStatus === 'error'
    ) {
      return;
    }
    const hash = hashPersistedState(state);
    if (hash === engine.getLastSyncedHash()) return;
    if (lastExternalHashRef.current === hash) return;

    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      void engine.drainCloudWrites();
    }, SYNC_DEBOUNCE_MS);

    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [state, user, conflict, syncStatus]);

  useEffect(() => {
    const handleFlush = () => triggerBestEffortFlush();
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        triggerBestEffortFlush();
      }
    };
    const handleOnline = () => {
      if (firebaseEnabled) {
        void engineRef.current?.retrySync();
      }
    };
    window.addEventListener('pagehide', handleFlush);
    window.addEventListener('online', handleOnline);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pagehide', handleFlush);
      window.removeEventListener('online', handleOnline);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [triggerBestEffortFlush]);

  const isChecked = useCallback(
    (id: string) => Object.prototype.hasOwnProperty.call(state.checked, id),
    [state.checked],
  );

  const toggleChecked = useCallback(
    (id: string) => {
      if (!isSafeStorageKey(id)) return;
      applyUserMutation((prev) => {
        const nextChecked = { ...prev.checked };
        if (Object.prototype.hasOwnProperty.call(nextChecked, id)) {
          delete nextChecked[id];
        } else {
          if (Object.keys(nextChecked).length >= MAX_CHECKED_KEYS) return prev;
          nextChecked[id] = true;
        }
        return { ...prev, checked: nextChecked };
      });
    },
    [applyUserMutation],
  );

  const setCheckedMany = useCallback(
    (ids: string[], value: boolean) => {
      applyUserMutation((prev) => {
        const nextChecked = { ...prev.checked };
        let count = Object.keys(nextChecked).length;
        for (const id of ids) {
          if (!isSafeStorageKey(id)) continue;
          const exists = Object.prototype.hasOwnProperty.call(nextChecked, id);
          if (value && !exists) {
            if (count >= MAX_CHECKED_KEYS) break;
            nextChecked[id] = true;
            count += 1;
          } else if (!value && exists) {
            delete nextChecked[id];
            count -= 1;
          }
        }
        return { ...prev, checked: nextChecked };
      });
    },
    [applyUserMutation],
  );

  const setMissionResult = useCallback(
    (missionNumber: number, result: MissionResultState) => {
      applyUserMutation((prev) => {
        const nextChecked = applyMissionResultToChecked(prev.checked, missionNumber, result);
        return nextChecked === prev.checked ? prev : { ...prev, checked: nextChecked };
      });
    },
    [applyUserMutation],
  );

  const setNote = useCallback(
    (key: string, text: string) => {
      if (!isSafeStorageKey(key)) return;
      applyUserMutation((prev) => {
        const nextNotes = { ...prev.notes };
        if (text.trim().length === 0) {
          delete nextNotes[key];
        } else {
          if (
            !Object.prototype.hasOwnProperty.call(nextNotes, key) &&
            Object.keys(nextNotes).length >= MAX_NOTE_KEYS
          ) {
            return prev;
          }
          nextNotes[key] = text.slice(0, MAX_NOTE_LENGTH);
        }
        return { ...prev, notes: nextNotes };
      });
    },
    [applyUserMutation],
  );

  const updatePreferences = useCallback(
    (patch: Partial<GuidePreferences>) => {
      applyUserMutation((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...patch },
      }));
    },
    [applyUserMutation],
  );

  const toggleScope = useCallback(
    (scope: ScopeTag) => {
      applyUserMutation((prev) => {
        const has = prev.preferences.activeScopes.includes(scope);
        const next = has
          ? prev.preferences.activeScopes.filter((s) => s !== scope)
          : [...prev.preferences.activeScopes, scope];
        if (next.length === 0) return prev;
        return {
          ...prev,
          preferences: { ...prev.preferences, activeScopes: next },
        };
      });
    },
    [applyUserMutation],
  );

  const resetProgress = useCallback(() => {
    applyUserMutation((prev) => {
      const preferences = { ...prev.preferences };
      delete preferences.reviewedCutoffs;
      return { checked: {}, notes: {}, preferences };
    });
  }, [applyUserMutation]);

  const exportBackup = useCallback(
    () => serializeBackupJson(latestStateRef.current, GUIDE_SLUG),
    [],
  );

  const importBackup = useCallback(
    (rawJson: string) => {
      const validated = parseAndValidateBackupJson(rawJson, GUIDE_SLUG);
      applyUserMutation(() => validated);
      return {
        checkedCount: Object.keys(validated.checked).length,
        notesCount: Object.keys(validated.notes).length,
      };
    },
    [applyUserMutation],
  );

  const signInEmail = useCallback(async (email: string, password: string) => {
    const svc = servicesRef.current ?? (await loadFirebaseServices());
    if (!svc) throw new Error('Firebase Auth is not configured.');
    servicesRef.current = svc;
    setSyncError(null);
    try {
      await svc.signInWithEmailAndPassword(svc.auth, email.trim(), password);
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, []);

  const signUpEmail = useCallback(async (email: string, password: string) => {
    const svc = servicesRef.current ?? (await loadFirebaseServices());
    if (!svc) throw new Error('Firebase Auth is not configured.');
    servicesRef.current = svc;
    setSyncError(null);
    try {
      await svc.createUserWithEmailAndPassword(svc.auth, email.trim(), password);
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    const svc = servicesRef.current ?? (await loadFirebaseServices());
    if (!svc) throw new Error('Firebase Auth is not configured.');
    servicesRef.current = svc;
    setSyncError(null);
    try {
      await svc.sendPasswordResetEmail(svc.auth, email.trim());
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, []);

  const signInGoogle = useCallback(async () => {
    const svc = servicesRef.current ?? (await loadFirebaseServices());
    if (!svc) throw new Error('Firebase Google Sign-In is not configured.');
    servicesRef.current = svc;
    setSyncError(null);
    try {
      await svc.signInWithPopup(svc.auth, svc.googleProvider);
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, []);

  const signOut = useCallback(async () => {
    const svc = servicesRef.current ?? (await loadFirebaseServices());
    if (!svc) return;
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const engine = engineRef.current;
    const persistUid = engine?.getPersistUid() ?? null;
    // Always persist latest state to active bucket (including `:guest` during pending guest migration)
    writeScopedLocalState(persistUid, latestStateRef.current);
    // Bounded best-effort cloud flush before sign-out so edits within the 900ms debounce window aren't stranded
    if (
      engine &&
      engine.isCloudReady() &&
      (typeof navigator === 'undefined' || navigator.onLine !== false) &&
      hashPersistedState(latestStateRef.current) !== engine.getLastSyncedHash()
    ) {
      let timerId: number | null = null;
      const deadline = new Promise<void>((resolve) => {
        timerId = window.setTimeout(resolve, 2500);
      });
      try {
        await Promise.race([engine.drainCloudWrites(), deadline]);
      } finally {
        if (timerId !== null) window.clearTimeout(timerId);
      }
    }
    await svc.signOut(svc.auth);
  }, []);

  const retrySync = useCallback(async () => {
    if (!firebaseEnabled) return;
    await engineRef.current?.retrySync();
  }, []);

  const resolveConflict = useCallback(async (choice: 'local' | 'cloud' | 'merge') => {
    await engineRef.current?.resolveConflict(choice);
  }, []);

  const clearSyncError = useCallback(() => setSyncError(null), []);

  const value = useMemo<GuideProgressContextValue>(
    () => ({
      state,
      user,
      firebaseEnabled,
      syncStatus,
      syncError,
      conflict,
      isChecked,
      toggleChecked,
      setCheckedMany,
      setMissionResult,
      setNote,
      updatePreferences,
      toggleScope,
      resetProgress,
      exportBackup,
      importBackup,
      signInEmail,
      signUpEmail,
      resetPassword,
      signInGoogle,
      signOut,
      retrySync,
      resolveConflict,
      clearSyncError,
    }),
    [
      state,
      user,
      syncStatus,
      syncError,
      conflict,
      isChecked,
      toggleChecked,
      setCheckedMany,
      setMissionResult,
      setNote,
      updatePreferences,
      toggleScope,
      resetProgress,
      exportBackup,
      importBackup,
      signInEmail,
      signUpEmail,
      resetPassword,
      signInGoogle,
      signOut,
      retrySync,
      resolveConflict,
      clearSyncError,
    ],
  );

  return (
    <GuideProgressContext.Provider value={value}>
      {children}
    </GuideProgressContext.Provider>
  );
}

export function useGuideProgress(): GuideProgressContextValue {
  const ctx = useContext(GuideProgressContext);
  if (!ctx) {
    throw new Error('useGuideProgress must be used inside GuideProgressProvider');
  }
  return ctx;
}
