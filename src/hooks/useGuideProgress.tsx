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
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, firebaseEnabled, googleProvider, GUIDE_SLUG } from '../lib/firebase';
import {
  buildSyncConflict,
  createDefaultState,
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
  resolveConflict: (choice: 'local' | 'cloud' | 'merge') => Promise<void>;
  clearSyncError: () => void;
}

const GuideProgressContext = createContext<GuideProgressContextValue | null>(null);

function readLocalState(): GuidePersistedState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return createDefaultState();
    return parsePersistedState(JSON.parse(raw));
  } catch {
    return createDefaultState();
  }
}

function writeLocalState(next: GuidePersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage quota or restricted privacy mode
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
        return 'An account with that email already exists. Try signing in instead.';
      case 'auth/weak-password':
        return 'Password must be at least 6 characters.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please wait a moment before trying again.';
      case 'auth/network-request-failed':
        return 'Network error while contacting Firebase. Your progress remains safely saved locally.';
      default:
        return `Authentication error (${code}).`;
    }
  }
  return err instanceof Error ? err.message : 'Unexpected authentication error.';
}

export function GuideProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GuidePersistedState>(() => readLocalState());
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    firebaseEnabled ? 'signed-out' : 'local-only',
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);

  const latestStateRef = useRef<GuidePersistedState>(state);
  const userRef = useRef<User | null>(null);
  const cloudReadyRef = useRef<boolean>(false);
  const lastSyncedHashRef = useRef<string | null>(null);
  const authGenRef = useRef<number>(0);
  const debounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    latestStateRef.current = state;
    writeLocalState(state);
  }, [state]);

  // Apply light/dark root class cleanly
  useEffect(() => {
    const root = document.documentElement;
    if (state.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.preferences.theme]);

  const writeCloudDoc = useCallback(
    async (uid: string, payload: GuidePersistedState): Promise<void> => {
      if (!db || !firebaseEnabled) return;
      const hash = hashPersistedState(payload);
      setSyncStatus('saving');
      setSyncError(null);
      try {
        const ref = doc(db, 'users', uid, 'guides', GUIDE_SLUG);
        await setDoc(ref, {
          checked: payload.checked,
          notes: payload.notes,
          preferences: payload.preferences,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          updatedAt: serverTimestamp(),
        });
        lastSyncedHashRef.current = hash;
        setSyncStatus('saved');
      } catch (err) {
        setSyncStatus('error');
        setSyncError(
          err instanceof Error ? err.message : 'Failed to sync progress to cloud.',
        );
      }
    },
    [],
  );

  const flushPendingWrite = useCallback(async (): Promise<void> => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const activeUser = userRef.current;
    if (!activeUser || !cloudReadyRef.current || !firebaseEnabled) return;
    const current = latestStateRef.current;
    const hash = hashPersistedState(current);
    if (hash === lastSyncedHashRef.current) return;
    await writeCloudDoc(activeUser.uid, current);
  }, [writeCloudDoc]);

  // Auth listener with stale-generation guard and fresh local snapshot after getDoc
  useEffect(() => {
    if (!firebaseEnabled || !auth || !db) return;
    const firestore = db;

    const unsub = onAuthStateChanged(auth, async (nextUser) => {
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
        lastSyncedHashRef.current = null;
        setSyncStatus('signed-out');
        return;
      }

      cloudReadyRef.current = false;
      setSyncStatus('loading-cloud');

      try {
        const ref = doc(firestore, 'users', nextUser.uid, 'guides', GUIDE_SLUG);
        const snap = await getDoc(ref);
        if (gen !== authGenRef.current) return; // stale auth event

        // Re-read fresh local state AFTER getDoc so in-flight toggles are never dropped
        const localNow = latestStateRef.current;
        const localHas = hasMeaningfulProgress(localNow);

        if (!snap.exists()) {
          cloudReadyRef.current = true;
          if (localHas) {
            await writeCloudDoc(nextUser.uid, localNow);
          } else {
            lastSyncedHashRef.current = hashPersistedState(localNow);
            setSyncStatus('saved');
          }
          return;
        }

        const rawCloud = snap.data();
        const cloudState = parsePersistedState(rawCloud);
        const cloudHas = hasMeaningfulProgress(cloudState);

        if (!localHas && cloudHas) {
          lastSyncedHashRef.current = hashPersistedState(cloudState);
          cloudReadyRef.current = true;
          setState(cloudState);
          setSyncStatus('saved');
          return;
        }

        if (localHas && !cloudHas) {
          cloudReadyRef.current = true;
          await writeCloudDoc(nextUser.uid, localNow);
          return;
        }

        if (isSameProgress(localNow, cloudState)) {
          lastSyncedHashRef.current = hashPersistedState(localNow);
          cloudReadyRef.current = true;
          setSyncStatus('saved');
          return;
        }

        // Real conflict — hold cloudReady false until user resolves
        setConflict(buildSyncConflict(localNow, cloudState));
        setSyncStatus('conflict');
      } catch (err) {
        if (gen !== authGenRef.current) return;
        setSyncStatus('error');
        setSyncError(
          err instanceof Error
            ? err.message
            : 'Could not load cloud save. Working locally.',
        );
      }
    });

    return () => {
      authGenRef.current += 1;
      unsub();
    };
  }, [writeCloudDoc]);

  // Debounced cloud sync — skips write if hash matches lastSyncedHashRef
  useEffect(() => {
    if (!firebaseEnabled || !user || !cloudReadyRef.current || conflict) return;
    const hash = hashPersistedState(state);
    if (hash === lastSyncedHashRef.current) return;

    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      const activeUser = userRef.current;
      if (!activeUser || !cloudReadyRef.current) return;
      void writeCloudDoc(activeUser.uid, latestStateRef.current);
    }, SYNC_DEBOUNCE_MS);

    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [state, user, conflict, writeCloudDoc]);

  // Flush on pagehide / visibilitychange hidden
  useEffect(() => {
    const handleFlush = () => {
      void flushPendingWrite();
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        void flushPendingWrite();
      }
    };
    window.addEventListener('pagehide', handleFlush);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pagehide', handleFlush);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [flushPendingWrite]);

  const isChecked = useCallback(
    (id: string) => Boolean(state.checked[id]),
    [state.checked],
  );

  const toggleChecked = useCallback((id: string) => {
    setState((prev) => {
      const nextChecked = { ...prev.checked };
      if (nextChecked[id]) {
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
      if (next.length === 0) return prev; // Keep at least one scope active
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
    if (!auth) throw new Error('Firebase Auth is not configured.');
    setSyncError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, []);

  const signUpEmail = useCallback(async (email: string, password: string) => {
    if (!auth) throw new Error('Firebase Auth is not configured.');
    setSyncError(null);
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    if (!auth) throw new Error('Firebase Auth is not configured.');
    setSyncError(null);
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, []);

  const signInGoogle = useCallback(async () => {
    if (!auth || !googleProvider) {
      throw new Error('Firebase Google Sign-In is not configured.');
    }
    setSyncError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!auth) return;
    await flushPendingWrite();
    await firebaseSignOut(auth);
  }, [flushPendingWrite]);

  const resolveConflict = useCallback(
    async (choice: 'local' | 'cloud' | 'merge') => {
      if (!conflict || !userRef.current) return;
      const uid = userRef.current.uid;
      const chosen =
        choice === 'local'
          ? conflict.local
          : choice === 'cloud'
            ? conflict.cloud
            : conflict.merged;

      setConflict(null);
      cloudReadyRef.current = true;

      if (choice === 'cloud') {
        lastSyncedHashRef.current = hashPersistedState(chosen);
        setState(chosen);
        setSyncStatus('saved');
      } else {
        setState(chosen);
        await writeCloudDoc(uid, chosen);
      }
    },
    [conflict, writeCloudDoc],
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
