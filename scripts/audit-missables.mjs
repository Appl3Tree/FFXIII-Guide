import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import os from 'node:os';

async function loadModule(entryPath) {
  const tmpFile = path.join(
    os.tmpdir(),
    `ff13-audit-miss-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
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
const treasure = await loadModule(path.join(root, 'src/data/treasureHunter.ts'));

// Every non-revisitable or partial chapter (Ch 1..10, 12, 13) MUST have a Point-of-No-Return banner
for (const ch of walkthrough.WALKTHROUGH_CHAPTERS) {
  if (ch.revisitable !== 'always-post-ch11' && (!ch.ponrBanners || ch.ponrBanners.length === 0)) {
    errors.push(`Chapter ${ch.chapterNumber} (${ch.safeTitle}) is ${ch.revisitable} but missing ponrBanners`);
  }
  for (const cp of ch.checkpoints) {
    if (cp.tags.includes('missable') && (!cp.cutoffWarning || cp.cutoffWarning.trim().length < 8)) {
      errors.push(`Missable checkpoint ${cp.id} in Ch ${ch.chapterNumber} lacks explicit cutoffWarning`);
    }
  }
}

// Every fatal Treasure Hunter chain (Elemental Rings & Elemental Charms) MUST have explicit trapWarning
const fatalChains = treasure.ACCESSORY_CHAINS.filter((c) => c.trapSeverity === 'fatal');
if (fatalChains.length < 2) {
  errors.push(`Expected at least 2 fatal accessory trap chains (Elemental Rings & Charms), got ${fatalChains.length}`);
}
for (const fc of fatalChains) {
  if (!fc.trapWarning || fc.trapWarning.trim().length < 20) {
    errors.push(`Fatal accessory chain ${fc.id} lacks descriptive trapWarning`);
  }
}

// Verify all 18 Elemental Rings and all 6 Elemental Charms exist
const norm = (s) => s.replace(/’/g, "'");
const allAccessoryNames = new Set(
  treasure.ACCESSORY_CHAINS.flatMap((c) => c.tiers.map((t) => norm(t.name))),
);
const criticalItems = [
  'Ember Ring',
  'Blaze Ring',
  'Salamandrine Ring',
  'Frost Ring',
  'Icicle Ring',
  'Boreal Ring',
  'Spark Ring',
  'Fulmen Ring',
  'Raijin Ring',
  'Aqua Ring',
  'Riptide Ring',
  'Nereid Ring',
  'Zephyr Ring',
  'Gale Ring',
  'Sylphid Ring',
  'Clay Ring',
  'Siltstone Ring',
  'Gaian Ring',
  'Fire Charm',
  'Ice Charm',
  'Lightning Charm',
  'Water Charm',
  'Wind Charm',
  'Earth Charm',
  'Twenty-Sided Die',
  'Growth Egg',
  'Gold Watch',
  'Genji Glove',
  "Hunter's Friend",
];
for (const name of criticalItems) {
  if (!allAccessoryNames.has(name)) {
    errors.push(`Missing critical Treasure Hunter accessory: ${name}`);
  }
}

if (errors.length > 0) {
  console.error('AUDIT:MISSABLES FAILED:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(
  `AUDIT:MISSABLES PASSED — All one-way chapters carry PONR banners, all missable checkpoints carry cutoff warnings, and all ${criticalItems.length} critical Treasure Hunter rings/charms/uniques are guarded.`,
);
