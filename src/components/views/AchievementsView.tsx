import { useEffect, useMemo, useState } from 'react';
import { Award, Gem, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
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

export function AchievementsView({
  jumpRequest,
  onJumpHandled,
  onJumpToTreasure,
}: AchievementsViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [platform, setPlatform] = useState<'PS3' | 'Xbox' | 'Steam'>('Steam');
  const [category, setCategory] = useState<string>('ALL');

  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!jumpRequest) return;
    setCategory('ALL');
    if (jumpRequest.achievementId === 'ach-ultimate-hero') {
      setPlatform('PS3');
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
    () => ACHIEVEMENTS.filter((a) => a.platforms.includes(platform)),
    [platform],
  );

  const earned = platformList.filter((a) => isChecked(a.id)).length;
  const pct = platformList.length > 0 ? Math.round((earned / platformList.length) * 100) : 0;

  const visible = useMemo(() => {
    return platformList.filter((a) => (category === 'ALL' ? true : a.category === category));
  }, [platformList, category]);

  return (
    <div className="space-y-5">
      <section className="crystal-panel space-y-4 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-950 dark:text-slate-50">
              <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              Achievements &amp; Trophies
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              36 Trophies on PS3 (including the <em>Ultimate Hero</em> Platinum) · 35 Achievements
              on PC &amp; Xbox. <strong>Treasure Hunter</strong> is the only missable one.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Platform trophy list">
            {(['Steam', 'Xbox', 'PS3'] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={platform === p}
                onClick={() => setPlatform(p)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium tabular-nums transition ${
                  platform === p ? FILTER_ACTIVE : FILTER_IDLE
                }`}
              >
                {p === 'PS3' ? 'PS3 (36)' : `${p} (35)`}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs tabular-nums text-slate-600 dark:text-slate-400">
            <span>
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                {earned}/{platformList.length}
              </strong>{' '}
              earned
            </span>
            <span>{pct}%</span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-all dark:bg-emerald-400"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3 dark:border-slate-800/80">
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
                        {platform === 'Xbox' && ach.xboxGamerscore
                          ? `${ach.xboxGamerscore}G`
                          : ach.grade}
                      </span>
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
