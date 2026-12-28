import type { Ff13BestiaryProfile } from '../../data/bestiaryProfiles';
import { AFFINITY_ELEMENTS, getAffinityMeta } from '../../lib/bestiaryData';
import { redactSpoilers } from '../../lib/spoiler';

export function CombatProfileMatrix({
  profile,
  spoilerSafe = false,
}: {
  profile: Ff13BestiaryProfile;
  spoilerSafe?: boolean;
}) {
  return (
    <div className="space-y-3 pt-2.5">
      <div>
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Damage Affinities
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {AFFINITY_ELEMENTS.map((el) => {
            const raw = profile.affinities[el] ?? 'Normal';
            const meta = getAffinityMeta(raw);
            return (
              <div
                key={el}
                className={`flex items-center justify-between gap-2 rounded-md border px-2 py-1 text-xs ${meta.className}`}
              >
                <span className="font-medium">{el}</span>
                <span className="font-semibold">{meta.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {profile.chainResistance && (
        <p className="text-xs tabular-nums text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-slate-800 dark:text-slate-100">
            Chain Resistance:
          </span>{' '}
          {profile.chainResistance}
        </p>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Status Immunities
          </p>
          {profile.statusImmune.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">None</p>
          ) : (
            <div className="flex flex-wrap gap-1">
              {profile.statusImmune.map((status) => (
                <span
                  key={status}
                  className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {status}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Status Susceptibility (%)
          </p>
          {profile.statusVulnerable.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              None (fully status-immune)
            </p>
          ) : (
            <div className="flex flex-wrap gap-1">
              {profile.statusVulnerable.map((status) => (
                <span
                  key={status}
                  className="rounded-md border border-teal-300/70 bg-teal-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-teal-900 dark:border-teal-500/35 dark:bg-teal-500/15 dark:text-teal-200"
                >
                  {status}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {profile.note && (
        <p className="rounded-md border border-sky-200/80 bg-sky-50/70 px-2.5 py-1.5 text-xs text-slate-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-slate-200">
          {redactSpoilers(profile.note, spoilerSafe)}
        </p>
      )}
    </div>
  );
}
