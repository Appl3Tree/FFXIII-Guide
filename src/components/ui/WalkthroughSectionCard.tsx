import { Bookmark, ChevronDown, MapPin, ShieldAlert, Swords } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { ACHIEVEMENT_NAMES } from '../../data/achievementNames';
import { ALL_MISSION_IDS } from '../../data/progressIds';
import {
  enemyAvailabilityCue,
  formatEnemyTelemetry,
  getInlineGearInfo,
  isMissionCleared,
  type AccessoryLookup,
} from '../../lib/routeContext';
import { redactSpoilers } from '../../lib/spoiler';
import { intelIdsAt, routeBlockId, routeIntelAnchorId } from '../../lib/walkthroughRoute';
import type {
  AchievementEntry, AnalectEntry, BossEncounter, CiethMission, EnemyIntelEntry,
  TreasureSphereEntry, WalkthroughAreaSection, WalkthroughBlock, WalkthroughCheckpoint,
  WalkthroughReference, WeaponFamily,
} from '../../types/guide';
import { CrystalCheckbox } from './CrystalCheckbox';
import { ParadigmDeck } from './ParadigmDeck';
import { SpoilerText } from './SpoilerText';

interface WalkthroughSectionCardProps {
  section: WalkthroughAreaSection;
  chapterNumber?: number;
  spoilerSafe: boolean;
  hideCompleted: boolean;
  missablesOnly: boolean;
  revealedTracker?: string;
  bookmarked: boolean;
  onBookmark: () => void;
  spheresById: ReadonlyMap<string, TreasureSphereEntry>;
  intelById: ReadonlyMap<string, EnemyIntelEntry>;
  analectsById: ReadonlyMap<string, AnalectEntry>;
  analectsByMission: ReadonlyMap<number, string>;
  weaponsById: ReadonlyMap<string, WeaponFamily>;
  accessoriesById: ReadonlyMap<string, AccessoryLookup>;
  missionsByNumber: ReadonlyMap<number, CiethMission>;
  achievementsById: ReadonlyMap<string, AchievementEntry>;
  checkpointsById: ReadonlyMap<string, WalkthroughCheckpoint>;
  bossesById: ReadonlyMap<string, BossEncounter>;
  targetsByGate: ReadonlyMap<string, ReadonlyMap<string, string>>;
  isChecked: (id: string) => boolean;
  onTrackerChange: (id: string, anchorId: string, gearKey?: string) => void;
  onTrackerBlur: (anchorId: string) => void;
  onMissionClearChange: (missionNumber: number, anchorId: string, nextCleared: boolean) => void;
  onMissionFiveStarChange: (missionNumber: number, anchorId: string, nextFiveStar: boolean) => void;
  onJump: (id: string, cutoffAnchor?: string) => void;
  onReference: (reference: WalkthroughReference, fromId: string) => void;
}

const PANEL = 'rounded-lg border border-cyan-500/25 bg-white/50 px-3.5 py-3 dark:bg-slate-950/45';
const LINK = 'inline-flex min-h-8 items-center font-semibold text-cyan-800 underline decoration-cyan-500/50 underline-offset-2 dark:text-cyan-200';
const WARNING = 'rounded-lg border border-l-4 border-amber-500/35 border-l-amber-500 bg-amber-500/10 px-3.5 py-3';
const FIGHT = 'rounded-lg border border-violet-500/30 bg-violet-500/[0.07] px-3.5 py-3';

function TextList({ items, clean }: { items?: string[]; clean: (s: string) => string }) {
  if (!items?.length) return null;
  return <ul className="space-y-1.5 pl-5 [list-style-type:disc]">{items.map((line) => <li key={line}>{clean(line)}</li>)}</ul>;
}

function TrackRow({ anchorId, inputId, label, shownLabel, action, checked, missable, filtered, description, onChange, onLeave, children }: {
  anchorId: string;
  inputId: string;
  label: string;
  shownLabel?: ReactNode;
  action: string;
  checked: boolean;
  missable?: boolean;
  filtered: boolean;
  description?: string;
  onChange: () => void;
  onLeave: () => void;
  children?: ReactNode;
}) {
  const descriptionId = description ? `${inputId}-note` : undefined;
  return (
    <li id={anchorId} data-route-filtered={filtered || undefined}
      onBlur={filtered ? (event) => { if (!event.currentTarget.contains(event.relatedTarget)) onLeave(); } : undefined}
      className={`route-anchor flex min-w-0 items-start gap-2 rounded-md border px-2 ${missable ? 'border-amber-600/40 bg-amber-500/[0.06]' : 'border-cyan-500/20'}`}>
      <CrystalCheckbox id={inputId} checked={checked} onChange={onChange}
        ariaLabel={`${action}: ${label}${missable ? ' (missable)' : ''}`} describedBy={descriptionId} accent={missable ? 'amber' : 'cyan'} />
      <div className="min-w-0 flex-1 space-y-1 py-2">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <strong className={checked ? 'text-slate-600 line-through dark:text-slate-300' : ''}>{shownLabel ?? label}</strong>
          {missable && <span className="text-xs font-semibold text-amber-900 dark:text-amber-200">Missable</span>}
        </div>
        {description && <p id={descriptionId} className="text-slate-700 dark:text-slate-200">{description}</p>}
        {children}
      </div>
    </li>
  );
}

function CutoffItems({ anchor, entries, targets, onJump }: {
  anchor: string;
  entries: { id: string; label: string }[];
  targets?: ReadonlyMap<string, string>;
  onJump: WalkthroughSectionCardProps['onJump'];
}) {
  const [override, setOverride] = useState<boolean>();
  const open = override ?? entries.length <= 6;
  const listId = `${anchor}-remaining`;
  return (
    <div>
      <button type="button" className={`${LINK} gap-1`} aria-expanded={open} aria-controls={listId} onClick={() => setOverride(!open)}>
        <ChevronDown size={14} className={open ? 'rotate-180' : undefined} aria-hidden="true" /> Review unchecked items
      </button>
      <ul id={listId} hidden={!open} className={open ? 'space-y-0.5 sm:grid sm:grid-cols-2 sm:gap-x-4' : 'hidden'}>
        {entries.map(({ id, label }) => {
          const target = targets?.get(id);
          return <li key={id}>{target ? <button type="button" className={`${LINK} text-left`} onClick={() => onJump(target, anchor)}>{label}</button> : <span>{label}</span>}</li>;
        })}
      </ul>
    </div>
  );
}

function enemyLabel(enemy: EnemyIntelEntry, spoilerSafe: boolean) {
  const name = redactSpoilers(spoilerSafe ? (enemy.spoilerSafeName ?? enemy.name) : enemy.name, spoilerSafe);
  return enemy.variantLabel ? `${name} (${redactSpoilers(enemy.variantLabel, spoilerSafe)})` : name;
}

export function WalkthroughSectionCard({
  section, chapterNumber, spoilerSafe, hideCompleted, missablesOnly, revealedTracker, bookmarked, onBookmark,
  spheresById, intelById, analectsById, analectsByMission, weaponsById, accessoriesById,
  missionsByNumber, achievementsById, checkpointsById, bossesById, targetsByGate,
  isChecked, onTrackerChange, onTrackerBlur, onMissionClearChange, onMissionFiveStarChange, onJump, onReference,
}: WalkthroughSectionCardProps) {
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);
  const filtered = (id: string, missable: boolean) => (hideCompleted && isChecked(id)) || (missablesOnly && !missable);
  const visible = (id: string, missable: boolean, anchorId = id) => anchorId === revealedTracker || !filtered(id, missable);

  function reference(ref: WalkthroughReference, fromId: string, text: string, context?: string) {
    const key = ref.kind === 'mission' ? `mission-${ref.number}` : ref.id;
    return <button key={key} type="button" className={LINK} aria-label={context ? `${text}: ${context}` : undefined} onClick={() => onReference(ref, fromId)}>{text} →</button>;
  }

  function renderIntel(block: WalkthroughBlock, anchor: string) {
    return intelIdsAt(block).map((id) => {
      const enemy = intelById.get(id)!;
      const rowAnchor = routeIntelAnchorId(anchor, id);
      const note = block.kind === 'encounters' ? block.notes?.[id] : undefined;
      const label = enemyLabel(enemy, spoilerSafe);
      const telemetry = formatEnemyTelemetry(enemy);
      const availability = enemyAvailabilityCue(enemy, chapterNumber);
      const hiddenByComplete = hideCompleted && isChecked(id) && rowAnchor !== revealedTracker;
      if (!visible(id, enemy.missable, rowAnchor)) {
        if (hiddenByComplete && !note) return null;
        return (
          <li key={id} id={rowAnchor} data-route-filtered="true" className="route-anchor rounded-md border border-cyan-500/15 bg-white/35 px-3 py-2 text-xs text-slate-700 dark:bg-slate-950/35 dark:text-slate-200">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <strong className="text-sm text-slate-900 dark:text-slate-100">{label}</strong>
              <span className="font-mono text-[11px] text-slate-600 dark:text-cyan-200/80">{telemetry}</span>
            </div>
            {note && <p className="mt-1 text-sm">{clean(note)}</p>}
            {availability && <p className="mt-0.5 font-medium text-amber-900 dark:text-amber-200">{availability}</p>}
          </li>
        );
      }
      const actual = enemyLabel(enemy, false);
      return (
        <TrackRow key={id} anchorId={rowAnchor} inputId={`chk-${rowAnchor}`} label={label} action="Confirm Enemy Intel tick"
          shownLabel={label === actual ? undefined : <SpoilerText safe={label} real={actual} spoilerSafe={spoilerSafe} />}
          checked={isChecked(id)} filtered={filtered(id, enemy.missable)} missable={enemy.missable}
          description={note && clean(note)} onChange={() => onTrackerChange(id, rowAnchor)} onLeave={() => onTrackerBlur(rowAnchor)}>
          <p className="font-mono text-[11px] text-slate-600 dark:text-cyan-200/85">{telemetry}</p>
          {availability && <p className="text-xs font-medium text-amber-900 dark:text-amber-200">{availability}</p>}
        </TrackRow>
      );
    });
  }

  function renderBeat(block: WalkthroughBlock, anchor: string): ReactNode {
    switch (block.kind) {
      case 'prose':
        return (
          <div className="space-y-2">
            <p>{clean(block.text)}</p>
            {block.spoilerText && <SpoilerText safe="Story context" real={block.spoilerText} spoilerSafe={spoilerSafe} />}
          </div>
        );
      case 'pickup': {
        return (
          <div className="space-y-1.5">
            <ul className="space-y-1.5" aria-label="Collect here">
              {block.sphereIds.map((id) => {
                const item = spheresById.get(id)!;
                const gear = item.gearReference;
                const gearKey = gear && !item.conditionalReward ? (gear.startsWith('acc-') ? gear : `wpn-t1-${gear}`) : undefined;
                const name = clean(item.item);
                const mapLabel = clean(item.map);
                const direction = clean(block.note && block.sphereIds.length === 1 ? block.note : item.notes);
                const gearInfo = getInlineGearInfo(gear, weaponsById, accessoriesById, spoilerSafe);
                if (!visible(id, item.missable)) {
                  return (
                    <li key={id} id={id} data-route-filtered="true" className="route-anchor space-y-0.5 rounded-md border border-cyan-500/15 bg-white/35 px-3 py-2 text-slate-700 dark:bg-slate-950/35 dark:text-slate-200">
                      <p><strong>{name}</strong> <span className="text-xs text-slate-600 dark:text-slate-400">({mapLabel})</span>: {direction}</p>
                      {gearInfo && <p className="text-xs text-slate-600 dark:text-slate-300">{gearInfo.summary}{gearInfo.upgradeLine ? ` · ${gearInfo.upgradeLine}` : ''}</p>}
                      {gearInfo?.keepWarning && <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">{gearInfo.keepWarning}</p>}
                    </li>
                  );
                }
                return (
                  <TrackRow key={id} anchorId={id} inputId={`chk-${id}`} label={`${name} · ${mapLabel}`}
                    shownLabel={<>{name} <span className="font-normal text-xs text-slate-600 dark:text-slate-400">· {mapLabel}</span></>}
                    action={gearKey ? 'Collect sphere and record gear' : 'Collect sphere'}
                    checked={isChecked(id)} missable={item.missable} filtered={filtered(id, item.missable)}
                    description={direction}
                    onChange={() => onTrackerChange(id, id, gearKey)} onLeave={() => onTrackerBlur(id)}>
                    {gearInfo && (
                      <div className="space-y-0.5 text-xs">
                        <p className="text-slate-700 dark:text-slate-300">{gearInfo.summary}</p>
                        {gearInfo.upgradeLine && <p className="font-mono text-[11px] text-slate-600 dark:text-cyan-200/85">{gearInfo.upgradeLine}</p>}
                        {gearInfo.keepWarning && (
                          <p className="rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 font-semibold text-amber-950 dark:text-amber-200">
                            {gearInfo.keepWarning}
                          </p>
                        )}
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      {gearKey && <p className="text-xs text-cyan-800 dark:text-cyan-200">Also records gear in Treasure Hunter.</p>}
                      {gear && reference({ kind: 'treasure', id: gear }, id, 'Upgrade path', name)}
                    </div>
                  </TrackRow>
                );
              })}
            </ul>
            {block.note && block.sphereIds.length > 1 && <p>{clean(block.note)}</p>}
          </div>
        );
      }
      case 'prep':
        return (
          <section className={`${PANEL} space-y-2.5`}>
            <div>
              <span className="text-xs font-semibold text-cyan-800 dark:text-cyan-200">Party setup</span>
              <h4 className="text-base font-bold">{clean(block.title)}</h4>
            </div>
            {!block.deck?.length && <p className="text-sm">{block.partyOrder.map((name, slot) => `${slot + 1}. ${clean(name)}`).join(' · ')}</p>}
            {block.crystarium?.length ? <div><strong>Spend CP</strong><TextList items={block.crystarium} clean={clean} /></div> : null}
            {block.equipment?.length ? <div><strong>Equip</strong><TextList items={block.equipment} clean={clean} /></div> : null}
            {block.shop?.length ? <div><strong>At the station</strong><TextList items={block.shop} clean={clean} /></div> : null}
            {block.deck?.length ? <ParadigmDeck deck={block.deck} partyOrder={block.partyOrder} spoilerSafe={spoilerSafe} /> : null}
          </section>
        );
      case 'hunt-plan': {
        const hunts = block.missionNumbers
          .map((num) => missionsByNumber.get(num))
          .filter((entry): entry is CiethMission => Boolean(entry));
        if (hunts.length === 0) return null;
        if (hunts.length === 1) {
          const hunt = hunts[0]!;
          return (
            <section className="space-y-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/[0.07] px-3.5 py-3 text-xs text-slate-800 dark:text-slate-200">
              <h4 className="text-sm font-bold text-cyan-950 dark:text-cyan-100">
                Hunt Plan · Mission {hunt.number}: {clean(hunt.title)} (Rank {hunt.rank})
                {hunt.isWaystone ? ' · Waystone' : ''}
                {hunt.titansTier ? ` · Trial ${hunt.titansTier}` : ''}
              </h4>
              <p>
                <strong>Stone:</strong> {clean(hunt.stoneLocation)} ·{' '}
                <strong>Unlock:</strong> {clean(hunt.unlockCondition)}
              </p>
              <p>
                <strong>Mark:</strong>{' '}
                <SpoilerText
                  safe={hunt.targetName.safe}
                  real={hunt.targetName.real}
                  isSpoiler={hunt.targetName.isSpoiler}
                  spoilerSafe={spoilerSafe}
                />{' '}
                ({clean(hunt.targetLocation)}) · <strong>1st clear:</strong> {clean(hunt.firstReward)}
              </p>
              <p><strong>Pre-fight strategy:</strong> {clean(hunt.fiveStarTips)}</p>
            </section>
          );
        }
        return (
          <section className="space-y-2 rounded-lg border border-cyan-500/35 bg-cyan-500/[0.07] px-3.5 py-3 text-xs text-slate-800 dark:text-slate-200">
            <h4 className="text-sm font-bold text-cyan-950 dark:text-cyan-100">
              Hunt Plans · Missions {hunts.map((h) => h.number).join(', ')}
            </h4>
            <div className="divide-y divide-cyan-500/20">
              {hunts.map((hunt) => (
                <details key={hunt.id} className="py-1.5 first:pt-0 last:pb-0">
                  <summary className="cursor-pointer font-semibold text-slate-900 dark:text-cyan-50">
                    M{String(hunt.number).padStart(2, '0')}: {clean(hunt.title)} (Rank {hunt.rank}
                    {hunt.isWaystone ? ' · Waystone' : ''}
                    {hunt.titansTier ? ` · Trial ${hunt.titansTier}` : ''}) —{' '}
                    <span className="font-normal text-slate-700 dark:text-slate-300">
                      {clean(hunt.stoneLocation)} → {clean(hunt.targetLocation)} · 1st: {clean(hunt.firstReward)}
                    </span>
                  </summary>
                  <div className="mt-1.5 space-y-1 pl-3">
                    <p>
                      <strong>Unlock:</strong> {clean(hunt.unlockCondition)} ·{' '}
                      <strong>Mark:</strong>{' '}
                      <SpoilerText
                        safe={hunt.targetName.safe}
                        real={hunt.targetName.real}
                        isSpoiler={hunt.targetName.isSpoiler}
                        spoilerSafe={spoilerSafe}
                      />
                    </p>
                    <p><strong>Pre-fight strategy:</strong> {clean(hunt.fiveStarTips)}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        );
      }
      case 'encounters': {
        const enemies = renderIntel(block, anchor);
        return (
          <section className={`${PANEL} space-y-2`}>
            <h4 className="font-bold"><span className="text-violet-800 dark:text-violet-200">Before battle:</span> {clean(block.zoneLabel)}</h4>
            <p>{clean(block.scanRule)}</p>
            {enemies.some(Boolean) && <ul className="space-y-1.5" aria-label="Encounter targets and notes">{enemies}</ul>}
          </section>
        );
      }
      case 'boss': {
        const boss = bossesById.get(block.bossId)!;
        const enemies = renderIntel(block, anchor);
        const intel = enemies.some(Boolean) ? <ul className="space-y-1.5" aria-label="Confirm these Boss Enemy Intel ticks">{enemies}</ul> : null;
        const severalTargets = enemies.length > 1;
        return (
          <section id={boss.id} className={`route-anchor ${FIGHT} space-y-3`}>
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-violet-900 dark:text-violet-200"><Swords size={15} aria-hidden="true" /> Boss or trial</span>
              <h4 className="mt-1 text-lg font-bold"><SpoilerText safe={boss.name.safe} real={boss.name.real} isSpoiler={boss.name.isSpoiler} spoilerSafe={spoilerSafe} /></h4>
              <p className="text-sm text-slate-700 dark:text-slate-200">{clean(boss.recommendedParty)}</p>
            </div>
            <TextList items={block.preFightCheck} clean={clean} />
            {severalTargets && intel}
            <p>{clean(boss.weaknesses)} {clean(boss.staggerNotes)}</p>
            {boss.paradigms.length > 0 && <ParadigmDeck deck={boss.paradigms} partyOrder={boss.partyOrder} spoilerSafe={spoilerSafe} />}
            <TextList items={boss.strategy} clean={clean} />
            {boss.dropsAndRewards && <p className="text-sm"><strong>After winning:</strong> {clean(boss.dropsAndRewards)}</p>}
            {!severalTargets && intel}
            {boss.spoilerNotes && <SpoilerText safe="Fight context" real={boss.spoilerNotes} spoilerSafe={spoilerSafe} />}
          </section>
        );
      }
      case 'milestone': {
        const missions = new Set(block.linkedMissionNumbers);
        const trophies = new Set(block.linkedAchievementIds);
        const analects = new Set(block.linkedAnalectIds);
        const gear = new Set<string>();
        const milestones = block.checkpointIds.map((id) => {
          const cp = checkpointsById.get(id)!;
          if (cp.linkedMissionNumber) missions.add(cp.linkedMissionNumber);
          if (cp.linkedAchievementId) trophies.add(cp.linkedAchievementId);
          if (cp.linkedTreasureId) gear.add(cp.linkedTreasureId);
          const missable = cp.tags.includes('missable');
          if (!visible(id, missable)) return null;
          return <TrackRow key={id} anchorId={id} inputId={`chk-${id}`} label={clean(cp.label)} action="Mark milestone complete"
            checked={isChecked(id)} missable={missable} filtered={filtered(id, missable)} description={clean(cp.detail)}
            onChange={() => onTrackerChange(id, id)} onLeave={() => onTrackerBlur(id)}>
            {cp.spoilerDetail && <SpoilerText safe="Story detail" real={cp.spoilerDetail} spoilerSafe={spoilerSafe} />}
          </TrackRow>;
        });
        function award(
          ref: WalkthroughReference,
          id: string,
          label: string,
          action: string,
          body?: ReactNode,
          keepVisibleWhenMissablesOnly = false,
        ) {
          const row = `${anchor}-${id}`;
          const detail = ref.kind === 'mission' ? 'Mission details' : ref.kind === 'analect' ? 'Open in Datalog' : ref.kind === 'treasure' ? 'Open in Treasure Hunter' : 'Award requirements';
          if (!visible(id, false, row)) {
            if (keepVisibleWhenMissablesOnly && missablesOnly && !(hideCompleted && isChecked(id))) {
              return (
                <li key={id} id={row} data-route-filtered="true" className="route-anchor space-y-1 rounded-md border border-cyan-500/15 bg-white/35 px-3 py-2 text-xs text-slate-700 dark:bg-slate-950/35 dark:text-slate-200">
                  <strong className="text-sm text-slate-900 dark:text-slate-100">{label}</strong>
                  {body}
                  <div>{reference(ref, row, detail, label)}</div>
                </li>
              );
            }
            return null;
          }
          return <TrackRow key={id} anchorId={row} inputId={`chk-${row}`} label={label} action={action}
            checked={isChecked(id)} filtered={filtered(id, false)}
            onChange={() => onTrackerChange(id, row)} onLeave={() => onTrackerBlur(row)}>
            {body}
            {reference(ref, row, detail, label)}
          </TrackRow>;
        }
        for (const number of missions) {
          const id = ALL_MISSION_IDS[number - 1]!;
          const mission = missionsByNumber.get(number);
          const row = `${anchor}-${id}`;
          const title = mission
            ? `Mission ${number}: ${clean(mission.title)} (Rank ${mission.rank})`
            : `Mission ${number}`;
          const fiveStarred = isChecked(id);
          const cleared = isMissionCleared(number, isChecked);
          const showControls = visible(id, false, row);
          const hideRow = hideCompleted && fiveStarred && row !== revealedTracker;
          if (!hideRow) {
            milestones.push(
              <li
                key={id}
                id={row}
                data-route-filtered={(!showControls) || undefined}
                onBlur={!showControls ? undefined : filtered(id, false) ? (event) => { if (!event.currentTarget.contains(event.relatedTarget)) onTrackerBlur(row); } : undefined}
                className="route-anchor space-y-2 rounded-md border border-cyan-500/20 bg-white/35 px-3 py-2.5 dark:bg-slate-950/35"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <strong className={fiveStarred ? 'text-slate-600 line-through dark:text-slate-300' : ''}>
                    {title}
                  </strong>
                  <span className="font-mono text-[11px] text-slate-600 dark:text-cyan-200/80">
                    {fiveStarred ? '5★ complete' : cleared ? 'Cleared · replay for 5★' : 'Not cleared'}
                  </span>
                </div>
                {mission && (
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <strong>1st clear:</strong> {clean(mission.firstReward)} ·{' '}
                    <strong>Repeat:</strong> {clean(mission.secondaryReward)}
                    {mission.isWaystone ? ' · Waystone' : ''}
                    {mission.titansTier ? ` · Trial ${mission.titansTier}` : ''}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  {showControls && (
                    <>
                      <div className="inline-flex items-center gap-1">
                        <CrystalCheckbox
                          id={`chk-${row}-clear`}
                          checked={cleared}
                          onChange={() => onMissionClearChange(number, row, !cleared)}
                          ariaLabel={`Mark ${title} cleared (any rating)`}
                          accent="cyan"
                        />
                        <label htmlFor={`chk-${row}-clear`} className="cursor-pointer text-xs font-semibold text-slate-800 dark:text-slate-200">
                          Cleared (unlocks reward)
                        </label>
                      </div>
                      <div className="inline-flex items-center gap-1">
                        <CrystalCheckbox
                          id={`chk-${row}`}
                          checked={fiveStarred}
                          onChange={() => onMissionFiveStarChange(number, row, !fiveStarred)}
                          ariaLabel={`Confirm five-star result: ${title}`}
                          accent="emerald"
                        />
                        <label htmlFor={`chk-${row}`} className="cursor-pointer text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                          5★ (L’Cie Paragon)
                        </label>
                      </div>
                    </>
                  )}
                  {reference({ kind: 'mission', number }, row, 'Mission details', title)}
                </div>
              </li>,
            );
          }
          const analect = analectsByMission.get(number);
          if (analect) analects.add(analect);
        }
        for (const id of trophies) {
          const ach = achievementsById.get(id);
          const title = ach ? `${clean(ach.name)} (${ach.grade})` : clean(ACHIEVEMENT_NAMES[id]!);
          const achBody = ach ? (
            <p className="text-xs text-slate-700 dark:text-slate-300">
              {clean(ach.conditionSafe)}
            </p>
          ) : undefined;
          milestones.push(award({ kind: 'achievement', id }, id, title, 'Confirm trophy or achievement earned', achBody));
        }
        for (const id of analects) {
          const entry = analectsById.get(id)!;
          const analectBody = (
            <p className="text-xs text-slate-700 dark:text-slate-300">
              {clean(entry.acquisition)}
            </p>
          );
          milestones.push(award({ kind: 'analect', id }, id, `Analect ${entry.numeral} — ${clean(entry.title)}`, 'Confirm Analect in the Datalog', analectBody));
        }
        for (const { id, name } of block.treasureRewards ?? []) {
          gear.delete(id);
          const rewardGear = getInlineGearInfo(id, weaponsById, accessoriesById, spoilerSafe);
          const rewardBody = rewardGear ? (
            <div className="space-y-0.5 text-xs">
              <p className="text-slate-700 dark:text-slate-300">{rewardGear.summary}{rewardGear.upgradeLine ? ` · ${rewardGear.upgradeLine}` : ''}</p>
              {rewardGear.keepWarning && (
                <p className="rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 font-semibold text-amber-950 dark:text-amber-200">
                  {rewardGear.keepWarning}
                </p>
              )}
            </div>
          ) : undefined;
          milestones.push(award({ kind: 'treasure', id }, id, clean(name), 'Confirm item obtained or inspection done', rewardBody, Boolean(rewardGear?.keepWarning)));
        }
        const hasRows = milestones.some(Boolean);
        if (!hasRows && gear.size === 0) return null;
        return <div className="space-y-1.5">
          {hasRows && <ul className="space-y-1.5" aria-label="Milestones and results reached here">{milestones}</ul>}
          {gear.size > 0 && <div className="flex flex-wrap gap-x-3">
            {[...gear].map((id) => reference({ kind: 'treasure', id }, anchor, 'Gear details', id.replace(/^acc-/, '').replaceAll('-', ' ')))}
          </div>}
        </div>;
      }
      case 'gate-check': {
        const targets = targetsByGate.get(anchor);
        const requirements = [
          ...block.requiredSphereIds.map((id) => {
            const item = spheresById.get(id)!;
            return { id, label: `${clean(item.item)} · ${clean(item.map)}` };
          }),
          ...(block.requiredIntelIds ?? []).map((id) => ({ id, label: `${enemyLabel(intelById.get(id)!, spoilerSafe)} · Intel` })),
          ...(block.requiredCheckpointIds ?? []).map((id) => ({ id, label: clean(checkpointsById.get(id)!.label) })),
        ];
        const unchecked = requirements.filter(({ id }) => !isChecked(id));
        return (
          <section className={`${block.access ? PANEL : WARNING} space-y-2`}>
            <div className="flex items-start gap-2">
              <ShieldAlert className={`mt-1 shrink-0 ${block.access ? 'text-cyan-800 dark:text-cyan-200' : 'text-amber-800 dark:text-amber-200'}`} size={18} aria-hidden="true" />
              <div><span className={`text-xs font-semibold ${block.access ? 'text-cyan-800 dark:text-cyan-200' : 'text-amber-900 dark:text-amber-200'}`}>{block.access === 'temporary' ? 'Temporary lockout' : block.access === 'changed' ? 'Access change' : 'Point of no return'}</span><h4 className="text-base font-bold">{clean(block.title)}</h4></div>
            </div>
            <p>{clean(block.trigger)}</p>
            {block.unequipReminder && <p><strong>Before the party changes:</strong> {clean(block.unequipReminder)}</p>}
            {requirements.length > 0 && <p aria-live="polite" className="font-semibold">{unchecked.length > 0 ? `${unchecked.length} still unchecked` : 'All items for this cutoff are marked complete'}</p>}
            {unchecked.length > 0 && <CutoffItems anchor={anchor} entries={unchecked} targets={targets} onJump={onJump} />}
          </section>
        );
      }
      case 'route-link':
        return <button type="button" className={`${LINK} text-left`} onClick={() => onJump(block.anchorId ?? block.sectionId)}>{clean(block.label)} →</button>;
      case 'callout':
        if (block.tone === 'spoiler' && spoilerSafe) {
          return <SpoilerText safe="Story context" real={[block.title, block.body, ...(block.bullets ?? [])].join(' — ')} spoilerSafe />;
        }
        if (block.fold) {
          return <details className={`${PANEL} space-y-2`}><summary className="cursor-pointer font-bold">{clean(block.title)}</summary><p>{clean(block.body)}</p><TextList items={block.bullets} clean={clean} /></details>;
        }
        return <aside className={`${block.tone === 'missable' ? WARNING : PANEL} space-y-1`}><h4 className="font-bold">{clean(block.title)}</h4><p>{clean(block.body)}</p><TextList items={block.bullets} clean={clean} /></aside>;
    }
  }

  const beats = <div className="max-w-[82ch] space-y-3 text-sm leading-relaxed text-slate-900 dark:text-slate-100 sm:text-[15px]">
    {section.narrative.map((block, index) => {
      const anchor = routeBlockId(section.id, index);
      const beat = renderBeat(block, anchor);
      return beat === null ? null : <div key={anchor} id={anchor} className="route-anchor">{beat}</div>;
    })}
  </div>;

  return (
    <article id={section.id} className="route-anchor max-w-[82ch] border-t border-cyan-500/30 pb-5 pt-3 focus:outline-none sm:pb-6 sm:pt-4">
      <header className="mb-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-800 dark:text-cyan-200">
            <MapPin size={15} aria-hidden="true" /> {String(section.order).padStart(2, '0')}
          </div>
          <h3 className="font-display text-xl font-bold leading-tight text-slate-950 dark:text-cyan-50 sm:text-2xl">
            {section.safeTitle ? <SpoilerText safe={section.safeTitle} real={section.title} spoilerSafe={spoilerSafe} /> : clean(section.title)}
          </h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
            {section.partyReal ? <SpoilerText safe={section.party} real={section.partyReal} spoilerSafe={spoilerSafe} /> : clean(section.party)}
          </p>
        </div>
        <button type="button" onClick={onBookmark} aria-pressed={bookmarked} className={`${LINK} shrink-0 gap-1.5 text-sm`}>
          <Bookmark size={15} aria-hidden="true" /> {bookmarked ? 'Place saved' : 'Save place'}
        </button>
      </header>
      {section.cutoffWarning && <p className="mb-3 border-l-2 border-cyan-500/40 pl-3 text-sm text-slate-800 dark:text-slate-200">{clean(section.cutoffWarning)}</p>}
      {section.optional ? <details data-route-detour className="space-y-3">
        <summary className="w-fit cursor-pointer py-1 font-semibold text-cyan-800 dark:text-cyan-200">Open optional route</summary>
        {beats}
      </details> : beats}
    </article>
  );
}
