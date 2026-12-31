import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { CIETH_MISSIONS, WAYSTONE_MISSION_NUMBERS } from '../src/data/missions';
import { ALL_TREASURE_IDS } from '../src/data/treasureHunter';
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
});
