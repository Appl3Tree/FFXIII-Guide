import { Bookmark, ChevronDown, ShieldAlert, Swords } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { ACHIEVEMENT_NAMES } from '../../data/achievementNames';
import { ALL_MISSION_IDS } from '../../data/progressIds';
import {
  enemyAvailabilityCue,
  formatEnemyTelemetry,
  getInlineGearInfo,
  isMissionCleared,
  resolveGearDisplayName,
  type AccessoryLookup,
} from '../../lib/routeContext';
import { redactSpoilers } from '../../lib/spoiler';
import { intelIdsAt, routeBlockId, routeIntelAnchorId } from '../../lib/walkthroughRoute';
import type {
  AchievementEntry, AnalectEntry, BhaktiPartEntry, BossEncounter, CatalystInfo, CiethMission,
  EnemyIntelEntry, TreasureSphereEntry, WalkthroughAreaSection, WalkthroughBlock,
  WalkthroughCheckpoint, WeaponFamily,
} from '../../types/guide';
import { CrystalCheckbox } from './CrystalCheckbox';
import { ParadigmDeck } from './ParadigmDeck';
import { SpoilerText } from './SpoilerText';
import {
  AchievementInlineDossier,
  AnalectInlineDossier,
  EnemyInlineDossier,
  GearInlineDossier,
  MissionInlineDossier,
  PrepBuildInlineDossier,
} from './WalkthroughInlineDossier';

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
  catalystsById: ReadonlyMap<string, CatalystInfo>;
  catalystsByName: ReadonlyMap<string, CatalystInfo>;
  bhaktiPartsById: ReadonlyMap<string, BhaktiPartEntry>;
  allBhaktiParts: readonly BhaktiPartEntry[];
  missionsByNumber: ReadonlyMap<number, CiethMission>;
  achievementsById: ReadonlyMap<string, AchievementEntry>;
  checkpointsById: ReadonlyMap<string, WalkthroughCheckpoint>;
  bossesById: ReadonlyMap<string, BossEncounter>;
  targetsByGate: ReadonlyMap<string, ReadonlyMap<string, string>>;
  isChecked: (id: string) => boolean;
  onTrackerChange: (id: string, anchorId: string, gearKey?: string) => void;
  onTrackerBlur: (anchorId: string) => void;
  onToggleGear: (id: string) => void;
  onMissionClearChange: (missionNumber: number, anchorId: string, nextCleared: boolean) => void;
  onMissionFiveStarChange: (missionNumber: number, anchorId: string, nextFiveStar: boolean) => void;
  onJump: (id: string, cutoffAnchor?: string) => void;
}

const ROW_LIST = 'divide-y divide-slate-200/70 rounded-xl border border-slate-200/80 bg-white dark:divide-slate-800/80 dark:border-slate-800 dark:bg-[#0e1526]';
const LINK = 'inline-flex min-h-8 items-center text-sm font-medium text-sky-700 underline decoration-sky-500/40 underline-offset-2 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200';

function beatNodeMeta(block: WalkthroughBlock): { tag: string; filled: boolean; tone: string } {
  switch (block.kind) {
    case 'prose':
      return { tag: 'STORY', filled: false, tone: 'text-slate-500 dark:text-slate-400' };
    case 'pickup':
      return { tag: 'TREASURE', filled: true, tone: 'text-sky-700 dark:text-sky-300' };
    case 'encounters':
      return { tag: 'BATTLE', filled: false, tone: 'text-violet-700 dark:text-violet-300' };
    case 'hunt-plan':
      return { tag: 'HUNT', filled: true, tone: 'text-sky-700 dark:text-sky-300' };
    case 'boss':
      return { tag: 'BOSS', filled: true, tone: 'text-rose-700 dark:text-rose-300' };
    case 'prep':
      return { tag: 'PREP', filled: false, tone: 'text-teal-700 dark:text-teal-300' };
    case 'gate-check':
      return { tag: 'CUTOFF', filled: true, tone: 'text-amber-700 dark:text-amber-300' };
    case 'milestone':
      return { tag: 'GOAL', filled: true, tone: 'text-emerald-700 dark:text-emerald-300' };
    case 'route-link':
      return { tag: 'ROUTE', filled: false, tone: 'text-sky-700 dark:text-sky-300' };
    case 'callout':
      if (block.tone === 'missable') {
        return { tag: 'CUTOFF', filled: true, tone: 'text-amber-700 dark:text-amber-300' };
      }
      if (block.tone === 'intel') {
        return { tag: 'BATTLE', filled: false, tone: 'text-violet-700 dark:text-violet-300' };
      }
      if (block.tone === 'achievement') {
        return { tag: 'GOAL', filled: true, tone: 'text-emerald-700 dark:text-emerald-300' };
      }
      if (block.tone === 'spoiler') {
        return { tag: 'STORY', filled: false, tone: 'text-slate-500 dark:text-slate-400' };
      }
      return { tag: 'PREP', filled: false, tone: 'text-teal-700 dark:text-teal-300' };
  }
}

/**
 * Generic Libra/Librascope boilerplate repeated across Chapters 10–13.
 * Only encounter-specific scan guidance (e.g. Merge, Forge Blade, Conjure, Cactuar growth) is rendered.
 */
const GENERIC_SCAN_RULES: Readonly<Record<string, true>> = {
  'For any new entry, use Libra early for affinities. Check the Datalog after the win; repeat encounters fill in missing details.': true,
  'A Librascope fills every currently active target. If using Libra instead, target each species you still need.': true,
  'Use Libra for missing details; check Datalog after the fight.': true,
  'Use Libra early on each incomplete species. Wins add Intel; use a Librascope if you need a guaranteed full entry in this fight.': true,
  'Use a Librascope for all foes present, or use Libra on incomplete targets and check their battle Intel. One Libra may leave details blank.': true,
  'Check incomplete entries before the last enemy falls. One Librascope reveals every enemy currently on the field.': true,
  'Use Libra on this repeatable mark, or a Librascope for the full entry.': true,
  'If an entry is incomplete, scan it in the group where it appears. A Librascope only scans enemies in the current battle.': true,
};

function TextList({ items, clean }: { items?: string[]; clean: (s: string) => string }) {
  if (!items?.length) return null;
  return <ul className="max-w-prose space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 [list-style-type:disc] dark:text-slate-300">{items.map((line) => <li key={line}>{clean(line)}</li>)}</ul>;
}

function TrackRow({ anchorId, inputId, label, shownLabel, ariaLabel, checked, missable, filtered, description, onChange, onLeave, children }: {
  anchorId: string;
  inputId: string;
  label: string;
  shownLabel?: ReactNode;
  ariaLabel: string;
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
      className={`route-anchor flex min-w-0 items-start gap-2 px-2.5 py-2.5 first:rounded-t-xl last:rounded-b-xl ${missable ? 'bg-amber-50/50 dark:bg-amber-500/[0.06]' : ''}`}>
      <CrystalCheckbox id={inputId} checked={checked} onChange={onChange}
        ariaLabel={ariaLabel} describedBy={descriptionId} accent={missable ? 'amber' : 'cyan'} />
      <div className="min-w-0 flex-1 space-y-1 py-1.5 pr-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <strong className={`text-sm font-semibold ${checked ? 'text-slate-500 line-through dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>{shownLabel ?? label}</strong>
          {missable && (
            <span className="rounded-full bg-amber-100/90 px-2 py-0.5 text-[11px] font-medium text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
              Missable
            </span>
          )}
        </div>
        {description && <p id={descriptionId} className="max-w-prose text-sm leading-relaxed text-slate-700 dark:text-slate-300">{description}</p>}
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
    <div className="space-y-1">
      <button type="button" className={`${LINK} gap-1`} aria-expanded={open} aria-controls={listId} onClick={() => setOverride(!open)}>
        <ChevronDown size={14} className={open ? 'rotate-180' : undefined} aria-hidden="true" /> {open ? 'Hide remaining items' : 'Review remaining items'}
      </button>
      <ul id={listId} hidden={!open} className={open ? 'space-y-0.5 sm:grid sm:grid-cols-2 sm:gap-x-4' : 'hidden'}>
        {entries.map(({ id, label }) => {
          const target = targets?.get(id);
          return <li key={id}>{target ? <button type="button" className={`${LINK} text-left`} onClick={() => onJump(target, anchor)}>{label}</button> : <span className="text-sm text-slate-700 dark:text-slate-300">{label}</span>}</li>;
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
  catalystsById, catalystsByName, bhaktiPartsById, allBhaktiParts,
  missionsByNumber, achievementsById, checkpointsById, bossesById, targetsByGate,
  isChecked, onTrackerChange, onTrackerBlur, onToggleGear, onMissionClearChange, onMissionFiveStarChange, onJump,
}: WalkthroughSectionCardProps) {
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);
  const filtered = (id: string, missable: boolean) => (hideCompleted && isChecked(id)) || (missablesOnly && !missable);
  const visible = (id: string, missable: boolean, anchorId = id) => anchorId === revealedTracker || !filtered(id, missable);

  function renderGearDossier(gearId: string, panelId: string, buttonLabel: string, contextName: string) {
    return (
      <GearInlineDossier
        gearId={gearId}
        panelId={panelId}
        buttonLabel={buttonLabel}
        contextName={contextName}
        spoilerSafe={spoilerSafe}
        weaponsById={weaponsById}
        accessoriesById={accessoriesById}
        catalystsByName={catalystsByName}
        catalystsById={catalystsById}
        bhaktiPartsById={bhaktiPartsById}
        allBhaktiParts={allBhaktiParts}
        isChecked={isChecked}
        onToggleGear={onToggleGear}
      />
    );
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
      const dossier = (
        <EnemyInlineDossier
          enemy={enemy}
          panelId={`dossier-${rowAnchor}`}
          displayName={label}
          spoilerSafe={spoilerSafe}
          chapterNumber={chapterNumber}
        />
      );
      if (!visible(id, enemy.missable, rowAnchor)) {
        if (hiddenByComplete && !note) return null;
        return (
          <li key={id} id={rowAnchor} data-route-filtered="true" className="route-anchor space-y-1 px-4 py-3 text-slate-700 dark:text-slate-300">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">{label}</strong>
              {enemy.missable && (
                <span className="rounded-full bg-amber-100/90 px-2 py-0.5 text-[11px] font-medium text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
                  Missable
                </span>
              )}
            </div>
            {note && <p className="max-w-prose text-sm leading-relaxed">{clean(note)}</p>}
            {availability && <p className="text-xs font-medium text-amber-800 dark:text-amber-300">{availability}</p>}
            <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">{telemetry}</p>
            {dossier}
          </li>
        );
      }
      const actual = enemyLabel(enemy, false);
      return (
        <TrackRow key={id} anchorId={rowAnchor} inputId={`chk-${rowAnchor}`} label={label}
          ariaLabel={`Mark ${label} scanned${enemy.missable ? ' (missable)' : ''}`}
          shownLabel={label === actual ? undefined : <SpoilerText safe={label} real={actual} spoilerSafe={spoilerSafe} />}
          checked={isChecked(id)} filtered={filtered(id, enemy.missable)} missable={enemy.missable}
          description={note && clean(note)} onChange={() => onTrackerChange(id, rowAnchor)} onLeave={() => onTrackerBlur(rowAnchor)}>
          {availability && <p className="text-xs font-medium text-amber-800 dark:text-amber-300">{availability}</p>}
          <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">{telemetry}</p>
          {dossier}
        </TrackRow>
      );
    });
  }

  function renderBeat(block: WalkthroughBlock, anchor: string): ReactNode {
    switch (block.kind) {
      case 'prose':
        return (
          <div className="max-w-prose space-y-2.5">
            <p>{clean(block.text)}</p>
            {block.spoilerText && <SpoilerText safe="Story context" real={block.spoilerText} spoilerSafe={spoilerSafe} />}
          </div>
        );
      case 'pickup': {
        const cards = block.sphereIds
          .map((id) => {
            const item = spheresById.get(id)!;
            const gear = item.gearReference;
            const gearKey = gear && !item.conditionalReward ? (gear.startsWith('acc-') ? gear : `wpn-t1-${gear}`) : undefined;
            const name = clean(item.item);
            const mapLabel = clean(item.map);
            const direction = clean(block.note && block.sphereIds.length === 1 ? block.note : item.notes);
            const gearInfo = getInlineGearInfo(gear, weaponsById, accessoriesById, spoilerSafe);
            const hiddenByComplete = hideCompleted && isChecked(id) && id !== revealedTracker;
            if (!visible(id, item.missable)) {
              if (hiddenByComplete) return null;
              return (
                <li
                  key={id}
                  id={id}
                  data-route-filtered="true"
                  className="route-anchor flex min-w-0 flex-col justify-between gap-1.5 rounded-xl border border-slate-200/80 bg-white p-3.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-[#0e1526] dark:text-slate-300"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span aria-hidden="true" className="crystal-diamond shrink-0" />
                      <strong className="font-semibold text-slate-900 dark:text-slate-100">{name}</strong>
                      <span className="text-xs text-slate-500 dark:text-slate-400">· {mapLabel}</span>
                    </div>
                    <p className="max-w-prose text-xs leading-relaxed text-slate-700 dark:text-slate-300">{direction}</p>
                    {gearInfo && (
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {gearInfo.summary}
                        {gearInfo.upgradeLine ? ` · ${gearInfo.upgradeLine}` : ''}
                      </p>
                    )}
                  </div>
                  {gearInfo?.keepWarning && (
                    <p className="border-l-2 border-amber-500 pl-2.5 text-xs font-medium text-amber-900 dark:text-amber-200">
                      {gearInfo.keepWarning}
                    </p>
                  )}
                  {gear && renderGearDossier(gear, `dossier-${id}-${gear}`, 'Upgrade path', name)}
                </li>
              );
            }
            const checked = isChecked(id);
            const isFiltered = filtered(id, item.missable);
            const inputId = `chk-${id}`;
            const descriptionId = `${inputId}-note`;
            return (
              <li
                key={id}
                id={id}
                data-route-filtered={isFiltered || undefined}
                onBlur={isFiltered ? (event) => { if (!event.currentTarget.contains(event.relatedTarget)) onTrackerBlur(id); } : undefined}
                className={`route-anchor flex min-w-0 items-start gap-2 rounded-xl border p-2.5 transition-colors ${
                  item.missable
                    ? 'border-amber-300/80 bg-amber-50/55 dark:border-amber-500/35 dark:bg-amber-500/[0.07]'
                    : checked
                      ? 'border-emerald-300/60 bg-emerald-50/35 dark:border-emerald-500/25 dark:bg-emerald-500/[0.05]'
                      : 'border-slate-200/85 bg-white dark:border-slate-800 dark:bg-[#0e1526]'
                }`}
              >
                <CrystalCheckbox
                  id={inputId}
                  checked={checked}
                  onChange={() => onTrackerChange(id, id, gearKey)}
                  ariaLabel={`Mark ${name} collected${item.missable ? ' (missable)' : ''}`}
                  describedBy={descriptionId}
                  accent={item.missable ? 'amber' : 'cyan'}
                />
                <div className="min-w-0 flex-1 space-y-1.5 py-1.5 pr-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span
                      aria-hidden="true"
                      className={`crystal-diamond shrink-0 ${!checked ? 'crystal-diamond-filled' : ''}`}
                    />
                    <strong
                      className={`text-sm font-semibold ${
                        checked
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {name}
                    </strong>
                    {item.missable && (
                      <span className="rounded-full bg-amber-100/90 px-2 py-0.5 text-[11px] font-medium text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
                        Missable
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{mapLabel}</p>
                  <p id={descriptionId} className="max-w-prose text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {direction}
                  </p>
                  {gearInfo && (
                    <div className="space-y-1 text-xs">
                      <p className="text-slate-600 dark:text-slate-400">{gearInfo.summary}</p>
                      {gearInfo.upgradeLine && (
                        <p className="text-slate-500 dark:text-slate-400">{gearInfo.upgradeLine}</p>
                      )}
                      {gearInfo.keepWarning && (
                        <p className="border-l-2 border-amber-500 pl-2.5 font-medium text-amber-900 dark:text-amber-200">
                          {gearInfo.keepWarning}
                        </p>
                      )}
                    </div>
                  )}
                  {gearKey && (
                    <p className="pt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Also checks off in Treasure Hunter.
                    </p>
                  )}
                  {gear && renderGearDossier(gear, `dossier-${id}-${gear}`, 'Upgrade path', name)}
                </div>
              </li>
            );
          })
          .filter(Boolean);
        if (cards.length === 0) return null;
        return (
          <div className="space-y-2">
            <ul
              className={cards.length >= 2 ? 'grid grid-cols-1 gap-2.5 md:grid-cols-2' : 'grid grid-cols-1 gap-2.5'}
              aria-label="Treasures here"
            >
              {cards}
            </ul>
            {block.note && block.sphereIds.length > 1 && (
              <p className="max-w-prose text-sm text-slate-600 dark:text-slate-400">{clean(block.note)}</p>
            )}
          </div>
        );
      }
      case 'prep':
        return (
          <section className="crystal-panel space-y-3.5 rounded-xl px-4 py-4 sm:px-5">
            <div>
              <span className="ff13-eyebrow">Party setup</span>
              <h4 className="mt-1 font-display text-base font-semibold tracking-wide text-slate-950 dark:text-slate-50">{clean(block.title)}</h4>
            </div>
            {!block.deck?.length && <p className="text-sm text-slate-700 dark:text-slate-300">{block.partyOrder.map((name, slot) => `${slot + 1}. ${clean(name)}`).join(' · ')}</p>}
            {block.crystarium?.length ? <div className="space-y-1"><strong className="text-xs font-semibold text-slate-900 dark:text-slate-100">Spend CP</strong><TextList items={block.crystarium} clean={clean} /></div> : null}
            {block.equipment?.length ? <div className="space-y-1"><strong className="text-xs font-semibold text-slate-900 dark:text-slate-100">Equip</strong><TextList items={block.equipment} clean={clean} /></div> : null}
            {block.shop?.length ? <div className="space-y-1"><strong className="text-xs font-semibold text-slate-900 dark:text-slate-100">At the station</strong><TextList items={block.shop} clean={clean} /></div> : null}
            {block.deck?.length ? <ParadigmDeck deck={block.deck} partyOrder={block.partyOrder} spoilerSafe={spoilerSafe} /> : null}
            <PrepBuildInlineDossier
              partyOrder={block.partyOrder}
              deck={block.deck}
              chapterNumber={chapterNumber}
              panelId={`dossier-${anchor}-prep`}
              title={block.title}
              spoilerSafe={spoilerSafe}
            />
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
            <section className="callout-info space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                Before you accept — Mission {hunt.number}: {clean(hunt.title)} (Rank {hunt.rank})
                {hunt.isWaystone ? ' · Waystone' : ''}
                {hunt.titansTier ? ` · Trial ${hunt.titansTier}` : ''}
              </h4>
              <p className="text-xs leading-relaxed">
                <strong className="text-slate-900 dark:text-slate-100">Stone:</strong> {clean(hunt.stoneLocation)} ·{' '}
                <strong className="text-slate-900 dark:text-slate-100">Unlock:</strong> {clean(hunt.unlockCondition)}
              </p>
              <p className="text-xs leading-relaxed">
                <strong className="text-slate-900 dark:text-slate-100">Mark:</strong>{' '}
                <SpoilerText
                  safe={hunt.targetName.safe}
                  real={hunt.targetName.real}
                  isSpoiler={hunt.targetName.isSpoiler}
                  spoilerSafe={spoilerSafe}
                />{' '}
                ({clean(hunt.targetLocation)}) · <strong className="text-slate-900 dark:text-slate-100">1st clear:</strong> {clean(hunt.firstReward)}
              </p>
              <p className="max-w-prose text-xs leading-relaxed">
                <strong className="text-slate-900 dark:text-slate-100">Strategy:</strong> {clean(hunt.fiveStarTips)}
              </p>
            </section>
          );
        }
        return (
          <section className="callout-info space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">
              Before you start — Missions {hunts.map((h) => h.number).join(', ')}
            </h4>
            <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
              {hunts.map((hunt) => (
                <details key={hunt.id} className="py-1 first:pt-0 last:pb-0">
                  <summary className="flex min-h-11 cursor-pointer items-center py-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    <span>
                      Mission {hunt.number}: {clean(hunt.title)} (Rank {hunt.rank}
                      {hunt.isWaystone ? ' · Waystone' : ''}
                      {hunt.titansTier ? ` · Trial ${hunt.titansTier}` : ''}) —{' '}
                      <span className="font-normal text-slate-600 dark:text-slate-400">
                        {clean(hunt.stoneLocation)} → {clean(hunt.targetLocation)} · 1st clear: {clean(hunt.firstReward)}
                      </span>
                    </span>
                  </summary>
                  <div className="mt-2 space-y-1 pl-3 text-xs leading-relaxed">
                    <p>
                      <strong className="text-slate-900 dark:text-slate-100">Unlock:</strong> {clean(hunt.unlockCondition)} ·{' '}
                      <strong className="text-slate-900 dark:text-slate-100">Mark:</strong>{' '}
                      <SpoilerText
                        safe={hunt.targetName.safe}
                        real={hunt.targetName.real}
                        isSpoiler={hunt.targetName.isSpoiler}
                        spoilerSafe={spoilerSafe}
                      />
                    </p>
                    <p className="max-w-prose">
                      <strong className="text-slate-900 dark:text-slate-100">Strategy:</strong> {clean(hunt.fiveStarTips)}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        );
      }
      case 'encounters': {
        const enemies = renderIntel(block, anchor);
        const hasEnemies = enemies.some(Boolean);
        const showScanRule = GENERIC_SCAN_RULES[block.scanRule.trim()] !== true;
        if (!hasEnemies && !showScanRule) return null;
        return (
          <section className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              <span className="text-violet-700 dark:text-violet-300">Encounter · </span>
              {clean(block.zoneLabel)}
            </h4>
            {showScanRule && <p className="max-w-prose text-sm leading-relaxed text-slate-600 dark:text-slate-400">{clean(block.scanRule)}</p>}
            {hasEnemies && <ul className={ROW_LIST} aria-label="Enemies in this encounter">{enemies}</ul>}
          </section>
        );
      }
      case 'boss': {
        const boss = bossesById.get(block.bossId)!;
        const enemies = renderIntel(block, anchor);
        const intel = enemies.some(Boolean) ? (
          <div className="space-y-1.5 border-t border-slate-200/80 pt-3 dark:border-slate-800/80">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Bestiary scan
            </p>
            <ul
              className="divide-y divide-slate-200/70 rounded-lg border border-slate-200/75 bg-white/75 dark:divide-slate-800/80 dark:border-slate-800/80 dark:bg-[#0b1120]/60"
              aria-label="Boss bestiary entries"
            >
              {enemies}
            </ul>
          </div>
        ) : null;
        const severalTargets = enemies.length > 1;
        return (
          <section id={boss.id} className="route-anchor ff13-boss-plate space-y-4 p-4 sm:p-5">
            <div className="space-y-1">
              <span className="ff13-eyebrow">
                <Swords size={12} aria-hidden="true" /> Boss Battle
              </span>
              <h4 className="font-display text-lg font-semibold tracking-wide text-slate-950 dark:text-slate-50 sm:text-xl">
                <SpoilerText safe={boss.name.safe} real={boss.name.real} isSpoiler={boss.name.isSpoiler} spoilerSafe={spoilerSafe} />
              </h4>
            </div>

            <dl className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200/80 bg-slate-50/75 px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#0b1120]/65">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                  Location
                </dt>
                <dd className="mt-0.5 font-medium text-slate-800 dark:text-slate-200">
                  {clean(boss.location)}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200/80 bg-slate-50/75 px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#0b1120]/65">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                  Party
                </dt>
                <dd className="mt-0.5 font-medium text-slate-800 dark:text-slate-200">
                  {clean(boss.recommendedParty)}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200/80 bg-slate-50/75 px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#0b1120]/65">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-violet-700 dark:text-violet-300">
                  Weaknesses
                </dt>
                <dd className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  {clean(boss.weaknesses)}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200/80 bg-slate-50/75 px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#0b1120]/65">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-sky-700 dark:text-sky-300">
                  Stagger
                </dt>
                <dd className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  {clean(boss.staggerNotes)}
                </dd>
              </div>
            </dl>

            {block.preFightCheck?.length ? (
              <div className="space-y-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
                  Before engaging
                </p>
                <TextList items={block.preFightCheck} clean={clean} />
              </div>
            ) : null}

            {severalTargets && intel}

            {boss.paradigms.length > 0 && (
              <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 dark:border-slate-800 dark:bg-[#0b1120]/70">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-700 dark:text-sky-300">
                  Paradigm deck
                </p>
                <ParadigmDeck deck={boss.paradigms} partyOrder={boss.partyOrder} spoilerSafe={spoilerSafe} />
              </div>
            )}

            {boss.strategy.length > 0 && (
              <div className="space-y-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Strategy &amp; shift cues
                </p>
                <ol className="max-w-prose space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {boss.strategy.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-violet-300/70 bg-violet-50/80 text-[10px] font-semibold tabular-nums text-violet-800 dark:border-violet-400/35 dark:bg-violet-500/15 dark:text-violet-200">
                        {i + 1}
                      </span>
                      <span>{clean(step)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {boss.dropsAndRewards && (
              <p className="border-t border-slate-200/70 pt-3 text-sm text-slate-700 dark:border-slate-800/80 dark:text-slate-300">
                <strong className="font-semibold text-slate-900 dark:text-slate-100">After winning:</strong> {clean(boss.dropsAndRewards)}
              </p>
            )}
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
          const cpLabel = clean(cp.label);
          return <TrackRow key={id} anchorId={id} inputId={`chk-${id}`} label={cpLabel}
            ariaLabel={`Mark goal complete: ${cpLabel}${missable ? ' (missable)' : ''}`}
            checked={isChecked(id)} missable={missable} filtered={filtered(id, missable)} description={clean(cp.detail)}
            onChange={() => onTrackerChange(id, id)} onLeave={() => onTrackerBlur(id)}>
            {cp.spoilerDetail && <SpoilerText safe="Story detail" real={cp.spoilerDetail} spoilerSafe={spoilerSafe} />}
          </TrackRow>;
        });
        function award(
          id: string,
          label: string,
          ariaLabel: string,
          dossier: ReactNode,
          body?: ReactNode,
          keepVisibleWhenMissablesOnly = false,
        ) {
          const row = `${anchor}-${id}`;
          if (!visible(id, false, row)) {
            if (keepVisibleWhenMissablesOnly && missablesOnly && !(hideCompleted && isChecked(id))) {
              return (
                <li key={id} id={row} data-route-filtered="true" className="route-anchor space-y-1 px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                  <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">{label}</strong>
                  {body}
                  {dossier}
                </li>
              );
            }
            return null;
          }
          return <TrackRow key={id} anchorId={row} inputId={`chk-${row}`} label={label} ariaLabel={ariaLabel}
            checked={isChecked(id)} filtered={filtered(id, false)}
            onChange={() => onTrackerChange(id, row)} onLeave={() => onTrackerBlur(row)}>
            {body}
            {dossier}
          </TrackRow>;
        }
        for (const number of missions) {
          const id = ALL_MISSION_IDS[number - 1]!;
          const mission = missionsByNumber.get(number);
          const linkedAnalectId = analectsByMission.get(number);
          const linkedAnalect = linkedAnalectId ? analectsById.get(linkedAnalectId) : undefined;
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
                className="route-anchor space-y-2 px-4 py-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <strong className={`text-sm font-semibold ${fiveStarred ? 'text-slate-500 line-through dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                    {title}
                  </strong>
                  <span className={`text-xs font-medium tabular-nums ${fiveStarred ? 'text-emerald-700 dark:text-emerald-300' : cleared ? 'text-sky-700 dark:text-sky-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    {fiveStarred ? '5★' : cleared ? 'Cleared' : 'Not cleared'}
                  </span>
                </div>
                {mission && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    <strong className="font-medium text-slate-800 dark:text-slate-200">1st clear:</strong> {clean(mission.firstReward)} ·{' '}
                    <strong className="font-medium text-slate-800 dark:text-slate-200">Repeat:</strong> {clean(mission.secondaryReward)}
                    {mission.isWaystone ? ' · Waystone' : ''}
                    {mission.titansTier ? ` · Trial ${mission.titansTier}` : ''}
                  </p>
                )}
                {showControls && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <div className="inline-flex items-center gap-0.5" title="First clear — unlocks the mission reward">
                      <CrystalCheckbox
                        id={`chk-${row}-clear`}
                        checked={cleared}
                        onChange={() => onMissionClearChange(number, row, !cleared)}
                        ariaLabel={`Mark ${title} cleared (unlocks first-clear reward)`}
                        accent="cyan"
                      />
                      <label htmlFor={`chk-${row}-clear`} className="cursor-pointer pr-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                        Cleared
                      </label>
                    </div>
                    <div className="inline-flex items-center gap-0.5" title="Five-star rating — counts toward L’Cie Paragon">
                      <CrystalCheckbox
                        id={`chk-${row}`}
                        checked={fiveStarred}
                        onChange={() => onMissionFiveStarChange(number, row, !fiveStarred)}
                        ariaLabel={`Mark ${title} 5★ (L’Cie Paragon)`}
                        accent="emerald"
                      />
                      <label htmlFor={`chk-${row}`} className="cursor-pointer pr-1 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                        5★
                      </label>
                    </div>
                  </div>
                )}
                {mission && (
                  <MissionInlineDossier
                    mission={mission}
                    panelId={`dossier-${row}`}
                    spoilerSafe={spoilerSafe}
                    linkedAnalect={linkedAnalect}
                    analectCollected={linkedAnalectId ? isChecked(linkedAnalectId) : undefined}
                  />
                )}
              </li>,
            );
          }
          if (linkedAnalectId) analects.add(linkedAnalectId);
        }
        for (const id of trophies) {
          const ach = achievementsById.get(id);
          const title = ach ? `${clean(ach.name)} (${ach.grade})` : clean(ACHIEVEMENT_NAMES[id]!);
          const achBody = ach ? (
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {clean(ach.conditionSafe)}
            </p>
          ) : undefined;
          const achDossier = ach ? (
            <AchievementInlineDossier
              achievement={ach}
              panelId={`dossier-${anchor}-${id}`}
              spoilerSafe={spoilerSafe}
            />
          ) : null;
          milestones.push(award(id, title, `Mark ${title} earned`, achDossier, achBody));
        }
        for (const id of analects) {
          const entry = analectsById.get(id)!;
          const analectTitle = `Analect ${entry.numeral} — ${clean(entry.title)}`;
          const analectBody = (
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {clean(entry.acquisition)}
            </p>
          );
          const linkedMission = entry.linkedMissionNumber
            ? missionsByNumber.get(entry.linkedMissionNumber)
            : undefined;
          const analectDossier = (
            <AnalectInlineDossier
              analect={entry}
              panelId={`dossier-${anchor}-${id}`}
              spoilerSafe={spoilerSafe}
              linkedMission={linkedMission}
            />
          );
          milestones.push(award(id, analectTitle, `Mark ${analectTitle} collected`, analectDossier, analectBody));
        }
        for (const { id, name } of block.treasureRewards ?? []) {
          gear.delete(id);
          const cleanName = clean(name);
          const rewardGear = getInlineGearInfo(id, weaponsById, accessoriesById, spoilerSafe);
          const rewardBody = rewardGear ? (
            <div className="space-y-1 text-xs">
              <p className="text-slate-600 dark:text-slate-400">{rewardGear.summary}{rewardGear.upgradeLine ? ` · ${rewardGear.upgradeLine}` : ''}</p>
              {rewardGear.keepWarning && (
                <p className="border-l-2 border-amber-500 pl-2.5 font-medium text-amber-900 dark:text-amber-200">
                  {rewardGear.keepWarning}
                </p>
              )}
            </div>
          ) : undefined;
          const btnLabel =
            id === 'bhakti-inspect'
              ? 'Inspection details'
              : id.startsWith('bhakti-')
                ? 'Salvage details'
                : 'Upgrade path';
          milestones.push(
            award(
              id,
              cleanName,
              `Mark ${cleanName} collected`,
              renderGearDossier(id, `dossier-${anchor}-${id}`, btnLabel, cleanName),
              rewardBody,
              Boolean(rewardGear?.keepWarning),
            ),
          );
        }
        const hasRows = milestones.some(Boolean);
        if (!hasRows && gear.size === 0) return null;
        return <div className="space-y-2">
          {hasRows && <ul className={ROW_LIST} aria-label="Goals and rewards">{milestones}</ul>}
          {gear.size > 0 && <div className="space-y-1.5">
            {[...gear].map((id) => {
              const gearName = clean(
                resolveGearDisplayName(id, weaponsById, accessoriesById, bhaktiPartsById, catalystsById),
              );
              return (
                <div key={id}>
                  {renderGearDossier(id, `dossier-${anchor}-gear-${id}`, `${gearName} details`, gearName)}
                </div>
              );
            })}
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
          ...(block.requiredIntelIds ?? []).map((id) => ({ id, label: `${enemyLabel(intelById.get(id)!, spoilerSafe)} · Bestiary` })),
          ...(block.requiredCheckpointIds ?? []).map((id) => ({ id, label: clean(checkpointsById.get(id)!.label) })),
        ];
        const unchecked = requirements.filter(({ id }) => !isChecked(id));
        const gateClass = block.access ? 'callout-warn' : 'callout-danger';
        const gateTone = block.access ? 'text-amber-800 dark:text-amber-300' : 'text-rose-700 dark:text-rose-300';
        const gateLabel = block.access === 'temporary' ? 'Temporary lockout' : block.access === 'changed' ? 'World change ahead' : 'Point of no return';
        return (
          <section className={`${gateClass} space-y-2 text-sm text-slate-800 dark:text-slate-200`}>
            <div className="flex items-start gap-2">
              <ShieldAlert className={`mt-0.5 shrink-0 ${gateTone}`} size={17} aria-hidden="true" />
              <div>
                <span className={`text-xs font-medium ${gateTone}`}>{gateLabel}</span>
                <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">{clean(block.title)}</h4>
              </div>
            </div>
            <p className="max-w-prose leading-relaxed text-slate-700 dark:text-slate-300">{clean(block.trigger)}</p>
            {block.unequipReminder && (
              <p className="max-w-prose leading-relaxed">
                <strong className="font-semibold text-slate-900 dark:text-slate-100">Before the party changes:</strong> {clean(block.unequipReminder)}
              </p>
            )}
            {requirements.length > 0 && (
              <p aria-live="polite" className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {unchecked.length > 0 ? `${unchecked.length} left to grab` : 'All caught up here'}
              </p>
            )}
            {unchecked.length > 0 && <CutoffItems anchor={anchor} entries={unchecked} targets={targets} onJump={onJump} />}
          </section>
        );
      }
      case 'route-link':
        return <button type="button" className={`${LINK} text-left`} onClick={() => onJump(block.anchorId ?? block.sectionId)}>{clean(block.label)} →</button>;
      case 'callout': {
        if (block.tone === 'spoiler' && spoilerSafe) {
          return <SpoilerText safe="Story context" real={[block.title, block.body, ...(block.bullets ?? [])].join(' — ')} spoilerSafe />;
        }
        const calloutClass = block.tone === 'missable' ? 'callout-warn' : 'callout-info';
        if (block.fold) {
          return (
            <details className={`${calloutClass} space-y-2 text-sm text-slate-700 dark:text-slate-300`}>
              <summary className="cursor-pointer font-semibold text-slate-900 dark:text-slate-100">{clean(block.title)}</summary>
              <p className="max-w-prose leading-relaxed">{clean(block.body)}</p>
              <TextList items={block.bullets} clean={clean} />
            </details>
          );
        }
        return (
          <aside className={`${calloutClass} space-y-1.5 text-sm text-slate-700 dark:text-slate-300`}>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">{clean(block.title)}</h4>
            <p className="max-w-prose leading-relaxed">{clean(block.body)}</p>
            <TextList items={block.bullets} clean={clean} />
          </aside>
        );
      }
    }
  }

  const renderedBeats: { anchor: string; block: WalkthroughBlock; content: ReactNode }[] = [];
  for (let index = 0; index < section.narrative.length; index += 1) {
    const block = section.narrative[index]!;
    const anchor = routeBlockId(section.id, index);
    const content = renderBeat(block, anchor);
    if (content !== null) renderedBeats.push({ anchor, block, content });
  }

  const beats = (
    <div className="crystarium-spine space-y-5 text-[15px] leading-relaxed text-slate-800 before:hidden dark:text-slate-200 sm:space-y-6 sm:pl-6 sm:before:block">
      {renderedBeats.map(({ anchor, block, content }, idx) => {
        const meta = beatNodeMeta(block);
        const prevBlock = idx > 0 ? renderedBeats[idx - 1]!.block : undefined;
        const hideRepeatedStoryTag = block.kind === 'prose' && prevBlock?.kind === 'prose';
        return (
          <div key={anchor} id={anchor} className="route-anchor relative">
            <span
              aria-hidden="true"
              className={`crystal-diamond hidden sm:absolute sm:-left-[21px] sm:block ${
                hideRepeatedStoryTag ? 'sm:top-[0.4375rem]' : 'sm:top-[0.1875rem]'
              } ${meta.filled ? 'crystal-diamond-filled' : ''}`}
            />
            {!hideRepeatedStoryTag && (
              <div className="mb-1.5 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`crystal-diamond shrink-0 sm:hidden ${
                    meta.filled ? 'crystal-diamond-filled' : ''
                  }`}
                />
                <span className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${meta.tone}`}>
                  {meta.tag}
                </span>
              </div>
            )}
            {content}
          </div>
        );
      })}
    </div>
  );

  return (
    <article id={section.id} className="route-anchor max-w-4xl border-t border-slate-200 pb-8 pt-6 first:border-t-0 first:pt-2 focus:outline-none dark:border-slate-800 sm:pb-10 sm:pt-7">
      <header className="mb-5 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <span className="ff13-eyebrow tabular-nums">
            Area {String(section.order).padStart(2, '0')}
            {section.optional ? ' · Optional' : ''}
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold tracking-wide text-slate-950 dark:text-slate-50 sm:text-2xl">
            {section.safeTitle ? <SpoilerText safe={section.safeTitle} real={section.title} spoilerSafe={spoilerSafe} /> : clean(section.title)}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {section.partyReal ? <SpoilerText safe={section.party} real={section.partyReal} spoilerSafe={spoilerSafe} /> : clean(section.party)}
          </p>
        </div>
        <button type="button" onClick={onBookmark} aria-pressed={bookmarked}
          className={`inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${bookmarked ? 'border-sky-500/45 bg-sky-500/12 text-sky-800 dark:border-sky-400/45 dark:bg-sky-400/15 dark:text-sky-200' : 'border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-800 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'}`}>
          <Bookmark size={14} className={bookmarked ? 'fill-current' : undefined} aria-hidden="true" /> {bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
      </header>
      {section.cutoffWarning && <p className="callout-warn mb-4 max-w-prose text-sm text-slate-800 dark:text-slate-200">{clean(section.cutoffWarning)}</p>}
      {section.optional ? <details data-route-detour className="space-y-4">
        <summary className="w-fit cursor-pointer py-1 text-sm font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200">Optional side route</summary>
        {beats}
      </details> : beats}
    </article>
  );
}
