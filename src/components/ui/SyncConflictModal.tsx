import { useState } from 'react';
import { AlertTriangle, Cloud, GitMerge, HardDrive } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { getProgressItemLabel } from '../../lib/labels';
import { hasMeaningfulProgress } from '../../lib/storage';
import { ModalShell } from './ModalShell';

export function SyncConflictModal() {
  const { conflict, resolveConflict, state } = useGuideProgress();
  const [busy, setBusy] = useState(false);

  if (!conflict) return null;

  const spoilerSafe = state.preferences.spoilerSafe;
  const isEmptyCloudMigration =
    conflict.reason !== 'concurrent-write' && !hasMeaningfulProgress(conflict.cloud);

  const handleChoose = async (choice: 'local' | 'cloud' | 'merge') => {
    setBusy(true);
    try {
      await resolveConflict(choice);
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModalShell
      open={Boolean(conflict)}
      dismissible={false}
      titleId="sync-conflict-title"
      title={
        conflict.reason === 'concurrent-write'
          ? 'Another Device Updated Your Cloud Save'
          : isEmptyCloudMigration
            ? 'Import Guest Progress to Cloud Account?'
            : 'Cloud Sync Conflict Detected'
      }
      subtitle={
        conflict.reason === 'concurrent-write'
          ? 'Your cloud save changed on another tab or device before this save uploaded. Your upload was paused automatically so nothing is overwritten.'
          : isEmptyCloudMigration
            ? 'Your cloud account has no FFXIII save yet, while this browser has local guest progress. Choose whether to upload it or start fresh.'
            : 'Both this browser and your cloud account have different FFXIII progress. Choose which save to keep — no data is lost until you confirm.'
      }
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-sm text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            <strong>Recommended:</strong> <em>Merge Both</em>{' '}
            {conflict.base
              ? 'combines new checkmarks and preserves notes from both devices while respecting intentional unchecks.'
              : 'unions all completed checkboxes and preserves notes from both saves cleanly.'}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-cyan-500/25 bg-white/60 p-3.5 dark:bg-slate-950/60">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-cyan-100">
              <HardDrive className="h-4 w-4 text-cyan-500" aria-hidden="true" />
              This Browser ({Object.keys(conflict.local.checked).length} checked ·{' '}
              {Object.keys(conflict.local.notes).length} notes)
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Unique to local ({conflict.localOnlyKeys.length}):
            </p>
            <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-slate-800 dark:text-slate-200">
              {conflict.localOnlyKeys.length === 0 ? (
                <li className="italic text-slate-600 dark:text-slate-400">None</li>
              ) : (
                conflict.localOnlyKeys.slice(0, 25).map((k) => (
                  <li key={k} className="truncate">
                    • {getProgressItemLabel(k, spoilerSafe)}
                  </li>
                ))
              )}
              {conflict.localOnlyKeys.length > 25 && (
                <li className="font-mono text-slate-600 dark:text-slate-400">
                  +{conflict.localOnlyKeys.length - 25} more
                </li>
              )}
            </ul>
          </div>

          <div className="rounded-xl border border-emerald-500/25 bg-white/60 p-3.5 dark:bg-slate-950/60">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-emerald-100">
              <Cloud className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Cloud Save ({Object.keys(conflict.cloud.checked).length} checked ·{' '}
              {Object.keys(conflict.cloud.notes).length} notes)
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Unique to cloud ({conflict.cloudOnlyKeys.length}):
            </p>
            <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-slate-800 dark:text-slate-200">
              {conflict.cloudOnlyKeys.length === 0 ? (
                <li className="italic text-slate-600 dark:text-slate-400">None</li>
              ) : (
                conflict.cloudOnlyKeys.slice(0, 25).map((k) => (
                  <li key={k} className="truncate">
                    • {getProgressItemLabel(k, spoilerSafe)}
                  </li>
                ))
              )}
              {conflict.cloudOnlyKeys.length > 25 && (
                <li className="font-mono text-slate-600 dark:text-slate-400">
                  +{conflict.cloudOnlyKeys.length - 25} more
                </li>
              )}
            </ul>
          </div>
        </div>

        {conflict.differingNoteKeys.length > 0 && (
          <p className="break-words text-xs text-slate-600 dark:text-slate-400">
            Differing personal notes in {conflict.differingNoteKeys.length} section(s):{' '}
            <span className="font-mono">{conflict.differingNoteKeys.join(', ')}</span>
          </p>
        )}

        <div className="flex flex-col gap-2 pt-2 sm:flex-row">
          <button
            type="button"
            disabled={busy}
            onClick={() => handleChoose('merge')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
          >
            <GitMerge className="h-4 w-4" aria-hidden="true" />
            Merge Both ({Object.keys(conflict.merged.checked).length})
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handleChoose('cloud')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 text-sm font-semibold text-slate-900 transition hover:bg-cyan-500/25 disabled:opacity-50 dark:text-cyan-100"
          >
            <Cloud className="h-4 w-4" aria-hidden="true" />
            Keep Cloud
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handleChoose('local')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 text-sm font-semibold text-amber-950 transition hover:bg-amber-500/25 disabled:opacity-50 dark:text-amber-100"
          >
            <HardDrive className="h-4 w-4" aria-hidden="true" />
            Keep Local
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
