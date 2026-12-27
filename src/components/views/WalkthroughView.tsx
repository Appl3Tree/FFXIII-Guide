import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Info,
  Package,
  ShieldAlert,
  Swords,
} from 'lucide-react';
import { SPHERE_IDS_BY_CHAPTER } from '../../data/progressIds';
import { WALKTHROUGH_CHAPTERS } from '../../data/walkthrough';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { ScopeTag, TreasureSphereEntry, WalkthroughChapter } from '../../types/guide';
import { CrystalCheckbox } from '../ui/CrystalCheckbox';
import { ScopeBadge } from '../ui/ScopeBadge';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';

export interface WalkthroughJumpRequest {
  chapterId: string;
  anchorId?: string;
  nonce: number;
}

interface WalkthroughViewProps {
  jumpRequest?: WalkthroughJumpRequest | null;
  onJumpHandled?: (nonce: number) => void;
  onJumpToMission?: (missionNum: number) => void;
  onJumpToTreasure?: (treasureId: string) => void;
  onJumpToAchievement?: (achievementId: string) => void;
}

const SCOPE_OPTIONS: { tag: ScopeTag; label: string }[] = [
  { tag: 'base', label: 'Base Story' },
  { tag: 'missable', label: 'Missables & Intel' },
  { tag: 'postgame', label: 'Postgame' },
  { tag: 'platform-specific', label: 'Platform' },
];

export function WalkthroughView({
  jumpRequest,
  onJumpHandled,
  onJumpToMission,
  onJumpToTreasure,
  onJumpToAchievement,
}: WalkthroughViewProps) {
  const {
    state,
    isChecked,
    toggleChecked,
    setNote,
    updatePreferences,
    toggleScope,
  } = useGuideProgress();
  const [expandedBossId, setExpandedBossId] = useState<string | null>(null);
  const [spheresOpen, setSpheresOpen] = useState(false);
  const [spheresOnlyMissable, setSpheresOnlyMissable] = useState(false);
  const [spheresByChapter, setSpheresByChapter] = useState<Record<
    string,
    TreasureSphereEntry[]
  > | null>(null);
  const chapterHeaderRef = useRef<HTMLElement>(null);

  const spoilerSafe = state.preferences.spoilerSafe;
  const activeChapterId = state.preferences.activeChapterId;
  const hideCompleted = state.preferences.hideCompleted;
  const activeScopes = state.preferences.activeScopes;

  // Lazy-load full 315-sphere dataset only when a player expands a chapter's spheres (keeps initial bundle lean)
  useEffect(() => {
    if (!spheresOpen || spheresByChapter) return;
    let active = true;
    void import('../../data/treasureSpheres').then((mod) => {
      if (active) setSpheresByChapter(mod.SPHERES_BY_CHAPTER);
    });
    return () => {
      active = false;
    };
  }, [spheresOpen, spheresByChapter]);

  // P1-3: Handle search jump requests cleanly (expands boss/spheres, unhides completed if needed, scrolls into view, consumes jump)
  useEffect(() => {
    if (!jumpRequest) return;
    const isSphereJump = Boolean(jumpRequest.anchorId?.startsWith('sph-'));
    if (jumpRequest.anchorId?.startsWith('boss-')) {
      setExpandedBossId(jumpRequest.anchorId);
    }
    if (isSphereJump) {
      setSpheresOpen(true);
      setSpheresOnlyMissable(false);
    }
    if (jumpRequest.anchorId && hideCompleted) {
      updatePreferences({ hideCompleted: false });
    }
    if (isSphereJump && !spheresByChapter) {
      // Wait for lazy treasureSpheres chunk to render before scrolling and consuming the jump
      return;
    }
    const anchorId = jumpRequest.anchorId;
    const nonce = jumpRequest.nonce;
    const timer = window.setTimeout(() => {
      if (anchorId) {
        scrollElementIntoView(document.getElementById(anchorId));
      } else {
        scrollElementIntoView(chapterHeaderRef.current);
      }
      onJumpHandled?.(nonce);
    }, 60);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jumpRequest, spheresByChapter]);

  const activeChapterIndex = Math.max(
    0,
    WALKTHROUGH_CHAPTERS.findIndex((c) => c.id === activeChapterId),
  );
  const chapter: WalkthroughChapter =
    WALKTHROUGH_CHAPTERS[activeChapterIndex] ?? WALKTHROUGH_CHAPTERS[0]!;

  const checkedForHideFilter = hideCompleted ? state.checked : null;

  const visibleCheckpoints = useMemo(() => {
    return chapter.checkpoints.filter((cp) => {
      if (checkedForHideFilter && Object.prototype.hasOwnProperty.call(checkedForHideFilter, cp.id)) {
        return false;
      }
      return cp.tags.some((t) => activeScopes.includes(t));
    });
  }, [chapter.checkpoints, checkedForHideFilter, activeScopes]);

  const chapterSphereIds = useMemo(
    () => SPHERE_IDS_BY_CHAPTER[chapter.id] ?? [],
    [chapter.id],
  );
  const chapterSpheres = useMemo(
    () => (spheresByChapter ? spheresByChapter[chapter.id] ?? [] : []),
    [spheresByChapter, chapter.id],
  );
  const chapterSpheresDone = useMemo(
    () =>
      chapterSphereIds.reduce(
        (n, id) => n + (Object.prototype.hasOwnProperty.call(state.checked, id) ? 1 : 0),
        0,
      ),
    [chapterSphereIds, state.checked],
  );
  const visibleSpheres = useMemo(() => {
    return chapterSpheres.filter((sp) => {
      if (checkedForHideFilter && Object.prototype.hasOwnProperty.call(checkedForHideFilter, sp.id)) {
        return false;
      }
      if (spheresOnlyMissable && !sp.missable) return false;
      return true;
    });
  }, [chapterSpheres, checkedForHideFilter, spheresOnlyMissable]);

  const chapterCompleted = chapter.checkpoints.filter((cp) => isChecked(cp.id)).length;
  const chapterTotal = chapter.checkpoints.length;
  const chapterPercent =
    chapterTotal > 0
      ? chapterCompleted === chapterTotal
        ? 100
        : Math.floor((chapterCompleted / chapterTotal) * 100)
      : 0;

  const selectChapter = (id: string, shouldScroll = false) => {
    updatePreferences({ activeChapterId: id });
    setExpandedBossId(null);
    if (shouldScroll) {
      window.setTimeout(() => scrollElementIntoView(chapterHeaderRef.current), 30);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
      {/* Chapter Rail */}
      <aside aria-label="Chapters 1 to 13 navigation" className="space-y-3">
        <div className="crystal-panel rounded-2xl p-3">
          <div className="mb-2 flex items-center justify-between px-1">
            <h2 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-cyan-200">
              Chapters 1–13
            </h2>
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
              Resume Ready
            </span>
          </div>
          <nav className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
            {WALKTHROUGH_CHAPTERS.map((ch) => {
              const done = ch.checkpoints.filter((c) => isChecked(c.id)).length;
              const total = ch.checkpoints.length;
              const isActive = ch.id === chapter.id;
              const hasMissableRemaining = ch.checkpoints.some(
                (c) => c.tags.includes('missable') && !isChecked(c.id),
              );
              const titleText =
                spoilerSafe && ch.isTitleSpoiler ? ch.safeTitle : ch.realTitle;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => selectChapter(ch.id, true)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition ${
                    isActive
                      ? 'border-cyan-400 bg-cyan-500/18 text-slate-950 dark:text-cyan-50'
                      : 'border-cyan-500/15 bg-white/45 text-slate-800 hover:bg-cyan-500/10 dark:bg-slate-950/35 dark:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-cyan-800 dark:text-cyan-300">
                        {String(ch.chapterNumber).padStart(2, '0')}
                      </span>
                      <span className="truncate text-xs font-semibold">{titleText}</span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                      <span>
                        {done}/{total}
                      </span>
                      {hasMissableRemaining && (
                        <span className="text-rose-700 dark:text-rose-400">● Missable</span>
                      )}
                    </div>
                  </div>
                  {done === total && total > 0 && (
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                      100%
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Scope & Hide Completed Filter */}
        <div className="crystal-panel rounded-2xl p-3.5 space-y-2.5">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-cyan-200">
            Checklist Filters
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {SCOPE_OPTIONS.map((opt) => {
              const active = activeScopes.includes(opt.tag);
              return (
                <button
                  key={opt.tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleScope(opt.tag)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/20 text-slate-900 dark:text-cyan-100'
                      : 'border-slate-400/35 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={hideCompleted}
              onChange={(e) => updatePreferences({ hideCompleted: e.target.checked })}
              className="h-4 w-4 rounded border-cyan-500/50 accent-cyan-600"
            />
            Hide completed steps
          </label>
        </div>
      </aside>

      {/* Main Chapter Content */}
      <div className="min-w-0 space-y-5">
        {/* Chapter Telemetry Header */}
        <section
          ref={chapterHeaderRef}
          className="crystal-panel crystal-grid-bg scroll-mt-52 rounded-2xl p-5 sm:scroll-mt-40 lg:scroll-mt-32"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-cyan-400/50 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-cyan-900 dark:text-cyan-200">
                  Chapter {chapter.chapterNumber} of 13
                </span>
                <span
                  className={`rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold uppercase ${
                    chapter.revisitable === 'never'
                      ? 'border-rose-500/45 bg-rose-500/15 text-rose-800 dark:text-rose-200'
                      : chapter.revisitable === 'partial'
                        ? 'border-amber-500/45 bg-amber-500/15 text-amber-900 dark:text-amber-200'
                        : 'border-emerald-500/45 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                  }`}
                >
                  {chapter.revisitable === 'never'
                    ? 'One-Way Zone (No Revisit)'
                    : chapter.revisitable === 'partial'
                      ? 'Partial Revisit Only'
                      : 'Open / Revisitable via Portal'}
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-wide text-slate-950 dark:text-cyan-50">
                <SpoilerText
                  key={`title-${chapter.id}`}
                  safe={chapter.safeTitle}
                  real={chapter.realTitle}
                  isSpoiler={chapter.isTitleSpoiler}
                  spoilerSafe={spoilerSafe}
                />
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {redactSpoilers(chapter.overview, spoilerSafe)}
              </p>
              {chapter.spoilerContext && (
                <div className="pt-1">
                  <SpoilerText
                    key={`ctx-${chapter.id}`}
                    safe="Plot & Story Context"
                    real={chapter.spoilerContext}
                    spoilerSafe={spoilerSafe}
                    className="text-xs"
                  />
                </div>
              )}
            </div>

            <div className="crystal-cut flex shrink-0 flex-col items-end gap-1 border border-cyan-500/30 bg-white/75 px-4 py-2.5 dark:bg-slate-950/75">
              <span className="font-mono text-xs uppercase text-slate-600 dark:text-slate-400">
                Chapter Progress
              </span>
              <span className="font-mono text-2xl font-bold text-cyan-800 dark:text-cyan-300">
                {chapterPercent}%
              </span>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                {chapterCompleted}/{chapterTotal} steps
              </span>
            </div>
          </div>

          <div className="mt-4 grid gap-3 border-t border-cyan-500/20 pt-4 text-xs sm:grid-cols-3">
            <div className="rounded-xl border border-cyan-500/20 bg-white/60 p-3 dark:bg-slate-950/50">
              <span className="font-mono uppercase text-slate-600 dark:text-slate-400">
                Crystarium Cap
              </span>
              <p className="mt-1 font-semibold text-slate-900 dark:text-cyan-100">
                {chapter.crystariumCap}
              </p>
            </div>
            <div className="rounded-xl border border-cyan-500/20 bg-white/60 p-3 dark:bg-slate-950/50">
              <span className="font-mono uppercase text-slate-600 dark:text-slate-400">
                Active Party Structure
              </span>
              <p className="mt-1 font-semibold text-slate-900 dark:text-cyan-100">
                {chapter.leadPartyReal ? (
                  <SpoilerText
                    key={`party-${chapter.id}`}
                    safe={chapter.leadPartySafe}
                    real={chapter.leadPartyReal}
                    spoilerSafe={spoilerSafe}
                  />
                ) : (
                  chapter.leadPartySafe
                )}
              </p>
            </div>
            <div className="rounded-xl border border-cyan-500/20 bg-white/60 p-3 dark:bg-slate-950/50">
              <span className="font-mono uppercase text-slate-600 dark:text-slate-400">
                Revisitability Rule
              </span>
              <p className="mt-1 font-semibold text-slate-900 dark:text-cyan-100">
                {redactSpoilers(chapter.revisitNote, spoilerSafe)}
              </p>
            </div>
          </div>
        </section>

        {/* ALWAYS-VISIBLE Point-of-No-Return Banners */}
        {chapter.ponrBanners.map((banner) => {
          const isCritical = banner.severity === 'critical';
          const isWarn = banner.severity === 'warning';
          const Icon = isCritical ? AlertOctagon : isWarn ? AlertTriangle : Info;
          return (
            <section
              key={banner.id}
              aria-label={`Point of no return warning: ${banner.title}`}
              className={`rounded-2xl border p-4 ${
                isCritical
                  ? 'border-rose-500/60 bg-rose-500/12 text-rose-950 dark:text-rose-100'
                  : isWarn
                    ? 'border-amber-500/60 bg-amber-500/12 text-amber-950 dark:text-amber-100'
                    : 'border-cyan-500/45 bg-cyan-500/10 text-slate-900 dark:text-cyan-100'
              }`}
            >
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div className="space-y-1.5 text-sm">
                  <h3 className="font-display text-lg font-bold tracking-wide">
                    {redactSpoilers(banner.title, spoilerSafe)}
                  </h3>
                  <p>
                    <strong>Trigger:</strong> {redactSpoilers(banner.when, spoilerSafe)} —{' '}
                    {redactSpoilers(banner.consequence, spoilerSafe)}
                  </p>
                  <ul className="list-disc space-y-0.5 pl-5 text-xs">
                    {banner.checklistBeforeProceeding.map((line) => (
                      <li key={line}>{redactSpoilers(line, spoilerSafe)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}

        {/* Chronological Checkpoints */}
        <section className="crystal-panel rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold tracking-wide text-slate-900 dark:text-cyan-100">
              <Compass className="h-5 w-5 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
              Chronological Steps, Missable Spheres &amp; Enemy Intel
            </h3>
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
              Showing {visibleCheckpoints.length}/{chapterTotal}
            </span>
          </div>

          {visibleCheckpoints.length === 0 ? (
            <p className="rounded-xl border border-dashed border-cyan-500/30 p-5 text-center text-sm text-slate-600 dark:text-slate-400">
              No steps match your current filters (or all steps in this chapter are complete!).
            </p>
          ) : (
            <ul className="space-y-2.5">
              {visibleCheckpoints.map((cp) => {
                const done = isChecked(cp.id);
                const isMissable = cp.tags.includes('missable');
                return (
                  <li
                    key={cp.id}
                    id={cp.id}
                    className={`flex scroll-mt-52 items-start gap-2.5 rounded-xl border p-3 transition sm:scroll-mt-40 lg:scroll-mt-32 ${
                      done
                        ? 'border-emerald-500/30 bg-emerald-500/8 opacity-85'
                        : isMissable
                          ? 'border-rose-500/40 bg-rose-500/8'
                          : 'border-cyan-500/20 bg-white/50 dark:bg-slate-950/45'
                    }`}
                  >
                    <CrystalCheckbox
                      id={`chk-${cp.id}`}
                      checked={done}
                      onChange={() => toggleChecked(cp.id)}
                      ariaLabel={`Mark step complete: ${redactSpoilers(cp.label, spoilerSafe)}`}
                      accent={isMissable ? 'crimson' : 'cyan'}
                    />
                    <div className="min-w-0 flex-1 space-y-1 pt-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm font-semibold ${
                            done
                              ? 'line-through text-slate-500 dark:text-slate-400'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {redactSpoilers(cp.label, spoilerSafe)}
                        </span>
                        {cp.tags.map((t) => (
                          <ScopeBadge key={t} tag={t} />
                        ))}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {redactSpoilers(cp.detail, spoilerSafe)}
                      </p>
                      {cp.spoilerDetail && (
                        <div>
                          <SpoilerText
                            safe="Spoiler Boss / Lore Note"
                            real={cp.spoilerDetail}
                            spoilerSafe={spoilerSafe}
                            className="text-xs"
                          />
                        </div>
                      )}
                      {cp.cutoffWarning && (
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                          <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Cutoff: {redactSpoilers(cp.cutoffWarning, spoilerSafe)}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-3 pt-0.5">
                        {cp.linkedTreasureId && onJumpToTreasure && (
                          <button
                            type="button"
                            onClick={() => onJumpToTreasure(cp.linkedTreasureId!)}
                            className="text-xs font-semibold text-cyan-800 underline hover:text-cyan-950 dark:text-cyan-300 dark:hover:text-cyan-100"
                          >
                            Open Treasure Hunter Vault →
                          </button>
                        )}
                        {cp.linkedMissionNumber && onJumpToMission && (
                          <button
                            type="button"
                            onClick={() => onJumpToMission(cp.linkedMissionNumber!)}
                            className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-100"
                          >
                            View Mission {cp.linkedMissionNumber} →
                          </button>
                        )}
                        {cp.linkedAchievementId && onJumpToAchievement && (
                          <button
                            type="button"
                            onClick={() => onJumpToAchievement(cp.linkedAchievementId!)}
                            className="text-xs font-semibold text-amber-800 underline hover:text-amber-950 dark:text-amber-300 dark:hover:text-amber-100"
                          >
                            View Achievement →
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Per-Chapter Verified Treasure Spheres Checklist */}
        {chapterSphereIds.length > 0 && (
          <section className="crystal-panel rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold tracking-wide text-slate-900 dark:text-cyan-100">
                  <Package className="h-5 w-5 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                  Chapter {chapter.chapterNumber} Treasure Spheres ({chapterSpheresDone}/{chapterSphereIds.length})
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Physical field spheres reconciled across Gamer Corner CSV, GameFAQs #80345, and Jegged.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {spheresOpen && (
                  <button
                    type="button"
                    aria-pressed={spheresOnlyMissable}
                    onClick={() => setSpheresOnlyMissable((v) => !v)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                      spheresOnlyMissable
                        ? 'border-rose-500 bg-rose-500/20 text-rose-900 dark:text-rose-200'
                        : 'border-cyan-500/30 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Missable Only
                  </button>
                )}
                <button
                  type="button"
                  aria-expanded={spheresOpen}
                  aria-controls={`spheres-list-${chapter.id}`}
                  onClick={() => setSpheresOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/12 px-3 py-1.5 text-xs font-bold text-slate-900 transition hover:bg-cyan-500/20 dark:text-cyan-100"
                >
                  {spheresOpen ? (
                    <>
                      Hide Spheres
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Show All {chapterSphereIds.length} Spheres
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {spheresOpen && (
              <div id={`spheres-list-${chapter.id}`} className="mt-3">
                {!spheresByChapter ? (
                  <p className="rounded-xl border border-dashed border-cyan-500/30 p-4 text-center font-mono text-xs text-slate-600 dark:text-slate-400">
                    Loading Chapter {chapter.chapterNumber} sphere inventory…
                  </p>
                ) : visibleSpheres.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-cyan-500/30 p-4 text-center text-xs text-slate-600 dark:text-slate-400">
                    No Treasure Spheres match your current filters.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {visibleSpheres.map((sp) => {
                      const done = isChecked(sp.id);
                      return (
                        <li
                          key={sp.id}
                          id={sp.id}
                          className={`flex scroll-mt-52 items-start gap-2.5 rounded-xl border p-2.5 transition sm:scroll-mt-40 lg:scroll-mt-32 ${
                            done
                              ? 'border-emerald-500/30 bg-emerald-500/8 opacity-85'
                              : sp.missable
                                ? 'border-rose-500/35 bg-rose-500/6'
                                : 'border-cyan-500/20 bg-white/50 dark:bg-slate-950/45'
                          }`}
                        >
                          <CrystalCheckbox
                            id={`chk-${sp.id}`}
                            checked={done}
                            onChange={() => toggleChecked(sp.id)}
                            ariaLabel={`Mark Chapter ${sp.chapterNumber} sphere ${sp.item} collected`}
                            accent={sp.missable ? 'crimson' : 'cyan'}
                          />
                          <div className="min-w-0 flex-1 space-y-0.5 pt-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`text-xs font-bold sm:text-sm ${
                                  done
                                    ? 'line-through text-slate-500 dark:text-slate-400'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {sp.item}
                              </span>
                              <span className="rounded bg-cyan-500/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-900 dark:text-cyan-200">
                                {redactSpoilers(sp.map, spoilerSafe)}
                              </span>
                              {sp.missable && (
                                <span className="rounded border border-rose-500/45 bg-rose-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-800 dark:text-rose-200">
                                  Missable
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-700 dark:text-slate-300">
                              {redactSpoilers(sp.notes, spoilerSafe)}
                            </p>
                            <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                              Cutoff: {redactSpoilers(sp.cutoffTrigger, spoilerSafe)}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </section>
        )}

        {/* Bosses & Eidolon Encounters */}
        {chapter.bosses.length > 0 && (
          <section className="crystal-panel rounded-2xl p-5 space-y-3">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold tracking-wide text-slate-900 dark:text-cyan-100">
              <Swords className="h-5 w-5 text-amber-600 dark:text-amber-300" aria-hidden="true" />
              Boss &amp; Trial Tactics
            </h3>
            <div className="space-y-3">
              {chapter.bosses.map((boss) => {
                const open = expandedBossId === boss.id || chapter.bosses.length === 1;
                const panelId = `boss-tactics-${boss.id}`;
                return (
                  <div
                    key={boss.id}
                    id={boss.id}
                    className="scroll-mt-52 rounded-xl border border-amber-500/30 bg-white/60 p-4 dark:bg-slate-950/60 sm:scroll-mt-40 lg:scroll-mt-32"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-display text-lg font-bold text-slate-900 dark:text-amber-200">
                          <SpoilerText
                            safe={boss.name.safe}
                            real={boss.name.real}
                            isSpoiler={boss.name.isSpoiler}
                            spoilerSafe={spoilerSafe}
                          />
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {redactSpoilers(boss.location, spoilerSafe)} · Party:{' '}
                          {boss.recommendedParty}
                        </p>
                      </div>
                      {chapter.bosses.length > 1 && (
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={panelId}
                          onClick={() => setExpandedBossId(open ? null : boss.id)}
                          className="rounded-lg border border-amber-500/40 bg-amber-500/12 px-3 py-1.5 text-xs font-semibold text-amber-950 dark:text-amber-200"
                        >
                          {open ? 'Hide Tactics' : 'Show Tactics'}
                        </button>
                      )}
                    </div>

                    {open && (
                      <div
                        id={panelId}
                        className="mt-3 space-y-3 border-t border-amber-500/20 pt-3 text-xs"
                      >
                        <div className="grid gap-2 sm:grid-cols-2">
                          <p className="rounded-lg bg-cyan-500/10 p-2.5 text-slate-800 dark:text-slate-200">
                            <strong>Elemental / Status Profile:</strong>{' '}
                            {redactSpoilers(boss.weaknesses, spoilerSafe)}
                          </p>
                          <p className="rounded-lg bg-violet-500/10 p-2.5 text-slate-800 dark:text-slate-200">
                            <strong>Stagger / Gestalt Note:</strong>{' '}
                            {redactSpoilers(boss.staggerNotes, spoilerSafe)}
                          </p>
                        </div>

                        {boss.paradigms.length > 0 && (
                          <div>
                            <p className="mb-1.5 font-mono text-[11px] font-bold uppercase text-cyan-800 dark:text-cyan-300">
                              Recommended Paradigms
                            </p>
                            <div className="grid gap-2 sm:grid-cols-2">
                              {boss.paradigms.map((p) => (
                                <div
                                  key={`${boss.id}-${p.name}-${p.roles.join('-')}`}
                                  className="rounded-lg border border-cyan-500/25 bg-white/65 p-2 dark:bg-slate-900/75"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-semibold text-slate-900 dark:text-cyan-100">
                                      {p.name}
                                    </span>
                                    <span className="font-mono text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                                      {p.roles.join(' / ')}
                                    </span>
                                  </div>
                                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                                    {p.usage}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <ul className="list-disc space-y-1 pl-5 text-slate-800 dark:text-slate-200">
                          {boss.strategy.map((line) => (
                            <li key={line}>{redactSpoilers(line, spoilerSafe)}</li>
                          ))}
                        </ul>

                        {boss.dropsAndRewards && (
                          <p className="font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
                            Reward / Drop: {redactSpoilers(boss.dropsAndRewards, spoilerSafe)}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Per-chapter Scratchpad */}
        <ScratchpadBox
          noteKey={chapter.id}
          title={`Chapter ${chapter.chapterNumber} Personal Scratchpad`}
          value={state.notes[chapter.id] ?? ''}
          onChange={setNote}
        />

        {/* Prev / Next Chapter Nav */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={activeChapterIndex <= 0}
            onClick={() =>
              activeChapterIndex > 0 &&
              selectChapter(WALKTHROUGH_CHAPTERS[activeChapterIndex - 1]!.id, true)
            }
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-cyan-500/30 bg-white/70 px-4 text-sm font-semibold text-slate-800 transition hover:bg-cyan-500/15 disabled:opacity-40 dark:bg-slate-950/60 dark:text-cyan-100"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous Chapter
          </button>
          <button
            type="button"
            disabled={activeChapterIndex >= WALKTHROUGH_CHAPTERS.length - 1}
            onClick={() =>
              activeChapterIndex < WALKTHROUGH_CHAPTERS.length - 1 &&
              selectChapter(WALKTHROUGH_CHAPTERS[activeChapterIndex + 1]!.id, true)
            }
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-cyan-700 px-4 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:opacity-40"
          >
            Next Chapter
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
