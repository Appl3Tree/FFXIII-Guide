import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpLeft, Bookmark, ChevronDown, ChevronLeft, ChevronRight, Focus, Sun } from 'lucide-react';
import { ALL_MISSION_IDS, SPHERE_IDS_BY_CHAPTER, STORY_KEY_SPHERE_SET } from '../../data/progressIds';
import { START_HERE_CARDS } from '../../data/startHere';
import { WALKTHROUGH_CHAPTERS } from '../../data/walkthrough';
import { loadChapterSections } from '../../data/walkthroughSections/loader';
import { updateCompanion, useFocusMode, usePlaystyle } from '../../hooks/useCompanion';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { useWakeLock } from '../../hooks/useWakeLock';
import {
  buildAccessoryLookup,
  type AccessoryLookup,
} from '../../lib/routeContext';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import {
  bookmarkChapterId,
  getGateRemaining,
  getStepCompletionIds,
  indexRoute,
  intelIdsAt,
  type RouteStep,
} from '../../lib/walkthroughRoute';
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
import { AtbProgressBar } from '../ui/AtbProgressBar';
import { GameIcon, MenuCursor } from '../ui/GameIcons';
import { PlaystyleSelect } from '../ui/PlaystyleSelect';
import { RecoveryBadge } from '../ui/RecoveryBadge';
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
const ACTION_BUTTON = 'crystal-btn inline-flex min-h-9 items-center gap-1.5 px-3 text-xs uppercase';
const COMPANION_BUTTON = 'crystal-btn inline-flex min-h-11 items-center justify-center gap-1.5 px-3 text-xs uppercase disabled:cursor-not-allowed disabled:opacity-50';

function focusStepLabel(step: RouteStep, lookup: RouteCatalog, bosses: ReadonlyMap<string, WalkthroughChapter['bosses'][number]>, spoilerSafe: boolean) {
  const { block, section } = step;
  if (block.kind === 'pickup') {
    const item = lookup.spheresById.get(block.sphereIds[0]!);
    if (item) return redactSpoilers(item.item, spoilerSafe) + (block.sphereIds.length > 1 ? ` + ${block.sphereIds.length - 1} more` : '');
  }
  if (block.kind === 'encounters') return redactSpoilers(block.zoneLabel, spoilerSafe);
  if (block.kind === 'gate-check') return redactSpoilers(block.title, spoilerSafe);
  if (block.kind === 'boss') {
    const name = bosses.get(block.bossId)!.name;
    return spoilerSafe && name.isSpoiler ? name.safe : name.real;
  }
  return areaTitle(section, spoilerSafe);
}

export function WalkthroughView({ jumpRequest, onJumpHandled, missablesOnly, setMissablesOnly }: WalkthroughViewProps) {
  const { state, isChecked, toggleChecked, setCheckedMany, setMissionResult, setNote, updatePreferences } = useGuideProgress();
  const { spoilerSafe, activeChapterId, hideCompleted, bookmarkedSectionId } = state.preferences;
  const playstyle = usePlaystyle();
  const focusMode = useFocusMode();
  const [keepAwake, setKeepAwake] = useState(false);
  const [focusCursor, setFocusCursor] = useState<{ chapterId: string; index: number }>();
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
  const { supported: wakeSupported, status: wakeStatus } = useWakeLock(keepAwake && !isPrimer);
  const chapter = CHAPTER_BY_ID.get(activeChapterId);
  const crystariumCap = chapter ? chapter.crystariumCap : 'Stage 10 — all six roles are available';
  const title = isPrimer ? 'Before you start' : chapter ? chapterTitle(chapter, spoilerSafe) : 'Postgame';
  const navIndex = NAV_IDS.indexOf(activeChapterId);
  const current = loaded?.chapterId === activeChapterId ? loaded : null;
  const sections = current?.sections;
  const route = useMemo(() => sections && indexRoute(sections), [sections]);
  const bookmarkChapter = bookmarkedSectionId ? bookmarkChapterId(bookmarkedSectionId) : undefined;
  const checkpointsById = useMemo(() => new Map(chapter?.checkpoints.map((item) => [item.id, item])), [chapter]);
  const bossesById = useMemo(() => new Map(chapter?.bosses.map((boss) => [boss.id, boss])), [chapter]);
  const focusActive = focusMode && !isPrimer;
  const gateCounts = useMemo(() => {
    const counts = new Map<string, number>();
    if (focusActive && route) {
      for (const gate of route.gates.values()) counts.set(gate.anchor, getGateRemaining(gate, playstyle, isChecked).length);
    }
    return counts;
  }, [focusActive, route, playstyle, isChecked]);
  const firstPending = focusActive && route ? route.steps.findIndex((step) =>
    (step.block.kind === 'gate-check' && (gateCounts.get(step.anchor) ?? 0) > 0)
    || ((!step.section.optional || playstyle !== 'story') && step.trackedIds.some((id) => !isChecked(id))),
  ) : -1;
  const focusIndex = focusCursor?.chapterId === activeChapterId
    ? focusCursor.index
    : firstPending >= 0 ? firstPending : (route?.steps.length ?? 1) - 1;
  const focusStep = focusActive ? route?.steps[focusIndex] : undefined;
  const completeFocus = focusActive && route && focusIndex >= route.steps.length;
  const readingArea = focusStep?.section ?? sections?.find((section) => section.id === readingAreaId) ?? sections?.[0];
  const firstGateIndex = focusActive ? focusIndex : (readingArea ? route?.stepIndexByAnchor.get(readingArea.id) ?? 0 : 0);
  const nextGate = route?.steps.find((step, index) => index >= firstGateIndex && step.block.kind === 'gate-check');
  const nextGateCount = nextGate ? gateCounts.get(nextGate.anchor)! : 0;
  const nextGateLabel = nextGate ? redactSpoilers(route!.gates.get(nextGate.anchor)!.title, spoilerSafe) : null;
  const focusGatePending = Boolean(focusStep?.block.kind === 'gate-check' && gateCounts.get(focusStep.anchor));
  const pendingStepIds = useMemo(
    () => (focusStep && current ? getStepCompletionIds(focusStep, current.lookup.spheresById, isChecked) : EMPTY_IDS),
    [current, focusStep, isChecked],
  );

  useEffect(() => {
    if (focusStep && focusCursor?.chapterId !== activeChapterId) {
      setFocusCursor({ chapterId: activeChapterId, index: focusIndex });
    }
  }, [activeChapterId, focusCursor, focusIndex, focusStep]);

  const currentLabel = focusStep && current
    ? focusStepLabel(focusStep, current.lookup, bossesById, spoilerSafe)
    : readingArea ? areaTitle(readingArea, spoilerSafe) : title;

  useEffect(() => {
    if (isPrimer || current) updateCompanion({ currentLabel, nextCutoff: nextGateLabel });
  }, [current, currentLabel, isPrimer, nextGateLabel]);

  useEffect(() => {
    if (!sections?.length || focusActive) return;
    const articles = sections.flatMap((section) => {
      const node = document.getElementById(section.id);
      return node ? [node] : [];
    });
    if (!articles.length) return;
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
  }, [focusActive, sections]);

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
    const requestedStep = focusActive && anchorId ? route?.stepIndexByAnchor.get(anchorId) : undefined;
    if (requestedStep !== undefined && requestedStep !== focusIndex) {
      setFocusCursor({ chapterId: activeChapterId, index: requestedStep });
      return;
    }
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
  }, [activeChapterId, focusActive, focusIndex, isPrimer, jumpRequest, landing, loadFailed, onJumpHandled, route, sections, updatePreferences]);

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

  const chapterSpheres = SPHERE_IDS_BY_CHAPTER[activeChapterId] ?? EMPTY_IDS;
  const sphereIds = playstyle === '100%' ? chapterSpheres : chapterSpheres.filter((id) => STORY_KEY_SPHERE_SET.has(id));
  const spheresDone = sphereIds.filter(isChecked).length;
  const checkpointsDone = chapter?.checkpoints.filter((item) => isChecked(item.id)).length ?? 0;
  const intelTotal = playstyle === 'story' ? 0 : route?.intelIds.size ?? 0;
  let intelDone = 0;
  if (intelTotal && route) {
    for (const id of route.intelIds) if (isChecked(id)) intelDone += 1;
  }
  const total = sphereIds.length + (chapter?.checkpoints.length ?? 0) + intelTotal;
  const progress = total ? Math.floor((spheresDone + checkpointsDone + intelDone) * 100 / total) : 0;

  function land(chapterId: string, anchorId?: string, cutoff?: string) {
    setIndexOpen(false);
    setCutoffAnchor(cutoff);
    if (chapterId !== activeChapterId) setFocusCursor(undefined);
    setLanding({ chapterId, anchorId });
  }


  function moveFocus(index: number) {
    setFocusCursor({ chapterId: activeChapterId, index });
    setCutoffAnchor(undefined);
    setLanding({ chapterId: activeChapterId });
  }

  function advanceFocus(markStep: boolean) {
    if (!focusStep || !current || !route) return;
    if (markStep && pendingStepIds.length > 0) {
      setCheckedMany([...pendingStepIds], true);
    }
    let nextIndex = focusIndex + 1;
    // Skip finished checklist-only beats, but keep route directions, battles and cutoff warnings in order.
    for (; nextIndex < route.steps.length; nextIndex += 1) {
      const next = route.steps[nextIndex]!;
      if ((next.block.kind !== 'pickup' && next.block.kind !== 'milestone') ||
        next.start !== next.end || next.trackedIds.some((id) => !isChecked(id))) break;
    }
    if (nextIndex < route.steps.length || navIndex === NAV_IDS.length - 1) {
      moveFocus(nextIndex);
    } else {
      land(NAV_IDS[navIndex + 1]!);
    }
  }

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
      ? 'You can’t come back after leaving. Check for anything you missed before moving on.'
      : chapter.revisitable === 'always-post-ch11'
        ? 'You can return throughout Chapter 11 and after the credits.'
        : `You can return to some areas. ${redactSpoilers(chapter.revisitNote, spoilerSafe)}`
    : 'Can revisit later — Gran Pulse, all 64 missions, and the finale stay open.';

  return (
    <div className="walkthrough-route grid min-w-0 items-start gap-6 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-9">
      <aside ref={routeIndexRef} className="route-index sticky z-20 min-w-0 lg:z-auto" aria-label="Walkthrough navigation" onKeyDown={(event) => {
        if (event.key !== 'Escape' || !indexOpen) return;
        event.preventDefault();
        setIndexOpen(false);
        chapterMenuRef.current?.focus();
      }}>
        <div ref={mobileRailRef} className="ff13-nav-bar flex h-12 items-center gap-2 px-1.5 lg:hidden">
          <button ref={chapterMenuRef} type="button" className={`${ACTION_BUTTON} min-w-0 flex-1 justify-between text-left`} aria-expanded={indexOpen}
            aria-controls="route-navigation" onClick={() => setIndexOpen((open) => !open)}>
              <span className="min-w-0 truncate">{chapter ? `Ch. ${chapter.chapterNumber} · ` : ''}{focusActive ? 'Current step' : readingArea ? areaTitle(readingArea, spoilerSafe) : title}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-slate-500 dark:text-slate-400">Chapters <ChevronDown size={15} aria-hidden="true" /></span>
          </button>
          {cutoffAnchor && <button type="button" className={`${ACTION_BUTTON} shrink-0`} aria-label="Back to check" onClick={() => land(activeChapterId, cutoffAnchor)}><ArrowUpLeft size={15} aria-hidden="true" /> Back</button>}
        </div>
        <div id="route-navigation" className={`${indexOpen ? 'absolute inset-x-0 top-full mt-1' : 'hidden'} crystal-panel max-h-[58dvh] space-y-4 overflow-y-auto p-3 lg:static lg:block lg:max-h-none lg:overflow-visible`}>
          {cutoffAnchor && <button type="button" className={`${ACTION_BUTTON} hidden w-full lg:inline-flex`} onClick={() => land(activeChapterId, cutoffAnchor)}><ArrowUpLeft size={15} aria-hidden="true" /> Back to check</button>}
          <nav aria-label="Chapters" className="space-y-0.5">
            {NAV_IDS.map((id) => {
              const meta = CHAPTER_BY_ID.get(id);
              const selected = id === activeChapterId;
              return (
                <button key={id} type="button" aria-current={selected ? 'page' : undefined} onClick={() => land(id)}
                  className={`ff13-menu-row flex min-h-8 w-full items-center gap-1.5 rounded-[2px] px-2 py-1.5 text-left text-sm ${selected ? 'font-semibold text-sky-950 dark:text-sky-50' : 'text-[#283d57] hover:text-[#0f1c2e] dark:text-slate-300 dark:hover:text-sky-100'}`}>
                  <MenuCursor />
                  {meta ? <span className={`w-5 shrink-0 font-mono text-xs tabular-nums ${selected ? 'text-sky-700 dark:text-sky-300' : 'text-[#4a627d] dark:text-slate-400'}`}>{String(meta.chapterNumber).padStart(2, '0')}</span> : <GameIcon name="walkthrough" className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" />}
                  <span className="min-w-0 truncate">{meta ? chapterTitle(meta, spoilerSafe) : id === 'start-here' ? 'Before you start' : 'Postgame'}</span>
                </button>
              );
            })}
          </nav>
          {sections && <nav aria-label="Areas in this chapter" className="border-t border-[#b6cbe2]/80 pt-3 dark:border-sky-300/15">
            <h2 className="px-2 pb-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#4a627d] dark:text-sky-300/80">Areas in this chapter</h2>
            <ol className="space-y-0.5">
              {sections.map((section) => {
                const ids = playstyle === '100%'
                  ? route?.sphereIdsBySection.get(section.id) ?? EMPTY_IDS
                  : route?.sphereIdsBySection.get(section.id)?.filter((id) => STORY_KEY_SPHERE_SET.has(id)) ?? EMPTY_IDS;
                const selected = readingArea?.id === section.id;
                return <li key={section.id}><button type="button" onClick={() => land(activeChapterId, section.id)} aria-current={selected ? 'location' : undefined}
                  className={`ff13-menu-row flex min-h-8 w-full items-center justify-between gap-1.5 rounded-[2px] px-2 py-1.5 text-left text-xs ${selected ? 'font-semibold text-sky-950 dark:text-sky-50' : 'text-[#283d57] hover:text-[#0f1c2e] dark:text-slate-300 dark:hover:text-sky-100'}`}>
                  <span className="flex min-w-0 items-center gap-1.5">
                    <MenuCursor />
                    <span className="min-w-0">{areaTitle(section, spoilerSafe)}{section.optional && <span className="ml-1 text-[#4a627d] dark:text-slate-400">· Optional</span>}</span>
                  </span>
                  {ids.length > 0 && <span className="shrink-0 font-mono tabular-nums text-[#4a627d] dark:text-slate-400">{ids.filter(isChecked).length}/{ids.length}</span>}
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
              {isPrimer ? 'Getting started' : chapter ? `Chapter ${String(chapter.chapterNumber).padStart(2, '0')} of 13` : 'Postgame · Stage 10'}
            </span>
            <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-wide text-slate-950 dark:text-slate-50 sm:text-3xl">
              <GameIcon name="walkthrough" className="ff13-section-icon" />
              <span>{chapter ? <SpoilerText key={chapter.id} safe={chapter.safeTitle} real={chapter.realTitle} isSpoiler={chapter.isTitleSpoiler} spoilerSafe={spoilerSafe} /> : title}</span>
            </h2>
          </div>
          {!isPrimer && (
            <div className="flex flex-wrap items-end gap-2.5 border-b border-[var(--border-subtle)] pb-3.5" aria-label="Reading controls">
              <PlaystyleSelect playstyle={playstyle} />
              <button type="button" className={COMPANION_BUTTON} aria-pressed={focusMode} onClick={() => {
                if (!focusMode && readingArea && readingAreaId) {
                  const firstInArea = route?.stepIndexByAnchor.get(readingArea.id);
                  const step = route?.steps.findIndex((item, index) => index >= (firstInArea ?? 0) && item.section.id === readingArea.id && item.trackedIds.some((id) => !isChecked(id)));
                  if (step !== undefined && step >= 0) setFocusCursor({ chapterId: activeChapterId, index: step });
                } else {
                  setFocusCursor(undefined);
                }
                updateCompanion({ focusMode: !focusMode });
              }}>
                <Focus size={17} aria-hidden="true" /> Focus / Current Step {focusMode ? 'On' : 'Off'}
              </button>
              <button type="button" className={COMPANION_BUTTON} aria-pressed={keepAwake} aria-describedby="wake-lock-status" disabled={!wakeSupported} onClick={() => setKeepAwake((on) => !on)}>
                <Sun size={16} aria-hidden="true" /> Keep Screen Awake
              </button>
              <p
                id="wake-lock-status"
                className={
                  !wakeSupported || keepAwake
                    ? 'w-full text-xs text-slate-600 dark:text-slate-300'
                    : 'sr-only'
                }
                aria-live="polite"
              >
                {!wakeSupported ? 'This browser cannot keep the screen awake.' : wakeStatus === 'active' ? 'The screen stays awake while this tab is visible.' : wakeStatus === 'unavailable' ? 'Could not keep the screen awake. Turn this off and on to try again.' : wakeStatus === 'pending' ? 'Keeping the screen awake…' : 'Your screen can sleep as usual.'}
              </p>
            </div>
          )}
          {focusActive && current && (
            <aside className={`${!nextGate ? 'callout-info' : nextGateCount === 0 ? 'callout-success' : 'callout-warn'} flex flex-wrap items-center justify-between gap-2 text-sm`} aria-live="polite">
              <div className="min-w-0 space-y-0.5">
                <p className="ff13-eyebrow">Next Missable Cutoff</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {nextGate ? `${nextGateLabel} · ${nextGateCount === 0 ? 'Safe to Advance' : `${nextGateCount} remaining`}` : 'None ahead in this chapter.'}
                </p>
              </div>
              {nextGate && <button type="button" className={COMPANION_BUTTON} onClick={() => land(activeChapterId, nextGate.anchor)}>Review cutoff <ChevronRight size={16} aria-hidden="true" /></button>}
            </aside>
          )}
          {isPrimer ? (
            <div className="crystal-panel space-y-4 p-4 sm:p-5">
              <ChapterSceneBanner
                chapterId="start-here"
                eyebrow="GETTING STARTED"
                caption="Before You Start"
                compact
              />
              <button type="button" className="crystal-btn-primary inline-flex h-10 items-center gap-1.5 px-4 text-xs" onClick={() => land('ch-01')}>
                Begin Chapter 1 <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          ) : !focusActive ? (
            <>
              <div className="crystal-panel space-y-4 p-4 sm:p-5">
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
                  {crystariumCap && (
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Crystarium stages</dt>
                      <dd className="mt-0.5 text-slate-800 dark:text-slate-200">{redactSpoilers(crystariumCap, spoilerSafe)}</dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Return</dt>
                    <dd className="mt-0.5 max-w-prose text-slate-800 dark:text-slate-200">{returnText}</dd>
                  </div>
                </dl>
                {current && total > 0 && (
                  <div className="space-y-2 border-t border-[#b6cbe2]/80 pt-4 dark:border-sky-300/15">
                    <p className="font-mono text-xs tabular-nums text-[#4a627d] dark:text-sky-200/80">
                      <strong className="font-normal text-[#0f1c2e] dark:text-sky-100">{progress}% COMPLETE</strong>
                      {sphereIds.length > 0 && ` · ${spheresDone}/${sphereIds.length} ${playstyle === '100%' ? 'treasures' : 'key treasures'}`}
                      {intelTotal > 0 && ` · ${intelDone}/${intelTotal} enemies`}
                      {chapter && ` · ${checkpointsDone}/${chapter.checkpoints.length} goals`}
                    </p>
                    <AtbProgressBar percent={progress} size="sm" />
                  </div>
                )}
                {sections && sections.length > 0 && (
                  <nav
                    aria-label="Jump to area"
                    className="space-y-2 border-t border-[#b6cbe2]/80 pt-3.5 dark:border-sky-300/15"
                  >
                    <span className="block font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a627d] dark:text-sky-300/80">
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
                            onClick={() => land(activeChapterId, section.id)}
                            aria-current={selected ? 'location' : undefined}
                            className={`inline-flex max-w-full items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-left text-xs font-medium transition-colors ${
                              selected
                                ? 'border-sky-700/60 bg-sky-600/12 text-sky-950 dark:border-sky-400/60 dark:bg-sky-400/15 dark:text-sky-100'
                                : 'border-[#b6cbe2] bg-[#f5f9fe] text-[#283d57] hover:border-sky-600/60 hover:bg-sky-50 hover:text-[#0f1c2e] dark:border-sky-300/20 dark:bg-[#060b14]/70 dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:bg-sky-950/70 dark:hover:text-sky-100'
                            }`}
                          >
                            <span className="shrink-0 font-mono text-[11px] tabular-nums text-sky-800 dark:text-sky-300">
                              {String(section.order).padStart(2, '0')}
                            </span>
                            <span className="truncate">{label}</span>
                            {section.optional && (
                              <span className="shrink-0 text-[11px] text-[#4a627d] dark:text-slate-400">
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
                          <RecoveryBadge status={banner.recovery} />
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
                {incompleteArea && <button type="button" className={ACTION_BUTTON} onClick={() => land(activeChapterId, incompleteArea)}><ArrowDownRight size={16} aria-hidden="true" /> Jump to next item</button>}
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
                <div className="crystal-tile mt-3 space-y-3 p-4">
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
          ) : current && route && (
            <div className="crystal-tile space-y-1.5 p-3.5" aria-live="polite">
              <p className="ff13-eyebrow">{completeFocus ? 'End of route' : `Current step ${focusIndex + 1} of ${route.steps.length}`}</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{completeFocus ? 'End of this route. Use Prev to review the last step.' : currentLabel}</p>
              {total > 0 && <p className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">{spheresDone + checkpointsDone + intelDone}/{total} chapter checks · {progress}%</p>}
            </div>
          )}
        </section>

        {isPrimer ? <div className="max-w-4xl space-y-4">
          {START_HERE_CARDS.map((card) => <article key={card.id} id={card.id} className="route-anchor crystal-panel p-5 text-[15px] leading-relaxed text-[#283d57] dark:text-slate-300 sm:p-6">
            <span className="ff13-eyebrow">{card.badge}</span>
            <h3 className="mt-1 font-display text-xl font-semibold tracking-wide text-slate-950 dark:text-slate-50">{card.title}</h3>
            <p className="my-2.5 max-w-prose">{card.summary}</p>
            <ul className="max-w-prose list-disc space-y-1.5 pl-5">{card.bullets.map((bullet) => <li key={bullet}>{redactSpoilers(bullet, spoilerSafe)}</li>)}</ul>
          </article>)}
        </div> : current && route ? <div>
          {(focusActive ? (focusStep ? [focusStep.section] : []) : current.sections).map((section) => <WalkthroughSectionCard key={focusStep?.anchor ?? section.id} section={section}
            chapterNumber={chapter?.chapterNumber} playstyle={playstyle} focusStep={focusStep}
            spoilerSafe={spoilerSafe} hideCompleted={!focusActive && hideCompleted} missablesOnly={!focusActive && missablesOnly}
            revealedTracker={(jumpRequest ?? landing)?.anchorId ?? revealedTracker}
            bookmarked={section.id === bookmarkedSectionId}
            onBookmark={() => updatePreferences({ bookmarkedSectionId: section.id === bookmarkedSectionId ? undefined : section.id })}
            {...current.lookup} gates={route.gates}
            checkpointsById={checkpointsById} bossesById={bossesById}
            isChecked={isChecked} onTrackerChange={changeTracker} onTrackerBlur={releaseTracker}
            onToggleGear={toggleChecked}
            onMissionClearChange={changeMissionClear} onMissionFiveStarChange={changeMissionFiveStar}
            onJump={(id, cutoff) => land(activeChapterId, id, cutoff)} />)}
        </div> : loadFailed === activeChapterId ? (
          <div role="alert" className="callout-danger max-w-prose space-y-2.5 text-sm">
            <p className="text-slate-900 dark:text-slate-100">Could not load this chapter. Your saved progress is unchanged.</p>
            <button type="button" className={ACTION_BUTTON} onClick={() => window.location.reload()}>Reload guide</button>
          </div>
        ) : (
          <p role="status" className="flex items-center gap-2 py-4 text-sm text-slate-600 dark:text-slate-400"><GameIcon name="walkthrough" className="h-4 w-4 text-sky-700 dark:text-sky-300" /> Opening chapter…</p>
        )}

        {focusActive && route ? (
          <nav aria-label="Focus step navigation" className="crystal-panel sticky bottom-0 z-10 flex max-w-4xl flex-wrap items-center justify-between gap-2 p-2">
            <button type="button" className={COMPANION_BUTTON} disabled={focusIndex <= 0} onClick={() => moveFocus(focusIndex - 1)}>← Prev</button>
            {focusStep && (focusGatePending ? (
              <button type="button" className={COMPANION_BUTTON} onClick={() => advanceFocus(false)}>Continue with items unchecked →</button>
            ) : (
              <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
                {pendingStepIds.length > 0 && (
                  <button type="button" className={COMPANION_BUTTON} onClick={() => advanceFocus(false)}>
                    Skip / Next →
                  </button>
                )}
                <button type="button" className="crystal-btn-primary min-h-11 flex-1 px-3 text-sm sm:flex-none" onClick={() => advanceFocus(true)}>
                  Complete Step &amp; Advance →
                </button>
              </div>
            ))}
            {focusStep && (focusStep.block.kind === 'pickup' || focusStep.block.kind === 'milestone') && (
              <p className="w-full text-xs text-slate-600 dark:text-slate-300">
                {pendingStepIds.length > 0
                  ? 'Use Skip / Next to leave items open for the cutoff check, or Complete Step & Advance to check them off.'
                  : 'Log scans, optional rewards and mission ratings using their own checkboxes.'}
              </p>
            )}
          </nav>
        ) : !focusActive && (
          <nav aria-label="Previous and next chapter" className="flex max-w-4xl flex-wrap justify-between gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
            {navIndex > 0 && <button type="button" className={ACTION_BUTTON} onClick={() => land(NAV_IDS[navIndex - 1]!)}><ChevronLeft size={16} aria-hidden="true" /> {navIndex === 1 ? 'Before you start' : 'Previous chapter'}</button>}
            {navIndex < NAV_IDS.length - 1 && <button type="button" className={ACTION_BUTTON} onClick={() => land(NAV_IDS[navIndex + 1]!)}>{isPrimer ? 'Chapter 1' : navIndex === NAV_IDS.length - 2 ? 'Postgame' : 'Next chapter'} <ChevronRight size={16} aria-hidden="true" /></button>}
          </nav>
        )}
      </div>
    </div>
  );
}
