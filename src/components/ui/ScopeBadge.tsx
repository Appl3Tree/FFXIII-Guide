import type { ScopeTag, TrapSeverity } from '../../types/guide';

const SCOPE_META: Record<ScopeTag, { label: string; cls: string }> = {
  base: {
    label: 'Story',
    cls: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
  missable: {
    label: 'Missable',
    cls: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  },
  postgame: {
    label: 'Postgame',
    cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
  dlc: {
    label: 'DLC',
    cls: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
  },
  'ng-plus': {
    label: 'New Game+',
    cls: 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  },
  'platform-specific': {
    label: 'Version note',
    cls: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  },
};

export function ScopeBadge({ tag }: { tag: ScopeTag }) {
  const meta = SCOPE_META[tag];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${meta.cls}`}
    >
      {meta.label}
    </span>
  );
}

const TRAP_META: Record<TrapSeverity, { label: string; cls: string }> = {
  fatal: {
    label: 'Do not sell',
    cls: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  },
  'high-risk': {
    label: 'Keep to upgrade',
    cls: 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  },
  limited: {
    label: 'Limited',
    cls: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
  },
  buyable: {
    label: 'Buyable',
    cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
};

export function TrapBadge({ severity }: { severity: TrapSeverity }) {
  const meta = TRAP_META[severity];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${meta.cls}`}
    >
      {meta.label}
    </span>
  );
}
