import { redactSpoilers } from '../../lib/spoiler';
import type { ParadigmSetup, RoleCode } from '../../types/guide';
import { RoleIcon } from './GameIcons';

const ROLE_META: Record<RoleCode, { name: string; chipClass: string }> = {
  COM: { name: 'Commando', chipClass: 'role-chip-com' },
  RAV: { name: 'Ravager', chipClass: 'role-chip-rav' },
  SEN: { name: 'Sentinel', chipClass: 'role-chip-sen' },
  SAB: { name: 'Saboteur', chipClass: 'role-chip-sab' },
  SYN: { name: 'Synergist', chipClass: 'role-chip-syn' },
  MED: { name: 'Medic', chipClass: 'role-chip-med' },
};

export function RolePill({ role, expanded = false }: { role: RoleCode; expanded?: boolean }) {
  const { name, chipClass } = ROLE_META[role];
  return (
    <span
      title={expanded ? undefined : name}
      className={`inline-flex max-w-full items-center justify-center rounded-[2px] border font-display uppercase ${
        expanded
          ? 'gap-1.5 px-2 py-0.5 text-xs font-bold tracking-[0.08em]'
          : 'min-w-[3.75rem] gap-1 px-1.5 py-0.5 text-[11px] font-bold tracking-[0.09em]'
      } ${chipClass}`}
    >
      <RoleIcon role={role} />
      {expanded ? (
        <>
          <span className="text-[11px] font-bold tracking-[0.1em]">{role}</span>
          <span className="hidden truncate text-[11px] font-semibold opacity-90 sm:inline">
            {name}
          </span>
          <span className="sr-only sm:hidden"> ({name})</span>
        </>
      ) : (
        <>
          <span aria-hidden="true">{role}</span>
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
        <div className="grid grid-flow-col auto-cols-fr gap-2 border-b border-slate-200/80 pb-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
          {partyOrder.map((name, slot) => (
            <span key={name} className="min-w-0 truncate tabular-nums">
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
              <span className="w-4 text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                {index + 1}.
              </span>
              <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {redactSpoilers(paradigm.name, spoilerSafe)}
              </strong>
              {paradigm.isDefault && (
                <span className="hud-badge border-sky-600/35 bg-sky-50 text-sky-900 dark:border-sky-400/45 dark:bg-sky-400/15 dark:text-sky-200">
                  Start here
                </span>
              )}
            </div>
            <div className="grid grid-flow-col auto-cols-fr gap-2">
              {paradigm.roles.map((role, slot) => (
                <div key={slot} className="min-w-0">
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
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {redactSpoilers(paradigm.usage, spoilerSafe)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
