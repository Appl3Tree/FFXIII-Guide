import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS } from '../src/data/achievements';
import {
  CIETH_MISSIONS,
  RECOMMENDED_MISSION_INDEX,
  RECOMMENDED_MISSION_ORDER,
  WAYSTONE_MISSION_NUMBERS,
} from '../src/data/missions';
import {
  ACCESSORY_CHAINS,
  ALL_TREASURE_IDS,
  COMPONENT_RANK_EXP_TABLE,
  TREASURE_HUNTER_CATALYST_BUDGET,
  TREASURE_HUNTER_GIL_SUMMARY,
  WEAPON_FAMILIES,
} from '../src/data/treasureHunter';
import { WALKTHROUGH_CHAPTERS } from '../src/data/walkthrough';
import {
  ALL_TRACKABLE_IDS,
  getProgressItemLabel,
  getProgressSummary,
} from '../src/lib/labels';
import { buildSearchIndex, runSearch } from '../src/lib/search';
import { redactSpoilers } from '../src/lib/spoiler';

describe('FFXIII dataset integrity, search ranking, and spoiler-safe labels', () => {
  it('enforces exact canonical counts across chapters, Treasure Hunter, missions, and achievements', () => {
    expect(WALKTHROUGH_CHAPTERS.length).toBe(13);
    expect(ALL_TREASURE_IDS.length).toBe(221);
    expect(CIETH_MISSIONS.length).toBe(64);
    expect(WAYSTONE_MISSION_NUMBERS.length).toBe(10);
    expect((WAYSTONE_MISSION_NUMBERS as readonly number[]).includes(30)).toBe(false);
    expect(ACHIEVEMENTS.length).toBe(36);
    expect(new Set(ALL_TRACKABLE_IDS).size).toBe(ALL_TRACKABLE_IDS.length);
  });

  it('keeps spoiler-safe titles redacted in default search index while exposing missables', () => {
    const safeIdx = buildSearchIndex(true);
    const fullIdx = buildSearchIndex(false);

    const safeCh13 = safeIdx.find((i) => i.id === 'ch-ch-13');
    const fullCh13 = fullIdx.find((i) => i.id === 'ch-ch-13');
    expect(safeCh13?.title).toContain('The Final Approach');
    expect(safeCh13?.title).not.toContain('Orphan');
    expect(fullCh13?.title).toContain('Orphan');

    for (const id of ['ch-ch-01', 'ch-ch-02']) {
      const openingChapter = safeIdx.find((item) => item.id === id)!;
      expect(openingChapter.subtitle).not.toMatch(/Crystarium|Paradigm|undefined/i);
    }

    // Critical missable items remain searchable in Spoiler-Safe Mode
    const ringRes = runSearch('Ember Ring', safeIdx, 5);
    expect(ringRes.some((r) => /Ember Ring/i.test(r.title))).toBe(true);

    const trapRes = runSearch('Fire Charm', safeIdx, 5);
    expect(trapRes.some((r) => /Fire Charm/i.test(r.title))).toBe(true);

    // Full-text playable walkthrough sections are searchable without leaking spoiler names
    const growthEggHits = runSearch('Growth Egg', safeIdx, 10);
    expect(
      growthEggHits.some(
        (r) => r.targetView === 'walkthrough' && r.targetChapterId === 'postgame',
      ),
    ).toBe(true);
    const barthandelusSafeHits = runSearch('Barthandelus', safeIdx, 10);
    expect(
      barthandelusSafeHits.some((r) => r.id.startsWith('area-')),
    ).toBe(false);
  });

  it('reaches overall completion on platforms without the PS3 Platinum', () => {
    const shared = Object.fromEntries(ALL_TRACKABLE_IDS.filter((id) => id !== 'ach-ultimate-hero').map((id) => [id, true as const]));
    const summary = getProgressSummary(shared);
    expect(summary.overallPercent).toBe(100);
    expect(summary.achievementsDone).toBe(35);
    const withPlatinum = getProgressSummary({ ...shared, 'ach-ultimate-hero': true });
    expect(withPlatinum.overallPercent).toBe(100);
    expect(withPlatinum.achievementsDone).toBe(36);
  });
  it('resolves human-readable labels and computes accurate progress summaries', () => {
    expect(getProgressItemLabel('mission-64', true)).toContain('Mission 64');
    expect(getProgressItemLabel('ach-treasure-hunter', true)).toContain('Treasure Hunter');

    const summary = getProgressSummary({
      'mission-01': true,
      'mission-64': true,
      'ach-treasure-hunter': true,
    });
    expect(summary.missionsDone).toBe(2);
    expect(summary.missionsTotal).toBe(64);
    expect(summary.achievementsDone).toBe(1);
    expect(summary.achievementsTotal).toBe(36);
    expect(summary.overallDone).toBe(3);

    const clearOnlySummary = getProgressSummary({
      'mission-clear-01': true,
      'mission-clear-64': true,
    });
    expect(clearOnlySummary.missionsDone).toBe(0);
    expect(clearOnlySummary.overallDone).toBe(0);
  });

  it('never produces doubled chapter prefixes when redacting spoiler location names', () => {
    expect(redactSpoilers('Ch. 11 Oerba / Gilgamesh, Inc.', true)).toBe(
      'Ch. 11 Terminus Village / Gilgamesh, Inc.',
    );
    expect(redactSpoilers('Ch. 11: Oerba', true)).toBe('Ch. 11: Terminus Village');
    expect(redactSpoilers("Ch. 13: Orphan's Cradle", true)).toBe('Ch. 13: Final Area');

    const safeIdx = buildSearchIndex(true);
    const doubled = safeIdx.filter((item) =>
      /\bCh\.?\s*(\d+)[:\s]+(?:Ch\.?|Chapter)\s*\1\b/i.test(`${item.title} ${item.subtitle}`),
    );
    expect(doubled).toEqual([]);
  });

  it('provides verified EXP-to-star, max levels, dismantle trap yields, catalyst Gil budgets, and a playable 64-mission route', () => {
    const blazefire = WEAPON_FAMILIES.find((w) => w.tier1Name === 'Blazefire Saber');
    expect(blazefire?.tier1PreStarLevel).toBe(25);
    expect(blazefire?.tier1MaxLevel).toBe(26);
    expect(blazefire?.tier1ExpToStar).toBe(24600);
    expect(blazefire?.tier2PreStarLevel).toBe(60);
    expect(blazefire?.tier2ExpFromPromote).toBe(445950);
    expect(blazefire?.tier3PreStarLevel).toBe(99);
    expect(blazefire?.tier3ExpFromPromote).toBe(1296897);

    const axisBlade = WEAPON_FAMILIES.find((w) => w.tier1Name === 'Axis Blade');
    expect(axisBlade?.tier1ComponentGil).toBe(41600);
    expect(axisBlade?.tier1Recipe).toBe('37× Sturdy Bone → 46× Superconductor');

    const zeroTrap = WEAPON_FAMILIES.filter((w) => w.dismantleTrapYield === 0)
      .map((w) => w.tier1Name)
      .sort();
    expect(zeroTrap).toEqual([
      'Aldebarans',
      'Alicanto',
      'Hauteclaire',
      'Heavenly Axis',
      'Malphas',
      'Organyx',
      'Pleiades Hi-Powers',
      'Rigels',
      'Sacrificial Circle',
      'Taming Pole',
      'Unsetting Sun',
    ]);
    expect(WEAPON_FAMILIES.filter((w) => w.dismantleTrapYield === 3).length).toBe(9);
    expect(WEAPON_FAMILIES.filter((w) => w.dismantleTrapYield === 2).length).toBe(19);
    expect(WEAPON_FAMILIES.filter((w) => w.dismantleTrapYield === 1).length).toBe(9);

    const allTiers = ACCESSORY_CHAINS.flatMap((c) => c.tiers);
    const brawler = allTiers.find((t) => t.name === 'Brawler’s Wristband');
    expect(brawler?.preStarLevel).toBe(10);
    expect(brawler?.expFromLv1).toBe(29480);
    expect(brawler?.expFromPromote).toBe(24760);

    const shieldTalisman = allTiers.find((t) => t.name === 'Shield Talisman');
    expect(shieldTalisman?.expFromPromote).toBe(900);
    const connoisseur = allTiers.find((t) => t.name === 'Connoisseur Catalog');
    expect(connoisseur?.expFromPromote).toBe(175);
    expect(connoisseur?.canAcquireAtLv1).toBe(false);
    const imperial = allTiers.find((t) => t.name === 'Imperial Armlet');
    expect(imperial?.promotesToStar).toBe(true);
    expect(imperial?.expFromPromote).toBe(0);
    const wurtzite = allTiers.find((t) => t.name === 'Wurtzite Bangle');
    expect(wurtzite?.canAcquireAtLv1).toBe(false);

    const perovskite = TREASURE_HUNTER_CATALYST_BUDGET.find((r) => r.catalyst === 'Perovskite');
    expect(perovskite?.weapons).toBe(15);
    expect(perovskite?.accessories).toBe(20);
    expect(perovskite?.minShopGil).toBe(990000);
    const uraninite = TREASURE_HUNTER_CATALYST_BUDGET.find((r) => r.catalyst === 'Uraninite');
    expect(uraninite?.minShopGil).toBe(585000);
    expect(TREASURE_HUNTER_GIL_SUMMARY.minimumCatalystShopGil).toBe(2675000);
    expect(TREASURE_HUNTER_GIL_SUMMARY.minimumCatalystShopGilWithTiaraDismantle).toBe(2615000);
    expect(TREASURE_HUNTER_GIL_SUMMARY.mandatoryAccessoryCount).toBe(35);
    expect(COMPONENT_RANK_EXP_TABLE.length).toBe(11);

    expect(redactSpoilers('Ch. 9 Kalavinka Striker #1', true)).toBe(
      'Ch. 9 Weather Deck Striker #1',
    );

    expect(RECOMMENDED_MISSION_ORDER.length).toBe(64);
    expect(new Set(RECOMMENDED_MISSION_ORDER).size).toBe(64);
    expect(RECOMMENDED_MISSION_INDEX[17]!.step < RECOMMENDED_MISSION_INDEX[13]!.step).toBe(true);
    expect(RECOMMENDED_MISSION_INDEX[55]!.step < RECOMMENDED_MISSION_INDEX[35]!.step).toBe(true);
    expect(RECOMMENDED_MISSION_INDEX[37]!.step < RECOMMENDED_MISSION_INDEX[36]!.step).toBe(true);
    expect(RECOMMENDED_MISSION_INDEX[54]!.step < RECOMMENDED_MISSION_INDEX[56]!.step).toBe(true);
    expect(RECOMMENDED_MISSION_INDEX[60]!.step + 1).toBe(RECOMMENDED_MISSION_INDEX[27]!.step);
    expect(RECOMMENDED_MISSION_INDEX[64]!.step).toBe(64);
  });
});
