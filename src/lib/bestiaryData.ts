import type {
  Ff13BestiaryProfile,
  Ff13ExtraEncounter,
} from '../data/bestiaryProfiles';

export interface LoadedBestiaryData {
  profiles: Record<string, Ff13BestiaryProfile>;
  extras: Ff13ExtraEncounter[];
  extrasByIntelId: ReadonlyMap<string, readonly Ff13ExtraEncounter[]>;
}

let cachedBestiaryData: LoadedBestiaryData | null = null;
let bestiaryLoadPromise: Promise<LoadedBestiaryData> | null = null;

export function getCachedBestiaryData(): LoadedBestiaryData | null {
  return cachedBestiaryData;
}

export function loadBestiaryData(): Promise<LoadedBestiaryData> {
  if (cachedBestiaryData) return Promise.resolve(cachedBestiaryData);
  if (!bestiaryLoadPromise) {
    bestiaryLoadPromise = import('../data/bestiaryProfiles')
      .then((m) => {
        const extrasByIntelId = new Map<string, Ff13ExtraEncounter[]>();
        for (const extra of m.FF13_EXTRA_ENCOUNTERS) {
          if (!extra.linkedIntelId) continue;
          const list = extrasByIntelId.get(extra.linkedIntelId) ?? [];
          list.push(extra);
          extrasByIntelId.set(extra.linkedIntelId, list);
        }
        cachedBestiaryData = {
          profiles: m.FF13_BESTIARY_PROFILES,
          extras: m.FF13_EXTRA_ENCOUNTERS,
          extrasByIntelId,
        };
        return cachedBestiaryData;
      })
      .catch((error) => {
        bestiaryLoadPromise = null;
        throw error;
      });
  }
  return bestiaryLoadPromise;
}

export const AFFINITY_ELEMENTS = [
  'Fire',
  'Ice',
  'Lightning',
  'Water',
  'Wind',
  'Earth',
  'Physical',
  'Magic',
] as const;

const AFFINITY_META: Record<string, { label: string; className: string }> = {
  Weakness: {
    label: 'Weak',
    className:
      'border-rose-300/80 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200',
  },
  Absorbed: {
    label: 'Absorbs',
    className:
      'border-emerald-300/80 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  },
  Immune: {
    label: 'Immune',
    className:
      'border-violet-300/80 bg-violet-50 text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200',
  },
  Halved: {
    label: 'Halves',
    className:
      'border-amber-300/80 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
  },
  Resistant: {
    label: 'Resists',
    className:
      'border-sky-300/80 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200',
  },
  Normal: {
    label: 'Normal',
    className:
      'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-300',
  },
};

export function getAffinityMeta(value: string | undefined) {
  return AFFINITY_META[value ?? 'Normal'] ?? AFFINITY_META.Normal;
}

export function getNotableAffinities(profile: Ff13BestiaryProfile | undefined) {
  if (!profile) return [];
  const notable: { element: string; label: string; className: string }[] = [];
  for (const el of AFFINITY_ELEMENTS) {
    const raw = profile.affinities[el];
    if (raw && raw !== 'Normal') {
      const meta = getAffinityMeta(raw);
      notable.push({ element: el, label: meta.label, className: meta.className });
    }
  }
  return notable;
}

export function formatDrop(drop: string | undefined, rate: string | undefined): string {
  if (!drop || drop === 'None' || drop === '—') return 'None';
  return rate ? `${drop} (${rate})` : drop;
}

export function buildAffinityKeywords(profile: Ff13BestiaryProfile | undefined): string {
  if (!profile) return '';
  const parts: string[] = [];
  for (const el of AFFINITY_ELEMENTS) {
    const raw = profile.affinities[el];
    if (raw && raw !== 'Normal') {
      const label = getAffinityMeta(raw).label;
      parts.push(`${el} ${label} ${raw} ${label} ${el}`);
    }
  }
  return parts.join(' ').toLowerCase();
}
