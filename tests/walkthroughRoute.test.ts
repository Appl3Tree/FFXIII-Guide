import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { WalkthroughSectionCard } from '../src/components/ui/WalkthroughSectionCard';
import {
  AchievementInlineDossier,
  AnalectInlineDossier,
  EnemyInlineDossier,
  GearInlineDossier,
  MissionInlineDossier,
  PrepBuildInlineDossier,
} from '../src/components/ui/WalkthroughInlineDossier';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { FF13_BESTIARY_PROFILES, FF13_EXTRA_ENCOUNTERS } from '../src/data/bestiaryProfiles';
import { ANALECTS, ENEMY_INTEL } from '../src/data/datalog';
import { CRYSTARIUM_STAGES, ROLE_BONUSES } from '../src/data/crystarium';
import { TREASURE_SPHERES } from '../src/data/treasureSpheres';
import { WALKTHROUGH_CHAPTERS } from '../src/data/walkthrough';
import { SECTIONS_CH04_TO_06 } from '../src/data/walkthroughSections/ch04to06';
import { SECTIONS_CH10_TO_11 } from '../src/data/walkthroughSections/ch10to11';
import { SECTIONS_POSTGAME } from '../src/data/walkthroughSections/ch12to13';
import { getProgressItemLabel } from '../src/lib/labels';
import {
  canPlanRole,
  CHARACTER_BUILDS,
  PARTY_PLANNING_POINTS,
  ROLES,
  ROSTER,
} from '../src/data/characterBuilds';
import { paradigmName } from '../src/data/paradigmNames';
import { CIETH_MISSIONS } from '../src/data/missions';
import {
  ACCESSORY_CHAINS,
  BHAKTI_PARTS,
  CATALYSTS,
  WEAPON_FAMILIES,
} from '../src/data/treasureHunter';
import { SECTIONS_CH01_TO_03 } from '../src/data/walkthroughSections/ch01to03';
import { SECTIONS_CH07_TO_09 } from '../src/data/walkthroughSections/ch07to09';
import {
  buildAccessoryLookup,
  enemyAvailabilityCue,
  formatEnemyTelemetry,
  getAccessoryUpgradeLine,
  getInlineGearInfo,
  applyMissionResultToChecked,
  isMissionCleared,
} from '../src/lib/routeContext';
import { missionClearKey, missionFiveStarKey } from '../src/data/progressIds';
import { indexRoute, routeBlockId, routeIntelAnchorId } from '../src/lib/walkthroughRoute';

function point(id: string) {
  return PARTY_PLANNING_POINTS.find((entry) => entry.id === id)!;
}

describe('FFXIII story-party choices', () => {
  it('does not offer locked roles before the opening walker', () => {
    expect(ROLES.filter((role) => canPlanRole('sazh', role, point('rail')))).toEqual([]);
    expect(ROLES.filter((role) => canPlanRole('sazh', role, point('lake-return')))).toEqual(['RAV']);
    expect(ROLES.filter((role) => canPlanRole('sazh', role, point('walker')))).toEqual(['RAV', 'SYN']);
    expect(canPlanRole('lightning', 'MED', point('walker'))).toBe(false);
    expect(canPlanRole('lightning', 'MED', point('lightning-trial'))).toBe(true);
  });

  it('uses the menu name for the same shift in any slot order', () => {
    expect(paradigmName(['SEN', 'MED', 'SYN'])).toBe('Protection');
    expect(paradigmName(['SYN', 'SEN', 'MED'])).toBe('Protection');
    expect(paradigmName(['SEN', 'MED'])).toBe('Lifeguard');
  });

  it('does not unlock secondary roles just by raising the chapter cap to Stage 7', () => {
    expect(point('ark-entry').stage).toBe(point('ark').stage);
    expect(canPlanRole('hope', 'SEN', point('ark-entry'))).toBe(false);
    expect(canPlanRole('hope', 'SEN', point('ark'))).toBe(true);
  });
});

describe('cutoff recovery links', () => {
  it('points to the latest available Recon battle without asking for its tick at the 11-E lift', () => {
    const chapter = SECTIONS_CH01_TO_03.filter((section) => section.chapterId === 'ch-01');
    const opening = chapter[0]!;
    const snow = chapter[2]!;
    const beforeLift = opening.narrative.findIndex((block) => block.kind === 'gate-check');
    const beforeBike = snow.narrative.findIndex((block) => block.kind === 'gate-check');
    const lastRecon = snow.narrative.findIndex((block) => block.kind === 'encounters' && block.intelIds.includes('intel-016'));
    const { gates } = indexRoute(chapter);
    const liftReqs = new Map(gates.get(routeBlockId(opening.id, beforeLift))?.requirements.map((r) => [r.id, r.target]));
    const bikeReqs = new Map(gates.get(routeBlockId(snow.id, beforeBike))?.requirements.map((r) => [r.id, r.target]));
    expect(liftReqs.get('sph-ch01-04')).toBe('sph-ch01-04');
    expect(liftReqs.get('ch01-cp-01')).toBe('ch01-cp-01');
    expect(liftReqs.has('intel-016')).toBe(false);
    expect(bikeReqs.get('intel-016')).toBe(routeIntelAnchorId(routeBlockId(snow.id, lastRecon), 'intel-016'));
  });
});

describe('inline route player context and verified sequence guards', () => {
  const intelById = new Map(ENEMY_INTEL.map((entry) => [entry.id, entry]));
  const weaponsById = new Map(WEAPON_FAMILIES.map((weapon) => [weapon.id, weapon]));
  const accessoriesById = buildAccessoryLookup(ACCESSORY_CHAINS);
  const catalystsById = new Map(CATALYSTS.map((cat) => [cat.id, cat]));
  const catalystsByName = new Map(CATALYSTS.map((cat) => [cat.name.toLowerCase(), cat]));
  const bhaktiPartsById = new Map(BHAKTI_PARTS.map((part) => [part.id, part]));

  it('formats all four two-round boss HPs accurately and suppresses summon-only spoils and early Libra hints', () => {
    expect(formatEnemyTelemetry(intelById.get('intel-069')!)).toContain('HP 360 → 990 (2 rounds)');
    expect(formatEnemyTelemetry(intelById.get('intel-072')!)).toContain('HP 8,000 → 16,200 (2 rounds)');
    expect(formatEnemyTelemetry(intelById.get('intel-192')!)).toContain('HP 17,940 → 44,850 (2 rounds)');
    expect(formatEnemyTelemetry(intelById.get('intel-073')!)).toContain('HP 108,000 → 122,400 (2 rounds)');
    expect(formatEnemyTelemetry(intelById.get('intel-097')!)).not.toContain('Drop');

    const ch1EnforcerCue = enemyAvailabilityCue(intelById.get('intel-001')!, 1);
    expect(ch1EnforcerCue).toBe('Returns through Ch. 3 — missable after that.');
    expect(ch1EnforcerCue).not.toMatch(/Libra/i);

    const ch3EnforcerCue = enemyAvailabilityCue(intelById.get('intel-001')!, 3);
    expect(ch3EnforcerCue).toContain('Last chance in Ch. 3');
    expect(ch3EnforcerCue).not.toMatch(/Libra/i);
  });

  it('flags finite/unique gear keep warnings per item without falsely warning on buyable items', () => {
    expect(getInlineGearInfo('acc-ember-ring', weaponsById, accessoriesById, true)?.keepWarning).toContain('Elemental Rings');
    expect(getInlineGearInfo('acc-fire-charm', weaponsById, accessoriesById, true)?.keepWarning).toContain('finite Charm');
    expect(getInlineGearInfo('acc-doctors-code', weaponsById, accessoriesById, true)?.keepWarning).toContain('only 3 in the game');
    expect(getInlineGearInfo('acc-gold-watch', weaponsById, accessoriesById, true)?.keepWarning).toContain('only one in the game');
    expect(getInlineGearInfo('acc-collector-catalog', weaponsById, accessoriesById, true)?.keepWarning).toBeUndefined();
    expect(getInlineGearInfo('acc-iron-bangle', weaponsById, accessoriesById, true)?.keepWarning).toBeUndefined();
    expect(getInlineGearInfo('snow-power-circle', weaponsById, accessoriesById, true)?.upgradeLine).toContain('Scarletite');
  });

  it('places Ch. 9 Rygdea talk before the forced landing fight and removes early Ch. 3 Libra instructions before Alpha Behemoth', () => {
    const ch9Start = SECTIONS_CH07_TO_09.find((sec) => sec.id === 'sec-ch09-01-landing-external-crew')!;
    const rygdeaIdx = ch9Start.narrative.findIndex((b) => b.kind === 'prose' && b.text.includes('Rygdea'));
    const landingFightIdx = ch9Start.narrative.findIndex((b) => b.kind === 'encounters' && b.zoneLabel.includes('forced landing fight'));
    expect(rygdeaIdx).toBeGreaterThan(-1);
    expect(landingFightIdx).toBeGreaterThan(rygdeaIdx);

    const ch3Blocks = SECTIONS_CH01_TO_03.filter((sec) => sec.chapterId === 'ch-03').flatMap((sec) => sec.narrative);
    const alphaIdx = ch3Blocks.findIndex((b) => b.kind === 'encounters' && b.intelIds.includes('intel-066'));
    expect(alphaIdx).toBeGreaterThan(0);
    const earlyLibraCalls = ch3Blocks
      .slice(0, alphaIdx)
      .filter((b) => b.kind === 'encounters' && /\b(?:use|cast)\s+(?:Techniques\s*→\s*|a\s+)?Libra\b/i.test(b.scanRule));
    expect(earlyLibraCalls).toEqual([]);
  });

  it('keeps verified Mission 17, 23, 25, 26, 27, 45, 51, 55, and 60 strategies free of inverted status/element advice', () => {
    const byNum = new Map(CIETH_MISSIONS.map((m) => [m.number, m]));
    expect(byNum.get(17)!.fiveStarTips).toMatch(/immune to all 6 elements/i);
    expect(byNum.get(23)!.fiveStarTips).toMatch(/while shelled.*Stagger breaks its carapace/i);
    expect(byNum.get(25)!.fiveStarTips).toMatch(/Immune to Deshell/i);
    expect(byNum.get(26)!.fiveStarTips).toMatch(/immune to ALL status ailments/i);
    expect(byNum.get(27)!.fiveStarTips).toMatch(/Immune to ALL debuffs/i);
    expect(byNum.get(45)!.fiveStarTips).toMatch(/halves Fire/i);
    expect(byNum.get(51)!.fiveStarTips).toMatch(/Concentrate.*Meditate/i);
    expect(byNum.get(55)!.fiveStarTips).toMatch(/halves Fire/i);
    expect(byNum.get(60)!.fiveStarTips).toMatch(/Weak to Lightning/i);
    expect(byNum.get(60)!.fiveStarTips).not.toMatch(/spam Firaga\/Blizzaga/i);
    expect(byNum.get(12)!.fiveStarTips).toMatch(/Font of Namva/i);
    expect(byNum.get(5)!.secondaryReward).toBe('Bomb Core ×5');
    expect(byNum.get(18)!.fiveStarTips).toMatch(/Focus Ambling Bellows first/i);
  });

  it('tracks first-clear separately from 5-star and preserves Cleared when demoting legacy 5-star saves', () => {
    const legacySave: Record<string, true> = { [missionFiveStarKey(1)]: true };
    expect(isMissionCleared(1, (id) => Boolean(legacySave[id]))).toBe(true);

    // Demoting 5-star on a legacy save atomically retains mission-clear-01!
    const demoted = applyMissionResultToChecked(legacySave, 1, 'cleared');
    expect(demoted).toEqual({ [missionClearKey(1)]: true });
    expect(isMissionCleared(1, (id) => Boolean(demoted[id]))).toBe(true);

    // Promoting to 5-star sets both keys; clearing to 'none' removes both keys
    const promoted = applyMissionResultToChecked(demoted, 1, 'five-star');
    expect(promoted).toEqual({ [missionClearKey(1)]: true, [missionFiveStarKey(1)]: true });
    expect(applyMissionResultToChecked(promoted, 1, 'none')).toEqual({});

    for (let n = 1; n <= 64; n += 1) {
      const safeLbl = getProgressItemLabel(missionClearKey(n), true);
      expect(safeLbl).toContain('(Cleared)');
      expect(safeLbl).not.toMatch(/Vercingetorix|Attacus|Oerba/i);
    }
  });

  it('renders the Pre-Fight Hunt Plan BEFORE the encounter enemies and keeps guidance visible under missablesOnly', () => {
    const section = SECTIONS_CH10_TO_11.find((s) => s.id === 'sec-ch11-02-archylte-steppe')!;
    const ch11 = WALKTHROUGH_CHAPTERS.find((c) => c.id === 'ch-11')!;
    const props = {
      section,
      chapterNumber: 11,
      spoilerSafe: true,
      hideCompleted: false,
      missablesOnly: false,
      bookmarked: false,
      onBookmark: () => {},
      spheresById: new Map(TREASURE_SPHERES.map((s) => [s.id, s])),
      intelById,
      analectsById: new Map(ANALECTS.map((a) => [a.id, a])),
      analectsByMission: new Map(ANALECTS.flatMap((a) => (a.linkedMissionNumber ? [[a.linkedMissionNumber, a.id] as const] : []))),
      weaponsById,
      accessoriesById,
      catalystsById,
      catalystsByName,
      bhaktiPartsById,
      allBhaktiParts: BHAKTI_PARTS,
      missionsByNumber: new Map(CIETH_MISSIONS.map((m) => [m.number, m])),
      achievementsById: new Map(ACHIEVEMENTS.map((a) => [a.id, a])),
      checkpointsById: new Map(ch11.checkpoints.map((cp) => [cp.id, cp])),
      bossesById: new Map(ch11.bosses.map((b) => [b.id, b])),
      gates: indexRoute([section]).gates,
      isChecked: () => false,
      onTrackerChange: () => {},
      onTrackerBlur: () => {},
      onToggleGear: () => {},
      onMissionClearChange: () => {},
      onMissionFiveStarChange: () => {},
      onJump: () => {},
    };

    const html = renderToStaticMarkup(createElement(WalkthroughSectionCard, props));
    const planPos = html.indexOf('Before you accept — Mission 1: Pond Scum');
    const enemyPos = html.indexOf('Ectopudding');
    const clearCtrlPos = html.indexOf('First clear — unlocks the mission reward');
    expect(planPos).toBeGreaterThan(-1);
    expect(enemyPos).toBeGreaterThan(planPos);
    expect(clearCtrlPos).toBeGreaterThan(enemyPos);

    const filteredHtml = renderToStaticMarkup(
      createElement(WalkthroughSectionCard, { ...props, missablesOnly: true }),
    );
    expect(filteredHtml).toContain('Before you accept — Mission 1: Pond Scum');
    expect(filteredHtml).toContain('Keep — finite Charm');
    expect(filteredHtml).not.toContain('First clear — unlocks the mission reward');
  });

  it('orders optional hunt plans, warns before the last Circle clear, and renders grouped trial plans', () => {
    const ch11 = WALKTHROUGH_CHAPTERS.find((c) => c.id === 'ch-11')!;
    const trialsSec = SECTIONS_POSTGAME.find((s) => s.id === 'sec-postgame-04-faultwarrens-titans-trials')!;
    const postgame = WALKTHROUGH_CHAPTERS.find((c) => c.id === trialsSec.chapterId);
    const baseProps = {
      spoilerSafe: true,
      hideCompleted: false,
      missablesOnly: false,
      bookmarked: false,
      onBookmark: () => {},
      spheresById: new Map(TREASURE_SPHERES.map((s) => [s.id, s])),
      intelById,
      analectsById: new Map(ANALECTS.map((a) => [a.id, a])),
      analectsByMission: new Map(ANALECTS.flatMap((a) => (a.linkedMissionNumber ? [[a.linkedMissionNumber, a.id] as const] : []))),
      weaponsById,
      accessoriesById,
      catalystsById,
      catalystsByName,
      bhaktiPartsById,
      allBhaktiParts: BHAKTI_PARTS,
      missionsByNumber: new Map(CIETH_MISSIONS.map((m) => [m.number, m])),
      achievementsById: new Map(ACHIEVEMENTS.map((a) => [a.id, a])),
      isChecked: () => false,
      onTrackerChange: () => {},
      onTrackerBlur: () => {},
      onToggleGear: () => {},
      onMissionClearChange: () => {},
      onMissionFiveStarChange: () => {},
      onJump: () => {},
    };

    const optSec = SECTIONS_CH10_TO_11.find((s) => s.id === 'sec-ch11-08-optional-endgame-side-regions')!;
    const optHtml = renderToStaticMarkup(
      createElement(WalkthroughSectionCard, {
        ...baseProps,
        section: optSec,
        chapterNumber: 11,
        checkpointsById: new Map(ch11.checkpoints.map((cp) => [cp.id, cp])),
        bossesById: new Map(ch11.bosses.map((b) => [b.id, b])),
        gates: indexRoute([optSec]).gates,
      }),
    );
    const m30PlanPos = optHtml.indexOf('Before you accept — Mission 30');
    const guardPos = optHtml.indexOf('stone guard');
    const m30ResultPos = optHtml.indexOf('>Mission 30:');
    const m53PlanPos = optHtml.indexOf('Before you accept — Mission 53');
    const m53MarkPos = optHtml.indexOf('Zirnitra');
    expect(m30PlanPos).toBeGreaterThan(-1);
    expect(guardPos).toBeGreaterThan(m30PlanPos);
    expect(m30ResultPos).toBeGreaterThan(guardPos);
    expect(m53PlanPos).toBeGreaterThan(m30ResultPos);
    expect(m53MarkPos).toBeGreaterThan(m53PlanPos);

    const m62PlanPos = optHtml.indexOf('Before you accept — Mission 62:');
    const circleWarningPos = optHtml.indexOf('Permanent Steppe evolution — optional', m62PlanPos);
    const m62FightPos = optHtml.indexOf('Central Expanse — optional Circle Mission 62', circleWarningPos);
    expect(m62PlanPos).toBeGreaterThan(-1);
    expect(circleWarningPos).toBeGreaterThan(m62PlanPos);
    expect(optHtml.slice(m62PlanPos, circleWarningPos)).toMatch(/check Stone 62 in Eastern Tors before detouring to the Faultwarrens.*Clear Mission 14 for Chocobo access/);
    expect(m62FightPos).toBeGreaterThan(circleWarningPos);
    expect(optHtml.slice(m62PlanPos, m62FightPos)).toContain('leave it unfinished if you still want the old field spawns');

    const trialsHtml = renderToStaticMarkup(
      createElement(WalkthroughSectionCard, {
        ...baseProps,
        section: trialsSec,
        chapterNumber: 14,
        checkpointsById: new Map((postgame?.checkpoints ?? []).map((cp) => [cp.id, cp])),
        bossesById: new Map((postgame?.bosses ?? []).map((b) => [b.id, b])),
        gates: indexRoute([trialsSec]).gates,
      }),
    );
    const groupPos = trialsHtml.indexOf('Before you start — Missions 37, 40, 44, 50');
    const m37ResultPos = trialsHtml.indexOf('>Mission 37:');
    expect(groupPos).toBeGreaterThan(-1);
    expect(trialsHtml).toContain('<details');
    expect(m37ResultPos).toBeGreaterThan(groupPos);
  });

  it('replaces every cross-view redirect inside WalkthroughSectionCard with accessible inline collapsible dossier controls', () => {
    const ch11 = WALKTHROUGH_CHAPTERS.find((c) => c.id === 'ch-11')!;
    const steppe = SECTIONS_CH10_TO_11.find((s) => s.id === 'sec-ch11-02-archylte-steppe')!;
    const oerba = SECTIONS_CH10_TO_11.find((s) => s.id === 'sec-ch11-07-oerba')!;
    const commonProps = {
      chapterNumber: 11,
      spoilerSafe: true,
      hideCompleted: false,
      missablesOnly: false,
      bookmarked: false,
      onBookmark: () => {},
      spheresById: new Map(TREASURE_SPHERES.map((s) => [s.id, s])),
      intelById,
      analectsById: new Map(ANALECTS.map((a) => [a.id, a])),
      analectsByMission: new Map(ANALECTS.flatMap((a) => (a.linkedMissionNumber ? [[a.linkedMissionNumber, a.id] as const] : []))),
      weaponsById,
      accessoriesById,
      catalystsById,
      catalystsByName,
      bhaktiPartsById,
      allBhaktiParts: BHAKTI_PARTS,
      missionsByNumber: new Map(CIETH_MISSIONS.map((m) => [m.number, m])),
      achievementsById: new Map(ACHIEVEMENTS.map((a) => [a.id, a])),
      checkpointsById: new Map(ch11.checkpoints.map((cp) => [cp.id, cp])),
      bossesById: new Map(ch11.bosses.map((b) => [b.id, b])),
      isChecked: () => false,
      onTrackerChange: () => {},
      onTrackerBlur: () => {},
      onToggleGear: () => {},
      onMissionClearChange: () => {},
      onMissionFiveStarChange: () => {},
      onJump: () => {},
    };

    const html = [steppe, oerba]
      .map((sec) =>
        renderToStaticMarkup(
          createElement(WalkthroughSectionCard, {
            ...commonProps,
            section: sec,
            gates: indexRoute([sec]).gates,
          }),
        ),
      )
      .join('\n');

    // Zero cross-view redirect copy remains
    expect(html).not.toContain('Open in Bestiary');
    expect(html).not.toContain('Open in Treasure Hunter');
    expect(html).not.toContain('Upgrade path →');
    expect(html).not.toContain('Mission details →');
    expect(html).not.toContain('Trophy details →');
    expect(html).not.toContain('Gear details →');

    // Collapsible inline dossier toggles exist with ARIA wiring and 44px mobile touch targets
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-controls="dossier-');
    expect(html).toContain('min-h-11');
    expect(html).toContain('Enemy details');
    expect(html).toContain('Upgrade path');
    expect(html).toContain('Mission details');
    expect(html).toContain('Analect details');
    expect(html).toContain('Salvage details');
    expect(html).toContain('Crystarium &amp; role guide');
  });

  it('renders complete, spoiler-safe inline dossier briefings for enemies, gear, missions, Analects, trophies, and prep', () => {
    const extrasByIntelId = new Map<string, (typeof FF13_EXTRA_ENCOUNTERS)[number][]>();
    for (const extra of FF13_EXTRA_ENCOUNTERS) {
      if (!extra.linkedIntelId) continue;
      const list = extrasByIntelId.get(extra.linkedIntelId) ?? [];
      list.push(extra);
      extrasByIntelId.set(extra.linkedIntelId, list);
    }
    const preloadedBestiary = {
      profiles: FF13_BESTIARY_PROFILES,
      extras: FF13_EXTRA_ENCOUNTERS,
      extrasByIntelId,
    };

    // Enemy dossier: Garuda Interceptor (Ch. 3 boss with Round 1 extra profile) stays spoiler-safe
    const garudaHtml = renderToStaticMarkup(
      createElement(EnemyInlineDossier, {
        enemy: intelById.get('intel-072')!,
        panelId: 'test-enemy-072',
        displayName: 'Ch. 3 Winged Mech',
        spoilerSafe: true,
        chapterNumber: 3,
        defaultOpen: true,
        preloadedBestiary,
      }),
    );
    expect(garudaHtml).toContain('Damage by Type');
    expect(garudaHtml).toContain('Chance to Land Status Effects');
    expect(garudaHtml).toContain('First Round');
    expect(garudaHtml).toContain('HP 8,000');
    expect(garudaHtml).not.toContain('Garuda Interceptor');

    // Gear dossier: fatal Elemental Ring shows 3-tier sub-chain + sell-trap warning + dismantle recovery
    const emberLookup = accessoriesById.get('acc-ember-ring')!;
    expect(getAccessoryUpgradeLine(emberLookup).map((t) => t.name)).toEqual([
      'Ember Ring',
      'Blaze Ring',
      'Salamandrine Ring',
    ]);
    const emberHtml = renderToStaticMarkup(
      createElement(GearInlineDossier, {
        gearId: 'acc-ember-ring',
        panelId: 'test-gear-ember',
        buttonLabel: 'Upgrade path',
        contextName: 'Ember Ring',
        spoilerSafe: true,
        weaponsById,
        accessoriesById,
        catalystsByName,
        catalystsById,
        bhaktiPartsById,
        allBhaktiParts: BHAKTI_PARTS,
        isChecked: () => false,
        onToggleGear: () => {},
        defaultOpen: true,
      }),
    );
    expect(emberHtml).toContain('Do not sell');
    expect(emberHtml).toContain('Salamandrine Ring');
    expect(emberHtml).toContain('Dismantle tip:');
    expect(emberHtml).toContain('Cobaltite');
    expect(emberHtml).toContain('Uraninite');

    // Weapon dossier: 3-tier path + catalyst pricing
    const weaponHtml = renderToStaticMarkup(
      createElement(GearInlineDossier, {
        gearId: 'snow-power-circle',
        panelId: 'test-gear-weapon',
        buttonLabel: 'Upgrade path',
        contextName: 'Power Circle',
        spoilerSafe: true,
        weaponsById,
        accessoriesById,
        catalystsByName,
        catalystsById,
        bhaktiPartsById,
        allBhaktiParts: BHAKTI_PARTS,
        isChecked: () => false,
        onToggleGear: () => {},
        defaultOpen: true,
      }),
    );
    expect(weaponHtml).toContain('Battle Standard');
    expect(weaponHtml).toContain('Save the Queen');
    expect(weaponHtml).toContain('Scarletite');
    expect(weaponHtml).toContain('Trapezohedron');

    // Mission, Analect, Trophy, and Prep dossiers
    const m64 = CIETH_MISSIONS.find((m) => m.number === 64)!;
    const analect13 = ANALECTS.find((a) => a.id === 'analect-13')!;
    const missionHtml = renderToStaticMarkup(
      createElement(MissionInlineDossier, {
        mission: m64,
        panelId: 'test-m64',
        spoilerSafe: true,
        linkedAnalect: analect13,
        defaultOpen: true,
      }),
    );
    expect(missionHtml).toContain('5★ Strategy:');
    expect(missionHtml).toContain('Analect XIII');
    expect(missionHtml).not.toContain('Vercingetorix');

    const analectHtml = renderToStaticMarkup(
      createElement(AnalectInlineDossier, {
        analect: analect13,
        panelId: 'test-an13',
        spoilerSafe: true,
        linkedMission: m64,
        defaultOpen: true,
      }),
    );
    expect(analectHtml).toContain('Never missable');
    expect(analectHtml).toContain('Linked Mission 64');
    expect(analectHtml).not.toContain('Vercingetorix');

    const thAch = ACHIEVEMENTS.find((a) => a.id === 'ach-treasure-hunter')!;
    const achHtml = renderToStaticMarkup(
      createElement(AchievementInlineDossier, {
        achievement: thAch,
        panelId: 'test-ach-th',
        spoilerSafe: true,
        defaultOpen: true,
      }),
    );
    expect(achHtml).toContain('Missable');
    expect(achHtml).toContain('Watch out:');
    expect(achHtml).toContain('Tip:');
    expect(achHtml).not.toContain('Bhakti');

    const buildsByName = new Map(
      ROSTER.map((id) => [CHARACTER_BUILDS[id].name.toLowerCase(), { id, ...CHARACTER_BUILDS[id] }]),
    );
    const prepHtml = renderToStaticMarkup(
      createElement(PrepBuildInlineDossier, {
        partyOrder: ['Lightning', 'Sazh', 'Vanille'],
        deck: [{ name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Push chain.' }],
        chapterNumber: 4,
        panelId: 'test-prep-ch4',
        title: 'Vile Peaks setup',
        spoilerSafe: true,
        defaultOpen: true,
        preloadedPrepGuide: {
          buildsByName,
          stages: CRYSTARIUM_STAGES,
          roleBonusesByRole: new Map(ROLE_BONUSES.map((r) => [r.role, r])),
        },
      }),
    );
    expect(prepHtml).toContain('Stage 3');
    expect(prepHtml).toContain('Role Bonuses in This Deck');
    expect(prepHtml).not.toContain('Dreadnought');
  });

  it('keeps locked mechanics off early route cards without hiding the Doctor’s Code reward', () => {
    const baseProps = {
      spoilerSafe: true,
      hideCompleted: false,
      missablesOnly: false,
      bookmarked: false,
      onBookmark: () => {},
      spheresById: new Map(TREASURE_SPHERES.map((s) => [s.id, s])),
      intelById,
      analectsById: new Map(ANALECTS.map((a) => [a.id, a])),
      analectsByMission: new Map(ANALECTS.flatMap((a) => (a.linkedMissionNumber ? [[a.linkedMissionNumber, a.id] as const] : []))),
      weaponsById,
      accessoriesById,
      catalystsById,
      catalystsByName,
      bhaktiPartsById,
      allBhaktiParts: BHAKTI_PARTS,
      missionsByNumber: new Map(CIETH_MISSIONS.map((m) => [m.number, m])),
      achievementsById: new Map(ACHIEVEMENTS.map((a) => [a.id, a])),
      isChecked: () => false,
      onTrackerChange: () => {},
      onTrackerBlur: () => {},
      onToggleGear: () => {},
      onMissionClearChange: () => {},
      onMissionFiveStarChange: () => {},
      onJump: () => {},
    };

    const renderChapter = (chapterNumber: number) => {
      const chapter = WALKTHROUGH_CHAPTERS[chapterNumber - 1]!;
      const sections = SECTIONS_CH01_TO_03.filter((section) => section.chapterId === chapter.id);
      const props = {
        ...baseProps,
        chapterNumber,
        checkpointsById: new Map(chapter.checkpoints.map((cp) => [cp.id, cp])),
        bossesById: new Map(chapter.bosses.map((boss) => [boss.id, boss])),
        gates: indexRoute(sections).gates,
      };
      return sections.map((section) => renderToStaticMarkup(createElement(WalkthroughSectionCard, { ...props, section }))).join('\n');
    };

    const ch2Html = renderChapter(2);
    for (const html of [renderChapter(1), ch2Html]) {
      const visibleText = html.replace(/<[^>]+>/g, ' ');
      expect(visibleText).not.toMatch(/\b(?:Crystarium|Paradigms?|Libra|Librascope|Catalysts?|Cie['’]th\s+Stones?)\b/i);
      expect(visibleText).not.toMatch(/\b(?:COM|RAV|SEN|SYN|SAB|MED)\b|Upgrade path/);
      expect(html).not.toMatch(/aria-label="[^"]*(?:Crystarium|Paradigm|Upgrade path)/i);
    }
    expect(ch2Html).toContain('aria-label="Mark Doctor’s Code collected"');

    const ch3Html = renderChapter(3);
    const firstSetup = ch3Html.indexOf('Spend CP');
    expect(firstSetup).toBeGreaterThan(0);
    for (const role of ['Commando (COM)', 'Ravager (RAV)', 'Sentinel (SEN)', 'Synergist (SYN)', 'Saboteur (SAB)', 'Medic (MED)']) {
      expect(ch3Html.slice(0, firstSetup)).toContain(role);
    }
    expect(ch3Html.slice(0, firstSetup)).toContain('Crystogen Points (CP)');
    expect(ch3Html).not.toContain('Upgrade path');

    // Chapter 4 introduces Weapon & Accessory Upgrading when the Omni-kit unlocks
    const ch4 = WALKTHROUGH_CHAPTERS[3]!;
    const ch4Sections = SECTIONS_CH04_TO_06.filter((s) => s.chapterId === 'ch-04');
    const ch4Props = {
      ...baseProps,
      chapterNumber: 4,
      checkpointsById: new Map(ch4.checkpoints.map((cp) => [cp.id, cp])),
      bossesById: new Map(ch4.bosses.map((b) => [b.id, b])),
      gates: indexRoute(ch4Sections).gates,
    };
    const ch4Html = ch4Sections.map((section) => renderToStaticMarkup(createElement(WalkthroughSectionCard, { ...ch4Props, section }))).join('\n');
    const upgradeGuide = ch4Html.indexOf('Upgrading weapons and accessories');
    const battle = ch4Html.indexOf('id="boss-ch04-dreadnought"');
    expect(battle).toBeGreaterThan(0);
    expect(upgradeGuide).toBeGreaterThan(battle);
    expect(ch4Html.slice(0, upgradeGuide)).not.toContain('Upgrade path');
    expect(ch4Html.slice(upgradeGuide)).toContain('Show upgrade path for Spark Ring');

    // Chapter 11 introduces Cie'th Stone Missions plainly on arriving at the Steppe
    const ch11 = WALKTHROUGH_CHAPTERS[10]!;
    const ch11Steppe = SECTIONS_CH10_TO_11.find((s) => s.id === 'sec-ch11-02-archylte-steppe')!;
    const ch11Html = renderToStaticMarkup(
      createElement(WalkthroughSectionCard, {
        ...baseProps,
        section: ch11Steppe,
        chapterNumber: 11,
        checkpointsById: new Map(ch11.checkpoints.map((cp) => [cp.id, cp])),
        bossesById: new Map(ch11.bosses.map((b) => [b.id, b])),
        gates: indexRoute([ch11Steppe]).gates,
      }),
    );
    expect(ch11Html).toMatch(/Examine a glowing Cie’th Stone[\s\S]*?pink star on your map[\s\S]*?Before you accept — Mission 1: Pond Scum/);
  });
});
