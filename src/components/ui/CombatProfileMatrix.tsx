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
          Damage by Type
        </p>
        <div className="grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2 sm:grid-cols-4">
          {AFFINITY_ELEMENTS.map((el) => {
            const raw = profile.affinities[el] ?? 'Normal';
            const meta = getAffinityMeta(raw);
            return (
              <div
                key={el}
                className={`flex items-center justify-between gap-2 rounded-[2px] border px-2 py-1 text-xs ${meta.className}`}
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
                  className="rounded-[2px] border border-[#b6cbe2] bg-[#eef4fa] px-1.5 py-0.5 font-display text-[11px] font-semibold uppercase tracking-wider text-[#283d57] dark:border-sky-300/25 dark:bg-sky-950/70 dark:text-slate-200"
                >
                  {status}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Chance to Land Status Effects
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
                  className="rounded-[2px] border border-teal-600/35 bg-teal-50 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-teal-900 dark:border-teal-400/40 dark:bg-teal-500/15 dark:text-teal-200"
                >
                  {status}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {profile.note && (
        <p className="callout-info text-xs text-[#283d57] dark:text-slate-200">
          {redactSpoilers(profile.note, spoilerSafe)}
        </p>
      )}
    </div>
  );
}
