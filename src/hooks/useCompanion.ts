import { useSyncExternalStore } from 'react';
import { createCompanionStore, DEFAULT_COMPANION } from '../lib/companionStore';

const store = createCompanionStore(typeof window === 'undefined' ? undefined : window);
export const updateCompanion = store.update;

export function usePlaystyle() {
  return useSyncExternalStore(store.subscribe, () => store.getSnapshot().playstyle, () => DEFAULT_COMPANION.playstyle);
}

export function useFocusMode() {
  return useSyncExternalStore(store.subscribe, () => store.getSnapshot().focusMode, () => DEFAULT_COMPANION.focusMode);
}
