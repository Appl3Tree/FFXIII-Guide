import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import os from 'node:os';

async function loadModule(entryPath) {
  const tmpFile = path.join(
    os.tmpdir(),
    `ff13-audit-data-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
  );
  await build({
    entryPoints: [entryPath],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: tmpFile,
  });
  try {
    return await import(pathToFileURL(tmpFile).href);
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }
}

const root = process.cwd();
const errors = [];

const walkthrough = await loadModule(path.join(root, 'src/data/walkthrough.ts'));
const sec0103 = await loadModule(path.join(root, 'src/data/walkthroughSections/ch01to03.ts'));
const sec0406 = await loadModule(path.join(root, 'src/data/walkthroughSections/ch04to06.ts'));
const sec0709 = await loadModule(path.join(root, 'src/data/walkthroughSections/ch07to09.ts'));
const sec1011 = await loadModule(path.join(root, 'src/data/walkthroughSections/ch10to11.ts'));
const sec1213 = await loadModule(path.join(root, 'src/data/walkthroughSections/ch12to13.ts'));
const spheres = await loadModule(path.join(root, 'src/data/treasureSpheres.ts'));
const datalog = await loadModule(path.join(root, 'src/data/datalog.ts'));
const treasure = await loadModule(path.join(root, 'src/data/treasureHunter.ts'));
const missions = await loadModule(path.join(root, 'src/data/missions.ts'));
const achievements = await loadModule(path.join(root, 'src/data/achievements.ts'));
const labels = await loadModule(path.join(root, 'src/lib/labels.ts'));

// 1. Chapter count & numbering
if (walkthrough.WALKTHROUGH_CHAPTERS.length !== 13) {
  errors.push(`Expected 13 walkthrough chapters, got ${walkthrough.WALKTHROUGH_CHAPTERS.length}`);
}
walkthrough.WALKTHROUGH_CHAPTERS.forEach((ch, idx) => {
  if (ch.chapterNumber !== idx + 1) {
    errors.push(`Chapter index ${idx} has chapterNumber ${ch.chapterNumber}`);
  }
  if (!ch.checkpoints || ch.checkpoints.length === 0) {
    errors.push(`Chapter ${ch.chapterNumber} has zero checkpoints`);
  }
});

// 2. Treasure Hunter exact counts (102 weapons + 119 accessories = 221)
if (treasure.WEAPON_FAMILIES.length !== 48) {
  errors.push(`Expected 48 weapon families, got ${treasure.WEAPON_FAMILIES.length}`);
}
if (treasure.ULTIMATE_WEAPON_KEYS.length !== 6) {
  errors.push(`Expected 6 shared Tier-3 ultimate weapons, got ${treasure.ULTIMATE_WEAPON_KEYS.length}`);
}
const accessoryCount = treasure.ACCESSORY_CHAINS.reduce((sum, c) => sum + c.tiers.length, 0);
if (accessoryCount !== 119) {
  errors.push(`Expected 119 accessories, got ${accessoryCount}`);
}
if (treasure.ALL_TREASURE_IDS.length !== 221) {
  errors.push(`Expected 221 ALL_TREASURE_IDS, got ${treasure.ALL_TREASURE_IDS.length}`);
}
if (new Set(treasure.ALL_TREASURE_IDS).size !== 221) {
  errors.push(`Duplicate IDs found in ALL_TREASURE_IDS`);
}

// 3. All 64 Cie'th Stone Missions & exact 10 Waystones
if (missions.CIETH_MISSIONS.length !== 64) {
  errors.push(`Expected 64 Cie'th Stone Missions, got ${missions.CIETH_MISSIONS.length}`);
}
const expectedWaystones = [4, 6, 8, 9, 17, 18, 19, 20, 28, 31];
const actualWaystones = missions.CIETH_MISSIONS.filter((m) => m.isWaystone)
  .map((m) => m.number)
  .sort((a, b) => a - b);
if (JSON.stringify(actualWaystones) !== JSON.stringify(expectedWaystones)) {
  errors.push(
    `Waystone mismatch: expected ${JSON.stringify(expectedWaystones)}, got ${JSON.stringify(actualWaystones)}`,
  );
}
const trials = missions.CIETH_MISSIONS.filter((m) => m.isTitansTrial).map((m) => m.number);
if (trials.length !== 17 || trials[0] !== 35 || trials[trials.length - 1] !== 51) {
  errors.push(`Expected 17 Titan's Trials (35..51), got ${trials.length}`);
}

// 1b. Area-by-area playable walkthrough sections (Ch. 1-13 + Postgame)
const allSections = [
  ...sec0103.SECTIONS_CH01_TO_03,
  ...sec0406.SECTIONS_CH04_TO_06,
  ...sec0709.SECTIONS_CH07_TO_09,
  ...sec1011.SECTIONS_CH10_TO_11,
  ...sec1213.SECTIONS_CH12_TO_13,
  ...sec1213.SECTIONS_POSTGAME,
];
if (allSections.length < 70) {
  errors.push(`Expected >=70 playable area walkthrough sections, got ${allSections.length}`);
}
if (sec1213.SECTIONS_POSTGAME.length < 5) {
  errors.push(`Expected >=5 Postgame roadmap sections, got ${sec1213.SECTIONS_POSTGAME.length}`);
}
const secSphereIds = allSections.flatMap((s) => s.sphereIds);
if (secSphereIds.length !== 315 || new Set(secSphereIds).size !== 315) {
  errors.push(`Walkthrough sections must cover all 315 spheres exactly once (got ${secSphereIds.length} / ${new Set(secSphereIds).size} unique)`);
}
const secCpIds = allSections.flatMap((s) => s.checkpointIds ?? []);
const allCpIds = walkthrough.WALKTHROUGH_CHAPTERS.flatMap((c) => c.checkpoints.map((cp) => cp.id));
if (new Set(secCpIds).size !== allCpIds.length) {
  errors.push(`Walkthrough sections must cover all ${allCpIds.length} checkpoints (got ${new Set(secCpIds).size})`);
}
const secBossIds = allSections.flatMap((s) => s.bossIds ?? []);
const allBossIds = walkthrough.WALKTHROUGH_CHAPTERS.flatMap((c) => c.bosses.map((b) => b.id));
if (new Set(secBossIds).size !== allBossIds.length) {
  errors.push(`Walkthrough sections must cover all ${allBossIds.length} bosses (got ${new Set(secBossIds).size})`);
}
const secIntelSet = new Set(allSections.flatMap((s) => s.intelIds));
const validIntelIds = new Set(datalog.ENEMY_INTEL.map((e) => e.id));
const validAchIds = new Set(achievements.ACHIEVEMENTS.map((a) => a.id));
const validTreasureIds = new Set(treasure.ALL_TREASURE_IDS);
const seenSectionIds = new Set();
const ordersByChapter = new Map();
for (const sec of allSections) {
  if (seenSectionIds.has(sec.id)) {
    errors.push(`Duplicate walkthrough section ID: ${sec.id}`);
  }
  seenSectionIds.add(sec.id);
  const arr = ordersByChapter.get(sec.chapterId) ?? [];
  arr.push(sec.order);
  ordersByChapter.set(sec.chapterId, arr);
  for (const id of sec.intelIds) {
    if (!validIntelIds.has(id)) {
      errors.push(`Section ${sec.id} references unknown intelId: ${id}`);
    }
  }
  for (const id of sec.linkedAchievementIds ?? []) {
    if (!validAchIds.has(id)) {
      errors.push(`Section ${sec.id} references unknown linkedAchievementId: ${id}`);
    }
  }
  for (const num of sec.linkedMissionNumbers ?? []) {
    if (num < 1 || num > 64) {
      errors.push(`Section ${sec.id} references invalid mission number: ${num}`);
    }
  }
  for (const id of sec.linkedTreasureIds ?? []) {
    if (!validTreasureIds.has(id)) {
      errors.push(`Section ${sec.id} references unknown linkedTreasureId: ${id}`);
    }
  }
}
for (const [chId, orders] of ordersByChapter.entries()) {
  const sorted = [...orders].sort((a, b) => a - b);
  const expected = sorted.map((_, idx) => idx + 1);
  if (JSON.stringify(sorted) !== JSON.stringify(expected)) {
    errors.push(`Chapter ${chId} section orders must be contiguous 1..${orders.length}, got ${JSON.stringify(orders)}`);
  }
}
const missingMissableIntel = datalog.ENEMY_INTEL.filter((e) => e.missable && !secIntelSet.has(e.id));
if (missingMissableIntel.length > 0) {
  errors.push(`Walkthrough sections missed ${missingMissableIntel.length} missable Enemy Intel IDs`);
}

// 3b. Physical Treasure Spheres (315 verified field spheres across Ch. 1–13)
if (spheres.TREASURE_SPHERES.length !== 315) {
  errors.push(`Expected 315 verified Treasure Spheres, got ${spheres.TREASURE_SPHERES.length}`);
}
if (new Set(spheres.ALL_SPHERE_IDS).size !== 315) {
  errors.push('Duplicate IDs found in ALL_SPHERE_IDS');
}
const ch13Spheres = spheres.TREASURE_SPHERES.filter((s) => s.chapterNumber === 13);
if (ch13Spheres.length !== 24) {
  errors.push(`Expected 24 Chapter 13 spheres (23 Tesseracts + 1 Narthex), got ${ch13Spheres.length}`);
}
const ch9Silicone = spheres.TREASURE_SPHERES.find(
  (s) => s.chapterNumber === 9 && /Silicone Oil/i.test(s.item),
);
if (!ch9Silicone || !/4 Silicone Oils/i.test(ch9Silicone.item)) {
  errors.push(`Expected reconciled Ch. 9 External Berths "4 Silicone Oils", got ${ch9Silicone?.item}`);
}

// 3c. Datalog: 238 live Enemy Intel rows + 13 Analects
if (datalog.ENEMY_INTEL.length !== 238) {
  errors.push(`Expected 238 verified live Enemy Intel rows, got ${datalog.ENEMY_INTEL.length}`);
}
if (datalog.ANALECTS.length !== 13) {
  errors.push(`Expected 13 verified Analects, got ${datalog.ANALECTS.length}`);
}
const beacons = datalog.ENEMY_INTEL.filter((e) => e.name === 'Targeting Beacon');
if (beacons.length !== 2 || !beacons.every((b) => b.missable)) {
  errors.push('Expected 2 separate permanently missable Targeting Beacon Intel entries (Ch. 4 & Ch. 12)');
}
const blades = datalog.ENEMY_INTEL.filter((e) => e.name === 'Centaurion Blade');
if (blades.length !== 3) {
  errors.push(`Expected 3 separate Centaurion Blade Intel entries (Ch. 10, M49 Tyrant, Ch. 13), got ${blades.length}`);
}

// 3d. Reconciled gear & Bhakti factual assertions
const dragoon = treasure.WEAPON_FAMILIES.find((w) => w.tier1Name === 'Dragoon Lance');
if (!dragoon || !/Stifled Magic/i.test(dragoon.specialProperty) || /Stagger Lock/i.test(dragoon.specialProperty)) {
  errors.push('Dragoon Lance must document Stifled Magic (NOT Stagger Lock)');
}
const metalPlate = treasure.BHAKTI_PARTS.find((p) => p.name === 'Metal Plate');
if (!metalPlate || !/Rust-eaten Bridge/i.test(metalPlate.location) || !/red-marked/i.test(metalPlate.location)) {
  errors.push('Bhakti Metal Plate must point to the red-marked wall/old sign at start of Rust-eaten Bridge');
}

// 4. Achievements (36 total: 35 shared + 1 PS3 Platinum, ONLY Treasure Hunter missable)
if (achievements.ACHIEVEMENTS.length !== 36) {
  errors.push(`Expected 36 achievement entries (35 shared + PS3 Platinum), got ${achievements.ACHIEVEMENTS.length}`);
}
const missableAchs = achievements.ACHIEVEMENTS.filter((a) => a.isMissable).map((a) => a.name);
if (missableAchs.length !== 1 || missableAchs[0] !== 'Treasure Hunter') {
  errors.push(`Expected ONLY Treasure Hunter missable, got ${JSON.stringify(missableAchs)}`);
}

// 5. Globally unique IDs & label resolution + placeholder check
const uniqueAll = new Set(labels.ALL_TRACKABLE_IDS);
if (uniqueAll.size !== labels.ALL_TRACKABLE_IDS.length) {
  errors.push(
    `Duplicate IDs in ALL_TRACKABLE_IDS (${labels.ALL_TRACKABLE_IDS.length} total vs ${uniqueAll.size} unique)`,
  );
}
for (const id of labels.ALL_TRACKABLE_IDS) {
  const lbl = labels.getProgressItemLabel(id, false);
  if (!lbl || lbl === id) {
    errors.push(`Unresolved label for trackable ID: ${id}`);
  }
}

const serialized = JSON.stringify({
  chapters: walkthrough.WALKTHROUGH_CHAPTERS,
  sections: allSections,
  weapons: treasure.WEAPON_FAMILIES,
  accessories: treasure.ACCESSORY_CHAINS,
  missions: missions.CIETH_MISSIONS,
  achievements: achievements.ACHIEVEMENTS,
});
if (/\b(TODO|TBD|FIXME|lorem ipsum)\b/i.test(serialized)) {
  errors.push('Found placeholder text (TODO/TBD/FIXME/lorem ipsum) in datasets');
}

if (errors.length > 0) {
  console.error('AUDIT:DATA FAILED:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(
  `AUDIT:DATA PASSED — 13 chapters + Postgame (${allSections.length} area sections), 315 physical spheres, 221 Treasure Hunter items, 64 missions (10 Waystones), 238 Enemy Intel + 13 Analects, 36 achievements, ${labels.ALL_TRACKABLE_IDS.length} unique trackable IDs.`,
);
