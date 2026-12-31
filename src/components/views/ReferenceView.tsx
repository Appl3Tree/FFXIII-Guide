import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { ReferenceTab } from '../../types/guide';
import { GameIcon, MenuCursor, type GameIconName } from '../ui/GameIcons';
import {
  AchievementsView,
  type AchievementJumpRequest,
} from './AchievementsView';
import { DatalogView, type DatalogJumpRequest } from './DatalogView';
import type { ItemsCatalogJump } from './ItemsCatalogView';
import { PlatformsView } from './PlatformsView';

const ItemsCatalogView = lazy(() =>
  import('./ItemsCatalogView').then((m) => ({ default: m.ItemsCatalogView })),
);

interface ReferenceViewProps {
  initialTab: ReferenceTab;
  datalogJump: DatalogJumpRequest | null;
  onDatalogJumpHandled: (nonce: number) => void;
  itemsJump: ItemsCatalogJump | null;
  onItemsJumpHandled: (nonce: number) => void;
  achievementJump: AchievementJumpRequest | null;
  onAchievementJumpHandled: (nonce: number) => void;
  onJumpToIntel?: (enemyId: string) => void;
  onJumpToTreasure: () => void;
  onJumpToMission: (missionNumber: number) => void;
}

type ReferenceSubTab = 'datalog' | 'items' | 'trophies' | 'farming';

const SUB_TABS: {
  id: ReferenceSubTab;
  label: string;
  icon: GameIconName;
}[] = [
  { id: 'datalog', label: 'Bestiary & Analects', icon: 'bestiary' },
  { id: 'items', label: 'Items, Gear & Shops', icon: 'items' },
  { id: 'trophies', label: 'Trophies & Achievements', icon: 'trophies' },
  { id: 'farming', label: 'Versions & Farming', icon: 'farming' },
];

export function ReferenceView({
  initialTab,
  datalogJump,
  onDatalogJumpHandled,
  itemsJump,
  onItemsJumpHandled,
  achievementJump,
  onAchievementJumpHandled,
  onJumpToIntel,
  onJumpToTreasure,
  onJumpToMission,
}: ReferenceViewProps) {
  const mappedInitial: ReferenceSubTab =
    initialTab === 'items'
      ? 'items'
      : initialTab === 'trophies'
        ? 'trophies'
        : initialTab === 'farming'
          ? 'farming'
          : 'datalog';

  const [tab, setTab] = useState<ReferenceSubTab>(mappedInitial);
  const [localDatalogJump, setLocalDatalogJump] = useState<DatalogJumpRequest | null>(null);
  const localNonceRef = useRef(0);

  useEffect(() => {
    setTab(mappedInitial);
  }, [mappedInitial]);

  useEffect(() => {
    if (datalogJump) setTab('datalog');
  }, [datalogJump]);

  useEffect(() => {
    if (itemsJump) setTab('items');
  }, [itemsJump]);

  useEffect(() => {
    if (achievementJump) setTab('trophies');
  }, [achievementJump]);

  const handleJumpToIntel = useCallback(
    (enemyId: string) => {
      setTab('datalog');
      if (onJumpToIntel) {
        onJumpToIntel(enemyId);
      } else {
        localNonceRef.current += 1;
        setLocalDatalogJump({ anchorId: enemyId, nonce: localNonceRef.current });
      }
    },
    [onJumpToIntel],
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200/80 pb-3.5 dark:border-slate-800">
        <div>
          <span className="ff13-eyebrow">Enemies, gear, and trophies</span>
          <h1 className="mt-1 flex items-center gap-2.5 font-display text-2xl font-semibold tracking-wide text-slate-900 dark:text-slate-50 sm:text-3xl">
            <GameIcon name="reference" className="ff13-section-icon" />
            <span>Reference</span>
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Reference sections"
          className="flex flex-wrap items-center gap-1.5"
        >
          {SUB_TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className="ff13-menu-row ff13-menu-tab inline-flex h-9 items-center gap-1.5 px-2.5 text-xs"
              >
                <MenuCursor />
                <GameIcon name={item.icon} className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'datalog' && (
        <DatalogView
          jumpRequest={datalogJump ?? localDatalogJump}
          onJumpHandled={(nonce) => {
            onDatalogJumpHandled(nonce);
            setLocalDatalogJump((prev) => (prev?.nonce === nonce ? null : prev));
          }}
          onJumpToMission={onJumpToMission}
        />
      )}
      {tab === 'items' && (
        <Suspense
          fallback={
            <div className="crystal-panel p-8 text-center font-display text-sm font-semibold uppercase tracking-widest text-[#4a627d] dark:text-sky-300/80">
              Loading Items, Gear &amp; Shops…
            </div>
          }
        >
          <ItemsCatalogView
            jumpRequest={itemsJump}
            onJumpHandled={onItemsJumpHandled}
            onJumpToIntel={handleJumpToIntel}
          />
        </Suspense>
      )}
      {tab === 'trophies' && (
        <AchievementsView
          jumpRequest={achievementJump}
          onJumpHandled={onAchievementJumpHandled}
          onJumpToTreasure={onJumpToTreasure}
        />
      )}
      {tab === 'farming' && <PlatformsView />}
    </div>
  );
}
