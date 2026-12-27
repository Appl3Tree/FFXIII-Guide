import { redactSpoilers } from '../../lib/spoiler';
import type { ParadigmSetup, RoleCode } from '../../types/guide';

const ROLE_STYLE: Record<RoleCode, { name: string; colors: string }> = {
  COM: { name: 'Commando', colors: 'border-rose-500/40 text-rose-800 dark:text-rose-200' },
  RAV: { name: 'Ravager', colors: 'border-sky-500/40 text-sky-800 dark:text-sky-200' },
  SEN: { name: 'Sentinel', colors: 'border-amber-500/40 text-amber-900 dark:text-amber-200' },
  SAB: { name: 'Saboteur', colors: 'border-violet-500/40 text-violet-800 dark:text-violet-200' },
  SYN: { name: 'Synergist', colors: 'border-teal-500/40 text-teal-800 dark:text-teal-200' },
  MED: { name: 'Medic', colors: 'border-emerald-500/40 text-emerald-800 dark:text-emerald-200' },
};

export function RolePill({ role, expanded = false }: { role: RoleCode; expanded?: boolean }) {
  const { name, colors } = ROLE_STYLE[role];
  return <span title={expanded ? undefined : name} className={`inline-block max-w-full rounded border px-1.5 py-0.5 text-xs font-semibold ${colors}`}>
    {expanded ? name : <><span aria-hidden="true" className="font-mono">{role}</span><span className="sr-only">{name}</span></>}
  </span>;
}

export function ParadigmDeck({ deck, partyOrder, spoilerSafe }: {
  deck: readonly ParadigmSetup[];
  partyOrder?: readonly string[];
  spoilerSafe: boolean;
}) {
  return (
    <div>
      {partyOrder && <div className="grid grid-flow-col auto-cols-fr gap-1.5 border-b border-cyan-500/25 pb-2 text-xs font-semibold">
        {partyOrder.map((name, slot) => <span key={name}>{slot + 1}. {redactSpoilers(name, spoilerSafe)}</span>)}
      </div>}
      <ol className="divide-y divide-cyan-500/20" aria-label="Paradigm slots">
        {deck.map((paradigm, index) => (
          <li key={index} className="space-y-1.5 py-2 last:pb-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{index + 1}.</span>
              <strong>{redactSpoilers(paradigm.name, spoilerSafe)}</strong>
              {paradigm.isDefault && <span className="rounded bg-cyan-500/15 px-1.5 text-xs font-semibold text-cyan-800 dark:text-cyan-100">Start here</span>}
            </div>
            <div className="grid grid-flow-col auto-cols-fr gap-1.5">
              {paradigm.roles.map((role, slot) => (
                <div key={slot}>
                  <span className="sr-only">{partyOrder?.[slot] ? redactSpoilers(partyOrder[slot], spoilerSafe) : `Slot ${slot + 1}`}: </span>
                  <RolePill role={role} expanded />
                </div>
              ))}
            </div>
            <p className="text-slate-700 dark:text-slate-300">{redactSpoilers(paradigm.usage, spoilerSafe)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
