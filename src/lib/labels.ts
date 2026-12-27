import { ACHIEVEMENTS } from '../data/achievements';
import { CIETH_MISSIONS } from '../data/missions';
import {
  ACCESSORY_CHAINS,
  ALL_TREASURE_IDS,
  BHAKTI_PARTS,
  ULTIMATE_WEAPON_KEYS,
  WEAPON_FAMILIES,
} from '../data/treasureHunter';
import { WALKTHROUGH_CHAPTERS } from '../data/walkthrough';
import { redactSpoilers } from './spoiler';

const LABEL_MAP_SAFE: Record<string, string> = Object.create(null);
const LABEL_MAP_FULL: Record<string, string> = Object.create(null);

for (const ch of WALKTHROUGH_CHAPTERS) {
  for (const cp of ch.checkpoints) {
    LABEL_MAP_SAFE[cp.id] = `Ch.${ch.chapterNumber}: ${redactSpoilers(cp.label, true)}`;
    LABEL_MAP_FULL[cp.id] = `Ch.${ch.chapterNumber} (${ch.realTitle}): ${cp.label}`;
  }
}

for (const w of WEAPON_FAMILIES) {
  LABEL_MAP_SAFE[`wpn-t1-${w.id}`] = `Weapon T1: ${w.tier1Name} (${w.characterName})`;
  LABEL_MAP_FULL[`wpn-t1-${w.id}`] = `Weapon T1: ${w.tier1Name} (${w.characterName})`;
  LABEL_MAP_SAFE[`wpn-t2-${w.id}`] = `Weapon T2: ${w.tier2Name} (${w.characterName})`;
  LABEL_MAP_FULL[`wpn-t2-${w.id}`] = `Weapon T2: ${w.tier2Name} (${w.characterName})`;
}

for (const u of ULTIMATE_WEAPON_KEYS) {
  LABEL_MAP_SAFE[u.id] = `Weapon T3: ${u.name} (${u.characterName})`;
  LABEL_MAP_FULL[u.id] = `Weapon T3: ${u.name} (${u.characterName})`;
}

for (const chain of ACCESSORY_CHAINS) {
  for (const tier of chain.tiers) {
    LABEL_MAP_SAFE[tier.id] = `Accessory: ${tier.name}`;
    LABEL_MAP_FULL[tier.id] = `Accessory: ${tier.name}`;
  }
}

for (const part of BHAKTI_PARTS) {
  LABEL_MAP_SAFE[part.id] = `Robot Repair: ${part.name}`;
  LABEL_MAP_FULL[part.id] = `Bhakti (Oerba): ${part.name}`;
}

for (const m of CIETH_MISSIONS) {
  const safeTitle = redactSpoilers(m.title, true);
  LABEL_MAP_SAFE[m.id] = `Mission ${String(m.number).padStart(2, '0')}: ${safeTitle}`;
  LABEL_MAP_FULL[m.id] = `Mission ${String(m.number).padStart(2, '0')}: ${m.title} (${m.targetName.real})`;
}

for (const a of ACHIEVEMENTS) {
  LABEL_MAP_SAFE[a.id] = `Achievement: ${a.name}`;
  LABEL_MAP_FULL[a.id] = `Achievement: ${a.name}`;
}

export const ALL_WALKTHROUGH_IDS: string[] = WALKTHROUGH_CHAPTERS.flatMap((c) =>
  c.checkpoints.map((cp) => cp.id),
);

export const ALL_MISSABLE_CHECKPOINT_IDS: string[] = WALKTHROUGH_CHAPTERS.flatMap((c) =>
  c.checkpoints.filter((cp) => cp.tags.includes('missable')).map((cp) => cp.id),
);

export const ALL_MISSION_IDS: string[] = CIETH_MISSIONS.map((m) => m.id);
export const ALL_BHAKTI_IDS: string[] = BHAKTI_PARTS.map((b) => b.id);
export const ALL_ACHIEVEMENT_IDS: string[] = ACHIEVEMENTS.map((a) => a.id);

export const ALL_TRACKABLE_IDS: string[] = [
  ...ALL_WALKTHROUGH_IDS,
  ...ALL_TREASURE_IDS,
  ...ALL_BHAKTI_IDS,
  ...ALL_MISSION_IDS,
  ...ALL_ACHIEVEMENT_IDS,
];

export function getProgressItemLabel(key: string, spoilerSafe = true): string {
  const table = spoilerSafe ? LABEL_MAP_SAFE : LABEL_MAP_FULL;
  return Object.prototype.hasOwnProperty.call(table, key) ? table[key]! : key;
}

export interface ProgressSummary {
  overallDone: number;
  overallTotal: number;
  overallPercent: number;
  walkthroughDone: number;
  walkthroughTotal: number;
  treasureDone: number;
  treasureTotal: number;
  missionsDone: number;
  missionsTotal: number;
  achievementsDone: number;
  achievementsTotal: number;
  missablesRemaining: number;
}

function countChecked(ids: string[], checked: Record<string, true>): number {
  let n = 0;
  for (const id of ids) {
    if (Object.prototype.hasOwnProperty.call(checked, id)) n += 1;
  }
  return n;
}

export function getProgressSummary(checked: Record<string, true>): ProgressSummary {
  const walkthroughDone = countChecked(ALL_WALKTHROUGH_IDS, checked);
  const treasureDone = countChecked(ALL_TREASURE_IDS, checked);
  const missionsDone = countChecked(ALL_MISSION_IDS, checked);
  const achievementsDone = countChecked(ALL_ACHIEVEMENT_IDS, checked);
  const overallDone = countChecked(ALL_TRACKABLE_IDS, checked);
  const overallTotal = ALL_TRACKABLE_IDS.length;
  const missablesDone = countChecked(ALL_MISSABLE_CHECKPOINT_IDS, checked);

  return {
    overallDone,
    overallTotal,
    overallPercent: overallTotal > 0 ? (overallDone / overallTotal) * 100 : 0,
    walkthroughDone,
    walkthroughTotal: ALL_WALKTHROUGH_IDS.length,
    treasureDone,
    treasureTotal: ALL_TREASURE_IDS.length,
    missionsDone,
    missionsTotal: ALL_MISSION_IDS.length,
    achievementsDone,
    achievementsTotal: ALL_ACHIEVEMENT_IDS.length,
    missablesRemaining: ALL_MISSABLE_CHECKPOINT_IDS.length - missablesDone,
  };
}
