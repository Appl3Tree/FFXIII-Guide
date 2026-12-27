import type { ScopeTag, TrapSeverity } from '../../types/guide';

const SCOPE_META: Record<ScopeTag, { label: string; cls: string }> = {
  base: {
    label: 'Base Story',
    cls: 'border-sky-500/35 bg-sky-500/10 text-sky-800 dark:text-sky-200',
  },
  missable: {
    label: 'Missable / Trap',
    cls: 'border-rose-500/45 bg-rose-500/15 text-rose-800 dark:text-rose-200',
  },
  postgame: {
    label: 'Postgame',
    cls: 'border-emerald-500/40 bg-emerald-500/12 text-emerald-800 dark:text-emerald-200',
  },
  dlc: {
    label: 'DLC',
    cls: 'border-violet-500/40 bg-violet-500/12 text-violet-800 dark:text-violet-200',
  },
  'ng-plus': {
    label: 'NG+',
    cls: 'border-amber-500/40 bg-amber-500/12 text-amber-800 dark:text-amber-200',
  },
  'platform-specific': {
    label: 'Platform Note',
    cls: 'border-cyan-500/40 bg-cyan-500/12 text-cyan-800 dark:text-cyan-200',
  },
};

export function ScopeBadge({ tag }: { tag: ScopeTag }) {
  const meta = SCOPE_META[tag];
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide ${meta.cls}`}
    >
      {meta.label}
    </span>
  );
}

const TRAP_META: Record<TrapSeverity, { label: string; cls: string }> = {
  fatal: {
    label: 'DO NOT SELL / DISMANTLE',
    cls: 'border-rose-500/60 bg-rose-500/20 text-rose-900 dark:text-rose-200',
  },
  'high-risk': {
    label: 'FINITE — KEEP PATH',
    cls: 'border-amber-500/60 bg-amber-500/20 text-amber-900 dark:text-amber-200',
  },
  limited: {
    label: 'LIMITED SOURCE',
    cls: 'border-violet-500/50 bg-violet-500/15 text-violet-900 dark:text-violet-200',
  },
  buyable: {
    label: 'SHOP / FARMABLE',
    cls: 'border-emerald-500/40 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200',
  },
};

export function TrapBadge({ severity }: { severity: TrapSeverity }) {
  const meta = TRAP_META[severity];
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide ${meta.cls}`}
    >
      {meta.label}
    </span>
  );
}
