import { Coins, Monitor } from 'lucide-react';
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
    <div className="space-y-5">
      <section className="crystal-panel overflow-hidden rounded-xl">
        <div className="space-y-4 p-4 sm:p-5">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-950 dark:text-slate-50">
              <Monitor className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              Game Versions &amp; Farming
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Differences across PC, PlayStation 3, Xbox 360, and Xbox Backward Compatibility, plus
              the postgame farming route.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="callout-info space-y-1 text-xs text-slate-700 dark:text-slate-300">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {ZERO_DLC_CLARIFICATION.title}
              </p>
              <p className="leading-relaxed">{ZERO_DLC_CLARIFICATION.detail}</p>
            </div>

            <div className="callout-warn space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Easy Mode item drops (PC &amp; JP versions)
              </p>
              <p className="leading-relaxed">{EASY_MODE_RULES.summary}</p>
              <ul className="list-disc space-y-0.5 pl-4">
                {EASY_MODE_RULES.useEasyFor.map((line) => (
                  <li key={line}>
                    <strong className="text-slate-900 dark:text-slate-100">Easy:</strong> {line}
                  </li>
                ))}
                {EASY_MODE_RULES.useNormalFor.map((line) => (
                  <li key={line}>
                    <strong className="text-slate-900 dark:text-slate-100">Normal:</strong> {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-200/70 border-t border-slate-200/70 dark:divide-slate-800/80 dark:border-slate-800/80">
          {PLATFORM_MATRIX.map((p) => (
            <article key={p.id} className="space-y-1.5 px-4 py-4 text-xs sm:px-5">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {p.edition}
              </h3>
              <div className="grid gap-1 text-slate-600 dark:text-slate-400">
                <p>
                  <strong className="font-medium text-slate-800 dark:text-slate-200">
                    Achievements:
                  </strong>{' '}
                  {p.achievementSet}
                </p>
                <p>
                  <strong className="font-medium text-slate-800 dark:text-slate-200">
                    Easy Mode:
                  </strong>{' '}
                  {p.easyMode}
                </p>
                <p>
                  <strong className="font-medium text-slate-800 dark:text-slate-200">Audio:</strong>{' '}
                  {p.audioOptions}
                </p>
                <p>
                  <strong className="font-medium text-slate-800 dark:text-slate-200">
                    Presentation:
                  </strong>{' '}
                  {p.resolutionAndMedia}
                </p>
                <p>
                  <strong className="font-medium text-slate-800 dark:text-slate-200">
                    Good to know:
                  </strong>{' '}
                  {p.technicalNotes}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="crystal-panel overflow-hidden rounded-xl">
        <div className="border-b border-slate-200/70 px-4 py-4 dark:border-slate-800/80 sm:px-5">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-950 dark:text-slate-50">
            <Coins className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            Postgame Farming Order
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Recommended order for Gil, Scarletite, Dark Matter, and Trapezohedra.
          </p>
        </div>

        <ol className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
          {FARMING_ROUTES.map((step) => (
            <li key={step.id} id={step.id} className="route-anchor space-y-1.5 px-4 py-4 text-xs sm:px-5">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  Step {step.step}
                </span>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {redactSpoilers(step.title, spoilerSafe)}
                </h3>
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                <strong className="font-medium text-slate-900 dark:text-slate-100">Target:</strong>{' '}
                <SpoilerText
                  safe={step.safeTarget}
                  real={step.realTarget}
                  spoilerSafe={spoilerSafe}
                />
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong className="font-medium text-slate-800 dark:text-slate-200">Timing:</strong>{' '}
                {redactSpoilers(step.whenToFarm, spoilerSafe)} ·{' '}
                <strong className="font-medium text-slate-800 dark:text-slate-200">
                  Difficulty:
                </strong>{' '}
                {redactSpoilers(step.difficultySetting, spoilerSafe)}
              </p>
              <p className="font-medium tabular-nums text-emerald-700 dark:text-emerald-300">
                {redactSpoilers(step.baseDrops, spoilerSafe)} ·{' '}
                {redactSpoilers(step.recommendedCatalog, spoilerSafe)}
              </p>
              <p className="max-w-prose leading-relaxed text-slate-600 dark:text-slate-400">
                {redactSpoilers(step.strategyNotes, spoilerSafe)}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
