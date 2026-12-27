import { useState } from 'react';
import { AlertTriangle, Cloud, GitMerge, HardDrive } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { getProgressItemLabel } from '../../lib/labels';
import { hasMeaningfulProgress } from '../../lib/storage';
import { ModalShell } from './ModalShell';

const SECTION_LABELS: Record<string, string> = {
  postgame: 'Postgame',
  'start-here': 'Start Here',
  'treasure-hunter': 'Treasure',
  missions: 'Missions',
  datalog: 'Bestiary',
  crystarium: 'Combat',
  achievements: 'Trophies',
  platforms: 'Farming',
};

function formatNoteSectionName(key: string): string {
  const chapterMatch = /^ch-(\d+)$/i.exec(key);
  if (chapterMatch) {
    return `Chapter ${Number(chapterMatch[1])}`;
  }
  const known = SECTION_LABELS[key.toLowerCase()];
  if (known) return known;
  return key
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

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

  const formattedNoteSections = conflict.differingNoteKeys.map(formatNoteSectionName);
  const localReviewedCount = conflict.local.preferences.reviewedCutoffs?.length ?? 0;
  const cloudReviewedCount = conflict.cloud.preferences.reviewedCutoffs?.length ?? 0;
  const localReviewedSet = new Set(conflict.local.preferences.reviewedCutoffs ?? []);
  const cloudReviewedSet = new Set(conflict.cloud.preferences.reviewedCutoffs ?? []);
  const localOnlyReviewedCount = [...localReviewedSet].filter((id) => !cloudReviewedSet.has(id)).length;
  const cloudOnlyReviewedCount = [...cloudReviewedSet].filter((id) => !localReviewedSet.has(id)).length;

  return (
    <ModalShell
      open={Boolean(conflict)}
      dismissible={false}
      titleId="sync-conflict-title"
      title={isEmptyCloudMigration ? 'Combine Your Progress?' : 'Choose Which Progress to Keep'}
      subtitle={
        conflict.reason === 'concurrent-write'
          ? 'Your progress was also updated on another tab or device. Saving paused automatically so nothing is lost.'
          : isEmptyCloudMigration
            ? 'This browser has progress, but your account has no progress saved for this guide. Choose what you want to keep.'
            : 'This device and your account have different progress saved. Pick which version to keep, or combine them.'
      }
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        <div className="callout-warn flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Recommended:</strong> Combine Both{' '}
            {conflict.base
              ? 'keeps new checkmarks, warning reviews, and notes from both devices without bringing back items you unchecked or warnings you marked unread.'
              : 'keeps the checkmarks, reviewed warnings, and notes from both saves.'}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <HardDrive className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              This Device
            </h3>
            <p className="mt-0.5 text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {Object.keys(conflict.local.checked).length} checked ·{' '}
              {Object.keys(conflict.local.notes).length} notes
              {(localReviewedCount > 0 || cloudReviewedCount > 0) &&
                ` · ${localReviewedCount} warnings reviewed`}
            </p>
            <p className="mt-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
              Only on this device ({conflict.localOnlyKeys.length}):
            </p>
            <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-slate-700 dark:text-slate-300">
              {conflict.localOnlyKeys.length === 0 ? (
                <li className="italic text-slate-500 dark:text-slate-400">None</li>
              ) : (
                conflict.localOnlyKeys.slice(0, 25).map((k) => (
                  <li key={k} className="truncate">
                    • {getProgressItemLabel(k, spoilerSafe)}
                  </li>
                ))
              )}
              {conflict.localOnlyKeys.length > 25 && (
                <li className="tabular-nums text-slate-500 dark:text-slate-400">
                  +{conflict.localOnlyKeys.length - 25} more
                </li>
              )}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Cloud className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              Cloud Save
            </h3>
            <p className="mt-0.5 text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {Object.keys(conflict.cloud.checked).length} checked ·{' '}
              {Object.keys(conflict.cloud.notes).length} notes
              {(localReviewedCount > 0 || cloudReviewedCount > 0) &&
                ` · ${cloudReviewedCount} warnings reviewed`}
            </p>
            <p className="mt-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
              Only in cloud save ({conflict.cloudOnlyKeys.length}):
            </p>
            <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-slate-700 dark:text-slate-300">
              {conflict.cloudOnlyKeys.length === 0 ? (
                <li className="italic text-slate-500 dark:text-slate-400">None</li>
              ) : (
                conflict.cloudOnlyKeys.slice(0, 25).map((k) => (
                  <li key={k} className="truncate">
                    • {getProgressItemLabel(k, spoilerSafe)}
                  </li>
                ))
              )}
              {conflict.cloudOnlyKeys.length > 25 && (
                <li className="tabular-nums text-slate-500 dark:text-slate-400">
                  +{conflict.cloudOnlyKeys.length - 25} more
                </li>
              )}
            </ul>
          </div>
        </div>

        {formattedNoteSections.length > 0 && (
          <p className="break-words text-xs text-slate-600 dark:text-slate-400">
            Different personal notes in {formattedNoteSections.length}{' '}
            {formattedNoteSections.length === 1 ? 'section' : 'sections'}:{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {formattedNoteSections.join(', ')}
            </span>
          </p>
        )}

        {(localOnlyReviewedCount > 0 || cloudOnlyReviewedCount > 0) && (
          <p className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
            Reviewed cutoff warnings differ:{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {localOnlyReviewedCount} only on this device, {cloudOnlyReviewedCount} only in cloud save
            </span>
            .
          </p>
        )}

        <div className="flex flex-col gap-2 pt-2 sm:flex-row">
          <button
            type="button"
            disabled={busy}
            onClick={() => handleChoose('merge')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <GitMerge className="h-4 w-4" aria-hidden="true" />
            Combine Both
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handleChoose('cloud')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <Cloud className="h-4 w-4" aria-hidden="true" />
            Use Cloud Save
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handleChoose('local')}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <HardDrive className="h-4 w-4" aria-hidden="true" />
            Use This Device
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
