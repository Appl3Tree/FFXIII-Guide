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
  CiethMission,
  EnemyIntelEntry,
  TreasureSphereEntry,
  WalkthroughAreaSection,
  WalkthroughChapter,
  WalkthroughReference,
  WeaponFamily,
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
  onJumpHandled: (nonce: number) => void;
  onReference: (reference: WalkthroughReference, fromId: string) => void;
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
    { WEAPON_FAMILIES, ACCESSORY_CHAINS },
    { CIETH_MISSIONS },
    { ACHIEVEMENTS },
  ]) => ({
    spheresById: new Map(TREASURE_SPHERES.map((sphere) => [sphere.id, sphere])),
    intelById: new Map(ENEMY_INTEL.map((enemy) => [enemy.id, enemy])),
    analectsById: new Map(ANALECTS.map((entry) => [entry.id, entry])),
    analectsByMission: new Map(ANALECTS.flatMap((entry) => entry.linkedMissionNumber ? [[entry.linkedMissionNumber, entry.id] as const] : [])),
    weaponsById: new Map(WEAPON_FAMILIES.map((weapon) => [weapon.id, weapon])),
    accessoriesById: buildAccessoryLookup(ACCESSORY_CHAINS),
    missionsByNumber: new Map(CIETH_MISSIONS.map((mission) => [mission.number, mission])),
    achievementsById: new Map(ACHIEVEMENTS.map((entry) => [entry.id, entry])),
  }));
}
const chapterTitle = (chapter: WalkthroughChapter, safe: boolean) => safe && chapter.isTitleSpoiler ? chapter.safeTitle : chapter.realTitle;
const areaTitle = (section: WalkthroughAreaSection, safe: boolean) => safe && section.safeTitle ? section.safeTitle : redactSpoilers(section.title, safe);
const TEXT_BUTTON = 'inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-cyan-500/30 px-3 text-sm font-semibold text-cyan-900 hover:bg-cyan-500/10 dark:text-cyan-100';

export function WalkthroughView({ jumpRequest, onJumpHandled, onReference, missablesOnly, setMissablesOnly }: WalkthroughViewProps) {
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
  const title = isPrimer ? 'Before you play' : chapter ? chapterTitle(chapter, spoilerSafe) : 'Postgame';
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

  return (
    <div className="walkthrough-route grid min-w-0 items-start gap-4 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-7">
      <aside ref={routeIndexRef} className="route-index sticky z-20 min-w-0 lg:z-auto" aria-label="Walkthrough navigation" onKeyDown={(event) => {
        if (event.key !== 'Escape' || !indexOpen) return;
        event.preventDefault();
        setIndexOpen(false);
        chapterMenuRef.current?.focus();
      }}>
        <div ref={mobileRailRef} className="flex h-12 items-center gap-1.5 bg-slate-50 dark:bg-cocoon-950 lg:hidden">
          <button ref={chapterMenuRef} type="button" className={`${TEXT_BUTTON} min-w-0 flex-1 justify-between text-left`} aria-expanded={indexOpen}
            aria-controls="route-navigation" onClick={() => setIndexOpen((open) => !open)}>
            <span className="min-w-0 truncate">{chapter ? `Ch. ${chapter.chapterNumber} · ` : ''}{readingArea ? areaTitle(readingArea, spoilerSafe) : title}</span>
            <span className="inline-flex shrink-0 items-center gap-1">Chapters <ChevronDown size={16} aria-hidden="true" /></span>
          </button>
          {cutoffAnchor && <button type="button" className={`${TEXT_BUTTON} shrink-0`} aria-label="Back to cutoff check" onClick={() => jumpHere(cutoffAnchor)}><ArrowUpLeft size={15} aria-hidden="true" /> Cutoff</button>}
        </div>
        <div id="route-navigation" className={`${indexOpen ? 'absolute inset-x-0 top-full shadow-xl' : 'hidden'} max-h-[55dvh] space-y-3 overflow-y-auto rounded-xl border border-cyan-500/25 bg-slate-50 p-2.5 dark:bg-cocoon-950 lg:static lg:block lg:max-h-none lg:overflow-visible lg:bg-transparent lg:shadow-none`}>
          {cutoffAnchor && <button type="button" className={`${TEXT_BUTTON} hidden w-full lg:inline-flex`} onClick={() => jumpHere(cutoffAnchor)}><ArrowUpLeft size={15} aria-hidden="true" /> Back to cutoff check</button>}
          <nav aria-label="Chapters" className="space-y-0.5">
            {NAV_IDS.map((id) => {
              const meta = CHAPTER_BY_ID.get(id);
              const selected = id === activeChapterId;
              return (
                <button key={id} type="button" aria-current={selected ? 'page' : undefined} onClick={() => land(id)}
                  className={`flex min-h-8 w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm ${selected ? 'bg-cyan-500/15 font-semibold text-cyan-950 dark:text-cyan-100' : 'text-slate-700 hover:bg-cyan-500/10 dark:text-slate-300'}`}>
                  {meta ? <span className="w-5 shrink-0 font-mono text-xs tabular-nums">{String(meta.chapterNumber).padStart(2, '0')}</span> : <BookOpen size={14} className="shrink-0" aria-hidden="true" />}
                  <span>{meta ? chapterTitle(meta, spoilerSafe) : id === 'start-here' ? 'Before you play' : 'Postgame'}</span>
                </button>
              );
            })}
          </nav>
          {sections && <nav aria-label="Areas in this chapter" className="border-t border-cyan-500/20 pt-2">
            <h2 className="px-2 pb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">Jump to area</h2>
            <ol>
              {sections.map((section) => {
                const ids = route?.sphereIdsBySection.get(section.id) ?? EMPTY_IDS;
                const selected = readingArea?.id === section.id;
                return <li key={section.id}><button type="button" onClick={() => jumpHere(section.id)} aria-current={selected ? 'location' : undefined}
                  className={`flex min-h-8 w-full items-baseline justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs ${selected ? 'bg-cyan-500/15 font-semibold' : 'hover:bg-cyan-500/10'}`}>
                  <span>{areaTitle(section, spoilerSafe)}{section.optional && <span className="ml-1 text-slate-700 dark:text-slate-300">· Optional</span>}</span>
                  {ids.length > 0 && <span className="shrink-0 font-mono text-slate-600 dark:text-slate-400">{ids.filter(isChecked).length}/{ids.length}</span>}
                </button></li>;
              })}
            </ol>
          </nav>}
        </div>
      </aside>

      <div className="min-w-0 space-y-4">
        <section ref={headerRef} className="route-anchor max-w-[82ch] space-y-2.5 focus:outline-none">
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-200">
              {isPrimer ? 'Playthrough setup' : chapter ? `Chapter ${chapter.chapterNumber} of 13` : 'Clear save'}
            </p>
            <h2 className="font-display text-2xl font-bold leading-tight text-slate-950 dark:text-cyan-50 sm:text-3xl">
              {chapter ? <SpoilerText key={chapter.id} safe={chapter.safeTitle} real={chapter.realTitle} isSpoiler={chapter.isTitleSpoiler} spoilerSafe={spoilerSafe} /> : title}
            </h2>
          </div>
          {isPrimer ? (
            <button type="button" className={TEXT_BUTTON} onClick={() => land('ch-01')}>Begin Chapter 1 <ChevronRight size={16} aria-hidden="true" /></button>
          ) : (
            <>
              <div className="crystal-panel max-w-[82ch] space-y-2.5 rounded-xl p-3.5 text-sm sm:p-4">
                <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                  {chapter
                    ? redactSpoilers(chapter.overview, spoilerSafe)
                    : 'Load your Clear Game save (Stage 10 opens at the Narthex), then follow Phases 1–6 in order for Growth Egg, Waystones & Palings, Titan’s Trials, the Cie’th Stone Circle, farming, Treasure Hunter, and Superstar.'}
                </p>
                <div className="grid gap-1.5 border-t border-cyan-500/20 pt-2 text-xs text-slate-700 dark:text-slate-300 sm:grid-cols-2">
                  {chapter && (
                    <p>
                      <strong className="text-slate-900 dark:text-cyan-100">Party:</strong>{' '}
                      {chapter.leadPartyReal ? (
                        <SpoilerText safe={chapter.leadPartySafe} real={chapter.leadPartyReal} spoilerSafe={spoilerSafe} />
                      ) : (
                        redactSpoilers(chapter.leadPartySafe, spoilerSafe)
                      )}
                    </p>
                  )}
                  <p>
                    <strong className="text-slate-900 dark:text-cyan-100">Crystarium:</strong>{' '}
                    {chapter ? redactSpoilers(chapter.crystariumCap, spoilerSafe) : 'Stage 10 (all 6 roles open)'}
                  </p>
                  <p className="sm:col-span-2">
                    <strong className="text-slate-900 dark:text-cyan-100">Revisit rule:</strong>{' '}
                    {chapter
                      ? (chapter.revisitable === 'never' ? 'One-way chapter — clear every cutoff before moving on.' : redactSpoilers(chapter.revisitNote, spoilerSafe))
                      : 'All Gran Pulse areas, missions, and the Narthex finale replay stay open; watch the Circle 7/7 Steppe evolution decision in Phase 5.'}
                  </p>
                </div>
                {current && total > 0 && (
                  <div className="space-y-1 border-t border-cyan-500/20 pt-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                      <span>
                        <strong>{progress}%</strong> route checks · {spheresDone}/{sphereIds.length} spheres · {intelDone}/{route?.intelIds.size ?? 0} Intel · {checkpointsDone}/{chapter?.checkpoints.length ?? 0} milestones
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-cyan-950/15 dark:bg-cyan-950/70" aria-hidden="true">
                      <div className="h-full rounded-full bg-cyan-600 transition-all dark:bg-cyan-400" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                )}
                {chapter && chapter.ponrBanners.length > 0 && (
                  <details className="border-t border-amber-500/25 pt-2 text-xs">
                    <summary className="w-fit cursor-pointer font-semibold text-amber-900 dark:text-amber-200">
                      Chapter {chapter.chapterNumber} cutoffs at a glance ({chapter.ponrBanners.length})
                    </summary>
                    <div className="mt-2 space-y-2">
                      {chapter.ponrBanners.map((banner) => (
                        <div key={banner.id} className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-2.5 text-slate-900 dark:text-slate-100">
                          <p className="font-semibold text-amber-950 dark:text-amber-200">{redactSpoilers(banner.title, spoilerSafe)}</p>
                          <p className="mt-0.5 text-slate-700 dark:text-slate-300"><strong>Trigger:</strong> {redactSpoilers(banner.when, spoilerSafe)} — {redactSpoilers(banner.consequence, spoilerSafe)}</p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-800 dark:text-slate-200">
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
              <div className="flex flex-wrap gap-2">
                {bookmarkChapter && <button type="button" className={TEXT_BUTTON} onClick={() => land(bookmarkChapter, bookmarkedSectionId)}><Bookmark size={15} aria-hidden="true" /> Resume saved area</button>}
                {incompleteArea && <button type="button" className={TEXT_BUTTON} onClick={() => jumpHere(incompleteArea)}><ArrowDownRight size={16} aria-hidden="true" /> First area with unchecked items</button>}
              </div>
              <details className="text-sm">
                <summary className="w-fit cursor-pointer font-semibold text-cyan-900 dark:text-cyan-100">Filters &amp; chapter notes{(missablesOnly || hideCompleted) && <span className="ml-2 text-xs">· {missablesOnly && hideCompleted ? 'Unchecked missables' : missablesOnly ? 'Missables only' : 'Hide checked'}</span>}</summary>
                <div className="mt-2 max-w-[82ch] space-y-3 rounded-lg border border-cyan-500/25 p-3">
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <label className="flex min-h-8 cursor-pointer items-center gap-2"><input type="checkbox" checked={hideCompleted} onChange={(event) => { setRevealedTracker(undefined); updatePreferences({ hideCompleted: event.target.checked }); }} className="size-4 accent-cyan-700" /> Hide checked items</label>
                    <label className="flex min-h-8 cursor-pointer items-center gap-2"><input type="checkbox" checked={missablesOnly} onChange={(event) => { setRevealedTracker(undefined); setMissablesOnly(event.target.checked); }} className="size-4 accent-cyan-700" /> Missable checkboxes only</label>
                  </div>
                  <ScratchpadBox key={activeChapterId} noteKey={activeChapterId} value={state.notes[activeChapterId] ?? ''} onChange={setNote} title={chapter ? `Chapter ${chapter.chapterNumber} notes` : 'Postgame notes'} />
                </div>
              </details>
            </>
          )}
        </section>

        {isPrimer ? <div className="max-w-[76ch] space-y-4">
          {START_HERE_CARDS.map((card) => <article key={card.id} id={card.id} className="route-anchor border-t border-cyan-500/25 pt-4 text-sm leading-relaxed">
            <span className="text-xs font-semibold text-cyan-800 dark:text-cyan-200">{card.badge}</span>
            <h3 className="font-display text-xl font-bold">{card.title}</h3>
            <p className="my-2">{card.summary}</p>
            <ul className="list-disc space-y-1 pl-5">{card.bullets.map((bullet) => <li key={bullet}>{redactSpoilers(bullet, spoilerSafe)}</li>)}</ul>
          </article>)}
        </div> : current && route ? <div className="space-y-2">
          {current.sections.map((section) => <WalkthroughSectionCard key={section.id} section={section}
            chapterNumber={chapter?.chapterNumber}
            spoilerSafe={spoilerSafe} hideCompleted={hideCompleted} missablesOnly={missablesOnly}
            revealedTracker={(jumpRequest ?? landing)?.anchorId ?? revealedTracker}
            bookmarked={section.id === bookmarkedSectionId}
            onBookmark={() => updatePreferences({ bookmarkedSectionId: section.id === bookmarkedSectionId ? undefined : section.id })}
            {...current.lookup} targetsByGate={route.targetsByGate}
            checkpointsById={checkpointsById} bossesById={bossesById}
            isChecked={isChecked} onTrackerChange={changeTracker} onTrackerBlur={releaseTracker}
            onMissionClearChange={changeMissionClear} onMissionFiveStarChange={changeMissionFiveStar}
            onJump={jumpHere} onReference={onReference} />)}
        </div> : loadFailed === activeChapterId ? (
          <div role="alert" className="space-y-2 rounded-xl border border-rose-500/40 p-4">
            <p>Could not load this chapter. Your saved progress is unchanged.</p>
            <button type="button" className={TEXT_BUTTON} onClick={() => window.location.reload()}>Reload guide</button>
          </div>
        ) : (
          <p role="status" className="flex items-center gap-2 py-4 text-sm text-slate-700 dark:text-slate-300"><Compass size={16} aria-hidden="true" /> Opening chapter…</p>
        )}

        <nav aria-label="Previous and next chapter" className="flex flex-wrap justify-between gap-2 border-t border-cyan-500/20 pt-3">
          {navIndex > 0 && <button type="button" className={TEXT_BUTTON} onClick={() => land(NAV_IDS[navIndex - 1]!)}><ChevronLeft size={16} aria-hidden="true" /> {navIndex === 1 ? 'Before you play' : 'Previous chapter'}</button>}
          {navIndex < NAV_IDS.length - 1 && <button type="button" className={TEXT_BUTTON} onClick={() => land(NAV_IDS[navIndex + 1]!)}>{isPrimer ? 'Chapter 1' : navIndex === NAV_IDS.length - 2 ? 'Postgame' : 'Next chapter'} <ChevronRight size={16} aria-hidden="true" /></button>}
        </nav>
      </div>
    </div>
  );
}
