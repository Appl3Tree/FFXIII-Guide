import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Cloud,
  Download,
  Eye,
  EyeOff,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { LcieCrest } from './components/svg/LcieCrest';
import { ProgressRing } from './components/ui/ProgressRing';
import type { AchievementJumpRequest } from './components/views/AchievementsView';
import type { CombatPlan, CrystariumJumpRequest } from './components/views/CrystariumView';
import type { DatalogJumpRequest } from './components/views/DatalogView';
import type { ItemsCatalogJump } from './components/views/ItemsCatalogView';
import { JourneyView } from './components/views/JourneyView';
import type { MissionJumpRequest } from './components/views/MissionsView';
import type { TreasureJumpRequest } from './components/views/TreasureHunterView';
import type { WalkthroughJumpRequest } from './components/views/WalkthroughView';
import { getProgressSummary } from './data/progressIds';
import { useGuideProgress } from './hooks/useGuideProgress';
import type {
  ActiveView,
  ReferenceTab,
  SearchResultItem,
  WalkthroughReference,
} from './types/guide';

// Lazy-load modals so search.ts, labels.ts, datalog.ts, treasureSpheres.ts, and heavy datasets stay OUT of the initial entry chunk
const CommandPalette = lazy(() =>
  import('./components/ui/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);
const AuthSyncModal = lazy(() =>
  import('./components/ui/AuthSyncModal').then((m) => ({ default: m.AuthSyncModal })),
);
const BackupModal = lazy(() =>
  import('./components/ui/BackupModal').then((m) => ({ default: m.BackupModal })),
);
const SyncConflictModal = lazy(() =>
  import('./components/ui/SyncConflictModal').then((m) => ({ default: m.SyncConflictModal })),
);

// Code-split non-default views for snappy initial load
const WalkthroughView = lazy(() =>
  import('./components/views/WalkthroughView').then((m) => ({
    default: m.WalkthroughView,
  })),
);
const MissablesView = lazy(() =>
  import('./components/views/MissablesView').then((m) => ({
    default: m.MissablesView,
  })),
);
const TreasureHunterView = lazy(() =>
  import('./components/views/TreasureHunterView').then((m) => ({
    default: m.TreasureHunterView,
  })),
);
const MissionsView = lazy(() =>
  import('./components/views/MissionsView').then((m) => ({ default: m.MissionsView })),
);
const CrystariumView = lazy(() =>
  import('./components/views/CrystariumView').then((m) => ({ default: m.CrystariumView })),
);
const ReferenceView = lazy(() =>
  import('./components/views/ReferenceView').then((m) => ({ default: m.ReferenceView })),
);

const NAV_TABS: {
  id: ActiveView;
  label: string;
}[] = [
  { id: 'journey', label: 'Journey' },
  { id: 'walkthrough', label: 'Walkthrough' },
  { id: 'missables', label: 'Missables' },
  { id: 'treasure-hunter', label: 'Treasure Hunter' },
  { id: 'missions', label: 'Hunts' },
  { id: 'crystarium', label: 'Paradigms' },
  { id: 'reference', label: 'Reference' },
];

function isReferenceView(view: ActiveView): boolean {
  return (
    view === 'reference' ||
    view === 'datalog' ||
    view === 'items' ||
    view === 'achievements' ||
    view === 'platforms'
  );
}

function toReferenceTab(view: ActiveView): ReferenceTab {
  if (view === 'items') return 'items';
  if (view === 'achievements') return 'trophies';
  if (view === 'platforms') return 'farming';
  return 'bestiary';
}

type ReferenceOrigin =
  | { view: 'walkthrough'; chapterId: string; anchorId: string }
  | { view: 'crystarium'; anchorId: string };

export function App() {
  const { state, user, firebaseEnabled, syncStatus, conflict, updatePreferences } =
    useGuideProgress();
  const [activeView, setActiveView] = useState<ActiveView>('journey');
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [walkthroughJump, setWalkthroughJump] = useState<WalkthroughJumpRequest | null>(null);
  const [treasureJump, setTreasureJump] = useState<TreasureJumpRequest | null>(null);
  const [missionJump, setMissionJump] = useState<MissionJumpRequest | null>(null);
  const [datalogJump, setDatalogJump] = useState<DatalogJumpRequest | null>(null);
  const [itemsJump, setItemsJump] = useState<ItemsCatalogJump | null>(null);
  const [crystariumJump, setCrystariumJump] = useState<CrystariumJumpRequest | null>(null);
  const [achievementJump, setAchievementJump] = useState<AchievementJumpRequest | null>(null);
  const [returnTarget, setReturnTarget] = useState<ReferenceOrigin | null>(null);
  const [combatPlan, updateCombatPlan] = useState<CombatPlan>({});
  const [routeMissablesOnly, setRouteMissablesOnly] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const scrollTopOnSwitchRef = useRef(false);

  useLayoutEffect(() => {
    if (!scrollTopOnSwitchRef.current) return;
    scrollTopOnSwitchRef.current = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeView]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const activeBtn = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (!activeBtn) return;
    const left = activeBtn.offsetLeft;
    const right = left + activeBtn.offsetWidth;
    if (left < nav.scrollLeft) {
      nav.scrollLeft = Math.max(0, left - 12);
    } else if (right > nav.scrollLeft + nav.clientWidth) {
      nav.scrollLeft = right - nav.clientWidth + 12;
    }
  }, [activeView]);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const syncHeight = () => {
      document.documentElement.style.setProperty(
        '--guide-header-h',
        `${Math.ceil(el.getBoundingClientRect().height)}px`,
      );
    };
    syncHeight();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncHeight) : null;
    ro?.observe(el);
    window.addEventListener('resize', syncHeight);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncHeight);
    };
  }, []);

  const clearAllJumps = useCallback(() => {
    setWalkthroughJump(null);
    setTreasureJump(null);
    setMissionJump(null);
    setDatalogJump(null);
    setItemsJump(null);
    setCrystariumJump(null);
    setAchievementJump(null);
  }, []);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const jumpNonceRef = useRef(0);

  const summary = useMemo(() => getProgressSummary(state.checked), [state.checked]);
  const spoilerSafe = state.preferences.spoilerSafe;
  const theme = state.preferences.theme;
  const overallPct =
    summary.overallPercent >= 100 ? 100 : Math.floor(Math.max(0, summary.overallPercent));

  const nextNonce = () => {
    jumpNonceRef.current += 1;
    return jumpNonceRef.current;
  };

  // Global Ctrl/Cmd+K shortcut — disabled while mandatory sync conflict is active, closes other modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (conflict) return;
        e.preventDefault();
        setAuthOpen(false);
        setBackupOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict]);

  const jumpToTreasureId = useCallback((treasureId: string) => {
    const subTab: TreasureJumpRequest['subTab'] = treasureId.startsWith('acc-')
      ? 'accessories'
      : treasureId.startsWith('cat-') || treasureId.startsWith('bhakti-')
        ? 'catalysts'
        : 'weapons';
    setActiveView('treasure-hunter');
    setTreasureJump({ subTab, anchorId: treasureId, nonce: nextNonce() });
  }, []);

  const jumpToMissionNum = useCallback((num: number) => {
    setActiveView('missions');
    setMissionJump({ missionNumber: num, nonce: nextNonce() });
  }, []);

  const jumpToAchievementId = useCallback((achievementId: string) => {
    setActiveView('achievements');
    setAchievementJump({ achievementId, nonce: nextNonce() });
  }, []);

  const finishItemsJump = useCallback((nonce: number) => {
    setItemsJump((prev) => (prev?.nonce === nonce ? null : prev));
  }, []);

  const jumpToIntelId = useCallback(
    (enemyId: string) => {
      clearAllJumps();
      setActiveView('datalog');
      setDatalogJump({ anchorId: enemyId, nonce: nextNonce() });
    },
    [clearAllJumps],
  );

  const handleWalkthroughReference = useCallback(
    (reference: WalkthroughReference, fromId: string) => {
      clearAllJumps();
      setReturnTarget({
        view: 'walkthrough',
        chapterId: state.preferences.activeChapterId,
        anchorId: fromId,
      });
      if (reference.kind === 'mission') {
        jumpToMissionNum(reference.number);
      } else if (reference.kind === 'treasure') {
        jumpToTreasureId(reference.id);
      } else if (reference.kind === 'achievement') {
        jumpToAchievementId(reference.id);
      } else {
        setActiveView('datalog');
        setDatalogJump({ anchorId: reference.id, nonce: nextNonce() });
      }
    },
    [
      clearAllJumps,
      jumpToAchievementId,
      jumpToMissionNum,
      jumpToTreasureId,
      state.preferences.activeChapterId,
    ],
  );

  const handleCombatReference = useCallback(
    (treasureId: string, fromId: string) => {
      clearAllJumps();
      setReturnTarget({ view: 'crystarium', anchorId: fromId });
      jumpToTreasureId(treasureId);
    },
    [clearAllJumps, jumpToTreasureId],
  );

  const returnToReferenceOrigin = useCallback(() => {
    if (!returnTarget) return;
    clearAllJumps();
    setReturnTarget(null);
    setActiveView(returnTarget.view);
    const { anchorId } = returnTarget;
    if (returnTarget.view === 'walkthrough') {
      setWalkthroughJump({ chapterId: returnTarget.chapterId, anchorId, nonce: nextNonce() });
    } else {
      setCrystariumJump({ anchorId, nonce: nextNonce() });
    }
  }, [clearAllJumps, returnTarget]);

  const handleWalkthroughJump = useCallback((nonce: number) => {
    setWalkthroughJump((prev) => (prev?.nonce === nonce ? null : prev));
  }, []);

  const handleSelectSearchResult = useCallback(
    (item: SearchResultItem) => {
      clearAllJumps();
      if (item.targetView === 'walkthrough') {
        setReturnTarget(null);
        const chapterId = item.targetChapterId ?? state.preferences.activeChapterId;
        updatePreferences({ activeChapterId: chapterId });
        setActiveView('walkthrough');
        setWalkthroughJump({
          chapterId,
          anchorId: item.targetAnchorId,
          nonce: nextNonce(),
        });
        return;
      }
      if (item.targetView === 'treasure-hunter') {
        setActiveView('treasure-hunter');
        setTreasureJump({
          subTab: item.targetSubTab ?? 'accessories',
          anchorId: item.targetAnchorId,
          nonce: nextNonce(),
        });
        return;
      }
      if (item.targetView === 'missions' && item.targetAnchorId) {
        const parsed = Number(item.targetAnchorId);
        if (!Number.isNaN(parsed)) {
          jumpToMissionNum(parsed);
          return;
        }
      }
      if (item.targetView === 'datalog' && item.targetAnchorId) {
        setActiveView('datalog');
        setDatalogJump({ anchorId: item.targetAnchorId, nonce: nextNonce() });
        return;
      }
      if (item.targetView === 'items' && item.targetAnchorId) {
        setActiveView('items');
        setItemsJump({
          anchorId: item.targetAnchorId,
          tab: item.targetItemsTab,
          nonce: nextNonce(),
        });
        return;
      }
      if (item.targetView === 'crystarium' && item.targetAnchorId) {
        setActiveView('crystarium');
        setCrystariumJump({ anchorId: item.targetAnchorId, nonce: nextNonce() });
        return;
      }
      if (item.targetView === 'achievements' && item.targetAnchorId) {
        jumpToAchievementId(item.targetAnchorId);
        return;
      }
      setActiveView(item.targetView);
    },
    [
      clearAllJumps,
      jumpToAchievementId,
      jumpToMissionNum,
      state.preferences.activeChapterId,
      updatePreferences,
    ],
  );

  const syncLabel = !firebaseEnabled
    ? 'Save & Sync'
    : !user
      ? 'Sign in'
      : syncStatus === 'saving'
        ? 'Saving…'
        : syncStatus === 'loading-cloud'
          ? 'Loading…'
          : syncStatus === 'conflict'
            ? 'Resolve sync'
            : syncStatus === 'error'
              ? 'Sync paused'
              : 'Synced';

  const syncBtnClass =
    syncStatus === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200 dark:hover:bg-rose-500/20'
      : syncStatus === 'conflict' || syncStatus === 'loading-cloud'
        ? 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200 dark:hover:bg-amber-500/20'
        : user
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200 dark:hover:bg-emerald-500/20'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800';

  return (
    <div className="flex min-h-screen flex-col text-slate-900 dark:text-slate-100">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Non-sticky Brand & Utility Top Bar */}
      <header className="border-b border-slate-200/90 bg-white/95 dark:border-sky-300/12 dark:bg-[#0b1121]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6">
          {/* Bespoke FFXIII Crest + Title */}
          <button
            type="button"
            onClick={() => {
              clearAllJumps();
              setReturnTarget(null);
              scrollTopOnSwitchRef.current = true;
              setActiveView('journey');
            }}
            className="flex min-w-0 items-center gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <LcieCrest className="h-9 w-9 shrink-0 text-slate-900 dark:text-sky-100" />
            <div className="min-w-0">
              <div className="truncate font-display text-base font-semibold leading-tight tracking-[0.06em] text-slate-900 dark:text-slate-50 sm:text-lg">
                FINAL FANTASY XIII
              </div>
              <p className="text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-400">
                Field Guide · <span className="tabular-nums">{overallPct}% complete</span>
              </p>
            </div>
            <div className="ml-1 hidden md:block">
              <ProgressRing
                percent={summary.overallPercent}
                size={34}
                strokeWidth={3.2}
                label="Overall Final Fantasy XIII completion"
              />
            </div>
          </button>

          {/* Utility Controls */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800 sm:inline-flex sm:px-3"
              aria-label="Search guide (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 md:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              aria-pressed={spoilerSafe}
              onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium sm:px-3 ${
                spoilerSafe
                  ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800'
                  : 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-500/10 dark:text-amber-200 dark:hover:bg-amber-500/20'
              }`}
              title="Toggle story spoilers (missable warnings always remain visible)"
            >
              {spoilerSafe ? (
                <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {spoilerSafe ? 'Spoilers: Hidden' : 'Spoilers: Shown'}
              </span>
              <span className="sm:hidden">{spoilerSafe ? 'Spoilers off' : 'Spoilers on'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' })
              }
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              aria-label="Save or restore backup"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800 sm:px-3"
            >
              <Download className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span className="hidden lg:inline">Backup</span>
            </button>

            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              aria-label={`Account & Sync (${syncLabel})`}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium sm:px-3 ${syncBtnClass}`}
            >
              <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{syncLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Single Slim Sticky Navigation Bar */}
      <div
        ref={headerRef}
        className="sticky top-0 z-30 border-b border-slate-200/90 bg-[#f3f6fb]/95 backdrop-blur-sm dark:border-sky-300/12 dark:bg-[#070b15]/95"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          <nav
            ref={navRef}
            aria-label="Guide sections"
            className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-2 [&::-webkit-scrollbar]:hidden"
          >
            {NAV_TABS.map((tab) => {
              const active =
                tab.id === 'reference'
                  ? isReferenceView(activeView)
                  : activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    if (tab.id === returnTarget?.view) {
                      returnToReferenceOrigin();
                      return;
                    }
                    const switching = !active;
                    if (switching) {
                      setReturnTarget(null);
                      scrollTopOnSwitchRef.current = true;
                    }
                    clearAllJumps();
                    setActiveView(tab.id);
                  }}
                  className={`-mb-px inline-flex h-11 shrink-0 items-center gap-1.5 border-b-2 px-2.5 text-sm sm:px-3 ${
                    active
                      ? 'border-sky-600 font-semibold text-sky-700 dark:border-sky-400 dark:text-sky-200'
                      : 'border-transparent font-medium text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100'
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-sky-600 dark:bg-sky-400"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            {returnTarget && activeView !== returnTarget.view && (
              <button
                type="button"
                onClick={returnToReferenceOrigin}
                className="hidden h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-sky-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-300 dark:hover:bg-slate-800 md:inline-flex"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {returnTarget.view === 'walkthrough' ? 'Back to your route' : 'Back to combat plan'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search guide (Ctrl+K)"
              title="Search guide (Ctrl+K)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {returnTarget && activeView !== returnTarget.view && (
          <div className="border-t border-slate-200/80 px-3 py-1.5 dark:border-slate-800/80 md:hidden">
            <button
              type="button"
              onClick={returnToReferenceOrigin}
              className="inline-flex h-7 items-center gap-1.5 text-xs font-medium text-sky-700 hover:underline dark:text-sky-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {returnTarget.view === 'walkthrough' ? 'Back to your route' : 'Back to combat plan'}
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main
        id="main-content"
        tabIndex={-1}
        className="route-anchor mx-auto w-full max-w-7xl flex-1 px-3 py-4 focus:outline-none sm:px-6 sm:py-6"
      >
        {activeView === 'journey' && (
          <JourneyView
            onOpenWalkthrough={(chapterId, sectionId) => {
              updatePreferences({ activeChapterId: chapterId });
              scrollTopOnSwitchRef.current = !sectionId;
              setActiveView('walkthrough');
              if (sectionId) {
                setWalkthroughJump({
                  chapterId,
                  anchorId: sectionId,
                  nonce: nextNonce(),
                });
              }
            }}
            onNavigateView={(view) => {
              clearAllJumps();
              scrollTopOnSwitchRef.current = true;
              setActiveView(view);
            }}
          />
        )}
        <Suspense
          fallback={
            <div className="crystal-panel rounded-xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Loading…
            </div>
          }
        >
          {activeView === 'walkthrough' && (
            <WalkthroughView
              jumpRequest={walkthroughJump}
              onJumpHandled={handleWalkthroughJump}
              onReference={handleWalkthroughReference}
              missablesOnly={routeMissablesOnly}
              setMissablesOnly={setRouteMissablesOnly}
            />
          )}
          {activeView === 'missables' && (
            <MissablesView
              onOpenWalkthrough={(chapterId) => {
                updatePreferences({ activeChapterId: chapterId });
                scrollTopOnSwitchRef.current = true;
                setActiveView('walkthrough');
              }}
              onNavigateView={(view) => {
                clearAllJumps();
                scrollTopOnSwitchRef.current = true;
                setActiveView(view);
              }}
            />
          )}
          {activeView === 'treasure-hunter' && (
            <TreasureHunterView
              jumpRequest={treasureJump}
              onJumpHandled={(n) =>
                setTreasureJump((prev) => (prev?.nonce === n ? null : prev))
              }
            />
          )}
          {activeView === 'missions' && (
            <MissionsView
              jumpRequest={missionJump}
              onJumpHandled={(n) =>
                setMissionJump((prev) => (prev?.nonce === n ? null : prev))
              }
            />
          )}
          {activeView === 'crystarium' && (
            <CrystariumView
              jumpRequest={crystariumJump}
              onJumpHandled={(n) =>
                setCrystariumJump((prev) => (prev?.nonce === n ? null : prev))
              }
              onJumpToTreasure={handleCombatReference}
              plan={combatPlan}
              updatePlan={updateCombatPlan}
            />
          )}
          {isReferenceView(activeView) && (
            <ReferenceView
              initialTab={toReferenceTab(activeView)}
              datalogJump={datalogJump}
              onDatalogJumpHandled={(n) =>
                setDatalogJump((prev) => (prev?.nonce === n ? null : prev))
              }
              itemsJump={itemsJump}
              onItemsJumpHandled={finishItemsJump}
              achievementJump={achievementJump}
              onAchievementJumpHandled={(n) =>
                setAchievementJump((prev) => (prev?.nonce === n ? null : prev))
              }
              onJumpToIntel={jumpToIntelId}
              onJumpToTreasure={() => {
                setActiveView('treasure-hunter');
                setTreasureJump({ subTab: 'accessories', nonce: nextNonce() });
              }}
              onJumpToMission={jumpToMissionNum}
            />
          )}
        </Suspense>
      </main>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-30 inline-flex h-10 items-center gap-1.5 rounded-full border border-sky-500/40 bg-white/95 px-3.5 text-xs font-semibold text-sky-800 shadow-lg backdrop-blur-sm hover:bg-sky-50 dark:border-sky-400/35 dark:bg-[#0e1526]/95 dark:text-sky-200 dark:hover:bg-[#141f37]"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          Top
        </button>
      )}

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 px-4 py-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p>
            Final Fantasy XIII 100% Guide · Progress saves automatically in this browser.
          </p>
          <button
            type="button"
            onClick={() => setBackupOpen(true)}
            className="font-medium text-sky-700 hover:underline dark:text-sky-400"
          >
            Backup &amp; Restore
          </button>
        </div>
      </footer>

      {/* Lazy-Loaded Modals */}
      <Suspense fallback={null}>
        {searchOpen && (
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            spoilerSafe={spoilerSafe}
            onSelectResult={handleSelectSearchResult}
          />
        )}
        {authOpen && (
          <AuthSyncModal
            open={authOpen}
            onClose={() => setAuthOpen(false)}
            onOpenBackup={() => {
              setAuthOpen(false);
              setBackupOpen(true);
            }}
          />
        )}
        {backupOpen && (
          <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
        )}
        {conflict && <SyncConflictModal />}
      </Suspense>
    </div>
  );
}
