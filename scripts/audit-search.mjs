import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import os from 'node:os';

async function loadModule(entryPath) {
  const tmpFile = path.join(
    os.tmpdir(),
    `ff13-audit-search-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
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
const searchMod = await loadModule(path.join(root, 'src/lib/search.ts'));
const errors = [];

const safeIndex = searchMod.buildSearchIndex(true);
const fullIndex = searchMod.buildSearchIndex(false);

if (safeIndex.length < 250) {
  errors.push(`Search index too small: ${safeIndex.length}`);
}

const checks = [
  { query: 'Growth Egg', expectMatch: /Growth Egg/i, index: fullIndex },
  { query: 'Ember Ring', expectMatch: /Ember Ring/i, index: safeIndex },
  { query: 'Vercingetorix', expectMatch: /Vercingetorix|Mission 64|Doomherald/i, index: fullIndex },
  { query: 'Trapezohedron', expectMatch: /Trapezohedron|Omega Weapon/i, index: safeIndex },
  { query: 'Genji Glove', expectMatch: /Genji Glove/i, index: safeIndex },
  { query: 'Treasure Hunter', expectMatch: /Treasure Hunter/i, index: safeIndex },
  { query: 'Attacus', expectMatch: /Attacus|Mission 51/i, index: fullIndex },
  { query: 'Gold Watch', expectMatch: /Gold Watch/i, index: safeIndex },
  { query: 'Mission 64', expectMatch: /64|Doomherald/i, index: fullIndex },
  { query: 'Stagger', expectMatch: /Stagger|Chain/i, index: safeIndex },
  { query: 'Blazefire Saber', expectMatch: /Blazefire/i, index: safeIndex },
  { query: 'Fire Charm', expectMatch: /Fire Charm/i, index: safeIndex },
  { query: 'Targeting Beacon', expectMatch: /Targeting Beacon/i, index: safeIndex },
  { query: 'Centaurion Blade', expectMatch: /Centaurion Blade/i, index: safeIndex },
  { query: 'Analect XII', expectMatch: /Door of Souls|Analect XII/i, index: safeIndex },
  { query: '4 Silicone Oils', expectMatch: /4 Silicone Oils/i, index: safeIndex },
];

// Check human-readable fields, including the words that can make a safe result appear.
// Stable internal IDs are not player-facing labels or indexed keywords.
const protectedNames = /\b(?:Barthandelus|Orphan|Cid Raines|Long Gui|Shaolong Gui|Oerba|Bhakti|Tiamat|Wladislaus|Attacus|Vercingetorix|Proudclad|Anima|Brynhildr|Dahaka|Odin|Hecatoncheir|Bahamut|Alexander|Shiva|Nix|Stiria|Dreadnought|Garuda Interceptor|Aster Protoflorian|Ushumgal Subjugator|Enki|Enlil|Havoc Skytank|Edenhall)\b/i;
for (const { id, title, subtitle, keywords } of safeIndex) {
  const leaked = protectedNames.exec(`${title} ${subtitle} ${keywords}`)?.[0];
  if (leaked) errors.push(`Spoiler-safe search result ${id} leaked "${leaked}"`);
}

for (const c of checks) {
  const res = searchMod.runSearch(c.query, c.index, 8);
  if (res.length === 0) {
    errors.push(`Query "${c.query}" returned 0 results`);
    continue;
  }
  const top5 = res.slice(0, 5);
  const hit = top5.some((r) => c.expectMatch.test(`${r.title} ${r.subtitle}`));
  if (!hit) {
    errors.push(
      `Query "${c.query}" missed expected pattern ${c.expectMatch} in top 5 (got: ${top5.map((r) => r.title).join(', ')})`,
    );
  }
}

if (errors.length > 0) {
  console.error('AUDIT:SEARCH FAILED:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(
  `AUDIT:SEARCH PASSED — ${checks.length}/${checks.length} relevance queries hit in top 5 across ${fullIndex.length} indexed entries.`,
);
