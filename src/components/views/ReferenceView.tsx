import { useEffect, useState } from 'react';
import { BookOpen, Cpu, Trophy } from 'lucide-react';
import type { ReferenceTab } from '../../types/guide';
import {
  AchievementsView,
  type AchievementJumpRequest,
} from './AchievementsView';
import { DatalogView, type DatalogJumpRequest } from './DatalogView';
import { PlatformsView } from './PlatformsView';

interface ReferenceViewProps {
  initialTab: ReferenceTab;
  datalogJump: DatalogJumpRequest | null;
  onDatalogJumpHandled: (nonce: number) => void;
  achievementJump: AchievementJumpRequest | null;
  onAchievementJumpHandled: (nonce: number) => void;
  onJumpToTreasure: () => void;
  onJumpToMission: (missionNumber: number) => void;
}

const SUB_TABS: {
  id: 'datalog' | 'trophies' | 'farming';
  label: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'datalog', label: 'Bestiary & Analects', icon: BookOpen },
  { id: 'trophies', label: 'Trophies & Achievements', icon: Trophy },
  { id: 'farming', label: 'Versions & Farming', icon: Cpu },
];

export function ReferenceView({
  initialTab,
  datalogJump,
  onDatalogJumpHandled,
  achievementJump,
  onAchievementJumpHandled,
  onJumpToTreasure,
  onJumpToMission,
}: ReferenceViewProps) {
  const mappedInitial =
    initialTab === 'trophies'
      ? 'trophies'
      : initialTab === 'farming'
        ? 'farming'
        : 'datalog';

  const [tab, setTab] = useState<'datalog' | 'trophies' | 'farming'>(mappedInitial);

  useEffect(() => {
    setTab(mappedInitial);
  }, [mappedInitial]);

  useEffect(() => {
    if (datalogJump) setTab('datalog');
  }, [datalogJump]);

  useEffect(() => {
    if (achievementJump) setTab('trophies');
  }, [achievementJump]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200/80 pb-3.5 dark:border-slate-800">
        <div>
          <span className="ff13-eyebrow">Datalog &amp; Encyclopedia</span>
          <h1 className="mt-1 font-display text-2xl font-semibold tracking-wide text-slate-900 dark:text-slate-50 sm:text-3xl">
            Reference
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Reference sections"
          className="flex flex-wrap items-center gap-1.5"
        >
          {SUB_TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium ${
                  active
                    ? 'border-sky-500/45 bg-sky-500/12 text-sky-800 dark:border-sky-400/45 dark:bg-sky-400/15 dark:text-sky-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#0e1526] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'datalog' && (
        <DatalogView
          jumpRequest={datalogJump}
          onJumpHandled={onDatalogJumpHandled}
          onJumpToMission={onJumpToMission}
        />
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
