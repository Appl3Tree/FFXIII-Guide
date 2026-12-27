import type { GuidePersistedState, SyncConflict, SyncStatus } from '../types/guide';
import {
  buildSyncConflict,
  createDefaultState,
  hashPersistedState,
  hasMeaningfulProgress,
  isSameProgress,
} from './storage';

export type ConditionalWriteResult =
  | { status: 'saved'; hash: string }
  | { status: 'conflict'; remoteState: GuidePersistedState; remoteHash: string };

export interface CloudSyncAdapter {
  readCloud: (uid: string) => Promise<GuidePersistedState | null>;
  writeCloudConditional: (
    uid: string,
    nextState: GuidePersistedState,
    expectedRemoteHash: string | null,
  ) => Promise<ConditionalWriteResult>;
  readLocal: (uid: string | null) => GuidePersistedState;
  hasLocalRecord?: (uid: string | null) => boolean;
  writeLocal: (uid: string | null, state: GuidePersistedState) => boolean;
}

export interface SyncEngineCallbacks {
  onStateChange: (state: GuidePersistedState) => void;
  onStatusChange: (status: SyncStatus) => void;
  onErrorChange: (error: string | null) => void;
  onConflictChange: (conflict: SyncConflict | null) => void;
}

/**
 * Deterministic, race-safe cloud sync coordinator.
 *
 * Invariants:
 * 1. Never writes to Firestore before a successful cloud read in the current auth generation (`cloudLoaded === true`).
 * 2. `retrySync()` re-runs cloud load when `!cloudLoaded`; it NEVER unconditionally writes over an unread cloud doc.
 * 3. Every write is conditional on `lastSyncedCloudHash` via optimistic-concurrency transaction (`runTransaction`);
 *    if another device modified Firestore concurrently with different progress, the write aborts without clobbering
 *    and opens a 3-way conflict (same-progress preference-only races auto-reconcile cleanly).
 * 4. Guest progress is NEVER written into a signed-in user's `uid` localStorage bucket until cloud resolution confirms it,
 *    while user edits made before resolution continue persisting safely to `:guest` (`persistUid === null`).
 * 5. In-flight read deduplication is generation-scoped (`loadingGen`), so StrictMode / rapid user switches NEVER deadlock.
 */
export class GuideSyncEngine {
  private readonly adapter: CloudSyncAdapter;
  private readonly cb: SyncEngineCallbacks;

  private authGen = 0;
  private activeUid: string | null = null;
  /** The localStorage bucket we are currently authorized to persist user edits to. */
  private persistUid: string | null = null;
  private latestState: GuidePersistedState;

  private cloudLoaded = false;
  private cloudReady = false;
  private lastSyncedCloudHash: string | null | undefined = undefined;
  private lastSyncedBase: GuidePersistedState | null = null;
  /** Generation number of the currently in-flight cloud read, or null. */
  private loadingGen: number | null = null;
  private writeInFlight = false;
  private activeConflict: SyncConflict | null = null;
  private conflictOwnerGen = 0;
  private pendingGuestMigration = false;
  private pendingHasUidCache = false;
  private pendingEmptyCloudDoc = false;

  constructor(
    initialGuestState: GuidePersistedState,
    adapter: CloudSyncAdapter,
    cb: SyncEngineCallbacks,
  ) {
    this.latestState = initialGuestState;
    this.adapter = adapter;
    this.cb = cb;
  }

  public getPersistUid(): string | null {
    return this.persistUid;
  }

  public getActiveUid(): string | null {
    return this.activeUid;
  }

  public isCloudReady(): boolean {
    return this.cloudLoaded && this.cloudReady && !this.activeConflict;
  }

  public getLastSyncedHash(): string | null | undefined {
    return this.lastSyncedCloudHash;
  }

  public setLocalState(next: GuidePersistedState, persist = true): boolean {
    this.latestState = next;
    if (!persist) return true;
    // Persists to `:guest` (persistUid === null) while awaiting guest migration / offline cloud load,
    // and to `:uid:${uid}` once cloud resolution confirms ownership — zero lost edits & zero UID leakage.
    return this.adapter.writeLocal(this.persistUid, next);
  }

  /**
   * Re-evaluate an active conflict if another same-browser tab updated `:uid:${uid}` in localStorage.
   */
  public applyExternalStorageState(external: GuidePersistedState): void {
    this.latestState = external;
    if (
      this.activeConflict &&
      this.activeUid !== null &&
      this.persistUid === this.activeUid &&
      hashPersistedState(external) === this.lastSyncedCloudHash
    ) {
      this.activeConflict = null;
      this.cb.onConflictChange(null);
      this.cloudReady = true;
      this.cb.onStatusChange('saved');
    }
  }

  public dispose(): void {
    this.authGen += 1;
    this.activeUid = null;
    this.persistUid = null;
    this.loadingGen = null;
    this.cloudLoaded = false;
    this.cloudReady = false;
    this.activeConflict = null;
  }

  public async handleAuthChange(nextUid: string | null): Promise<void> {
    const gen = ++this.authGen;
    const prevUid = this.activeUid;
    this.activeUid = nextUid;
    this.activeConflict = null;
    this.pendingEmptyCloudDoc = false;
    this.cb.onConflictChange(null);
    this.cb.onErrorChange(null);

    if (!nextUid) {
      this.cloudLoaded = false;
      this.cloudReady = false;
      this.lastSyncedCloudHash = undefined;
      this.lastSyncedBase = null;
      this.pendingGuestMigration = false;
      this.pendingHasUidCache = false;
      this.persistUid = null;
      const guestState = this.adapter.readLocal(null);
      this.latestState = guestState;
      this.cb.onStateChange(guestState);
      this.cb.onStatusChange('signed-out');
      return;
    }

    const guestSnapshot =
      prevUid === null ? this.latestState : createDefaultState();
    const uidCachedState = this.adapter.readLocal(nextUid);
    const hasUidProgress = hasMeaningfulProgress(uidCachedState);
    const hasUidRecord = this.adapter.hasLocalRecord
      ? this.adapter.hasLocalRecord(nextUid)
      : hasUidProgress;
    const guestHas = hasMeaningfulProgress(guestSnapshot);

    const isGuestMigration = prevUid === null && !hasUidProgress && guestHas;
    const localCandidate = hasUidProgress
      ? uidCachedState
      : isGuestMigration
        ? guestSnapshot
        : hasUidRecord
          ? uidCachedState
          : guestSnapshot;

    this.pendingHasUidCache = hasUidProgress || hasUidRecord;
    this.pendingGuestMigration = isGuestMigration;
    // Hold persistUid = null during guest migration so guest edits stay in `:guest` until confirmed
    this.persistUid = isGuestMigration ? null : nextUid;
    this.latestState = localCandidate;
    this.cb.onStateChange(localCandidate);

    this.cloudLoaded = false;
    this.cloudReady = false;
    this.lastSyncedCloudHash = undefined;
    this.lastSyncedBase = null;

    await this.loadCloud(nextUid, gen);
  }

  private formatSyncError(err: unknown, fallback: string): string {
    if (typeof err === 'object' && err !== null && 'code' in err) {
      const code = String((err as { code?: unknown }).code ?? '');
      switch (code) {
        case 'permission-denied':
          return 'Cloud sync was rejected by Firestore security rules. Please sign in again or export a backup.';
        case 'unauthenticated':
          return 'Your session expired. Sign in again to resume cloud sync.';
        case 'unavailable':
        case 'deadline-exceeded':
          return 'Cloud sync is temporarily unavailable. Check your connection and retry.';
        case 'resource-exhausted':
          return 'Cloud sync quota limit reached. Your progress remains safely stored locally.';
        case 'aborted':
        case 'failed-precondition':
          return 'Cloud sync encountered a concurrent update. Click Retry Sync to reconcile.';
        default:
          return `${fallback} (${code}).`;
      }
    }
    return fallback;
  }

  private async loadCloud(uid: string, gen: number): Promise<void> {
    if (this.loadingGen === gen) return;
    this.loadingGen = gen;
    this.cb.onStatusChange('loading-cloud');
    this.cb.onErrorChange(null);

    try {
      const cloudState = await this.adapter.readCloud(uid);
      if (gen !== this.authGen || this.activeUid !== uid) return;

      this.cloudLoaded = true;
      const localNow = this.latestState;
      const localHas = hasMeaningfulProgress(localNow);

      if (!cloudState) {
        this.lastSyncedCloudHash = null;
        this.lastSyncedBase = null;
        this.pendingEmptyCloudDoc = true;

        if (localHas && this.pendingGuestMigration) {
          this.raiseConflict(
            buildSyncConflict(localNow, createDefaultState(), null, 'initial-load'),
            gen,
          );
          return;
        }

        this.persistUid = uid;
        this.pendingGuestMigration = false;
        this.adapter.writeLocal(uid, localNow);
        this.cloudReady = true;

        if (localHas || this.pendingHasUidCache) {
          await this.drainCloudWrites(uid, gen);
        } else {
          this.cb.onStatusChange('saved');
        }
        return;
      }

      const cloudHash = hashPersistedState(cloudState);
      const cloudHas = hasMeaningfulProgress(cloudState);
      this.lastSyncedCloudHash = cloudHash;
      this.lastSyncedBase = cloudState;
      this.pendingEmptyCloudDoc = false;

      if (!localHas && cloudHas) {
        this.adoptCloudState(uid, cloudState, cloudHash);
        return;
      }

      if (isSameProgress(localNow, cloudState)) {
        const localHash = hashPersistedState(localNow);
        if (localHash === cloudHash || !this.pendingHasUidCache) {
          this.adoptCloudState(uid, cloudState, cloudHash);
          return;
        }
        // Same checked/notes, but signed-in UID cache has newer local preferences: sync them safely.
        this.persistUid = uid;
        this.pendingGuestMigration = false;
        this.adapter.writeLocal(uid, localNow);
        this.cloudReady = true;
        await this.drainCloudWrites(uid, gen);
        return;
      }

      this.raiseConflict(
        buildSyncConflict(localNow, cloudState, null, 'initial-load'),
        gen,
      );
    } catch (err) {
      if (gen !== this.authGen || this.activeUid !== uid) return;
      this.cloudLoaded = false;
      this.cloudReady = false;
      this.cb.onStatusChange('error');
      this.cb.onErrorChange(
        this.formatSyncError(
          err,
          'Could not load cloud save. Working with cached local state.',
        ),
      );
    } finally {
      if (this.loadingGen === gen) {
        this.loadingGen = null;
      }
    }
  }

  private adoptCloudState(
    uid: string,
    cloudState: GuidePersistedState,
    cloudHash: string,
  ): void {
    this.persistUid = uid;
    this.pendingGuestMigration = false;
    this.pendingEmptyCloudDoc = false;
    this.lastSyncedCloudHash = cloudHash;
    this.lastSyncedBase = cloudState;
    this.cloudReady = true;
    this.latestState = cloudState;
    this.adapter.writeLocal(uid, cloudState);
    this.cb.onStateChange(cloudState);
    this.cb.onStatusChange('saved');
  }

  private raiseConflict(conflict: SyncConflict, gen: number): void {
    this.cloudReady = false;
    this.conflictOwnerGen = gen;
    this.activeConflict = conflict;
    this.cb.onConflictChange(conflict);
    this.cb.onStatusChange('conflict');
  }

  public async drainCloudWrites(
    uid = this.activeUid,
    gen = this.authGen,
  ): Promise<void> {
    if (!uid) return;
    if (!this.cloudLoaded || !this.cloudReady || this.activeConflict) return;
    if (this.writeInFlight) return;

    this.writeInFlight = true;
    try {
      let prefReconcileAttempts = 0;
      while (
        gen === this.authGen &&
        this.activeUid === uid &&
        this.cloudLoaded &&
        this.cloudReady &&
        !this.activeConflict
      ) {
        const snapshot = this.latestState;
        const hash = hashPersistedState(snapshot);
        if (hash === this.lastSyncedCloudHash) {
          this.cb.onStatusChange('saved');
          break;
        }

        this.cb.onStatusChange('saving');
        this.cb.onErrorChange(null);

        try {
          const expectedHash = this.lastSyncedCloudHash ?? null;
          const result = await this.adapter.writeCloudConditional(
            uid,
            snapshot,
            expectedHash,
          );
          if (gen !== this.authGen || this.activeUid !== uid) break;

          if (result.status === 'conflict') {
            // 1. If latest local state already matches remote (e.g. follower tab race), converge silently.
            if (hashPersistedState(this.latestState) === result.remoteHash) {
              this.lastSyncedCloudHash = result.remoteHash;
              this.lastSyncedBase = result.remoteState;
              this.cb.onStatusChange('saved');
              break;
            }
            // 2. If checked/notes are identical and ONLY preferences diverged, reconcile preferences without blocking modal.
            if (
              isSameProgress(this.latestState, result.remoteState) &&
              prefReconcileAttempts < 2
            ) {
              prefReconcileAttempts += 1;
              this.lastSyncedCloudHash = result.remoteHash;
              this.lastSyncedBase = result.remoteState;
              continue;
            }

            this.lastSyncedCloudHash = result.remoteHash;
            const conflict = buildSyncConflict(
              this.latestState,
              result.remoteState,
              this.lastSyncedBase,
              'concurrent-write',
            );
            this.raiseConflict(conflict, gen);
            break;
          }

          this.lastSyncedCloudHash = result.hash;
          this.lastSyncedBase = snapshot;
          this.pendingEmptyCloudDoc = false;
          if (hashPersistedState(this.latestState) === result.hash) {
            this.cb.onStatusChange('saved');
            break;
          }
        } catch (err) {
          if (gen !== this.authGen || this.activeUid !== uid) break;
          this.cb.onStatusChange('error');
          this.cb.onErrorChange(
            this.formatSyncError(err, 'Failed to sync progress to cloud.'),
          );
          break;
        }
      }
    } finally {
      this.writeInFlight = false;
    }
  }

  public async retrySync(): Promise<void> {
    const uid = this.activeUid;
    if (!uid) return;
    if (this.activeConflict) return;

    const gen = this.authGen;
    if (!this.cloudLoaded) {
      await this.loadCloud(uid, gen);
      return;
    }

    if (!this.cloudReady) return;
    await this.drainCloudWrites(uid, gen);
  }

  public async resolveConflict(
    choice: 'local' | 'cloud' | 'merge',
  ): Promise<void> {
    const uid = this.activeUid;
    const conflict = this.activeConflict;
    if (!conflict || !uid) return;
    if (this.conflictOwnerGen !== this.authGen) {
      this.activeConflict = null;
      this.cb.onConflictChange(null);
      return;
    }

    const gen = this.authGen;
    const chosen =
      choice === 'local'
        ? conflict.local
        : choice === 'cloud'
          ? conflict.cloud
          : conflict.merged;
    const wasEmptyCloudDoc =
      this.pendingEmptyCloudDoc && this.lastSyncedCloudHash === null;

    this.activeConflict = null;
    this.cb.onConflictChange(null);
    this.persistUid = uid;
    this.pendingGuestMigration = false;
    this.latestState = chosen;
    this.adapter.writeLocal(uid, chosen);
    this.cb.onStateChange(chosen);
    this.cloudReady = true;

    if (choice === 'cloud') {
      this.lastSyncedCloudHash = wasEmptyCloudDoc
        ? null
        : hashPersistedState(chosen);
      this.lastSyncedBase = wasEmptyCloudDoc ? null : chosen;
      this.cb.onStatusChange('saved');
      return;
    }

    // Anchor 3-way base to the latest observed cloud snapshot in case a third device writes concurrently
    if (!wasEmptyCloudDoc) {
      this.lastSyncedBase = conflict.cloud;
    }
    await this.drainCloudWrites(uid, gen);
  }
}
