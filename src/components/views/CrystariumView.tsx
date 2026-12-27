import { useEffect, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { ChevronDown, Users } from 'lucide-react';
import {
  canPlanRole, CHARACTER_BUILDS, PARTY_PLANNING_POINTS, ROLES, ROSTER,
  type PartyPlanningPoint,
} from '../../data/characterBuilds';
import { CRYSTARIUM_STAGES, MECHANICS_HIGHLIGHTS, ROLE_BONUSES } from '../../data/crystarium';
import { paradigmName } from '../../data/paradigmNames';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { CharacterId, RoleCode } from '../../types/guide';
import { RolePill } from '../ui/ParadigmDeck';
import { SpoilerText } from '../ui/SpoilerText';

export interface CrystariumJumpRequest {
  anchorId: string;
  nonce: number;
}

export interface CombatPlan {
  pointId?: string;
  characterId?: CharacterId;
  party?: readonly CharacterId[];
  roles?: Partial<Record<number, RoleCode>>;
}

type UpdatePlan = Dispatch<SetStateAction<CombatPlan>>;

interface CrystariumViewProps {
  jumpRequest?: CrystariumJumpRequest | null;
  onJumpHandled?: (nonce: number) => void;
  onJumpToTreasure: (treasureId: string, fromId: string) => void;
  plan: CombatPlan;
  updatePlan: UpdatePlan;
}

const CHAPTER_START_POINT: Readonly<Record<string, string>> = {
  'ch-01': 'rail', 'ch-02': 'rail', 'ch-03': 'lake', 'ch-04': 'scrap-pair',
  'ch-05': 'whitewood', 'ch-06': 'sunleth', 'ch-07': 'city-entry', 'ch-08': 'nautilus',
  'ch-09': 'flagship-entry', 'ch-10': 'ark-entry', 'ch-11': 'pulse', 'ch-12': 'capital',
  'ch-13': 'capital', postgame: 'clear', 'start-here': 'rail',
};

const SELECT = 'min-h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white py-1.5 pl-3 pr-9 text-base font-medium text-slate-900 transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:text-sm';
const OPTION = 'bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100';
const ROLE_NAMES = Object.fromEntries(ROLE_BONUSES.map(({ role, name }) => [role, name]));

function SelectWrap({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {children}
      <ChevronDown
        className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
        aria-hidden="true"
      />
    </div>
  );
}

function PartySlots({ point, plan, updatePlan }: { point: PartyPlanningPoint; plan: CombatPlan; updatePlan: UpdatePlan }) {
  const members = plan.party ?? point.party;
  const plannedRoles: RoleCode[] = [];

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        {members.map((id, slot) => {
          const profile = CHARACTER_BUILDS[id];
          const choices = ROLES.filter((role) => canPlanRole(id, role, point));
          const chosen = plan.roles?.[slot] ?? choices.find((role) => profile.primary[role] !== undefined) ?? choices[0];
          if (chosen) plannedRoles.push(chosen);
          const canSwap = point.selection === 'free' || (point.selection === 'members' && slot !== 0);
          const slotLabel = slot === 0 ? 'Leader' : `Ally ${slot}`;
          return (
            <fieldset key={slot} className="min-w-0 space-y-2 rounded-lg border border-slate-200/80 bg-slate-50/50 px-3 pb-3 pt-1.5 dark:border-slate-800 dark:bg-slate-900/40">
              <legend className="flex items-center gap-2 px-1 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <span>{slotLabel}</span>
                {chosen && <RolePill role={chosen} />}
              </legend>
              {canSwap ? <SelectWrap><select className={SELECT} aria-label={`${slotLabel} character`} value={id} onChange={(event) => {
                const member = event.target.value as CharacterId;
                updatePlan((previous) => ({ ...previous, pointId: point.id,
                  party: members.map((existing, index) => index === slot ? member : existing),
                  roles: { ...previous.roles, [slot]: undefined },
                }));
              }}>
                {ROSTER.map((member) => <option key={member} value={member} className={OPTION} disabled={member !== id && members.includes(member)}>{CHARACTER_BUILDS[member].name}</option>)}
              </select></SelectWrap> : <p className="font-semibold">{profile.name} <span className="text-xs font-normal text-slate-600 dark:text-slate-400">(fixed)</span></p>}
              {chosen && <label className="block text-sm font-medium text-slate-900 dark:text-slate-100">
                {slotLabel} role
                <SelectWrap className="mt-1"><select className={SELECT} value={chosen} aria-label={`${slotLabel} role`}
                  onChange={(event) => {
                    const role = event.target.value as RoleCode;
                    updatePlan((previous) => ({ ...previous, pointId: point.id, roles: { ...previous.roles, [slot]: role } }));
                  }}>
                  {choices.map((role) => <option key={role} value={role} className={OPTION}>{ROLE_NAMES[role]}{profile.primary[role] === undefined ? ' · secondary' : ''}</option>)}
                </select></SelectWrap>
              </label>}
              {chosen && profile.primary[chosen] === undefined && <p className="text-xs font-medium text-amber-800 dark:text-amber-300">Learn an ability in this secondary role before equipping it.</p>}
            </fieldset>
          );
        })}
      </div>
      {point.stage === 0 ? <p className="text-slate-600 dark:text-slate-400">Roles are not available in the opening chapters. Follow the walkthrough’s battle instructions until the Chapter 3 tutorial.</p> : (
        <div className="space-y-1.5 border-t border-slate-200/70 pt-3 dark:border-slate-800/80">
          <p className="flex flex-wrap items-center gap-2">
            <strong className="font-display text-base font-semibold tracking-wide text-slate-950 dark:text-slate-50">{paradigmName(plannedRoles)}:</strong>
            {plannedRoles.map((role, index) => <RolePill key={index} role={role} />)}
          </p>
          {!plannedRoles.includes('MED') && <p className="text-xs text-slate-600 dark:text-slate-400">No Medic in this shift. Keep a separate recovery paradigm or use a Potion when needed.</p>}
        </div>
      )}
    </>
  );
}

export function CrystariumView({ jumpRequest, onJumpHandled, onJumpToTreasure, plan, updatePlan }: CrystariumViewProps) {
  const { state } = useGuideProgress();
  const { spoilerSafe, activeChapterId } = state.preferences;
  const pointId = plan.pointId ?? CHAPTER_START_POINT[activeChapterId];
  const point = PARTY_PLANNING_POINTS.find((option) => option.id === pointId)!;
  const characterId = plan.characterId ?? point.party[0]!;
  const profile = CHARACTER_BUILDS[characterId];
  const canLearn = (role: RoleCode, stage: number) => point.stage >= stage && canPlanRole(characterId, role, point);
  const ready = profile.abilities.filter((choice) => canLearn(choice.role, choice.stage));
  const later = profile.abilities.filter((choice) => !canLearn(choice.role, choice.stage));
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);

  useEffect(() => {
    if (!jumpRequest) return;
    const frame = window.requestAnimationFrame(() => {
      scrollElementIntoView(document.getElementById(jumpRequest.anchorId));
      onJumpHandled?.(jumpRequest.nonce);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [jumpRequest, onJumpHandled]);

  function abilityList(choices: typeof profile.abilities) {
    return <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
      {choices.map((choice) => <li key={choice.ability} className="space-y-1 py-2.5">
        <span className="flex flex-wrap items-center gap-2"><RolePill role={choice.role} /><strong className="text-slate-900 dark:text-slate-100">{choice.ability}</strong>
          <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">Stage {choice.stage}{profile.primary[choice.role] === undefined ? ' · secondary role' : ''}</span></span>
        <p className="text-slate-600 dark:text-slate-400">{clean(choice.why)}</p>
      </li>)}
    </ul>;
  }

  return (
    <div className="space-y-5 text-sm text-slate-900 dark:text-slate-100">
      <section className="crystal-panel space-y-4 rounded-xl p-4 sm:p-5">
        <div className="space-y-1">
          <span className="ff13-eyebrow">Paradigm Planner</span>
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold tracking-wide text-slate-950 dark:text-slate-50"><Users className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" /> Party and roles</h2>
          <p className="max-w-[76ch] text-slate-600 dark:text-slate-400">Pick where you are in the story to see who is in your party, which roles they have unlocked, and what paradigm shifts they form.</p>
        </div>
        <label className="block max-w-xl text-sm font-medium text-slate-900 dark:text-slate-100">Chapter / Story point
          <SelectWrap className="mt-1">
            <select value={pointId} onChange={(event) => updatePlan({ pointId: event.target.value, characterId: plan.characterId })} className={SELECT}>
              {PARTY_PLANNING_POINTS.map((option) => <option key={option.id} value={option.id} className={OPTION}>{clean(option.label)}</option>)}
            </select>
          </SelectWrap>
        </label>
        <p className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {point.stage === 0 ? 'No Crystarium yet.' : `Stage ${point.stage} · ${point.secondary ? 'Secondary roles open.' : 'Primary roles only.'}`}{' '}
          {point.selection === 'members' && 'Lightning is still the leader.'}
        </p>
        <PartySlots point={point} plan={plan} updatePlan={updatePlan} />
      </section>

      <section className="crystal-panel space-y-4 rounded-xl p-4 sm:p-5">
        <div className="space-y-3">
          <div className="space-y-1">
            <span className="ff13-eyebrow">Character Builds</span>
            <h2 className="font-display text-xl font-semibold tracking-wide text-slate-950 dark:text-slate-50 sm:text-2xl">What to learn and equip</h2>
          </div>
          <label className="block max-w-xs text-sm font-medium text-slate-900 dark:text-slate-100">Character
            <SelectWrap className="mt-1">
              <select className={SELECT} value={characterId} onChange={(event) => updatePlan({ ...plan, characterId: event.target.value as CharacterId })}>
                {ROSTER.map((id) => <option key={id} value={id} className={OPTION}>{CHARACTER_BUILDS[id].name}</option>)}
              </select>
            </SelectWrap>
          </label>
          <p className="max-w-[76ch] text-slate-600 dark:text-slate-400">{clean(profile.use)}</p>
        </div>

        <div className="grid min-w-0 gap-6 border-t border-slate-200/70 pt-4 dark:border-slate-800/80 lg:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">Abilities you can learn by this point</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Recommended CP spending order as each Crystarium stage opens.</p>
            {ready.length > 0 ? abilityList(ready) : <p className="text-slate-600 dark:text-slate-400">No listed priorities are available yet.</p>}
            {later.length > 0 && (
              <details className="pt-1">
                <summary className="min-h-8 cursor-pointer py-1 font-medium text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200">
                  Later unlocks ({later.length})
                </summary>
                {abilityList(later)}
              </details>
            )}
          </div>
          <div className="min-w-0 space-y-2">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">Weapon choices and where to find them</h3>
            <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">{profile.weapons.map((choice) => <li key={choice.treasureId} id={`weapon-plan-${choice.treasureId}`} className="route-anchor space-y-1 py-2.5 first:pt-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">{clean(choice.source)}</span>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">{choice.weapon}</h4>
              <p className="text-slate-600 dark:text-slate-400">{clean(choice.why)}</p>
              <button type="button" className="inline-flex min-h-8 items-center text-sm font-medium text-sky-700 underline decoration-sky-500/40 underline-offset-2 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
                aria-label={`Weapon & upgrades: ${choice.weapon}`} onClick={() => onJumpToTreasure(choice.treasureId, `weapon-plan-${choice.treasureId}`)}>Weapon &amp; upgrades →</button>
            </li>)}</ul>
          </div>
        </div>
      </section>

      <section className="crystal-panel rounded-xl p-4 sm:p-5">
        <span className="ff13-eyebrow">Stage Progression</span>
        <h2 className="mb-2 mt-1 font-display text-xl font-semibold tracking-wide text-slate-950 dark:text-slate-50 sm:text-2xl">Crystarium unlocks</h2>
        <ol className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
          {CRYSTARIUM_STAGES.map((stage) => <li key={stage.id} id={stage.id} className="route-anchor space-y-1 py-2.5">
            <h3 className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">Stage {stage.stage} · {stage.safeUnlockPoint}</h3>
            <SpoilerText safe={stage.trigger.safe} real={stage.trigger.real} isSpoiler={stage.trigger.isSpoiler} spoilerSafe={spoilerSafe} />
            <p className="text-slate-600 dark:text-slate-400">{clean(stage.notes)}</p>
          </li>)}
        </ol>
      </section>

      <section className="crystal-panel rounded-xl p-4 sm:p-5">
        <span className="ff13-eyebrow">6-Role Mastery</span>
        <h2 className="mb-2 mt-1 font-display text-xl font-semibold tracking-wide text-slate-950 dark:text-slate-50 sm:text-2xl">What each role does</h2>
        <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
          {ROLE_BONUSES.map((role) => <details key={role.role} className="space-y-2 py-2.5">
            <summary className="flex min-h-8 cursor-pointer list-none items-center gap-2 py-1 font-semibold text-slate-900 dark:text-slate-100 [&::-webkit-details-marker]:hidden">
              <RolePill role={role.role} />
              <span>{role.name}</span>
              <ChevronDown className="ml-auto h-4 w-4 text-slate-400" aria-hidden="true" />
            </summary>
            <p className="text-slate-700 dark:text-slate-300">{role.identity}</p>
            <p className="text-slate-600 dark:text-slate-400">{role.stackingRule}</p>
            <table className="w-full max-w-xl text-left text-xs tabular-nums">
              <caption className="sr-only">{role.name} role level bonuses</caption>
              <thead>
                <tr className="text-slate-500 dark:text-slate-400">
                  <th scope="col" className="py-1.5 font-medium">Level</th>
                  <th scope="col" className="py-1.5 font-medium">Self ({role.coreBonusLabel})</th>
                  <th scope="col" className="py-1.5 font-medium">Party</th>
                </tr>
              </thead>
              <tbody>{role.levels.map((level) => <tr key={level.level} className="border-t border-slate-200/70 dark:border-slate-800/80"><th scope="row" className="py-1.5 font-medium text-slate-900 dark:text-slate-100">{level.level}</th><td className="py-1.5 text-slate-700 dark:text-slate-300">{level.selfBonus}</td><td className="py-1.5 text-slate-700 dark:text-slate-300">{level.partyBonus}</td></tr>)}</tbody>
            </table>
          </details>)}
        </div>
      </section>

      <section className="crystal-panel overflow-hidden rounded-xl">
        <div className="space-y-1 border-b border-slate-200/70 px-4 py-3.5 dark:border-slate-800/80 sm:px-5">
          <span className="ff13-eyebrow">Combat Mechanics</span>
          <h2 className="font-display text-xl font-semibold tracking-wide text-slate-950 dark:text-slate-50 sm:text-2xl">Battle reference</h2>
        </div>
        <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
          {MECHANICS_HIGHLIGHTS.map((mechanic) => <article key={mechanic.id} id={mechanic.id} className="route-anchor min-w-0 space-y-2 px-4 py-4 sm:px-5">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{clean(mechanic.title)}</h3>
            <p className="text-slate-700 dark:text-slate-300">{clean(mechanic.summary)}</p>
            {mechanic.formula && (
              <p className="callout-info text-xs font-medium tabular-nums text-slate-800 dark:text-slate-200">
                {mechanic.formula}
              </p>
            )}
            <ul className="list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-400">
              {mechanic.bulletPoints.map((line) => <li key={line}>{clean(line)}</li>)}
            </ul>
            {mechanic.spoilerNote && <SpoilerText safe="Endgame detail" real={mechanic.spoilerNote} spoilerSafe={spoilerSafe} />}
          </article>)}
        </div>
      </section>
    </div>
  );
}
