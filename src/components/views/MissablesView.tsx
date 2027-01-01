import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Search,
} from 'lucide-react';
import { WALKTHROUGH_CHAPTERS } from '../../data/walkthrough';
import { usePlaystyle } from '../../hooks/useCompanion';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { getProgressSummary } from '../../data/progressIds';
import { redactSpoilers } from '../../lib/spoiler';
import type { ActiveView, RecoveryStatus } from '../../types/guide';
import { AtbProgressBar } from '../ui/AtbProgressBar';
import { GameIcon } from '../ui/GameIcons';
import { RecoveryBadge } from '../ui/RecoveryBadge';

interface MissablesViewProps {
  onOpenWalkthrough: (chapterId: string) => void;
  onNavigateView: (view: ActiveView) => void;
}

interface MissableCardItem {
  id: string;
  category: 'chapter' | 'gear' | 'world';
  severity: 'critical' | 'warning' | 'info';
  recovery: RecoveryStatus;
  eyebrow: string;
  title: string;
  whenToAct: string;
  laterAvailability: string;
  howToStaySafe: string[];
  targetLabel: string;
  onOpenTarget: () => void;
}

export function MissablesView({
  onOpenWalkthrough,
  onNavigateView,
}: MissablesViewProps) {
  const { state, updatePreferences } = useGuideProgress();
  const { spoilerSafe } = state.preferences;
  const reviewedSet = useMemo(
    () => new Set(state.preferences.reviewedCutoffs ?? []),
    [state.preferences.reviewedCutoffs],
  );
  const playstyle = usePlaystyle();
  const summary = useMemo(() => getProgressSummary(state.checked, playstyle), [state.checked, playstyle]);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'chapter' | 'gear' | 'world'>('all');
  const [status, setStatus] = useState<'all' | 'open' | 'reviewed'>('all');

  const items = useMemo<MissableCardItem[]>(() => {
    const clean = (s: string) => redactSpoilers(s, spoilerSafe);
    const list: MissableCardItem[] = [
      {
        id: 'trap-elemental-rings-charms',
        category: 'gear',
        severity: 'critical',
        recovery: 'dismantle-backup',
        eyebrow: 'TREASURE HUNTER · ONLY MISSABLE TROPHY',
        title: 'Never sell your last Elemental Ring or Elemental Charm',
        whenToAct: 'Start with the Spark Ring in Chapter 3 and keep checking through the end of the game.',
        laterAvailability:
          'No Elemental Rings or Charms are sold in shops. Selling your last copy for an element before finishing all 3 Ring tiers locks out Treasure Hunter forever on that save.',
        howToStaySafe: [
          'Keep every Elemental Ring until you’ve owned all three forms. Once you can upgrade gear, use Cobaltite to reach Tier 2 and Uraninite to reach Tier 3.',
          'Keep every Elemental Charm in Chapter 11 as a backup — dismantling a ★ Charm or a ★ Tier-3 Ring recovers its Tier-1 Ring.',
          'Earn Twenty-Sided Die from Mission 48 instead of sacrificing your last backup Charm.',
        ],
        targetLabel: 'Open Treasure Hunter',
        onOpenTarget: () => onNavigateView('treasure-hunter'),
      },
      {
        id: 'trap-unique-accessories',
        category: 'gear',
        severity: 'warning',
        recovery: 'permanent',
        eyebrow: 'LIMITED EQUIPMENT · DO NOT SELL EARLY',
        title: 'Keep finite accessories (Doctor’s Code, Gold Watch, Growth Egg, Genji Gloves)',
        whenToAct: 'Chapter 2 (Doctor’s Code) through Chapter 11 / Postgame hunts.',
        laterAvailability:
          'Only 3 Doctor’s Codes, 1 Gold Watch, 1 Growth Egg, 1 Hunter’s Friend, and 3 Genji Gloves exist in the entire game; none are sold in shops.',
        howToStaySafe: [
          'Keep at least one Doctor’s Code until you decide whether to dismantle a ★ copy for an Elixir.',
          'Keep Gold Watch (Mission 64) for all 5★ hunt replays and Superstar.',
          'Keep all 3 Genji Gloves (Missions 51, 62, 63) for uncapped endgame damage.',
        ],
        targetLabel: 'Open Treasure Hunter',
        onOpenTarget: () => onNavigateView('treasure-hunter'),
      },
    ];

    for (const ch of WALKTHROUGH_CHAPTERS) {
      const chName = spoilerSafe && ch.isTitleSpoiler ? ch.safeTitle : ch.realTitle;
      for (const banner of ch.ponrBanners) {
        list.push({
          id: banner.id,
          category: 'chapter',
          severity: banner.severity,
          recovery: banner.recovery ?? 'permanent',
          eyebrow: `CHAPTER ${String(ch.chapterNumber).padStart(2, '0')} · ${chName.toUpperCase()}`,
          title: clean(banner.title),
          whenToAct: clean(banner.when),
          laterAvailability: clean(banner.consequence),
          howToStaySafe: banner.checklistBeforeProceeding.map(clean),
          targetLabel: `Open Ch. ${ch.chapterNumber} walkthrough`,
          onOpenTarget: () => onOpenWalkthrough(ch.id),
        });
      }
    }

    list.push({
      id: 'world-steppe-circle-evolution',
      category: 'world',
      severity: 'warning',
      recovery: 'permanent',
      eyebrow: 'GRAN PULSE WORLD CHANGE · MISSIONS 56–62',
      title: 'Finishing all 7 Cie’th Stone Circle hunts upgrades Steppe oretoises',
      whenToAct: 'Before clearing your 7th distinct hunt among Missions 56–62 (in any order).',
      laterAvailability:
        'Permanent on that save. Most wandering Adamantoises on the Steppe become stronger endgame variants. One standard Steppe Adamantoise, Eden’s Leviathan Plaza turtle, and Missions 33 & 63 remain.',
      howToStaySafe: [
        'Farm your initial Platinum Ingot Gil and early Trapezohedra on standard Adamantoises before finishing the 7th Circle hunt.',
        'Scan standard Oretoises beforehand (though Eden and Missions 33/63 still cover their Bestiary entries).',
      ],
      targetLabel: 'Open Hunts',
      onOpenTarget: () => onNavigateView('missions'),
    });

    return list;
  }, [spoilerSafe, onOpenWalkthrough, onNavigateView]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      const isReviewed = reviewedSet.has(item.id);
      if (status === 'open' && isReviewed) return false;
      if (status === 'reviewed' && !isReviewed) return false;
      if (!q) return true;
      return `${item.eyebrow} ${item.title} ${item.whenToAct} ${item.laterAvailability} ${item.howToStaySafe.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, category, status, query, reviewedSet]);

  const reviewedCount = items.filter((i) => reviewedSet.has(i.id)).length;

  function toggleReviewed(id: string) {
    const next = new Set(state.preferences.reviewedCutoffs ?? []);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    updatePreferences({ reviewedCutoffs: Array.from(next) });
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <span className="ff13-eyebrow">Deadlines &amp; One-Way Cutoffs</span>
        <h1 className="flex items-center gap-2.5 font-display text-3xl font-semibold tracking-wide text-slate-900 dark:text-slate-50">
          <GameIcon name="missables" className="ff13-section-icon" />
          <span>Missables &amp; Cutoffs</span>
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Every permanent point of no return, finite equipment rule, and one-way Bestiary window in
          Final Fantasy XIII — ordered so you see what closes before you cross it.
        </p>
      </header>

      {/* Summary bar */}
      <section className="crystal-panel flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div className="flex items-center gap-3">
          <GameIcon name="missables" className="h-5 w-5 text-amber-700 dark:text-amber-400" />
          <div>
            <p className="font-mono text-sm tabular-nums text-[#0f1c2e] dark:text-sky-50">
              {reviewedCount}/{items.length} CUTOFF WARNINGS REVIEWED
            </p>
            <p className="font-mono text-xs tabular-nums text-[#4a627d] dark:text-slate-400">
              Open: {summary.missableSpheresRemaining} missable treasures ·{' '}
              {summary.missableIntelRemaining} missable enemies · {summary.missablesRemaining} chapter goals
            </p>
          </div>
        </div>
        <AtbProgressBar
          percent={items.length ? Math.round((reviewedCount / items.length) * 100) : 0}
          className="max-w-xs"
        />
      </section>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <label className="relative sm:col-span-6">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4a627d] dark:text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapter, enemy, ring, or cutoff…"
            className="h-10 w-full rounded-[2px] border border-[#b6cbe2] bg-white pl-9 pr-3 text-sm text-[#0f1c2e] placeholder:text-[#4a627d] dark:border-sky-300/25 dark:bg-[#0b1324] dark:text-sky-50 dark:placeholder:text-slate-400"
          />
        </label>

        <select
          aria-label="Filter missables by category"
          value={category}
          onChange={(e) => setCategory(e.target.value as typeof category)}
          className="h-10 rounded-[2px] border border-[#b6cbe2] bg-white px-3 text-sm text-[#0f1c2e] dark:border-sky-300/25 dark:bg-[#0b1324] dark:text-sky-50 sm:col-span-3"
        >
          <option value="all" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">All categories</option>
          <option value="chapter" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Chapter cutoffs</option>
          <option value="gear" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Equipment traps</option>
          <option value="world" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">World changes</option>
        </select>

        <select
          aria-label="Filter missables by review status"
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
          className="h-10 rounded-[2px] border border-[#b6cbe2] bg-white px-3 text-sm text-[#0f1c2e] dark:border-sky-300/25 dark:bg-[#0b1324] dark:text-sky-50 sm:col-span-3"
        >
          <option value="all" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">All statuses</option>
          <option value="open" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Needs review</option>
          <option value="reviewed" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Reviewed</option>
        </select>
      </div>

      {/* Structured 3-column consequence cards */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const reviewed = reviewedSet.has(item.id);
          return (
            <article
              key={item.id}
              className="crystal-panel p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <GameIcon
                      name="missables"
                      className={`h-4 w-4 ${
                        item.severity === 'critical'
                          ? 'text-rose-600 dark:text-rose-400'
                          : item.severity === 'info'
                            ? 'text-sky-600 dark:text-sky-400'
                            : 'text-amber-600 dark:text-amber-400'
                      }`}
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                      {item.eyebrow}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50 sm:text-xl">
                    {item.title}
                  </h2>
                  <RecoveryBadge status={item.recovery} />
                </div>

                <span
                  className={`hud-badge ${
                    reviewed
                      ? 'border-emerald-600/40 bg-emerald-50 text-emerald-900 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-200'
                      : item.severity === 'critical'
                        ? 'border-rose-600/40 bg-rose-50 text-rose-900 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200'
                        : item.severity === 'info'
                          ? 'border-sky-600/40 bg-sky-50 text-sky-900 dark:border-sky-400/45 dark:bg-sky-500/15 dark:text-sky-200'
                          : 'border-amber-600/40 bg-amber-50 text-amber-900 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200'
                  }`}
                >
                  {reviewed
                    ? 'Reviewed'
                    : item.severity === 'critical'
                      ? 'Critical cutoff'
                      : item.severity === 'info'
                        ? 'Note'
                        : 'Important'}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-4 text-xs leading-relaxed dark:border-slate-800 md:grid-cols-3">
                <div className="space-y-1">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    When to act
                  </h3>
                  <p className="text-slate-700 dark:text-slate-200">{item.whenToAct}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    Later availability
                  </h3>
                  <p className="text-slate-700 dark:text-slate-200">{item.laterAvailability}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    How to stay safe
                  </h3>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-200">
                    {item.howToStaySafe.map((bullet, idx) => (
                      <li key={idx} className="flex gap-1.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-sky-500 dark:bg-sky-400" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-[#b6cbe2]/70 pt-3.5 dark:border-sky-300/15">
                <button
                  type="button"
                  onClick={() => toggleReviewed(item.id)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-[2px] border px-3 font-display text-xs font-bold uppercase tracking-wider ${
                    reviewed
                      ? 'border-emerald-600/45 bg-emerald-500/15 text-emerald-900 dark:border-emerald-400/45 dark:text-emerald-200'
                      : 'crystal-btn'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {reviewed ? 'Reviewed' : 'I reviewed this warning'}
                </button>
                <button
                  type="button"
                  onClick={item.onOpenTarget}
                  className="crystal-btn inline-flex h-9 items-center gap-1 border-sky-700/40 bg-sky-600/10 px-3 text-xs uppercase text-sky-900 dark:border-sky-400/45 dark:bg-sky-400/15 dark:text-sky-200"
                >
                  {item.targetLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <p className="crystal-panel px-5 py-8 text-center text-sm text-[#4a627d] dark:text-slate-400">
            No cutoff warnings match your current filters.
          </p>
        )}
      </div>
    </div>
  );
}
