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
const upgradeNumbers = await loadModule(path.join(root, 'src/data/equipmentUpgradeNumbers.ts'));
const itemsCatalog = await loadModule(path.join(root, 'src/data/itemsCatalog.ts'));
const missions = await loadModule(path.join(root, 'src/data/missions.ts'));
const achievements = await loadModule(path.join(root, 'src/data/achievements.ts'));
const labels = await loadModule(path.join(root, 'src/lib/labels.ts'));
const builds = await loadModule(path.join(root, 'src/data/characterBuilds.ts'));
const { paradigmName } = await loadModule(path.join(root, 'src/data/paradigmNames.ts'));
const { bookmarkChapterId, indexRoute, getGateRemaining } = await loadModule(path.join(root, 'src/lib/walkthroughRoute.ts'));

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
if (treasure.ALL_TREASURE_IDS.length !== 221 || new Set(treasure.ALL_TREASURE_IDS).size !== 221) {
  errors.push(`Expected 221 unique ALL_TREASURE_IDS, got ${treasure.ALL_TREASURE_IDS.length}`);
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

// 1b. Chronological inline walkthrough sections (Ch. 1–13 + Postgame)
const allSections = [
  ...sec0103.SECTIONS_CH01_TO_03,
  ...sec0406.SECTIONS_CH04_TO_06,
  ...sec0709.SECTIONS_CH07_TO_09,
  ...sec1011.SECTIONS_CH10_TO_11,
  ...sec1213.SECTIONS_CH12_TO_13,
  ...sec1213.SECTIONS_POSTGAME,
];
const chaptersById = new Map(walkthrough.WALKTHROUGH_CHAPTERS.map((chapter) => [chapter.id, chapter]));
const loadedChapters = new Set(allSections.map((section) => section.chapterId));
for (const id of [...chaptersById.keys(), 'postgame']) {
  if (!loadedChapters.has(id)) errors.push(`Missing a playable route for ${id}`);
}

const validSphereIds = new Set(spheres.ALL_SPHERE_IDS);
const sphereChapterById = new Map(spheres.TREASURE_SPHERES.map((s) => [s.id, s.chapterId]));
const intelById = new Map(datalog.ENEMY_INTEL.map((e) => [e.id, e]));
const sphereById = new Map(spheres.TREASURE_SPHERES.map((item) => [item.id, item]));
const gearNameByReference = new Map([
  ...treasure.WEAPON_FAMILIES.map((weapon) => [weapon.id, weapon.tier1Name]),
  ...treasure.ACCESSORY_CHAINS.flatMap((chain) => chain.tiers.map((item) => [item.id, item.name])),
  ...treasure.BHAKTI_PARTS.map((part) => [part.id, part.name]),
]);
const canonicalGearName = (name) => name.replaceAll('’', "'").toLowerCase();
const gearReferenceByName = new Map([...gearNameByReference].map(([id, name]) => [canonicalGearName(name), id]));
const validAchIds = new Set(achievements.ACHIEVEMENTS.map((a) => a.id));
const validAnalectIds = new Set(datalog.ALL_ANALECT_IDS);
const analectIdByMission = new Map(datalog.ANALECTS.filter((entry) => entry.linkedMissionNumber).map((entry) => [entry.linkedMissionNumber, entry.id]));
const validTreasureIds = new Set([
  ...treasure.ALL_TREASURE_IDS,
  ...treasure.WEAPON_FAMILIES.map((w) => w.id),
  ...treasure.CATALYSTS.map((c) => c.id),
  ...treasure.BHAKTI_PARTS.map((b) => b.id),
]);
const checkpointChapterById = new Map(
  walkthrough.WALKTHROUGH_CHAPTERS.flatMap((c) => c.checkpoints.map((cp) => [cp.id, c.id])),
);
const validCpIds = new Set(checkpointChapterById.keys());
const validBossIds = new Set(
  walkthrough.WALKTHROUGH_CHAPTERS.flatMap((c) => c.bosses.map((b) => b.id)),
);
const bossChapterById = new Map(
  walkthrough.WALKTHROUGH_CHAPTERS.flatMap((c) => c.bosses.map((b) => [b.id, c.id])),
);
const bossesById = new Map(walkthrough.WALKTHROUGH_CHAPTERS.flatMap((chapter) => chapter.bosses.map((boss) => [boss.id, boss])));

const missionNumbers = new Set(missions.CIETH_MISSIONS.map((mission) => mission.number));
const charactersByName = new Map(builds.ROSTER.map((id) => [builds.CHARACTER_BUILDS[id].name, id]));
const stageAtChapterStart = [0, 0, 0, 1, 2, 3, 4, 5, 6, 6, 7, 8, 9, 9];
const stageAfterBattle = new Map([
  ['boss-ch03-garuda', 2],
  ['boss-ch04-dreadnought', 3],
  ['boss-ch05-aster', 4],
  ['boss-ch06-enki-enlil', 5],
  ['boss-ch07-skytank', 6],
  ['boss-ch09-barthandelus', 7],
  ['boss-ch10-raines', 8],
  ['boss-ch11-barthandelus2', 9],
]);

function checkDeck(deck, partyNames, context, secId, title) {
  if (!deck?.length) return;
  const party = (partyNames ?? []).map((name) => charactersByName.get(name));
  if (party.some((id) => !id)) errors.push(`${secId} ${title}: unrecognized name in party order`);
  if (party.length < 1 || party.length > 3 || new Set(party).size !== party.length) {
    errors.push(`${secId} ${title}: use one distinct character per active slot`);
  }
  if (deck.length > 6 || deck.filter((row) => row.isDefault).length > 1) {
    errors.push(`${secId} ${title}: use at most six paradigms and one starting slot`);
  }
  for (const row of deck) {
    const expectedName = paradigmName(row.roles);
    if (expectedName && expectedName.replaceAll('’', "'").toLowerCase() !== row.name.replaceAll('’', "'").toLowerCase()) {
      errors.push(`${secId} ${title}: ${row.roles.join('/')} is ${expectedName}, not ${row.name}`);
    }
    if (row.roles.length !== party.length) {
      errors.push(`${secId} ${title}: ${row.name} has ${row.roles.length} roles for ${party.length} characters`);
    }
    row.roles.forEach((role, index) => {
      if (!builds.ROLES.includes(role)) errors.push(`${secId} ${row.name}: unknown role ${role}`);
      const character = party[index];
      if (character && !builds.canPlanRole(character, role, context)) {
        errors.push(`${secId} ${row.name}: ${character} cannot use ${role} at this point (Stage ${context.stage}, secondary ${context.secondary ? 'open' : 'locked'})`);
      }
    });
  }
}

const inlineSpheres = [];
const inlineCheckpoints = [];
const inlineBosses = [];
const inlineIntelSet = new Set();
const inlineAnalectIds = new Set();
const inlineRewardIds = new Set();
const inlineMissions = new Set();
const guardedSphereIds = new Set();
const sectionsById = new Map();
const sectionsByChapter = new Map();

for (const sec of allSections) {
  if (sectionsById.has(sec.id)) {
    errors.push(`Duplicate walkthrough section ID: ${sec.id}`);
  }
  if (bookmarkChapterId(sec.id) !== sec.chapterId) errors.push(`Section ${sec.id} cannot be restored in ${sec.chapterId}`);
  if (!sec.narrative.length) errors.push(`Empty route: ${sec.id}`);
  sectionsById.set(sec.id, sec);
  const arr = sectionsByChapter.get(sec.chapterId) ?? [];
  arr.push(sec);
  sectionsByChapter.set(sec.chapterId, arr);
}

for (const [chId, chSections] of sectionsByChapter.entries()) {
  const sorted = [...chSections].sort((a, b) => a.order - b.order);
  const orders = sorted.map((s) => s.order);
  const expected = orders.map((_, idx) => idx + 1);
  if (JSON.stringify(orders) !== JSON.stringify(expected)) {
    errors.push(`Chapter ${chId} section orders must be contiguous 1..${orders.length}, got ${JSON.stringify(orders)}`);
  }

  const seenSpheresBeforeGate = new Set();
  const seenIntelBeforeGate = new Set();
  const seenCheckpointsBeforeGate = new Set();
  const chMeta = chaptersById.get(chId);
  const cap = { stage: chMeta ? stageAtChapterStart[chMeta.chapterNumber] : 10, secondary: !chMeta || chMeta.chapterNumber >= 11 };
  let chapterGateCount = 0;

  for (const sec of sorted) {
    const plannedMissionsInSection = new Set();
    const resolvedMissionsInSection = new Set();
    for (const block of sec.narrative) {
      if (block.kind === 'hunt-plan') {
        if (!block.missionNumbers?.length) {
          errors.push(`Section ${sec.id} hunt-plan has no missionNumbers`);
        }
        for (const num of block.missionNumbers ?? []) {
          if (!missionNumbers.has(num)) {
            errors.push(`Section ${sec.id} hunt-plan references invalid mission number: ${num}`);
          } else if (plannedMissionsInSection.has(num)) {
            errors.push(`Section ${sec.id} has duplicate hunt-plan for Mission ${num}`);
          } else {
            plannedMissionsInSection.add(num);
          }
        }
      } else if (block.kind === 'pickup') {
        for (const id of block.sphereIds) {
          if (!validSphereIds.has(id)) {
            errors.push(`Section ${sec.id} pickup references unknown sphereId: ${id}`);
          } else if (sphereChapterById.get(id) !== sec.chapterId) {
            errors.push(`Section ${sec.id} (${sec.chapterId}) places sphere ${id} from ${sphereChapterById.get(id)}`);
          }
          inlineSpheres.push(id);
          seenSpheresBeforeGate.add(id);
          const sphere = sphereById.get(id);
          if (!sphere) continue;
          const item = canonicalGearName(sphere.item.replace(/^\d+ /, '').replace(/ \([^)]*\)$/, ''));
          const expected = gearReferenceByName.get(item) ?? (item.endsWith('s') ? gearReferenceByName.get(item.slice(0, -1)) : undefined);
          if (sphere.gearReference !== expected) errors.push(`${sec.id} ${id}: ${sphere.item} must link to ${expected ?? 'no gear entry'}, not ${sphere.gearReference}`);
        }
      } else if (block.kind === 'encounters') {
        for (const id of block.intelIds) {
          const enemy = intelById.get(id);
          if (!enemy) errors.push(`Section ${sec.id} encounters references unknown intelId: ${id}`);
          else if (chMeta && !enemy.chapters.includes(chMeta.chapterNumber)) errors.push(`${sec.id}: ${id} (${enemy.name}) is not catalogued in ${chId}`);
          inlineIntelSet.add(id);
          seenIntelBeforeGate.add(id);
        }
        if (chId === 'ch-10' && block.intelIds.includes('intel-175')) cap.secondary = true;
      } else if (block.kind === 'boss') {
        if (!validBossIds.has(block.bossId)) {
          errors.push(`Section ${sec.id} boss references unknown bossId: ${block.bossId}`);
        } else if (bossChapterById.get(block.bossId) !== sec.chapterId) {
          errors.push(`Section ${sec.id} places boss ${block.bossId} outside its chapter`);
        }
        inlineBosses.push(block.bossId);
        const boss = bossesById.get(block.bossId);
        if (boss) checkDeck(boss.paradigms, boss.partyOrder, cap, sec.id, boss.name.safe);
        for (const id of block.intelIds ?? []) {
          const enemy = intelById.get(id);
          if (!enemy) errors.push(`Section ${sec.id} boss ${block.bossId} references unknown intelId: ${id}`);
          else if (chMeta && !enemy.chapters.includes(chMeta.chapterNumber)) errors.push(`${sec.id}: ${id} (${enemy.name}) is not catalogued in ${chId}`);
          inlineIntelSet.add(id);
          seenIntelBeforeGate.add(id);
        }
        cap.stage = stageAfterBattle.get(block.bossId) ?? cap.stage;
      } else if (block.kind === 'milestone') {
        for (const id of block.checkpointIds) {
          if (checkpointChapterById.get(id) !== chId) {
            errors.push(`Section ${sec.id} milestone references a checkpoint not in ${chId}: ${id}`);
          }
          inlineCheckpoints.push(id);
          seenCheckpointsBeforeGate.add(id);
        }
        for (const id of block.linkedAchievementIds ?? []) {
          if (!validAchIds.has(id)) {
            errors.push(`Section ${sec.id} milestone references unknown linkedAchievementId: ${id}`);
          }
        }
        for (const num of block.linkedMissionNumbers ?? []) {
          if (!missionNumbers.has(num)) errors.push(`Section ${sec.id} milestone references invalid mission number: ${num}`);
          if (!plannedMissionsInSection.has(num)) {
            errors.push(`Section ${sec.id} milestone for Mission ${num} has no earlier hunt-plan block in the same section`);
          }
          resolvedMissionsInSection.add(num);
          inlineMissions.add(num);
          const analectId = analectIdByMission.get(num);
          if (analectId) inlineAnalectIds.add(analectId);
        }
        for (const id of block.linkedAnalectIds ?? []) {
          if (!validAnalectIds.has(id)) errors.push(`Section ${sec.id} milestone references invalid Analect: ${id}`);
          inlineAnalectIds.add(id);
        }
        for (const { id, name } of block.treasureRewards ?? []) {
          if (!validTreasureIds.has(id) || gearNameByReference.get(id) !== name) errors.push(`${sec.id}: reward ${name} does not match tracked item ${id}`);
          inlineRewardIds.add(id);
        }
      } else if (block.kind === 'prep') {
        checkDeck(block.deck, block.partyOrder, cap, sec.id, block.title);
      } else if (block.kind === 'route-link') {
        const target = sectionsById.get(block.sectionId);
        if (!target || target.chapterId !== chId) {
          errors.push(`${sec.id} links to an unavailable section: ${block.sectionId}`);
        } else if (block.anchorId && !target.narrative.some((beat) => beat.kind === 'milestone' && beat.checkpointIds.includes(block.anchorId))) {
          errors.push(`${sec.id} links to a checkpoint not in ${block.sectionId}: ${block.anchorId}`);
        }
      } else if (block.kind === 'gate-check') {
        chapterGateCount += 1;
        for (const id of block.requiredSphereIds) {
          if (!validSphereIds.has(id)) {
            errors.push(`Section ${sec.id} gate-check references unknown sphereId: ${id}`);
          } else if (!seenSpheresBeforeGate.has(id)) {
            errors.push(
              `Section ${sec.id} gate-check "${block.title}" requires sphere ${id} BEFORE it appears in an inline pickup!`,
            );
          } else {
            guardedSphereIds.add(id);
          }
        }
        for (const id of block.guardedSphereIds ?? []) {
          if (sphereChapterById.get(id) !== chId) errors.push(`${sec.id} guards sphere ${id} outside its chapter`);
          else guardedSphereIds.add(id);
        }
        for (const id of block.requiredIntelIds ?? []) {
          if (!seenIntelBeforeGate.has(id)) errors.push(`${sec.id} gate "${block.title}" asks for Intel ${id} before any listed encounter`);
        }
        for (const id of block.requiredCheckpointIds ?? []) {
          if (!seenCheckpointsBeforeGate.has(id)) errors.push(`${sec.id} gate "${block.title}" asks for milestone ${id} before it can be checked`);
        }
      }
    }
    for (const num of plannedMissionsInSection) {
      if (!resolvedMissionsInSection.has(num)) {
        errors.push(`Section ${sec.id} hunt-plan for Mission ${num} has no later milestone result in the same section`);
      }
    }
  }

  if (chMeta && chMeta.revisitable === 'never' && chapterGateCount === 0) {
    errors.push(`One-way chapter ${chId} has zero inline gate-check blocks`);
  }
}

if (inlineSpheres.length !== 315 || new Set(inlineSpheres).size !== 315) {
  errors.push(
    `Inline pickup blocks must place all 315 spheres exactly once (got ${inlineSpheres.length} / ${new Set(inlineSpheres).size} unique)`,
  );
}
if (inlineCheckpoints.length !== validCpIds.size || new Set(inlineCheckpoints).size !== validCpIds.size) {
  errors.push(
    `Inline milestone blocks must place all ${validCpIds.size} checkpoints exactly once (got ${inlineCheckpoints.length} / ${new Set(inlineCheckpoints).size} unique)`,
  );
}
if (inlineBosses.length !== validBossIds.size || new Set(inlineBosses).size !== validBossIds.size) {
  errors.push(`Expected one inline anchor per catalog boss (${validBossIds.size}); got ${inlineBosses.length} rows / ${new Set(inlineBosses).size} unique`);
}
const missableSphereIds = spheres.TREASURE_SPHERES.filter((sphere) => sphere.missable).map((sphere) => sphere.id);
for (const id of missableSphereIds) {
  if (!guardedSphereIds.has(id)) errors.push(`Missable sphere ${id} has no authored cutoff`);
}
const liveSphereCoverage = new Set();
for (const sections of sectionsByChapter.values()) {
  const { gates } = indexRoute([...sections].sort((a, b) => a.order - b.order));
  for (const gate of gates.values()) {
    for (const { id, kind } of getGateRemaining(gate, '100%', () => false)) {
      if (kind === 'sphere') liveSphereCoverage.add(id);
    }
  }
}
for (const id of validSphereIds) {
  if (!liveSphereCoverage.has(id)) errors.push(`True 100% can clear a chapter without checking sphere ${id}`);
}
const missableCheckpointIds = walkthrough.WALKTHROUGH_CHAPTERS.flatMap((chapter) => chapter.checkpoints.filter((cp) => cp.tags.includes('missable')).map((cp) => cp.id));
for (const [kind, actual, indexed] of [
  ['sphere', missableSphereIds, labels.ALL_MISSABLE_SPHERE_IDS],
  ['checkpoint', missableCheckpointIds, labels.ALL_MISSABLE_CHECKPOINT_IDS],
]) {
  if (JSON.stringify(actual.sort()) !== JSON.stringify([...indexed].sort())) errors.push(`Header ${kind} missable tally disagrees with the route catalog`);
}
for (const [character, profile] of Object.entries(builds.CHARACTER_BUILDS)) {
  for (const weapon of profile.weapons) {
    if (!validTreasureIds.has(weapon.treasureId)) errors.push(`${character}'s ${weapon.weapon} has an invalid vault link`);
  }
}
const missingIntel = datalog.ENEMY_INTEL.filter((enemy) => !inlineIntelSet.has(enemy.id));
if (missingIntel.length > 0) errors.push(`Enemy Intel without an inline encounter: ${missingIntel.map((enemy) => enemy.id).join(', ')}`);

// 3b. Physical Treasure Spheres (315 verified field spheres across Ch. 1–13)
if (spheres.TREASURE_SPHERES.length !== 315 || new Set(spheres.ALL_SPHERE_IDS).size !== 315) {
  errors.push(`Expected 315 unique Treasure Spheres, got ${spheres.TREASURE_SPHERES.length}`);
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
for (const id of validAnalectIds) {
  if (!inlineAnalectIds.has(id)) errors.push(`Analect ${id} has no inline acquisition check`);
}
for (const number of missionNumbers) {
  if (!inlineMissions.has(number)) errors.push(`Mission ${number} has no inline five-star check`);
}
for (const { id } of treasure.BHAKTI_PARTS) {
  if (!inlineRewardIds.has(id)) errors.push(`Robot repair or inspection ${id} has no inline check`);
}
const sparkPrize = sphereById.get('sph-ch04-11');
if (!sparkPrize?.conditionalReward || sparkPrize.gearReference !== 'acc-spark-ring') errors.push('Conditional Pulse Armament prize must not record gear automatically');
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

// 3e. Verified weapon/accessory EXP-to-star, max levels, dismantle yield, tuple parity & catalyst Gil budget
const normItem = (s) => s.toLowerCase().replace(/[’']/g, "'").trim();
const parseIntStr = (s) => Number(String(s).replace(/,/g, '').trim()) || 0;
for (let i = 0; i < itemsCatalog.FF13_WEAPONS_CATALOG.length; i += 3) {
  const w1 = itemsCatalog.FF13_WEAPONS_CATALOG[i];
  const w2 = itemsCatalog.FF13_WEAPONS_CATALOG[i + 1];
  const w3 = itemsCatalog.FF13_WEAPONS_CATALOG[i + 2];
  const key = `${w1.character.toLowerCase()}|${normItem(w1.name)}`;
  const t = upgradeNumbers.WEAPON_UPGRADE_NUMBERS[key];
  if (
    !t ||
    t[0] !== Number(w1.rank) ||
    t[1] !== Number(w1.maxLevel) ||
    t[2] !== parseIntStr(w1.masterExp) ||
    t[3] !== Number(w2.rank) ||
    t[4] !== Number(w2.maxLevel) ||
    t[5] !== parseIntStr(w2.masterExp) ||
    t[7] !== parseIntStr(w3.masterExp)
  ) {
    errors.push(`equipmentUpgradeNumbers.ts weapon tuple mismatch for ${key}`);
  }
}
for (const a of itemsCatalog.FF13_ACCESSORIES_CATALOG) {
  const key = normItem(a.name);
  const t = upgradeNumbers.ACCESSORY_UPGRADE_NUMBERS[key];
  if (!t || t[0] !== Number(a.rank) || t[1] !== Number(a.maxLevel) || t[2] !== parseIntStr(a.masterExp)) {
    errors.push(`equipmentUpgradeNumbers.ts accessory tuple mismatch for ${key}`);
  }
}

for (const w of treasure.WEAPON_FAMILIES) {
  if (w.tier1MaxLevel < 21 || w.tier1ExpToStar <= 0 || w.tier1ComponentGil <= 0 || !w.tier1Recipe) {
    errors.push(`Weapon ${w.tier1Name} missing verified Tier-1 EXP/max-level/Gil upgrade data`);
  }
  if (w.tier2MaxLevel < 41 || w.tier2ExpFromPromote <= 0 || w.tier2ComponentGil <= 0 || !w.tier2Recipe) {
    errors.push(`Weapon ${w.tier2Name} missing verified Tier-2 EXP/max-level/Gil upgrade data`);
  }
  if (w.tier3MaxLevel !== 100 || w.tier3ExpFromPromote <= 0) {
    errors.push(`Weapon ${w.tier1Name} → ${w.tier3Name} missing verified Tier-3 Lv.99→★ EXP data`);
  }
}
const axisBlade = treasure.WEAPON_FAMILIES.find((w) => w.tier1Name === 'Axis Blade');
if (!axisBlade || axisBlade.tier1ComponentGil !== 41600) {
  errors.push(`Axis Blade optimal bone-enumerated plan should cost 41,600 Gil (37× SB → 46× SC), got ${axisBlade?.tier1ComponentGil}`);
}
const expectedZeroTrap = [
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
];
const zeroTrapWeapons = treasure.WEAPON_FAMILIES.filter((w) => w.dismantleTrapYield === 0).map((w) => w.tier1Name).sort();
if (JSON.stringify(zeroTrapWeapons) !== JSON.stringify(expectedZeroTrap)) {
  errors.push(`Expected all 11 zero-Trapezohedron dismantle lines, got ${JSON.stringify(zeroTrapWeapons)}`);
}
const threeTrapWeapons = treasure.WEAPON_FAMILIES.filter((w) => w.dismantleTrapYield === 3);
const twoTrapWeapons = treasure.WEAPON_FAMILIES.filter((w) => w.dismantleTrapYield === 2);
const oneTrapWeapons = treasure.WEAPON_FAMILIES.filter((w) => w.dismantleTrapYield === 1);
if (threeTrapWeapons.length !== 9 || twoTrapWeapons.length !== 19 || oneTrapWeapons.length !== 9) {
  errors.push(
    `Expected Trapezohedron dismantle split 9(3×)/19(2×)/9(1×)/11(0×), got ${threeTrapWeapons.length}/${twoTrapWeapons.length}/${oneTrapWeapons.length}/${zeroTrapWeapons.length}`,
  );
}
for (const chain of treasure.ACCESSORY_CHAINS) {
  for (const tier of chain.tiers) {
    if (tier.maxLevel < 2 || tier.expFromLv1 <= 0 || tier.componentGilFromLv1 <= 0 || !tier.recipeFromLv1) {
      errors.push(`Accessory ${tier.name} missing verified EXP-to-star/max-level/Gil upgrade data`);
    }
  }
}
const budgetWeaponTotal = treasure.TREASURE_HUNTER_CATALYST_BUDGET.filter((r) => r.catalyst !== 'Trapezohedron').reduce((s, r) => s + r.weapons, 0);
if (budgetWeaponTotal !== 48) {
  errors.push(`Catalyst budget weapon count should sum to 48 Tier-1→2 promotions, got ${budgetWeaponTotal}`);
}
if (treasure.TREASURE_HUNTER_GIL_SUMMARY.minimumCatalystShopGil !== 2675000) {
  errors.push(`Expected minimumCatalystShopGil 2,675,000, got ${treasure.TREASURE_HUNTER_GIL_SUMMARY.minimumCatalystShopGil}`);
}

// 3f. Recommended 64-mission non-numerical route permutation & playable order check
const recOrder = missions.RECOMMENDED_MISSION_ORDER;
const sortedRec = [...recOrder].sort((a, b) => a - b);
if (recOrder.length !== 64 || new Set(recOrder).size !== 64 || sortedRec[0] !== 1 || sortedRec[63] !== 64) {
  errors.push(`RECOMMENDED_MISSION_ORDER must be an exact permutation of 1..64 (got ${recOrder.length} entries)`);
}
if (recOrder.indexOf(37) > recOrder.indexOf(36) || recOrder.indexOf(54) > recOrder.indexOf(56) || recOrder.indexOf(60) + 1 !== recOrder.indexOf(27)) {
  errors.push('RECOMMENDED_MISSION_ORDER must follow playable Faultwarrens A1→E runs, place M54 before Circle M56–62, and pair M60 → M27 at Cloven Spire');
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
  `AUDIT:DATA PASSED — ${allSections.length} route sections, ${inlineSpheres.length} inline spheres (${spheres.TREASURE_SPHERES.filter((sphere) => sphere.gearReference).length} with gear links), ${inlineCheckpoints.length} milestones, ${validBossIds.size} bosses and ${inlineIntelSet.size} Intel entries. Cutoff references follow placement and named paradigms match available roles. 221 Treasure Hunter items, ${inlineMissions.size} inline missions (10 Waystones), ${inlineAnalectIds.size} inline Analects, 36 achievements, ${labels.ALL_TRACKABLE_IDS.length} unique progress IDs.`,
);
