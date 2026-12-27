import type {
  GuidePersistedState,
  GuidePlatform,
  GuidePreferences,
  ScopeTag,
  SyncConflict,
} from '../types/guide';
import { bookmarkChapterId } from './walkthroughRoute';

export const LOCAL_STORAGE_KEY = 'ff13Guide.state.v2';

export function getLocalStorageKey(uid: string | null): string {
  return uid ? `${LOCAL_STORAGE_KEY}:uid:${uid}` : `${LOCAL_STORAGE_KEY}:guest`;
}
export const EXPORT_FORMAT_ID = 'ff-perfect-guide-backup-v2';
export const MAX_IMPORT_BYTES = 1_048_576; // 1 MiB
export const MAX_CHECKED_KEYS = 5_000;
export const MAX_NOTE_KEYS = 500;
export const MAX_NOTE_LENGTH = 4_000;
export const MAX_KEY_LENGTH = 160;

const FORBIDDEN_KEYS: readonly string[] = ['__proto__', 'constructor', 'prototype'];
const VALID_SCOPES: Record<ScopeTag, true> = {
  base: true,
  missable: true,
  postgame: true,
  dlc: true,
  'ng-plus': true,
  'platform-specific': true,
};

export const DEFAULT_PREFERENCES: GuidePreferences = {
  spoilerSafe: true,
  theme: 'dark',
  activeChapterId: 'ch-01',
  hideCompleted: false,
  activeScopes: ['base', 'missable', 'postgame', 'platform-specific'],
};

export function createDefaultState(): GuidePersistedState {
  return {
    checked: {},
    notes: {},
    preferences: {
      ...DEFAULT_PREFERENCES,
      activeScopes: [...DEFAULT_PREFERENCES.activeScopes],
    },
  };
}

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function isSafeStorageKey(key: string): boolean {
  return (
    typeof key === 'string' &&
    key.length > 0 &&
    key.length <= MAX_KEY_LENGTH &&
    !FORBIDDEN_KEYS.includes(key) &&
    !(key in Object.prototype) &&
    !/^__.*__$/.test(key)
  );
}

export function sanitizeCheckedMap(input: unknown): Record<string, true> {
  const result: Record<string, true> = {};
  let count = 0;
  if (Array.isArray(input)) {
    for (const item of input) {
      if (typeof item === 'string' && isSafeStorageKey(item)) {
        if (!Object.prototype.hasOwnProperty.call(result, item)) {
          if (count >= MAX_CHECKED_KEYS) break;
          result[item] = true;
          count += 1;
        }
      }
    }
    return result;
  }
  if (!isPlainRecord(input)) return result;
  for (const [key, val] of Object.entries(input)) {
    if (!isSafeStorageKey(key)) continue;
    if (val === true) {
      if (!Object.prototype.hasOwnProperty.call(result, key)) {
        if (count >= MAX_CHECKED_KEYS) break;
        result[key] = true;
        count += 1;
      }
    }
  }
  return result;
}

export function sanitizeNotesMap(input: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  let count = 0;
  if (!isPlainRecord(input)) return result;
  for (const [key, val] of Object.entries(input)) {
    if (!isSafeStorageKey(key) || typeof val !== 'string') continue;
    const trimmed = val.slice(0, MAX_NOTE_LENGTH);
    if (trimmed.trim().length > 0) {
      if (!Object.prototype.hasOwnProperty.call(result, key)) {
        if (count >= MAX_NOTE_KEYS) break;
        count += 1;
      }
      result[key] = trimmed;
    }
  }
  return result;
}

export function sanitizePreferences(input: unknown): GuidePreferences {
  if (!isPlainRecord(input)) {
    return {
      ...DEFAULT_PREFERENCES,
      activeScopes: [...DEFAULT_PREFERENCES.activeScopes],
    };
  }
  const spoilerSafe =
    typeof input.spoilerSafe === 'boolean'
      ? input.spoilerSafe
      : DEFAULT_PREFERENCES.spoilerSafe;
  const theme = input.theme === 'light' || input.theme === 'dark' ? input.theme : 'dark';
  const activeChapterId =
    typeof input.activeChapterId === 'string' &&
    (/^ch-(0[1-9]|1[0-3])$/.test(input.activeChapterId) ||
      input.activeChapterId === 'postgame' ||
      input.activeChapterId === 'start-here')
      ? input.activeChapterId
      : DEFAULT_PREFERENCES.activeChapterId;
  const hideCompleted =
    typeof input.hideCompleted === 'boolean'
      ? input.hideCompleted
      : DEFAULT_PREFERENCES.hideCompleted;

  let activeScopes = [...DEFAULT_PREFERENCES.activeScopes];
  if (Array.isArray(input.activeScopes)) {
    const filtered = input.activeScopes.filter(
      (s): s is ScopeTag =>
        typeof s === 'string' && Object.prototype.hasOwnProperty.call(VALID_SCOPES, s),
    );
    if (filtered.length > 0) {
      activeScopes = Array.from(new Set(filtered));
    }
  }

  const platform: GuidePlatform | undefined =
    input.platform === 'ps3' || input.platform === 'pc' || input.platform === 'xbox'
      ? input.platform
      : undefined;

  let reviewedCutoffs: string[] | undefined;
  if (Array.isArray(input.reviewedCutoffs)) {
    const clean = Array.from(
      new Set(
        input.reviewedCutoffs.filter(
          (id): id is string => typeof id === 'string' && isSafeStorageKey(id) && id.length <= 80,
        ),
      ),
    ).slice(0, 60);
    if (clean.length > 0) reviewedCutoffs = clean;
  }

  const bookmark = input.bookmarkedSectionId;
  return {
    spoilerSafe,
    theme,
    ...(platform ? { platform } : {}),
    ...(reviewedCutoffs ? { reviewedCutoffs } : {}),
    activeChapterId,
    ...(typeof bookmark === 'string' && bookmarkChapterId(bookmark)
      ? { bookmarkedSectionId: bookmark }
      : {}),
    hideCompleted,
    activeScopes,
  };
}

export function parsePersistedState(raw: unknown): GuidePersistedState {
  if (!isPlainRecord(raw)) return createDefaultState();
  return {
    checked: sanitizeCheckedMap(raw.checked),
    notes: sanitizeNotesMap(raw.notes),
    preferences: sanitizePreferences(raw.preferences),
  };
}

export function hasMeaningfulProgress(state: GuidePersistedState): boolean {
  return (
    Object.keys(state.checked).length > 0 ||
    Object.keys(state.notes).length > 0 ||
    (state.preferences.reviewedCutoffs?.length ?? 0) > 0
  );
}

export function hashPersistedState(state: GuidePersistedState): string {
  const checkedKeys = Object.keys(state.checked).sort();
  const noteEntries = Object.keys(state.notes)
    .sort()
    .map((k) => [k, state.notes[k]]);
  const scopes = [...state.preferences.activeScopes].sort();
  return JSON.stringify({
    c: checkedKeys,
    n: noteEntries,
    p: {
      spoilerSafe: state.preferences.spoilerSafe,
      theme: state.preferences.theme,
      platform: state.preferences.platform,
      reviewedCutoffs: [...(state.preferences.reviewedCutoffs ?? [])].sort(),
      activeChapterId: state.preferences.activeChapterId,
      bookmarkedSectionId: state.preferences.bookmarkedSectionId,
      hideCompleted: state.preferences.hideCompleted,
      activeScopes: scopes,
    },
  });
}

export function isSameProgress(a: GuidePersistedState, b: GuidePersistedState): boolean {
  const aChecked = Object.keys(a.checked).sort();
  const bChecked = Object.keys(b.checked).sort();
  if (aChecked.length !== bChecked.length) return false;
  for (let i = 0; i < aChecked.length; i += 1) {
    if (aChecked[i] !== bChecked[i]) return false;
  }
  const aNotes = Object.keys(a.notes).sort();
  const bNotes = Object.keys(b.notes).sort();
  if (aNotes.length !== bNotes.length) return false;
  for (let i = 0; i < aNotes.length; i += 1) {
    const key = aNotes[i]!;
    if (key !== bNotes[i] || a.notes[key] !== b.notes[key]) return false;
  }
  const aReviewed = a.preferences.reviewedCutoffs ?? [];
  const bReviewed = b.preferences.reviewedCutoffs ?? [];
  return aReviewed.length === bReviewed.length && aReviewed.every((id) => bReviewed.includes(id));
}

export function mergeStates(
  local: GuidePersistedState,
  cloud: GuidePersistedState,
  base: GuidePersistedState | null = null,
): GuidePersistedState {
  const mergedChecked: Record<string, true> = {};
  const allCheckedKeys = new Set([
    ...Object.keys(local.checked),
    ...Object.keys(cloud.checked),
  ]);
  for (const key of allCheckedKeys) {
    const inLocal = Object.prototype.hasOwnProperty.call(local.checked, key);
    const inCloud = Object.prototype.hasOwnProperty.call(cloud.checked, key);
    if (inLocal && inCloud) {
      mergedChecked[key] = true;
    } else if (base) {
      const inBase = Object.prototype.hasOwnProperty.call(base.checked, key);
      // 3-way merge: if a key was in base and one side deliberately unchecked it, honor the uncheck.
      // If a key is newly checked on either side (not in base), include it.
      if (!inBase) {
        mergedChecked[key] = true;
      }
    } else {
      // No common base (e.g. initial guest -> cloud sign-in): safe union preserves all progress.
      mergedChecked[key] = true;
    }
  }

  const safeSlice = (text: string, maxLen: number): string => {
    if (text.length <= maxLen) return text;
    if (maxLen <= 0) return '';
    const lastCode = text.charCodeAt(maxLen - 1);
    // Avoid splitting a UTF-16 surrogate pair mid-character
    if (lastCode >= 0xd800 && lastCode <= 0xdbff) {
      return text.slice(0, maxLen - 1);
    }
    return text.slice(0, maxLen);
  };

  const mergedNotes: Record<string, string> = {};
  const allNoteKeys = new Set([...Object.keys(local.notes), ...Object.keys(cloud.notes)]);
  const sep = '\n---\n[Cloud]: ';
  const budget = MAX_NOTE_LENGTH - sep.length;
  const maxHalf = Math.floor(budget / 2);

  for (const key of allNoteKeys) {
    const localVal = Object.prototype.hasOwnProperty.call(local.notes, key)
      ? local.notes[key]!
      : undefined;
    const cloudVal = Object.prototype.hasOwnProperty.call(cloud.notes, key)
      ? cloud.notes[key]!
      : undefined;
    const baseVal =
      base && Object.prototype.hasOwnProperty.call(base.notes, key)
        ? base.notes[key]!
        : undefined;

    if (localVal === undefined && cloudVal !== undefined) {
      if (!base || baseVal !== cloudVal) {
        mergedNotes[key] = cloudVal;
      }
    } else if (cloudVal === undefined && localVal !== undefined) {
      if (!base || baseVal !== localVal) {
        mergedNotes[key] = localVal;
      }
    } else if (localVal !== undefined && cloudVal !== undefined) {
      if (localVal.trim() === cloudVal.trim()) {
        mergedNotes[key] = localVal;
      } else if (base && localVal === baseVal) {
        mergedNotes[key] = cloudVal;
      } else if (base && cloudVal === baseVal) {
        mergedNotes[key] = localVal;
      } else {
        const lTrim = localVal.trim();
        const cTrim = cloudVal.trim();
        if (lTrim.length + cTrim.length <= budget) {
          mergedNotes[key] = `${lTrim}${sep}${cTrim}`;
        } else if (lTrim.length <= maxHalf) {
          mergedNotes[key] = `${lTrim}${sep}${safeSlice(cTrim, budget - lTrim.length)}`;
        } else if (cTrim.length <= maxHalf) {
          mergedNotes[key] = `${safeSlice(lTrim, budget - cTrim.length)}${sep}${cTrim}`;
        } else {
          mergedNotes[key] = `${safeSlice(lTrim, maxHalf)}${sep}${safeSlice(cTrim, budget - maxHalf)}`;
        }
      }
    }
  }

  const localReviewed = local.preferences.reviewedCutoffs ?? [];
  const cloudReviewed = cloud.preferences.reviewedCutoffs ?? [];
  const mergedReviewed = new Set(localReviewed);
  for (const id of cloudReviewed) mergedReviewed.add(id);
  // Only undo a review that was present in the common save. Otherwise keep either side's review.
  for (const id of base?.preferences.reviewedCutoffs ?? []) {
    if (!localReviewed.includes(id) || !cloudReviewed.includes(id)) mergedReviewed.delete(id);
  }

  return {
    checked: sanitizeCheckedMap(mergedChecked),
    notes: sanitizeNotesMap(mergedNotes),
    preferences: sanitizePreferences({
      ...local.preferences,
      platform: local.preferences.platform ?? cloud.preferences.platform,
      reviewedCutoffs: [...mergedReviewed].sort(),
    }),
  };
}

export function buildSyncConflict(
  local: GuidePersistedState,
  cloud: GuidePersistedState,
  base: GuidePersistedState | null = null,
  reason: 'initial-load' | 'concurrent-write' = 'initial-load',
): SyncConflict {
  const localOnlyKeys = Object.keys(local.checked)
    .filter((k) => !Object.prototype.hasOwnProperty.call(cloud.checked, k))
    .sort();
  const cloudOnlyKeys = Object.keys(cloud.checked)
    .filter((k) => !Object.prototype.hasOwnProperty.call(local.checked, k))
    .sort();
  const allNoteKeys = new Set([...Object.keys(local.notes), ...Object.keys(cloud.notes)]);
  const differingNoteKeys = Array.from(allNoteKeys)
    .filter((k) => {
      const lv = Object.prototype.hasOwnProperty.call(local.notes, k) ? local.notes[k]! : '';
      const cv = Object.prototype.hasOwnProperty.call(cloud.notes, k) ? cloud.notes[k]! : '';
      return lv !== cv;
    })
    .sort();

  return {
    local,
    cloud,
    merged: mergeStates(local, cloud, base),
    base,
    reason,
    localOnlyKeys,
    cloudOnlyKeys,
    differingNoteKeys,
  };
}

export interface GuideBackupEnvelope {
  format: typeof EXPORT_FORMAT_ID;
  guideSlug: string;
  schemaVersion: 2;
  exportedAt: string;
  checked: string[];
  notes: Record<string, string>;
  preferences: GuidePreferences;
}

export function serializeBackupJson(
  state: GuidePersistedState,
  guideSlug: string,
): string {
  const envelope: GuideBackupEnvelope = {
    format: EXPORT_FORMAT_ID,
    guideSlug,
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    checked: Object.keys(state.checked).sort(),
    notes: sanitizeNotesMap(state.notes),
    preferences: sanitizePreferences(state.preferences),
  };
  return JSON.stringify(envelope, null, 2);
}

export function parseAndValidateBackupJson(
  rawText: string,
  expectedGuideSlug: string,
): GuidePersistedState {
  if (typeof rawText !== 'string' || rawText.trim().length === 0) {
    throw new Error('Backup file is empty.');
  }
  const byteLength = new TextEncoder().encode(rawText).byteLength;
  if (byteLength > MAX_IMPORT_BYTES) {
    throw new Error('Backup file exceeds maximum allowed size (1 MB).');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Backup file is not valid JSON.');
  }

  if (!isPlainRecord(parsed)) {
    throw new Error('Backup root must be a JSON object.');
  }

  for (const forbidden of FORBIDDEN_KEYS) {
    if (Object.prototype.hasOwnProperty.call(parsed, forbidden)) {
      throw new Error(`Backup contains disallowed property "${forbidden}".`);
    }
  }

  if (parsed.format !== EXPORT_FORMAT_ID) {
    throw new Error(
      `Unsupported backup format. Expected "${EXPORT_FORMAT_ID}".`,
    );
  }

  if (parsed.guideSlug !== expectedGuideSlug) {
    throw new Error(
      `Backup belongs to guide "${String(parsed.guideSlug).slice(0, 64)}", expected "${expectedGuideSlug}".`,
    );
  }

  if (parsed.schemaVersion !== 2) {
    throw new Error('Unsupported backup schema version.');
  }

  if (!Array.isArray(parsed.checked) && !isPlainRecord(parsed.checked)) {
    throw new Error('Backup "checked" field must be an array or object.');
  }
  if (Array.isArray(parsed.checked) && parsed.checked.length > MAX_CHECKED_KEYS) {
    throw new Error(`Backup exceeds maximum ${MAX_CHECKED_KEYS} checked items.`);
  }
  if (
    Array.isArray(parsed.checked) &&
    parsed.checked.some((entry) => typeof entry !== 'string' || !isSafeStorageKey(entry))
  ) {
    throw new Error('Backup "checked" array contains invalid item keys.');
  }
  if (isPlainRecord(parsed.checked)) {
    const checkedEntries = Object.entries(parsed.checked);
    if (checkedEntries.length > MAX_CHECKED_KEYS) {
      throw new Error(`Backup exceeds maximum ${MAX_CHECKED_KEYS} checked items.`);
    }
    for (const [k, v] of checkedEntries) {
      if (!isSafeStorageKey(k) || typeof v !== 'boolean') {
        throw new Error('Backup "checked" object contains invalid item keys or values.');
      }
    }
  }

  if (parsed.notes !== undefined) {
    if (!isPlainRecord(parsed.notes)) {
      throw new Error('Backup "notes" field must be an object.');
    }
    const noteKeys = Object.keys(parsed.notes);
    if (noteKeys.length > MAX_NOTE_KEYS) {
      throw new Error(`Backup exceeds maximum ${MAX_NOTE_KEYS} notes.`);
    }
    for (const k of noteKeys) {
      if (Object.prototype.hasOwnProperty.call(parsed.notes, '__proto__') || !isSafeStorageKey(k)) {
        throw new Error('Backup "notes" contains an invalid key.');
      }
      if (typeof parsed.notes[k] !== 'string') {
        throw new Error(`Backup note "${k}" must be a string.`);
      }
    }
  }

  return {
    checked: sanitizeCheckedMap(parsed.checked),
    notes: sanitizeNotesMap(parsed.notes ?? {}),
    preferences: sanitizePreferences(parsed.preferences),
  };
}
