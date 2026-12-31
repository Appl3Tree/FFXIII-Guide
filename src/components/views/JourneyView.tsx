import { useMemo } from 'react';
import { ArrowRight, Bookmark, CheckCircle2 } from 'lucide-react';
import {
  ALL_ACHIEVEMENT_IDS,
  getProgressSummary,
  SPHERE_IDS_BY_CHAPTER,
  STORY_KEY_SPHERE_SET,
} from '../../data/progressIds';
import { WALKTHROUGH_CHAPTERS } from '../../data/walkthrough';
import { usePlaystyle } from '../../hooks/useCompanion';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers } from '../../lib/spoiler';
import { bookmarkChapterId } from '../../lib/walkthroughRoute';
import type { ActiveView, GuidePlatform } from '../../types/guide';
import { ChapterSceneBanner } from '../svg/ChapterSceneBanner';
import {
  CrystariumChapterTrail,
  type CrystariumTrailNode,
} from '../svg/CrystariumChapterTrail';
import { AtbProgressBar } from '../ui/AtbProgressBar';
import { GameEmblem } from '../ui/GameEmblem';
import { GameIcon } from '../ui/GameIcons';
import { PLAYSTYLE_LABELS, PlaystyleSelect } from '../ui/PlaystyleSelect';
import { RecoveryBadge } from '../ui/RecoveryBadge';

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

  const playstyle = usePlaystyle();
  const summary = useMemo(() => getProgressSummary(state.checked, playstyle), [state.checked, playstyle]);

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
      const chapterSpheres = SPHERE_IDS_BY_CHAPTER[ch.id] ?? [];
      const sphereIds = playstyle === '100%' ? chapterSpheres : chapterSpheres.filter((id) => STORY_KEY_SPHERE_SET.has(id));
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
  }, [isChecked, playstyle, spoilerSafe, summary.missionsDone, summary.missionsTotal]);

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
      recovery: typeof WALKTHROUGH_CHAPTERS[number]['ponrBanners'][number]['recovery'];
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
          recovery: banner.recovery,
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
      {/* Main-Menu Title-Screen Hero Lockup */}
      <header className="crystal-panel ff13-title-hero px-4 py-5 sm:px-8 sm:py-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <GameEmblem className="w-full max-w-[36rem] select-none" />
          <div className="-mt-1 flex w-full flex-col items-center">
            <h1 className="ff13-title-wordmark">FINAL FANTASY XIII</h1>
            <div aria-hidden="true" className="ff13-title-rule my-3" />
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-[#283d57] dark:text-sky-200/90 sm:text-sm">
              100% Completion Guide
            </p>
          </div>

          <div className="mt-5 flex w-full flex-wrap items-center justify-between gap-4 border-t border-[#b2c8e0]/70 pt-4 text-left dark:border-sky-300/18">
            <p className="max-w-xl text-sm leading-relaxed text-[#283d57] dark:text-slate-300">
              Pick up right where you left off, keep an eye on your next one-way cutoff, and follow
              Cocoon through Gran Pulse without missing a single treasure, enemy scan, or hunt.
            </p>
            <div className="crystal-tile flex w-full min-w-0 flex-col gap-2 px-3.5 py-2.5 sm:w-auto sm:min-w-[230px]">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a627d] dark:text-sky-300/80">
                  <GameIcon name="crystarium" className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" />
                  {PLAYSTYLE_LABELS[playstyle]}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#0f1c2e] dark:text-sky-100">
                  {Math.floor(summary.overallPercent)}%
                </span>
              </div>
              <AtbProgressBar
                percent={summary.overallPercent}
                size="sm"
                label="Overall playthrough completion"
              />
              <span className="font-mono text-[11px] tabular-nums text-[#4a627d] dark:text-sky-200/75">
                {summary.overallDone}/{summary.overallTotal} tracked
              </span>
            </div>
          </div>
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
        <section className="crystal-panel flex flex-col justify-between gap-5 p-5 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#4a627d] dark:text-sky-300/80">
                  Current Chapter
                </span>
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-[0.06em] text-[#0f1c2e] dark:text-sky-50">
                  <GameIcon name="walkthrough" className="ff13-section-icon" />
                  <span>{activeTitle}</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenWalkthrough('start-here')}
                className="crystal-btn inline-flex h-9 items-center gap-1.5 px-3 text-xs uppercase"
              >
                <GameIcon name="reference" className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" />
                Before you start
              </button>
            </div>

            <ChapterSceneBanner
              chapterId={normalizedChapterId}
              eyebrow={activeEyebrow}
              caption={activeTitle}
            />

            {/* Progress summary tiles */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(playstyle === 'story'
                ? [
                    { label: 'Key Spheres', value: `${summary.spheresDone}/${summary.spheresTotal}`, onClick: () => onOpenWalkthrough(normalizedChapterId) },
                    { label: 'Story Goals', value: `${summary.walkthroughDone}/${summary.walkthroughTotal}`, onClick: () => onOpenWalkthrough(normalizedChapterId) },
                    { label: 'Open Cutoffs', value: `${unreviewedCutoffs.length}/${allCutoffs.length}`, onClick: () => onNavigateView('missables') },
                    { label: 'Missable Spheres', value: `${summary.missableSpheresRemaining} left`, onClick: () => onNavigateView('missables') },
                  ]
                : [
                    playstyle === 'platinum'
                      ? { label: 'Loremaster', value: `${summary.intelDone}/${summary.intelTotal}`, onClick: () => onNavigateView('datalog') }
                      : { label: 'Treasure Spheres', value: `${summary.spheresDone}/${summary.spheresTotal}`, onClick: () => onOpenWalkthrough(normalizedChapterId) },
                    { label: 'Treasure Hunter', value: `${summary.treasureDone}/${summary.treasureTotal}`, onClick: () => onNavigateView('treasure-hunter') },
                    { label: 'Hunts (5★)', value: `${summary.missionsDone}/${summary.missionsTotal}`, onClick: () => onNavigateView('missions') },
                    { label: platform === 'ps3' ? 'Trophies' : 'Achievements', value: `${achievementProgress.done}/${achievementProgress.total}`, onClick: () => onNavigateView('achievements') },
                  ]
              ).map(({ label, value, onClick }) => (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  className="crystal-tile p-3 text-left transition-colors hover:border-sky-700/70 dark:hover:border-sky-300/70"
                >
                  <div className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#4a627d] dark:text-sky-200/75">
                    {label}
                  </div>
                  <div className="mt-1 font-mono text-base tabular-nums text-[#0f1c2e] dark:text-sky-50">
                    {value}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#b6cbe2]/80 pt-4 dark:border-sky-300/15">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenWalkthrough(normalizedChapterId, activeBookmarkId)}
                className="crystal-btn-primary inline-flex h-11 items-center gap-2 px-5 text-sm"
              >
                <GameIcon name="walkthrough" className="h-4 w-4" />
                {activeBookmarkId
                  ? `Resume Walkthrough: ${activeEyebrow === 'POSTGAME' ? 'Postgame' : `Ch. ${activeChapter?.chapterNumber ?? 1}`}`
                  : `Continue Walkthrough: ${activeEyebrow === 'POSTGAME' ? 'Postgame' : `Ch. ${activeChapter?.chapterNumber ?? 1}`}`}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {bookmarkChapter && bookmarkChapter !== normalizedChapterId && (
                <button
                  type="button"
                  onClick={() => onOpenWalkthrough(bookmarkChapter, bookmarkedSectionId)}
                  className="crystal-btn inline-flex h-11 items-center gap-1.5 px-3.5 text-xs uppercase"
                >
                  <Bookmark className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                  Resume bookmark ({bookmarkChapterLabel})
                </button>
              )}
            </div>

            <label className="flex min-w-0 max-w-full flex-wrap items-center gap-2 text-xs text-[#4a627d] dark:text-slate-300">
              <span className="font-display font-bold uppercase tracking-wider">Jump chapter</span>
              <select
                aria-label="Choose active chapter"
                value={normalizedChapterId}
                onChange={(e) => updatePreferences({ activeChapterId: e.target.value })}
                className="h-9 min-w-0 max-w-full rounded-[2px] border border-[#b6cbe2] bg-white px-2.5 text-xs font-medium text-[#0f1c2e] dark:border-sky-300/25 dark:bg-[#060b14] dark:text-sky-50"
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
        <aside className={`crystal-panel flex flex-col justify-between gap-4 p-5 lg:col-span-5 ${nextCutoff && !reviewedSet.has(nextCutoff.id) ? 'ff13-active-cutoff' : ''}`}>
          {nextCutoff ? (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-amber-800 dark:text-amber-300">
                    <GameIcon name="missables" className="h-3.5 w-3.5" />
                    Next Cutoff Ahead · Ch. {nextCutoff.chapterNumber}
                  </span>
                  {reviewedSet.has(nextCutoff.id) && (
                    <span className="hud-badge-plain border-emerald-600/40 bg-emerald-50 text-emerald-900 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-200">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Reviewed
                    </span>
                  )}
                </div>

                <h2 className="font-display text-xl font-bold uppercase leading-snug tracking-[0.04em] text-[#0f1c2e] dark:text-sky-50">
                  {nextCutoff.title}
                </h2>
                <RecoveryBadge status={nextCutoff.recovery} />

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
                    className={`inline-flex h-9 items-center gap-1.5 rounded-[2px] border px-3 font-display text-xs font-bold uppercase tracking-wider ${
                      reviewedSet.has(nextCutoff.id)
                        ? 'border-emerald-600/45 bg-emerald-500/15 text-emerald-900 dark:border-emerald-400/45 dark:text-emerald-200'
                        : 'border-amber-600/45 bg-amber-500/10 text-amber-900 hover:bg-amber-500/20 dark:border-amber-400/45 dark:text-amber-200'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {reviewedSet.has(nextCutoff.id) ? 'Reviewed' : 'Mark warning reviewed'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenWalkthrough(nextCutoff.chapterId)}
                    className="crystal-btn inline-flex h-9 items-center gap-1 px-3 text-xs uppercase"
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
                  <GameIcon name="missables" className="h-3.5 w-3.5" />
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
      <section className="crystal-panel p-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="space-y-1 md:col-span-5">
            <span className="ff13-eyebrow">Your Version</span>
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-[0.06em] text-[#0f1c2e] dark:text-sky-50">
              <GameIcon name="farming" className="ff13-section-icon" />
              <span>Playthrough Settings</span>
            </h2>
            <p className="text-xs leading-relaxed text-[#4a627d] dark:text-slate-400">
              Tailor Trophy/Achievement totals, Easy Mode drop notes, spoiler protection, and
              theme to the version you are playing.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:col-span-7">
            <div className="space-y-1">
              <PlaystyleSelect playstyle={playstyle} />
              <span className="block text-[11px] text-[#4a627d] dark:text-slate-400">
                Saved in this browser; missables always stay visible.
              </span>
            </div>
            <label className="space-y-1 text-xs">
              <span className="font-display font-bold uppercase tracking-wider text-[#4a627d] dark:text-sky-200/80">Game version</span>
              <select
                aria-label="Select game version"
                value={platform}
                onChange={(e) =>
                  updatePreferences({ platform: e.target.value as GuidePlatform })
                }
                className="h-10 w-full rounded-[2px] border border-[#b6cbe2] bg-white px-3 text-xs font-medium text-[#0f1c2e] dark:border-sky-300/25 dark:bg-[#060b14] dark:text-sky-50"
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
              <span className="block text-[11px] text-[#4a627d] dark:text-slate-400">
                {PLATFORM_OPTIONS.find((o) => o.id === platform)?.detail}
              </span>
            </label>

            <div className="space-y-1 text-xs">
              <span className="font-display font-bold uppercase tracking-wider text-[#4a627d] dark:text-sky-200/80">Story spoilers</span>
              <button
                type="button"
                onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
                className="crystal-btn flex h-10 w-full items-center justify-between px-3 font-sans text-xs font-medium tracking-normal"
              >
                <span>{spoilerSafe ? 'Hidden (blind-safe)' : 'Shown (full names)'}</span>
                <span className="font-display font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">Switch</span>
              </button>
              <span className="block text-[11px] text-[#4a627d] dark:text-slate-400">
                Missable warnings always stay visible.
              </span>
            </div>

            <div className="space-y-1 text-xs">
              <span className="font-display font-bold uppercase tracking-wider text-[#4a627d] dark:text-sky-200/80">Atmosphere</span>
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' })
                }
                className="crystal-btn flex h-10 w-full items-center justify-between px-3 font-sans text-xs font-medium tracking-normal"
              >
                <span>{theme === 'dark' ? 'Crystarium Dark' : 'Cocoon Porcelain'}</span>
                <span className="font-display font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">Switch</span>
              </button>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                Deep Pulse-indigo or bright Cocoon alabaster style.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
