import { describe, expect, it } from 'vitest';
import {
  buildSyncConflict,
  createDefaultState,
  EXPORT_FORMAT_ID,
  hasMeaningfulProgress,
  hashPersistedState,
  isSameProgress,
  MAX_IMPORT_BYTES,
  mergeStates,
  parseAndValidateBackupJson,
  parsePersistedState,
  serializeBackupJson,
} from '../src/lib/storage';

describe('FFXIII storage, conflict merge, and backup validation', () => {
  it('initializes with Spoiler-Safe Mode ON by default', () => {
    const state = createDefaultState();
    expect(state.preferences.spoilerSafe).toBe(true);
    expect(state.preferences.theme).toBe('dark');
    expect(state.checked).toEqual({});
    expect(state.notes).toEqual({});
  });

  it('produces deterministic hashes regardless of object key insertion order', () => {
    const a = parsePersistedState({
      checked: { 'mission-02': true, 'mission-01': true },
      notes: { 'ch-02': 'Beta', 'ch-01': 'Alpha' },
      preferences: { spoilerSafe: true, theme: 'dark', activeScopes: ['postgame', 'base'] },
    });
    const b = parsePersistedState({
      checked: { 'mission-01': true, 'mission-02': true },
      notes: { 'ch-01': 'Alpha', 'ch-02': 'Beta' },
      preferences: { spoilerSafe: true, theme: 'dark', activeScopes: ['base', 'postgame'] },
    });
    expect(hashPersistedState(a)).toBe(hashPersistedState(b));
    expect(isSameProgress(a, b)).toBe(true);
  });

  it('detects sync conflicts across both checked items and notes without losing cloud notes', () => {
    const local = parsePersistedState({
      checked: { 'wpn-blazefire': true, 'acc-ember-ring': true },
      notes: { 'ch-11': 'Farming Mahhabara' },
    });
    const cloud = parsePersistedState({
      checked: { 'wpn-blazefire': true, 'mission-07': true },
      notes: { 'ch-11': 'Unlocked Chocobos', 'ch-13': 'Saved before Orphan' },
    });

    expect(isSameProgress(local, cloud)).toBe(false);
    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.localOnlyKeys).toEqual(['acc-ember-ring']);
    expect(conflict.cloudOnlyKeys).toEqual(['mission-07']);
    expect(conflict.differingNoteKeys).toEqual(['ch-11', 'ch-13']);

    // Cloud option preserves full cloud notes & checked items
    expect(conflict.cloud.notes['ch-13']).toBe('Saved before Orphan');
    expect(conflict.cloud.checked['mission-07']).toBe(true);

    // Merged option keeps both checked sets and preserves both differing notes
    const merged = mergeStates(local, cloud);
    expect(Object.keys(merged.checked).sort()).toEqual([
      'acc-ember-ring',
      'mission-07',
      'wpn-blazefire',
    ]);
    expect(merged.notes['ch-13']).toBe('Saved before Orphan');
    expect(merged.notes['ch-11']).toContain('Farming Mahhabara');
    expect(merged.notes['ch-11']).toContain('Unlocked Chocobos');
  });

  it('round-trips valid JSON backups cleanly', () => {
    const original = parsePersistedState({
      checked: { 'ach-ultimate-hero': true, 'mission-64': true },
      notes: { global: 'Keep all 6 elemental charms!' },
      preferences: {
        spoilerSafe: false,
        theme: 'light',
        activeChapterId: 'ch-11',
        bookmarkedSectionId: 'sec-ch03-04-forgotten-commons',
        hideCompleted: true,
        activeScopes: ['base', 'missable'],
      },
    });
    const json = serializeBackupJson(original, 'ff13');
    const restored = parseAndValidateBackupJson(json, 'ff13');
    expect(restored).toEqual(original);
    expect(restored.preferences.bookmarkedSectionId).toBe('sec-ch03-04-forgotten-commons');
  });

  it('keeps old saves readable and rejects malformed route bookmarks', () => {
    const stored = { checked: { 'sph-ch01-01': true }, preferences: { activeChapterId: 'ch-01' } };
    const legacy = parsePersistedState(stored);
    expect(legacy.checked['sph-ch01-01']).toBe(true);
    expect(legacy.preferences.bookmarkedSectionId).toBeUndefined();
    for (const bookmark of ['../ch-01', 'sec-ch00-nope', 'sec-ch01-<invalid>', 'x'.repeat(200)]) {
      const prefs = parsePersistedState({ preferences: { ...stored.preferences, bookmarkedSectionId: bookmark } }).preferences;
      expect(prefs.bookmarkedSectionId).toBeUndefined();
    }
    const bookmarked = parsePersistedState({ ...stored, preferences: { ...stored.preferences, bookmarkedSectionId: 'sec-postgame-01-clear-save-growth-egg' } });
    expect(hashPersistedState(bookmarked)).not.toBe(hashPersistedState(legacy));
  });

  it('rejects malformed JSON, wrong guideSlug, oversize payloads, and prototype pollution keys', () => {
    expect(() => parseAndValidateBackupJson('', 'ff13')).toThrow(/empty/i);
    expect(() => parseAndValidateBackupJson('{bad json', 'ff13')).toThrow(/not valid JSON/i);

    const wrongSlug = JSON.stringify({
      format: EXPORT_FORMAT_ID,
      guideSlug: 'ff13-2',
      schemaVersion: 2,
      checked: [],
    });
    expect(() => parseAndValidateBackupJson(wrongSlug, 'ff13')).toThrow(/expected "ff13"/i);

    const pollutedRoot =
      '{"__proto__":{"polluted":true},"format":"' +
      EXPORT_FORMAT_ID +
      '","guideSlug":"ff13","schemaVersion":2,"checked":[]}';
    expect(() => parseAndValidateBackupJson(pollutedRoot, 'ff13')).toThrow(/disallowed/i);

    const pollutedChecked = JSON.stringify({
      format: EXPORT_FORMAT_ID,
      guideSlug: 'ff13',
      schemaVersion: 2,
      checked: ['constructor'],
    });
    expect(() => parseAndValidateBackupJson(pollutedChecked, 'ff13')).toThrow(/invalid item keys/i);

    const protoShadow = JSON.stringify({
      format: EXPORT_FORMAT_ID,
      guideSlug: 'ff13',
      schemaVersion: 2,
      checked: ['toString'],
    });
    expect(() => parseAndValidateBackupJson(protoShadow, 'ff13')).toThrow(/invalid item keys/i);

    const badObjChecked = JSON.stringify({
      format: EXPORT_FORMAT_ID,
      guideSlug: 'ff13',
      schemaVersion: 2,
      checked: { 'mission-01': 'yes' },
    });
    expect(() => parseAndValidateBackupJson(badObjChecked, 'ff13')).toThrow(/invalid item keys or values/i);

    const oversize = 'x'.repeat(MAX_IMPORT_BYTES + 10);
    expect(() => parseAndValidateBackupJson(oversize, 'ff13')).toThrow(/maximum allowed size/i);
  });

  it('round-trips and 3-way merges additive mission-clear-XX keys alongside legacy mission-XX keys', () => {
    const base = parsePersistedState({
      checked: { 'mission-clear-01': true, 'mission-clear-02': true, 'mission-02': true },
    });
    const raw = serializeBackupJson(base, 'ff13');
    const restored = parseAndValidateBackupJson(raw, 'ff13');
    expect(restored.checked).toEqual({
      'mission-clear-01': true,
      'mission-clear-02': true,
      'mission-02': true,
    });

    const deviceA = parsePersistedState({ checked: { 'mission-clear-02': true, 'mission-02': true } }); // unchecked clear-01
    const deviceB = parsePersistedState({
      checked: { 'mission-clear-01': true, 'mission-01': true, 'mission-clear-02': true, 'mission-02': true },
    }); // upgraded 01 to 5-star
    const merged = mergeStates(deviceA, deviceB, base);
    expect(merged.checked['mission-01']).toBe(true);
  });

  it('round-trips, compares, and 3-way merges reviewedCutoffs and platform fallback without losing cloud data', () => {
    const reviewedOnly = parsePersistedState({
      preferences: {
        platform: 'ps3',
        reviewedCutoffs: ['ponr-ch04', 'ponr-ch01'],
      },
    });
    expect(hasMeaningfulProgress(reviewedOnly)).toBe(true);
    expect(hasMeaningfulProgress(createDefaultState())).toBe(false);

    // Order-independent equality for reviewedCutoffs
    const sameDifferentOrder = parsePersistedState({
      preferences: {
        platform: 'pc',
        reviewedCutoffs: ['ponr-ch01', 'ponr-ch04'],
      },
    });
    expect(isSameProgress(reviewedOnly, sameDifferentOrder)).toBe(true);
    expect(isSameProgress(reviewedOnly, createDefaultState())).toBe(false);

    // JSON backup round-trip preserves platform and reviewedCutoffs
    const raw = serializeBackupJson(reviewedOnly, 'ff13');
    const restored = parseAndValidateBackupJson(raw, 'ff13');
    expect(restored.preferences.platform).toBe('ps3');
    expect(restored.preferences.reviewedCutoffs).toEqual(['ponr-ch04', 'ponr-ch01']);

    // Initial guest -> cloud merge (no base) unions reviewedCutoffs and falls back to cloud platform
    const guestLocal = parsePersistedState({
      preferences: { reviewedCutoffs: ['ponr-ch01'] },
    });
    const cloudSave = parsePersistedState({
      preferences: { platform: 'ps3', reviewedCutoffs: ['ponr-ch04', 'trap-elemental-rings-charms'] },
    });
    const combinedInitial = mergeStates(guestLocal, cloudSave, null);
    expect(combinedInitial.preferences.platform).toBe('ps3');
    expect(combinedInitial.preferences.reviewedCutoffs).toEqual([
      'ponr-ch01',
      'ponr-ch04',
      'trap-elemental-rings-charms',
    ]);

    // Explicit local platform wins over cloud platform
    const localWithPlatform = parsePersistedState({
      preferences: { platform: 'xbox', reviewedCutoffs: ['ponr-ch01'] },
    });
    expect(mergeStates(localWithPlatform, cloudSave, null).preferences.platform).toBe('xbox');

    // 3-way merge honors intentional un-review while preserving new reviews from both devices
    const base = parsePersistedState({
      preferences: { platform: 'ps3', reviewedCutoffs: ['ponr-ch01', 'ponr-ch02', 'ponr-ch03'] },
    });
    const deviceA = parsePersistedState({
      preferences: { reviewedCutoffs: ['ponr-ch01', 'ponr-ch03', 'ponr-ch04'] }, // un-reviewed ch02, added ch04
    });
    const deviceB = parsePersistedState({
      preferences: { platform: 'ps3', reviewedCutoffs: ['ponr-ch01', 'ponr-ch02', 'ponr-ch05'] }, // un-reviewed ch03, added ch05
    });
    const merged3Way = mergeStates(deviceA, deviceB, base);
    expect(merged3Way.preferences.platform).toBe('ps3');
    expect(merged3Way.preferences.reviewedCutoffs).toEqual(['ponr-ch01', 'ponr-ch04', 'ponr-ch05']);
  });
});
