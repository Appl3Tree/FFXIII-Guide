import type { PlaystyleMode } from '../types/guide';

export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff13';

interface CompanionState {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string | null;
  nextCutoff: string | null;
  updatedAt: number;
}

type CompanionPatch = Partial<Omit<CompanionState, 'updatedAt'>>;
export const DEFAULT_COMPANION: Readonly<CompanionState> = {
  playstyle: '100%', focusMode: false, currentLabel: null, nextCutoff: null, updatedAt: 0,
};

function readCompanion(raw: string | null): Readonly<CompanionState> {
  const value = raw ? JSON.parse(raw) : null;
  if (!value || typeof value !== 'object') return DEFAULT_COMPANION;
  return {
    playstyle: value.playstyle === 'story' || value.playstyle === 'platinum' ? value.playstyle : '100%',
    focusMode: value.focusMode === true,
    currentLabel: typeof value.currentLabel === 'string' ? value.currentLabel : null,
    nextCutoff: typeof value.nextCutoff === 'string' ? value.nextCutoff : null,
    updatedAt: Number.isFinite(value.updatedAt) ? value.updatedAt : 0,
  };
}

export function createCompanionStore(host?: Pick<Window, 'localStorage' | 'addEventListener' | 'removeEventListener'>) {
  const listeners = new Set<() => void>();
  let savedRaw: string | null = null;
  let snapshot = DEFAULT_COMPANION;

  function refresh() {
    try {
      const raw = host?.localStorage.getItem(COMPANION_STORAGE_KEY) ?? null;
      if (raw === savedRaw) return;
      savedRaw = raw;
      snapshot = readCompanion(raw);
    } catch {
      // Storage may be disabled or its record malformed; preserve the in-memory settings.
    }
  }

  function onStorage(event: StorageEvent) {
    if (event.key !== COMPANION_STORAGE_KEY && event.key !== null) return;
    const before = snapshot;
    refresh();
    if (before !== snapshot) for (const listener of listeners) listener();
  }

  refresh();
  return {
    getSnapshot: () => snapshot,
    subscribe(listener: () => void) {
      if (listeners.size === 0) {
        refresh();
        host?.addEventListener('storage', onStorage);
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) host?.removeEventListener('storage', onStorage);
      };
    },
    update(patch: CompanionPatch) {
      // A different tab may have changed playstyle before we received its storage event.
      const before = snapshot;
      refresh();
      if (Object.entries(patch).some(([key, value]) => snapshot[key as keyof CompanionState] !== value)) {
        snapshot = { ...snapshot, ...patch, updatedAt: Date.now() };
        try {
          const raw = JSON.stringify(snapshot);
          host?.localStorage.setItem(COMPANION_STORAGE_KEY, raw);
          savedRaw = raw;
        } catch {
          // The controls still work for this tab.
        }
      }
      if (before !== snapshot) for (const listener of listeners) listener();
    },
  };
}
