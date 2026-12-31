import type {
  AccessoryChain,
  BhaktiPartEntry,
  CatalystInfo,
  EnemyIntelEntry,
  RecoveryStatus,
  WeaponFamily,
} from '../types/guide';
import { missionClearKey, missionFiveStarKey } from '../data/progressIds';
import { MAX_CHECKED_KEYS } from './storage';
import { redactSpoilers } from './spoiler';

export interface AccessoryLookup {
  tier: AccessoryChain['tiers'][number];
  chain: AccessoryChain;
  tierIndex: number;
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
  'acc-doctors-code': 'Keep — only 3 in the game and not sold in shops.',
  'acc-gold-watch': 'Keep — only one in the game (+10% Target Time). Hang onto it unless you missed Champion’s Badge in Ch. 12.',
  'acc-hunters-friend': 'Keep — only one in the game (Mission 45 reward). Upgrades into Speed Sash with Uraninite.',
  'acc-growth-egg': 'Keep — only one in the game (Mission 55 reward). Doubles CP for the whole party.',
  'acc-genji-glove': 'Keep — only 3 in the game (Missions 51, 62, and 63). Uncaps your damage past 99,999.',
};

export function isSummonOnlyEnemy(intelId: string): boolean {
  return SUMMON_ONLY_INTEL_IDS.has(intelId);
}

const DISMANTLE_BACKUP_GEAR_IDS: Readonly<Record<string, true>> = {
  'acc-ember-ring': true, 'acc-blaze-ring': true, 'acc-salamandrine-ring': true,
  'acc-frost-ring': true, 'acc-icicle-ring': true, 'acc-boreal-ring': true,
  'acc-spark-ring': true, 'acc-fulmen-ring': true, 'acc-raijin-ring': true,
  'acc-aqua-ring': true, 'acc-riptide-ring': true, 'acc-nereid-ring': true,
  'acc-zephyr-ring': true, 'acc-gale-ring': true, 'acc-sylphid-ring': true,
  'acc-clay-ring': true, 'acc-siltstone-ring': true, 'acc-gaian-ring': true,
  'acc-ribbon': true, 'acc-hermes-sandals': true, 'acc-sprint-shoes': true,
};

export function gearRecoveryStatus(gearId: string | undefined, accessory?: AccessoryLookup): RecoveryStatus | undefined {
  if (!gearId) return undefined;
  if (DISMANTLE_BACKUP_GEAR_IDS[gearId]) return 'dismantle-backup';
  if (FINITE_UNIQUE_ACCESSORY_WARNINGS[gearId] || (accessory?.chain.id === 'chain-elemental-charms' && gearId !== 'acc-twenty-sided-die')) {
    return 'permanent';
  }
  return undefined;
}

export function formatEnemyHp(enemy: EnemyIntelEntry): string | null {
  return TWO_ROUND_BOSS_HP[enemy.id] ?? (enemy.hp === '—' ? null : `HP ${enemy.hp}`);
}

export function formatEnemyTelemetry(enemy: EnemyIntelEntry): string {
  const parts = [`#${String(enemy.slot).padStart(3, '0')}`];
  const hp = formatEnemyHp(enemy);
  if (hp) parts.push(hp);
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
    return `Missable — last chance in Ch. ${lastChapter}.`;
  }
  if (currentChapterNumber === lastChapter) {
    return `Last chance in Ch. ${lastChapter} — finish the entry before leaving.`;
  }
  if (currentChapterNumber > lastChapter) {
    return undefined;
  }
  return `Returns through Ch. ${lastChapter} — missable after that.`;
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
      map.set(tier.id, { tier, chain, tierIndex: index, nextTierName });
    });
  }
  return map;
}

/**
 * Returns the connected upgrade sub-chain for an accessory tier (e.g. Ember → Blaze → Salamandrine),
 * plus Twenty-Sided Die when inspecting an Elemental Charm.
 */
export function getAccessoryUpgradeLine(
  lookup: AccessoryLookup,
): AccessoryChain['tiers'][number][] {
  const { chain, tierIndex } = lookup;
  const tiers = chain.tiers;
  const connectsForward = (idx: number) => {
    const cat = tiers[idx]?.catalystToNext;
    return Boolean(cat && !cat.includes('→') && idx + 1 < tiers.length);
  };
  let start = tierIndex;
  while (start > 0 && connectsForward(start - 1)) {
    start -= 1;
  }
  let end = tierIndex;
  while (connectsForward(end)) {
    end += 1;
  }
  const subChain = tiers.slice(start, end + 1);
  if (chain.id === 'chain-elemental-charms' && lookup.tier.id !== 'acc-twenty-sided-die') {
    const die = tiers.find((t) => t.id === 'acc-twenty-sided-die');
    if (die) subChain.push(die);
  }
  return subChain;
}

export function resolveGearDisplayName(
  gearId: string,
  weaponsById: ReadonlyMap<string, WeaponFamily>,
  accessoriesById: ReadonlyMap<string, AccessoryLookup>,
  bhaktiPartsById: ReadonlyMap<string, BhaktiPartEntry>,
  catalystsById: ReadonlyMap<string, CatalystInfo>,
): string {
  const weapon =
    weaponsById.get(gearId) ??
    weaponsById.get(gearId.replace(/^wpn-t[12]-/, ''));
  if (weapon) {
    return gearId.startsWith('wpn-t2-') ? weapon.tier2Name : weapon.tier1Name;
  }
  const acc = accessoriesById.get(gearId);
  if (acc) return acc.tier.name;
  const part = bhaktiPartsById.get(gearId);
  if (part) return part.name;
  const cat = catalystsById.get(gearId);
  if (cat) return cat.name;
  return gearId.replace(/^(?:acc|cat|wpn-t[123])-/, '').replaceAll('-', ' ');
}

export function getInlineGearInfo(
  gearId: string | undefined,
  weaponsById: ReadonlyMap<string, WeaponFamily>,
  accessoriesById: ReadonlyMap<string, AccessoryLookup>,
  spoilerSafe: boolean,
  canUpgrade = true,
): InlineGearInfo | undefined {
  if (!gearId) return undefined;
  const clean = (value: string) => redactSpoilers(value, spoilerSafe);

  const weapon = weaponsById.get(gearId);
  if (weapon) {
    if (!canUpgrade) return { summary: `Weapon for ${weapon.characterName}` };
    return {
      summary: `${weapon.characterName} weapon · ${clean(weapon.specialProperty)} · ${weapon.synthesisGroup}`,
      upgradeLine: `Upgrade: ${weapon.tier1Name} → (${weapon.tier1Catalyst}) ${weapon.tier2Name} → (${weapon.tier2Catalyst}) ${weapon.tier3Name}`,
    };
  }

  const acc = accessoriesById.get(gearId);
  if (!acc) return undefined;

  const { tier, chain, nextTierName } = acc;
  const summaryParts: string[] = [chain.category];
  if (tier.buyableShop) {
    summaryParts.push(`Sold at ${tier.buyableShop}`);
  } else if (chain.trapSeverity === 'fatal' || FINITE_UNIQUE_ACCESSORY_WARNINGS[tier.id]) {
    summaryParts.push('Not sold in shops');
  }

  const upgradeLine = canUpgrade && tier.catalystToNext
    ? nextTierName
      ? `Upgrade: ${tier.catalystToNext} → ${nextTierName}`
      : `Upgrade: ${tier.catalystToNext}`
    : undefined;

  let keepWarning: string | undefined;
  if (chain.id === 'chain-elemental-rings') {
    keepWarning = canUpgrade
      ? 'Keep — Elemental Rings aren’t sold in shops. Upgrade through all tiers before selling your last copy.'
      : 'Keep this ring. Shops don’t sell Elemental Rings.';
  } else if (chain.id === 'chain-elemental-charms' && tier.id !== 'acc-twenty-sided-die') {
    keepWarning =
      'Keep — finite Charm; save to upgrade or dismantle at ★ to recover a missed Elemental Ring.';
  } else if (FINITE_UNIQUE_ACCESSORY_WARNINGS[tier.id]) {
    keepWarning = FINITE_UNIQUE_ACCESSORY_WARNINGS[tier.id];
  }

  return {
    summary: clean(summaryParts.join(' · ')),
    upgradeLine: upgradeLine ? clean(upgradeLine) : undefined,
    keepWarning: keepWarning ? clean(keepWarning) : undefined,
  };
}
