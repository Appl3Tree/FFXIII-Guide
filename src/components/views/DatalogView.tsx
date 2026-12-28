import { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  ChevronDown,
  Crosshair,
  Database,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import type {
  Ff13BestiaryProfile,
  Ff13ExtraEncounter,
} from '../../data/bestiaryProfiles';
import {
  ANALECTS,
  ENEMY_INTEL,
  ENEMY_INTEL_CATEGORIES,
} from '../../data/datalog';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import { CrystalCheckbox } from '../ui/CrystalCheckbox';
import { SpoilerText } from '../ui/SpoilerText';

export interface DatalogJumpRequest {
  anchorId: string;
  nonce: number;
}

interface DatalogViewProps {
  jumpRequest?: DatalogJumpRequest | null;
  onJumpHandled?: (nonce: number) => void;
  onJumpToMission?: (missionNum: number) => void;
}

type DatalogSubTab = 'intel' | 'analects' | 'extras';

interface LoadedBestiaryData {
  profiles: Record<string, Ff13BestiaryProfile>;
  extras: Ff13ExtraEncounter[];
}

let cachedBestiaryData: LoadedBestiaryData | null = null;
let bestiaryLoadPromise: Promise<LoadedBestiaryData> | null = null;

function loadBestiaryData(): Promise<LoadedBestiaryData> {
  if (cachedBestiaryData) return Promise.resolve(cachedBestiaryData);
  if (!bestiaryLoadPromise) {
    bestiaryLoadPromise = import('../../data/bestiaryProfiles').then((m) => {
      cachedBestiaryData = {
        profiles: m.FF13_BESTIARY_PROFILES,
        extras: m.FF13_EXTRA_ENCOUNTERS,
      };
      return cachedBestiaryData;
    });
  }
  return bestiaryLoadPromise;
}

const AFFINITY_ELEMENTS = [
  'Fire',
  'Ice',
  'Lightning',
  'Water',
  'Wind',
  'Earth',
  'Physical',
  'Magic',
] as const;

const AFFINITY_META: Record<string, { label: string; className: string }> = {
  Weakness: {
    label: 'Weak',
    className:
      'border-rose-300/80 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200',
  },
  Absorbed: {
    label: 'Absorbs',
    className:
      'border-emerald-300/80 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  },
  Immune: {
    label: 'Immune',
    className:
      'border-violet-300/80 bg-violet-50 text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200',
  },
  Halved: {
    label: 'Halves',
    className:
      'border-amber-300/80 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
  },
  Resistant: {
    label: 'Resists',
    className:
      'border-sky-300/80 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200',
  },
  Normal: {
    label: 'Normal',
    className:
      'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-300',
  },
};

function getAffinityMeta(value: string | undefined) {
  return AFFINITY_META[value ?? 'Normal'] ?? AFFINITY_META.Normal;
}

function getNotableAffinities(profile: Ff13BestiaryProfile | undefined) {
  if (!profile) return [];
  const notable: { element: string; label: string; className: string }[] = [];
  for (const el of AFFINITY_ELEMENTS) {
    const raw = profile.affinities[el];
    if (raw && raw !== 'Normal') {
      const meta = getAffinityMeta(raw);
      notable.push({ element: el, label: meta.label, className: meta.className });
    }
  }
  return notable;
}

function formatDrop(drop: string | undefined, rate: string | undefined): string {
  if (!drop || drop === 'None' || drop === '—') return 'None';
  return rate ? `${drop} (${rate})` : drop;
}

function buildAffinityKeywords(profile: Ff13BestiaryProfile | undefined): string {
  if (!profile) return '';
  const parts: string[] = [];
  for (const el of AFFINITY_ELEMENTS) {
    const raw = profile.affinities[el];
    if (raw && raw !== 'Normal') {
      const label = getAffinityMeta(raw).label;
      parts.push(`${el} ${label} ${raw} ${label} ${el}`);
    }
  }
  return parts.join(' ').toLowerCase();
}

function CombatProfileMatrix({ profile }: { profile: Ff13BestiaryProfile }) {
  return (
    <div className="space-y-3 pt-2.5">
      <div>
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Damage Affinities
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {AFFINITY_ELEMENTS.map((el) => {
            const raw = profile.affinities[el] ?? 'Normal';
            const meta = getAffinityMeta(raw);
            return (
              <div
                key={el}
                className={`flex items-center justify-between gap-2 rounded-md border px-2 py-1 text-xs ${meta.className}`}
              >
                <span className="font-medium">{el}</span>
                <span className="font-semibold">{meta.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {profile.chainResistance && (
        <p className="text-xs tabular-nums text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-slate-800 dark:text-slate-100">
            Chain Resistance:
          </span>{' '}
          {profile.chainResistance}
        </p>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Status Immunities
          </p>
          {profile.statusImmune.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">None</p>
          ) : (
            <div className="flex flex-wrap gap-1">
              {profile.statusImmune.map((status) => (
                <span
                  key={status}
                  className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {status}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Status Susceptibility (%)
          </p>
          {profile.statusVulnerable.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              None (fully status-immune)
            </p>
          ) : (
            <div className="flex flex-wrap gap-1">
              {profile.statusVulnerable.map((status) => (
                <span
                  key={status}
                  className="rounded-md border border-teal-300/70 bg-teal-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-teal-900 dark:border-teal-500/35 dark:bg-teal-500/15 dark:text-teal-200"
                >
                  {status}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {profile.note && (
        <p className="rounded-md border border-sky-200/80 bg-sky-50/70 px-2.5 py-1.5 text-xs text-slate-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-slate-200">
          {profile.note}
        </p>
      )}
    </div>
  );
}

function CombatProfileDetails({ profile }: { profile: Ff13BestiaryProfile }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <details
      onToggle={(e) => setIsOpen(e.currentTarget.open)}
      className="group mt-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-medium text-sky-800 hover:text-sky-950 dark:text-sky-300 dark:hover:text-sky-200 [&::-webkit-details-marker]:hidden">
        <span>Stats, Affinities &amp; Status Matrix</span>
        <ChevronDown
          className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      {isOpen && <CombatProfileMatrix profile={profile} />}
    </details>
  );
}

const FILTER_ACTIVE =
  'border-sky-600/70 bg-sky-50 text-sky-900 dark:border-sky-400/50 dark:bg-sky-500/15 dark:text-sky-100';
const FILTER_IDLE =
  'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100';

const SUB_TAB_ORDER: DatalogSubTab[] = ['intel', 'analects', 'extras'];

const CATEGORY_COUNTS: Record<string, number> = ENEMY_INTEL_CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat] = ENEMY_INTEL.filter((e) => e.category === cat).length;
    return acc;
  },
  {} as Record<string, number>,
);

const MISSABLE_INTEL_TOTAL = ENEMY_INTEL.filter((e) => e.missable).length;

const INTEL_HAYSTACK_SAFE = new Map<string, string>(
  ENEMY_INTEL.map((e) => {
    const display = redactSpoilers(e.spoilerSafeName ?? e.name, true);
    const variant = e.variantLabel ? redactSpoilers(e.variantLabel, true) : '';
    const locs = e.locations.map((l) => redactSpoilers(l, true)).join(' ');
    const cutoff = redactSpoilers(e.cutoffNote, true);
    return [
      e.id,
      `#${e.slot} ${display} ${variant} ${e.category} ${e.subcategory} ${locs} ${cutoff} ${e.commonDrop} ${e.rareDrop}`.toLowerCase(),
    ];
  }),
);

const INTEL_HAYSTACK_FULL = new Map<string, string>(
  ENEMY_INTEL.map((e) => [
    e.id,
    `#${e.slot} ${e.name} ${e.variantLabel ?? ''} ${e.category} ${e.subcategory} ${e.locations.join(' ')} ${e.cutoffNote} ${e.commonDrop} ${e.rareDrop}`.toLowerCase(),
  ]),
);

export function DatalogView({
  jumpRequest,
  onJumpHandled,
  onJumpToMission,
}: DatalogViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [subTab, setSubTab] = useState<DatalogSubTab>('intel');
  const [category, setCategory] = useState<string>('ALL');
  const [chapterFilter, setChapterFilter] = useState<number | 'ALL'>('ALL');
  const [onlyMissable, setOnlyMissable] = useState(false);
  const [onlyUnchecked, setOnlyUnchecked] = useState(false);
  const [query, setQuery] = useState('');
  const [bestiaryData, setBestiaryData] = useState<LoadedBestiaryData | null>(
    cachedBestiaryData,
  );

  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (bestiaryData) return;
    let active = true;
    void loadBestiaryData().then((data) => {
      if (active) setBestiaryData(data);
    });
    return () => {
      active = false;
    };
  }, [bestiaryData]);

  useEffect(() => {
    if (!jumpRequest) return;
    setCategory('ALL');
    setChapterFilter('ALL');
    setOnlyMissable(false);
    setOnlyUnchecked(false);
    setQuery('');
    if (jumpRequest.anchorId.startsWith('analect-')) {
      setSubTab('analects');
    } else if (jumpRequest.anchorId.startsWith('extra13-')) {
      setSubTab('extras');
    } else {
      setSubTab('intel');
    }

    const { anchorId, nonce } = jumpRequest;
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(anchorId));
      onJumpHandled?.(nonce);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  const intelCheckedCount = useMemo(
    () =>
      ENEMY_INTEL.reduce(
        (n, e) => n + (Object.prototype.hasOwnProperty.call(state.checked, e.id) ? 1 : 0),
        0,
      ),
    [state.checked],
  );
  const missableIntelDone = useMemo(
    () =>
      ENEMY_INTEL.reduce(
        (n, e) =>
          n + (e.missable && Object.prototype.hasOwnProperty.call(state.checked, e.id) ? 1 : 0),
        0,
      ),
    [state.checked],
  );
  const analectsDone = useMemo(
    () =>
      ANALECTS.reduce(
        (n, a) => n + (Object.prototype.hasOwnProperty.call(state.checked, a.id) ? 1 : 0),
        0,
      ),
    [state.checked],
  );

  const checkedForFilter = onlyUnchecked ? state.checked : null;

  const affinityHaystack = useMemo(() => {
    if (!bestiaryData) return null;
    const map = new Map<string, string>();
    for (const e of ENEMY_INTEL) {
      map.set(e.id, buildAffinityKeywords(bestiaryData.profiles[e.id]));
    }
    return map;
  }, [bestiaryData]);

  const filteredIntel = useMemo(() => {
    const q = query.trim().toLowerCase();
    const hayMap = spoilerSafe ? INTEL_HAYSTACK_SAFE : INTEL_HAYSTACK_FULL;
    return ENEMY_INTEL.filter((e) => {
      if (category !== 'ALL' && e.category !== category) return false;
      if (chapterFilter !== 'ALL' && !e.chapters.includes(chapterFilter)) return false;
      if (onlyMissable && !e.missable) return false;
      if (checkedForFilter && Object.prototype.hasOwnProperty.call(checkedForFilter, e.id)) {
        return false;
      }
      if (q) {
        const baseHay = hayMap.get(e.id) ?? '';
        const affHay = affinityHaystack?.get(e.id) ?? '';
        if (!baseHay.includes(q) && !affHay.includes(q)) return false;
      }
      return true;
    });
  }, [
    category,
    chapterFilter,
    onlyMissable,
    checkedForFilter,
    query,
    spoilerSafe,
    affinityHaystack,
  ]);

  const loremasterPct = Math.min(100, Math.round((intelCheckedCount / 100) * 100));
  const missableRemaining = MISSABLE_INTEL_TOTAL - missableIntelDone;
  const extrasCount = bestiaryData?.extras.length ?? 5;

  const switchSubTab = (next: DatalogSubTab, shouldFocus = false) => {
    setSubTab(next);
    if (shouldFocus) {
      document.getElementById(`datalog-tab-${next}`)?.focus();
    }
  };

  const handleSubTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, current: DatalogSubTab) => {
    const idx = SUB_TAB_ORDER.indexOf(current);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      switchSubTab(SUB_TAB_ORDER[(idx + 1) % SUB_TAB_ORDER.length]!, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      switchSubTab(
        SUB_TAB_ORDER[(idx - 1 + SUB_TAB_ORDER.length) % SUB_TAB_ORDER.length]!,
        true,
      );
    } else if (e.key === 'Home') {
      e.preventDefault();
      switchSubTab(SUB_TAB_ORDER[0]!, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      switchSubTab(SUB_TAB_ORDER[SUB_TAB_ORDER.length - 1]!, true);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header & Progress */}
      <section className="crystal-panel space-y-4 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-1">
            <span className="ff13-eyebrow">Bestiary · 238 Enemies &amp; 13 Analects</span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-slate-950 dark:text-slate-50">
              Enemy Bestiary &amp; Analects
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              All 238 enemies in in-game Bestiary order plus all 13 Analects. Loremaster unlocks at
              100 fully scanned enemies.
            </p>
          </div>

          <div className="text-right tabular-nums">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              {Math.min(intelCheckedCount, 100)}/100 Loremaster ({loremasterPct}%)
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {intelCheckedCount}/238 enemies · {missableRemaining} missable left · {analectsDone}
              /13 Analects
            </p>
          </div>
        </div>

        <div
          className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-emerald-500 transition-all dark:bg-emerald-400"
            style={{ width: `${loremasterPct}%` }}
          />
        </div>

        {/* WAI-ARIA Compliant Sub-tab Switcher */}
        <div role="tablist" aria-label="Bestiary sections" className="flex flex-wrap gap-1.5">
          <button
            id="datalog-tab-intel"
            type="button"
            role="tab"
            tabIndex={subTab === 'intel' ? 0 : -1}
            aria-selected={subTab === 'intel'}
            aria-controls="datalog-panel-intel"
            onKeyDown={(e) => handleSubTabKeyDown(e, 'intel')}
            onClick={() => switchSubTab('intel')}
            className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium tabular-nums transition ${
              subTab === 'intel' ? FILTER_ACTIVE : FILTER_IDLE
            }`}
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            Enemy Bestiary ({intelCheckedCount}/238)
          </button>
          <button
            id="datalog-tab-analects"
            type="button"
            role="tab"
            tabIndex={subTab === 'analects' ? 0 : -1}
            aria-selected={subTab === 'analects'}
            aria-controls="datalog-panel-analects"
            onKeyDown={(e) => handleSubTabKeyDown(e, 'analects')}
            onClick={() => switchSubTab('analects')}
            className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium tabular-nums transition ${
              subTab === 'analects' ? FILTER_ACTIVE : FILTER_IDLE
            }`}
          >
            <BookMarked className="h-4 w-4" aria-hidden="true" />
            Analects ({analectsDone}/13)
          </button>
          <button
            id="datalog-tab-extras"
            type="button"
            role="tab"
            tabIndex={subTab === 'extras' ? 0 : -1}
            aria-selected={subTab === 'extras'}
            aria-controls="datalog-panel-extras"
            onKeyDown={(e) => handleSubTabKeyDown(e, 'extras')}
            onClick={() => switchSubTab('extras')}
            className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium tabular-nums transition ${
              subTab === 'extras' ? FILTER_ACTIVE : FILTER_IDLE
            }`}
          >
            <Crosshair className="h-4 w-4" aria-hidden="true" />
            Additional Profiles ({extrasCount})
          </button>
        </div>
      </section>

      {subTab === 'intel' ? (
        <div
          id="datalog-panel-intel"
          role="tabpanel"
          aria-labelledby="datalog-tab-intel"
          className="space-y-4"
        >
          {/* Collapsible Missable Tips */}
          <details className="group crystal-panel rounded-xl">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50/70 dark:text-slate-100 dark:hover:bg-slate-800/40 [&::-webkit-details-marker]:hidden">
              <span>Missable enemies to watch for</span>
              <span className="flex items-center gap-2 text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                <span>{missableRemaining} remaining</span>
                <ChevronDown
                  className="h-4 w-4 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </span>
            </summary>
            <div className="border-t border-slate-200/70 p-4 dark:border-slate-800/80">
              <div className="callout-warn space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  Key missable scans across the story (Chapters 1–2, 4, 10, 12, and 13):
                </p>
                <ul className="list-disc space-y-1 pl-4 leading-relaxed">
                  <li>
                    <strong className="text-slate-900 dark:text-slate-100">
                      Before Libra unlocks (Chapters 1–2):
                    </strong>{' '}
                    Libra unlocks at the Chapter 3 Alpha Behemoth. Fight Chapter 1 Aerial Recon and
                    Chapter 2 Zwerg Scandroid / Myrmidon thoroughly and confirm their checkmarks
                    before moving on.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-slate-100">
                      Two separate Targeting Beacons:
                    </strong>{' '}
                    Chapter 4 Scavenger&apos;s Trail (975 HP, deployed by PSICOM Tracker with Uhlan)
                    and Chapter 12 Skywalk (15,840 HP, deployed by Sanctum Seraph with Bulwarker)
                    are two separate missable entries.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-slate-100">
                      Three separate Centaurion Blades:
                    </strong>{' '}
                    Chapter 10 Berserker (missable), Chapter 11 / Mission 49 Tyrant (repeatable),
                    and Chapter 13 Immortal (missable) each have their own Bestiary entry.
                  </li>
                </ul>
              </div>
            </div>
          </details>

          {/* Filters + Compact Hairline List */}
          <section className="crystal-panel overflow-hidden rounded-xl">
            <div className="space-y-3 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <search className="relative min-w-[220px] flex-1">
                  <label htmlFor="datalog-search-input" className="sr-only">
                    Filter Enemy Bestiary entries by name, element, drop, or location
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="datalog-search-input"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter by enemy name, element, drop, or location..."
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-9 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-sm"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </search>

                <div className="relative">
                  <select
                    aria-label="Filter by chapter"
                    value={String(chapterFilter)}
                    onChange={(e) =>
                      setChapterFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
                    }
                    className="h-10 appearance-none rounded-lg border border-slate-300 bg-white pl-3 pr-9 text-base font-medium text-slate-900 transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:text-sm"
                  >
                    <option
                      value="ALL"
                      className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                    >
                      All Chapters (1–13)
                    </option>
                    {Array.from({ length: 13 }, (_, i) => i + 1).map((ch) => (
                      <option
                        key={ch}
                        value={ch}
                        className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                      >
                        Chapter {ch}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  />
                </div>

                <button
                  type="button"
                  aria-pressed={onlyMissable}
                  onClick={() => setOnlyMissable((v) => !v)}
                  className={`h-10 rounded-lg border px-3 text-xs font-medium tabular-nums transition ${
                    onlyMissable
                      ? 'border-rose-500/70 bg-rose-50 text-rose-800 dark:border-rose-400/60 dark:bg-rose-500/15 dark:text-rose-200'
                      : FILTER_IDLE
                  }`}
                >
                  Missable only ({MISSABLE_INTEL_TOTAL})
                </button>

                <button
                  type="button"
                  aria-pressed={onlyUnchecked}
                  onClick={() => setOnlyUnchecked((v) => !v)}
                  className={`h-10 rounded-lg border px-3 text-xs font-medium transition ${
                    onlyUnchecked ? FILTER_ACTIVE : FILTER_IDLE
                  }`}
                >
                  Unchecked only
                </button>
              </div>

              {/* Category pills */}
              <div
                role="group"
                aria-label="Filter by enemy category"
                className="flex flex-wrap gap-1.5"
              >
                <button
                  type="button"
                  aria-pressed={category === 'ALL'}
                  onClick={() => setCategory('ALL')}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium tabular-nums transition ${
                    category === 'ALL' ? FILTER_ACTIVE : FILTER_IDLE
                  }`}
                >
                  All (238)
                </button>
                {ENEMY_INTEL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={category === cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium tabular-nums transition ${
                      category === cat ? FILTER_ACTIVE : FILTER_IDLE
                    }`}
                  >
                    {cat} ({CATEGORY_COUNTS[cat] ?? 0})
                  </button>
                ))}
              </div>

              <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                Showing {filteredIntel.length} of 238 enemies
              </p>
            </div>

            {filteredIntel.length === 0 ? (
              <p
                role="status"
                className="border-t border-slate-200/70 p-6 text-center text-sm text-slate-500 dark:border-slate-800/80 dark:text-slate-400"
              >
                No enemies match your current filters.
              </p>
            ) : (
              <ul className="divide-y divide-slate-200/70 border-t border-slate-200/70 dark:divide-slate-800/80 dark:border-slate-800/80">
                {filteredIntel.map((entry) => {
                  const done = isChecked(entry.id);
                  const safeDisplayName = redactSpoilers(entry.spoilerSafeName ?? entry.name, true);
                  const ariaName = spoilerSafe ? safeDisplayName : entry.name;
                  const safeVariant = entry.variantLabel
                    ? redactSpoilers(entry.variantLabel, spoilerSafe)
                    : undefined;
                  const isSpoilerName = safeDisplayName !== entry.name;
                  const profile = bestiaryData?.profiles[entry.id];
                  const notableAffinities = getNotableAffinities(profile);
                  const commonFormatted = formatDrop(entry.commonDrop, profile?.commonDropRate);
                  const rareFormatted = formatDrop(entry.rareDrop, profile?.rareDropRate);
                  const statParts = [
                    entry.category,
                    `HP ${entry.hp}`,
                    `Stagger ${entry.staggerPoint}`,
                    profile?.level ? `Lv. ${profile.level}` : null,
                    profile?.strength ? `STR ${profile.strength}` : null,
                    profile?.magic ? `MAG ${profile.magic}` : null,
                    profile?.cp ? `CP ${profile.cp}` : null,
                  ].filter(Boolean);

                  return (
                    <li
                      key={entry.id}
                      id={entry.id}
                      className={`route-anchor flex items-start gap-2.5 px-3 py-2.5 sm:px-4 ${
                        done
                          ? 'bg-emerald-50/35 opacity-80 dark:bg-emerald-500/[0.04]'
                          : entry.missable
                            ? 'bg-amber-50/40 dark:bg-amber-500/[0.05]'
                            : ''
                      }`}
                    >
                      <CrystalCheckbox
                        id={`chk-${entry.id}`}
                        checked={done}
                        onChange={() => toggleChecked(entry.id)}
                        ariaLabel={`Mark Enemy #${entry.slot} ${ariaName}${safeVariant ? ` (${safeVariant})` : ''} complete`}
                        accent={entry.missable ? 'crimson' : 'cyan'}
                      />
                      <div className="min-w-0 flex-1 space-y-1.5 py-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                            #{String(entry.slot).padStart(3, '0')}
                          </span>
                          <span
                            className={`text-sm font-semibold ${
                              done
                                ? 'text-slate-500 line-through dark:text-slate-400'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {isSpoilerName ? (
                              <SpoilerText
                                safe={safeDisplayName}
                                real={entry.name}
                                spoilerSafe={spoilerSafe}
                              />
                            ) : (
                              entry.name
                            )}
                          </span>
                          {safeVariant && (
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              ({safeVariant})
                            </span>
                          )}
                          {entry.missable && (
                            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                              Missable
                            </span>
                          )}
                        </div>

                        <p className="text-xs tabular-nums text-slate-600 dark:text-slate-300">
                          {statParts.join(' · ')}
                        </p>

                        <p className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
                          <span className="font-medium text-slate-700 dark:text-slate-300">
                            Drops:
                          </span>{' '}
                          {commonFormatted === 'None' && rareFormatted === 'None'
                            ? 'None'
                            : `${commonFormatted} / ${rareFormatted}`}
                        </p>

                        {notableAffinities.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {notableAffinities.map((aff) => (
                              <span
                                key={aff.element}
                                className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${aff.className}`}
                              >
                                {aff.label}: {aff.element}
                              </span>
                            ))}
                          </div>
                        )}

                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {entry.locations.map((l) => redactSpoilers(l, spoilerSafe)).join(' · ')}
                        </p>

                        {entry.missable ? (
                          <p className="flex items-start gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-300">
                            <ShieldAlert
                              className="mt-0.5 h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{redactSpoilers(entry.cutoffNote, spoilerSafe)}</span>
                          </p>
                        ) : (
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {redactSpoilers(entry.cutoffNote, spoilerSafe)}
                          </p>
                        )}

                        {profile && <CombatProfileDetails profile={profile} />}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      ) : subTab === 'analects' ? (
        <section
          id="datalog-panel-analects"
          role="tabpanel"
          aria-labelledby="datalog-tab-analects"
          className="crystal-panel overflow-hidden rounded-xl"
        >
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200/70 px-4 py-4 dark:border-slate-800/80 sm:px-5">
            <div className="space-y-1">
              <span className="ff13-eyebrow">Pulse Lore</span>
              <h3 className="font-display text-base font-semibold tracking-wide text-slate-900 dark:text-slate-100">
                All 13 Analects (none missable)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Analects aren&apos;t awarded in numerical order. XII comes from a Chapter 11 story
                boss; the other 12 are first-clear rewards from Cie&apos;th Stone Missions.
              </p>
            </div>
            <span className="text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
              {analectsDone}/13 collected
            </span>
          </div>

          <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
            {ANALECTS.map((an) => {
              const done = isChecked(an.id);
              const acq =
                !spoilerSafe && an.spoilerAcquisition
                  ? an.spoilerAcquisition
                  : redactSpoilers(an.acquisition, spoilerSafe);
              return (
                <li
                  key={an.id}
                  id={an.id}
                  className={`route-anchor flex items-start gap-2.5 px-3 py-3 sm:px-4 ${
                    done ? 'bg-emerald-50/35 opacity-80 dark:bg-emerald-500/[0.04]' : ''
                  }`}
                >
                  <CrystalCheckbox
                    id={`chk-${an.id}`}
                    checked={done}
                    onChange={() => toggleChecked(an.id)}
                    ariaLabel={`Mark Analect ${an.numeral} ${an.title} collected`}
                    accent="cyan"
                  />
                  <div className="min-w-0 flex-1 space-y-1 py-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-xs font-semibold text-violet-700 dark:text-violet-300">
                        {an.numeral}
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          done
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {an.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{acq}</p>
                    {an.linkedMissionNumber && onJumpToMission && (
                      <button
                        type="button"
                        onClick={() => onJumpToMission(an.linkedMissionNumber!)}
                        className="inline-flex min-h-8 items-center text-xs font-medium text-sky-700 underline decoration-sky-500/40 underline-offset-2 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
                      >
                        Open Mission {String(an.linkedMissionNumber).padStart(2, '0')} →
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ) : (
        <section
          id="datalog-panel-extras"
          role="tabpanel"
          aria-labelledby="datalog-tab-extras"
          className="crystal-panel overflow-hidden rounded-xl"
        >
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200/70 px-4 py-4 dark:border-slate-800/80 sm:px-5">
            <div className="space-y-1">
              <span className="ff13-eyebrow">Lookup Only · First-Round &amp; Part Profiles</span>
              <h3 className="font-display text-base font-semibold tracking-wide text-slate-900 dark:text-slate-100">
                Additional Combat Profiles ({extrasCount})
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Four first-round boss encounters that share an existing Datalog report plus one
                targetable battle part (Geiseric&apos;s Fist) without its own report slot.
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
              Lookup Only
            </span>
          </div>

          {!bestiaryData ? (
            <p className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              Loading combat profiles…
            </p>
          ) : (
            <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
              {bestiaryData.extras.map((extra) => {
                const safeDisplayName = redactSpoilers(extra.name, true);
                const isSpoilerName = safeDisplayName !== extra.name;
                const notableAffinities = getNotableAffinities(extra);
                const formLabel = extra.sourceSlug.endsWith('/1')
                  ? 'Round 1 Form'
                  : 'Battle Part';
                const statParts = [
                  `${extra.category} / ${extra.subcategory}`,
                  `HP ${extra.hp}`,
                  `Stagger ${extra.staggerPoint}`,
                  extra.level ? `Lv. ${extra.level}` : null,
                  extra.strength ? `STR ${extra.strength}` : null,
                  extra.magic ? `MAG ${extra.magic}` : null,
                  extra.cp ? `CP ${extra.cp}` : null,
                ].filter(Boolean);
                const hasDrops = Boolean(extra.commonDrop || extra.rareDrop);

                return (
                  <li
                    key={extra.id}
                    id={extra.id}
                    className="route-anchor space-y-2 px-4 py-4 sm:px-5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {isSpoilerName ? (
                          <SpoilerText
                            safe={safeDisplayName}
                            real={extra.name}
                            spoilerSafe={spoilerSafe}
                          />
                        ) : (
                          extra.name
                        )}
                      </span>
                      <span className="rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-800 dark:border-sky-500/35 dark:bg-sky-500/15 dark:text-sky-200">
                        {formLabel}
                      </span>
                      {extra.chapter && (
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                          Ch. {extra.chapter}
                        </span>
                      )}
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        Lookup Only
                      </span>
                    </div>

                    <p className="text-xs tabular-nums text-slate-600 dark:text-slate-300">
                      {statParts.join(' · ')}
                    </p>

                    {hasDrops && (
                      <p className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          Drops:
                        </span>{' '}
                        {formatDrop(extra.commonDrop, extra.commonDropRate)}
                        {extra.rareDrop
                          ? ` / ${formatDrop(extra.rareDrop, extra.rareDropRate)}`
                          : ''}
                      </p>
                    )}

                    {notableAffinities.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {notableAffinities.map((aff) => (
                          <span
                            key={aff.element}
                            className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${aff.className}`}
                          >
                            {aff.label}: {aff.element}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 pb-3 pt-1 dark:border-slate-800 dark:bg-slate-900/50">
                      <CombatProfileMatrix profile={extra} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
