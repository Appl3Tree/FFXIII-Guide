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

type ReferenceOrigin = { view: 'crystarium'; anchorId: string };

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
    setActiveView('crystarium');
    setCrystariumJump({ anchorId: returnTarget.anchorId, nonce: nextNonce() });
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
      ? 'rounded-[2px] border border-rose-500/45 bg-rose-50 font-display font-semibold tracking-wider text-rose-800 hover:bg-rose-100 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200 dark:hover:bg-rose-500/25'
      : syncStatus === 'conflict' || syncStatus === 'loading-cloud'
        ? 'rounded-[2px] border border-amber-500/45 bg-amber-50 font-display font-semibold tracking-wider text-amber-900 hover:bg-amber-100 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25'
        : user
          ? 'rounded-[2px] border border-emerald-600/40 bg-emerald-50 font-display font-semibold tracking-wider text-emerald-900 hover:bg-emerald-100 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500/25'
          : 'crystal-btn';

  const hasReturnBar = Boolean(returnTarget && activeView !== returnTarget.view);

  return (
    <div
      data-has-return-bar={hasReturnBar || undefined}
      className="flex min-h-screen flex-col text-[#0f1c2e] dark:text-[#edf5ff]"
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Non-sticky Cocoon Crystal Telemetry Top Bar */}
      <header className="ff13-header-bar">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3.5">
            {/* Hub Back-Link */}
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              className="crystal-hub-link inline-flex min-h-11 shrink-0 items-center gap-1.5 px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-sky-300 dark:focus-visible:ring-offset-[#060b14]"
            >
              <span aria-hidden="true" className="font-mono text-sm leading-none">
                ←
              </span>
              <span>All Guides</span>
            </a>

            <span
              aria-hidden="true"
              className="hidden h-7 w-px bg-sky-700/20 dark:bg-sky-300/20 sm:block"
            />

            {/* Bespoke FFXIII Crest + Title */}
            <button
              type="button"
              onClick={() => {
                clearAllJumps();
                setReturnTarget(null);
                scrollTopOnSwitchRef.current = true;
                setActiveView('journey');
              }}
              className="flex min-w-0 items-center gap-2.5 rounded-[2px] py-0.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-300"
            >
              <LcieCrest className="h-9 w-9 shrink-0 text-[#0f1c2e] dark:text-sky-100" />
              <div className="min-w-0">
                <div className="truncate font-display text-lg font-bold uppercase leading-tight tracking-[0.12em] text-[#0f1c2e] dark:text-sky-50 sm:text-xl">
                  FINAL FANTASY XIII
                </div>
                <p className="text-[11px] font-medium tracking-wide text-[#4a627d] dark:text-sky-200/75">
                  <span className="font-display font-semibold uppercase tracking-[0.12em]">
                    Cocoon Telemetry
                  </span>{' '}
                  ·{' '}
                  <span className="font-mono tabular-nums text-sky-800 dark:text-sky-300">
                    {overallPct}% SYNC
                  </span>
                </p>
              </div>
              <div className="ml-1 hidden md:block">
                <ProgressRing
                  percent={summary.overallPercent}
                  size={36}
                  strokeWidth={3.2}
                  label="Overall Final Fantasy XIII completion"
                />
              </div>
            </button>
          </div>

          {/* Utility Controls */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="crystal-btn hidden h-9 items-center gap-2 px-2.5 text-xs uppercase sm:inline-flex sm:px-3"
              aria-label="Search guide (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded-[2px] border border-sky-700/25 bg-[#eef4fa] px-1.5 py-0.5 font-mono text-[10px] font-normal text-[#283d57] dark:border-sky-400/30 dark:bg-[#060b14] dark:text-sky-200 md:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              aria-pressed={spoilerSafe}
              onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
              className={`inline-flex h-9 items-center gap-1.5 px-2.5 text-xs uppercase sm:px-3 ${
                spoilerSafe
                  ? 'crystal-btn'
                  : 'rounded-[2px] border border-amber-600/45 bg-amber-50 font-display font-semibold tracking-wider text-amber-900 hover:bg-amber-100 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25'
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
              className="crystal-btn inline-flex size-9 items-center justify-center"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-sky-300" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-sky-800" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              aria-label="Save or restore backup"
              className="crystal-btn inline-flex h-9 items-center gap-1.5 px-2.5 text-xs uppercase sm:px-3"
            >
              <Download className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" aria-hidden="true" />
              <span className="hidden lg:inline">Backup</span>
            </button>

            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              aria-label={`Account & Sync (${syncLabel})`}
              className={`inline-flex h-9 items-center gap-1.5 px-2.5 text-xs uppercase sm:px-3 ${syncBtnClass}`}
            >
              <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{syncLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Single Slim Sticky Navigation Bar */}
      <div className="ff13-nav-bar sticky top-0 z-30">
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
                  className={`-mb-px inline-flex h-11 shrink-0 items-center gap-2 border-b-2 px-2.5 font-display text-sm uppercase tracking-[0.09em] transition-colors sm:px-3.5 ${
                    active
                      ? 'border-sky-700 bg-sky-600/10 font-bold text-sky-900 dark:border-sky-400 dark:bg-sky-400/10 dark:text-sky-100'
                      : 'border-transparent font-semibold text-[#283d57] hover:border-sky-600/40 hover:text-[#0f1c2e] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rotate-45 ${
                      active
                        ? 'bg-sky-700 shadow-[0_0_6px_rgba(2,132,199,0.65)] dark:bg-sky-300 dark:shadow-[0_0_8px_rgba(56,189,248,0.85)]'
                        : 'border border-sky-700/35 bg-transparent dark:border-sky-400/35'
                    }`}
                  />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            {hasReturnBar && (
              <button
                type="button"
                onClick={returnToReferenceOrigin}
                className="crystal-btn hidden h-8 items-center gap-1.5 px-2.5 text-xs uppercase text-sky-800 dark:text-sky-200 md:inline-flex"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to combat plan
              </button>
            )}

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search guide (Ctrl+K)"
              title="Search guide (Ctrl+K)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-[#283d57] hover:bg-sky-600/10 hover:text-sky-900 dark:text-sky-200/80 dark:hover:bg-sky-400/15 dark:hover:text-sky-100"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {hasReturnBar && (
          <div className="border-t border-sky-700/15 px-3 py-1.5 dark:border-sky-400/15 md:hidden">
            <button
              type="button"
              onClick={returnToReferenceOrigin}
              className="inline-flex h-7 items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-sky-800 hover:underline dark:text-sky-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to combat plan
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
            <div className="crystal-panel p-8 text-center font-display text-sm font-semibold uppercase tracking-widest text-[#4a627d] dark:text-sky-300/80">
              Loading telemetry…
            </div>
          }
        >
          {activeView === 'walkthrough' && (
            <WalkthroughView
              jumpRequest={walkthroughJump}
              onJumpHandled={handleWalkthroughJump}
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
          className="crystal-btn fixed bottom-5 right-5 z-30 inline-flex h-10 items-center gap-1.5 border-sky-700/45 bg-white/95 px-3.5 text-xs uppercase text-sky-900 shadow-lg backdrop-blur-sm dark:border-sky-400/50 dark:bg-[#0b1324]/95 dark:text-sky-200"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          Top
        </button>
      )}

      {/* Quiet Crystal Footer */}
      <footer className="border-t border-[#b6cbe2] bg-white/60 px-4 py-5 text-xs text-[#4a627d] dark:border-sky-300/15 dark:bg-[#060b14]/80 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-sky-700 dark:bg-sky-400" />
            <span>Final Fantasy XIII 100% Guide · Progress saves automatically in this browser.</span>
          </p>
          <button
            type="button"
            onClick={() => setBackupOpen(true)}
            className="font-display font-bold uppercase tracking-wider text-sky-800 hover:underline dark:text-sky-300"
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
