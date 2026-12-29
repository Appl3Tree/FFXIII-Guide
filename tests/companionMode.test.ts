import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WalkthroughSectionCard } from '../src/components/ui/WalkthroughSectionCard';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { ANALECTS, ENEMY_INTEL } from '../src/data/datalog';
import {
  FF13_ACCESSORIES_CATALOG,
  FF13_COMPONENTS_CATALOG,
  FF13_RETAIL_SHOPS,
  FF13_WEAPONS_CATALOG,
} from '../src/data/itemsCatalog';
import { CIETH_MISSIONS } from '../src/data/missions';
import {
  ALL_ACHIEVEMENT_IDS,
  ALL_BHAKTI_IDS,
  ALL_ENEMY_INTEL_IDS_LIGHT,
  ALL_MISSION_IDS,
  ALL_SPHERE_IDS,
  ALL_TREASURE_IDS_LIGHT,
  ALL_WALKTHROUGH_IDS,
  getProgressSummary,
  PLATINUM_INTEL_TARGET,
  STORY_KEY_SPHERE_IDS,
} from '../src/data/progressIds';
import {
  ACCESSORY_CHAINS,
  BHAKTI_PARTS,
  CATALYSTS,
  WEAPON_FAMILIES,
} from '../src/data/treasureHunter';
import { TREASURE_SPHERES } from '../src/data/treasureSpheres';
import { WALKTHROUGH_CHAPTERS } from '../src/data/walkthrough';
import { SECTIONS_CH01_TO_03 } from '../src/data/walkthroughSections/ch01to03';
import { SECTIONS_CH04_TO_06 } from '../src/data/walkthroughSections/ch04to06';
import { SECTIONS_CH07_TO_09 } from '../src/data/walkthroughSections/ch07to09';
import { SECTIONS_CH10_TO_11 } from '../src/data/walkthroughSections/ch10to11';
import { SECTIONS_CH12_TO_13, SECTIONS_POSTGAME } from '../src/data/walkthroughSections/ch12to13';
import { COMPANION_STORAGE_KEY, createCompanionStore } from '../src/lib/companionStore';
import { buildAccessoryLookup } from '../src/lib/routeContext';
import { createDefaultState, getLocalStorageKey, hashPersistedState, parsePersistedState } from '../src/lib/storage';
import { GuideSyncEngine, type CloudSyncAdapter } from '../src/lib/syncEngine';
import { getGateRemaining, getStepCompletionIds, indexRoute } from '../src/lib/walkthroughRoute';
import type { GuidePersistedState, PlaystyleMode } from '../src/types/guide';

function createMemoryHost() {
  const data = new Map<string, string>();
  const target = new EventTarget();
  const localStorage = {
    get length() {
      return data.size;
    },
    clear() {
      data.clear();
    },
    getItem(key: string) {
      return data.get(key) ?? null;
    },
    key(index: number) {
      return [...data.keys()][index] ?? null;
    },
    removeItem(key: string) {
      data.delete(key);
    },
    setItem(key: string, value: string) {
      data.set(key, value);
    },
  } satisfies Storage;

  const host = {
    localStorage,
    addEventListener: target.addEventListener.bind(target) as Window['addEventListener'],
    removeEventListener: target.removeEventListener.bind(target) as Window['removeEventListener'],
  };

  function emitStorage(key: string) {
    target.dispatchEvent(Object.assign(new Event('storage'), { key }));
  }

  return { host, emitStorage };
}

const ALL_SECTIONS = [
  ...SECTIONS_CH01_TO_03,
  ...SECTIONS_CH04_TO_06,
  ...SECTIONS_CH07_TO_09,
  ...SECTIONS_CH10_TO_11,
  ...SECTIONS_CH12_TO_13,
  ...SECTIONS_POSTGAME,
];

function cardProps(sectionId: string, chapterId: string, checked: Record<string, true>, playstyle: PlaystyleMode = '100%') {
  const chapterSections = ALL_SECTIONS.filter((s) => s.chapterId === chapterId);
  const section = chapterSections.find((s) => s.id === sectionId)!;
  const ch = WALKTHROUGH_CHAPTERS.find((c) => c.id === chapterId)!;
  return {
    section,
    chapterNumber: ch.chapterNumber,
    playstyle,
    spoilerSafe: true,
    hideCompleted: false,
    missablesOnly: false,
    bookmarked: false,
    onBookmark: () => {},
    spheresById: new Map(TREASURE_SPHERES.map((s) => [s.id, s])),
    intelById: new Map(ENEMY_INTEL.map((e) => [e.id, e])),
    analectsById: new Map(ANALECTS.map((a) => [a.id, a])),
    analectsByMission: new Map(
      ANALECTS.flatMap((a) => (a.linkedMissionNumber ? [[a.linkedMissionNumber, a.id] as const] : [])),
    ),
    weaponsById: new Map(WEAPON_FAMILIES.map((w) => [w.id, w])),
    accessoriesById: buildAccessoryLookup(ACCESSORY_CHAINS),
    catalystsById: new Map(CATALYSTS.map((c) => [c.id, c])),
    catalystsByName: new Map(CATALYSTS.map((c) => [c.name.toLowerCase(), c])),
    bhaktiPartsById: new Map(BHAKTI_PARTS.map((b) => [b.id, b])),
    allBhaktiParts: BHAKTI_PARTS,
    missionsByNumber: new Map(CIETH_MISSIONS.map((m) => [m.number, m])),
    achievementsById: new Map(ACHIEVEMENTS.map((a) => [a.id, a])),
    checkpointsById: new Map(ch.checkpoints.map((cp) => [cp.id, cp])),
    bossesById: new Map(ch.bosses.map((b) => [b.id, b])),
    gates: indexRoute(chapterSections).gates,
    isChecked: (id: string) => Object.prototype.hasOwnProperty.call(checked, id),
    onTrackerChange: () => {},
    onTrackerBlur: () => {},
    onToggleGear: () => {},
    onMissionClearChange: () => {},
    onMissionFiveStarChange: () => {},
    onJump: () => {},
  };
}

describe('Phase 5 companion store & cloud sync isolation', () => {
  it('persists playstyle and focusMode only in ff-guides:companion:ff13 and survives cloud adoption untouched', async () => {
    const { host, emitStorage } = createMemoryHost();
    const store = createCompanionStore(host);

    expect(store.getSnapshot().playstyle).toBe('100%');
    expect(store.getSnapshot().focusMode).toBe(false);

    store.update({ playstyle: 'story', focusMode: true, currentLabel: 'Sun-dappled Trail', nextCutoff: 'Enter the twin-beast fight' });
    const savedCompanion = host.localStorage.getItem(COMPANION_STORAGE_KEY)!;
    expect(JSON.parse(savedCompanion)).toMatchObject({
      playstyle: 'story',
      focusMode: true,
      currentLabel: 'Sun-dappled Trail',
      nextCutoff: 'Enter the twin-beast fight',
    });

    // Simulate signed-in GuideSyncEngine loading & adopting a cloud save whose preferences carry no companion fields.
    const cloudSave: GuidePersistedState = parsePersistedState({
      checked: { 'ch01-cp-01': true, 'mission-64': true },
      notes: { 'ch-11': 'Cloud progress' },
      preferences: {
        spoilerSafe: false,
        theme: 'light',
        activeChapterId: 'ch-11',
        hideCompleted: true,
        activeScopes: ['base', 'missable', 'postgame', 'platform-specific'],
      },
    });
    let adopted: GuidePersistedState = createDefaultState();

    const adapter: CloudSyncAdapter = {
      readCloud: async () => structuredClone(cloudSave),
      writeCloudConditional: async (_uid, next) => ({ status: 'saved', hash: hashPersistedState(next) }),
      readLocal: (uid) => {
        const raw = host.localStorage.getItem(getLocalStorageKey(uid));
        return raw ? parsePersistedState(JSON.parse(raw)) : createDefaultState();
      },
      hasLocalRecord: (uid) => host.localStorage.getItem(getLocalStorageKey(uid)) !== null,
      writeLocal: (uid, next) => {
        host.localStorage.setItem(getLocalStorageKey(uid), JSON.stringify(next));
        return true;
      },
    };

    const engine = new GuideSyncEngine(adopted, adapter, {
      onStateChange: (next) => {
        adopted = next;
      },
      onStatusChange: () => {},
      onErrorChange: () => {},
      onConflictChange: () => {},
    });

    await engine.handleAuthChange('uid-companion-test');

    // Cloud save was adopted into GuidePersistedState...
    expect(adopted.checked['mission-64']).toBe(true);
    expect('playstyle' in adopted.preferences).toBe(false);
    expect('focusMode' in adopted.preferences).toBe(false);

    // ...while local-only companion state in ff-guides:companion:ff13 was NEVER overwritten.
    expect(store.getSnapshot().playstyle).toBe('story');
    expect(store.getSnapshot().focusMode).toBe(true);
    expect(host.localStorage.getItem(COMPANION_STORAGE_KEY)).toBe(savedCompanion);
    const peer = createCompanionStore(host);
    expect(peer.getSnapshot()).toMatchObject({ playstyle: 'story', focusMode: true });
    engine.dispose();

    // Cross-tab storage updates sync cleanly when a listener is subscribed.
    let notified = 0;
    const unsub = store.subscribe(() => {
      notified += 1;
    });
    peer.update({ playstyle: 'platinum', focusMode: false });
    emitStorage(COMPANION_STORAGE_KEY);
    expect(notified).toBe(1);
    expect(store.getSnapshot().playstyle).toBe('platinum');
    expect(store.getSnapshot().focusMode).toBe(false);
    unsub();
  });
});

describe('Playstyle Mode progress recalculation', () => {
  it('recalculates completion percentages for Story, Platinum, and True 100%', () => {
    const storyChecked = Object.fromEntries(
      [...ALL_WALKTHROUGH_IDS, ...STORY_KEY_SPHERE_IDS].map((id) => [id, true as const]),
    );
    const storySummary = getProgressSummary(storyChecked, 'story');
    expect(storySummary.overallTotal).toBe(ALL_WALKTHROUGH_IDS.length + STORY_KEY_SPHERE_IDS.length);
    expect(storySummary.overallPercent).toBe(100);
    expect(storySummary.spheresTotal).toBe(STORY_KEY_SPHERE_IDS.length);

    const true100WithStoryOnly = getProgressSummary(storyChecked, '100%');
    expect(true100WithStoryOnly.overallPercent).toBeLessThan(15);

    const platinumChecked = Object.fromEntries(
      [
        ...ALL_WALKTHROUGH_IDS,
        ...ALL_TREASURE_IDS_LIGHT,
        ...ALL_BHAKTI_IDS,
        ...ALL_MISSION_IDS,
        ...ALL_ACHIEVEMENT_IDS.filter((id) => id !== 'ach-ultimate-hero'),
        ...ALL_ENEMY_INTEL_IDS_LIGHT.slice(-PLATINUM_INTEL_TARGET - 25),
      ].map((id) => [id, true as const]),
    );
    const platinumSummary = getProgressSummary(platinumChecked, 'platinum');
    expect(platinumSummary.intelDone).toBe(PLATINUM_INTEL_TARGET);
    expect(platinumSummary.overallPercent).toBe(100);

    const true100WithPlatinumOnly = getProgressSummary(platinumChecked, '100%');
    expect(true100WithPlatinumOnly.overallPercent).toBeLessThan(100);
  });
});

describe('Live Pre-Cutoff Gate release invariant across all 315 spheres', () => {
  it('guards every single one of the 315 Treasure Spheres in True 100% mode', () => {
    const covered = new Set<string>();
    for (const ch of WALKTHROUGH_CHAPTERS) {
      const secs = ALL_SECTIONS.filter((s) => s.chapterId === ch.id);
      const { gates } = indexRoute(secs);
      for (const gate of gates.values()) {
        for (const req of gate.requirements) {
          if (req.kind === 'sphere') covered.add(req.id);
        }
      }
    }
    const missing = ALL_SPHERE_IDS.filter((id) => !covered.has(id));
    expect(missing).toEqual([]);
  });

  it('keeps the Chapter 12 exit open when only the Grand Foyer sphere is unchecked', () => {
    const sectionId = 'sec-ch12-06-edenhall-grand-foyer-edenhall';
    const { steps } = indexRoute(SECTIONS_CH12_TO_13.filter((section) => section.chapterId === 'ch-12'));
    const focusStep = steps.find(({ block }) => block.kind === 'gate-check' && block.title === 'Edenhall elevator — before Chapter 13')!;
    const allButOne = Object.fromEntries(
      [...ALL_SPHERE_IDS, ...ALL_WALKTHROUGH_IDS, ...ALL_ENEMY_INTEL_IDS_LIGHT]
        .filter((id) => id !== 'sph-ch12-17').map((id) => [id, true as const]),
    );
    const renderGate = (checked: Record<string, true>) => renderToStaticMarkup(
      createElement(WalkthroughSectionCard, { ...cardProps(sectionId, 'ch-12', checked), focusStep }),
    );

    const blockedHtml = renderGate(allButOne);
    expect(blockedHtml).toContain('1 remaining');
    expect(blockedHtml).toContain('Mistilteinn');
    expect(blockedHtml).not.toContain('Safe to Advance');
    expect(blockedHtml).not.toContain('Power Glove');

    const safeHtml = renderGate({ ...allButOne, 'sph-ch12-17': true });
    expect(safeHtml).toContain('Safe to Advance');
    expect(safeHtml).toContain('callout-success');
    expect(safeHtml).not.toContain('Mistilteinn');
  });

  it('lets Focus Mode skip a pickup without mutating checked state while Complete Step checks non-conditional gear', () => {
    const spheresById = new Map(TREASURE_SPHERES.map((s) => [s.id, s]));
    const ch6 = indexRoute(SECTIONS_CH04_TO_06.filter((s) => s.chapterId === 'ch-06'));
    const codeStep = ch6.steps.find((s) => s.block.kind === 'pickup' && s.block.sphereIds.includes('sph-ch06-04'))!;
    const bossGate = [...ch6.gates.values()].find((g) => g.title === 'Enter the twin-beast fight')!;

    const checked: Record<string, true> = {};
    for (const req of bossGate.requirements) {
      if (req.id !== 'sph-ch06-04') checked[req.id] = true;
    }

    // Skipping via advanceFocus(false) does not apply getStepCompletionIds, keeping the gate open.
    expect(getGateRemaining(bossGate, '100%', (id) => Boolean(checked[id])).map((r) => r.id)).toEqual(['sph-ch06-04']);

    // Completing via advanceFocus(true) marks both sph-ch06-04 and acc-doctors-code, releasing the gate.
    const toComplete = getStepCompletionIds(codeStep, spheresById, (id) => Boolean(checked[id]));
    expect(toComplete).toEqual(['sph-ch06-04', 'acc-doctors-code']);
    for (const id of toComplete) checked[id] = true;
    expect(getGateRemaining(bossGate, '100%', (id) => Boolean(checked[id]))).toEqual([]);

    // Conditional Walker prize (sph-ch04-11) marks the sphere without falsely registering acc-spark-ring.
    const ch4 = indexRoute(SECTIONS_CH04_TO_06.filter((s) => s.chapterId === 'ch-04'));
    const conditionalStep = ch4.steps.find((s) => s.block.kind === 'pickup' && s.block.sphereIds.includes('sph-ch04-11'))!;
    expect(getStepCompletionIds(conditionalStep, spheresById, () => false)).toEqual(['sph-ch04-11']);
  });

  it('protects the missable Circuit sphere in Story mode and the optional Wind Charm at the True 100% airship gate', () => {
    const eden = indexRoute(SECTIONS_CH12_TO_13.filter((section) => section.chapterId === 'ch-12'));
    const exit = [...eden.gates.values()].find((gate) => gate.title === 'Grand Prix Circuit exit')!;
    expect(getGateRemaining(exit, 'story', (id) => id !== 'sph-ch12-01').map(({ id }) => id)).toEqual(['sph-ch12-01']);

    const pulse = indexRoute(SECTIONS_CH10_TO_11.filter((section) => section.chapterId === 'ch-11'));
    const airship = [...pulse.gates.values()].find((gate) => gate.title.startsWith('Oerba airship'))!;
    expect(getGateRemaining(airship, '100%', (id) => id !== 'sph-ch11-04').map(({ id }) => id)).toEqual(['sph-ch11-04']);
  });
});

describe('Phase 5 shop wave timing, inline GameFAQs mechanics & Boss Quick-Cards', () => {
  it('fixes Up in Arms Wave 2, Watchman’s Amulet, and Creature Comforts Wave 1 to Chapter 6 and Eden Pharmaceuticals to 12/13', () => {
    const shopById = new Map(FF13_RETAIL_SHOPS.map((s) => [s.id, s]));

    const upInArms = shopById.get('ff13-shop-up-in-arms-003')!;
    for (const name of ['Edged Carbine', 'Deneb Duellers', 'Power Circle', 'Hawkeye', 'Pearlwing Staff']) {
      expect(upInArms.stock.find((row) => row.item === name)?.chapter).toBe('6');
      expect(FF13_WEAPONS_CATALOG.find((w) => w.name === name)?.shops?.[0]?.chapter).toBe('6');
    }

    const magical = shopById.get('ff13-shop-magical-moments-007')!;
    expect(magical.stock.find((row) => row.item === "Watchman's Amulet")?.chapter).toBe('6');
    expect(FF13_ACCESSORIES_CATALOG.find((a) => a.name === "Watchman's Amulet")?.shops?.[0]?.chapter).toBe('6');

    const creature = shopById.get('ff13-shop-creature-comforts-010')!;
    for (const name of ['Wicked Fang', 'Thickened Hide', 'Enigmatic Fluid', 'Sturdy Bone', 'Scaled Wing']) {
      expect(creature.stock.find((row) => row.item === name)?.chapter).toBe('6');
      expect(FF13_COMPONENTS_CATALOG.find((c) => c.name === name)?.shops?.[0]?.chapter).toBe('6');
    }

    const eden = shopById.get('ff13-shop-eden-pharmaceuticals-002')!;
    for (const row of eden.stock) expect(row.chapter).toBe('12/13');

    const ch5 = renderToStaticMarkup(createElement(WalkthroughSectionCard, cardProps('sec-ch05-02-field-trial-range', 'ch-05', {})));
    const ch6 = renderToStaticMarkup(createElement(WalkthroughSectionCard, cardProps('sec-ch06-01-sun-dappled-trail', 'ch-06', {})));
    expect(ch5).not.toContain('Creature Comforts Wave 1');
    expect(ch6).toMatch(/<summary[^>]*>[\s\S]*?Retail Network Shop Wave Unlocks &amp; Recommended Buys<\/summary>[\s\S]*?Creature Comforts Wave 1/);
  });

  it('shows phase-specific tactics ahead of long strategy text without exposing the final bosses in spoiler-safe mode', () => {
    const props = cardProps('sec-ch13-06-tesseracts-section-6-narthex-finale', 'ch-13', {});
    const html = renderToStaticMarkup(createElement(WalkthroughSectionCard, props));
    const finalBoss = html.slice(html.indexOf('aria-label="Show spoiler for Final Story Gauntlet'));
    expect(finalBoss).toMatch(/Boss Quick-Card[\s\S]*Fight 2: Poison[\s\S]*500%[\s\S]*Merciless Judgment[\s\S]*Strategy &amp; shift cues/);
    expect(html).toContain('Permanent — Gone Forever');
    expect(html).toContain('Recoverable via Portal / Postgame');
    expect(html).not.toMatch(/Barthandelus|Orphan|\sstyle\s*=/i);
    const full = renderToStaticMarkup(createElement(WalkthroughSectionCard, { ...props, spoilerSafe: false }));
    expect(full).toContain('Barthandelus (3rd) → Orphan');
  });
});
