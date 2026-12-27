import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowDownRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Info,
  ListTree,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { SPHERE_IDS_BY_CHAPTER } from '../../data/progressIds';
import { WALKTHROUGH_CHAPTERS } from '../../data/walkthrough';
import { loadChapterSections } from '../../data/walkthroughSections/loader';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type {
  BossEncounter,
  EnemyIntelEntry,
  TreasureSphereEntry,
  WalkthroughAreaSection,
  WalkthroughChapter,
  WalkthroughCheckpoint,
} from '../../types/guide';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import { WalkthroughSectionCard } from '../ui/WalkthroughSectionCard';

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

const POSTGAME_CHAPTER_META = {
  id: 'postgame',
  chapterNumber: 14,
  safeTitle: 'The New Dawn — Postgame 100% Roadmap',
  realTitle: 'The New Dawn — Clear Save 100% Roadmap',
  crystariumCap: 'Stage 10 unlocked immediately upon loading your Clear Game save!',
  leadPartySafe: 'Full 6-character roster (all 6 roles maxed to Lv. 5)',
  revisitNote:
    'Gran Pulse (Vallis Media) & Eden (backtracks at least to Leviathan Plaza) remain accessible via Narthex portals.',
  overview:
    'Chronological Clear Save route for 100% completion without wasted grinding: unlock Stage 10, secure the 2× CP Growth Egg via Mission 55, complete 20 Chocobo Digs for a guaranteed Ribbon, clear Titan’s Trials (M35–51) and Gilgamesh, Inc. (M46), finish pre-evolution farming before Stone Circle (M56–62), clear Mission 64 at any star rank for Gold Watch (then 5★ all 64 missions for L’Cie Paragon), complete all 221 Treasure Hunter items for Bhakti, and 5★ the final form for Superstar.',
};

const NAV_CHAPTER_IDS = [...WALKTHROUGH_CHAPTERS.map((c) => c.id), 'postgame'];

export function WalkthroughView({
  jumpRequest,
  onJumpHandled,
  onJumpToMission,
  onJumpToTreasure,
  onJumpToAchievement,
}: WalkthroughViewProps) {
  const { state, isChecked, toggleChecked, setNote, updatePreferences } =
    useGuideProgress();
  const [loadedSlice, setLoadedSlice] = useState<{
    chapterId: string;
    items: WalkthroughAreaSection[];
  } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [missablesOnly, setMissablesOnly] = useState(false);
  const [spheresById, setSpheresById] = useState<Map<string, TreasureSphereEntry>>(
    () => new Map(),
  );
  const [intelById, setIntelById] = useState<Map<string, EnemyIntelEntry>>(
    () => new Map(),
  );
  const chapterHeaderRef = useRef<HTMLElement>(null);

  const spoilerSafe = state.preferences.spoilerSafe;
  const activeChapterId = state.preferences.activeChapterId;
  const hideCompleted = state.preferences.hideCompleted;

  const isPostgame = activeChapterId === 'postgame';
  const activeNavIndex = Math.max(0, NAV_CHAPTER_IDS.indexOf(activeChapterId));
  const chapter: WalkthroughChapter | null = isPostgame
    ? null
    : WALKTHROUGH_CHAPTERS.find((c) => c.id === activeChapterId) ??
      WALKTHROUGH_CHAPTERS[0]!;

  // Only expose sections matching activeChapterId (prevents stale chapter/spoiler flash on switch)
  const sections =
    loadedSlice && loadedSlice.chapterId === activeChapterId
      ? loadedSlice.items
      : null;

  useEffect(() => {
    let active = true;
    setLoadError(null);
    void Promise.all([
      loadChapterSections(activeChapterId),
      spheresById.size > 0
        ? Promise.resolve(null)
        : import('../../data/treasureSpheres'),
      intelById.size > 0 ? Promise.resolve(null) : import('../../data/datalog'),
    ])
      .then(([loadedSections, sphereMod, datalogMod]) => {
        if (!active) return;
        if (sphereMod) {
          setSpheresById(new Map(sphereMod.TREASURE_SPHERES.map((s) => [s.id, s])));
        }
        if (datalogMod) {
          setIntelById(new Map(datalogMod.ENEMY_INTEL.map((e) => [e.id, e])));
        }
        setLoadedSlice({ chapterId: activeChapterId, items: loadedSections });
      })
      .catch(() => {
        if (!active) return;
        setLoadError('Could not load this chapter’s walkthrough module. Check your connection and retry.');
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChapterId, reloadNonce]);

  useEffect(() => {
    if (!jumpRequest) return;
    if (jumpRequest.chapterId && jumpRequest.chapterId !== activeChapterId) {
      updatePreferences({ activeChapterId: jumpRequest.chapterId });
      return;
    }
    if (jumpRequest.anchorId && hideCompleted) {
      updatePreferences({ hideCompleted: false });
    }
    if (jumpRequest.anchorId && missablesOnly) {
      setMissablesOnly(false);
    }
    if (!sections) return;

    const { anchorId, nonce } = jumpRequest;
    const timer = window.setTimeout(() => {
      if (anchorId) {
        scrollElementIntoView(document.getElementById(anchorId));
      } else {
        scrollElementIntoView(chapterHeaderRef.current);
      }
      onJumpHandled?.(nonce);
    }, 70);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jumpRequest, activeChapterId, sections]);

  const checkpointsById = useMemo(() => {
    const map = new Map<string, WalkthroughCheckpoint>();
    if (chapter) {
      for (const cp of chapter.checkpoints) map.set(cp.id, cp);
    }
    return map;
  }, [chapter]);

  const bossesById = useMemo(() => {
    const map = new Map<string, BossEncounter>();
    if (chapter) {
      for (const b of chapter.bosses) map.set(b.id, b);
    }
    return map;
  }, [chapter]);

  const chapterSphereIds = useMemo(
    () => (chapter ? SPHERE_IDS_BY_CHAPTER[chapter.id] ?? [] : []),
    [chapter],
  );
  const chapterSpheresDone = useMemo(
    () =>
      chapterSphereIds.reduce(
        (n, id) => n + (Object.prototype.hasOwnProperty.call(state.checked, id) ? 1 : 0),
        0,
      ),
    [chapterSphereIds, state.checked],
  );

  const chapterCheckpointsDone = chapter
    ? chapter.checkpoints.filter((cp) => isChecked(cp.id)).length
    : 0;
  const chapterCheckpointsTotal = chapter ? chapter.checkpoints.length : 0;
  const combinedDone = chapterCheckpointsDone + chapterSpheresDone;
  const combinedTotal = chapterCheckpointsTotal + chapterSphereIds.length;
  const chapterPercent =
    combinedTotal > 0
      ? combinedDone === combinedTotal
        ? 100
        : Math.floor((combinedDone / combinedTotal) * 100)
      : 0;

  // Quick resume target: first area section in this chapter with an unfinished sphere, milestone, or missable Intel
  const nextResumeSection = useMemo(() => {
    if (!sections || sections.length === 0) return null;
    return (
      sections.find(
        (sec) =>
          sec.sphereIds.some((id) => !isChecked(id)) ||
          (sec.checkpointIds ?? []).some((id) => !isChecked(id)) ||
          sec.intelIds.some((id) => {
            const entry = intelById.get(id);
            return Boolean(entry?.missable && !isChecked(id));
          }),
      ) ?? null
    );
  }, [sections, isChecked, intelById]);

  const selectChapter = (id: string, shouldScroll = false) => {
    updatePreferences({ activeChapterId: id });
    setMobileNavOpen(false);
    if (shouldScroll) {
      window.setTimeout(() => scrollElementIntoView(chapterHeaderRef.current), 40);
    }
  };

  const currentChapterShortLabel = isPostgame
    ? 'Postgame · The New Dawn'
    : chapter
      ? `Ch. ${String(chapter.chapterNumber).padStart(2, '0')} · ${
          spoilerSafe && chapter.isTitleSpoiler ? chapter.safeTitle : chapter.realTitle
        }`
      : 'Chapter 01';

  return (
    <div className="grid gap-6 lg:grid-cols-[264px_minmax(0,1fr)]">
      {/* Mobile Compact Chapter/Area Drawer Toggle — keeps Chapter 1 prose immediately above the fold on 390px! */}
      <div className="lg:hidden">
        <div className="crystal-panel rounded-2xl p-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-walkthrough-nav"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-xl border border-cyan-500/30 bg-white/70 px-3 py-2 text-left text-xs font-bold text-slate-900 dark:bg-slate-950/60 dark:text-cyan-100"
            >
              <span className="truncate">{currentChapterShortLabel}</span>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-cyan-800 dark:text-cyan-300">
                Chapters &amp; Areas
                {mobileNavOpen ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>
          </div>

          {mobileNavOpen && (
            <div id="mobile-walkthrough-nav" className="mt-3 space-y-3 border-t border-cyan-500/20 pt-3">
              <nav aria-label="Chapters mobile list" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {WALKTHROUGH_CHAPTERS.map((ch) => {
                  const isActive = ch.id === activeChapterId;
                  const titleText =
                    spoilerSafe && ch.isTitleSpoiler ? ch.safeTitle : ch.realTitle;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => selectChapter(ch.id, true)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`truncate rounded-lg border px-2.5 py-2 text-left text-xs font-semibold ${
                        isActive
                          ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-50'
                          : 'border-cyan-500/15 bg-white/50 text-slate-800 dark:bg-slate-950/40 dark:text-slate-200'
                      }`}
                    >
                      <span className="mr-1 font-mono text-[11px] text-cyan-800 dark:text-cyan-300">
                        {String(ch.chapterNumber).padStart(2, '0')}
                      </span>
                      {titleText}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => selectChapter('postgame', true)}
                  aria-current={isPostgame ? 'step' : undefined}
                  className={`col-span-2 rounded-lg border px-2.5 py-2 text-left text-xs font-bold sm:col-span-3 ${
                    isPostgame
                      ? 'border-emerald-400 bg-emerald-500/20 text-slate-950 dark:text-emerald-50'
                      : 'border-emerald-500/25 bg-emerald-500/8 text-slate-800 dark:text-emerald-100'
                  }`}
                >
                  Postgame: The New Dawn (100% Roadmap)
                </button>
              </nav>

              {sections && sections.length > 0 && (
                <div className="border-t border-cyan-500/15 pt-2.5">
                  <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Jump to Area in This Chapter
                  </p>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {sections.map((sec) => {
                      const label =
                        spoilerSafe && sec.safeTitle
                          ? sec.safeTitle
                          : redactSpoilers(sec.title, spoilerSafe);
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => {
                            setMobileNavOpen(false);
                            window.setTimeout(
                              () => scrollElementIntoView(document.getElementById(sec.id)),
                              40,
                            );
                          }}
                          className="truncate rounded-lg px-2 py-1.5 text-left text-xs text-slate-800 hover:bg-cyan-500/15 dark:text-slate-200"
                        >
                          <span className="mr-1.5 font-mono text-[10px] text-cyan-800 dark:text-cyan-400">
                            {String(sec.order).padStart(2, '0')}
                          </span>
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Desktop Sticky Editorial Rail: Chapters 1–13 + Postgame + Active Area TOC */}
      <aside
        aria-label="Walkthrough chapters and area navigation"
        className="hidden space-y-3 lg:sticky lg:top-36 lg:block lg:max-h-[calc(100vh-10rem)] lg:self-start lg:overflow-y-auto lg:pr-1"
      >
        <div className="crystal-panel rounded-2xl p-3">
          <div className="mb-2 flex items-center justify-between px-1">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-cyan-200">
              Chapters &amp; Postgame
            </h2>
          </div>
          <nav className="space-y-1">
            {WALKTHROUGH_CHAPTERS.map((ch) => {
              const cpDone = ch.checkpoints.filter((c) => isChecked(c.id)).length;
              const sIds = SPHERE_IDS_BY_CHAPTER[ch.id] ?? [];
              const sDone = sIds.filter((id) => isChecked(id)).length;
              const done = cpDone + sDone;
              const total = ch.checkpoints.length + sIds.length;
              const isActive = ch.id === activeChapterId;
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
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-left transition ${
                    isActive
                      ? 'border-cyan-400 bg-cyan-500/18 text-slate-950 dark:text-cyan-50'
                      : 'border-transparent text-slate-800 hover:border-cyan-500/20 hover:bg-cyan-500/10 dark:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                        {String(ch.chapterNumber).padStart(2, '0')}
                      </span>
                      <span className="truncate text-xs font-semibold">{titleText}</span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                    {hasMissableRemaining && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-rose-500"
                        title="Missables remaining"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {done}/{total}
                    </span>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => selectChapter('postgame', true)}
              aria-current={isPostgame ? 'step' : undefined}
              className={`mt-1.5 flex w-full items-center gap-1.5 rounded-xl border px-2.5 py-2 text-left transition ${
                isPostgame
                  ? 'border-emerald-400 bg-emerald-500/18 text-slate-950 dark:text-emerald-50'
                  : 'border-emerald-500/25 bg-emerald-500/6 text-slate-800 hover:bg-emerald-500/12 dark:text-emerald-100'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span className="truncate text-xs font-bold">Postgame: The New Dawn</span>
            </button>
          </nav>
        </div>

        {/* Active Chapter Area Table of Contents */}
        {sections && sections.length > 0 && (
          <div className="crystal-panel rounded-2xl p-3">
            <h3 className="mb-2 flex items-center gap-1.5 px-1 font-display text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-cyan-200">
              <ListTree className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
              Area Index ({sections.length})
            </h3>
            <ol className="space-y-0.5">
              {sections.map((sec) => {
                const label =
                  spoilerSafe && sec.safeTitle
                    ? sec.safeTitle
                    : redactSpoilers(sec.title, spoilerSafe);
                const sDone = sec.sphereIds.filter((id) => isChecked(id)).length;
                return (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => scrollElementIntoView(document.getElementById(sec.id))}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-slate-700 transition hover:bg-cyan-500/12 hover:text-slate-950 dark:text-slate-300 dark:hover:text-cyan-100"
                    >
                      <span className="truncate">
                        <span className="mr-1.5 font-mono text-[10px] font-bold text-cyan-800 dark:text-cyan-400">
                          {String(sec.order).padStart(2, '0')}
                        </span>
                        {label}
                      </span>
                      {sec.sphereIds.length > 0 && (
                        <span className="shrink-0 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          {sDone}/{sec.sphereIds.length}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Compact Reading Controls */}
        <div className="crystal-panel rounded-2xl p-3 space-y-2 text-xs">
          <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={hideCompleted}
              onChange={(e) => updatePreferences({ hideCompleted: e.target.checked })}
              className="h-4 w-4 rounded border-cyan-500/50 accent-cyan-600"
            />
            Hide completed items
          </label>
          <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={missablesOnly}
              onChange={(e) => setMissablesOnly(e.target.checked)}
              className="h-4 w-4 rounded border-rose-500/50 accent-rose-600"
            />
            Missable spheres/Intel only
          </label>
        </div>
      </aside>

      {/* Main Playable Walkthrough Stream */}
      <div className="min-w-0 space-y-5">
        {/* Chapter / Postgame Briefing Header */}
        <section
          ref={chapterHeaderRef}
          className="crystal-panel scroll-mt-52 rounded-2xl p-5 sm:scroll-mt-40 sm:p-6 lg:scroll-mt-32"
        >
          {isPostgame ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-emerald-900 dark:text-emerald-200">
                  Postgame · Clear Save
                </span>
                <span className="rounded-md border border-cyan-400/45 bg-cyan-500/12 px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-cyan-900 dark:text-cyan-200">
                  Stage 10 Crystarium
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-wide text-slate-950 dark:text-cyan-50">
                {POSTGAME_CHAPTER_META.safeTitle}
              </h2>
              <p className="max-w-[74ch] text-sm leading-7 text-slate-700 dark:text-slate-300">
                {redactSpoilers(POSTGAME_CHAPTER_META.overview, spoilerSafe)}
              </p>
              <div className="grid gap-3 border-t border-cyan-500/20 pt-4 text-xs sm:grid-cols-3">
                <div>
                  <span className="font-mono uppercase text-slate-500 dark:text-slate-400">
                    Crystarium Cap
                  </span>
                  <p className="mt-0.5 font-semibold text-slate-900 dark:text-cyan-100">
                    {POSTGAME_CHAPTER_META.crystariumCap}
                  </p>
                </div>
                <div>
                  <span className="font-mono uppercase text-slate-500 dark:text-slate-400">
                    Active Roster
                  </span>
                  <p className="mt-0.5 font-semibold text-slate-900 dark:text-cyan-100">
                    {POSTGAME_CHAPTER_META.leadPartySafe}
                  </p>
                </div>
                <div>
                  <span className="font-mono uppercase text-slate-500 dark:text-slate-400">
                    Portal Access
                  </span>
                  <p className="mt-0.5 font-semibold text-slate-900 dark:text-cyan-100">
                    {redactSpoilers(POSTGAME_CHAPTER_META.revisitNote, spoilerSafe)}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            chapter && (
              <>
                <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-start">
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
                          ? 'One-Way Zone'
                          : chapter.revisitable === 'partial'
                            ? 'Partial Revisit'
                            : 'Open / Revisitable'}
                      </span>
                      {nextResumeSection && (
                        <button
                          type="button"
                          onClick={() =>
                            scrollElementIntoView(document.getElementById(nextResumeSection.id))
                          }
                          className="inline-flex items-center gap-1 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyan-900 transition hover:bg-cyan-500/20 dark:text-cyan-200"
                        >
                          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                          Resume Sec. {String(nextResumeSection.order).padStart(2, '0')}
                        </button>
                      )}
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
                    <p className="max-w-[74ch] text-sm leading-7 text-slate-700 dark:text-slate-300">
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

                  <div className="flex shrink-0 flex-row items-center justify-between gap-2 rounded-xl border border-cyan-500/25 bg-white/70 px-4 py-2.5 sm:flex-col sm:items-end sm:gap-0.5 dark:bg-slate-950/65">
                    <span className="font-mono text-[10px] uppercase text-slate-600 dark:text-slate-400">
                      Chapter Progress
                    </span>
                    <span className="font-mono text-2xl font-bold text-cyan-800 dark:text-cyan-300">
                      {chapterPercent}%
                    </span>
                    <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                      {chapterSpheresDone}/{chapterSphereIds.length} spheres ·{' '}
                      {chapterCheckpointsDone}/{chapterCheckpointsTotal} milestones
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 border-t border-cyan-500/20 pt-4 text-xs sm:grid-cols-3">
                  <div>
                    <span className="font-mono uppercase text-slate-500 dark:text-slate-400">
                      Crystarium Cap
                    </span>
                    <p className="mt-0.5 font-semibold text-slate-900 dark:text-cyan-100">
                      {chapter.crystariumCap}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono uppercase text-slate-500 dark:text-slate-400">
                      Party Structure
                    </span>
                    <p className="mt-0.5 font-semibold text-slate-900 dark:text-cyan-100">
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
                  <div>
                    <span className="font-mono uppercase text-slate-500 dark:text-slate-400">
                      Revisitability
                    </span>
                    <p className="mt-0.5 font-semibold text-slate-900 dark:text-cyan-100">
                      {redactSpoilers(chapter.revisitNote, spoilerSafe)}
                    </p>
                  </div>
                </div>
              </>
            )
          )}

          {/* Mobile quick filter bar */}
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-cyan-500/15 pt-3 text-xs lg:hidden">
            <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={hideCompleted}
                onChange={(e) => updatePreferences({ hideCompleted: e.target.checked })}
                className="h-4 w-4 rounded border-cyan-500/50 accent-cyan-600"
              />
              Hide completed
            </label>
            <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={missablesOnly}
                onChange={(e) => setMissablesOnly(e.target.checked)}
                className="h-4 w-4 rounded border-rose-500/50 accent-rose-600"
              />
              Missables only
            </label>
          </div>
        </section>

        {/* ALWAYS-VISIBLE Point-of-No-Return Banners */}
        {chapter?.ponrBanners.map((banner) => {
          const isCritical = banner.severity === 'critical';
          const isWarn = banner.severity === 'warning';
          const Icon = isCritical ? AlertOctagon : isWarn ? AlertTriangle : Info;
          return (
            <section
              key={banner.id}
              aria-label={`Point of no return warning: ${banner.title}`}
              className={`rounded-2xl border border-l-4 p-4 ${
                isCritical
                  ? 'border-rose-500/50 border-l-rose-500 bg-rose-500/10 text-rose-950 dark:text-rose-100'
                  : isWarn
                    ? 'border-amber-500/50 border-l-amber-500 bg-amber-500/10 text-amber-950 dark:text-amber-100'
                    : 'border-cyan-500/40 border-l-cyan-500 bg-cyan-500/10 text-slate-900 dark:text-cyan-100'
              }`}
            >
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div className="max-w-[74ch] space-y-1.5 text-sm">
                  <h3 className="font-display text-lg font-bold tracking-wide">
                    {redactSpoilers(banner.title, spoilerSafe)}
                  </h3>
                  <p className="text-xs leading-relaxed">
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

        {/* Area-by-Area Chronological Walkthrough Sections */}
        {loadError ? (
          <div
            role="alert"
            className="crystal-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl border-rose-500/40 p-6 text-sm text-rose-900 dark:text-rose-200"
          >
            <span>{loadError}</span>
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-cyan-800"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry Load
            </button>
          </div>
        ) : !sections ? (
          <div className="crystal-panel flex items-center justify-center gap-2 rounded-2xl p-10 font-mono text-sm text-slate-600 dark:text-cyan-200">
            <Compass className="h-4 w-4 animate-spin" aria-hidden="true" />
            Loading full area-by-area walkthrough…
          </div>
        ) : (
          <div className="space-y-5">
            {sections.map((sec) => (
              <WalkthroughSectionCard
                key={sec.id}
                section={sec}
                spoilerSafe={spoilerSafe}
                hideCompleted={hideCompleted}
                missablesOnly={missablesOnly}
                spheresById={spheresById}
                intelById={intelById}
                checkpointsById={checkpointsById}
                bossesById={bossesById}
                isChecked={isChecked}
                toggleChecked={toggleChecked}
                onJumpToMission={onJumpToMission}
                onJumpToTreasure={onJumpToTreasure}
                onJumpToAchievement={onJumpToAchievement}
              />
            ))}
          </div>
        )}

        {/* Per-chapter Scratchpad */}
        <ScratchpadBox
          noteKey={activeChapterId}
          title={
            isPostgame
              ? 'Postgame Personal Scratchpad'
              : `Chapter ${chapter?.chapterNumber ?? 1} Personal Scratchpad`
          }
          value={state.notes[activeChapterId] ?? ''}
          onChange={setNote}
        />

        {/* Prev / Next Chapter Nav (including Ch. 13 <-> Postgame) */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={activeNavIndex <= 0}
            onClick={() =>
              activeNavIndex > 0 &&
              selectChapter(NAV_CHAPTER_IDS[activeNavIndex - 1]!, true)
            }
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-cyan-500/30 bg-white/70 px-4 text-sm font-semibold text-slate-800 transition hover:bg-cyan-500/15 disabled:opacity-40 dark:bg-slate-950/60 dark:text-cyan-100"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous Chapter
          </button>
          <button
            type="button"
            disabled={activeNavIndex >= NAV_CHAPTER_IDS.length - 1}
            onClick={() =>
              activeNavIndex < NAV_CHAPTER_IDS.length - 1 &&
              selectChapter(NAV_CHAPTER_IDS[activeNavIndex + 1]!, true)
            }
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-cyan-700 px-4 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:opacity-40"
          >
            {activeNavIndex === NAV_CHAPTER_IDS.length - 2
              ? 'Postgame Roadmap'
              : 'Next Chapter'}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
