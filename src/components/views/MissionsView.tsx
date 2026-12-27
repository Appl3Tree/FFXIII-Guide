import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, MapPin, Search, Sparkles, Star } from 'lucide-react';
import {
  CIETH_MISSIONS,
  CIRCLE_MISSION_NUMBERS,
  PALING_MISSION_NUMBERS,
} from '../../data/missions';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { isMissionCleared } from '../../lib/routeContext';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import { GranPulseSchematicSvg } from '../svg/GranPulseSchematicSvg';
import { TitansTrialsSvg } from '../svg/TitansTrialsSvg';
import { CrystalCheckbox } from '../ui/CrystalCheckbox';
import { SpoilerText } from '../ui/SpoilerText';

export interface MissionJumpRequest {
  missionNumber: number;
  nonce: number;
}

interface MissionsViewProps {
  jumpRequest?: MissionJumpRequest | null;
  onJumpHandled?: (nonce: number) => void;
}

type MissionQuickFilter =
  | 'all'
  | 'waystone'
  | 'paling'
  | 'trials'
  | 'circle'
  | 'rank-a'
  | 'unplayed'
  | 'needs-5-star';

export function MissionsView({ jumpRequest, onJumpHandled }: MissionsViewProps) {
  const { state, isChecked, setMissionResult } = useGuideProgress();
  const [regionFilter, setRegionFilter] = useState<string>('ALL');
  const [quickFilter, setQuickFilter] = useState<MissionQuickFilter>('all');
  const [query, setQuery] = useState('');
  const [expandedMission, setExpandedMission] = useState<number | null>(
    jumpRequest?.missionNumber ?? null,
  );

  const spoilerSafe = state.preferences.spoilerSafe;

  // P1-2: React to every jump request (even repeated jumps or when filters were active)
  useEffect(() => {
    if (!jumpRequest) return;
    setRegionFilter('ALL');
    setQuickFilter('all');
    setQuery('');
    setExpandedMission(jumpRequest.missionNumber);
    const nonce = jumpRequest.nonce;
    const missionNum = jumpRequest.missionNumber;
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(`mission-card-${missionNum}`));
      onJumpHandled?.(nonce);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  const clearedCount = useMemo(
    () => CIETH_MISSIONS.filter((m) => isMissionCleared(m.number, isChecked)).length,
    [isChecked],
  );

  const completedCount = useMemo(
    () => CIETH_MISSIONS.filter((m) => isChecked(m.id)).length,
    [isChecked],
  );

  const setMissionCleared = (missionNumber: number, nextCleared: boolean) => {
    setMissionResult(missionNumber, nextCleared ? 'cleared' : 'none');
  };

  const setMissionFiveStar = (missionNumber: number, nextFiveStar: boolean) => {
    setMissionResult(missionNumber, nextFiveStar ? 'five-star' : 'cleared');
  };

  const filteredMissions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CIETH_MISSIONS.filter((m) => {
      if (regionFilter !== 'ALL') {
        const matchLoc =
          m.stoneLocation.toLowerCase().includes(regionFilter.toLowerCase()) ||
          m.targetLocation.toLowerCase().includes(regionFilter.toLowerCase());
        if (!matchLoc) return false;
      }
      if (quickFilter === 'waystone' && !m.isWaystone) return false;
      if (
        quickFilter === 'paling' &&
        !(PALING_MISSION_NUMBERS as readonly number[]).includes(m.number)
      ) {
        return false;
      }
      if (quickFilter === 'trials' && !m.isTitansTrial) return false;
      if (
        quickFilter === 'circle' &&
        !(CIRCLE_MISSION_NUMBERS as readonly number[]).includes(m.number)
      ) {
        return false;
      }
      if (quickFilter === 'rank-a' && m.rank !== 'A') return false;
      if (quickFilter === 'unplayed' && isMissionCleared(m.number, isChecked)) return false;
      if (quickFilter === 'needs-5-star' && isChecked(m.id)) return false;

      if (q) {
        const title = redactSpoilers(m.title, spoilerSafe);
        const stone = redactSpoilers(m.stoneLocation, spoilerSafe);
        const loc = redactSpoilers(m.targetLocation, spoilerSafe);
        const target =
          spoilerSafe && m.targetName.isSpoiler ? m.targetName.safe : m.targetName.real;
        const hay =
          `${m.number} m${m.number} ${title} ${stone} ${target} ${loc} ${m.firstReward}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [regionFilter, quickFilter, query, isChecked, spoilerSafe]);

  const jumpToMission = (num: number) => {
    setRegionFilter('ALL');
    setQuickFilter('all');
    setQuery('');
    setExpandedMission(num);
    window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(`mission-card-${num}`));
    }, 50);
  };

  return (
    <div className="space-y-6">
      {/* Irreversible World-State Warning (Always Visible) */}
      <section className="rounded-2xl border-2 border-amber-500/60 bg-amber-500/12 p-4 text-amber-950 dark:text-amber-100">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex max-w-3xl items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <div className="space-y-1 text-sm">
              <h2 className="font-display text-xl font-bold tracking-wide">
                Irreversible World-State Notice — Cie&apos;th Stone Circle (Missions 56–62)
              </h2>
              <p className="text-xs leading-relaxed">
                Completing all 7 distinct Circle missions (<strong>Missions 56–62 in any order</strong>) permanently upgrades most wandering oretoises on the Archylte Steppe into far stronger endgame variants. Farm your initial Gil (Platinum Ingots) on standard turtles <strong>before</strong> clearing your 7th Circle mission! (One standard Steppe Adamantoise plus Eden’s Leviathan Plaza Adamantoise remain, and Missions 33 and 63 stay repeatable.)
              </p>
            </div>
          </div>
          <div className="crystal-cut border border-amber-500/40 bg-white/80 px-4 py-2 text-right dark:bg-slate-950/80">
            <p className="font-mono text-[11px] uppercase text-slate-600 dark:text-slate-400">
              Cleared · 5★ (L&apos;Cie Paragon)
            </p>
            <p className="font-mono text-xl font-bold text-slate-950 dark:text-emerald-300">
              <span className="text-cyan-800 dark:text-cyan-300">{clearedCount}/64</span>
              <span className="mx-1.5 text-slate-400">·</span>
              <span>{completedCount}/64 5★</span>
            </p>
            <p className="text-[10px] text-slate-600 dark:text-slate-400">
              Cleared unlocks travel/rewards · 5★ counts for Paragon
            </p>
          </div>
        </div>
      </section>

      {/* Two Verified Interactive Inline SVG Schematics */}
      <GranPulseSchematicSvg
        checked={state.checked}
        selectedRegion={regionFilter}
        onSelectRegion={setRegionFilter}
        onSelectMission={jumpToMission}
        spoilerSafe={spoilerSafe}
      />

      <TitansTrialsSvg
        checked={state.checked}
        onSelectMission={jumpToMission}
        spoilerSafe={spoilerSafe}
      />

      {/* Filter Bar */}
      <div className="crystal-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'All 64' },
              { id: 'waystone', label: '10 Waystones' },
              { id: 'paling', label: '3 Palings' },
              { id: 'trials', label: "Titan's Trials (35–51)" },
              { id: 'circle', label: 'Circle (56–62)' },
              { id: 'rank-a', label: 'Class A' },
              { id: 'unplayed', label: 'Unplayed' },
              { id: 'needs-5-star', label: 'Needs 5★' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={quickFilter === f.id}
              onClick={() => setQuickFilter(f.id)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                quickFilter === f.id
                  ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-100'
                  : 'border-cyan-500/20 text-slate-700 hover:bg-cyan-500/10 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-700 dark:text-cyan-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mission #, mark, reward..."
            aria-label="Filter Cie'th Stone missions"
            className="h-10 w-full rounded-xl border border-cyan-500/30 bg-white/90 pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-500 dark:bg-slate-950/80 dark:text-slate-100 dark:placeholder:text-slate-400 sm:text-sm"
          />
        </div>
      </div>

      {/* Mission Cards */}
      <div className="grid gap-3">
        {filteredMissions.length === 0 && <p role="status" className="rounded-xl border border-dashed border-slate-400/40 p-4">No missions match these filters.</p>}
        {filteredMissions.map((m) => {
          const done = isChecked(m.id);
          const cleared = isMissionCleared(m.number, isChecked);
          const isPaling = (PALING_MISSION_NUMBERS as readonly number[]).includes(m.number);
          const isCircle = (CIRCLE_MISSION_NUMBERS as readonly number[]).includes(m.number);
          const isExpanded = expandedMission === m.number;
          const displayTitle = redactSpoilers(m.title, spoilerSafe);
          const tipsPanelId = `mission-tips-${m.number}`;

          return (
            <article
              key={m.id}
              id={`mission-card-${m.number}`}
              className={`crystal-panel route-anchor rounded-2xl p-4 transition ${
                done
                  ? 'border-emerald-500/35 bg-emerald-500/8'
                  : cleared
                    ? 'border-cyan-500/35 bg-cyan-500/[0.06]'
                    : isExpanded
                      ? 'border-cyan-400 ring-1 ring-cyan-400/40'
                      : ''
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div className="flex shrink-0 flex-col items-center gap-1 pt-0.5 sm:flex-row sm:gap-2">
                  <div className="flex flex-col items-center">
                    <CrystalCheckbox
                      id={`chk-${m.id}-clear`}
                      checked={cleared}
                      onChange={() => setMissionCleared(m.number, !cleared)}
                      ariaLabel={`Mark Mission ${m.number} (${displayTitle}) cleared`}
                      accent="cyan"
                    />
                    <span className="font-mono text-[10px] font-semibold text-slate-600 dark:text-cyan-200/85">
                      Clear
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <CrystalCheckbox
                      id={`chk-${m.id}`}
                      checked={done}
                      onChange={() => setMissionFiveStar(m.number, !done)}
                      ariaLabel={`Mark Mission ${m.number} (${displayTitle}) 5-starred`}
                      accent="emerald"
                    />
                    <span className="font-mono text-[10px] font-semibold text-emerald-800 dark:text-emerald-300">
                      5★
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-1.5 pt-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-xs font-bold text-cyan-900 dark:text-cyan-200">
                        M{String(m.number).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-cyan-50">
                        {displayTitle}
                      </h3>
                      <span className="rounded border border-slate-400/40 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:text-slate-300">
                        Rank {m.rank}
                      </span>
                      {m.isWaystone && (
                        <span className="rounded border border-amber-500/50 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-900 dark:text-amber-200">
                          Waystone
                        </span>
                      )}
                      {isPaling && (
                        <span className="rounded border border-rose-500/50 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-800 dark:text-rose-200">
                          Paling Barrier
                        </span>
                      )}
                      {m.titansTier && (
                        <span className="rounded border border-violet-500/50 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-violet-900 dark:text-violet-200">
                          Trial {m.titansTier}
                        </span>
                      )}
                      {isCircle && (
                        <span className="rounded border border-emerald-500/50 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-900 dark:text-emerald-200">
                          Circle {m.number - 55}/7
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={tipsPanelId}
                      aria-label={`${isExpanded ? 'Hide' : 'Show'} 5-star strategy for Mission ${m.number}`}
                      onClick={() => setExpandedMission(isExpanded ? null : m.number)}
                      className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/30 px-2.5 py-1 text-xs font-semibold text-cyan-800 hover:bg-cyan-500/15 dark:text-cyan-200"
                    >
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      {isExpanded ? 'Hide 5★ Tips' : '5★ Strategy'}
                    </button>
                  </div>

                  <div className="grid gap-1.5 text-xs text-slate-700 dark:text-slate-300 sm:grid-cols-2 lg:grid-cols-4">
                    <p className="flex items-start gap-1">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-700 dark:text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Stone:</strong> {redactSpoilers(m.stoneLocation, spoilerSafe)}
                      </span>
                    </p>
                    <p>
                      <strong>Target:</strong>{' '}
                      <SpoilerText
                        safe={m.targetName.safe}
                        real={m.targetName.real}
                        isSpoiler={m.targetName.isSpoiler}
                        spoilerSafe={spoilerSafe}
                      />
                    </p>
                    <p>
                      <strong>Target Area:</strong> {redactSpoilers(m.targetLocation, spoilerSafe)}
                    </p>
                    <p className="flex items-start gap-1">
                      <Sparkles
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>1st Reward:</strong> {m.firstReward}
                      </span>
                    </p>
                  </div>

                  {isExpanded && (
                    <div
                      id={tipsPanelId}
                      className="mt-2 space-y-1.5 rounded-xl border border-cyan-500/25 bg-white/65 p-3 text-xs dark:bg-slate-950/65"
                    >
                      <p className="text-slate-700 dark:text-slate-300">
                        <strong>Unlock Prerequisite:</strong>{' '}
                        {redactSpoilers(m.unlockCondition, spoilerSafe)} ·{' '}
                        <strong>Repeat Reward:</strong> {m.secondaryReward}
                      </p>
                      <p className="leading-relaxed text-slate-900 dark:text-cyan-100">
                        <strong>5-Star Strategy:</strong>{' '}
                        {redactSpoilers(m.fiveStarTips, spoilerSafe)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
