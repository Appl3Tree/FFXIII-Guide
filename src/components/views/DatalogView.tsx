import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  Database,
  Search,
  ShieldAlert,
} from 'lucide-react';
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

// Pass 5: Precompute static category counts & spoiler-safe/full search haystacks once at module load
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
  const [subTab, setSubTab] = useState<'intel' | 'analects'>('intel');
  const [category, setCategory] = useState<string>('ALL');
  const [chapterFilter, setChapterFilter] = useState<number | 'ALL'>('ALL');
  const [onlyMissable, setOnlyMissable] = useState(false);
  const [onlyUnchecked, setOnlyUnchecked] = useState(false);
  const [query, setQuery] = useState('');

  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!jumpRequest) return;
    setCategory('ALL');
    setChapterFilter('ALL');
    setOnlyMissable(false);
    setOnlyUnchecked(false);
    setQuery('');
    setSubTab(jumpRequest.anchorId.startsWith('analect-') ? 'analects' : 'intel');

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
      if (q && !(hayMap.get(e.id) ?? '').includes(q)) return false;
      return true;
    });
  }, [category, chapterFilter, onlyMissable, checkedForFilter, query, spoilerSafe]);

  const loremasterPct = Math.min(100, Math.round((intelCheckedCount / 100) * 100));

  const switchSubTab = (next: 'intel' | 'analects', shouldFocus = false) => {
    setSubTab(next);
    if (shouldFocus) {
      document.getElementById(`datalog-tab-${next}`)?.focus();
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Telemetry */}
      <section className="crystal-panel crystal-grid-bg rounded-2xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-cyan-400/50 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-cyan-900 dark:text-cyan-200">
                Datalog Codex
              </span>
              <span className="rounded-md border border-rose-500/45 bg-rose-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-rose-800 dark:text-rose-200">
                {MISSABLE_INTEL_TOTAL - missableIntelDone} Missable Scans Remaining
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-wide text-slate-950 dark:text-cyan-50">
              Enemy Intel (238) &amp; Analects (13)
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Exact in-game Datalog slot order (#001–#238, excluding 3 dummied rows).{' '}
              <strong>Loremaster</strong> requires <strong>100 fully completed entries</strong>; a
              100% Perfect Datalog tracks all 238 live rows plus all 13 Analects.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <div className="crystal-cut border border-cyan-500/30 bg-white/75 px-3.5 py-2 text-right dark:bg-slate-950/75">
              <span className="block font-mono text-[10px] uppercase text-slate-600 dark:text-slate-400">
                Loremaster
              </span>
              <span className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300">
                {Math.min(intelCheckedCount, 100)}/100
              </span>
              <span className="block font-mono text-[10px] text-slate-600 dark:text-slate-400">
                {loremasterPct}%
              </span>
            </div>
            <div className="crystal-cut border border-cyan-500/30 bg-white/75 px-3.5 py-2 text-right dark:bg-slate-950/75">
              <span className="block font-mono text-[10px] uppercase text-slate-600 dark:text-slate-400">
                Full Intel
              </span>
              <span className="font-mono text-lg font-bold text-cyan-800 dark:text-cyan-300">
                {intelCheckedCount}/238
              </span>
              <span className="block font-mono text-[10px] text-slate-600 dark:text-slate-400">
                {missableIntelDone}/{MISSABLE_INTEL_TOTAL} missable
              </span>
            </div>
            <div className="crystal-cut col-span-2 border border-violet-500/30 bg-white/75 px-3.5 py-2 text-right dark:bg-slate-950/75 sm:col-span-1">
              <span className="block font-mono text-[10px] uppercase text-slate-600 dark:text-slate-400">
                Analects
              </span>
              <span className="font-mono text-lg font-bold text-violet-800 dark:text-violet-300">
                {analectsDone}/13
              </span>
              <span className="block font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                0 Missable
              </span>
            </div>
          </div>
        </div>

        {/* Critical Intel Gotchas */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/45 bg-rose-500/10 p-3 text-xs text-rose-950 dark:text-rose-100">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold">
              Verified 100% Intel Gotchas (Chapters 1–2, 4, 10, 12, 13):
            </p>
            <ul className="list-disc space-y-0.5 pl-4">
              <li>
                <strong>Pre-Libra Chapters 1–2:</strong> Libra unlocks at Ch. 3 Alpha Behemoth —
                fight Ch. 1 Aerial Recon and Ch. 2 Zwerg Scandroid / Myrmidon thoroughly and confirm
                ticks before exiting.
              </li>
              <li>
                <strong>Two Separate Targeting Beacons:</strong> Ch. 4 Scavenger’s Trail (975 HP,
                deployed by PSICOM Tracker with Uhlan) and Ch. 12 Skywalk (15,840 HP, deployed by
                Sanctum Seraph with Bulwarker) are <strong>two distinct missable entries</strong>.
              </li>
              <li>
                <strong>Three Separate Centaurion Blades:</strong> Ch. 10 Berserker (missable),
                Ch. 11/M49 Tyrant (repeatable), and Ch. 13 Immortal (missable) are{' '}
                <strong>three distinct Datalog rows</strong>.
              </li>
            </ul>
          </div>
        </div>

        {/* WAI-ARIA Compliant Sub-tab Switcher */}
        <div role="tablist" aria-label="Datalog sections" className="mt-4 flex flex-wrap gap-2">
          <button
            id="datalog-tab-intel"
            type="button"
            role="tab"
            tabIndex={subTab === 'intel' ? 0 : -1}
            aria-selected={subTab === 'intel'}
            aria-controls="datalog-panel-intel"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                switchSubTab('analects', true);
              }
            }}
            onClick={() => switchSubTab('intel')}
            className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-bold transition ${
              subTab === 'intel'
                ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-50'
                : 'border-cyan-500/25 bg-white/60 text-slate-700 hover:bg-cyan-500/10 dark:bg-slate-950/50 dark:text-slate-300'
            }`}
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            Enemy Intel ({intelCheckedCount}/238)
          </button>
          <button
            id="datalog-tab-analects"
            type="button"
            role="tab"
            tabIndex={subTab === 'analects' ? 0 : -1}
            aria-selected={subTab === 'analects'}
            aria-controls="datalog-panel-analects"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                switchSubTab('intel', true);
              }
            }}
            onClick={() => switchSubTab('analects')}
            className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-bold transition ${
              subTab === 'analects'
                ? 'border-violet-400 bg-violet-500/20 text-slate-950 dark:text-violet-100'
                : 'border-cyan-500/25 bg-white/60 text-slate-700 hover:bg-cyan-500/10 dark:bg-slate-950/50 dark:text-slate-300'
            }`}
          >
            <BookMarked className="h-4 w-4" aria-hidden="true" />
            Analects ({analectsDone}/13)
          </button>
        </div>
      </section>

      {subTab === 'intel' ? (
        <section
          id="datalog-panel-intel"
          role="tabpanel"
          aria-labelledby="datalog-tab-intel"
          className="crystal-panel rounded-2xl p-4 sm:p-5 space-y-4"
        >
          {/* Filters — text-base sm:text-xs prevents iOS Safari auto-zoom on mobile focus */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[220px] flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by enemy name, drop, location, or trigger…"
                aria-label="Filter Enemy Intel entries"
                className="h-10 w-full rounded-xl border border-cyan-500/30 bg-white/80 pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none dark:bg-slate-950/75 dark:text-slate-100 sm:text-xs"
              />
            </div>

            <div className="relative">
              <select
                aria-label="Filter by chapter"
                value={String(chapterFilter)}
                onChange={(e) =>
                  setChapterFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
                }
                className="h-10 appearance-none rounded-xl border border-cyan-500/30 bg-white pl-3 pr-8 text-base font-semibold text-slate-900 focus:border-cyan-400 focus:outline-none dark:bg-slate-900 dark:text-slate-100 sm:text-xs"
              >
                <option value="ALL" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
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
                className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600 dark:text-cyan-300"
                aria-hidden="true"
              />
            </div>

            <button
              type="button"
              aria-pressed={onlyMissable}
              onClick={() => setOnlyMissable((v) => !v)}
              className={`h-10 rounded-xl border px-3 text-xs font-bold transition ${
                onlyMissable
                  ? 'border-rose-500 bg-rose-500/20 text-rose-900 dark:text-rose-200'
                  : 'border-cyan-500/30 bg-white/70 text-slate-700 dark:bg-slate-950/60 dark:text-slate-300'
              }`}
            >
              Missable Only ({MISSABLE_INTEL_TOTAL})
            </button>

            <button
              type="button"
              aria-pressed={onlyUnchecked}
              onClick={() => setOnlyUnchecked((v) => !v)}
              className={`h-10 rounded-xl border px-3 text-xs font-bold transition ${
                onlyUnchecked
                  ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-100'
                  : 'border-cyan-500/30 bg-white/70 text-slate-700 dark:bg-slate-950/60 dark:text-slate-300'
              }`}
            >
              Unchecked Only
            </button>
          </div>

          {/* Category pills */}
          <div role="group" aria-label="Filter by Enemy Intel category" className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={category === 'ALL'}
              onClick={() => setCategory('ALL')}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                category === 'ALL'
                  ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-100'
                  : 'border-cyan-500/20 text-slate-600 dark:text-slate-400'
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
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  category === cat
                    ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-100'
                    : 'border-cyan-500/20 text-slate-600 dark:text-slate-400'
                }`}
              >
                {cat} ({CATEGORY_COUNTS[cat] ?? 0})
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
            Showing {filteredIntel.length} of 238 Enemy Intel entries
          </p>

          {filteredIntel.length === 0 ? (
            <p className="rounded-xl border border-dashed border-cyan-500/30 p-6 text-center text-sm text-slate-600 dark:text-slate-400">
              No Enemy Intel rows match your current filters.
            </p>
          ) : (
            <ul className="space-y-2">
              {filteredIntel.map((entry) => {
                const done = isChecked(entry.id);
                const safeDisplayName = redactSpoilers(
                  entry.spoilerSafeName ?? entry.name,
                  true,
                );
                const ariaName = spoilerSafe ? safeDisplayName : entry.name;
                const safeVariant = entry.variantLabel
                  ? redactSpoilers(entry.variantLabel, spoilerSafe)
                  : undefined;
                const isSpoilerName = safeDisplayName !== entry.name;
                return (
                  <li
                    key={entry.id}
                    id={entry.id}
                    className={`flex scroll-mt-52 items-start gap-2.5 rounded-xl border p-3 transition sm:scroll-mt-40 lg:scroll-mt-32 ${
                      done
                        ? 'border-emerald-500/30 bg-emerald-500/8 opacity-85'
                        : entry.missable
                          ? 'border-rose-500/35 bg-rose-500/8'
                          : 'border-cyan-500/20 bg-white/50 dark:bg-slate-950/45'
                    }`}
                  >
                    <CrystalCheckbox
                      id={`chk-${entry.id}`}
                      checked={done}
                      onChange={() => toggleChecked(entry.id)}
                      ariaLabel={`Mark Enemy Intel #${entry.slot} ${ariaName}${safeVariant ? ` (${safeVariant})` : ''} complete`}
                      accent={entry.missable ? 'crimson' : 'cyan'}
                    />
                    <div className="min-w-0 flex-1 space-y-1 pt-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                          #{String(entry.slot).padStart(3, '0')}
                        </span>
                        <span
                          className={`text-sm font-bold ${
                            done
                              ? 'line-through text-slate-500 dark:text-slate-400'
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
                          <span className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-violet-900 dark:text-violet-200">
                            {safeVariant}
                          </span>
                        )}
                        <span className="rounded bg-cyan-500/12 px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                          {entry.category} · {entry.subcategory}
                        </span>
                        {entry.missable && (
                          <span className="rounded border border-rose-500/50 bg-rose-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-800 dark:text-rose-200">
                            Missable
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        <span>HP: {entry.hp}</span>
                        <span>Stagger: {entry.staggerPoint}</span>
                        <span>Common: {entry.commonDrop}</span>
                        <span>Rare: {entry.rareDrop}</span>
                      </div>

                      <p className="text-xs text-slate-700 dark:text-slate-300">
                        <strong>Locations:</strong>{' '}
                        {entry.locations.map((l) => redactSpoilers(l, spoilerSafe)).join(' · ')}
                      </p>

                      {entry.missable ? (
                        <p className="flex items-start gap-1.5 text-xs font-semibold text-rose-800 dark:text-rose-300">
                          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{redactSpoilers(entry.cutoffNote, spoilerSafe)}</span>
                        </p>
                      ) : (
                        <p className="text-[11px] text-emerald-800 dark:text-emerald-300">
                          {redactSpoilers(entry.cutoffNote, spoilerSafe)}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ) : (
        <section
          id="datalog-panel-analects"
          role="tabpanel"
          aria-labelledby="datalog-tab-analects"
          className="crystal-panel rounded-2xl p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-cyan-100">
              All 13 Analects (Zero Permanent Missables)
            </h3>
            <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-2.5 py-1 font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {analectsDone}/13 Collected
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Analects are NOT awarded in numerical order. XII is a mandatory Chapter 11 story boss
            victory; all other 12 are first-clear rewards from repeatable Cie’th Stone Missions.
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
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
                  className={`flex scroll-mt-52 items-start gap-2.5 rounded-xl border p-3 transition sm:scroll-mt-40 lg:scroll-mt-32 ${
                    done
                      ? 'border-emerald-500/35 bg-emerald-500/8 opacity-85'
                      : 'border-violet-500/25 bg-white/55 dark:bg-slate-950/50'
                  }`}
                >
                  <CrystalCheckbox
                    id={`chk-${an.id}`}
                    checked={done}
                    onChange={() => toggleChecked(an.id)}
                    ariaLabel={`Mark Analect ${an.numeral} ${an.title} collected`}
                    accent="cyan"
                  />
                  <div className="min-w-0 flex-1 space-y-1 pt-0.5">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-violet-500/20 px-1.5 py-0.5 font-mono text-xs font-bold text-violet-900 dark:text-violet-200">
                        {an.numeral}
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          done
                            ? 'line-through text-slate-500 dark:text-slate-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {an.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">{acq}</p>
                    {an.linkedMissionNumber && onJumpToMission && (
                      <button
                        type="button"
                        onClick={() => onJumpToMission(an.linkedMissionNumber!)}
                        className="text-xs font-semibold text-cyan-800 underline hover:text-cyan-950 dark:text-cyan-300 dark:hover:text-cyan-100"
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
      )}
    </div>
  );
}
