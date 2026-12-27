import { describe, expect, it } from 'vitest';
import {
  createDefaultState,
  hashPersistedState,
  MAX_NOTE_LENGTH,
  mergeStates,
  parsePersistedState,
} from '../src/lib/storage';
import {
  GuideSyncEngine,
  type CloudSyncAdapter,
  type ConditionalWriteResult,
} from '../src/lib/syncEngine';
import type { GuidePersistedState, SyncConflict, SyncStatus } from '../src/types/guide';

function createHarness(initialCloud: Record<string, GuidePersistedState | null> = {}) {
  const cloudStore = new Map<string, GuidePersistedState | null>(Object.entries(initialCloud));
  const localStore = new Map<string, GuidePersistedState>();
  let failNextRead = false;
  let readCalls = 0;
  let writeCalls = 0;

  let currentState = createDefaultState();
  let currentStatus: SyncStatus = 'signed-out';
  let currentError: string | null = null;
  let currentConflict: SyncConflict | null = null;

  const adapter: CloudSyncAdapter = {
    readCloud: async (uid: string) => {
      readCalls += 1;
      if (failNextRead) {
        failNextRead = false;
        throw new Error('Simulated offline read failure');
      }
      const doc = cloudStore.get(uid) ?? null;
      return doc ? parsePersistedState(structuredClone(doc)) : null;
    },
    writeCloudConditional: async (
      uid: string,
      nextState: GuidePersistedState,
      expectedRemoteHash: string | null,
    ): Promise<ConditionalWriteResult> => {
      writeCalls += 1;
      const remote = cloudStore.get(uid) ?? null;
      const remoteHash = remote ? hashPersistedState(remote) : null;
      const nextHash = hashPersistedState(nextState);

      if (remoteHash === nextHash) {
        return { status: 'saved', hash: nextHash };
      }
      if (remoteHash !== expectedRemoteHash && remote !== null) {
        return {
          status: 'conflict',
          remoteState: parsePersistedState(structuredClone(remote)),
          remoteHash: remoteHash!,
        };
      }
      cloudStore.set(uid, parsePersistedState(structuredClone(nextState)));
      return { status: 'saved', hash: nextHash };
    },
    readLocal: (uid: string | null) => {
      const key = uid ?? '__guest__';
      const val = localStore.get(key);
      return val ? parsePersistedState(structuredClone(val)) : createDefaultState();
    },
    writeLocal: (uid: string | null, state: GuidePersistedState) => {
      const key = uid ?? '__guest__';
      localStore.set(key, parsePersistedState(structuredClone(state)));
      return true;
    },
  };

  const engine = new GuideSyncEngine(currentState, adapter, {
    onStateChange: (s) => {
      currentState = s;
    },
    onStatusChange: (st) => {
      currentStatus = st;
    },
    onErrorChange: (e) => {
      currentError = e;
    },
    onConflictChange: (c) => {
      currentConflict = c;
    },
  });

  return {
    engine,
    cloudStore,
    localStore,
    setFailNextRead: (v: boolean) => {
      failNextRead = v;
    },
    getReadCalls: () => readCalls,
    getWriteCalls: () => writeCalls,
    getState: () => currentState,
    getStatus: () => currentStatus,
    getError: () => currentError,
    getConflict: () => currentConflict,
  };
}

describe('GuideSyncEngine conflict safety & optimistic concurrency', () => {
  it('NEVER overwrites an existing cloud save when initial getDoc fails and user triggers retrySync', async () => {
    const cloudSave = parsePersistedState({
      checked: { 'mission-64': true, 'acc-gold-watch': true },
      notes: { 'ch-11': 'All 64 missions 5-starred!' },
    });
    const h = createHarness({ 'user-1': cloudSave });
    h.setFailNextRead(true);

    // User had local guest progress before signing in while offline
    const guestState = parsePersistedState({
      checked: { 'ch01-cp-01': true },
      notes: { 'ch-01': 'Fresh browser' },
    });
    h.engine.setLocalState(guestState, true);

    await h.engine.handleAuthChange('user-1');
    expect(h.getStatus()).toBe('error');
    expect(h.getWriteCalls()).toBe(0);
    // Guest progress MUST NOT have leaked into user-1's localStorage bucket yet
    expect(h.localStore.has('user-1')).toBe(false);

    // Retry MUST re-read cloud first and open a conflict modal — NEVER clobber cloud!
    await h.engine.retrySync();
    expect(h.getReadCalls()).toBe(2);
    expect(h.getWriteCalls()).toBe(0);
    expect(h.getStatus()).toBe('conflict');
    expect(h.getConflict()?.cloud.checked['mission-64']).toBe(true);
    expect(h.cloudStore.get('user-1')?.checked['mission-64']).toBe(true);
  });

  it('aborts write and opens a 3-way conflict if another device updated Firestore concurrently', async () => {
    const initialCloud = parsePersistedState({
      checked: { 'ch01-cp-01': true, 'ch01-cp-02': true },
      notes: { 'ch-01': 'Base note' },
    });
    const h = createHarness({ 'user-1': initialCloud });

    await h.engine.handleAuthChange('user-1');
    expect(h.getStatus()).toBe('saved');

    // Device B concurrently updates Firestore: checks ch02-cp-01 and UNCHECKS ch01-cp-02
    const deviceBState = parsePersistedState({
      checked: { 'ch01-cp-01': true, 'ch02-cp-01': true },
      notes: { 'ch-01': 'Base note', 'ch-02': 'Device B note' },
    });
    h.cloudStore.set('user-1', deviceBState);

    // Device A locally checks ch01-cp-03 and tries to drain cloud writes
    const deviceAState = parsePersistedState({
      checked: { 'ch01-cp-01': true, 'ch01-cp-02': true, 'ch01-cp-03': true },
      notes: { 'ch-01': 'Base note' },
    });
    h.engine.setLocalState(deviceAState, true);
    await h.engine.drainCloudWrites();

    // Device A's write MUST abort without clobbering Device B!
    expect(h.getStatus()).toBe('conflict');
    expect(h.getConflict()?.reason).toBe('concurrent-write');
    expect(h.cloudStore.get('user-1')?.checked['ch02-cp-01']).toBe(true);
    expect(h.cloudStore.get('user-1')?.checked['ch01-cp-03']).toBeUndefined();

    // 3-way merged state MUST include Device A's ch01-cp-03 AND Device B's ch02-cp-01
    // AND honor Device B's deliberate uncheck of ch01-cp-02!
    const merged = h.getConflict()!.merged;
    expect(merged.checked['ch01-cp-01']).toBe(true);
    expect(merged.checked['ch01-cp-03']).toBe(true);
    expect(merged.checked['ch02-cp-01']).toBe(true);
    expect(merged.checked['ch01-cp-02']).toBeUndefined();

    // Resolving with 'merge' writes cleanly to Firestore
    await h.engine.resolveConflict('merge');
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('user-1')?.checked['ch01-cp-03']).toBe(true);
    expect(h.cloudStore.get('user-1')?.checked['ch02-cp-01']).toBe(true);
    expect(h.cloudStore.get('user-1')?.checked['ch01-cp-02']).toBeUndefined();
  });

  it('preserves BOTH long notes proportionally when merging two 4000-char notes', () => {
    const local = parsePersistedState({
      notes: { 'ch-11': 'L'.repeat(MAX_NOTE_LENGTH) },
    });
    const cloud = parsePersistedState({
      notes: { 'ch-11': 'C'.repeat(MAX_NOTE_LENGTH) },
    });
    const merged = mergeStates(local, cloud);
    const note = merged.notes['ch-11']!;
    expect(note.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    expect(note).toContain('LLL');
    expect(note).toContain('[Cloud]: CCC');
  });

  it('preserves cloud preferences on fresh sign-in when checked/notes are empty', async () => {
    const cloudSave = parsePersistedState({
      checked: {},
      notes: {},
      preferences: {
        spoilerSafe: false,
        theme: 'light',
        activeChapterId: 'ch-11',
        hideCompleted: true,
        activeScopes: ['base', 'missable'],
      },
    });
    const h = createHarness({ 'user-2': cloudSave });
    await h.engine.handleAuthChange('user-2');
    expect(h.getStatus()).toBe('saved');
    expect(h.getState().preferences.theme).toBe('light');
    expect(h.getState().preferences.activeChapterId).toBe('ch-11');
    expect(h.getState().preferences.spoilerSafe).toBe(false);
  });

  it('prompts guest-to-empty-cloud confirmation without leaking guest progress into uid localStorage beforehand', async () => {
    const h = createHarness({ 'user-new': null });
    const guest = parsePersistedState({ checked: { 'sph-ch01-01': true } });
    h.engine.setLocalState(guest, true);

    await h.engine.handleAuthChange('user-new');
    expect(h.getStatus()).toBe('conflict');
    expect(h.localStore.has('user-new')).toBe(false);
    expect(h.cloudStore.get('user-new')).toBeNull();

    // Choosing 'cloud' keeps the fresh account clean without uploading guest progress
    await h.engine.resolveConflict('cloud');
    expect(h.getStatus()).toBe('saved');
    expect(h.getState().checked).toEqual({});
    expect(h.cloudStore.get('user-new')).toBeNull();
  });

  it('sanitizes raw Firestore SDK error messages so internal UIDs/paths never reach the UI', async () => {
    const h = createHarness({});
    const leakingAdapter: CloudSyncAdapter = {
      readCloud: async () => {
        const err = new Error('Missing permissions on /users/secret-uid-999/guides/ff13') as Error & {
          code?: string;
        };
        err.code = 'permission-denied';
        throw err;
      },
      writeCloudConditional: async () => ({ status: 'saved', hash: 'x' }),
      readLocal: () => createDefaultState(),
      writeLocal: () => true,
    };
    let errorMsg: string | null = null;
    const engine = new GuideSyncEngine(createDefaultState(), leakingAdapter, {
      onStateChange: () => {},
      onStatusChange: () => {},
      onErrorChange: (e) => {
        errorMsg = e;
      },
      onConflictChange: () => {},
    });
    await engine.handleAuthChange('secret-uid-999');
    expect(errorMsg).toBeTruthy();
    expect(errorMsg).not.toContain('secret-uid-999');
    expect(errorMsg).not.toMatch(/Firestore/i);
    expect(errorMsg).toContain('Could not sync your save right now.');
    // Keep harness referenced so unused lint stays clean
    expect(h.getWriteCalls()).toBe(0);
  });

  it('persists guest edits to :guest during offline initial cloud read failure without leaking into :uid', async () => {
    const cloudSave = parsePersistedState({ checked: { 'mission-64': true } });
    const h = createHarness({ 'user-off': cloudSave });
    h.setFailNextRead(true);

    const guestBefore = parsePersistedState({ checked: { 'ch01-cp-01': true } });
    h.engine.setLocalState(guestBefore, true);
    await h.engine.handleAuthChange('user-off');
    expect(h.getStatus()).toBe('error');

    // User makes another edit while offline awaiting cloud read
    const guestDuring = parsePersistedState({
      checked: { 'ch01-cp-01': true, 'ch01-cp-02': true },
    });
    h.engine.setLocalState(guestDuring, true);
    expect(h.localStore.get('__guest__')?.checked['ch01-cp-02']).toBe(true);
    expect(h.localStore.has('user-off')).toBe(false);
  });

  it('never deadlocks when auth generation changes while an earlier cloud read is still pending', async () => {
    let resolveFirstRead: ((val: GuidePersistedState | null) => void) | null = null;
    const firstReadPromise = new Promise<GuidePersistedState | null>((resolve) => {
      resolveFirstRead = resolve;
    });
    const cloudB = parsePersistedState({ checked: { 'mission-07': true } });
    let status: SyncStatus = 'signed-out';
    let state = createDefaultState();

    const engine = new GuideSyncEngine(
      createDefaultState(),
      {
        readCloud: async (uid) => (uid === 'user-a' ? firstReadPromise : cloudB),
        writeCloudConditional: async (_u, next) => ({
          status: 'saved',
          hash: hashPersistedState(next),
        }),
        readLocal: () => createDefaultState(),
        writeLocal: () => true,
      },
      {
        onStateChange: (s) => {
          state = s;
        },
        onStatusChange: (st) => {
          status = st;
        },
        onErrorChange: () => {},
        onConflictChange: () => {},
      },
    );

    const pA = engine.handleAuthChange('user-a');
    engine.dispose();
    const pB = engine.handleAuthChange('user-b');
    resolveFirstRead!(null);
    await Promise.all([pA, pB]);

    expect(status).toBe('saved');
    expect(state.checked['mission-07']).toBe(true);
  });

  it('auto-reconciles concurrent preference-only changes without raising a blocking conflict modal', async () => {
    const initial = parsePersistedState({
      checked: { 'ch01-cp-01': true },
      preferences: { theme: 'dark', activeChapterId: 'ch-01' },
    });
    const h = createHarness({ 'user-pref': initial });
    await h.engine.handleAuthChange('user-pref');
    expect(h.getStatus()).toBe('saved');

    // Another tab changes theme to light (same checked/notes)
    h.cloudStore.set(
      'user-pref',
      parsePersistedState({
        checked: { 'ch01-cp-01': true },
        preferences: { theme: 'light', activeChapterId: 'ch-01' },
      }),
    );

    // This tab changes activeChapterId to ch-03 (same checked/notes)
    h.engine.setLocalState(
      parsePersistedState({
        checked: { 'ch01-cp-01': true },
        preferences: { theme: 'dark', activeChapterId: 'ch-03' },
      }),
      true,
    );
    await h.engine.drainCloudWrites();

    expect(h.getConflict()).toBeNull();
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('user-pref')?.preferences.activeChapterId).toBe('ch-03');
  });

  it('detects and merges differing reviewedCutoffs and preserves cloud platform during conflict resolution', async () => {
    const cloudSave = parsePersistedState({
      preferences: { platform: 'ps3', reviewedCutoffs: ['ponr-ch04'] },
    });
    const h = createHarness({ 'user-1': cloudSave });

    const guestState = parsePersistedState({
      preferences: { reviewedCutoffs: ['ponr-ch01'] },
    });
    h.engine.setLocalState(guestState, true);

    await h.engine.handleAuthChange('user-1');
    expect(h.getStatus()).toBe('conflict');
    expect(h.getConflict()?.merged.preferences.platform).toBe('ps3');
    expect(h.getConflict()?.merged.preferences.reviewedCutoffs).toEqual([
      'ponr-ch01',
      'ponr-ch04',
    ]);

    await h.engine.resolveConflict('merge');
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('user-1')?.preferences.platform).toBe('ps3');
    expect(h.cloudStore.get('user-1')?.preferences.reviewedCutoffs).toEqual([
      'ponr-ch01',
      'ponr-ch04',
    ]);
  });

  it('keeps a new review and an undo of the last review when two devices save concurrently', async () => {
    const h = createHarness({
      'user-1': parsePersistedState({ preferences: { reviewedCutoffs: ['ponr-ch01'] } }),
    });
    await h.engine.handleAuthChange('user-1');

    h.cloudStore.set('user-1', parsePersistedState({
      preferences: { platform: 'ps3', reviewedCutoffs: ['ponr-ch01', 'ponr-ch02'] },
    }));
    h.engine.setLocalState(parsePersistedState({ preferences: { reviewedCutoffs: [] } }));
    await h.engine.drainCloudWrites();
    expect(h.getStatus()).toBe('conflict');

    await h.engine.resolveConflict('merge');
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('user-1')?.preferences).toMatchObject({
      platform: 'ps3',
      reviewedCutoffs: ['ponr-ch02'],
    });
  });
});
