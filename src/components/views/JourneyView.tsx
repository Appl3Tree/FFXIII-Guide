import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Compass,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  ALL_ACHIEVEMENT_IDS,
  getProgressSummary,
  SPHERE_IDS_BY_CHAPTER,
} from '../../data/progressIds';
import { WALKTHROUGH_CHAPTERS } from '../../data/walkthrough';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers } from '../../lib/spoiler';
import { bookmarkChapterId } from '../../lib/walkthroughRoute';
import type { ActiveView, GuidePlatform } from '../../types/guide';
import { ChapterSceneBanner } from '../svg/ChapterSceneBanner';
import {
  CrystariumChapterTrail,
  type CrystariumTrailNode,
} from '../svg/CrystariumChapterTrail';

interface JourneyViewProps {
  onOpenWalkthrough: (chapterId: string, sectionId?: string) => void;
  onNavigateView: (view: ActiveView) => void;
}

const PLATFORM_OPTIONS: {
  id: GuidePlatform;
  label: string;
  detail: string;
}[] = [
  { id: 'pc', label: 'PC (Steam)', detail: '35 Achievements · includes Easy Mode drop toggle' },
  { id: 'ps3', label: 'PlayStation 3', detail: '36 Trophies · includes Ultimate Hero Platinum' },
  { id: 'xbox', label: 'Xbox (360 / One / Series)', detail: '35 Achievements · 1,000 Gamerscore' },
];

export function JourneyView({ onOpenWalkthrough, onNavigateView }: JourneyViewProps) {
  const { state, isChecked, updatePreferences } = useGuideProgress();
  const { spoilerSafe, activeChapterId, bookmarkedSectionId, theme } = state.preferences;
  const platform: GuidePlatform = state.preferences.platform ?? 'pc';
  const reviewedSet = useMemo(
    () => new Set(state.preferences.reviewedCutoffs ?? []),
    [state.preferences.reviewedCutoffs],
  );

  const summary = useMemo(() => getProgressSummary(state.checked), [state.checked]);

  const achievementProgress = useMemo(() => {
    const applicable =
      platform === 'ps3'
        ? ALL_ACHIEVEMENT_IDS
        : ALL_ACHIEVEMENT_IDS.filter((id) => id !== 'ach-ultimate-hero');
    const done = applicable.filter((id) => isChecked(id)).length;
    return { done, total: applicable.length };
  }, [platform, isChecked]);

  // Build interactive Crystarium Chapter Trail nodes (Ch. 01 -> 13 -> Postgame) from lightweight chapter IDs
  const trailNodes = useMemo<CrystariumTrailNode[]>(() => {
    const chapterNodes: CrystariumTrailNode[] = WALKTHROUGH_CHAPTERS.map((ch) => {
      const sphereIds = SPHERE_IDS_BY_CHAPTER[ch.id] ?? [];
      const checkpointIds = ch.checkpoints.map((cp) => cp.id);
      const ids = [...sphereIds, ...checkpointIds];
      const done = ids.filter((id) => isChecked(id)).length;
      const total = ids.length;
      const title =
        spoilerSafe && ch.isTitleSpoiler ? ch.safeTitle : ch.realTitle;
      return {
        id: ch.id,
        shortLabel: String(ch.chapterNumber).padStart(2, '0'),
        title: `Ch. ${ch.chapterNumber}: ${title}`,
        done,
        total,
        percent: total > 0 ? Math.round((done / total) * 100) : 0,
      };
    });

    const postDone = summary.missionsDone;
    const postTotal = summary.missionsTotal;
    chapterNodes.push({
      id: 'postgame',
      shortLabel: '★',
      title: 'Postgame & 64 Hunts',
      done: postDone,
      total: postTotal,
      percent: postTotal > 0 ? Math.round((postDone / postTotal) * 100) : 0,
    });

    return chapterNodes;
  }, [isChecked, spoilerSafe, summary.missionsDone, summary.missionsTotal]);

  // Active chapter details
  const normalizedChapterId =
    activeChapterId === 'start-here' ? 'ch-01' : activeChapterId;
  const activeChapter = WALKTHROUGH_CHAPTERS.find((c) => c.id === normalizedChapterId);
  const bookmarkChapter = bookmarkedSectionId
    ? bookmarkChapterId(bookmarkedSectionId)
    : undefined;
  const activeBookmarkId =
    bookmarkChapter === normalizedChapterId ? bookmarkedSectionId : undefined;
  const bookmarkChapterLabel =
    bookmarkChapter === 'postgame'
      ? 'Postgame'
      : bookmarkChapter
        ? `Ch. ${Number(bookmarkChapter.slice(3))}`
        : undefined;
  const activeTitle =
    normalizedChapterId === 'postgame'
      ? 'Postgame — Stage 10, Hunts & Treasure Hunter'
      : activeChapter
        ? spoilerSafe && activeChapter.isTitleSpoiler
          ? activeChapter.safeTitle
          : activeChapter.realTitle
        : 'The Hanging Edge';
  const activeEyebrow =
    normalizedChapterId === 'postgame'
      ? 'POSTGAME'
      : activeChapter
        ? `CHAPTER ${String(activeChapter.chapterNumber).padStart(2, '0')}`
        : 'CHAPTER 01';

  // Next unreviewed cutoff warning at or ahead of the player's current chapter
  const allCutoffs = useMemo(() => {
    const items: {
      id: string;
      chapterId: string;
      chapterNumber: number;
      title: string;
      when: string;
      consequence: string;
      firstAction: string;
    }[] = [];
    for (const ch of WALKTHROUGH_CHAPTERS) {
      for (const banner of ch.ponrBanners) {
        items.push({
          id: banner.id,
          chapterId: ch.id,
          chapterNumber: ch.chapterNumber,
          title: redactSpoilers(banner.title, spoilerSafe),
          when: redactSpoilers(banner.when, spoilerSafe),
          consequence: redactSpoilers(banner.consequence, spoilerSafe),
          firstAction: redactSpoilers(banner.checklistBeforeProceeding[0] ?? '', spoilerSafe),
        });
      }
    }
    return items;
  }, [spoilerSafe]);

  const currentChapterNum = activeChapter?.chapterNumber ?? (normalizedChapterId === 'postgame' ? 14 : 1);
  const unreviewedCutoffs = allCutoffs.filter((c) => !reviewedSet.has(c.id));
  const nextCutoff =
    unreviewedCutoffs.find((c) => c.chapterNumber >= currentChapterNum) ??
    unreviewedCutoffs[0] ??
    allCutoffs[0];

  function toggleReviewed(cutoffId: string) {
    const next = new Set(state.preferences.reviewedCutoffs ?? []);
    if (next.has(cutoffId)) next.delete(cutoffId);
    else next.add(cutoffId);
    updatePreferences({ reviewedCutoffs: Array.from(next) });
  }

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="ff13-eyebrow">Active Playthrough</span>
          <h1 className="font-display text-3xl font-semibold tracking-wide text-slate-900 dark:text-slate-50 sm:text-4xl">
            Your Journey
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Pick up right where you left off, keep an eye on your next one-way cutoff, and follow
            Cocoon through Gran Pulse without missing a single treasure, enemy scan, or hunt.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:border-sky-300/20 dark:bg-[#0e1526] dark:text-slate-200">
          <Sparkles className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          <span className="tabular-nums">{Math.floor(summary.overallPercent)}% overall complete</span>
        </div>
      </header>

      {/* Interactive Crystarium Chapter Node Trail */}
      <CrystariumChapterTrail
        nodes={trailNodes}
        activeId={normalizedChapterId}
        onSelect={(chapterId) => onOpenWalkthrough(chapterId)}
      />

      {/* Active Chapter Card + Next Cutoff Ahead */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Active Journey Hero */}
        <section className="crystal-panel flex flex-col justify-between gap-5 rounded-2xl p-5 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Current Chapter
                </span>
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50 sm:text-2xl">
                  {activeTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenWalkthrough('start-here')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Before you start
              </button>
            </div>

            <ChapterSceneBanner
              chapterId={normalizedChapterId}
              eyebrow={activeEyebrow}
              caption={activeTitle}
            />

            {/* Progress metrics */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <button
                type="button"
                onClick={() => onOpenWalkthrough(normalizedChapterId)}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-left hover:border-sky-400/60 dark:border-slate-700/60 dark:bg-[#0a1020] dark:hover:border-sky-400/50"
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Treasure Spheres
                </div>
                <div className="mt-1 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {summary.spheresDone}/{summary.spheresTotal}
                </div>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('treasure-hunter')}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-left hover:border-sky-400/60 dark:border-slate-700/60 dark:bg-[#0a1020] dark:hover:border-sky-400/50"
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Treasure Hunter
                </div>
                <div className="mt-1 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {summary.treasureDone}/{summary.treasureTotal}
                </div>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('missions')}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-left hover:border-sky-400/60 dark:border-slate-700/60 dark:bg-[#0a1020] dark:hover:border-sky-400/50"
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Hunts (5★)
                </div>
                <div className="mt-1 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {summary.missionsDone}/{summary.missionsTotal}
                </div>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('achievements')}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-left hover:border-sky-400/60 dark:border-slate-700/60 dark:bg-[#0a1020] dark:hover:border-sky-400/50"
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {platform === 'ps3' ? 'Trophies' : 'Achievements'}
                </div>
                <div className="mt-1 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {achievementProgress.done}/{achievementProgress.total}
                </div>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenWalkthrough(normalizedChapterId, activeBookmarkId)}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-sky-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                {activeBookmarkId
                  ? `Resume Walkthrough: ${activeEyebrow === 'POSTGAME' ? 'Postgame' : `Ch. ${activeChapter?.chapterNumber ?? 1}`}`
                  : `Continue Walkthrough: ${activeEyebrow === 'POSTGAME' ? 'Postgame' : `Ch. ${activeChapter?.chapterNumber ?? 1}`}`}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {bookmarkChapter && bookmarkChapter !== normalizedChapterId && (
                <button
                  type="button"
                  onClick={() => onOpenWalkthrough(bookmarkChapter, bookmarkedSectionId)}
                  className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Bookmark className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  Resume bookmark ({bookmarkChapterLabel})
                </button>
              )}
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>Jump chapter</span>
              <select
                aria-label="Choose active chapter"
                value={normalizedChapterId}
                onChange={(e) => updatePreferences({ activeChapterId: e.target.value })}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {WALKTHROUGH_CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                    Ch. {ch.chapterNumber} — {spoilerSafe && ch.isTitleSpoiler ? ch.safeTitle : ch.realTitle}
                  </option>
                ))}
                <option value="postgame" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                  Postgame — Hunts &amp; Stage 10
                </option>
              </select>
            </label>
          </div>
        </section>

        {/* Next Cutoff Ahead Spotlight */}
        <aside className="crystal-panel flex flex-col justify-between gap-4 rounded-2xl p-5 lg:col-span-5">
          {nextCutoff ? (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    Next Cutoff Ahead · Ch. {nextCutoff.chapterNumber}
                  </span>
                  {reviewedSet.has(nextCutoff.id) && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Reviewed
                    </span>
                  )}
                </div>

                <h2 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50">
                  {nextCutoff.title}
                </h2>

                <div className="space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <p>
                    <strong className="text-slate-800 dark:text-slate-100">When it closes:</strong>{' '}
                    {nextCutoff.when}
                  </p>
                  <p>{nextCutoff.consequence}</p>
                  {nextCutoff.firstAction && (
                    <p className="callout-warn text-xs text-slate-700 dark:text-slate-200">
                      {nextCutoff.firstAction}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleReviewed(nextCutoff.id)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium ${
                      reviewedSet.has(nextCutoff.id)
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                        : 'border-amber-500/40 bg-amber-500/10 text-amber-900 hover:bg-amber-500/20 dark:text-amber-200'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {reviewedSet.has(nextCutoff.id) ? 'Reviewed' : 'Mark warning reviewed'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenWalkthrough(nextCutoff.chapterId)}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Open Ch. {nextCutoff.chapterNumber}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateView('missables')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200"
                >
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  Review all {unreviewedCutoffs.length} unreviewed cutoff warnings ({summary.missableSpheresRemaining} missable spheres left) →
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              All chapter cutoff warnings have been reviewed.
            </p>
          )}
        </aside>
      </div>

      {/* Playthrough Edition & Display Settings */}
      <section className="crystal-panel rounded-2xl p-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="space-y-1 md:col-span-5">
            <span className="ff13-eyebrow">Your Version</span>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
              Playthrough Settings
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Tailor Trophy/Achievement totals, Easy Mode drop notes, spoiler protection, and
              theme to the version you are playing.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:col-span-7">
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-400">Game version</span>
              <select
                aria-label="Select game version"
                value={platform}
                onChange={(e) =>
                  updatePreferences({ platform: e.target.value as GuidePlatform })
                }
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {PLATFORM_OPTIONS.map((opt) => (
                  <option
                    key={opt.id}
                    value={opt.id}
                    className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                {PLATFORM_OPTIONS.find((o) => o.id === platform)?.detail}
              </span>
            </label>

            <div className="space-y-1 text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-400">Story spoilers</span>
              <button
                type="button"
                onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
                className="flex h-10 w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <span>{spoilerSafe ? 'Hidden (blind-safe)' : 'Shown (full names)'}</span>
                <span className="text-sky-600 dark:text-sky-400">Switch</span>
              </button>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                Missable warnings always stay visible.
              </span>
            </div>

            <div className="space-y-1 text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-400">Atmosphere</span>
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' })
                }
                className="flex h-10 w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <span>{theme === 'dark' ? 'Crystarium Dark' : 'Cocoon Porcelain'}</span>
                <span className="text-sky-600 dark:text-sky-400">Switch</span>
              </button>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                Starfield indigo or bright Cocoon menu style.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
