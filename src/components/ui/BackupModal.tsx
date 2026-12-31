import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { MAX_IMPORT_BYTES } from '../../lib/storage';
import { ModalShell } from './ModalShell';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

function toFriendlyImportError(err: unknown): string {
  const msg = err instanceof Error ? err.message : '';
  if (/empty/i.test(msg)) {
    return 'That file is empty.';
  }
  if (/exceeds|size|1 MB/i.test(msg)) {
    return 'That file is too large to be a guide backup.';
  }
  if (/different guide|belongs to guide|guideSlug|slug/i.test(msg)) {
    return 'That backup file is for a different guide.';
  }
  if (/JSON|format|schema|object|version/i.test(msg)) {
    return "That file doesn't look like a Final Fantasy XIII guide backup.";
  }
  return "Couldn't restore that file. Make sure you chose a backup downloaded from this guide.";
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
    setStatusMsg('Backup file downloaded.');
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const gen = ++importGenRef.current;
    setErrorMsg(null);
    setStatusMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setErrorMsg('That file is too large to be a guide backup.');
      e.target.value = '';
      return;
    }
    try {
      const text = await file.text();
      if (gen !== importGenRef.current) return;
      const result = importBackup(text);
      const itemsLabel = result.checkedCount === 1 ? 'item' : 'items';
      const notesLabel = result.notesCount === 1 ? 'note' : 'notes';
      setStatusMsg(
        `Restored ${result.checkedCount} completed ${itemsLabel} and ${result.notesCount} ${notesLabel}.`,
      );
    } catch (err) {
      if (gen !== importGenRef.current) return;
      setErrorMsg(toFriendlyImportError(err));
    } finally {
      e.target.value = '';
    }
  };

  const handleReset = () => {
    importGenRef.current += 1;
    resetProgress();
    setConfirmReset(false);
    setStatusMsg('Cleared your checklist, warning reviews, and notes.');
  };

  const checkedCount = Object.keys(state.checked).length;
  const notesCount = Object.keys(state.notes).length;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="backup-modal-title"
      title="Backup Files"
      subtitle="Save a backup file of your checklist and notes, or load a backup file you saved earlier."
    >
      <div className="space-y-4">
        <div className="crystal-tile p-3.5 text-sm text-[#283d57] dark:text-slate-300">
          Currently tracking{' '}
          <strong className="font-mono font-normal tabular-nums text-[#0f1c2e] dark:text-sky-200">
            {checkedCount}
          </strong>{' '}
          completed {checkedCount === 1 ? 'item' : 'items'} and{' '}
          <strong className="font-mono font-normal tabular-nums text-[#0f1c2e] dark:text-sky-200">
            {notesCount}
          </strong>{' '}
          personal {notesCount === 1 ? 'note' : 'notes'}.
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleExport}
            className="crystal-btn-primary flex h-11 items-center justify-center gap-2 px-4 text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Save backup file
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="crystal-btn flex h-11 items-center justify-center gap-2 px-4 text-sm uppercase"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Load backup file
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Choose a guide backup file"
          />
        </div>

        {statusMsg && (
          <p
            role="status"
            className="callout-info text-xs font-medium text-slate-800 dark:text-slate-200"
          >
            {statusMsg}
          </p>
        )}

        {errorMsg && (
          <p
            role="alert"
            className="callout-danger text-xs font-medium text-rose-800 dark:text-rose-200"
          >
            {errorMsg}
          </p>
        )}

        <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-rose-200 px-3.5 text-xs font-medium text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset All Progress
            </button>
          ) : (
            <div className="callout-danger flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-rose-900 dark:text-rose-200">
                Clear your checklist, reviewed warnings, and notes{user ? ' on this device and in your cloud account' : ''}?
                Your bookmark and settings will stay. Save a backup file first if you might want your progress back.
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-[2px] border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-[2px] bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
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
