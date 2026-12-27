import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { User } from 'firebase/auth';
import type { FirebaseServices } from '../lib/firebase';
import { firebaseEnabled, GUIDE_SLUG } from '../lib/firebaseConfig';
import {
  buildSyncConflict,
  createDefaultState,
  getLocalStorageKey,
  hashPersistedState,
  hasMeaningfulProgress,
  isSameProgress,
  LOCAL_STORAGE_KEY,
  parseAndValidateBackupJson,
  parsePersistedState,
  serializeBackupJson,
} from '../lib/storage';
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
  // Intentional code-split: avoids loading Firebase SDK in Local-Only Mode when VITE_FIREBASE_* is unset.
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
  const activeUidRef = useRef<string | null>(null);
  const userRef = useRef<User | null>(null);
  const servicesRef = useRef<FirebaseServices | null>(null);
  const cloudReadyRef = useRef<boolean>(false);
  const lastAckHashRef = useRef<string | null>(null);
  const writeInFlightRef = useRef<boolean>(false);
  const authGenRef = useRef<number>(0);
  const conflictOwnerGenRef = useRef<number>(0);
  const debounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    latestStateRef.current = state;
    const ok = writeScopedLocalState(activeUidRef.current, state);
    if (!ok) {
      setSyncError(
        'Browser LocalStorage is unavailable or full; export a JSON backup to avoid data loss.',
      );
    }
  }, [state]);

  // Cross-tab LocalStorage sync (P1-10)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      const expectedKey = getLocalStorageKey(activeUidRef.current);
      if (e.key !== expectedKey || !e.newValue) return;
      try {
        const external = parsePersistedState(JSON.parse(e.newValue));
        if (hashPersistedState(external) !== hashPersistedState(latestStateRef.current)) {
          latestStateRef.current = external;
          setState(external);
        }
      } catch {
        // Ignore corrupted cross-tab value
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Apply light/dark root class cleanly
  useEffect(() => {
    const root = document.documentElement;
    if (state.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.preferences.theme]);

  const drainCloudWrites = useCallback(async (uid: string, gen: number): Promise<void> => {
    const svc = servicesRef.current ?? (await loadFirebaseServices());
    if (!svc || !firebaseEnabled) return;
    servicesRef.current = svc;
    if (writeInFlightRef.current) return;
    writeInFlightRef.current = true;
    try {
      while (gen === authGenRef.current && userRef.current?.uid === uid && cloudReadyRef.current) {
        const snapshot = latestStateRef.current;
        const hash = hashPersistedState(snapshot);
        if (hash === lastAckHashRef.current) {
          setSyncStatus('saved');
          break;
        }
        setSyncStatus('saving');
        setSyncError(null);
        try {
          const ref = svc.doc(svc.db, 'users', uid, 'guides', GUIDE_SLUG);
          await svc.setDoc(ref, {
            checked: snapshot.checked,
            notes: snapshot.notes,
            preferences: snapshot.preferences,
            guideSlug: GUIDE_SLUG,
            schemaVersion: 2,
            updatedAt: svc.serverTimestamp(),
          });
          if (gen !== authGenRef.current || userRef.current?.uid !== uid) break;
          lastAckHashRef.current = hash;
          if (hashPersistedState(latestStateRef.current) === hash) {
            setSyncStatus('saved');
            break;
          }
        } catch (err) {
          if (gen !== authGenRef.current || userRef.current?.uid !== uid) break;
          setSyncStatus('error');
          setSyncError(
            err instanceof Error ? err.message : 'Failed to sync progress to cloud.',
          );
          break;
        }
      }
    } finally {
      writeInFlightRef.current = false;
    }
  }, []);

  const triggerBestEffortFlush = useCallback((): void => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const activeUser = userRef.current;
    if (!activeUser || !cloudReadyRef.current || !firebaseEnabled) return;
    const hash = hashPersistedState(latestStateRef.current);
    if (hash === lastAckHashRef.current) return;
    void drainCloudWrites(activeUser.uid, authGenRef.current);
  }, [drainCloudWrites]);

  // Dynamically load Firebase Auth + Firestore Lite ONLY when firebaseEnabled === true (P5-1)
  useEffect(() => {
    if (!firebaseEnabled) return;
    let disposed = false;
    let unsub: (() => void) | null = null;

    void loadFirebaseServices().then((svc) => {
      if (disposed || !svc) return;
      servicesRef.current = svc;

      unsub = svc.onAuthStateChanged(svc.auth, async (nextUser) => {
        const gen = ++authGenRef.current;
        userRef.current = nextUser;
        setUser(nextUser);
        setSyncError(null);
        setConflict(null);

        if (debounceTimerRef.current !== null) {
          window.clearTimeout(debounceTimerRef.current);
          debounceTimerRef.current = null;
        }

        if (!nextUser) {
          cloudReadyRef.current = false;
          lastAckHashRef.current = null;
          activeUidRef.current = null;
          const guestState = readScopedLocalState(null);
          latestStateRef.current = guestState;
          setState(guestState);
          setSyncStatus('signed-out');
          return;
        }

        const prevUid = activeUidRef.current;
        const guestSnapshot =
          prevUid === null ? latestStateRef.current : createDefaultState();
        const uidCachedState = readScopedLocalState(nextUser.uid);

        activeUidRef.current = nextUser.uid;
        const localCandidate = hasMeaningfulProgress(uidCachedState)
          ? uidCachedState
          : guestSnapshot;
        latestStateRef.current = localCandidate;
        setState(localCandidate);

        cloudReadyRef.current = false;
        setSyncStatus('loading-cloud');

        try {
          const ref = svc.doc(svc.db, 'users', nextUser.uid, 'guides', GUIDE_SLUG);
          const snap = await svc.getDoc(ref);
          if (gen !== authGenRef.current) return;

          const localNow = latestStateRef.current;
          const localHas = hasMeaningfulProgress(localNow);

          if (!snap.exists()) {
            if (localHas && prevUid === null && !hasMeaningfulProgress(uidCachedState)) {
              conflictOwnerGenRef.current = gen;
              setConflict(buildSyncConflict(localNow, createDefaultState()));
              setSyncStatus('conflict');
              return;
            }
            cloudReadyRef.current = true;
            if (localHas) {
              await drainCloudWrites(nextUser.uid, gen);
            } else {
              lastAckHashRef.current = hashPersistedState(localNow);
              setSyncStatus('saved');
            }
            return;
          }

          const cloudState = parsePersistedState(snap.data());
          const cloudHas = hasMeaningfulProgress(cloudState);

          if (!localHas && cloudHas) {
            lastAckHashRef.current = hashPersistedState(cloudState);
            cloudReadyRef.current = true;
            latestStateRef.current = cloudState;
            setState(cloudState);
            setSyncStatus('saved');
            return;
          }

          if (isSameProgress(localNow, cloudState)) {
            const adopted = !localHas ? cloudState : localNow;
            lastAckHashRef.current = hashPersistedState(adopted);
            cloudReadyRef.current = true;
            if (!localHas) {
              latestStateRef.current = adopted;
              setState(adopted);
            }
            setSyncStatus('saved');
            return;
          }

          conflictOwnerGenRef.current = gen;
          setConflict(buildSyncConflict(localNow, cloudState));
          setSyncStatus('conflict');
        } catch (err) {
          if (gen !== authGenRef.current) return;
          setSyncStatus('error');
          setSyncError(
            err instanceof Error
              ? err.message
              : 'Could not load cloud save. Working with cached local state.',
          );
        }
      });
    });

    return () => {
      disposed = true;
      authGenRef.current += 1;
      unsub?.();
    };
  }, [drainCloudWrites]);

  // Debounced cloud sync
  useEffect(() => {
    if (!firebaseEnabled || !user || !cloudReadyRef.current || conflict) return;
    const hash = hashPersistedState(state);
    if (hash === lastAckHashRef.current && !writeInFlightRef.current) return;

    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    const gen = authGenRef.current;
    const uid = user.uid;
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      void drainCloudWrites(uid, gen);
    }, SYNC_DEBOUNCE_MS);

    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [state, user, conflict, drainCloudWrites]);

  useEffect(() => {
    const handleFlush = () => triggerBestEffortFlush();
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        triggerBestEffortFlush();
      }
    };
    window.addEventListener('pagehide', handleFlush);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pagehide', handleFlush);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [triggerBestEffortFlush]);

  const isChecked = useCallback(
    (id: string) => Object.prototype.hasOwnProperty.call(state.checked, id),
    [state.checked],
  );

  const toggleChecked = useCallback((id: string) => {
    setState((prev) => {
      const nextChecked = { ...prev.checked };
      if (Object.prototype.hasOwnProperty.call(nextChecked, id)) {
        delete nextChecked[id];
      } else {
        nextChecked[id] = true;
      }
      return { ...prev, checked: nextChecked };
    });
  }, []);

  const setCheckedMany = useCallback((ids: string[], value: boolean) => {
    setState((prev) => {
      const nextChecked = { ...prev.checked };
      for (const id of ids) {
        if (value) {
          nextChecked[id] = true;
        } else {
          delete nextChecked[id];
        }
      }
      return { ...prev, checked: nextChecked };
    });
  }, []);

  const setNote = useCallback((key: string, text: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (text.trim().length === 0) {
        delete nextNotes[key];
      } else {
        nextNotes[key] = text.slice(0, 4000);
      }
      return { ...prev, notes: nextNotes };
    });
  }, []);

  const updatePreferences = useCallback((patch: Partial<GuidePreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  }, []);

  const toggleScope = useCallback((scope: ScopeTag) => {
    setState((prev) => {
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
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      checked: {},
      notes: {},
      preferences: prev.preferences,
    }));
  }, []);

  const exportBackup = useCallback(
    () => serializeBackupJson(latestStateRef.current, GUIDE_SLUG),
    [],
  );

  const importBackup = useCallback((rawJson: string) => {
    const validated = parseAndValidateBackupJson(rawJson, GUIDE_SLUG);
    setState(validated);
    return {
      checkedCount: Object.keys(validated.checked).length,
      notesCount: Object.keys(validated.notes).length,
    };
  }, []);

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
    if (activeUidRef.current) {
      writeScopedLocalState(activeUidRef.current, latestStateRef.current);
    }
    await svc.signOut(svc.auth);
  }, []);

  const retrySync = useCallback(async () => {
    const activeUser = userRef.current;
    if (!activeUser || !firebaseEnabled) return;
    cloudReadyRef.current = true;
    await drainCloudWrites(activeUser.uid, authGenRef.current);
  }, [drainCloudWrites]);

  const resolveConflict = useCallback(
    async (choice: 'local' | 'cloud' | 'merge') => {
      if (!conflict || !userRef.current) return;
      if (conflictOwnerGenRef.current !== authGenRef.current) {
        setConflict(null);
        return;
      }
      const uid = userRef.current.uid;
      const gen = authGenRef.current;
      const chosen =
        choice === 'local'
          ? conflict.local
          : choice === 'cloud'
            ? conflict.cloud
            : conflict.merged;

      setConflict(null);
      cloudReadyRef.current = true;
      latestStateRef.current = chosen;

      if (choice === 'cloud') {
        lastAckHashRef.current = hashPersistedState(chosen);
        setState(chosen);
        setSyncStatus('saved');
      } else {
        setState(chosen);
        await drainCloudWrites(uid, gen);
      }
    },
    [conflict, drainCloudWrites],
  );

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
