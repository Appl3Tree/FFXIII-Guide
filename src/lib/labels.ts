import { ACHIEVEMENTS } from '../data/achievements';
import {
  ALL_ANALECT_IDS,
  ALL_ENEMY_INTEL_IDS,
  ANALECTS,
  ENEMY_INTEL,
} from '../data/datalog';
import { CIETH_MISSIONS } from '../data/missions';
import {
  ALL_ACHIEVEMENT_IDS,
  ALL_BHAKTI_IDS,
  ALL_MISSABLE_CHECKPOINT_IDS,
  ALL_MISSABLE_INTEL_IDS,
  ALL_MISSABLE_SPHERE_IDS,
  ALL_MISSION_IDS,
  ALL_SPHERE_IDS,
  ALL_TRACKABLE_IDS_LIGHT,
  ALL_WALKTHROUGH_IDS,
  getProgressSummary,
  type ProgressSummary,
} from '../data/progressIds';
import {
  ACCESSORY_CHAINS,
  ALL_TREASURE_IDS,
  BHAKTI_PARTS,
  ULTIMATE_WEAPON_KEYS,
  WEAPON_FAMILIES,
} from '../data/treasureHunter';
import { TREASURE_SPHERES } from '../data/treasureSpheres';
import { WALKTHROUGH_CHAPTERS } from '../data/walkthrough';
import { redactSpoilers } from './spoiler';

export {
  ALL_ACHIEVEMENT_IDS,
  ALL_ANALECT_IDS,
  ALL_BHAKTI_IDS,
  ALL_ENEMY_INTEL_IDS,
  ALL_MISSABLE_CHECKPOINT_IDS,
  ALL_MISSABLE_INTEL_IDS,
  ALL_MISSABLE_SPHERE_IDS,
  ALL_MISSION_IDS,
  ALL_SPHERE_IDS,
  ALL_TREASURE_IDS,
  ALL_WALKTHROUGH_IDS,
  getProgressSummary,
  type ProgressSummary,
};

export const ALL_TRACKABLE_IDS: string[] = ALL_TRACKABLE_IDS_LIGHT;

let labelMapSafe: Record<string, string> | null = null;
let labelMapFull: Record<string, string> | null = null;

function ensureLabelMaps(): void {
  if (labelMapSafe && labelMapFull) return;
  const safe: Record<string, string> = Object.create(null);
  const full: Record<string, string> = Object.create(null);

  for (const ch of WALKTHROUGH_CHAPTERS) {
    for (const cp of ch.checkpoints) {
      safe[cp.id] = `Chapter ${ch.chapterNumber}: ${redactSpoilers(cp.label, true)}`;
      full[cp.id] = `Chapter ${ch.chapterNumber} (${ch.realTitle}): ${cp.label}`;
    }
  }

  for (const sp of TREASURE_SPHERES) {
    const safeMap = redactSpoilers(sp.map, true);
    safe[sp.id] = `Chapter ${sp.chapterNumber} Treasure: ${redactSpoilers(sp.item, true)} (${safeMap})`;
    full[sp.id] = `Chapter ${sp.chapterNumber} Treasure: ${sp.item} (${sp.location} — ${sp.map})`;
  }

  for (const w of WEAPON_FAMILIES) {
    safe[`wpn-t1-${w.id}`] = `Weapon (Base): ${w.tier1Name} (${w.characterName})`;
    full[`wpn-t1-${w.id}`] = `Weapon (Base): ${w.tier1Name} (${w.characterName})`;
    safe[`wpn-t2-${w.id}`] = `Weapon (Upgraded): ${w.tier2Name} (${w.characterName})`;
    full[`wpn-t2-${w.id}`] = `Weapon (Upgraded): ${w.tier2Name} (${w.characterName})`;
  }

  for (const u of ULTIMATE_WEAPON_KEYS) {
    safe[u.id] = `Ultimate Weapon: ${u.name} (${u.characterName})`;
    full[u.id] = `Ultimate Weapon: ${u.name} (${u.characterName})`;
  }

  for (const chain of ACCESSORY_CHAINS) {
    for (const tier of chain.tiers) {
      safe[tier.id] = `Accessory: ${tier.name}`;
      full[tier.id] = `Accessory: ${tier.name}`;
    }
  }

  for (const part of BHAKTI_PARTS) {
    safe[part.id] = `Robot Repair: ${redactSpoilers(part.name, true)}`;
    full[part.id] = `Bhakti (Oerba): ${part.name}`;
  }

  for (const m of CIETH_MISSIONS) {
    const pad = String(m.number).padStart(2, '0');
    const safeTitle = redactSpoilers(m.title, true);
    safe[m.id] = `Mission ${pad} (5★): ${safeTitle}`;
    full[m.id] = `Mission ${pad} (5★): ${m.title} (${m.targetName.real})`;
    safe[`mission-clear-${pad}`] = `Mission ${pad} (Cleared): ${safeTitle}`;
    full[`mission-clear-${pad}`] = `Mission ${pad} (Cleared): ${m.title} (${m.targetName.real})`;
  }

  for (const e of ENEMY_INTEL) {
    const safeVariant = e.variantLabel ? ` (${redactSpoilers(e.variantLabel, true)})` : '';
    const fullVariant = e.variantLabel ? ` (${e.variantLabel})` : '';
    const safeName = redactSpoilers(e.spoilerSafeName ?? e.name, true);
    safe[e.id] = `Bestiary #${String(e.slot).padStart(3, '0')}: ${safeName}${safeVariant}`;
    full[e.id] = `Bestiary #${String(e.slot).padStart(3, '0')}: ${e.name}${fullVariant}`;
  }

  for (const an of ANALECTS) {
    safe[an.id] = `Analect ${an.numeral}: ${redactSpoilers(an.title, true)}`;
    full[an.id] = `Analect ${an.numeral}: ${an.title}`;
  }

  for (const a of ACHIEVEMENTS) {
    safe[a.id] = `Trophy: ${redactSpoilers(a.name, true)}`;
    full[a.id] = `Trophy: ${a.name}`;
  }

  labelMapSafe = safe;
  labelMapFull = full;
}

export function getProgressItemLabel(key: string, spoilerSafe = true): string {
  ensureLabelMaps();
  const table = spoilerSafe ? labelMapSafe! : labelMapFull!;
  return Object.prototype.hasOwnProperty.call(table, key) ? table[key]! : key;
}
