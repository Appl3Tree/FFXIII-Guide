import type {
  AccessoryChain,
  EnemyIntelEntry,
  WeaponFamily,
} from '../types/guide';
import { MAX_CHECKED_KEYS } from './storage';
import { redactSpoilers } from './spoiler';

export interface AccessoryLookup {
  tier: AccessoryChain['tiers'][number];
  chain: AccessoryChain;
  nextTierName?: string;
}

export interface InlineGearInfo {
  summary: string;
  upgradeLine?: string;
  keepWarning?: string;
}

/**
 * Multi-phase bosses that share one Datalog Enemy Intel row across two consecutive rounds.
 * Storing exact verified Round 1 -> Round 2 HP prevents contradicting the live Round 1 HUD.
 */
const TWO_ROUND_BOSS_HP: Readonly<Record<string, string>> = {
  'intel-069': 'HP 360 → 990 (2 rounds)',
  'intel-072': 'HP 8,000 → 16,200 (2 rounds)',
  'intel-192': 'HP 17,940 → 44,850 (2 rounds)',
  'intel-073': 'HP 108,000 → 122,400 (2 rounds)',
};

export function missionClearKey(missionNumber: number): string {
  return `mission-clear-${String(missionNumber).padStart(2, '0')}`;
}

export function missionFiveStarKey(missionNumber: number): string {
  return `mission-${String(missionNumber).padStart(2, '0')}`;
}

export function isMissionCleared(
  missionNumber: number,
  isChecked: (id: string) => boolean,
): boolean {
  return isChecked(missionFiveStarKey(missionNumber)) || isChecked(missionClearKey(missionNumber));
}

export type MissionResultState = 'none' | 'cleared' | 'five-star';

/**
 * Atomically transitions a mission between Unplayed ('none'), Cleared ('cleared'),
 * and 5-Star ('five-star'), including legacy saves that stored only `mission-XX`.
 */
export function applyMissionResultToChecked(
  prevChecked: Record<string, true>,
  missionNumber: number,
  result: MissionResultState,
): Record<string, true> {
  if (!Number.isInteger(missionNumber) || missionNumber < 1 || missionNumber > 64) {
    return prevChecked;
  }
  const clearKey = missionClearKey(missionNumber);
  const starKey = missionFiveStarKey(missionNumber);
  const hasClear = Object.prototype.hasOwnProperty.call(prevChecked, clearKey);
  const hasStar = Object.prototype.hasOwnProperty.call(prevChecked, starKey);

  if (result === 'none') {
    if (!hasClear && !hasStar) return prevChecked;
    const next = { ...prevChecked };
    delete next[clearKey];
    delete next[starKey];
    return next;
  }

  if (result === 'cleared') {
    if (hasClear && !hasStar) return prevChecked;
    const next = { ...prevChecked };
    delete next[starKey];
    if (!hasClear) {
      if (Object.keys(next).length >= MAX_CHECKED_KEYS) return prevChecked;
      next[clearKey] = true;
    }
    return next;
  }

  // result === 'five-star'
  if (hasClear && hasStar) return prevChecked;
  const next = { ...prevChecked };
  const count = Object.keys(next).length;
  const needed = (hasClear ? 0 : 1) + (hasStar ? 0 : 1);
  if (count + needed > MAX_CHECKED_KEYS) return prevChecked;
  next[clearKey] = true;
  next[starKey] = true;
  return next;
}

/**
 * Summoned-only enemies that never drop battle spoils in combat even when a Datalog table lists items.
 */
const SUMMON_ONLY_INTEL_IDS = new Set([
  'intel-006',
  'intel-007',
  'intel-097',
  'intel-184',
  'intel-186',
  'intel-188',
]);

/**
 * Specific finite/unique non-buyable accessories outside the fatal Elemental Ring / Charm chains.
 * Keeps warnings accurate per item instead of flagging buyable catalog/scarf rows in the same chain.
 */
const FINITE_UNIQUE_ACCESSORY_WARNINGS: Readonly<Record<string, string>> = {
  'acc-doctors-code': 'Keep — only 3 copies exist (not sold in shops).',
  'acc-gold-watch': 'Keep — 1-of-1 unique reward (+10% Target Time). Do not sell or upgrade unless Champion’s Badge was missed in Ch. 12.',
  'acc-hunters-friend': 'Keep — 1-of-1 unique Mission 45 reward (not sold in shops; upgrades with Uraninite → Speed Sash).',
  'acc-growth-egg': 'Keep — 1-of-1 unique Mission 55 reward (2× CP for the whole roster; not sold in shops).',
  'acc-genji-glove': 'Keep — finite (3 max across M51, M62, M63; uncapped damage; not sold in shops).',
};

export function formatEnemyTelemetry(enemy: EnemyIntelEntry): string {
  const parts: string[] = [
    `#${String(enemy.slot).padStart(3, '0')}`,
    TWO_ROUND_BOSS_HP[enemy.id] ?? `HP ${enemy.hp}`,
  ];
  if (enemy.staggerPoint && enemy.staggerPoint !== '—' && enemy.staggerPoint !== 'None') {
    parts.push(`Stagger ${enemy.staggerPoint}`);
  }
  if (!SUMMON_ONLY_INTEL_IDS.has(enemy.id)) {
    const common = enemy.commonDrop && enemy.commonDrop !== 'None' ? enemy.commonDrop : null;
    const rare = enemy.rareDrop && enemy.rareDrop !== 'None' ? enemy.rareDrop : null;
    if (common && rare) {
      parts.push(`Drops: ${common} / Rare: ${rare}`);
    } else if (common) {
      parts.push(`Drop: ${common}`);
    } else if (rare) {
      parts.push(`Rare: ${rare}`);
    }
  }
  return parts.join(' · ');
}

/**
 * Progression-safe availability cue derived from chapters (never leaks "Scan with Libra" in Ch. 1–2 or early Ch. 3).
 */
export function enemyAvailabilityCue(
  enemy: EnemyIntelEntry,
  currentChapterNumber?: number,
): string | undefined {
  if (!enemy.missable || enemy.chapters.length === 0) return undefined;
  const lastChapter = Math.max(...enemy.chapters);
  if (currentChapterNumber === undefined) {
    return `Missable · last chance in Ch. ${lastChapter}`;
  }
  if (currentChapterNumber === lastChapter) {
    return `Last chapter for this entry (Ch. ${lastChapter}) — confirm white Datalog tick before leaving`;
  }
  if (currentChapterNumber > lastChapter) {
    return undefined;
  }
  return `Missable later · returns through Ch. ${lastChapter}`;
}

export function buildAccessoryLookup(
  chains: readonly AccessoryChain[],
): Map<string, AccessoryLookup> {
  const map = new Map<string, AccessoryLookup>();
  for (const chain of chains) {
    chain.tiers.forEach((tier, index) => {
      const nextTierName =
        tier.catalystToNext && !tier.catalystToNext.includes('→')
          ? chain.tiers[index + 1]?.name
          : undefined;
      map.set(tier.id, { tier, chain, nextTierName });
    });
  }
  return map;
}

export function getInlineGearInfo(
  gearId: string | undefined,
  weaponsById: ReadonlyMap<string, WeaponFamily>,
  accessoriesById: ReadonlyMap<string, AccessoryLookup>,
  spoilerSafe: boolean,
): InlineGearInfo | undefined {
  if (!gearId) return undefined;
  const clean = (value: string) => redactSpoilers(value, spoilerSafe);

  const weapon = weaponsById.get(gearId);
  if (weapon) {
    return {
      summary: `${weapon.characterName} weapon · ${clean(weapon.specialProperty)} · Synth: ${weapon.synthesisGroup}`,
      upgradeLine: `Upgrade: ${weapon.tier1Name} → (${weapon.tier1Catalyst}) ${weapon.tier2Name} → (${weapon.tier2Catalyst}) ${weapon.tier3Name}`,
    };
  }

  const acc = accessoriesById.get(gearId);
  if (!acc) return undefined;

  const { tier, chain, nextTierName } = acc;
  const summaryParts: string[] = [chain.category];
  if (tier.buyableShop) {
    summaryParts.push(`Shop: ${tier.buyableShop}`);
  } else if (chain.trapSeverity === 'fatal' || FINITE_UNIQUE_ACCESSORY_WARNINGS[tier.id]) {
    summaryParts.push('Not sold in shops');
  }

  const upgradeLine = tier.catalystToNext
    ? nextTierName
      ? `Upgrade: ${tier.catalystToNext} → ${nextTierName}`
      : `Upgrade: ${tier.catalystToNext}`
    : undefined;

  let keepWarning: string | undefined;
  if (chain.id === 'chain-elemental-rings') {
    keepWarning =
      'Keep — Elemental Rings are not sold in shops. Never sell your last Ring or matching Charm route before registering all 3 tiers.';
  } else if (chain.id === 'chain-elemental-charms' && tier.id !== 'acc-twenty-sided-die') {
    keepWarning =
      'Keep — finite Charm (dismantling ★ recovers its Tier-1 Ring). Do not sell or convert your last backup Charm with Mnar Stone until that element’s Ring line is complete.';
  } else if (FINITE_UNIQUE_ACCESSORY_WARNINGS[tier.id]) {
    keepWarning = FINITE_UNIQUE_ACCESSORY_WARNINGS[tier.id];
  }

  return {
    summary: clean(summaryParts.join(' · ')),
    upgradeLine: upgradeLine ? clean(upgradeLine) : undefined,
    keepWarning: keepWarning ? clean(keepWarning) : undefined,
  };
}
