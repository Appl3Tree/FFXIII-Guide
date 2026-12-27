import { useEffect } from 'react';
import { Cpu, Layers, Sparkles, Zap } from 'lucide-react';
import {
  CRYSTARIUM_STAGES,
  MECHANICS_HIGHLIGHTS,
  PARADIGM_DECKS,
  ROLE_BONUSES,
} from '../../data/crystarium';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { scrollElementIntoView } from '../../lib/spoiler';
import { SpoilerText } from '../ui/SpoilerText';

export interface CrystariumJumpRequest {
  anchorId: string;
  nonce: number;
}

interface CrystariumViewProps {
  jumpRequest?: CrystariumJumpRequest | null;
  onJumpHandled?: (nonce: number) => void;
}

export function CrystariumView({ jumpRequest, onJumpHandled }: CrystariumViewProps) {
  const { state } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!jumpRequest) return;
    const { anchorId, nonce } = jumpRequest;
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(anchorId));
      onJumpHandled?.(nonce);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  return (
    <div className="space-y-6">
      {/* Core Mechanics & Formulas — min-w-0 prevents mobile 390px <pre> clipping (P6-3) */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {MECHANICS_HIGHLIGHTS.map((m) => (
          <article
            key={m.id}
            id={m.id}
            className="crystal-panel min-w-0 scroll-mt-52 rounded-2xl p-5 space-y-2.5 sm:scroll-mt-40 lg:scroll-mt-32"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-cyan-100">
                <Zap className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                {m.title}
              </h2>
              <span className="rounded border border-cyan-500/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-800 dark:text-cyan-200">
                {m.badge}
              </span>
            </div>
            {m.formula && (
              <pre className="max-w-full overflow-x-auto rounded-xl border border-cyan-500/25 bg-slate-900 px-3 py-2 font-mono text-xs text-cyan-200">
                {m.formula}
              </pre>
            )}
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {m.summary}
            </p>
            <ul className="list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
              {m.bulletPoints.map((bp) => (
                <li key={bp}>{bp}</li>
              ))}
            </ul>
            {m.spoilerNote && (
              <div className="pt-1">
                <SpoilerText
                  safe="Endgame / Story Context"
                  real={m.spoilerNote}
                  spoilerSafe={spoilerSafe}
                  className="text-xs"
                />
              </div>
            )}
          </article>
        ))}
      </section>

      {/* Crystarium Stages 1–10 */}
      <section className="crystal-panel rounded-2xl p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-cyan-100">
            <Sparkles className="h-5 w-5 text-violet-500" aria-hidden="true" />
            Crystarium Stages 1–10 Unlock Timeline
          </h2>
          <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
            No stage expansion in Ch. 8 or Ch. 12 · Stage 10 is Postgame
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-cyan-500/25 font-mono uppercase text-slate-600 dark:text-slate-400">
                <th className="py-2 pr-3">Stage</th>
                <th className="py-2 pr-3">Safe Timing</th>
                <th className="py-2 pr-3">Exact Unlock Trigger</th>
                <th className="py-2">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyan-500/15">
              {CRYSTARIUM_STAGES.map((st) => (
                <tr key={st.id}>
                  <td className="py-2.5 pr-3 font-mono font-bold text-cyan-800 dark:text-cyan-300">
                    Stage {st.stage}
                  </td>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">
                    {st.safeUnlockPoint}
                  </td>
                  <td className="py-2.5 pr-3 text-slate-700 dark:text-slate-300">
                    <SpoilerText
                      safe={st.trigger.safe}
                      real={st.trigger.real}
                      isSpoiler={st.trigger.isSpoiler}
                      spoilerSafe={spoilerSafe}
                    />
                  </td>
                  <td className="py-2.5 text-slate-600 dark:text-slate-400">{st.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Role Level 1–5 Self & Party Bonus Matrix */}
      <section className="crystal-panel rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-cyan-100">
            <Cpu className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            All 6 Roles — Verified Level 1–5 Self &amp; Party Bonuses
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Secondary roles unlock for every character at the start of Chapter 10 (higher CP cost; learn at least 1 node to equip).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ROLE_BONUSES.map((rb) => (
            <div
              key={rb.role}
              className="rounded-xl border border-cyan-500/25 bg-white/60 p-4 dark:bg-slate-950/60"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-cyan-100">
                  {rb.name}
                </h3>
                <span className="rounded bg-cyan-500/20 px-2 py-0.5 font-mono text-xs font-bold text-cyan-900 dark:text-cyan-200">
                  {rb.role}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{rb.identity}</p>
              <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                <strong>Stacking:</strong> {rb.stackingRule}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                Primary:{' '}
                <SpoilerText
                  safe={rb.primaryCharactersSafe}
                  real={rb.primaryCharactersReal}
                  spoilerSafe={spoilerSafe}
                />
              </p>

              <table className="mt-3 w-full text-left font-mono text-[11px]">
                <thead>
                  <tr className="border-b border-cyan-500/20 text-slate-600 dark:text-slate-400">
                    <th className="py-1">Lv</th>
                    <th className="py-1">Self ({rb.coreBonusLabel})</th>
                    <th className="py-1">Party</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyan-500/10 text-slate-800 dark:text-slate-200">
                  {rb.levels.map((lv) => (
                    <tr key={lv.level}>
                      <td className="py-1 font-bold text-cyan-800 dark:text-cyan-300">
                        Lv.{lv.level}
                      </td>
                      <td className="py-1">{lv.selfBonus}</td>
                      <td className="py-1 text-emerald-800 dark:text-emerald-300">
                        {lv.partyBonus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Paradigm Deck Templates — now renders recommendedDeck AND stapleParadigms (P2-07 / P1-7) */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-cyan-100">
          <Layers className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
          Curated Paradigm Deck Templates
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {PARADIGM_DECKS.map((tier) => (
            <div key={tier.id} className="crystal-panel rounded-2xl p-4 space-y-3">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase text-cyan-800 dark:text-cyan-300">
                  {tier.chapterRange}
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-cyan-50">
                  {tier.era}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{tier.summary}</p>
              </div>

              {tier.recommendedDeck && tier.recommendedDeck.length > 0 && (
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Recommended 6-Slot Deck
                  </p>
                  <ul className="space-y-1.5">
                    {tier.recommendedDeck.map((p, idx) => (
                      <li
                        key={`${tier.id}-rec-${idx}`}
                        className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-900 dark:text-emerald-100">
                            {idx + 1}. {p.name}
                          </span>
                          <span className="font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                            {p.roles.join(' / ')}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-700 dark:text-slate-300">
                          {p.usage}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-1.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                  {tier.recommendedDeck ? 'Situational / Flex Swaps' : 'Core Paradigms'}
                </p>
                <ul className="space-y-1.5">
                  {tier.stapleParadigms.map((p) => (
                    <li
                      key={`${tier.id}-${p.name}`}
                      className="rounded-xl border border-cyan-500/20 bg-white/55 p-2.5 text-xs dark:bg-slate-950/50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-cyan-100">
                          {p.name}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                          {p.composition}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                        {p.usage}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
