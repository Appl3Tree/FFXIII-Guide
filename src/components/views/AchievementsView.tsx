import { useEffect, useMemo, useState } from 'react';
import { Award, Gem, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { GuidePlatform } from '../../types/guide';
import { CrystalCheckbox } from '../ui/CrystalCheckbox';
import { SpoilerText } from '../ui/SpoilerText';

export interface AchievementJumpRequest {
  achievementId: string;
  nonce: number;
}

interface AchievementsViewProps {
  jumpRequest?: AchievementJumpRequest | null;
  onJumpHandled?: (nonce: number) => void;
  onJumpToTreasure?: () => void;
}

const FILTER_ACTIVE =
  'border-sky-600/70 bg-sky-50 text-sky-900 dark:border-sky-400/50 dark:bg-sky-500/15 dark:text-sky-100';
const FILTER_IDLE =
  'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100';

const PLATFORM_META: Record<
  GuidePlatform,
  {
    dataKey: 'Steam' | 'Xbox' | 'PS3';
    label: string;
    buttonLabel: string;
    unit: 'Trophies' | 'Achievements';
  }
> = {
  pc: {
    dataKey: 'Steam',
    label: 'PC (Steam)',
    buttonLabel: 'PC (35)',
    unit: 'Achievements',
  },
  xbox: {
    dataKey: 'Xbox',
    label: 'Xbox',
    buttonLabel: 'Xbox (35)',
    unit: 'Achievements',
  },
  ps3: {
    dataKey: 'PS3',
    label: 'PlayStation 3',
    buttonLabel: 'PS3 (36)',
    unit: 'Trophies',
  },
};

export function AchievementsView({
  jumpRequest,
  onJumpHandled,
  onJumpToTreasure,
}: AchievementsViewProps) {
  const { state, isChecked, toggleChecked, updatePreferences } = useGuideProgress();
  const preferredPlatform: GuidePlatform = state.preferences.platform ?? 'pc';
  const meta = PLATFORM_META[preferredPlatform];
  const [platinumOverride, setPlatinumOverride] = useState<boolean | null>(null);
  const [category, setCategory] = useState<string>('ALL');

  const spoilerSafe = state.preferences.spoilerSafe;
  const showPlatinum = platinumOverride ?? preferredPlatform === 'ps3';

  useEffect(() => {
    setPlatinumOverride(null);
  }, [preferredPlatform]);

  useEffect(() => {
    if (!jumpRequest) return;
    setCategory('ALL');
    if (jumpRequest.achievementId === 'ach-ultimate-hero') {
      setPlatinumOverride(true);
    }
    const nonce = jumpRequest.nonce;
    const achId = jumpRequest.achievementId;
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(achId));
      onJumpHandled?.(nonce);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  const platformList = useMemo(
    () => ACHIEVEMENTS.filter((a) => a.platforms.includes(meta.dataKey)),
    [meta.dataKey],
  );

  const earned = platformList.filter((a) => isChecked(a.id)).length;
  const pct = platformList.length > 0 ? Math.round((earned / platformList.length) * 100) : 0;

  const xboxGamerscoreEarned = useMemo(() => {
    if (preferredPlatform !== 'xbox') return 0;
    return platformList.reduce(
      (sum, a) => sum + (isChecked(a.id) ? (a.xboxGamerscore ?? 0) : 0),
      0,
    );
  }, [preferredPlatform, platformList, isChecked]);

  const visible = useMemo(() => {
    return ACHIEVEMENTS.filter((a) => {
      if (a.id === 'ach-ultimate-hero') {
        if (!showPlatinum) return false;
      } else if (!a.platforms.includes(meta.dataKey)) {
        return false;
      }
      return category === 'ALL' ? true : a.category === category;
    });
  }, [meta.dataKey, showPlatinum, category]);

  return (
    <div className="space-y-5">
      <section className="crystal-panel space-y-4 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="ff13-eyebrow">
              {meta.label} · {platformList.length} {meta.unit}
            </span>
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold tracking-wide text-slate-950 dark:text-slate-50">
              <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              Achievements &amp; Trophies
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              36 Trophies on PS3 (including the <em>Ultimate Hero</em> Platinum) · 35 Achievements
              on PC &amp; Xbox. <strong>Treasure Hunter</strong> is the only missable one.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Platform trophy list">
            {(['pc', 'xbox', 'ps3'] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={preferredPlatform === p}
                onClick={() => {
                  setPlatinumOverride(null);
                  updatePreferences({ platform: p });
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium tabular-nums transition ${
                  preferredPlatform === p ? FILTER_ACTIVE : FILTER_IDLE
                }`}
              >
                {PLATFORM_META[p].buttonLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 rounded-lg border border-slate-200/80 bg-slate-50/75 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="flex flex-wrap items-baseline justify-between gap-2 tabular-nums">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-xl font-semibold text-slate-950 dark:text-slate-50">
                {earned}/{platformList.length}
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {meta.unit} earned on {meta.label}
                {preferredPlatform === 'ps3' ? ' (includes Platinum)' : ''}
                {preferredPlatform === 'xbox' ? ` · ${xboxGamerscoreEarned.toLocaleString()}/1,000G` : ''}
              </span>
            </div>
            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              {pct}%
            </span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-all dark:bg-emerald-400"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-slate-800/80">
          <div className="flex flex-wrap gap-1.5">
            {['ALL', 'Story', 'Missions', 'Treasure & Growth', 'Combat'].map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  category === cat ? FILTER_ACTIVE : FILTER_IDLE
                }`}
              >
                {cat === 'ALL' ? 'All categories' : cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={showPlatinum}
            onClick={() => setPlatinumOverride(!showPlatinum)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
              showPlatinum
                ? 'border-violet-500/60 bg-violet-50 text-violet-900 dark:border-violet-400/50 dark:bg-violet-500/15 dark:text-violet-200'
                : FILTER_IDLE
            }`}
          >
            {showPlatinum ? 'PS3 Platinum shown' : 'Show PS3 Platinum'}
          </button>
        </div>
      </section>

      <section className="crystal-panel overflow-hidden rounded-xl">
        {visible.length === 0 ? (
          <p role="status" className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No trophies or achievements match these filters.
          </p>
        ) : (
          <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
            {visible.map((ach) => {
              const done = isChecked(ach.id);
              return (
                <article
                  key={ach.id}
                  id={ach.id}
                  className={`route-anchor flex items-start gap-2.5 px-3 py-3 sm:px-4 ${
                    done
                      ? 'bg-emerald-50/35 dark:bg-emerald-500/[0.04]'
                      : ach.isMissable
                        ? 'bg-amber-50/40 dark:bg-amber-500/[0.05]'
                        : ''
                  }`}
                >
                  <CrystalCheckbox
                    id={`chk-${ach.id}`}
                    checked={done}
                    onChange={() => toggleChecked(ach.id)}
                    ariaLabel={`Mark achievement earned: ${ach.name}`}
                    accent={ach.isMissable ? 'crimson' : 'emerald'}
                  />
                  <div className="min-w-0 flex-1 space-y-1.5 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-sm font-semibold ${
                          done
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {ach.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <Award className="h-3 w-3 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                        {preferredPlatform === 'xbox' && ach.xboxGamerscore
                          ? `${ach.xboxGamerscore}G`
                          : ach.grade}
                      </span>
                      {ach.id === 'ach-ultimate-hero' && preferredPlatform !== 'ps3' && (
                        <span className="inline-flex items-center rounded-full border border-violet-400/40 bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-800 dark:bg-violet-500/15 dark:text-violet-200">
                          PS3 Platinum only
                        </span>
                      )}
                      {ach.isMissable && (
                        <span className="inline-flex items-center rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                          Missable
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      {ach.conditionReal ? (
                        <SpoilerText
                          safe={ach.conditionSafe}
                          real={ach.conditionReal}
                          spoilerSafe={spoilerSafe}
                        />
                      ) : (
                        ach.conditionSafe
                      )}
                    </p>

                    {ach.missableReason && (
                      <p className="callout-danger text-xs text-slate-800 dark:text-slate-200">
                        <strong className="font-semibold text-rose-800 dark:text-rose-300">
                          Watch out:
                        </strong>{' '}
                        {redactSpoilers(ach.missableReason, spoilerSafe)}
                      </p>
                    )}

                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      <strong className="font-medium text-slate-700 dark:text-slate-300">
                        Tip:
                      </strong>{' '}
                      {redactSpoilers(ach.guideTip, spoilerSafe)}
                    </p>

                    {ach.id === 'ach-treasure-hunter' && onJumpToTreasure && (
                      <button
                        type="button"
                        onClick={onJumpToTreasure}
                        className="inline-flex min-h-8 items-center gap-1.5 text-xs font-medium text-sky-700 underline decoration-sky-500/40 underline-offset-2 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
                      >
                        <Gem className="h-3.5 w-3.5" aria-hidden="true" />
                        Open Treasure Hunter checklist →
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
