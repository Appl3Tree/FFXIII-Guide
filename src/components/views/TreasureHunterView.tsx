import { useEffect, useMemo, useState } from 'react';
import { AlertOctagon, Gem, Search, ShieldAlert, Wrench } from 'lucide-react';
import {
  ACCESSORY_CHAINS,
  ALL_TREASURE_IDS,
  BHAKTI_PARTS,
  CATALYSTS,
  ULTIMATE_WEAPON_KEYS,
  WEAPON_FAMILIES,
} from '../../data/treasureHunter';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { CharacterId, TrapSeverity } from '../../types/guide';
import { TreasureUpgradeTreeSvg } from '../svg/TreasureUpgradeTreeSvg';
import { CrystalCheckbox } from '../ui/CrystalCheckbox';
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

const CHARACTER_TABS: { id: 'all' | CharacterId; label: string }[] = [
  { id: 'all', label: 'All 6' },
  { id: 'lightning', label: 'Lightning' },
  { id: 'sazh', label: 'Sazh' },
  { id: 'snow', label: 'Snow' },
  { id: 'hope', label: 'Hope' },
  { id: 'vanille', label: 'Vanille' },
  { id: 'fang', label: 'Fang' },
];

const WEAPON_IDS = ALL_TREASURE_IDS.filter((id) => id.startsWith('wpn-'));
const ACCESSORY_IDS = ALL_TREASURE_IDS.filter((id) => id.startsWith('acc-'));

const WEAPON_HAYSTACK = new Map(
  WEAPON_FAMILIES.map((w) => [
    w.id,
    `${w.characterName} ${w.tier1Name} ${w.tier2Name} ${w.tier3Name} ${w.tier1Catalyst} ${w.shopName} ${w.synthesisGroup}`.toLowerCase(),
  ]),
);

const CHAIN_HAYSTACK = new Map(ACCESSORY_CHAINS.map((chain) => {
  const text = `${chain.category} ${chain.tiers.map((tier) => `${tier.name} ${tier.source}`).join(' ')} ${chain.trapWarning ?? ''}`;
  return [chain.id, { safe: redactSpoilers(text, true).toLowerCase(), full: text.toLowerCase() }];
}));

export function TreasureHunterView({ jumpRequest, onJumpHandled }: TreasureHunterViewProps) {
  const { state, isChecked, toggleChecked, setCheckedMany } = useGuideProgress();
  const [subTab, setSubTab] = useState<'accessories' | 'weapons' | 'catalysts'>('accessories');
  const [charFilter, setCharFilter] = useState<'all' | CharacterId>('all');
  const [trapFilter, setTrapFilter] = useState<'all' | TrapSeverity>('all');
  const [query, setQuery] = useState('');

  const spoilerSafe = state.preferences.spoilerSafe;

  // P1-1: Switch subTab, clear active filters, and scroll cleanly to target weapon/accessory/catalyst/part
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
      if (trapFilter !== 'all' && chain.trapSeverity !== trapFilter) return false;
      if (q && !CHAIN_HAYSTACK.get(chain.id)![spoilerSafe ? 'safe' : 'full'].includes(q)) return false;
      return true;
    });
  }, [trapFilter, query, spoilerSafe]);

  const subTabs = [
    { id: 'accessories' as const, label: `Accessories (${heldAccessories}/119)`, icon: ShieldAlert },
    { id: 'weapons' as const, label: `Weapons (${heldWeapons}/102)`, icon: Gem },
    { id: 'catalysts' as const, label: 'Catalysts & Verification Trigger', icon: Wrench },
  ];

  return (
    <div className="space-y-6">
      {/* ALWAYS-VISIBLE Golden Safety Rule */}
      <section className="rounded-2xl border-2 border-rose-500/60 bg-rose-500/12 p-5 text-rose-950 dark:text-rose-100">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex max-w-3xl items-start gap-3">
            <AlertOctagon
              className="mt-0.5 h-6 w-6 shrink-0 text-rose-600 dark:text-rose-400"
              aria-hidden="true"
            />
            <div className="space-y-1.5 text-sm">
              <h2 className="font-display text-2xl font-bold tracking-wide">
                Treasure Hunter Vault — The ONLY Missable Trophy/Achievement
              </h2>
              <p>
                <strong>Golden Rule:</strong> Never sell or dismantle ANY weapon or accessory until every upgrade form reachable from it has been registered. You do <strong>not</strong> need to hold all 221 items simultaneously — holding each once registers it permanently.
              </p>
              <p className="text-xs">
                <strong>Highest Fatal Risk:</strong> All 18 <strong>Elemental Rings</strong> (never sold in shops) and the 6 finite <strong>Elemental Charms</strong>. Level a Charm to ★ and <strong>dismantle</strong> it to recover its Tier-1 Ring; NEVER transmute your last backup Charm into a Twenty-Sided Die until its Ring family is done.
              </p>
            </div>
          </div>

          <div className="crystal-cut flex flex-col items-end border border-rose-500/40 bg-white/80 px-4 py-3 dark:bg-slate-950/80">
            <span className="font-mono text-xs uppercase text-slate-600 dark:text-slate-400">
              Registered History
            </span>
            <span className="font-mono text-3xl font-bold text-slate-950 dark:text-cyan-200">
              {heldTotal}/{ALL_TREASURE_IDS.length}
            </span>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              {heldWeapons}/102 Weapons · {heldAccessories}/119 Accessories
            </span>
          </div>
        </div>
      </section>

      {/* Verified Upgrade & Elemental Ring Recovery SVG */}
      <TreasureUpgradeTreeSvg spoilerSafe={spoilerSafe} />

      {/* Sub-navigation + search with full ARIA tablist semantics (P6-5) */}
      <div className="crystal-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Treasure Hunter catalog section"
          onKeyDown={(e) => {
            const idx = subTabs.findIndex((t) => t.id === subTab);
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              setSubTab(subTabs[(idx + 1) % subTabs.length]!.id);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              setSubTab(subTabs[(idx - 1 + subTabs.length) % subTabs.length]!.id);
            }
          }}
        >
          {subTabs.map((tab) => {
            const Icon = tab.icon;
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
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-50'
                    : 'border-cyan-500/20 text-slate-700 hover:bg-cyan-500/10 dark:text-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[230px] flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-700 dark:text-cyan-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter weapons, rings, charms..."
            aria-label="Filter Treasure Hunter catalog"
            className="h-10 w-full rounded-xl border border-cyan-500/30 bg-white/90 pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-500 dark:bg-slate-950/80 dark:text-slate-100 dark:placeholder:text-slate-400 sm:text-sm"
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
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All Risk Levels' },
                { id: 'fatal', label: 'Fatal Traps (Rings/Charms)' },
                { id: 'high-risk', label: 'Finite — Keep Path' },
                { id: 'limited', label: 'Limited Source' },
                { id: 'buyable', label: 'Shop / Farmable' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={trapFilter === f.id}
                onClick={() => setTrapFilter(f.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  trapFilter === f.id
                    ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-100'
                    : 'border-cyan-500/20 text-slate-700 hover:bg-cyan-500/10 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4">
            {filteredChains.length === 0 && <p role="status" className="rounded-xl border border-dashed border-slate-400/40 p-4">No accessories match these filters.</p>}
            {filteredChains.map((chain) => {
              const tierIds = chain.tiers.map((t) => t.id);
              const doneCount = tierIds.filter((id) => isChecked(id)).length;
              const allDone = doneCount === tierIds.length;
              return (
                <div
                  key={chain.id}
                  id={chain.id}
                  className={`crystal-panel rounded-2xl p-4 ${
                    chain.trapSeverity === 'fatal'
                      ? 'border-rose-500/50'
                      : chain.trapSeverity === 'high-risk'
                        ? 'border-amber-500/45'
                        : ''
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-cyan-100">
                        {chain.category}
                      </h3>
                      <TrapBadge severity={chain.trapSeverity} />
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                        {doneCount}/{tierIds.length} held
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCheckedMany(tierIds, !allDone)}
                      className="rounded-lg border border-cyan-500/30 px-2.5 py-1 text-xs font-semibold text-cyan-800 hover:bg-cyan-500/15 dark:text-cyan-200"
                    >
                      {allDone ? 'Uncheck Family' : 'Check Entire Family'}
                    </button>
                  </div>

                  {chain.trapWarning && (
                    <p className="mb-3 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-900 dark:text-rose-200">
                      {chain.trapWarning}
                    </p>
                  )}

                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {chain.tiers.map((tier) => {
                      const done = isChecked(tier.id);
                      return (
                        <div
                          key={tier.id}
                          id={tier.id}
                          className={`route-anchor flex items-start gap-2 rounded-xl border p-2.5 ${
                            done
                              ? 'border-emerald-500/35 bg-emerald-500/8'
                              : 'border-cyan-500/20 bg-white/55 dark:bg-slate-950/50'
                          }`}
                        >
                          <CrystalCheckbox
                            id={`chk-${tier.id}`}
                            checked={done}
                            onChange={() => toggleChecked(tier.id)}
                            ariaLabel={`Mark accessory held: ${tier.name}`}
                            accent={chain.trapSeverity === 'fatal' ? 'crimson' : 'cyan'}
                          />
                          <div className="min-w-0 pt-1">
                            <p
                              className={`text-sm font-semibold ${
                                done
                                  ? 'line-through text-slate-500 dark:text-slate-400'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {tier.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                              {redactSpoilers(tier.source, spoilerSafe)}
                            </p>
                            {tier.catalystToNext && (
                              <p className="mt-0.5 font-mono text-[10px] font-semibold text-cyan-800 dark:text-cyan-300">
                                → {tier.catalystToNext}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {chain.dismantleNote && (
                    <p className="mt-2.5 font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
                      Dismantle / Recovery Note: {chain.dismantleNote}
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
          <div className="crystal-panel rounded-2xl p-4">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-cyan-100">
              6 Required Tier-3 Ultimate Weapon Names (1 Trapezohedron Each)
            </h3>
            <p className="mb-3 text-xs text-slate-600 dark:text-slate-400">
              All 8 Tier-2 weapons for a character transform into the same Tier-3 Ultimate name. You only need to forge <strong>one</strong> Tier-3 per character for Treasure Hunter!
            </p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {ULTIMATE_WEAPON_KEYS.map((u) => {
                const done = isChecked(u.id);
                return (
                  <div
                    key={u.id}
                    id={u.id}
                    className={`route-anchor flex items-center gap-2 rounded-xl border p-2.5 ${
                      done
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-amber-500/35 bg-amber-500/8'
                    }`}
                  >
                    <CrystalCheckbox
                      id={`chk-${u.id}`}
                      checked={done}
                      onChange={() => toggleChecked(u.id)}
                      ariaLabel={`Mark Tier-3 weapon held: ${u.name} (${u.characterName})`}
                      accent="emerald"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-amber-200">
                        {u.name}
                      </p>
                      <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        {u.characterName} · Catalyst: {u.catalyst}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CHARACTER_TABS.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={charFilter === c.id}
                onClick={() => setCharFilter(c.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  charFilter === c.id
                    ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-100'
                    : 'border-cyan-500/20 text-slate-700 hover:bg-cyan-500/10 dark:text-slate-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredWeapons.length === 0 && <p role="status" className="rounded-xl border border-dashed border-slate-400/40 p-4">No weapons match these filters.</p>}
            {filteredWeapons.map((w) => {
              const t1Id = `wpn-t1-${w.id}`;
              const t2Id = `wpn-t2-${w.id}`;
              const t1Done = isChecked(t1Id);
              const t2Done = isChecked(t2Id);
              return (
                <div
                  key={w.id}
                  id={w.id}
                  className="crystal-panel route-anchor space-y-2.5 rounded-2xl p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase text-cyan-800 dark:text-cyan-300">
                      {w.characterName} → {w.tier3Name}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-900 dark:text-violet-200">
                        Synth: {w.synthesisGroup}
                      </span>
                      <span className="rounded border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:text-cyan-200">
                        {w.shopName}
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <div
                      id={t1Id}
                      className={`flex items-center gap-1.5 rounded-xl border p-2 ${
                        t1Done
                          ? 'border-emerald-500/35 bg-emerald-500/8'
                          : 'border-cyan-500/20 bg-white/55 dark:bg-slate-950/50'
                      }`}
                    >
                      <CrystalCheckbox
                        id={`chk-${t1Id}`}
                        checked={t1Done}
                        onChange={() => toggleChecked(t1Id)}
                        ariaLabel={`Mark Tier-1 weapon held: ${w.tier1Name}`}
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase text-slate-600 dark:text-slate-400">
                          Tier 1
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {w.tier1Name}
                        </p>
                      </div>
                    </div>

                    <div
                      id={t2Id}
                      className={`flex items-center gap-1.5 rounded-xl border p-2 ${
                        t2Done
                          ? 'border-emerald-500/35 bg-emerald-500/8'
                          : 'border-cyan-500/20 bg-white/55 dark:bg-slate-950/50'
                      }`}
                    >
                      <CrystalCheckbox
                        id={`chk-${t2Id}`}
                        checked={t2Done}
                        onChange={() => toggleChecked(t2Id)}
                        ariaLabel={`Mark Tier-2 weapon held: ${w.tier2Name}`}
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase text-cyan-800 dark:text-cyan-300">
                          Tier 2 ({w.tier1Catalyst})
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {w.tier2Name}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    <strong>Source:</strong> {redactSpoilers(w.tier1Source, spoilerSafe)} ·{' '}
                    <strong>Passive:</strong> {w.specialProperty}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Catalysts & Verification Trigger TabPanel */}
      {subTab === 'catalysts' && (
        <section
          id="th-panel-catalysts"
          role="tabpanel"
          aria-labelledby="th-tab-catalysts"
          className="space-y-5"
        >
          <div className="crystal-panel rounded-2xl p-5">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-cyan-100">
              All 10 Transformation Catalysts (Verified Retail Network Prices)
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-cyan-500/25 font-mono uppercase text-slate-600 dark:text-slate-400">
                    <th className="py-2 pr-3">Catalyst</th>
                    <th className="py-2 pr-3">Shop &amp; Price</th>
                    <th className="py-2 pr-3">Best Farm Source</th>
                    <th className="py-2">Primary Usage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyan-500/15">
                  {CATALYSTS.map((cat) => (
                    <tr key={cat.id} id={cat.id} className="route-anchor">
                      <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-cyan-100">
                        {cat.name}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-700 dark:text-slate-300">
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

          <div className="crystal-panel rounded-2xl p-5 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-amber-200">
              <SpoilerText
                safe="Final Treasure Hunter Verification Robot Checklist (Late Chapter 11)"
                real="Bhakti Repair & Treasure Hunter Inspection Checklist (Oerba)"
                spoilerSafe={spoilerSafe}
              />
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Treasure Hunter does <strong>not</strong> pop automatically upon acquiring item #221. You must collect all 5 spare parts to repair the robot in the late Chapter 11 village, then inspect it again once all 221 items have been held.
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {BHAKTI_PARTS.map((part) => {
                const done = isChecked(part.id);
                return (
                  <li
                    key={part.id}
                    id={part.id}
                    className={`route-anchor flex items-start gap-2 rounded-xl border p-3 ${
                      done
                        ? 'border-emerald-500/35 bg-emerald-500/10'
                        : 'border-cyan-500/20 bg-white/55 dark:bg-slate-950/50'
                    }`}
                  >
                    <CrystalCheckbox
                      id={`chk-${part.id}`}
                      checked={done}
                      onChange={() => toggleChecked(part.id)}
                      ariaLabel={`Mark complete: ${part.name}`}
                      accent="emerald"
                    />
                    <div className="pt-1 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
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
