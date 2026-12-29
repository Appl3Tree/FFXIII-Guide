import type { ScopeTag, TrapSeverity } from '../../types/guide';

const SCOPE_META: Record<ScopeTag, { label: string; cls: string }> = {
  base: {
    label: 'Story',
    cls: 'border-[#b6cbe2] bg-[#eef4fa] text-[#283d57] dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-slate-200',
  },
  missable: {
    label: 'Missable',
    cls: 'border-rose-600/35 bg-rose-50 text-rose-800 dark:border-rose-400/40 dark:bg-rose-500/15 dark:text-rose-200',
  },
  postgame: {
    label: 'Postgame',
    cls: 'border-emerald-600/35 bg-emerald-50 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  },
  dlc: {
    label: 'DLC',
    cls: 'border-violet-600/35 bg-violet-50 text-violet-800 dark:border-violet-400/40 dark:bg-violet-500/15 dark:text-violet-200',
  },
  'ng-plus': {
    label: 'New Game+',
    cls: 'border-amber-600/40 bg-amber-50 text-amber-900 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200',
  },
  'platform-specific': {
    label: 'Version note',
    cls: 'border-sky-600/35 bg-sky-50 text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-200',
  },
};

export function ScopeBadge({ tag }: { tag: ScopeTag }) {
  const meta = SCOPE_META[tag];
  return <span className={`hud-badge ${meta.cls}`}>{meta.label}</span>;
}

const TRAP_META: Record<TrapSeverity, { label: string; cls: string }> = {
  fatal: {
    label: 'Do not sell',
    cls: 'border-rose-600/40 bg-rose-50 text-rose-800 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200',
  },
  'high-risk': {
    label: 'Keep to upgrade',
    cls: 'border-amber-600/40 bg-amber-50 text-amber-900 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200',
  },
  limited: {
    label: 'Limited',
    cls: 'border-violet-600/35 bg-violet-50 text-violet-800 dark:border-violet-400/40 dark:bg-violet-500/15 dark:text-violet-200',
  },
  buyable: {
    label: 'Buyable',
    cls: 'border-emerald-600/35 bg-emerald-50 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  },
};

export function TrapBadge({ severity }: { severity: TrapSeverity }) {
  const meta = TRAP_META[severity];
  return <span className={`hud-badge ${meta.cls}`}>{meta.label}</span>;
}
