import { redactSpoilers } from '../../lib/spoiler';
import type { ParadigmSetup, RoleCode } from '../../types/guide';

const ROLE_STYLE: Record<RoleCode, { name: string; colors: string }> = {
  COM: {
    name: 'Commando',
    colors:
      'bg-rose-50 text-rose-800 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/15 dark:text-rose-200 dark:ring-rose-500/30',
  },
  RAV: {
    name: 'Ravager',
    colors:
      'bg-sky-50 text-sky-800 ring-1 ring-inset ring-sky-200 dark:bg-sky-500/15 dark:text-sky-200 dark:ring-sky-500/30',
  },
  SEN: {
    name: 'Sentinel',
    colors:
      'bg-amber-50 text-amber-900 ring-1 ring-inset ring-amber-200 dark:bg-amber-500/15 dark:text-amber-200 dark:ring-amber-500/30',
  },
  SAB: {
    name: 'Saboteur',
    colors:
      'bg-violet-50 text-violet-800 ring-1 ring-inset ring-violet-200 dark:bg-violet-500/15 dark:text-violet-200 dark:ring-violet-500/30',
  },
  SYN: {
    name: 'Synergist',
    colors:
      'bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-200 dark:bg-teal-500/15 dark:text-teal-200 dark:ring-teal-500/30',
  },
  MED: {
    name: 'Medic',
    colors:
      'bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-500/30',
  },
};

export function RolePill({ role, expanded = false }: { role: RoleCode; expanded?: boolean }) {
  const { name, colors } = ROLE_STYLE[role];
  return (
    <span
      title={expanded ? undefined : name}
      className={`inline-flex max-w-full items-center rounded-md px-2 py-0.5 text-xs font-medium ${colors}`}
    >
      {expanded ? (
        name
      ) : (
        <>
          <span aria-hidden="true" className="text-[11px] font-semibold tracking-tight">
            {role}
          </span>
          <span className="sr-only">{name}</span>
        </>
      )}
    </span>
  );
}

export function ParadigmDeck({
  deck,
  partyOrder,
  spoilerSafe,
}: {
  deck: readonly ParadigmSetup[];
  partyOrder?: readonly string[];
  spoilerSafe: boolean;
}) {
  return (
    <div>
      {partyOrder && (
        <div className="grid grid-flow-col auto-cols-fr gap-2 border-b border-slate-200 pb-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
          {partyOrder.map((name, slot) => (
            <span key={name} className="tabular-nums">
              {slot + 1}. {redactSpoilers(name, spoilerSafe)}
            </span>
          ))}
        </div>
      )}
      <ol
        className="divide-y divide-slate-200/80 dark:divide-slate-800/80"
        aria-label="Paradigm slots"
      >
        {deck.map((paradigm, index) => (
          <li key={index} className="space-y-1.5 py-2.5 last:pb-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                {index + 1}.
              </span>
              <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {redactSpoilers(paradigm.name, spoilerSafe)}
              </strong>
              {paradigm.isDefault && (
                <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                  Start here
                </span>
              )}
            </div>
            <div className="grid grid-flow-col auto-cols-fr gap-2">
              {paradigm.roles.map((role, slot) => (
                <div key={slot}>
                  <span className="sr-only">
                    {partyOrder?.[slot]
                      ? redactSpoilers(partyOrder[slot], spoilerSafe)
                      : `Slot ${slot + 1}`}
                    :{' '}
                  </span>
                  <RolePill role={role} expanded />
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {redactSpoilers(paradigm.usage, spoilerSafe)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
