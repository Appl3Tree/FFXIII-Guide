import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Cloud,
  CloudOff,
  Compass,
  Cpu,
  Database,
  Download,
  Eye,
  EyeOff,
  Gem,
  Monitor,
  Moon,
  Search,
  Sun,
  Trophy,
} from 'lucide-react';
import { ProgressRing } from './components/ui/ProgressRing';
import type { AchievementJumpRequest } from './components/views/AchievementsView';
import type { CrystariumJumpRequest } from './components/views/CrystariumView';
import type { DatalogJumpRequest } from './components/views/DatalogView';
import type { MissionJumpRequest } from './components/views/MissionsView';
import type { TreasureJumpRequest } from './components/views/TreasureHunterView';
import {
  WalkthroughView,
  type WalkthroughJumpRequest,
} from './components/views/WalkthroughView';
import { getProgressSummary } from './data/progressIds';
import { useGuideProgress } from './hooks/useGuideProgress';
import type { ActiveView, SearchResultItem } from './types/guide';

// Pass 5: Lazy-load modals so search.ts, labels.ts, datalog.ts, treasureSpheres.ts, and heavy datasets stay OUT of the initial entry chunk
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

// P5-4: Code-split non-default views for snappy initial load
const TreasureHunterView = lazy(() =>
  import('./components/views/TreasureHunterView').then((m) => ({
    default: m.TreasureHunterView,
  })),
);
const MissionsView = lazy(() =>
  import('./components/views/MissionsView').then((m) => ({ default: m.MissionsView })),
);
const DatalogView = lazy(() =>
  import('./components/views/DatalogView').then((m) => ({ default: m.DatalogView })),
);
const CrystariumView = lazy(() =>
  import('./components/views/CrystariumView').then((m) => ({ default: m.CrystariumView })),
);
const AchievementsView = lazy(() =>
  import('./components/views/AchievementsView').then((m) => ({
    default: m.AchievementsView,
  })),
);
const PlatformsView = lazy(() =>
  import('./components/views/PlatformsView').then((m) => ({ default: m.PlatformsView })),
);

const NAV_TABS: {
  id: ActiveView;
  label: string;
  shortLabel: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'walkthrough', label: 'Walkthrough (1–13)', shortLabel: 'Story', icon: BookOpen },
  { id: 'treasure-hunter', label: 'Treasure Hunter (221)', shortLabel: 'Treasure', icon: Gem },
  { id: 'missions', label: "Cie'th Missions (64)", shortLabel: 'Missions', icon: Compass },
  { id: 'datalog', label: 'Datalog (238+13)', shortLabel: 'Datalog', icon: Database },
  { id: 'crystarium', label: 'Crystarium & Decks', shortLabel: 'Combat', icon: Cpu },
  { id: 'achievements', label: 'Achievements (35/36)', shortLabel: 'Trophies', icon: Trophy },
  { id: 'platforms', label: 'Platforms & Farming', shortLabel: 'Farming', icon: Monitor },
];

export function App() {
  const { state, user, firebaseEnabled, syncStatus, conflict, updatePreferences } =
    useGuideProgress();
  const [activeView, setActiveView] = useState<ActiveView>('walkthrough');
  const [walkthroughJump, setWalkthroughJump] = useState<WalkthroughJumpRequest | null>(null);
  const [treasureJump, setTreasureJump] = useState<TreasureJumpRequest | null>(null);
  const [missionJump, setMissionJump] = useState<MissionJumpRequest | null>(null);
  const [datalogJump, setDatalogJump] = useState<DatalogJumpRequest | null>(null);
  const [crystariumJump, setCrystariumJump] = useState<CrystariumJumpRequest | null>(null);
  const [achievementJump, setAchievementJump] = useState<AchievementJumpRequest | null>(null);

  const clearAllJumps = useCallback(() => {
    setWalkthroughJump(null);
    setTreasureJump(null);
    setMissionJump(null);
    setDatalogJump(null);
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

  const nextNonce = () => {
    jumpNonceRef.current += 1;
    return jumpNonceRef.current;
  };

  // Global Ctrl/Cmd+K shortcut — disabled while mandatory sync conflict is active, closes other modals (P6-1)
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

  const handleSelectSearchResult = useCallback(
    (item: SearchResultItem) => {
      if (item.targetView === 'walkthrough') {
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
      jumpToAchievementId,
      jumpToMissionNum,
      state.preferences.activeChapterId,
      updatePreferences,
    ],
  );

  const syncLabel = !firebaseEnabled
    ? 'Local Mode'
    : !user
      ? 'Sign In'
      : syncStatus === 'saving'
        ? 'Saving…'
        : syncStatus === 'loading-cloud'
          ? 'Loading…'
          : syncStatus === 'conflict'
            ? 'Conflict!'
            : syncStatus === 'error'
              ? 'Sync Error'
              : 'Synced';

  const syncBtnClass =
    syncStatus === 'error'
      ? 'border-rose-500/50 bg-rose-500/15 text-rose-900 dark:text-rose-200'
      : syncStatus === 'conflict' || syncStatus === 'loading-cloud'
        ? 'border-amber-500/50 bg-amber-500/15 text-amber-900 dark:text-amber-200'
        : user
          ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
          : 'border-cyan-500/35 bg-cyan-500/10 text-slate-900 dark:text-cyan-100';

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Crystalline Telemetry Top Header */}
      <header className="sticky top-0 z-30 border-b border-cyan-500/25 bg-white/90 backdrop-blur-md dark:bg-cocoon-950/95">
        <div className="mx-auto max-w-7xl px-3 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Brand + Ring */}
            <div className="flex min-w-0 items-center gap-3">
              <ProgressRing
                percent={summary.overallPercent}
                size={48}
                strokeWidth={4.5}
                label="Overall FFXIII 100% completion"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="truncate font-display text-xl font-bold tracking-wider text-slate-950 dark:text-cyan-50 sm:text-2xl">
                    FINAL FANTASY XIII
                  </h1>
                  <span className="hidden rounded border border-cyan-500/40 bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-900 dark:text-cyan-200 sm:inline-block">
                    100% Companion
                  </span>
                </div>
                <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  Spheres {summary.spheresDone}/315 · Treasure {summary.treasureDone}/221 ·
                  Missions {summary.missionsDone}/64 · Intel {summary.intelDone}/238
                </p>
              </div>
            </div>

            {/* Utility Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-cyan-500/35 bg-white/80 px-3 text-xs font-semibold text-slate-800 transition hover:bg-cyan-500/15 dark:bg-slate-900/80 dark:text-cyan-100"
                aria-label="Open Global Search (Ctrl+K)"
              >
                <Search className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-slate-800 dark:text-cyan-300 md:inline">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                aria-pressed={spoilerSafe}
                onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
                className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition ${
                  spoilerSafe
                    ? 'border-violet-500/50 bg-violet-500/15 text-violet-900 dark:text-violet-200'
                    : 'border-amber-500/50 bg-amber-500/15 text-amber-900 dark:text-amber-200'
                }`}
                title="Toggle Spoiler-Safe Mode (missable warnings always remain visible)"
              >
                {spoilerSafe ? (
                  <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span className="hidden md:inline">
                  {spoilerSafe ? 'Spoiler-Safe: ON' : 'Spoilers: SHOWN'}
                </span>
                <span className="md:hidden">{spoilerSafe ? 'Safe' : 'Full'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' })
                }
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-white/80 text-slate-800 transition hover:bg-cyan-500/15 dark:bg-slate-900/80 dark:text-cyan-200"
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
                aria-label="Export or Import JSON Backup"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-white/80 px-3 text-xs font-semibold text-slate-800 transition hover:bg-cyan-500/15 dark:bg-slate-900/80 dark:text-cyan-100"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span className="hidden lg:inline">Backup</span>
              </button>

              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                aria-label={`Cloud Sync & Account (${syncLabel})`}
                className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${syncBtnClass}`}
              >
                {firebaseEnabled && user ? (
                  <Cloud className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <CloudOff className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{syncLabel}</span>
              </button>
            </div>
          </div>

          {/* Primary 6-Tab Workspace Bar */}
          <nav
            aria-label="Guide sections"
            className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    clearAllJumps();
                    setActiveView(tab.id);
                  }}
                  className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border px-3.5 text-xs font-bold tracking-wide transition sm:text-sm ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 shadow-sm dark:text-cyan-50'
                      : 'border-transparent text-slate-700 hover:border-cyan-500/25 hover:bg-cyan-500/10 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Compact Missables-Remaining Telemetry Ribbon */}
      {(summary.missablesRemaining > 0 ||
        summary.missableSpheresRemaining > 0 ||
        summary.missableIntelRemaining > 0) && (
        <div className="border-b border-rose-500/25 bg-rose-500/10 px-4 py-1.5 text-center font-mono text-xs text-rose-900 dark:text-rose-200">
          <AlertTriangle className="-mt-0.5 mr-1.5 inline h-3.5 w-3.5" aria-hidden="true" />
          Missables left: <strong>{summary.missablesRemaining}</strong> steps ·{' '}
          <strong>{summary.missableSpheresRemaining}</strong> spheres ·{' '}
          <strong>{summary.missableIntelRemaining}</strong> Intel scans · Golden Rule: Never sell
          last Elemental Ring/Charm route!
        </div>
      )}

      {/* Main Content */}
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 scroll-mt-52 px-3 py-6 focus:outline-none sm:scroll-mt-40 sm:px-6 lg:scroll-mt-32"
      >
        {activeView === 'walkthrough' && (
          <WalkthroughView
            jumpRequest={walkthroughJump}
            onJumpHandled={(n) =>
              setWalkthroughJump((prev) => (prev?.nonce === n ? null : prev))
            }
            onJumpToMission={jumpToMissionNum}
            onJumpToTreasure={jumpToTreasureId}
            onJumpToAchievement={jumpToAchievementId}
          />
        )}
        <Suspense
          fallback={
            <div className="crystal-panel rounded-2xl p-8 text-center font-mono text-sm text-slate-600 dark:text-cyan-200">
              Loading Cocoon telemetry module…
            </div>
          }
        >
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
          {activeView === 'datalog' && (
            <DatalogView
              jumpRequest={datalogJump}
              onJumpHandled={(n) =>
                setDatalogJump((prev) => (prev?.nonce === n ? null : prev))
              }
              onJumpToMission={jumpToMissionNum}
            />
          )}
          {activeView === 'crystarium' && (
            <CrystariumView
              jumpRequest={crystariumJump}
              onJumpHandled={(n) =>
                setCrystariumJump((prev) => (prev?.nonce === n ? null : prev))
              }
            />
          )}
          {activeView === 'achievements' && (
            <AchievementsView
              jumpRequest={achievementJump}
              onJumpHandled={(n) =>
                setAchievementJump((prev) => (prev?.nonce === n ? null : prev))
              }
              onJumpToTreasure={() => {
                setActiveView('treasure-hunter');
                setTreasureJump({ subTab: 'accessories', nonce: nextNonce() });
              }}
            />
          )}
          {activeView === 'platforms' && <PlatformsView />}
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="border-t border-cyan-500/20 bg-white/70 px-4 py-5 text-center text-xs text-slate-600 dark:bg-cocoon-950/75 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p>
            Final Fantasy XIII 100% Perfect Game Companion · Multi-source verified (PC / PS3 /
            Xbox 360 / Xbox BC)
          </p>
          <a
            href="https://github.com/Appl3Tree/FFXIII-Guide"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-semibold text-cyan-800 underline hover:text-cyan-950 dark:text-cyan-300 dark:hover:text-cyan-100"
          >
            GitHub: Appl3Tree/FFXIII-Guide
          </a>
        </div>
      </footer>

      {/* Lazy-Loaded Modals (mounted only when needed so search/labels stay out of entry bundle) */}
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
          <AuthSyncModal open={authOpen} onClose={() => setAuthOpen(false)} />
        )}
        {backupOpen && (
          <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
        )}
        {conflict && <SyncConflictModal />}
      </Suspense>
    </div>
  );
}
