import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import {
  ACCESSORY_CHAINS,
  ALL_TREASURE_IDS,
  BHAKTI_PARTS,
  CATALYSTS,
  COMPONENT_RANK_EXP_TABLE,
  TRAPEZOHEDRON_3X_DISMANTLE_LINES,
  TREASURE_HUNTER_CATALYST_BUDGET,
  TREASURE_HUNTER_GIL_SUMMARY,
  ULTIMATE_WEAPON_KEYS,
  UPGRADE_MULTIPLIER_GUIDE,
  WEAPON_FAMILIES,
} from '../../data/treasureHunter';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { CharacterId } from '../../types/guide';
import { TreasureUpgradeTreeSvg } from '../svg/TreasureUpgradeTreeSvg';
import { AtbProgressBar } from '../ui/AtbProgressBar';
import { CrystalCheckbox } from '../ui/CrystalCheckbox';
import { GameIcon, MenuCursor, type GameIconName } from '../ui/GameIcons';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { TrapBadge } from '../ui/ScopeBadge';
import { SpoilerText } from '../ui/SpoilerText';

export interface TreasureJumpRequest {
  subTab: 'accessories' | 'weapons' | 'catalysts';
  anchorId?: string;
  nonce: number;
}

interface TreasureHunterViewProps {
  jumpRequest?: TreasureJumpRequest | null;
  onJumpHandled?: (nonce: number) => void;
}

type AccessoryFilter = 'all' | 'fatal' | 'limited' | 'buyable';

const CHARACTER_TABS: { id: 'all' | CharacterId; label: string }[] = [
  { id: 'all', label: 'All 6' },
  { id: 'lightning', label: 'Lightning' },
  { id: 'sazh', label: 'Sazh' },
  { id: 'snow', label: 'Snow' },
  { id: 'hope', label: 'Hope' },
  { id: 'vanille', label: 'Vanille' },
  { id: 'fang', label: 'Fang' },
];

const FILTER_ACTIVE =
  'rounded-[2px] border-sky-700/75 bg-sky-600/12 font-display font-bold uppercase tracking-wider text-sky-950 dark:border-sky-400/65 dark:bg-sky-400/18 dark:text-sky-100';
const FILTER_IDLE =
  'rounded-[2px] border-[#b6cbe2] bg-white font-display font-semibold uppercase tracking-wider text-[#283d57] hover:border-sky-600/60 hover:bg-sky-50 hover:text-[#0f1c2e] dark:border-sky-300/20 dark:bg-[#060b14]/70 dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:bg-sky-950/70 dark:hover:text-sky-100';

const WEAPON_IDS = ALL_TREASURE_IDS.filter((id) => id.startsWith('wpn-'));
const ACCESSORY_IDS = ALL_TREASURE_IDS.filter((id) => id.startsWith('acc-'));

const WEAPON_HAYSTACK = new Map(
  WEAPON_FAMILIES.map((w) => [
    w.id,
    `${w.characterName} ${w.tier1Name} ${w.tier2Name} ${w.tier3Name} ${w.tier1Catalyst} ${w.shopName} ${w.synthesisGroup} ${w.specialProperty}`.toLowerCase(),
  ]),
);

const CHAIN_DISPLAY_TITLE: Readonly<Record<string, string>> = {
  'chain-hp-bangles': 'Stat Boosters — HP Bangles',
  'chain-str-mag': 'Stat Boosters — Strength & Magic',
};

function formatStarCap(preStarLevel: number): string {
  return `Lv. ${preStarLevel} → ★`;
}

const CHAIN_HAYSTACK = new Map(
  ACCESSORY_CHAINS.map((chain) => {
    const text = `${chain.category} ${chain.tiers.map((tier) => `${tier.name} ${tier.source}`).join(' ')} ${chain.trapWarning ?? ''}`;
    return [chain.id, { safe: redactSpoilers(text, true).toLowerCase(), full: text.toLowerCase() }];
  }),
);

export function TreasureHunterView({ jumpRequest, onJumpHandled }: TreasureHunterViewProps) {
  const { state, isChecked, toggleChecked, setCheckedMany } = useGuideProgress();
  const [subTab, setSubTab] = useState<'accessories' | 'weapons' | 'catalysts'>('accessories');
  const [charFilter, setCharFilter] = useState<'all' | CharacterId>('all');
  const [trapFilter, setTrapFilter] = useState<AccessoryFilter>('all');
  const [query, setQuery] = useState('');

  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!jumpRequest) return;
    setSubTab(jumpRequest.subTab);
    setCharFilter('all');
    setTrapFilter('all');
    setQuery('');
    const nonce = jumpRequest.nonce;
    if (jumpRequest.anchorId) {
      const targetId = jumpRequest.anchorId;
      const timer = window.setTimeout(() => {
        scrollElementIntoView(document.getElementById(targetId));
        onJumpHandled?.(nonce);
      }, 70);
      return () => window.clearTimeout(timer);
    }
    onJumpHandled?.(nonce);
  }, [jumpRequest, onJumpHandled]);

  const { heldTotal, heldWeapons, heldAccessories } = useMemo(() => {
    let w = 0;
    for (const id of WEAPON_IDS) if (isChecked(id)) w += 1;
    let a = 0;
    for (const id of ACCESSORY_IDS) if (isChecked(id)) a += 1;
    return { heldTotal: w + a, heldWeapons: w, heldAccessories: a };
  }, [isChecked]);

  const pct = Math.round((heldTotal / ALL_TREASURE_IDS.length) * 100);

  const filteredWeapons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WEAPON_FAMILIES.filter((w) => {
      if (charFilter !== 'all' && w.character !== charFilter) return false;
      if (q && !(WEAPON_HAYSTACK.get(w.id) ?? '').includes(q)) return false;
      return true;
    });
  }, [charFilter, query]);

  const filteredChains = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACCESSORY_CHAINS.filter((chain) => {
      if (trapFilter === 'fatal' && chain.trapSeverity !== 'fatal') return false;
      if (
        trapFilter === 'limited' &&
        chain.trapSeverity !== 'limited' &&
        chain.trapSeverity !== 'high-risk'
      ) {
        return false;
      }
      if (trapFilter === 'buyable' && chain.trapSeverity !== 'buyable') return false;
      if (q && !CHAIN_HAYSTACK.get(chain.id)![spoilerSafe ? 'safe' : 'full'].includes(q)) {
        return false;
      }
      return true;
    });
  }, [trapFilter, query, spoilerSafe]);

  const filteredUltimates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ULTIMATE_WEAPON_KEYS.filter((u) => {
      if (charFilter !== 'all' && u.character !== charFilter) return false;
      if (q && !`${u.name} ${u.characterName} ${u.catalyst}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [charFilter, query]);

  const filteredCatalysts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALYSTS;
    return CATALYSTS.filter((c) =>
      redactSpoilers(`${c.name} ${c.shopPrice ?? ''} ${c.bestFarmSource} ${c.usedFor}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [query, spoilerSafe]);

  const filteredBudgetRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TREASURE_HUNTER_CATALYST_BUDGET;
    return TREASURE_HUNTER_CATALYST_BUDGET.filter((r) =>
      redactSpoilers(`${r.catalyst} ${r.freePickups} ${r.notes}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [query, spoilerSafe]);

  const filteredBhaktiParts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BHAKTI_PARTS;
    return BHAKTI_PARTS.filter((p) =>
      redactSpoilers(`${p.name} ${p.location} ${p.note}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [query, spoilerSafe]);

  const subTabs: {
    id: 'accessories' | 'weapons' | 'catalysts';
    label: string;
    icon: GameIconName;
  }[] = [
    { id: 'accessories', label: `Accessories (${heldAccessories}/119)`, icon: 'accessory' },
    { id: 'weapons', label: `Weapons (${heldWeapons}/102)`, icon: 'treasure' },
    {
      id: 'catalysts',
      label: spoilerSafe ? 'Catalysts & Progress Check' : 'Catalysts & Bhakti',
      icon: 'catalyst',
    },
  ];

  const switchSubTab = (next: 'accessories' | 'weapons' | 'catalysts', shouldFocus = false) => {
    setSubTab(next);
    if (shouldFocus) {
      document.getElementById(`th-tab-${next}`)?.focus();
    }
  };

  return (
    <div className="space-y-4">
      {/* Header & Golden Safety Rule */}
      <section className="crystal-panel space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-1">
            <span className="ff13-eyebrow">221 Weapons &amp; Accessories</span>
            <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-wide text-slate-950 dark:text-slate-50">
              <GameIcon name="treasure" className="ff13-section-icon" />
              <span>Treasure Hunter</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Hold all 221 items at least once — you don&apos;t need them in your inventory at the
              same time. Never sell or dismantle any weapon or accessory until you&apos;ve upgraded
              through every form it leads to.
            </p>
          </div>

          <div className="text-left font-mono tabular-nums sm:text-right">
            <p className="text-2xl text-[#0f1c2e] dark:text-sky-50">
              {heldTotal}/{ALL_TREASURE_IDS.length}
            </p>
            <p className="text-xs text-[#4a627d] dark:text-sky-200/75">
              {heldWeapons}/102 weapons · {heldAccessories}/119 accessories
            </p>
          </div>
        </div>

        <AtbProgressBar percent={pct} />

        <div className="callout-danger space-y-1 text-xs text-slate-700 dark:text-slate-300">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Do not sell Elemental Rings or Charms
          </p>
          <p className="leading-relaxed">
            None of the 18 <strong>Elemental Rings</strong> are sold in shops, and only 6{' '}
            <strong>Elemental Charms</strong> exist. Level a Charm to ★ and dismantle it to recover
            its Tier-1 Ring; wait to turn a Charm into a Twenty-Sided Die until its Ring family is
            finished.
          </p>
        </div>
      </section>

      {/* Collapsible Upgrade Diagram */}
      <details className="group crystal-panel">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-[#0f1c2e] hover:bg-sky-600/5 dark:text-sky-50 dark:hover:bg-sky-400/10 [&::-webkit-details-marker]:hidden">
          <span className="font-display tracking-wide">How Weapon Upgrades &amp; Elemental Rings Work</span>
          <ChevronDown
            className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-180 dark:text-slate-400"
            aria-hidden="true"
          />
        </summary>
        <div className="border-t border-slate-200/70 p-4 dark:border-slate-800/80">
          <TreasureUpgradeTreeSvg spoilerSafe={spoilerSafe} />
        </div>
      </details>

      {/* Sub-navigation + search with full ARIA tablist semantics */}
      <div className="crystal-panel flex flex-wrap items-center justify-between gap-3 p-3.5">
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Treasure Hunter catalog section"
          onKeyDown={(e) => {
            const idx = subTabs.findIndex((t) => t.id === subTab);
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              switchSubTab(subTabs[(idx + 1) % subTabs.length]!.id, true);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              switchSubTab(subTabs[(idx - 1 + subTabs.length) % subTabs.length]!.id, true);
            }
          }}
        >
          {subTabs.map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`th-tab-${tab.id}`}
                type="button"
                role="tab"
                tabIndex={active ? 0 : -1}
                aria-selected={active}
                aria-controls={`th-panel-${tab.id}`}
                onClick={() => switchSubTab(tab.id)}
                className="ff13-menu-row ff13-menu-tab inline-flex min-h-10 items-center gap-1.5 px-3 py-1.5 text-xs tabular-nums"
              >
                <MenuCursor />
                <GameIcon name={tab.icon} className="h-4 w-4 text-sky-700 dark:text-sky-300" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[230px] flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter weapons, rings, charms..."
            aria-label="Filter Treasure Hunter catalog"
            className="h-10 w-full rounded-[2px] border border-slate-200 bg-white pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-sm"
          />
        </div>
      </div>

      {/* Accessories TabPanel */}
      {subTab === 'accessories' && (
        <section
          id="th-panel-accessories"
          role="tabpanel"
          aria-labelledby="th-tab-accessories"
          className="space-y-4"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'All items' },
                { id: 'fatal', label: 'Do not sell (Rings & Charms)' },
                { id: 'limited', label: 'Limited items' },
                { id: 'buyable', label: 'Shop / Farmable' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={trapFilter === f.id}
                onClick={() => setTrapFilter(f.id)}
                className={`rounded-[2px] border px-3 py-1.5 text-xs font-medium transition ${
                  trapFilter === f.id ? FILTER_ACTIVE : FILTER_IDLE
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredChains.length === 0 && (
              <p
                role="status"
                className="crystal-panel p-6 text-center text-sm text-[#4a627d] dark:text-slate-400"
              >
                No accessories match these filters.
              </p>
            )}
            {filteredChains.map((chain) => {
              const chainLabel = CHAIN_DISPLAY_TITLE[chain.id] ?? chain.category;
              const tierIds = chain.tiers.map((t) => t.id);
              const doneCount = tierIds.filter((id) => isChecked(id)).length;
              const allDone = doneCount === tierIds.length;
              return (
                <div key={chain.id} id={chain.id} className="crystal-panel overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 px-4 py-3 dark:border-slate-800/80">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-semibold tracking-wide text-slate-900 dark:text-slate-100">
                        {chainLabel}
                      </h3>
                      <TrapBadge severity={chain.trapSeverity} />
                      <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        {doneCount}/{tierIds.length} held
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`${allDone ? 'Clear group' : 'Mark all held'}: ${chainLabel}`}
                      onClick={() => setCheckedMany(tierIds, !allDone)}
                      className="inline-flex min-h-8 items-center rounded-[2px] border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {allDone ? 'Clear group' : 'Mark all'}
                    </button>
                  </div>

                  {chain.trapWarning && (
                    <div className="border-b border-slate-200/70 px-4 py-3 dark:border-slate-800/80">
                      <div
                        className={`${
                          chain.trapSeverity === 'fatal' ? 'callout-danger' : 'callout-warn'
                        } space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200`}
                      >
                        <RecoveryBadge
                          status={
                            chain.id === 'chain-elemental-rings' || chain.id === 'chain-auto-buffs'
                              ? 'dismantle-backup'
                              : 'permanent'
                          }
                        />
                        <p>{redactSpoilers(chain.trapWarning, spoilerSafe)}</p>
                      </div>
                    </div>
                  )}

                  <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                    {chain.tiers.map((tier) => {
                      const done = isChecked(tier.id);
                      return (
                        <li
                          key={tier.id}
                          id={tier.id}
                          className={`route-anchor flex items-start gap-2 px-3 py-2 sm:px-4 ${
                            done ? 'bg-emerald-50/35 dark:bg-emerald-500/[0.04]' : ''
                          }`}
                        >
                          <CrystalCheckbox
                            id={`chk-${tier.id}`}
                            checked={done}
                            onChange={() => toggleChecked(tier.id)}
                            ariaLabel={`Mark accessory held: ${tier.name}`}
                            accent={chain.trapSeverity === 'fatal' ? 'crimson' : 'cyan'}
                          />
                          <div className="min-w-0 flex-1 py-1.5">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <span
                                className={`text-sm font-semibold ${
                                  done
                                    ? 'text-slate-500 line-through dark:text-slate-400'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {tier.name}
                              </span>
                              <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                                {formatStarCap(tier.preStarLevel)} · Rank {tier.rank}
                              </span>
                              {tier.catalystToNext && (
                                <span className="text-xs font-medium text-sky-700 dark:text-sky-300">
                                  → {tier.catalystToNext}
                                  {tier.catalystGil
                                    ? ` (${tier.catalystGil.toLocaleString()} Gil)`
                                    : ''}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                              {redactSpoilers(tier.source, spoilerSafe)}
                            </p>
                            {(() => {
                              const needsStar = Boolean(tier.catalystToNext || tier.hasDismantleUse);
                              const promoteExp = tier.expFromPromote;
                              const promoteGil = tier.componentGilFromPromote;
                              const promoteRecipe = tier.recipeFromPromote;

                              if (!needsStar) {
                                const optExp =
                                  !tier.canAcquireAtLv1 && promoteExp !== undefined
                                    ? promoteExp
                                    : tier.expFromLv1;
                                const optGil =
                                  !tier.canAcquireAtLv1 && promoteGil !== undefined
                                    ? promoteGil
                                    : tier.componentGilFromLv1;
                                return (
                                  <p className="mt-1 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                                    No upgrade needed for Treasure Hunter (optional max:{' '}
                                    {optExp.toLocaleString()} EXP, est. {optGil.toLocaleString()}{' '}
                                    Gil
                                    {tier.promotesToStar && tier.promotedFromName
                                      ? `; already ★ if promoted from ${tier.promotedFromName}★`
                                      : ''}
                                    ).
                                  </p>
                                );
                              }

                              if (
                                !tier.canAcquireAtLv1 &&
                                promoteExp !== undefined &&
                                promoteGil !== undefined &&
                                promoteRecipe &&
                                tier.promotedFromName
                              ) {
                                return (
                                  <p className="mt-1 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                                    <strong className="font-medium text-slate-700 dark:text-slate-300">
                                      From {tier.promotedFromName}★ to ★:
                                    </strong>{' '}
                                    +{promoteExp.toLocaleString()} EXP (est.{' '}
                                    {promoteGil.toLocaleString()} Gil: {promoteRecipe})
                                  </p>
                                );
                              }

                              return (
                                <p className="mt-1 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                                  <strong className="font-medium text-slate-700 dark:text-slate-300">
                                    To ★:
                                  </strong>{' '}
                                  {tier.expFromLv1.toLocaleString()} EXP (est.{' '}
                                  {tier.componentGilFromLv1.toLocaleString()} Gil:{' '}
                                  {tier.recipeFromLv1})
                                  {tier.promotesToStar && tier.promotedFromName && (
                                    <>
                                      {' '}
                                      ·{' '}
                                      <span className="text-sky-800 dark:text-sky-300">
                                        Already ★ if upgraded from {tier.promotedFromName}★
                                      </span>
                                    </>
                                  )}
                                  {!tier.promotesToStar &&
                                    promoteExp !== undefined &&
                                    promoteGil !== undefined &&
                                    promoteRecipe &&
                                    tier.promotedFromName && (
                                      <>
                                        {' '}
                                        ·{' '}
                                        <span className="text-sky-800 dark:text-sky-300">
                                          If upgraded from {tier.promotedFromName}★: +
                                          {promoteExp.toLocaleString()} EXP (est.{' '}
                                          {promoteGil.toLocaleString()} Gil: {promoteRecipe})
                                        </span>
                                      </>
                                    )}
                                </p>
                              );
                            })()}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {chain.dismantleNote && (
                    <p className="border-t border-slate-200/70 bg-slate-50/70 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800/80 dark:bg-slate-900/50 dark:text-slate-300">
                      <strong className="font-medium text-slate-800 dark:text-slate-200">
                        Dismantle note:
                      </strong>{' '}
                      {redactSpoilers(chain.dismantleNote, spoilerSafe)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Weapons TabPanel */}
      {subTab === 'weapons' && (
        <section
          id="th-panel-weapons"
          role="tabpanel"
          aria-labelledby="th-tab-weapons"
          className="space-y-4"
        >
          <div className="crystal-panel overflow-hidden">
            <div className="space-y-1 border-b border-slate-200/70 px-4 py-3.5 dark:border-slate-800/80">
              <span className="ff13-eyebrow">Final Tier Forgings</span>
              <h3 className="font-display text-base font-semibold tracking-wide text-slate-900 dark:text-slate-100">
                Tier-3 Ultimate Weapons (6 total · 1 Trapezohedron each)
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                All 8 Tier-2 weapons for a character upgrade into the same Tier-3 weapon name, so
                you only need to forge <strong>one</strong> per character.
              </p>
            </div>
            <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
              {filteredUltimates.map((u) => {
                const done = isChecked(u.id);
                return (
                  <li
                    key={u.id}
                    id={u.id}
                    className={`route-anchor flex items-center gap-2 px-3 py-2 sm:px-4 ${
                      done ? 'bg-emerald-50/35 dark:bg-emerald-500/[0.04]' : ''
                    }`}
                  >
                    <CrystalCheckbox
                      id={`chk-${u.id}`}
                      checked={done}
                      onChange={() => toggleChecked(u.id)}
                      ariaLabel={`Mark Tier-3 weapon held: ${u.name} (${u.characterName})`}
                      accent="emerald"
                    />
                    <div className="min-w-0 flex-1">
                      <span
                        className={`text-sm font-semibold ${
                          done
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {u.name}
                      </span>
                      <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                        {u.characterName} · {u.catalyst}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CHARACTER_TABS.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={charFilter === c.id}
                onClick={() => setCharFilter(c.id)}
                className={`rounded-[2px] border px-3 py-1.5 text-xs font-medium transition ${
                  charFilter === c.id ? FILTER_ACTIVE : FILTER_IDLE
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="crystal-panel overflow-hidden">
            {filteredWeapons.length === 0 ? (
              <p
                role="status"
                className="p-6 text-center text-sm text-slate-500 dark:text-slate-400"
              >
                No weapons match these filters.
              </p>
            ) : (
              <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                {filteredWeapons.map((w) => {
                  const t1Id = `wpn-t1-${w.id}`;
                  const t2Id = `wpn-t2-${w.id}`;
                  const t1Done = isChecked(t1Id);
                  const t2Done = isChecked(t2Id);
                  return (
                    <li
                      key={w.id}
                      id={w.id}
                      className="route-anchor space-y-2 px-3 py-3 sm:px-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                            {w.characterName} → {w.tier3Name}
                          </span>
                          {w.dismantleTrapYield === 3 && (
                            <span className="hud-badge border-emerald-600/35 bg-emerald-50 text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-200">
                              3× Trap Dismantle (Lv. 99 → ★)
                            </span>
                          )}
                          {w.dismantleTrapYield === 0 && (
                            <span className="hud-badge border-rose-600/40 bg-rose-50 text-rose-900 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200">
                              0-Trap Warning — Do Not Dismantle
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {w.shopName} · Synth: {w.synthesisGroup}
                        </span>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <div
                          id={t1Id}
                          className={`route-anchor flex items-start gap-1.5 rounded-[2px] border border-slate-200/70 px-2 py-2 dark:border-slate-800/80 ${
                            t1Done ? 'bg-emerald-50/45 dark:bg-emerald-500/[0.06]' : 'bg-slate-50/40 dark:bg-slate-900/35'
                          }`}
                        >
                          <CrystalCheckbox
                            id={`chk-${t1Id}`}
                            checked={t1Done}
                            onChange={() => toggleChecked(t1Id)}
                            ariaLabel={`Mark Tier-1 weapon held: ${w.tier1Name}`}
                          />
                          <div className="min-w-0 flex-1 py-0.5">
                            <p className="text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                              Tier 1 · {formatStarCap(w.tier1PreStarLevel)} · Rank {w.tier1Rank}
                            </p>
                            <p
                              className={`text-sm font-semibold ${
                                t1Done
                                  ? 'text-slate-500 line-through dark:text-slate-400'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {w.tier1Name}
                            </p>
                            <p className="mt-1 text-[11px] tabular-nums text-slate-600 dark:text-slate-400">
                              {w.tier1ExpToStar.toLocaleString()} EXP (est.{' '}
                              {w.tier1ComponentGil.toLocaleString()} Gil: {w.tier1Recipe}) +{' '}
                              {w.tier1Catalyst} ({w.tier1CatalystGil.toLocaleString()} Gil)
                            </p>
                          </div>
                        </div>

                        <div
                          id={t2Id}
                          className={`route-anchor flex items-start gap-1.5 rounded-[2px] border border-slate-200/70 px-2 py-2 dark:border-slate-800/80 ${
                            t2Done ? 'bg-emerald-50/45 dark:bg-emerald-500/[0.06]' : 'bg-slate-50/40 dark:bg-slate-900/35'
                          }`}
                        >
                          <CrystalCheckbox
                            id={`chk-${t2Id}`}
                            checked={t2Done}
                            onChange={() => toggleChecked(t2Id)}
                            ariaLabel={`Mark Tier-2 weapon held: ${w.tier2Name}`}
                          />
                          <div className="min-w-0 flex-1 py-0.5">
                            <p className="text-[11px] font-medium tabular-nums text-sky-700 dark:text-sky-300">
                              Tier 2 · {w.tier2StartLevel} → {formatStarCap(w.tier2PreStarLevel)} ·
                              Rank {w.tier2Rank}
                            </p>
                            <p
                              className={`text-sm font-semibold ${
                                t2Done
                                  ? 'text-slate-500 line-through dark:text-slate-400'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {w.tier2Name}
                            </p>
                            <p className="mt-1 text-[11px] tabular-nums text-slate-600 dark:text-slate-400">
                              Optional for {w.tier3Name}: +{w.tier2ExpFromPromote.toLocaleString()}{' '}
                              EXP (est. {w.tier2ComponentGil.toLocaleString()} Gil:{' '}
                              {w.tier2Recipe}) + Trapezohedron.
                              {w.dismantleTrapYield === 3
                                ? ` Leveling ${w.tier3Name} to Lv. 99 → ★ for 3× Trap dismantle adds +${w.tier3ExpFromPromote.toLocaleString()} EXP (est. ${w.tier3ComponentGil.toLocaleString()} Gil).`
                                : ` Maxing ${w.tier3Name} to Lv. 99 → ★ (+${w.tier3ExpFromPromote.toLocaleString()} EXP) is not needed for Treasure Hunter.`}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="px-1 text-xs text-slate-600 dark:text-slate-400">
                        <strong className="font-medium text-slate-800 dark:text-slate-200">
                          Source:
                        </strong>{' '}
                        {redactSpoilers(w.tier1Source, spoilerSafe)} ·{' '}
                        <strong className="font-medium text-slate-800 dark:text-slate-200">
                          Passive:
                        </strong>{' '}
                        {w.specialProperty}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Catalysts & Bhakti TabPanel */}
      {subTab === 'catalysts' && (
        <section
          id="th-panel-catalysts"
          role="tabpanel"
          aria-labelledby="th-tab-catalysts"
          className="space-y-4"
        >
          <div className="crystal-panel p-4 sm:p-5">
            <span className="ff13-eyebrow">Upgrade Economy</span>
            <h3 className="mt-1 font-display text-lg font-semibold tracking-wide text-slate-900 dark:text-slate-100">
              Transformation Catalysts &amp; Shop Prices
            </h3>
            <div
              role="region"
              tabIndex={0}
              aria-label="Transformation catalysts and shop prices"
              className="mt-3 overflow-x-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-3 font-medium">Catalyst</th>
                    <th className="py-2 pr-3 font-medium">Shop &amp; price</th>
                    <th className="py-2 pr-3 font-medium">Best farm source</th>
                    <th className="py-2 font-medium">Used for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                  {filteredCatalysts.map((cat) => (
                    <tr key={cat.id} id={cat.id} className="route-anchor">
                      <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">
                        {cat.name}
                      </td>
                      <td className="py-2.5 pr-3 tabular-nums text-slate-700 dark:text-slate-300">
                        {cat.shopPrice}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-700 dark:text-slate-300">
                        {redactSpoilers(cat.bestFarmSource, spoilerSafe)}
                      </td>
                      <td className="py-2.5 text-slate-600 dark:text-slate-400">
                        {redactSpoilers(cat.usedFor, spoilerSafe)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="crystal-panel space-y-4 p-4 sm:p-5">
            <div>
              <span className="ff13-eyebrow">3× Multiplier &amp; Minimum Totals</span>
              <h3 className="mt-1 font-display text-lg font-semibold tracking-wide text-slate-900 dark:text-slate-100">
                Upgrade Formula, Minimum Catalyst Budget &amp; 3× Trapezohedron Dismantles
              </h3>
            </div>

            <div className="grid gap-2.5 md:grid-cols-3">
              {UPGRADE_MULTIPLIER_GUIDE.map((step) => (
                <div
                  key={step.label}
                  className="rounded-[2px] border border-slate-200/80 bg-slate-50/75 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/55"
                >
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{step.label}</p>
                  <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                    {redactSpoilers(step.detail, spoilerSafe)}
                  </p>
                </div>
              ))}
            </div>

            {/* Consolidated Treasure Hunter Shopping & Upgrade Estimate */}
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-[2px] border border-sky-600/25 bg-sky-50/60 p-3 text-xs dark:border-sky-400/25 dark:bg-sky-500/10">
                <p className="font-medium text-slate-600 dark:text-slate-300">
                  Min. Catalyst Shop Cost
                </p>
                <p className="mt-1 font-mono text-base font-bold tabular-nums text-sky-900 dark:text-sky-200">
                  {TREASURE_HUNTER_GIL_SUMMARY.minimumCatalystShopGil.toLocaleString()} Gil
                </p>
                <p className="mt-0.5 text-[11px] tabular-nums text-slate-600 dark:text-slate-400">
                  Drops to{' '}
                  {TREASURE_HUNTER_GIL_SUMMARY.minimumCatalystShopGilWithTiaraDismantle.toLocaleString()}{' '}
                  Gil if dismantling a free Tetradic Tiara★
                </p>
              </div>
              <div className="rounded-[2px] border border-slate-200/80 bg-slate-50/75 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/55">
                <p className="font-medium text-slate-600 dark:text-slate-300">
                  48 Tier-1 Weapons (Est. Parts)
                </p>
                <p className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  ~{TREASURE_HUNTER_GIL_SUMMARY.allTier1WeaponComponentGil.toLocaleString()} Gil
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                  3× Sturdy Bone + Superconductor / Reactor plan
                </p>
              </div>
              <div className="rounded-[2px] border border-slate-200/80 bg-slate-50/75 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/55">
                <p className="font-medium text-slate-600 dark:text-slate-300">
                  6 Cheapest Tier-2 + {TREASURE_HUNTER_GIL_SUMMARY.mandatoryAccessoryCount} Accessories
                </p>
                <p className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  ~
                  {(
                    TREASURE_HUNTER_GIL_SUMMARY.sixCheapestTier2ComponentGil +
                    TREASURE_HUNTER_GIL_SUMMARY.mandatoryAccessoryComponentGil
                  ).toLocaleString()}{' '}
                  Gil
                </p>
                <p className="mt-0.5 text-[11px] tabular-nums text-slate-600 dark:text-slate-400">
                  {TREASURE_HUNTER_GIL_SUMMARY.sixCheapestTier2ComponentGil.toLocaleString()} T2 +{' '}
                  {TREASURE_HUNTER_GIL_SUMMARY.mandatoryAccessoryComponentGil.toLocaleString()} accs
                </p>
              </div>
              <div className="rounded-[2px] border border-emerald-600/30 bg-emerald-50/60 p-3 text-xs dark:border-emerald-400/25 dark:bg-emerald-500/10">
                <p className="font-medium text-slate-600 dark:text-slate-300">
                  Est. Total Upgrade Cost
                </p>
                <p className="mt-1 font-mono text-base font-bold tabular-nums text-emerald-900 dark:text-emerald-200">
                  ~{TREASURE_HUNTER_GIL_SUMMARY.combinedMinimumGil.toLocaleString()} Gil
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                  Farming Scarletite, Dark Matter &amp; Traps
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {redactSpoilers(TREASURE_HUNTER_GIL_SUMMARY.notes, spoilerSafe)}
            </p>

            <div
              role="region"
              tabIndex={0}
              aria-label="Minimum catalyst shopping budget"
              className="overflow-x-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <table className="w-full min-w-[720px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-3 font-medium">Catalyst</th>
                    <th className="py-2 pr-3 font-medium">Shop Price</th>
                    <th className="py-2 pr-3 font-medium">Needed (Wpn/Acc)</th>
                    <th className="py-2 pr-3 font-medium">Free Pickups</th>
                    <th className="py-2 pr-3 font-medium">Buy Count</th>
                    <th className="py-2 pr-3 font-medium">Min. Shop Gil</th>
                    <th className="min-w-[14rem] py-2 font-medium">Budget Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                  {filteredBudgetRows.map((row) => (
                    <tr key={row.catalyst}>
                      <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-100">
                        {row.catalyst}
                      </td>
                      <td className="whitespace-nowrap py-2 pr-3 font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {row.unitPriceGil.toLocaleString()}
                      </td>
                      <td className="whitespace-nowrap py-2 pr-3 font-mono tabular-nums text-sky-800 dark:text-sky-300">
                        {row.minimumTotal}{' '}
                        <span className="text-slate-500 dark:text-slate-400">
                          ({row.weapons}/{row.accessories})
                        </span>
                      </td>
                      <td className="py-2 pr-3 text-slate-600 dark:text-slate-400">
                        {redactSpoilers(row.freePickups, spoilerSafe)}
                      </td>
                      <td className="whitespace-nowrap py-2 pr-3 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {row.minToBuy}
                      </td>
                      <td className="whitespace-nowrap py-2 pr-3 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                        {row.minShopGil > 0 ? `${row.minShopGil.toLocaleString()} Gil` : '0 Gil'}
                      </td>
                      <td className="py-2 text-slate-600 dark:text-slate-400">
                        {redactSpoilers(row.notes, spoilerSafe)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-slate-300/80 font-semibold dark:border-slate-700">
                    <td className="py-2.5 pr-3 text-slate-900 dark:text-slate-100" colSpan={5}>
                      Minimum Catalyst Shopping Total (assuming farmed Scarletite, Dark Matter &amp; Trapezohedron)
                    </td>
                    <td className="whitespace-nowrap py-2.5 pr-3 font-mono tabular-nums text-sky-900 dark:text-sky-200">
                      {TREASURE_HUNTER_GIL_SUMMARY.minimumCatalystShopGil.toLocaleString()} Gil
                    </td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-400">
                      {TREASURE_HUNTER_GIL_SUMMARY.minimumCatalystShopGilWithTiaraDismantle.toLocaleString()}{' '}
                      Gil if dismantling a free Tetradic Tiara★
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="callout-warn space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                All 9 Tier-3★ (Lv. 99 → ★) Weapons That Dismantle Into 3× Trapezohedron
              </p>
              <p className="leading-relaxed">
                <strong>Kain&apos;s Lance★ (5 Fang lines):</strong>{' '}
                {TRAPEZOHEDRON_3X_DISMANTLE_LINES.kainsLance.join(', ')}.{' '}
                <strong>Nirvana★ (4 Vanille lines):</strong>{' '}
                {TRAPEZOHEDRON_3X_DISMANTLE_LINES.nirvana.join(', ')}.
              </p>
              <p className="leading-relaxed text-rose-800 dark:text-rose-300">
                <strong>All 11 Zero-Trapezohedron Lines (Do Not Dismantle):</strong>{' '}
                {TRAPEZOHEDRON_3X_DISMANTLE_LINES.zeroTrapWarnings.join('; ')}.
              </p>
            </div>

            <details className="group rounded-[2px] border border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold text-slate-900 hover:bg-sky-600/5 dark:text-slate-100 dark:hover:bg-sky-400/10 [&::-webkit-details-marker]:hidden">
                <span>How Item Rank Changes Component EXP (Ranks 1–11 Reference Table)</span>
                <ChevronDown
                  className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="space-y-2 border-t border-slate-200/70 p-3.5 text-xs dark:border-slate-800/80">
                <p className="text-slate-600 dark:text-slate-400">
                  Every weapon and accessory has a hidden Rank from 1 to 11. Higher-rank gear gets
                  less base EXP per part. Ultracompact Reactors have the best EXP-per-Gil ratio at
                  every rank, so use Superconductors on smaller EXP caps (most accessories and
                  Tier-1 weapons) to avoid wasting a 50,000-Gil Reactor, and use Ultracompact
                  Reactors on large Tier-2 and Tier-3 weapon upgrades of any rank. Multiply any
                  base value below by 3 after applying 36× Sturdy Bones.
                </p>
                <div
                  role="region"
                  tabIndex={0}
                  aria-label="Component EXP by item rank table"
                  className="overflow-x-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <table className="w-full min-w-[540px] text-left font-mono text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-slate-200/80 font-sans text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <th className="py-1.5 pr-3 font-medium">Item Rank</th>
                        <th className="py-1.5 pr-3 font-medium">Sturdy Bone (80 Gil)</th>
                        <th className="py-1.5 pr-3 font-medium">Superconductor (840 Gil)</th>
                        <th className="py-1.5 pr-3 font-medium">Particle Accel. (10k Gil)</th>
                        <th className="py-1.5 font-medium">Ultracompact Reactor (50k Gil)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                      {COMPONENT_RANK_EXP_TABLE.map((row) => (
                        <tr key={row.rank}>
                          <td className="py-1.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">
                            Rank {row.rank}
                          </td>
                          <td className="py-1.5 pr-3 text-slate-600 dark:text-slate-400">
                            {row.sturdyBoneExp.toLocaleString()}
                          </td>
                          <td className="py-1.5 pr-3 text-slate-700 dark:text-slate-300">
                            {row.superconductorExp.toLocaleString()} (3× ={' '}
                            {(row.superconductorExp * 3).toLocaleString()})
                          </td>
                          <td className="py-1.5 pr-3 text-slate-700 dark:text-slate-300">
                            {row.particleAcceleratorExp.toLocaleString()} (3× ={' '}
                            {(row.particleAcceleratorExp * 3).toLocaleString()})
                          </td>
                          <td className="py-1.5 text-sky-800 dark:text-sky-300">
                            {row.ultracompactReactorExp.toLocaleString()} (3× ={' '}
                            {(row.ultracompactReactorExp * 3).toLocaleString()})
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
          </div>

          <div className="crystal-panel overflow-hidden">
            <div className="space-y-1 border-b border-slate-200/70 px-4 py-4 dark:border-slate-800/80 sm:px-5">
              <span className="ff13-eyebrow">Trophy Verification</span>
              <h3 className="font-display text-lg font-semibold tracking-wide text-slate-900 dark:text-slate-100">
                <SpoilerText
                  safe="Checking your progress (Late Chapter 11)"
                  real="Checking your progress with Bhakti"
                  spoilerSafe={spoilerSafe}
                />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Treasure Hunter does <strong>not</strong> unlock automatically when you collect item
                #221. Gather all 5 spare parts to repair the robot in the late Chapter 11 village,
                then inspect it again after holding every item.
              </p>
            </div>
            <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
              {filteredBhaktiParts.map((part) => {
                const done = isChecked(part.id);
                return (
                  <li
                    key={part.id}
                    id={part.id}
                    className={`route-anchor flex items-start gap-2 px-3 py-2.5 sm:px-4 ${
                      done ? 'bg-emerald-50/35 dark:bg-emerald-500/[0.04]' : ''
                    }`}
                  >
                    <CrystalCheckbox
                      id={`chk-${part.id}`}
                      checked={done}
                      onChange={() => toggleChecked(part.id)}
                      ariaLabel={`Mark complete: ${part.name}`}
                      accent="emerald"
                    />
                    <div className="py-1 text-xs">
                      <p
                        className={`text-sm font-semibold ${
                          done
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {part.name}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400">
                        {redactSpoilers(part.location, spoilerSafe)} —{' '}
                        {redactSpoilers(part.note, spoilerSafe)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
