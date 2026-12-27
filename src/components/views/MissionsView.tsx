import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, MapPin, Search, Sparkles, Star, X } from 'lucide-react';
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

const WAYSTONE_NUMBERS = [4, 6, 8, 9, 17, 18, 19, 20, 28, 31] as const;

const FILTER_ACTIVE =
  'border-sky-600/70 bg-sky-50 text-sky-900 dark:border-sky-400/50 dark:bg-sky-500/15 dark:text-sky-100';
const FILTER_IDLE =
  'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100';

export function MissionsView({ jumpRequest, onJumpHandled }: MissionsViewProps) {
  const { state, isChecked, setMissionResult } = useGuideProgress();
  const [regionFilter, setRegionFilter] = useState<string>('ALL');
  const [quickFilter, setQuickFilter] = useState<MissionQuickFilter>('all');
  const [query, setQuery] = useState('');
  const [expandedMission, setExpandedMission] = useState<number | null>(
    jumpRequest?.missionNumber ?? null,
  );

  const spoilerSafe = state.preferences.spoilerSafe;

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

  const waystonesUnlocked = useMemo(
    () => WAYSTONE_NUMBERS.filter((num) => isMissionCleared(num, isChecked)).length,
    [isChecked],
  );

  const trialsCleared = useMemo(
    () =>
      CIETH_MISSIONS.filter((m) => m.isTitansTrial && isMissionCleared(m.number, isChecked)).length,
    [isChecked],
  );

  const clearedPct = Math.round((clearedCount / CIETH_MISSIONS.length) * 100);
  const fiveStarPct = Math.round((completedCount / CIETH_MISSIONS.length) * 100);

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
    <div className="space-y-4">
      {/* Compact Header & Progress */}
      <section className="crystal-panel space-y-4 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <span className="ff13-eyebrow">Gran Pulse Hunts · L&apos;Cie Paragon</span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-slate-950 dark:text-slate-50">
              Cie&apos;th Stone Missions
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Clearing unlocks travel and first-time rewards; 5★ ratings count toward L&apos;Cie
              Paragon.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold tabular-nums">
            <span className="text-sky-700 dark:text-sky-300">{clearedCount}/64 cleared</span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="text-emerald-700 dark:text-emerald-300">{completedCount}/64 5★</span>
          </div>
        </div>

        <div
          className="relative h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          aria-hidden="true"
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-sky-400/75 transition-all dark:bg-sky-400/55"
            style={{ width: `${clearedPct}%` }}
          />
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-emerald-500 transition-all dark:bg-emerald-400"
            style={{ width: `${fiveStarPct}%` }}
          />
        </div>

        <div className="callout-warn space-y-1 text-xs text-slate-700 dark:text-slate-300">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Heads up: finishing all 7 Circle hunts changes the Steppe
          </p>
          <p className="leading-relaxed">
            Completing all 7 Cie&apos;th Stone Circle hunts (<strong>Missions 56–62</strong> in any
            order) permanently upgrades most wandering oretoises on the Archylte Steppe into
            stronger endgame variants. Farm your initial Platinum Ingot Gil on standard turtles{' '}
            <strong>before</strong> clearing your 7th Circle hunt. One standard Steppe Adamantoise
            and Eden&apos;s Leviathan Plaza Adamantoise remain, and Missions 33 and 63 stay
            repeatable.
          </p>
        </div>
      </section>

      {/* Collapsible Interactive Maps right above Filter/Search */}
      <div className="space-y-2.5">
        <details className="group crystal-panel rounded-xl">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50/70 dark:text-slate-100 dark:hover:bg-slate-800/40 [&::-webkit-details-marker]:hidden">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-display tracking-wide">Gran Pulse Map &amp; Waystones</span>
              {regionFilter !== 'ALL' && (
                <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                  {regionFilter === 'Oerba' && spoilerSafe ? 'Ch. 11 Terminus Village' : regionFilter}
                </span>
              )}
            </span>
            <span className="flex items-center gap-2 text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              <span>{waystonesUnlocked}/10 waystones</span>
              <ChevronDown
                className="h-4 w-4 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </span>
          </summary>
          <div className="border-t border-slate-200/70 p-4 dark:border-slate-800/80">
            <GranPulseSchematicSvg
              checked={state.checked}
              selectedRegion={regionFilter}
              onSelectRegion={setRegionFilter}
              onSelectMission={jumpToMission}
              spoilerSafe={spoilerSafe}
            />
          </div>
        </details>

        <details className="group crystal-panel rounded-xl">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50/70 dark:text-slate-100 dark:hover:bg-slate-800/40 [&::-webkit-details-marker]:hidden">
            <span className="font-display tracking-wide">Titan&apos;s Trials Route Map (Missions 35–51)</span>
            <span className="flex items-center gap-2 text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              <span>{trialsCleared}/17 cleared</span>
              <ChevronDown
                className="h-4 w-4 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </span>
          </summary>
          <div className="border-t border-slate-200/70 p-4 dark:border-slate-800/80">
            <TitansTrialsSvg
              checked={state.checked}
              onSelectMission={jumpToMission}
              spoilerSafe={spoilerSafe}
            />
          </div>
        </details>
      </div>

      {/* Filter & Search Bar */}
      <div className="crystal-panel flex flex-wrap items-center justify-between gap-3 rounded-xl p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'All 64' },
              { id: 'waystone', label: 'Waystones' },
              { id: 'paling', label: 'Palings' },
              { id: 'trials', label: "Titan's Trials" },
              { id: 'circle', label: 'Circle (56–62)' },
              { id: 'rank-a', label: 'Rank A' },
              { id: 'unplayed', label: 'Not cleared' },
              { id: 'needs-5-star', label: 'Needs 5★' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={quickFilter === f.id}
              onClick={() => setQuickFilter(f.id)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                quickFilter === f.id ? FILTER_ACTIVE : FILTER_IDLE
              }`}
            >
              {f.label}
            </button>
          ))}

          {regionFilter !== 'ALL' && (
            <button
              type="button"
              onClick={() => setRegionFilter('ALL')}
              className="inline-flex items-center gap-1 rounded-lg border border-sky-600/50 bg-sky-50 px-2.5 py-1.5 text-xs font-medium text-sky-900 hover:bg-sky-100 dark:border-sky-400/50 dark:bg-sky-500/15 dark:text-sky-100 dark:hover:bg-sky-500/25"
            >
              <span>
                Region:{' '}
                {regionFilter === 'Oerba' && spoilerSafe ? 'Ch. 11 Terminus Village' : regionFilter}
              </span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mission #, mark, reward..."
            aria-label="Filter Cie'th Stone missions"
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-sm"
          />
        </div>
      </div>

      {/* Mission Checklist */}
      <section className="crystal-panel overflow-hidden rounded-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 px-4 py-3 dark:border-slate-800/80">
          <span className="ff13-eyebrow">Mission Registry</span>
          <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
            Showing {filteredMissions.length} of 64 missions
          </span>
        </div>
        {filteredMissions.length === 0 ? (
          <p role="status" className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No missions match these filters.
          </p>
        ) : (
          <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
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
                  className={`route-anchor px-3 py-3 transition sm:px-4 ${
                    isExpanded
                      ? 'bg-sky-50/40 dark:bg-sky-500/[0.06]'
                      : done
                        ? 'bg-emerald-50/35 dark:bg-emerald-500/[0.04]'
                        : cleared
                          ? 'bg-sky-50/25 dark:bg-sky-500/[0.03]'
                          : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className="flex shrink-0 flex-col items-center gap-1 sm:flex-row sm:gap-1.5">
                      <div className="flex flex-col items-center">
                        <CrystalCheckbox
                          id={`chk-${m.id}-clear`}
                          checked={cleared}
                          onChange={() => setMissionCleared(m.number, !cleared)}
                          ariaLabel={`Mark Mission ${m.number} (${displayTitle}) cleared`}
                          accent="cyan"
                        />
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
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
                        <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                          5★
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5 pt-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                            M{String(m.number).padStart(2, '0')}
                          </span>
                          <h3
                            className={`text-sm font-semibold ${
                              done
                                ? 'text-slate-500 line-through dark:text-slate-400'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {displayTitle}
                          </h3>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            Rank {m.rank}
                          </span>
                          {m.isWaystone && (
                            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                              Waystone
                            </span>
                          )}
                          {isPaling && (
                            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                              Paling
                            </span>
                          )}
                          {m.titansTier && (
                            <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                              Trial {m.titansTier}
                            </span>
                          )}
                          {isCircle && (
                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium tabular-nums text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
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
                          className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <Star className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                          {isExpanded ? 'Hide tips' : '5★ tips'}
                        </button>
                      </div>

                      <div className="grid gap-1 text-xs text-slate-600 dark:text-slate-400 sm:grid-cols-2 lg:grid-cols-4">
                        <p className="flex items-start gap-1">
                          <MapPin
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-medium text-slate-800 dark:text-slate-200">
                              Stone:
                            </strong>{' '}
                            {redactSpoilers(m.stoneLocation, spoilerSafe)}
                          </span>
                        </p>
                        <p>
                          <strong className="font-medium text-slate-800 dark:text-slate-200">
                            Target:
                          </strong>{' '}
                          <SpoilerText
                            safe={m.targetName.safe}
                            real={m.targetName.real}
                            isSpoiler={m.targetName.isSpoiler}
                            spoilerSafe={spoilerSafe}
                          />
                        </p>
                        <p>
                          <strong className="font-medium text-slate-800 dark:text-slate-200">
                            Area:
                          </strong>{' '}
                          {redactSpoilers(m.targetLocation, spoilerSafe)}
                        </p>
                        <p className="flex items-start gap-1">
                          <Sparkles
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-medium text-slate-800 dark:text-slate-200">
                              Reward:
                            </strong>{' '}
                            {m.firstReward}
                          </span>
                        </p>
                      </div>

                      {isExpanded && (
                        <div
                          id={tipsPanelId}
                          className="callout-info mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <p>
                            <strong className="font-medium text-slate-900 dark:text-slate-100">
                              Unlock:
                            </strong>{' '}
                            {redactSpoilers(m.unlockCondition, spoilerSafe)} ·{' '}
                            <strong className="font-medium text-slate-900 dark:text-slate-100">
                              Repeat reward:
                            </strong>{' '}
                            {m.secondaryReward}
                          </p>
                          <p className="max-w-prose leading-relaxed text-slate-800 dark:text-slate-200">
                            <strong className="font-medium text-slate-900 dark:text-slate-100">
                              5★ strategy:
                            </strong>{' '}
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
        )}
      </section>
    </div>
  );
}
