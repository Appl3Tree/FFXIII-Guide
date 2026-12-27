import { useEffect, useState, type FormEvent } from 'react';
import { Cloud, CloudOff, KeyRound, LogIn, LogOut, Mail, ShieldCheck, UserPlus } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { ModalShell } from './ModalShell';

interface AuthSyncModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthSyncModal({ open, onClose }: AuthSyncModalProps) {
  const {
    user,
    firebaseEnabled,
    syncStatus,
    syncError,
    signInEmail,
    signUpEmail,
    resetPassword,
    signInGoogle,
    signOut,
    retrySync,
    clearSyncError,
  } = useGuideProgress();

  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  // P4-01: Always scrub credentials on close or account transition
  useEffect(() => {
    if (!open || user) {
      setPassword('');
      setLocalError(null);
      setFeedback(null);
    }
    if (!open) {
      setEmail('');
    }
  }, [open, user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setFeedback(null);
    clearSyncError();

    if (!email.trim()) {
      setLocalError('Please enter your email address.');
      return;
    }
    if (mode !== 'reset' && password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'signin') {
        await signInEmail(email, password);
        setPassword('');
        setEmail('');
        onClose();
      } else if (mode === 'signup') {
        await signUpEmail(email, password);
        setPassword('');
        setEmail('');
        onClose();
      } else {
        await resetPassword(email);
        setFeedback('If an account exists for that email, a reset link has been sent.');
      }
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setLocalError(null);
    setFeedback(null);
    clearSyncError();
    setBusy(true);
    try {
      await signInGoogle();
      onClose();
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Google Sign-In failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setLocalError(null);
    setBusy(true);
    try {
      await signOut();
      setEmail('');
      setPassword('');
      onClose();
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Sign-out failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="auth-sync-modal-title"
      title="Cloud Sync & Account"
      subtitle="Sync your 100% progress across devices via Firebase, or play seamlessly offline."
    >
      {!firebaseEnabled ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4">
            <CloudOff className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-slate-900 dark:text-cyan-100">
                Running in Local-Only Mode
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Firebase environment variables (<code className="font-mono text-xs">VITE_FIREBASE_*</code>) are not configured for this build. Every checklist toggle, spoiler preference, and scratchpad note is automatically saved to your browser&apos;s LocalStorage.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Use <strong>Backup / Restore JSON</strong> in the header anytime to move saves between devices.
              </p>
            </div>
          </div>
        </div>
      ) : user ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4">
            <div className="flex items-center gap-3 min-w-0">
              <Cloud className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-900 dark:text-emerald-100">
                  {user.email ?? user.displayName ?? 'Signed-in Player'}
                </p>
                <p className="font-mono text-xs text-slate-600 dark:text-slate-300">
                  Status: {syncStatus} · Path: /users/…/guides/ff13
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={handleSignOut}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 text-sm font-semibold text-rose-800 transition hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-200"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out
            </button>
          </div>
          {(localError || syncError) && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-900 dark:text-rose-200"
            >
              <span>{localError ?? syncError}</span>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setBusy(true);
                  void retrySync().finally(() => setBusy(false));
                }}
                className="rounded bg-cyan-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-cyan-800 disabled:opacity-50"
              >
                {busy ? 'Retrying…' : 'Retry Sync'}
              </button>
            </div>
          )}
          <p className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 text-cyan-500 shrink-0" aria-hidden="true" />
            Firestore security rules isolate your save strictly to your authenticated UID.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <button
            type="button"
            disabled={busy}
            onClick={handleGoogle}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 font-semibold text-slate-900 transition hover:bg-cyan-500/25 disabled:opacity-50 dark:text-cyan-100"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Continue with Google
          </button>

          <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <span className="h-px flex-1 bg-cyan-500/20" />
            <span>or email</span>
            <span className="h-px flex-1 bg-cyan-500/20" />
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Email authentication mode">
            {(
              [
                { id: 'signin', label: 'Sign In', icon: LogIn },
                { id: 'signup', label: 'Create Account', icon: UserPlus },
                { id: 'reset', label: 'Reset Password', icon: KeyRound },
              ] as const
            ).map((tab, idx, arr) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`auth-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls="auth-tabpanel"
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      const nextIdx =
                        e.key === 'ArrowRight'
                          ? (idx + 1) % arr.length
                          : (idx - 1 + arr.length) % arr.length;
                      const nextTab = arr[nextIdx]!;
                      setMode(nextTab.id);
                      setPassword('');
                      setLocalError(null);
                      setFeedback(null);
                      document.getElementById(`auth-tab-${nextTab.id}`)?.focus();
                    }
                  }}
                  onClick={() => {
                    setMode(tab.id);
                    setPassword('');
                    setLocalError(null);
                    setFeedback(null);
                  }}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/20 text-slate-900 dark:text-cyan-100'
                      : 'border-cyan-500/20 text-slate-600 hover:bg-cyan-500/10 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <form
            id="auth-tabpanel"
            role="tabpanel"
            aria-labelledby={`auth-tab-${mode}`}
            onSubmit={handleSubmit}
            className="space-y-3"
          >
            <div>
              <label
                htmlFor="auth-email"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-lg border border-cyan-500/30 bg-white/90 px-3 text-base text-slate-900 dark:bg-slate-950/75 dark:text-slate-100 sm:text-sm"
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                >
                  Password (min. 6 characters)
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full rounded-lg border border-cyan-500/30 bg-white/90 px-3 text-base text-slate-900 dark:bg-slate-950/75 dark:text-slate-100 sm:text-sm"
                />
              </div>
            )}

            {(localError || syncError) && (
              <p
                role="alert"
                className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-800 dark:text-rose-200"
              >
                {localError ?? syncError}
              </p>
            )}

            {feedback && (
              <p
                role="status"
                className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200"
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan-700 px-4 font-semibold text-white transition hover:bg-cyan-800 disabled:opacity-50"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {mode === 'signin'
                ? 'Sign In with Email'
                : mode === 'signup'
                  ? 'Create Account'
                  : 'Send Password Reset'}
            </button>
          </form>
        </div>
      )}
    </ModalShell>
  );
}
