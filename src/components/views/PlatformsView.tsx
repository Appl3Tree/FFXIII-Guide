import { Coins, Monitor, ShieldCheck } from 'lucide-react';
import {
  EASY_MODE_RULES,
  FARMING_ROUTES,
  PLATFORM_MATRIX,
  ZERO_DLC_CLARIFICATION,
} from '../../data/platforms';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers } from '../../lib/spoiler';
import { SpoilerText } from '../ui/SpoilerText';

export function PlatformsView() {
  const { state } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  return (
    <div className="space-y-6">
      {/* Zero DLC & Easy Mode Rule Callout — wired directly to verified data exports (P2-07) */}
      <section className="crystal-panel rounded-2xl p-5 space-y-3">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-cyan-100">
          <Monitor className="h-6 w-6 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
          Platform &amp; Edition Matrix (PC / PS3 / Xbox 360 / Xbox BC)
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-emerald-950 dark:text-emerald-100">
            <p className="font-mono font-bold uppercase">{ZERO_DLC_CLARIFICATION.title}</p>
            <p className="mt-1 leading-relaxed">{ZERO_DLC_CLARIFICATION.detail}</p>
          </div>
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-amber-950 dark:text-amber-100 space-y-1">
            <p className="font-mono font-bold uppercase">Easy Mode Drop Split (PC / JP Only)</p>
            <p className="leading-relaxed">{EASY_MODE_RULES.summary}</p>
            <ul className="list-disc pl-4 space-y-0.5">
              {EASY_MODE_RULES.useEasyFor.map((line) => (
                <li key={line}>
                  <strong>Easy:</strong> {line}
                </li>
              ))}
              {EASY_MODE_RULES.useNormalFor.map((line) => (
                <li key={line}>
                  <strong>Normal:</strong> {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {PLATFORM_MATRIX.map((p) => (
            <article
              key={p.id}
              className="rounded-xl border border-cyan-500/25 bg-white/60 p-4 text-xs space-y-1.5 dark:bg-slate-950/60"
            >
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-cyan-100">
                {p.edition}
              </h3>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Achievements:</strong> {p.achievementSet}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Easy Mode:</strong> {p.easyMode}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Audio:</strong> {p.audioOptions}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Presentation:</strong> {p.resolutionAndMedia}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Tech Note:</strong> {p.technicalNotes}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Postgame Farming Route — spoiler-safe redaction across all prose fields (P3-04) */}
      <section className="crystal-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-cyan-100">
            <Coins className="h-6 w-6 text-amber-500" aria-hidden="true" />
            Verified Postgame Farming Order (Gil, Scarletite, Dark Matter &amp; Trapezohedra)
          </h2>
          <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Multi-Source Verified
          </span>
        </div>

        <ol className="space-y-3">
          {FARMING_ROUTES.map((step) => (
            <li
              key={step.id}
              id={step.id}
              className="rounded-xl border border-cyan-500/25 bg-white/60 p-4 text-xs space-y-1.5 dark:bg-slate-950/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-cyan-100">
                  {redactSpoilers(step.title, spoilerSafe)}
                </h3>
                <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-800 dark:text-cyan-200">
                  Step {step.step}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Target:</strong>{' '}
                <SpoilerText
                  safe={step.safeTarget}
                  real={step.realTarget}
                  spoilerSafe={spoilerSafe}
                />
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Timing:</strong> {redactSpoilers(step.whenToFarm, spoilerSafe)} ·{' '}
                <strong>Difficulty:</strong> {redactSpoilers(step.difficultySetting, spoilerSafe)}
              </p>
              <p className="font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
                {redactSpoilers(step.baseDrops, spoilerSafe)} ·{' '}
                {redactSpoilers(step.recommendedCatalog, spoilerSafe)}
              </p>
              <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                {redactSpoilers(step.strategyNotes, spoilerSafe)}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
