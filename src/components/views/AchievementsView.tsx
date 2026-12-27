import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Award, Gem, Trophy } from 'lucide-react';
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

export function AchievementsView({
  jumpRequest,
  onJumpHandled,
  onJumpToTreasure,
}: AchievementsViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [platform, setPlatform] = useState<'PS3' | 'Xbox' | 'Steam'>('Steam');
  const [category, setCategory] = useState<string>('ALL');

  const spoilerSafe = state.preferences.spoilerSafe;

  // P1-3: Handle jump requests cleanly (including PS3-only Ultimate Hero!)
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

  const visible = useMemo(() => {
    return platformList.filter((a) =>
      category === 'ALL' ? true : a.category === category,
    );
  }, [platformList, category]);

  return (
    <div className="space-y-6">
      <section className="crystal-panel crystal-grid-bg rounded-2xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold tracking-wide text-slate-950 dark:text-cyan-50">
              <Trophy className="h-6 w-6 text-amber-500" aria-hidden="true" />
              Achievements &amp; Trophies ({earned}/{platformList.length})
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Verified counts: <strong>36 Trophies on PS3</strong> (35 + Platinum{' '}
              <em>Ultimate Hero</em>) and <strong>35 Achievements</strong> on Steam PC, Xbox 360, Xbox One/Series BC, and Microsoft Store PC. <strong>Treasure Hunter</strong> is the sole missable achievement.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Platform trophy list">
            {(['Steam', 'Xbox', 'PS3'] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={platform === p}
                onClick={() => setPlatform(p)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  platform === p
                    ? 'border-cyan-400 bg-cyan-500/20 text-slate-950 dark:text-cyan-100'
                    : 'border-cyan-500/20 text-slate-700 hover:bg-cyan-500/10 dark:text-slate-300'
                }`}
              >
                {p === 'PS3' ? 'PS3 (36)' : `${p} (35)`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-cyan-500/20 pt-3">
          {['ALL', 'Story', 'Missions', 'Treasure & Growth', 'Combat'].map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                category === cat
                  ? 'border-cyan-400 bg-cyan-500/20 text-slate-900 dark:text-cyan-100'
                  : 'border-cyan-500/20 text-slate-700 hover:bg-cyan-500/10 dark:text-slate-300'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {visible.length === 0 && <p role="status" className="rounded-xl border border-dashed border-slate-400/40 p-4">No trophies or achievements match these filters.</p>}
        {visible.map((ach) => {
          const done = isChecked(ach.id);
          return (
            <article
              key={ach.id}
              id={ach.id}
              className={`crystal-panel route-anchor flex items-start gap-2.5 rounded-2xl p-4 ${
                done
                  ? 'border-emerald-500/35 bg-emerald-500/5'
                  : ach.isMissable
                    ? 'border-rose-500/55 bg-rose-500/10'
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
              <div className="min-w-0 flex-1 space-y-1.5 pt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-cyan-50">
                    {ach.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-900 dark:text-amber-200">
                    <Award className="h-3 w-3" aria-hidden="true" />
                    {platform === 'Xbox' && ach.xboxGamerscore
                      ? `${ach.xboxGamerscore}G`
                      : ach.grade}
                  </span>
                  {ach.isMissable && (
                    <span className="inline-flex items-center gap-1 rounded border border-rose-500/50 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-800 dark:text-rose-200">
                      <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      Only Missable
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
                  <p className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-900 dark:text-rose-200">
                    <strong>Why Missable:</strong> {redactSpoilers(ach.missableReason, spoilerSafe)}
                  </p>
                )}

                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <strong>Tip:</strong> {redactSpoilers(ach.guideTip, spoilerSafe)}
                </p>

                {ach.id === 'ach-treasure-hunter' && onJumpToTreasure && (
                  <button
                    type="button"
                    onClick={onJumpToTreasure}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-900 transition hover:bg-cyan-500/25 dark:text-cyan-100"
                  >
                    <Gem className="h-3.5 w-3.5" aria-hidden="true" />
                    Open 221-Item Treasure Hunter Vault →
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
