import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { MAX_IMPORT_BYTES } from '../../lib/storage';
import { ModalShell } from './ModalShell';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const { exportBackup, importBackup, resetProgress, state, user } = useGuideProgress();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importGenRef = useRef(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!open) {
      importGenRef.current += 1;
      setConfirmReset(false);
      setStatusMsg(null);
      setErrorMsg(null);
    }
  }, [open]);

  const handleExport = () => {
    setErrorMsg(null);
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ff13-guide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup JSON downloaded successfully.');
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const gen = ++importGenRef.current;
    setErrorMsg(null);
    setStatusMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setErrorMsg('Backup file exceeds maximum allowed size (1 MB).');
      e.target.value = '';
      return;
    }
    try {
      const text = await file.text();
      if (gen !== importGenRef.current) return;
      const result = importBackup(text);
      setStatusMsg(
        `Restored ${result.checkedCount} checked items and ${result.notesCount} note(s).`,
      );
    } catch (err) {
      if (gen !== importGenRef.current) return;
      setErrorMsg(err instanceof Error ? err.message : 'Invalid backup file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleReset = () => {
    importGenRef.current += 1;
    resetProgress();
    setConfirmReset(false);
    setStatusMsg(
      user
        ? 'All checklist progress and notes have been cleared locally and queued for Cloud Sync.'
        : 'All local checklist progress and scratchpad notes have been cleared.',
    );
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="backup-modal-title"
      title="Backup & Restore Progress"
      subtitle="Export a validated JSON backup or restore a previous FFXIII guide snapshot."
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-3.5 text-sm text-slate-700 dark:text-slate-300">
          Currently tracking{' '}
          <strong className="font-mono text-slate-900 dark:text-cyan-200">
            {Object.keys(state.checked).length}
          </strong>{' '}
          completed items and{' '}
          <strong className="font-mono text-slate-900 dark:text-cyan-200">
            {Object.keys(state.notes).length}
          </strong>{' '}
          personal notes.
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleExport}
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-cyan-700 px-4 text-sm font-semibold text-white transition hover:bg-cyan-800"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Export JSON Backup
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 text-sm font-semibold text-slate-900 transition hover:bg-cyan-500/25 dark:text-cyan-100"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Import JSON Backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Import FFXIII backup JSON file"
          />
        </div>

        {statusMsg && (
          <p
            role="status"
            className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200"
          >
            {statusMsg}
          </p>
        )}

        {errorMsg && (
          <p
            role="alert"
            className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-800 dark:text-rose-200"
          >
            {errorMsg}
          </p>
        )}

        <div className="border-t border-cyan-500/20 pt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-rose-500/35 px-3.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/15 dark:text-rose-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {user ? 'Reset All Progress (Local + Cloud)' : 'Reset All Local Progress'}
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/45 bg-rose-500/10 p-3">
              <p className="text-xs font-semibold text-rose-800 dark:text-rose-200">
                {user
                  ? 'Clear all checked items & notes locally AND in your Cloud Save? (Export a backup first!)'
                  : 'Clear all checked items & notes? (Export a backup first!)'}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-slate-400/40 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-500"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
