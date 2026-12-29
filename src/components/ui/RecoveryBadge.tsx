import type { RecoveryStatus } from '../../types/guide';

const RECOVERY_LABELS: Record<RecoveryStatus, string> = {
  permanent: 'Permanent — Gone Forever',
  'clear-save': 'Recoverable via Portal / Postgame',
  'dismantle-backup': 'Recoverable via Dismantle',
  temporary: 'Recoverable on a Later Pass',
};

export function RecoveryBadge({ status = 'permanent' }: { status?: RecoveryStatus }) {
  const tone = status === 'permanent'
    ? 'border-amber-600/40 bg-amber-50 text-amber-900 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200'
    : 'border-sky-600/35 bg-sky-50 text-sky-900 dark:border-sky-400/45 dark:bg-sky-400/15 dark:text-sky-200';
  return <span className={`hud-badge-plain whitespace-normal ${tone}`}>{RECOVERY_LABELS[status]}</span>;
}
