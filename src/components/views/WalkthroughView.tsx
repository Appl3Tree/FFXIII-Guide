import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpLeft, Bookmark, BookOpen, ChevronDown, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { ALL_MISSION_IDS, SPHERE_IDS_BY_CHAPTER } from '../../data/progressIds';
import { START_HERE_CARDS } from '../../data/startHere';
import { WALKTHROUGH_CHAPTERS } from '../../data/walkthrough';
import { loadChapterSections } from '../../data/walkthroughSections/loader';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import {
  buildAccessoryLookup,
  type AccessoryLookup,
} from '../../lib/routeContext';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import { bookmarkChapterId, indexRoute, intelIdsAt } from '../../lib/walkthroughRoute';
import type {
  AchievementEntry,
  AnalectEntry,
  BhaktiPartEntry,
  CatalystInfo,
  CiethMission,
  EnemyIntelEntry,
  TreasureSphereEntry,
  WalkthroughAreaSection,
  WalkthroughChapter,
  WeaponFamily,
} from '../../types/guide';
import { ChapterSceneBanner } from '../svg/ChapterSceneBanner';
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
  onJumpHandled: (nonce: number) => void;
  missablesOnly: boolean;
  setMissablesOnly: (enabled: boolean) => void;
}

const NAV_IDS = ['start-here', ...WALKTHROUGH_CHAPTERS.map((chapter) => chapter.id), 'postgame'];
const CHAPTER_BY_ID = new Map(WALKTHROUGH_CHAPTERS.map((chapter) => [chapter.id, chapter]));
const EMPTY_IDS: readonly string[] = [];

interface RouteCatalog {
  spheresById: Map<string, TreasureSphereEntry>;
  intelById: Map<string, EnemyIntelEntry>;
  analectsById: Map<string, AnalectEntry>;
  analectsByMission: Map<number, string>;
  weaponsById: Map<string, WeaponFamily>;
  accessoriesById: Map<string, AccessoryLookup>;
  catalystsById: Map<string, CatalystInfo>;
  catalystsByName: Map<string, CatalystInfo>;
  bhaktiPartsById: Map<string, BhaktiPartEntry>;
  allBhaktiParts: readonly BhaktiPartEntry[];
  missionsByNumber: Map<number, CiethMission>;
  achievementsById: Map<string, AchievementEntry>;
}

let catalog: Promise<RouteCatalog> | undefined;
function loadCatalog(): Promise<RouteCatalog> {
  return catalog ??= Promise.all([
    import('../../data/treasureSpheres'),
    import('../../data/datalog'),
    import('../../data/treasureHunter'),
    import('../../data/missions'),
    import('../../data/achievements'),
  ]).then(([
    { TREASURE_SPHERES },
    { ANALECTS, ENEMY_INTEL },
    { WEAPON_FAMILIES, ACCESSORY_CHAINS, CATALYSTS, BHAKTI_PARTS },
    { CIETH_MISSIONS },
    { ACHIEVEMENTS },
  ]) => ({
    spheresById: new Map(TREASURE_SPHERES.map((sphere) => [sphere.id, sphere])),
    intelById: new Map(ENEMY_INTEL.map((enemy) => [enemy.id, enemy])),
    analectsById: new Map(ANALECTS.map((entry) => [entry.id, entry])),
    analectsByMission: new Map(ANALECTS.flatMap((entry) => entry.linkedMissionNumber ? [[entry.linkedMissionNumber, entry.id] as const] : [])),
    weaponsById: new Map(WEAPON_FAMILIES.map((weapon) => [weapon.id, weapon])),
    accessoriesById: buildAccessoryLookup(ACCESSORY_CHAINS),
    catalystsById: new Map(CATALYSTS.map((cat) => [cat.id, cat])),
    catalystsByName: new Map(CATALYSTS.map((cat) => [cat.name.toLowerCase(), cat])),
    bhaktiPartsById: new Map(BHAKTI_PARTS.map((part) => [part.id, part])),
    allBhaktiParts: BHAKTI_PARTS,
    missionsByNumber: new Map(CIETH_MISSIONS.map((mission) => [mission.number, mission])),
    achievementsById: new Map(ACHIEVEMENTS.map((entry) => [entry.id, entry])),
  }));
}
const chapterTitle = (chapter: WalkthroughChapter, safe: boolean) => safe && chapter.isTitleSpoiler ? chapter.safeTitle : chapter.realTitle;
const areaTitle = (section: WalkthroughAreaSection, safe: boolean) => safe && section.safeTitle ? section.safeTitle : redactSpoilers(section.title, safe);
const ACTION_BUTTON = 'inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#0e1526] dark:text-slate-200 dark:hover:bg-slate-800';

export function WalkthroughView({ jumpRequest, onJumpHandled, missablesOnly, setMissablesOnly }: WalkthroughViewProps) {
  const { state, isChecked, toggleChecked, setCheckedMany, setMissionResult, setNote, updatePreferences } = useGuideProgress();
  const { spoilerSafe, activeChapterId, hideCompleted, bookmarkedSectionId } = state.preferences;
  const [loaded, setLoaded] = useState<{
    chapterId: string;
    sections: WalkthroughAreaSection[];
    lookup: RouteCatalog;
  } | null>(null);
  const [loadFailed, setLoadFailed] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [readingAreaId, setReadingAreaId] = useState<string>();
  const [cutoffAnchor, setCutoffAnchor] = useState<string>();
  const [landing, setLanding] = useState<Pick<WalkthroughJumpRequest, 'chapterId' | 'anchorId'> | null>(null);
  const [revealedTracker, setRevealedTracker] = useState<string>();
  const chapterMenuRef = useRef<HTMLButtonElement>(null);
  const routeIndexRef = useRef<HTMLElement>(null);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const isPrimer = activeChapterId === 'start-here';
  const chapter = CHAPTER_BY_ID.get(activeChapterId);
  const title = isPrimer ? 'Before you start' : chapter ? chapterTitle(chapter, spoilerSafe) : 'Postgame';
  const navIndex = NAV_IDS.indexOf(activeChapterId);
  const current = loaded?.chapterId === activeChapterId ? loaded : null;
  const sections = current?.sections;
  const route = useMemo(() => sections && indexRoute(sections), [sections]);
  const bookmarkChapter = bookmarkedSectionId ? bookmarkChapterId(bookmarkedSectionId) : undefined;
  const readingArea = sections?.find((section) => section.id === readingAreaId) ?? sections?.[0];

  useEffect(() => {
    if (!sections?.length) return;
    const articles = sections.map((section) => document.getElementById(section.id)!);
    let lastId: string | undefined;
    let frame = 0;
    function measure() {
      frame = 0;
      const edge = (routeIndexRef.current?.getBoundingClientRect().top ?? 0) + (mobileRailRef.current?.offsetHeight ?? 0) + 24;
      let nearest = articles[0]!;
      for (const article of articles) {
        if (article.getBoundingClientRect().top > edge) break;
        nearest = article;
      }
      if (nearest.id !== lastId) setReadingAreaId(lastId = nearest.id);
    }
    function scheduleMeasure() {
      if (!frame) frame = window.requestAnimationFrame(measure);
    }
    scheduleMeasure();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [sections]);

  useEffect(() => {
    if (isPrimer) return;
    let cancelled = false;
    void Promise.all([loadChapterSections(activeChapterId), loadCatalog()])
      .then(([items, lookup]) => {
        if (cancelled) return;
        setLoaded({ chapterId: activeChapterId, sections: items, lookup });
        setLoadFailed(null);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(activeChapterId);
      });
    return () => { cancelled = true; };
  }, [activeChapterId, isPrimer]);

  useEffect(() => {
    const request = jumpRequest ?? landing;
    if (!request) return;
    if (request.chapterId !== activeChapterId) {
      updatePreferences({ activeChapterId: request.chapterId });
      return;
    }
    const anchorId = request.anchorId;
    if (anchorId && !isPrimer && !sections && loadFailed !== activeChapterId) return;
    const frame = window.requestAnimationFrame(() => {
      const target = anchorId ? document.getElementById(anchorId) : null;
      const detour = target?.closest<HTMLDetailsElement>('details[data-route-detour]')
        ?? target?.querySelector<HTMLDetailsElement>('details[data-route-detour]');
      if (detour) detour.open = true;
      setRevealedTracker(target?.dataset.routeFiltered === 'true' ? anchorId : undefined);
      scrollElementIntoView(target ?? headerRef.current);
      if (jumpRequest) onJumpHandled(jumpRequest.nonce);
      setLanding(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeChapterId, isPrimer, jumpRequest, landing, loadFailed, onJumpHandled, sections, updatePreferences]);

  const checkpointsById = useMemo(() => new Map(chapter?.checkpoints.map((item) => [item.id, item])), [chapter]);
  const bossesById = useMemo(() => new Map(chapter?.bosses.map((boss) => [boss.id, boss])), [chapter]);

  const incompleteArea = useMemo(() => {
    if (!current) return undefined;
    const incomplete = (section: WalkthroughAreaSection) => section.narrative.some((beat) => {
      if (beat.kind === 'pickup') {
        return beat.sphereIds.some((id) => !isChecked(id) && (!missablesOnly || current.lookup.spheresById.get(id)!.missable));
      }
      if (beat.kind === 'milestone') {
        if (beat.checkpointIds.some((id) => !isChecked(id) && (!missablesOnly || checkpointsById.get(id)!.tags.includes('missable')))) return true;
        return !missablesOnly && Boolean(beat.linkedMissionNumbers?.some((number) => {
          const analect = current.lookup.analectsByMission.get(number);
          return !isChecked(ALL_MISSION_IDS[number - 1]!) || (analect && !isChecked(analect));
        }) || beat.linkedAchievementIds?.some((id) => !isChecked(id)) || beat.linkedAnalectIds?.some((id) => !isChecked(id)) || beat.treasureRewards?.some(({ id }) => !isChecked(id)));
      }
      return intelIdsAt(beat).some((id) => !isChecked(id) && (!missablesOnly || current.lookup.intelById.get(id)!.missable));
    });
    return (current.sections.find((section) => !section.optional && incomplete(section)) ?? current.sections.find((section) => section.optional && incomplete(section)))?.id;
  }, [current, checkpointsById, isChecked, missablesOnly]);

  const sphereIds = SPHERE_IDS_BY_CHAPTER[activeChapterId] ?? EMPTY_IDS;
  const spheresDone = sphereIds.filter(isChecked).length;
  const checkpointsDone = chapter?.checkpoints.filter((item) => isChecked(item.id)).length ?? 0;
  let intelDone = 0;
  if (route) {
    for (const id of route.intelIds) if (isChecked(id)) intelDone += 1;
  }
  const total = sphereIds.length + (chapter?.checkpoints.length ?? 0) + (route?.intelIds.size ?? 0);
  const progress = total ? Math.floor((spheresDone + checkpointsDone + intelDone) * 100 / total) : 0;

  function land(chapterId: string, anchorId?: string, cutoff?: string) {
    setIndexOpen(false);
    setCutoffAnchor(cutoff);
    setLanding({ chapterId, anchorId });
  }

  const jumpHere = (id: string, cutoff?: string) => land(activeChapterId, id, cutoff);

  function changeTracker(id: string, anchorId: string, gearKey?: string) {
    const checked = isChecked(id);
    if (hideCompleted && !checked) setRevealedTracker(anchorId);
    if (!checked && gearKey && !isChecked(gearKey)) {
      setCheckedMany([id, gearKey], true);
    } else {
      toggleChecked(id);
    }
  }

  function releaseTracker(anchorId: string) {
    setRevealedTracker((currentId) => currentId === anchorId ? undefined : currentId);
  }

  function changeMissionClear(missionNumber: number, anchorId: string, nextCleared: boolean) {
    if (hideCompleted && nextCleared) setRevealedTracker(anchorId);
    setMissionResult(missionNumber, nextCleared ? 'cleared' : 'none');
  }

  function changeMissionFiveStar(missionNumber: number, anchorId: string, nextFiveStar: boolean) {
    if (hideCompleted && nextFiveStar) setRevealedTracker(anchorId);
    setMissionResult(missionNumber, nextFiveStar ? 'five-star' : 'cleared');
  }

  const returnText = chapter
    ? chapter.revisitable === 'never'
      ? 'One-way — grab missables before leaving.'
      : chapter.revisitable === 'always-post-ch11'
        ? 'Can revisit later — stays open through the rest of Chapter 11 and Postgame.'
        : `Can partially revisit — ${redactSpoilers(chapter.revisitNote, spoilerSafe)}`
    : 'Can revisit later — Gran Pulse, all 64 missions, and the finale stay open.';

  return (
    <div className="walkthrough-route grid min-w-0 items-start gap-6 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-9">
      <aside ref={routeIndexRef} className="route-index sticky z-20 min-w-0 lg:z-auto" aria-label="Walkthrough navigation" onKeyDown={(event) => {
        if (event.key !== 'Escape' || !indexOpen) return;
        event.preventDefault();
        setIndexOpen(false);
        chapterMenuRef.current?.focus();
      }}>
        <div ref={mobileRailRef} className="flex h-12 items-center gap-2 border-b border-slate-200/80 bg-slate-50/95 backdrop-blur-sm dark:border-slate-800 dark:bg-cocoon-950/95 lg:hidden">
          <button ref={chapterMenuRef} type="button" className={`${ACTION_BUTTON} min-w-0 flex-1 justify-between text-left`} aria-expanded={indexOpen}
            aria-controls="route-navigation" onClick={() => setIndexOpen((open) => !open)}>
            <span className="min-w-0 truncate">{chapter ? `Ch. ${chapter.chapterNumber} · ` : ''}{readingArea ? areaTitle(readingArea, spoilerSafe) : title}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-slate-500 dark:text-slate-400">Chapters <ChevronDown size={15} aria-hidden="true" /></span>
          </button>
          {cutoffAnchor && <button type="button" className={`${ACTION_BUTTON} shrink-0`} aria-label="Back to check" onClick={() => jumpHere(cutoffAnchor)}><ArrowUpLeft size={15} aria-hidden="true" /> Back</button>}
        </div>
        <div id="route-navigation" className={`${indexOpen ? 'absolute inset-x-0 top-full mt-1 shadow-lg' : 'hidden'} max-h-[58dvh] space-y-4 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#0e1526] lg:static lg:block lg:max-h-none lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none dark:lg:bg-transparent`}>
          {cutoffAnchor && <button type="button" className={`${ACTION_BUTTON} hidden w-full lg:inline-flex`} onClick={() => jumpHere(cutoffAnchor)}><ArrowUpLeft size={15} aria-hidden="true" /> Back to check</button>}
          <nav aria-label="Chapters" className="space-y-0.5">
            {NAV_IDS.map((id) => {
              const meta = CHAPTER_BY_ID.get(id);
              const selected = id === activeChapterId;
              return (
                <button key={id} type="button" aria-current={selected ? 'page' : undefined} onClick={() => land(id)}
                  className={`flex min-h-8 w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors ${selected ? 'bg-sky-50 font-semibold text-sky-900 dark:bg-sky-500/15 dark:text-sky-200' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'}`}>
                  {meta ? <span className={`w-5 shrink-0 text-xs tabular-nums ${selected ? 'text-sky-700 dark:text-sky-300' : 'text-slate-400 dark:text-slate-500'}`}>{String(meta.chapterNumber).padStart(2, '0')}</span> : <BookOpen size={14} className="shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />}
                  <span className="min-w-0 truncate">{meta ? chapterTitle(meta, spoilerSafe) : id === 'start-here' ? 'Before you start' : 'Postgame'}</span>
                </button>
              );
            })}
          </nav>
          {sections && <nav aria-label="Areas in this chapter" className="border-t border-slate-200/80 pt-3 dark:border-slate-800">
            <h2 className="px-2.5 pb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">Areas in this chapter</h2>
            <ol className="space-y-0.5">
              {sections.map((section) => {
                const ids = route?.sphereIdsBySection.get(section.id) ?? EMPTY_IDS;
                const selected = readingArea?.id === section.id;
                return <li key={section.id}><button type="button" onClick={() => jumpHere(section.id)} aria-current={selected ? 'location' : undefined}
                  className={`flex min-h-8 w-full items-baseline justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${selected ? 'bg-sky-50 font-semibold text-sky-900 dark:bg-sky-500/15 dark:text-sky-200' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-200'}`}>
                  <span>{areaTitle(section, spoilerSafe)}{section.optional && <span className="ml-1 text-slate-400 dark:text-slate-500">· Optional</span>}</span>
                  {ids.length > 0 && <span className="shrink-0 tabular-nums text-slate-400 dark:text-slate-500">{ids.filter(isChecked).length}/{ids.length}</span>}
                </button></li>;
              })}
            </ol>
          </nav>}
        </div>
      </aside>

      <div className="min-w-0 space-y-6">
        <section ref={headerRef} className="route-anchor max-w-4xl space-y-4 focus:outline-none">
          <div className="space-y-1.5">
            <span className="ff13-eyebrow">
              {isPrimer ? 'Orientation' : chapter ? `Chapter ${String(chapter.chapterNumber).padStart(2, '0')} of 13` : 'Postgame · Stage 10'}
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-slate-950 dark:text-slate-50 sm:text-3xl">
              {chapter ? <SpoilerText key={chapter.id} safe={chapter.safeTitle} real={chapter.realTitle} isSpoiler={chapter.isTitleSpoiler} spoilerSafe={spoilerSafe} /> : title}
            </h2>
          </div>
          {isPrimer ? (
            <div className="crystal-panel space-y-4 rounded-xl p-4 sm:p-5">
              <ChapterSceneBanner
                chapterId="start-here"
                eyebrow="ORIENTATION · COCOON & GRAN PULSE"
                caption="Before You Start"
                compact
              />
              <button type="button" className={ACTION_BUTTON} onClick={() => land('ch-01')}>
                Begin Chapter 1 <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <>
              <div className="crystal-panel space-y-4 rounded-xl p-4 sm:p-5">
                <ChapterSceneBanner
                  chapterId={activeChapterId}
                  eyebrow={
                    chapter
                      ? `CHAPTER ${String(chapter.chapterNumber).padStart(2, '0')} · ${redactSpoilers(chapter.regionSummary, spoilerSafe)}`
                      : 'POSTGAME · GRAN PULSE & STAGE 10'
                  }
                  caption={chapter ? chapterTitle(chapter, spoilerSafe) : 'Postgame Route'}
                  compact
                />
                <p className="max-w-prose text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {chapter
                    ? redactSpoilers(chapter.overview, spoilerSafe)
                    : 'Load your Clear Game save (Stage 10 opens at the Narthex), then follow Phases 1–6 in order for Growth Egg, Waystones & Palings, Titan’s Trials, the Cie’th Stone Circle, farming, Treasure Hunter, and Superstar.'}
                </p>
                <dl className="grid gap-x-6 gap-y-3 border-t border-slate-200/80 pt-4 text-sm dark:border-slate-800 sm:grid-cols-2">
                  {chapter && (
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Party</dt>
                      <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                        {chapter.leadPartyReal ? (
                          <SpoilerText safe={chapter.leadPartySafe} real={chapter.leadPartyReal} spoilerSafe={spoilerSafe} />
                        ) : (
                          redactSpoilers(chapter.leadPartySafe, spoilerSafe)
                        )}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Crystarium</dt>
                    <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                      {chapter ? redactSpoilers(chapter.crystariumCap, spoilerSafe) : 'Stage 10 — all 6 roles open'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Return</dt>
                    <dd className="mt-0.5 max-w-prose text-slate-800 dark:text-slate-200">{returnText}</dd>
                  </div>
                </dl>
                {current && total > 0 && (
                  <div className="space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    <p className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
                      <strong className="font-semibold text-slate-900 dark:text-slate-100">{progress}% complete</strong>
                      {' · '}{spheresDone}/{sphereIds.length} treasures
                      {' · '}{intelDone}/{route?.intelIds.size ?? 0} enemies
                      {' · '}{checkpointsDone}/{chapter?.checkpoints.length ?? 0} goals
                    </p>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-800" aria-hidden="true">
                      <div className="h-full rounded-full bg-sky-600 transition-all dark:bg-sky-400" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                )}
                {sections && sections.length > 0 && (
                  <nav
                    aria-label="Jump to area"
                    className="space-y-2 border-t border-slate-200/80 pt-3.5 dark:border-slate-800"
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                      Jump to area:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {sections.map((section) => {
                        const selected = readingArea?.id === section.id;
                        const label = areaTitle(section, spoilerSafe);
                        return (
                          <button
                            key={section.id}
                            type="button"
                            onClick={() => jumpHere(section.id)}
                            aria-current={selected ? 'location' : undefined}
                            className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-left text-xs font-medium transition-colors ${
                              selected
                                ? 'border-sky-500/50 bg-sky-500/12 text-sky-900 dark:border-sky-400/50 dark:bg-sky-400/15 dark:text-sky-200'
                                : 'border-slate-200/90 bg-slate-50/80 text-slate-700 hover:border-sky-400/50 hover:bg-sky-50/70 hover:text-slate-950 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:bg-slate-800/80 dark:hover:text-slate-100'
                            }`}
                          >
                            <span className="shrink-0 text-[10px] font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                              {String(section.order).padStart(2, '0')}
                            </span>
                            <span className="truncate">{label}</span>
                            {section.optional && (
                              <span className="shrink-0 text-[10px] text-slate-400 dark:text-slate-500">
                                · Opt
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </nav>
                )}
                {chapter && chapter.ponrBanners.length > 0 && (
                  <details className="border-t border-slate-200/80 pt-3.5 text-sm dark:border-slate-800">
                    <summary className="w-fit cursor-pointer font-medium text-amber-800 dark:text-amber-300">
                      Missables &amp; cutoffs in Chapter {chapter.chapterNumber} ({chapter.ponrBanners.length})
                    </summary>
                    <div className="mt-3 space-y-3">
                      {chapter.ponrBanners.map((banner) => (
                        <div key={banner.id} className="callout-warn space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                          <p className="font-semibold text-amber-950 dark:text-amber-200">{redactSpoilers(banner.title, spoilerSafe)}</p>
                          <p className="max-w-prose text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                            <strong>When:</strong> {redactSpoilers(banner.when, spoilerSafe)} — {redactSpoilers(banner.consequence, spoilerSafe)}
                          </p>
                          <ul className="max-w-prose list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                            {banner.checklistBeforeProceeding.map((line) => (
                              <li key={line}>{redactSpoilers(line, spoilerSafe)}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {bookmarkChapter && <button type="button" className={ACTION_BUTTON} onClick={() => land(bookmarkChapter, bookmarkedSectionId)}><Bookmark size={15} aria-hidden="true" /> Resume bookmark</button>}
                {incompleteArea && <button type="button" className={ACTION_BUTTON} onClick={() => jumpHere(incompleteArea)}><ArrowDownRight size={16} aria-hidden="true" /> Jump to next item</button>}
              </div>
              <details className="text-sm">
                <summary className="w-fit cursor-pointer font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100">
                  Filters &amp; chapter notes
                  {(missablesOnly || hideCompleted) && (
                    <span className="ml-2 text-xs text-sky-700 dark:text-sky-400">
                      · {missablesOnly && hideCompleted ? 'Remaining missables' : missablesOnly ? 'Missables only' : 'Hide completed'}
                    </span>
                  )}
                </summary>
                <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0e1526]">
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-slate-800 dark:text-slate-200">
                    <label className="flex min-h-8 cursor-pointer items-center gap-2">
                      <input type="checkbox" checked={hideCompleted} onChange={(event) => { setRevealedTracker(undefined); updatePreferences({ hideCompleted: event.target.checked }); }} className="size-4 accent-sky-600 dark:accent-sky-400" />
                      Hide completed
                    </label>
                    <label className="flex min-h-8 cursor-pointer items-center gap-2">
                      <input type="checkbox" checked={missablesOnly} onChange={(event) => { setRevealedTracker(undefined); setMissablesOnly(event.target.checked); }} className="size-4 accent-sky-600 dark:accent-sky-400" />
                      Missables only
                    </label>
                  </div>
                  <ScratchpadBox key={activeChapterId} noteKey={activeChapterId} value={state.notes[activeChapterId] ?? ''} onChange={setNote} title={chapter ? `Chapter ${chapter.chapterNumber} notes` : 'Postgame notes'} />
                </div>
              </details>
            </>
          )}
        </section>

        {isPrimer ? <div className="max-w-4xl space-y-4">
          {START_HERE_CARDS.map((card) => <article key={card.id} id={card.id} className="route-anchor crystal-panel rounded-xl p-5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 sm:p-6">
            <span className="ff13-eyebrow">{card.badge}</span>
            <h3 className="mt-1 font-display text-xl font-semibold tracking-wide text-slate-950 dark:text-slate-50">{card.title}</h3>
            <p className="my-2.5 max-w-prose">{card.summary}</p>
            <ul className="max-w-prose list-disc space-y-1.5 pl-5">{card.bullets.map((bullet) => <li key={bullet}>{redactSpoilers(bullet, spoilerSafe)}</li>)}</ul>
          </article>)}
        </div> : current && route ? <div>
          {current.sections.map((section) => <WalkthroughSectionCard key={section.id} section={section}
            chapterNumber={chapter?.chapterNumber}
            spoilerSafe={spoilerSafe} hideCompleted={hideCompleted} missablesOnly={missablesOnly}
            revealedTracker={(jumpRequest ?? landing)?.anchorId ?? revealedTracker}
            bookmarked={section.id === bookmarkedSectionId}
            onBookmark={() => updatePreferences({ bookmarkedSectionId: section.id === bookmarkedSectionId ? undefined : section.id })}
            {...current.lookup} targetsByGate={route.targetsByGate}
            checkpointsById={checkpointsById} bossesById={bossesById}
            isChecked={isChecked} onTrackerChange={changeTracker} onTrackerBlur={releaseTracker}
            onToggleGear={toggleChecked}
            onMissionClearChange={changeMissionClear} onMissionFiveStarChange={changeMissionFiveStar}
            onJump={jumpHere} />)}
        </div> : loadFailed === activeChapterId ? (
          <div role="alert" className="callout-danger max-w-prose space-y-2.5 text-sm">
            <p className="text-slate-900 dark:text-slate-100">Could not load this chapter. Your saved progress is unchanged.</p>
            <button type="button" className={ACTION_BUTTON} onClick={() => window.location.reload()}>Reload guide</button>
          </div>
        ) : (
          <p role="status" className="flex items-center gap-2 py-4 text-sm text-slate-600 dark:text-slate-400"><Compass size={16} aria-hidden="true" /> Opening chapter…</p>
        )}

        <nav aria-label="Previous and next chapter" className="flex max-w-4xl flex-wrap justify-between gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
          {navIndex > 0 && <button type="button" className={ACTION_BUTTON} onClick={() => land(NAV_IDS[navIndex - 1]!)}><ChevronLeft size={16} aria-hidden="true" /> {navIndex === 1 ? 'Before you start' : 'Previous chapter'}</button>}
          {navIndex < NAV_IDS.length - 1 && <button type="button" className={ACTION_BUTTON} onClick={() => land(NAV_IDS[navIndex + 1]!)}>{isPrimer ? 'Chapter 1' : navIndex === NAV_IDS.length - 2 ? 'Postgame' : 'Next chapter'} <ChevronRight size={16} aria-hidden="true" /></button>}
        </nav>
      </div>
    </div>
  );
}
