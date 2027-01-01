import type {
  AccessoryChain,
  AccessoryTierEntry,
  BhaktiPartEntry,
  CatalystInfo,
  CharacterId,
  WeaponFamily,
} from '../types/guide';
import {
  ACCESSORY_PROMOTION_PRECURSORS,
  ACCESSORY_UPGRADE_NUMBERS,
  WEAPON_UPGRADE_NUMBERS,
} from './equipmentUpgradeNumbers';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function normalizeItemName(value: string): string {
  return value.toLowerCase().replace(/[’']/g, "'").trim();
}

/**
 * Verified Rank 1–11 base EXP tables (cross-checked against Gamer Corner ROM extraction,
 * Lost_Nemo10 #80345, PowercalledIam #59466, and StrategyWiki).
 */
export interface ComponentRankExpRow {
  rank: number;
  sturdyBoneExp: number;
  superconductorExp: number;
  particleAcceleratorExp: number;
  ultracompactReactorExp: number;
}

const STURDY_BONE_EXP_BY_RANK = [0, 25, 22, 19, 16, 14, 12, 11, 9, 8, 6, 4] as const;
const SUPERCONDUCTOR_EXP_BY_RANK = [0, 800, 720, 640, 560, 480, 400, 360, 320, 280, 240, 200] as const;
const PARTICLE_ACCELERATOR_EXP_BY_RANK = [
  0, 8800, 8000, 7200, 6400, 5600, 4800, 4000, 3600, 3200, 2800, 2400,
] as const;
const ULTRACOMPACT_REACTOR_EXP_BY_RANK = [
  0, 60000, 56000, 52000, 48000, 44000, 40000, 36000, 32000, 28000, 24000, 20000,
] as const;

export const COMPONENT_RANK_EXP_TABLE: readonly ComponentRankExpRow[] = Array.from(
  { length: 11 },
  (_, idx) => {
    const rank = idx + 1;
    return {
      rank,
      sturdyBoneExp: STURDY_BONE_EXP_BY_RANK[rank]!,
      superconductorExp: SUPERCONDUCTOR_EXP_BY_RANK[rank]!,
      particleAcceleratorExp: PARTICLE_ACCELERATOR_EXP_BY_RANK[rank]!,
      ultracompactReactorExp: ULTRACOMPACT_REACTOR_EXP_BY_RANK[rank]!,
    };
  },
);

export const CATALYST_SHOP_PRICE_GIL: Readonly<Record<string, number>> = {
  Millerite: 3000,
  Rhodochrosite: 8000,
  Cobaltite: 17000,
  Perovskite: 30000,
  Uraninite: 45000,
  'Mnar Stone': 60000,
  Scarletite: 100000,
  Adamantite: 220000,
  'Dark Matter': 840000,
  Trapezohedron: 2000000,
};

// Organic multiplier thresholds (Sturdy Bone / Barbed Tail / Vibrant Ooze = 80 Gil, +14 bonus)
const ORGANIC_TIERS = [
  { threshold: 0, mult: 1.0 },
  { threshold: 51, mult: 1.25 },
  { threshold: 101, mult: 1.5 },
  { threshold: 201, mult: 1.75 },
  { threshold: 251, mult: 2.0 },
  { threshold: 501, mult: 3.0 },
] as const;

function bonesNeededForThreshold(currentBonus: number, threshold: number): number {
  if (currentBonus >= threshold) return 0;
  return Math.ceil((threshold - currentBonus) / 14);
}

function multForBonus(bonus: number): number {
  if (bonus >= 501) return 3.0;
  if (bonus >= 251) return 2.0;
  if (bonus >= 201) return 1.75;
  if (bonus >= 101) return 1.5;
  if (bonus >= 51) return 1.25;
  return 1.0;
}

/**
 * Computes a shop-standardized Sturdy Bone / Superconductor / Ultracompact Reactor upgrade estimate.
 * Enumerates extra bones (0..10, since 11×80 = 880 > 840 Superconductor cost) and prefers safe
 * front-loaded buffer batches (`→` marks separate menu confirmations) so players never fall short
 * on zero-margin multiplier steps.
 */
function computeEstimatedComponentPlan(
  expNeeded: number,
  rank: number,
): { gil: number; recipe: string } {
  if (expNeeded <= 0) {
    return { gil: 0, recipe: 'Already ★ (0 EXP)' };
  }
  const clampedRank = Math.min(11, Math.max(1, rank));
  const sbExp = STURDY_BONE_EXP_BY_RANK[clampedRank]!;
  const scExp = SUPERCONDUCTOR_EXP_BY_RANK[clampedRank]!;
  const urExp = ULTRACOMPACT_REACTOR_EXP_BY_RANK[clampedRank]!;

  let best = { gil: Number.POSITIVE_INFINITY, recipe: '' };
  const consider = (gil: number, parts: string[]) => {
    if (gil < best.gil) {
      best = { gil, recipe: parts.join(' → ') };
    }
  };

  // Option 1: Optional Sturdy Bone batch (minBones..minBones+10) + Superconductor batch
  for (const tier of ORGANIC_TIERS) {
    const baseBones = bonesNeededForThreshold(0, tier.threshold);
    for (let extra = 0; extra <= 10; extra++) {
      const bones = baseBones + extra;
      if (bones > 99) break;
      const mult = multForBonus(Math.min(999, bones * 14));
      const rem = Math.max(0, expNeeded - Math.floor(bones * sbExp));
      const scQty = Math.ceil(rem / (scExp * mult));
      if (scQty > 99) continue;
      const parts: string[] = [];
      if (bones > 0) parts.push(`${bones}× Sturdy Bone`);
      if (scQty > 0) parts.push(`${scQty}× Superconductor`);
      consider(bones * 80 + scQty * 840, parts);
    }
  }

  // Option 2: 36× Sturdy Bone + Ultracompact Reactor(s) + optional Superconductor top-up
  const urBatch3x = urExp * 3;
  const maxUr = Math.min(99, Math.ceil(Math.max(0, expNeeded - 36 * sbExp) / urBatch3x));
  for (let ur = 1; ur <= maxUr; ur++) {
    // 2a: Exact Reactor finish (36..46 opening bones)
    for (let extra = 0; extra <= 10; extra++) {
      const bones1 = 36 + extra;
      const rem = Math.max(0, expNeeded - Math.floor(bones1 * sbExp) - ur * urBatch3x);
      if (rem === 0) {
        consider(bones1 * 80 + ur * 50000, [
          `${bones1}× Sturdy Bone`,
          `${ur}× Ultracompact Reactor`,
        ]);
      }
    }

    // 2b: Front-loaded 3× buffer before Reactors (keeps bonus >= 501 after ur×(-100), adding safety EXP)
    const bufNeeded = Math.ceil(Math.max(0, 501 + ur * 100 - 504) / 14);
    if (bufNeeded > 0 && 504 + bufNeeded * 14 <= 999) {
      for (let extra = 0; extra <= 10; extra++) {
        const buf = bufNeeded + extra;
        if (buf > 99 || 504 + buf * 14 > 999) break;
        const gained = 36 * sbExp + Math.floor(buf * sbExp * 3) + ur * urBatch3x;
        const rem = Math.max(0, expNeeded - gained);
        const scQty = Math.ceil(rem / (scExp * 3));
        if (scQty > 99) continue;
        const parts = ['36× Sturdy Bone', `${buf}× Sturdy Bone`, `${ur}× Ultracompact Reactor`];
        if (scQty > 0) parts.push(`${scQty}× Superconductor`);
        consider((36 + buf) * 80 + ur * 50000 + scQty * 840, parts);
      }
    }

    // 2c: Post-Reactor multiplier rebuild + Superconductors (for large Reactor counts where bonus resets)
    const remAfterUr = Math.max(0, expNeeded - 36 * sbExp - ur * urBatch3x);
    if (remAfterUr > 0) {
      const leftover = Math.max(0, 504 - ur * 100);
      const curMult = multForBonus(leftover);
      for (const tier2 of ORGANIC_TIERS) {
        const baseB2 = bonesNeededForThreshold(leftover, tier2.threshold);
        for (let extra = 0; extra <= 10; extra++) {
          const b2 = baseB2 + extra;
          if (b2 > 99) break;
          const effMult = multForBonus(Math.min(999, leftover + b2 * 14));
          const rem2 = Math.max(0, remAfterUr - Math.floor(b2 * sbExp * curMult));
          const scQty = Math.ceil(rem2 / (scExp * effMult));
          if (scQty > 99) continue;
          const parts = ['36× Sturdy Bone', `${ur}× Ultracompact Reactor`];
          if (b2 > 0) parts.push(`${b2}× Sturdy Bone`);
          if (scQty > 0) parts.push(`${scQty}× Superconductor`);
          consider((36 + b2) * 80 + ur * 50000 + scQty * 840, parts);
        }
      }
    }
  }

  return best;
}

const TWO_TRAP_LOOKUP: Readonly<Record<string, true>> = {
  'Bladed Lance': true,
  Partisan: true,
  'Binding Rod': true,
  'Pearlwing Staff': true,
  'Rod of Thorns': true,
  'Axis Blade': true,
  Lifesaber: true,
  Lionheart: true,
  'Spica Defenders': true,
  'Antares Deluxes': true,
  Procyons: true,
  Paladin: true,
  'Rebel Heart': true,
  Feymark: true,
  Umbra: true,
  Airwing: true,
  Otshirvani: true,
  Vidofnir: true,
  Simurgh: true,
};

type RawWeaponRow = [
  CharacterId,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];

const RAW_WEAPONS: RawWeaponRow[] = [
  // Lightning -> Omega Weapon (8)
  ['lightning', 'Lightning', 'Omega Weapon', 'Blazefire Saber', 'Perovskite', 'Flamberge', 'Starting / Up in Arms', 'Balanced physical & magic growth', 'Balanced'],
  ['lightning', 'Lightning', 'Omega Weapon', 'Axis Blade', 'Adamantite', 'Enkindler', 'Ch. 7 / Plautus’s Workshop', 'Attack: ATB Charge (+ATB synthesis)', 'Boost'],
  ['lightning', 'Lightning', 'Omega Weapon', 'Edged Carbine', 'Perovskite', 'Razor Carbine', 'Ch. 5 Gapra / Up in Arms', 'High Magic Ravager focus', 'Magic'],
  ['lightning', 'Lightning', 'Omega Weapon', 'Lifesaber', 'Scarletite', 'Peacemaker', 'Ch. 9 / Plautus’s Workshop', 'Improved Raise / Medic support', 'Healing'],
  ['lightning', 'Lightning', 'Omega Weapon', 'Gladius', 'Uraninite', 'Helter-Skelter', 'Ch. 2 / Up in Arms', 'High Strength Commando focus', 'Physical'],
  ['lightning', 'Lightning', 'Omega Weapon', 'Organyx', 'Cobaltite', 'Apocalypse', 'Gilgamesh, Inc. (Unlock via M46)', 'High stats; Leadenstrike (-ATB speed)', 'Independent'],
  ['lightning', 'Lightning', 'Omega Weapon', 'Hauteclaire', 'Uraninite', 'Durandal', 'Ch. 11 Mah’habara / Gilgamesh, Inc.', 'High balanced stats; Stagger Lock', 'Independent'],
  ['lightning', 'Lightning', 'Omega Weapon', 'Lionheart', 'Scarletite', 'Ultima Weapon', 'Ch. 12 / Plautus’s Workshop', 'Quick Stagger (+Random: Instant Chain synth)', 'Gestalt'],

  // Sazh -> Total Eclipses (8)
  ['sazh', 'Sazh', 'Total Eclipses', 'Vega 42s', 'Perovskite', 'Altairs', 'Starting / Up in Arms', 'Balanced physical & magic', 'Balanced'],
  ['sazh', 'Sazh', 'Total Eclipses', 'Spica Defenders', 'Scarletite', 'Sirius Sidearms', 'Ch. 8 / Plautus’s Workshop', 'Augment Maintenance extends offensive buffs such as Haste and En-spells', 'Positive'],
  ['sazh', 'Sazh', 'Total Eclipses', 'Deneb Duellers', 'Perovskite', 'Canopus AMPs', 'Ch. 3 Bresha / Up in Arms', 'High Magic output', 'Magic'],
  ['sazh', 'Sazh', 'Total Eclipses', 'Rigels', 'Uraninite', 'Polaris Specials', 'Ch. 10 / Gilgamesh, Inc.', 'High stats; Stagger Lock', 'Independent'],
  ['sazh', 'Sazh', 'Total Eclipses', 'Aldebarans', 'Cobaltite', 'Sadalmeliks', 'Gilgamesh, Inc. (Unlock via M46)', 'High Magic; Leadenstrike (-ATB speed)', 'Independent'],
  ['sazh', 'Sazh', 'Total Eclipses', 'Pleiades Hi-Powers', 'Perovskite', 'Hyades Magnums', 'Ch. 11 Oerba (Schoolhouse Roof) / Gilgamesh, Inc.', 'Very high Strength; Paper Tiger (-HP)', 'Independent'],
  ['sazh', 'Sazh', 'Total Eclipses', 'Antares Deluxes', 'Uraninite', 'Fomalhaut Elites', 'Ch. 12 / Plautus’s Workshop', 'Chain Bonus Boost', 'Boost'],
  ['sazh', 'Sazh', 'Total Eclipses', 'Procyons', 'Dark Matter', 'Betelgeuse Customs', 'Ch. 6 Sunleth / Plautus’s Workshop', 'Stagger Maintenance extends a stagger that Sazh initiates', 'Gestalt'],

  // Snow -> Save the Queen (8)
  ['snow', 'Snow', 'Save the Queen', 'Wild Bear', 'Perovskite', 'Feral Pride', 'Starting / Up in Arms', 'Balanced Strength & Magic', 'Balanced'],
  ['snow', 'Snow', 'Save the Queen', 'Paladin', 'Scarletite', 'Winged Saint', 'Ch. 7 / Plautus’s Workshop', 'Improved Guard (best Sentinel tank)', 'Defense'],
  ['snow', 'Snow', 'Save the Queen', 'Rebel Heart', 'Uraninite', 'Warrior’s Emblem', 'Ch. 12 / Plautus’s Workshop', 'Critical: Power Surge', 'Physical'],
  ['snow', 'Snow', 'Save the Queen', 'Power Circle', 'Scarletite', 'Battle Standard', 'Ch. 1 Hanging Edge / Up in Arms', 'High Strength Commando weapon', 'Physical'],
  ['snow', 'Snow', 'Save the Queen', 'Feymark', 'Uraninite', 'Soul Blazer', 'Ch. 10 / Gilgamesh, Inc.', 'High Magic Ravager focus', 'Magic'],
  ['snow', 'Snow', 'Save the Queen', 'Sacrificial Circle', 'Scarletite', 'Indomitus', 'Gilgamesh, Inc. (Unlock via M46)', 'Very high stats; Paper Tiger (-HP)', 'Independent'],
  ['snow', 'Snow', 'Save the Queen', 'Unsetting Sun', 'Perovskite', 'Midnight Sun', 'Ch. 11 Taejin’s Tower / Gilgamesh, Inc.', 'High stats; Stagger Lock', 'Independent'],
  ['snow', 'Snow', 'Save the Queen', 'Umbra', 'Adamantite', 'Solaris', 'Ch. 9 (Bridge Access) / Plautus’s Workshop', 'Improved Ward (Sentinel protection)', 'Defense'],

  // Hope -> Nue (8)
  ['hope', 'Hope', 'Nue', 'Airwing', 'Uraninite', 'Skycutter', 'Starting / Plautus’s Workshop', 'Critical: Shield', 'Defense'],
  ['hope', 'Hope', 'Nue', 'Hawkeye', 'Perovskite', 'Eagletalon', 'Ch. 5 Gapra / Up in Arms', 'Highest raw Magic (top Hope DPS)', 'Magic'],
  ['hope', 'Hope', 'Nue', 'Otshirvani', 'Scarletite', 'Urubutsin', 'Ch. 12 / Plautus’s Workshop', 'Siphon Boost increases ATB restored by Siphon abilities', 'Boost'],
  ['hope', 'Hope', 'Nue', 'Ninurta', 'Perovskite', 'Jatayu', 'Ch. 4 Vile Peaks / Up in Arms', 'Balanced Strength/Magic', 'Balanced'],
  ['hope', 'Hope', 'Nue', 'Vidofnir', 'Scarletite', 'Hresvelgr', 'Ch. 7 / Plautus’s Workshop', 'Defensive Buff Duration+', 'Defense'],
  ['hope', 'Hope', 'Nue', 'Simurgh', 'Uraninite', 'Tezcatlipoca', 'Ch. 11 Taejin’s Tower / Gilgamesh, Inc.', 'High Strength boomerang', 'Physical'],
  ['hope', 'Hope', 'Nue', 'Malphas', 'Perovskite', 'Naberius', 'Gilgamesh, Inc. (Unlock via M46)', 'High Magic; Paper Tiger (-HP)', 'Independent'],
  ['hope', 'Hope', 'Nue', 'Alicanto', 'Uraninite', 'Caladrius', 'Ch. 10 / Gilgamesh, Inc.', 'High Magic; Stagger Lock', 'Independent'],

  // Vanille -> Nirvana (8)
  ['vanille', 'Vanille', 'Nirvana', 'Binding Rod', 'Perovskite', 'Hunter’s Rod', 'Starting / Up in Arms', 'Balanced growth', 'Balanced'],
  ['vanille', 'Vanille', 'Nirvana', 'Tigerclaw', 'Cobaltite', 'Wyrmfang', 'Gilgamesh, Inc. (Unlock via M46)', 'High stats; Leadenstrike (T3★ Nirvana dismantles → 3× Trapezohedron)', 'Independent'],
  ['vanille', 'Vanille', 'Nirvana', 'Healer’s Staff', 'Adamantite', 'Physician’s Staff', 'Ch. 8 (Clock Tower) / Plautus’s Workshop', 'Improved Cure (T3★ Nirvana dismantles → 3× Trapezohedron)', 'Healing'],
  ['vanille', 'Vanille', 'Nirvana', 'Pearlwing Staff', 'Perovskite', 'Brightwing Staff', 'Ch. 3 Bresha / Up in Arms', 'High Magic Ravager output', 'Magic'],
  ['vanille', 'Vanille', 'Nirvana', 'Rod of Thorns', 'Perovskite', 'Orochi Rod', 'Ch. 11 Archylte Steppe / Up in Arms', 'High Magic; no weapon passive', 'Magic Defense'],
  ['vanille', 'Vanille', 'Nirvana', 'Mistilteinn', 'Scarletite', 'Erinye’s Cane', 'Ch. 12 / Plautus’s Workshop', 'Ally KO: Power Surge (T3★ Nirvana dismantles → 3× Trapezohedron)', 'Gestalt'],
  ['vanille', 'Vanille', 'Nirvana', 'Belladonna Wand', 'Uraninite', 'Malboro Wand', 'Ch. 6 Sunleth / Plautus’s Workshop', 'Improved Debuffing — does not directly boost Death KO (T3★ Nirvana dismantles → 3× Trapezohedron)', 'Negative'],
  ['vanille', 'Vanille', 'Nirvana', 'Heavenly Axis', 'Uraninite', 'Abraxas', 'Ch. 11 Oerba (Village Proper) / Gilgamesh, Inc.', 'High stats; Stagger Lock (T3★ Nirvana dismantles → 0 Trapezohedrons!)', 'Independent'],

  // Fang -> Kain's Lance (8)
  ['fang', 'Fang', 'Kain’s Lance', 'Bladed Lance', 'Perovskite', 'Glaive', 'Starting / Up in Arms', 'Balanced Strength & Magic', 'Balanced'],
  ['fang', 'Fang', 'Kain’s Lance', 'Dragoon Lance', 'Uraninite', 'Dragonhorn', 'Gilgamesh, Inc. (unlock via Mission 46)', 'Highest raw Strength; Stifled Magic reduces magical damage (T3★ Kain’s Lance dismantles → 3× Trapezohedron)', 'Independent'],
  ['fang', 'Fang', 'Kain’s Lance', 'Partisan', 'Perovskite', 'Rhomphaia', 'Ch. 11 Vallis Media / Up in Arms', 'High Magic focus', 'Magic'],
  ['fang', 'Fang', 'Kain’s Lance', 'Shamanic Spear', 'Uraninite', 'Heretic’s Halberd', 'Ch. 13 Tesseracts / Gilgamesh, Inc.', 'High Magic (T3★ Kain’s Lance dismantles → 3× Trapezohedron)', 'Magic'],
  ['fang', 'Fang', 'Kain’s Lance', 'Punisher', 'Scarletite', 'Banescissor Spear', 'Ch. 12 / Plautus’s Workshop', 'Stagger: TP Charge (T3★ Kain’s Lance dismantles → 3× Trapezohedron)', 'Gestalt'],
  ['fang', 'Fang', 'Kain’s Lance', 'Pandoran Spear', 'Scarletite', 'Calamity Spear', 'Ch. 9 / Plautus’s Workshop', 'Improved Debilitation (T3★ Kain’s Lance dismantles → 3× Trapezohedron)', 'Negative'],
  ['fang', 'Fang', 'Kain’s Lance', 'Taming Pole', 'Uraninite', 'Venus Gospel', 'Ch. 11 Oerba / Gilgamesh, Inc.', 'Huge Strength & Magic; Stagger Lock — top endgame spear (T3★ Kain’s Lance dismantles → 0 Trapezohedrons!)', 'Independent'],
  ['fang', 'Fang', 'Kain’s Lance', 'Gae Bolg', 'Scarletite', 'Gungnir', 'Ch. 7 / Plautus’s Workshop', 'Improved Counter (T3★ Kain’s Lance dismantles → 3× Trapezohedron)', 'Defense'],
];

export const TRAPEZOHEDRON_3X_DISMANTLE_LINES = {
  kainsLance: [
    'Dragoon Lance',
    'Gae Bolg',
    'Pandoran Spear',
    'Punisher',
    'Shamanic Spear',
  ],
  nirvana: [
    'Belladonna Wand',
    'Healer’s Staff',
    'Mistilteinn',
    'Tigerclaw',
  ],
  zeroTrapWarnings: [
    'Kain’s Lance (from Taming Pole → Venus Gospel) & Nirvana (from Heavenly Axis → Abraxas) — yield 0 Trapezohedrons (5× Platinum Ingot + organic parts instead)',
    '9 other Tier-3★ lines also yield 0 Trapezohedrons (3× Platinum Ingot + chips/parts instead): Organyx, Hauteclaire, Rigels, Aldebarans, Pleiades Hi-Powers, Sacrificial Circle, Unsetting Sun, Malphas, and Alicanto',
  ],
} as const;

const THREE_TRAP_LOOKUP: Readonly<Record<string, true>> = Object.fromEntries(
  [
    ...TRAPEZOHEDRON_3X_DISMANTLE_LINES.kainsLance,
    ...TRAPEZOHEDRON_3X_DISMANTLE_LINES.nirvana,
  ].map((name) => [name, true as const]),
);
const ZERO_TRAP_5_INGOT_LOOKUP: Readonly<Record<string, true>> = {
  'Taming Pole': true,
  'Heavenly Axis': true,
};
const ZERO_TRAP_LOOKUP: Readonly<Record<string, true>> = {
  'Taming Pole': true,
  'Heavenly Axis': true,
  Organyx: true,
  Hauteclaire: true,
  Rigels: true,
  Aldebarans: true,
  'Pleiades Hi-Powers': true,
  'Sacrificial Circle': true,
  'Unsetting Sun': true,
  Malphas: true,
  Alicanto: true,
};

export const TRAPEZOHEDRON_DISMANTLE_CALLOUT = {
  kind: 'callout' as const,
  tone: 'tactics' as const,
  title: '1 → 3 Trapezohedrons — all 9 Tier-3★ dismantle lines (and 2 zero-return warnings)',
  fold: true,
  body:
    'Nine Tier-3★ (Lv. 100) ultimates dismantle into 3× Trapezohedron (+ 36× Moonblossom Seed worth 216,000 Gil): Kain’s Lance★ built from Dragoon Lance, Gae Bolg, Pandoran Spear, Punisher, or Shamanic Spear; and Nirvana★ built from Belladonna Wand, Healer’s Staff, Mistilteinn, or Tigerclaw.',
  bullets: [
    'WARNING: Kain’s Lance★ built from Taming Pole (Venus Gospel) and Nirvana★ built from Heavenly Axis (Abraxas) give ZERO Trapezohedrons (5× Platinum Ingot instead)!',
    'Other Kain’s Lance / Nirvana lines (Bladed Lance, Partisan, Binding Rod, Pearlwing Staff, Rod of Thorns) give only 2× Trapezohedron, and dismantling any Tier-2 weapon gives 0.',
    'Cheapest picks are Pandoran Spear, Punisher, Gae Bolg, or Mistilteinn (all use farmable Scarletite for Tier 1 → 2; ~1.2M–1.5M net Gil in upgrade materials after selling Moonblossom Seeds, vs. 2,000,000 Gil per Trapezohedron at R&D Depot).',
  ],
};

export interface UpgradeMultiplierStep {
  label: string;
  detail: string;
}

export const UPGRADE_MULTIPLIER_GUIDE: readonly UpgradeMultiplierStep[] = [
  {
    label: 'Step 1 — Build 3× Multiplier (Organic)',
    detail:
      'Apply 36× Sturdy Bone, Barbed Tail, or Vibrant Ooze (80 Gil each at Creature Comforts = 2,880 Gil; +14 pts × 36 = 504 ≥ 501 threshold) in one batch to hit 3× EXP.',
  },
  {
    label: 'Step 2 — Dump Mechanical EXP in One Batch',
    detail:
      'Multiplier stays 3× for the whole batch and only drops afterward. Use Superconductor (840 Gil at Lenora’s Garage after The Earthworks; 200–800 base EXP by item rank, 400 at Rank 6) for accessories & Tier-1 weapons, Particle Accelerator (10,000 Gil at R&D Depot; 2,400–8,800 base EXP, 4,800 at Rank 6) for mid-size gaps, and Ultracompact Reactor (50,000 Gil at R&D Depot; 20,000–60,000 base EXP, 40,000 at Rank 6) for Tier-2/3 weapons.',
  },
  {
    label: 'Step 3 — Transform at ★ with a Catalyst',
    detail:
      'Catalysts grant 0 EXP and ignore multiplier — apply them directly once the item hits ★.',
  },
];

export interface CatalystBudgetRow {
  catalyst: string;
  unitPriceGil: number;
  weapons: number;
  accessories: number;
  minimumTotal: string;
  freePickups: string;
  minToBuy: string;
  minShopGil: number;
  notes: string;
}

export const TREASURE_HUNTER_CATALYST_BUDGET: readonly CatalystBudgetRow[] = [
  {
    catalyst: 'Millerite',
    unitPriceGil: 3000,
    weapons: 0,
    accessories: 0,
    minimumTotal: '0',
    freePickups: '6 spheres (7 total) + Chocobo digs',
    minToBuy: '0',
    minShopGil: 0,
    notes: 'Buy Silver Bangle (800 Gil) instead of spending a 3,000-Gil Millerite on Iron Bangle.',
  },
  {
    catalyst: 'Rhodochrosite',
    unitPriceGil: 8000,
    weapons: 0,
    accessories: 1,
    minimumTotal: '1',
    freePickups: '3 spheres + M09/16/20/56',
    minToBuy: '0',
    minShopGil: 0,
    notes: 'Whistlewind Scarf → Aurora Scarf (buy Nimbletoe Boots at Moogleworks for 6,000 Gil).',
  },
  {
    catalyst: 'Cobaltite',
    unitPriceGil: 17000,
    weapons: 3,
    accessories: 1,
    minimumTotal: '4',
    freePickups: '4 missions (M02/13/19/25)',
    minToBuy: '0',
    minShopGil: 0,
    notes: '3 weapons + Frost Ring → Icicle Ring (keep Ch. 12 Champion’s Badge instead of transforming Gold Watch).',
  },
  {
    catalyst: 'Perovskite',
    unitPriceGil: 30000,
    weapons: 15,
    accessories: 20,
    minimumTotal: '35 (or 33)',
    freePickups: '2 Ch. 11 spheres (+ Ch. 13 Templar drops)',
    minToBuy: '33 (or 31)',
    minShopGil: 990000,
    notes: '15 weapons + 12 status pairs + 8 auto-buff/earring/Sprint Shoes upgrades (Ch. 7 Ushumgal Subjugator #2 drops Shield Talisman and Ch. 9 Kalavinka Striker #1 & #2 drop Soulfont & Blessed Talismans free). Drops to 33 total / 31 to buy (930,000 Gil) if dismantling one of your 2 free Tetradic Tiara★ copies (Ch. 11 Dahaka + 10th Chocobo Dig) for Shrouding Talisman & Sprint Shoes.',
  },
  {
    catalyst: 'Uraninite',
    unitPriceGil: 45000,
    weapons: 14,
    accessories: 6,
    minimumTotal: '20',
    freePickups: 'Ch. 7 Havoc Skytank + 2 spheres + M29/30/36/57',
    minToBuy: '13',
    minShopGil: 585000,
    notes: '14 weapons + all 6 Elemental Rings Tier 2 → Tier 3 (Ch. 11 Oerba boss drops Goddess’s Favor free).',
  },
  {
    catalyst: 'Mnar Stone',
    unitPriceGil: 60000,
    weapons: 0,
    accessories: 1,
    minimumTotal: '1',
    freePickups: '2 Ch. 11 spheres (3 total) + M47/60',
    minToBuy: '0',
    minShopGil: 0,
    notes: 'Collector Catalog → Connoisseur Catalog (get Twenty-Sided Die free from Mission 48; Energy Sash from M01/M59).',
  },
  {
    catalyst: 'Scarletite',
    unitPriceGil: 100000,
    weapons: 12,
    accessories: 0,
    minimumTotal: '12',
    freePickups: '2 spheres + M50 (+ Sacrifice 25% rare drop)',
    minToBuy: '0 if farmed (800–900k max)',
    minShopGil: 0,
    notes: '12 weapons (dismantling Goddess’s Favor★ also yields 1 Scarletite + Perfume + Ribbon). Farm Sacrifice packs on Normal Mode instead of paying 100,000 Gil each.',
  },
  {
    catalyst: 'Adamantite',
    unitPriceGil: 220000,
    weapons: 3,
    accessories: 2,
    minimumTotal: '5',
    freePickups: 'None (shop only)',
    minToBuy: '5',
    minShopGil: 1100000,
    notes: '3 weapons + Champion’s Belt + Magus’s Bracelet (grab free Ch. 13 Adamant Bangle; 5 × 220,000 = 1,100,000 Gil at R&D Depot).',
  },
  {
    catalyst: 'Dark Matter',
    unitPriceGil: 840000,
    weapons: 1,
    accessories: 4,
    minimumTotal: '5',
    freePickups: 'Farm Shaolong Gui (5% base → 25% at 5★ Normal)',
    minToBuy: '0 if farmed (4.2M shop)',
    minShopGil: 0,
    notes: 'Procyons → Betelgeuse Customs + Wurtzite Bangle, Kaiser Knuckles, Magistral Crest & Super Ribbon (Ch. 13 Tiamat Eliminator drops Imperial Armlet free!).',
  },
  {
    catalyst: 'Trapezohedron',
    unitPriceGil: 2000000,
    weapons: 6,
    accessories: 0,
    minimumTotal: '6',
    freePickups: 'Farm Oretoise/Long Gui (1%/5% base) or 1→3 dismantle',
    minToBuy: '0 if farmed (12M shop)',
    minShopGil: 0,
    notes: '1 shared Tier-3 ultimate per character (farm Adamantoise/Long Gui on Normal Mode, or multiply 1 → 3 using any of the 9 Kain’s Lance★ or Nirvana★ dismantle lines).',
  },
];

export const WEAPON_FAMILIES: WeaponFamily[] = RAW_WEAPONS.map((r) => {
  const [
    character,
    characterName,
    tier3Name,
    tier1Name,
    tier1Catalyst,
    tier2Name,
    sourceAndShop,
    specialProperty,
    synthesisGroup,
  ] = r;
  const shopName = sourceAndShop.includes('Gilgamesh')
    ? 'Gilgamesh, Inc.'
    : sourceAndShop.includes('Plautus')
      ? 'Plautus’s Workshop'
      : 'Up in Arms';

  const baseNote =
    shopName === 'Gilgamesh, Inc.' && !sourceAndShop.includes('Ch.')
      ? 'Purchasable at Gilgamesh, Inc. (unlocked via Mission 46); also an optional Faultwarrens battle spoil drop (M45 Tigerclaw, M46 Dragoon Lance, M47 Malphas, M48 Aldebarans, M49 Organyx, M50 Sacrificial Circle).'
      : 'All 48 Tier-1 weapons are purchasable via Retail Network once shops unlock.';

  const dismantleSuffix = THREE_TRAP_LOOKUP[tier1Name]
    ? ` 3× Trapezohedron dismantle line: max its Tier-3 ${tier3Name} to Lv. 99 → ★ and dismantle for 3× Trapezohedron + 36× Moonblossom Seed.`
    : ZERO_TRAP_LOOKUP[tier1Name]
      ? ` WARNING: Maxing this line to Tier-3 ${tier3Name}★ and dismantling gives 0 Trapezohedrons (${ZERO_TRAP_5_INGOT_LOOKUP[tier1Name] ? '5× Platinum Ingot + organic parts' : '3× Platinum Ingot + chips/parts'} instead) — never dismantle ${tier1Name}’s ultimate for Trapezohedrons.`
      : '';

  const tuple = WEAPON_UPGRADE_NUMBERS[`${character}|${normalizeItemName(tier1Name)}`];
  const [
    tier1Rank,
    tier1PreStarLevel,
    tier1ExpToStar,
    tier2Rank,
    tier2PreStarLevel,
    tier2CumExp,
    tier2StartLevel,
    tier3CumExp,
  ] = tuple ?? [3, 25, 0, 6, 60, 0, 'Lv. 10', 0];

  const tier1MaxLevel = tier1PreStarLevel + 1;
  const t1Plan = computeEstimatedComponentPlan(tier1ExpToStar, tier1Rank);

  const tier2MaxLevel = tier2PreStarLevel + 1;
  const tier2ExpFromPromote = Math.max(0, tier2CumExp - tier1ExpToStar);
  const t2Plan = computeEstimatedComponentPlan(tier2ExpFromPromote, tier2Rank);

  const tier3PreStarLevel = 99;
  const tier3MaxLevel = 100;
  const tier3ExpFromPromote = Math.max(0, tier3CumExp - tier2CumExp);
  const t3Plan = computeEstimatedComponentPlan(tier3ExpFromPromote, 11);

  const dismantleTrapYield: 0 | 1 | 2 | 3 = THREE_TRAP_LOOKUP[tier1Name]
    ? 3
    : ZERO_TRAP_LOOKUP[tier1Name]
      ? 0
      : TWO_TRAP_LOOKUP[tier1Name]
        ? 2
        : 1;

  return {
    id: `${character}-${slugify(tier1Name)}`,
    character,
    characterName,
    tier1Name,
    tier1Source: sourceAndShop,
    shopName,
    tier1Catalyst,
    tier1CatalystGil: CATALYST_SHOP_PRICE_GIL[tier1Catalyst] ?? 0,
    tier1Rank,
    tier1PreStarLevel,
    tier1MaxLevel,
    tier1ExpToStar,
    tier1ComponentGil: t1Plan.gil,
    tier1Recipe: t1Plan.recipe,
    tier2Name,
    tier2Catalyst: 'Trapezohedron',
    tier2Rank,
    tier2StartLevel,
    tier2PreStarLevel,
    tier2MaxLevel,
    tier2ExpFromPromote,
    tier2ComponentGil: t2Plan.gil,
    tier2Recipe: t2Plan.recipe,
    tier3Name,
    tier3PreStarLevel,
    tier3MaxLevel,
    tier3ExpFromPromote,
    tier3ComponentGil: t3Plan.gil,
    dismantleTrapYield,
    specialProperty,
    synthesisGroup,
    trapSeverity: 'buyable',
    notes: `${baseNote}${dismantleSuffix}`,
  };
});

export const ULTIMATE_WEAPON_KEYS: {
  id: string;
  character: CharacterId;
  characterName: string;
  name: string;
  catalyst: string;
}[] = [
  { id: 'wpn-t3-lightning', character: 'lightning', characterName: 'Lightning', name: 'Omega Weapon', catalyst: 'Trapezohedron' },
  { id: 'wpn-t3-sazh', character: 'sazh', characterName: 'Sazh', name: 'Total Eclipses', catalyst: 'Trapezohedron' },
  { id: 'wpn-t3-snow', character: 'snow', characterName: 'Snow', name: 'Save the Queen', catalyst: 'Trapezohedron' },
  { id: 'wpn-t3-hope', character: 'hope', characterName: 'Hope', name: 'Nue', catalyst: 'Trapezohedron' },
  { id: 'wpn-t3-vanille', character: 'vanille', characterName: 'Vanille', name: 'Nirvana', catalyst: 'Trapezohedron' },
  { id: 'wpn-t3-fang', character: 'fang', characterName: 'Fang', name: 'Kain’s Lance', catalyst: 'Trapezohedron' },
];

/** 32 accessories that can ONLY be created via Catalyst promotion (never dropped, found, bought, or dismantled at Lv. 1). */
const UPGRADE_ONLY_ACCESSORIES = new Set([
  'salamandrine ring',
  'icicle ring',
  'boreal ring',
  'raijin ring',
  'nereid ring',
  'sylphid ring',
  'gaian ring',
  'wurtzite bangle',
  'kaiser knuckles',
  'magistral crest',
  "champion's belt",
  "magus's bracelet",
  'super ribbon',
  "warlord's glove",
  'tektite buckle',
  'ceramic armband',
  'safeguard sachet',
  'dragonfly orb',
  'starfall pendant',
  'gemstone necklace',
  'hexbane talisman',
  'pain deflector',
  'effulgent cape',
  'moonbow anklet',
  "seraph's crown",
  'aurora scarf',
  'connoisseur catalog',
  'morale talisman',
  'flameshield earring',
  'frostshield earring',
  'sparkshield earring',
  'aquashield earring',
]);

/** Terminal accessories that still have a notable ★ dismantle recovery/shortcut use. */
const DISMANTLE_USEFUL_ACCESSORIES = new Set([
  'salamandrine ring',
  'boreal ring',
  'raijin ring',
  'nereid ring',
  'sylphid ring',
  'gaian ring',
  "goddess's favor",
  'tetradic tiara',
  'genji glove',
  "doctor's code",
]);

function resolveCatalystName(catalystToNext?: string): string | undefined {
  if (!catalystToNext) return undefined;
  return Object.keys(CATALYST_SHOP_PRICE_GIL).find((key) => catalystToNext.startsWith(key));
}

function mkTier(name: string, source: string, catalystToNext?: string): AccessoryTierEntry {
  const normName = normalizeItemName(name);
  const tuple = ACCESSORY_UPGRADE_NUMBERS[normName];
  const [rank, preStarLevel, expFromLv1] = tuple ?? [1, 1, 0];
  const maxLevel = preStarLevel + 1;
  const lv1Plan = computeEstimatedComponentPlan(expFromLv1, rank);

  const precursorName = ACCESSORY_PROMOTION_PRECURSORS[normName];
  const precursorTuple =
    precursorName === 'Elemental Charm'
      ? ACCESSORY_UPGRADE_NUMBERS['fire charm']
      : precursorName
        ? ACCESSORY_UPGRADE_NUMBERS[normalizeItemName(precursorName)]
        : undefined;
  const precursorExp = precursorTuple ? precursorTuple[2] : 0;

  let promotesToStar = false;
  let expFromPromote: number | undefined;
  let componentGilFromPromote: number | undefined;
  let recipeFromPromote: string | undefined;
  if (precursorName && precursorExp > 0) {
    if (expFromLv1 <= precursorExp) {
      promotesToStar = true;
      expFromPromote = 0;
      componentGilFromPromote = 0;
      recipeFromPromote = 'Already ★ on promotion (0 EXP)';
    } else {
      expFromPromote = expFromLv1 - precursorExp;
      const promPlan = computeEstimatedComponentPlan(expFromPromote, rank);
      componentGilFromPromote = promPlan.gil;
      recipeFromPromote = promPlan.recipe;
    }
  }

  const catName = resolveCatalystName(catalystToNext);

  return {
    id: `acc-${slugify(name)}`,
    name,
    source,
    catalystToNext,
    catalystGil: catName ? CATALYST_SHOP_PRICE_GIL[catName] : undefined,
    rank,
    preStarLevel,
    maxLevel,
    canAcquireAtLv1: !UPGRADE_ONLY_ACCESSORIES.has(normName),
    hasDismantleUse: DISMANTLE_USEFUL_ACCESSORIES.has(normName),
    promotesToStar,
    expFromLv1,
    componentGilFromLv1: lv1Plan.gil,
    recipeFromLv1: lv1Plan.recipe,
    promotedFromName: precursorName,
    expFromPromote,
    componentGilFromPromote,
    recipeFromPromote,
  };
}

// Exact 119 verified accessories: 10 + 10 + 8 + 18 + 24 + 24 + 25 = 119
export const ACCESSORY_CHAINS: AccessoryChain[] = [
  // 1. Elemental Rings (18) — FATAL TRAP
  {
    id: 'chain-elemental-rings',
    category: 'Elemental Rings',
    trapSeverity: 'fatal',
    trapWarning:
      'No Elemental Rings are sold in shops. Never sell your last Ring or Charm for an unfinished element — Tier-1 Rings can be recovered by dismantling either the matching Elemental Charm★ or the matching Tier-3 Ring★ (so a surviving Tier-2 Ring can still upgrade to Tier-3★ and dismantle back to Tier-1).',
    dismantleNote:
      'Dual backup recovery: Dismantle matching Elemental Charm★ OR Tier-3 Ring★ → Tier-1 Ring (then Cobaltite → Tier 2, Uraninite → Tier 3).',
    tags: ['base', 'missable'],
    tiers: [
      mkTier('Ember Ring', 'Ch. 4 Vile Peaks (×2) / Ch. 9 Palamecia / Dismantle Fire Charm★ or Salamandrine Ring★', 'Cobaltite'),
      mkTier('Blaze Ring', 'Upgrade Ember Ring / Ch. 12 Siren Park (1 sphere of ×2) / M27 / M53', 'Uraninite'),
      mkTier('Salamandrine Ring', 'Upgrade Blaze Ring★ with Uraninite (★ dismantles → Ember Ring)'),

      mkTier('Frost Ring', 'Mission 11 (×2) / Dismantle Ice Charm★ or Boreal Ring★', 'Cobaltite'),
      mkTier('Icicle Ring', 'Upgrade Frost Ring★ with Cobaltite', 'Uraninite'),
      mkTier('Boreal Ring', 'Upgrade Icicle Ring★ with Uraninite (★ dismantles → Frost Ring)'),

      mkTier('Spark Ring', 'Ch. 3 Bresha / Ch. 4 Vile Peaks / Ch. 9 Palamecia / Dismantle Lightning Charm★ or Raijin Ring★', 'Cobaltite'),
      mkTier('Fulmen Ring', 'Ch. 6 Enlil 100% boss drop / Mission 06 / Upgrade Spark Ring★', 'Uraninite'),
      mkTier('Raijin Ring', 'Upgrade Fulmen Ring★ with Uraninite (★ dismantles → Spark Ring)'),

      mkTier('Aqua Ring', 'Ch. 6 Sunleth / Ch. 7 / Dismantle Water Charm★ or Nereid Ring★', 'Cobaltite'),
      mkTier('Riptide Ring', 'Ch. 6 Enki 100% boss drop / Ch. 11 Sulyya Springs / Upgrade Aqua Ring★', 'Uraninite'),
      mkTier('Nereid Ring', 'Upgrade Riptide Ring★ with Uraninite (★ dismantles → Aqua Ring)'),

      mkTier('Zephyr Ring', 'Ch. 11 Archylte Steppe / Dismantle Wind Charm★ or Sylphid Ring★', 'Cobaltite'),
      mkTier('Gale Ring', 'Ch. 11 Taejin’s Tower 4th Tier / Mission 52 / Ch. 13 Tesseracts / Upgrade Zephyr Ring★', 'Uraninite'),
      mkTier('Sylphid Ring', 'Upgrade Gale Ring★ with Uraninite (★ dismantles → Zephyr Ring)'),

      mkTier('Clay Ring', 'Ch. 11 Archylte Steppe & Taejin’s Tower 6F / Dismantle Earth Charm★ or Gaian Ring★', 'Cobaltite'),
      mkTier('Siltstone Ring', 'Upgrade Clay Ring / Mission 39', 'Uraninite'),
      mkTier('Gaian Ring', 'Upgrade Siltstone Ring★ with Uraninite (★ dismantles → Clay Ring)'),
    ],
  },

  // 2. Elemental Charms + Twenty-Sided Die (7 of Misc 25) — FATAL TRAP
  {
    id: 'chain-elemental-charms',
    category: 'Elemental Charms',
    trapSeverity: 'fatal',
    trapWarning:
      'Only 1–2 copies of each Elemental Charm exist in the game. Never sell them, and wait to turn your last backup Charm into a Twenty-Sided Die until its matching Elemental Ring family is finished.',
    dismantleNote:
      'Dismantling a ★ Charm yields its matching Tier-1 Ring. Only ONE Charm (or Mission 48 reward) is needed for Twenty-Sided Die.',
    tags: ['base', 'missable', 'postgame'],
    tiers: [
      mkTier('Fire Charm', 'Ch. 11 Archylte Steppe – Western Benchland', 'Mnar Stone → 20-Sided Die (or ★ Dismantle → Ember Ring)'),
      mkTier('Ice Charm', 'Ch. 11 Western Benchland & Mah’habara', 'Mnar Stone → 20-Sided Die (or ★ Dismantle → Frost Ring)'),
      mkTier('Lightning Charm', 'Ch. 11 Archylte Steppe – Central Expanse', 'Mnar Stone → 20-Sided Die (or ★ Dismantle → Spark Ring)'),
      mkTier('Water Charm', 'Ch. 11 Font of Namva & Sulyya Springs', 'Mnar Stone → 20-Sided Die (or ★ Dismantle → Aqua Ring)'),
      mkTier('Wind Charm', 'Ch. 11 Archylte Steppe – Central Expanse', 'Mnar Stone → 20-Sided Die (or ★ Dismantle → Zephyr Ring)'),
      mkTier('Earth Charm', 'Ch. 11 Archylte Steppe – Eastern Tors', 'Mnar Stone → 20-Sided Die (or ★ Dismantle → Clay Ring)'),
      mkTier('Twenty-Sided Die', 'Mission 48 first clear (guaranteed) / Mission 64 common drop / Any Charm★ + Mnar Stone'),
    ],
  },

  // 3. Unique & Catalog / Growth Chains (18 remaining of Misc 25 => 7 + 18 = 25)
  {
    id: 'chain-catalogs-unique',
    category: 'Catalogs & Growth',
    trapSeverity: 'high-risk',
    trapWarning:
      'CONTAINS 1-OF-1 UNIQUE MISSION REWARDS (Gold Watch, Growth Egg, Hunter’s Friend) & 3-MAX Genji Gloves! Do not sell or dismantle until every downstream item in the chain is registered.',
    tags: ['base', 'missable', 'postgame'],
    tiers: [
      mkTier('Gold Watch', 'UNIQUE (1 only) — Mission 64 first clear (+10% Target Time)', 'Cobaltite'),
      mkTier('Champion’s Badge', 'Ch. 12 Eden sphere / Upgrade Gold Watch★', 'Perovskite'),
      mkTier('Survivalist Catalog', 'Mission 15 reward / Upgrade Champion’s Badge★', 'Uraninite'),
      mkTier('Collector Catalog', 'Mission 08 / Chests / Moogleworks / Upgrade Survivalist★', 'Mnar Stone'),
      mkTier('Connoisseur Catalog', 'Upgrade Collector Catalog★ with Mnar Stone'),

      mkTier('Hunter’s Friend', 'UNIQUE (1 only) — Mission 45 first clear', 'Uraninite'),
      mkTier('Speed Sash', 'Mission 21/43/58 / Shop / Upgrade Hunter’s Friend★', 'Mnar Stone'),
      mkTier('Energy Sash', 'Mission 01 / Mission 59 / Upgrade Speed Sash★'),

      mkTier('Whistlewind Scarf', 'Ch. 9 & Ch. 11 Yaschas Massif / Moogleworks', 'Rhodochrosite'),
      mkTier('Aurora Scarf', 'Upgrade Whistlewind Scarf★ with Rhodochrosite', 'Cobaltite'),
      mkTier('Nimbletoe Boots', 'Moogleworks (6,000 gil) / Upgrade Aurora Scarf★ with Cobaltite'),

      mkTier('Doctor’s Code', 'FINITE (3 total): Ch. 2 Boss drop, Ch. 6 Sunleth sphere, Mission 41'),
      mkTier('Growth Egg', 'UNIQUE (1 only) — Mission 55 first clear (2× CP!)'),
      mkTier('Genji Glove', 'FINITE (3 max): Missions 51, 62, 63 (breaks 99,999 damage cap)'),

      mkTier('Entite Ring', 'Guaranteed drop from the Chapter 9 Bridge boss / 15th Chocobo Dig / Sanctum Labs (120,000 gil)', 'Uraninite'),
      mkTier('Goddess’s Favor', 'Guaranteed drop from Ch. 11 Oerba Finale Boss (saves Uraninite!) / Upgrade Entite Ring★ (★ dismantles → Ribbon)'),
      mkTier('Ribbon', '20th Chocobo Dig (guaranteed) / Mission 64 rare drop / Dismantle Goddess’s Favor★', 'Dark Matter'),
      mkTier('Super Ribbon', 'Upgrade Ribbon★ with Dark Matter'),
    ],
  },

  // 4. HP Family (10)
  {
    id: 'chain-hp-bangles',
    category: 'Stat Boosters',
    trapSeverity: 'buyable',
    tags: ['base', 'postgame'],
    tiers: [
      mkTier('Iron Bangle', 'Ch. 1 / B&W Outfitters', 'Millerite'),
      mkTier('Silver Bangle', 'B&W Outfitters / Upgrade Iron★', 'Rhodochrosite'),
      mkTier('Tungsten Bangle', 'B&W Outfitters / Upgrade Silver★', 'Cobaltite'),
      mkTier('Titanium Bangle', 'B&W Outfitters / Upgrade Tungsten★', 'Perovskite'),
      mkTier('Gold Bangle', 'B&W Outfitters / Upgrade Titanium★', 'Uraninite'),
      mkTier('Mythril Bangle', 'B&W Outfitters / Upgrade Gold★', 'Mnar Stone'),
      mkTier('Platinum Bangle', 'Mission 03 / Sanctum Labs (48,000 gil) / Upgrade Mythril★', 'Scarletite'),
      mkTier('Diamond Bangle', 'M26 / M38 / Upgrade Platinum★ (NOT sold in shops!)', 'Adamantite'),
      mkTier('Adamant Bangle', 'Ch. 13 Tesseracts (Section 5) / Upgrade Diamond★ (NOT sold in shops!)', 'Dark Matter'),
      mkTier('Wurtzite Bangle', 'Upgrade Adamant Bangle★ with Dark Matter'),
    ],
  },

  // 5. Strength & Magic Boosters (10)
  {
    id: 'chain-str-mag',
    category: 'Stat Boosters',
    trapSeverity: 'buyable',
    tags: ['base', 'postgame'],
    tiers: [
      mkTier('Power Wristband', 'Ch. 2 / B&W Outfitters', 'Cobaltite'),
      mkTier('Brawler’s Wristband', 'B&W Outfitters / Upgrade Power★', 'Uraninite'),
      mkTier('Warrior’s Wristband', 'Mission 23 / B&W Outfitters / Upgrade Brawler’s★', 'Scarletite'),
      mkTier('Power Glove', 'Ch. 12 / Upgrade Warrior’s★', 'Dark Matter'),
      mkTier('Kaiser Knuckles', 'Upgrade Power Glove★ with Dark Matter'),

      mkTier('Magician’s Mark', 'Ch. 3 / B&W Outfitters', 'Cobaltite'),
      mkTier('Shaman’s Mark', 'B&W Outfitters / Upgrade Magician’s★', 'Uraninite'),
      mkTier('Sorcerer’s Mark', 'M05 / M18 / B&W Outfitters / Upgrade Shaman’s★', 'Scarletite'),
      mkTier('Weirding Glyph', 'Ch. 13 Tesseracts (Section 5) / Upgrade Sorcerer’s★', 'Dark Matter'),
      mkTier('Magistral Crest', 'Upgrade Weirding Glyph★ with Dark Matter'),
    ],
  },

  // 6. Physical / Magic / General Resistance (8)
  {
    id: 'chain-phys-mag-def',
    category: 'Physical & Magic Defense',
    trapSeverity: 'buyable',
    tags: ['base', 'postgame'],
    tiers: [
      mkTier('Black Belt', 'B&W Outfitters', 'Uraninite'),
      mkTier('General’s Belt', 'Mission 44 / B&W Outfitters / Upgrade Black Belt★', 'Adamantite'),
      mkTier('Champion’s Belt', 'Upgrade General’s Belt★ with Adamantite'),

      mkTier('Rune Bracelet', 'B&W Outfitters', 'Uraninite'),
      mkTier('Witch’s Bracelet', 'M35 / M42 / B&W Outfitters / Upgrade Rune★', 'Adamantite'),
      mkTier('Magus’s Bracelet', 'Upgrade Witch’s Bracelet★ with Adamantite'),

      mkTier('Royal Armlet', 'M12 / M61 / Sanctum Labs (200,000 gil)', 'Dark Matter'),
      mkTier('Imperial Armlet', 'Guaranteed drop from Ch. 13 Tiamat Eliminator (saves 840,000 gil Dark Matter!) / Optional: Royal Armlet★ + Dark Matter'),
    ],
  },

  // 7. Status Resistance Pairs (24)
  {
    id: 'chain-status-resistance',
    category: 'Status Resistance',
    trapSeverity: 'buyable',
    tags: ['base', 'postgame'],
    tiers: [
      mkTier('Giant’s Glove', 'Mission 28 / B&W Outfitters', 'Perovskite'),
      mkTier('Warlord’s Glove', 'Upgrade Giant’s Glove★ with Perovskite'),
      mkTier('Glass Buckle', 'Mission 32 / B&W Outfitters', 'Perovskite'),
      mkTier('Tektite Buckle', 'Upgrade Glass Buckle★ with Perovskite'),
      mkTier('Metal Armband', 'B&W Outfitters', 'Perovskite'),
      mkTier('Ceramic Armband', 'Upgrade Metal Armband★ with Perovskite'),
      mkTier('Serenity Sachet', 'B&W Outfitters', 'Perovskite'),
      mkTier('Safeguard Sachet', 'Upgrade Serenity Sachet★ with Perovskite'),
      mkTier('Glass Orb', 'B&W Outfitters', 'Perovskite'),
      mkTier('Dragonfly Orb', 'Upgrade Glass Orb★ with Perovskite'),
      mkTier('Star Pendant', 'Mission 37 / B&W Outfitters', 'Perovskite'),
      mkTier('Starfall Pendant', 'Upgrade Star Pendant★ with Perovskite'),
      mkTier('Pearl Necklace', 'Mission 04 / B&W Outfitters', 'Perovskite'),
      mkTier('Gemstone Necklace', 'Upgrade Pearl Necklace★ with Perovskite'),
      mkTier('Warding Talisman', 'B&W Outfitters / Faultwarrens D1', 'Perovskite'),
      mkTier('Hexbane Talisman', 'Upgrade Warding Talisman★ with Perovskite'),
      mkTier('Pain Dampener', 'B&W Outfitters', 'Perovskite'),
      mkTier('Pain Deflector', 'Upgrade Pain Dampener★ with Perovskite'),
      mkTier('White Cape', 'Mission 33 / B&W Outfitters', 'Perovskite'),
      mkTier('Effulgent Cape', 'Upgrade White Cape★ with Perovskite'),
      mkTier('Rainbow Anklet', 'B&W Outfitters', 'Perovskite'),
      mkTier('Moonbow Anklet', 'Upgrade Rainbow Anklet★ with Perovskite'),
      mkTier('Cherub’s Crown', 'B&W Outfitters', 'Perovskite'),
      mkTier('Seraph’s Crown', 'Upgrade Cherub’s Crown★ with Perovskite'),
    ],
  },

  // 8. Critical / Auto-Buff & Haste Pairs (24)
  {
    id: 'chain-auto-buffs',
    category: 'ATB & Battle Utility',
    trapSeverity: 'limited',
    dismantleNote:
      'Tetradic Crown★ dismantles → Hermes Sandals; Tetradic Tiara★ dismantles → Sprint Shoes, Shrouding Talisman, Shield Talisman & Soulfont Talisman.',
    tags: ['base', 'postgame'],
    tiers: [
      mkTier('Guardian Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Shield Talisman', 'Ch. 7 Ushumgal Subjugator #2 (100% drop — saves 1 Perovskite!) / Dismantle Tetradic Tiara★ / Upgrade Guardian Amulet★'),
      mkTier('Auric Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Soulfont Talisman', 'Ch. 9 Kalavinka Striker #1 (100% drop — saves 1 Perovskite!) / Dismantle Tetradic Tiara★ / Upgrade Auric Amulet★'),
      mkTier('Watchman’s Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Shrouding Talisman', 'Upgrade Watchman’s Amulet★ / Dismantle Tetradic Tiara★'),
      mkTier('Hero’s Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Morale Talisman', 'Upgrade Hero’s Amulet★ with Perovskite'),
      mkTier('Saint’s Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Blessed Talisman', 'Ch. 9 Kalavinka Striker #2 (100% drop — saves 1 Perovskite!) / Upgrade Saint’s Amulet★'),
      mkTier('Zealot’s Amulet', 'Mission 40 / Magical Moments', 'Perovskite'),
      mkTier('Battle Talisman', 'Upgrade Zealot’s Amulet★ with Perovskite'),
      mkTier('Flamebane Brooch', 'Magical Moments', 'Perovskite'),
      mkTier('Flameshield Earring', 'Upgrade Flamebane Brooch★ with Perovskite'),
      mkTier('Frostbane Brooch', 'Magical Moments', 'Perovskite'),
      mkTier('Frostshield Earring', 'Upgrade Frostbane Brooch★ with Perovskite'),
      mkTier('Sparkbane Brooch', 'Magical Moments', 'Perovskite'),
      mkTier('Sparkshield Earring', 'Upgrade Sparkbane Brooch★ with Perovskite'),
      mkTier('Aquabane Brooch', 'Magical Moments', 'Perovskite'),
      mkTier('Aquashield Earring', 'Upgrade Aquabane Brooch★ with Perovskite'),
      mkTier('Hermes Sandals', 'Mission 34 / Dismantle Tetradic Crown★', 'Perovskite'),
      mkTier('Sprint Shoes', 'Upgrade Hermes Sandals★ with Perovskite (Auto-Haste!)'),
      mkTier('Tetradic Crown', 'Ch. 10 Boss / 5th Chocobo Dig / Ch. 13 Tesseracts / M07/M27 drops', 'Scarletite'),
      mkTier('Tetradic Tiara', 'Ch. 11 Dahaka (100% drop) / 10th Chocobo Dig / Upgrade Tetradic Crown★ with Scarletite'),
    ],
  },
];

export const CATALYSTS: CatalystInfo[] = [
  { id: 'cat-millerite', name: 'Millerite', shopPrice: 'The Motherlode — 3,000 gil', bestFarmSource: 'Buy from The Motherlode', usedFor: 'Iron → Silver Bangle' },
  { id: 'cat-rhodochrosite', name: 'Rhodochrosite', shopPrice: 'The Motherlode — 8,000 gil', bestFarmSource: 'Buy / Missions 09, 16, 20, 56', usedFor: 'Silver Bangle, Whistlewind Scarf' },
  { id: 'cat-cobaltite', name: 'Cobaltite', shopPrice: 'The Motherlode — 17,000 gil', bestFarmSource: 'Buy / Missions 02, 13, 19, 25', usedFor: 'All 6 Elemental Rings T1→T2, Organyx, Aldebarans, Tigerclaw, Gold Watch' },
  { id: 'cat-perovskite', name: 'Perovskite', shopPrice: 'The Motherlode — 30,000 gil', bestFarmSource: 'Buy / Sanctum Templars (Ch. 13)', usedFor: 'Status & Auto-Buff accessory pairs, Sprint Shoes, 15 Tier-1 weapons' },
  { id: 'cat-uraninite', name: 'Uraninite', shopPrice: 'The Motherlode — 45,000 gil', bestFarmSource: 'Buy / Missions 29, 30, 36, 57', usedFor: 'All 6 Elemental Rings T2→T3, 14 Tier-1 weapons, Belt/Bracelet/Entite Ring' },
  { id: 'cat-mnar-stone', name: 'Mnar Stone', shopPrice: 'The Motherlode — 60,000 gil', bestFarmSource: 'Buy / Missions 47, 60', usedFor: 'Connoisseur Catalog, Energy Sash, Mythril Bangle, Charm → 20-Sided Die' },
  { id: 'cat-scarletite', name: 'Scarletite', shopPrice: 'The Motherlode — 100,000 gil', bestFarmSource: 'Sacrifice rare drop (Late Ch. 12 / Ch. 13; 25% at 5★ Normal!)', usedFor: 'Tetradic Tiara, Platinum Bangle, Power Glove, Weirding Glyph, 12 Tier-1 weapons' },
  { id: 'cat-adamantite', name: 'Adamantite', shopPrice: 'R&D Depot — 220,000 gil', bestFarmSource: 'Buy from R&D Depot (unlocked via Mission 07)', usedFor: 'Champion’s Belt, Magus’s Bracelet, Diamond Bangle, Axis Blade, Umbra, Healer’s Staff' },
  { id: 'cat-dark-matter', name: 'Dark Matter', shopPrice: 'R&D Depot — 840,000 gil', bestFarmSource: 'Shaolong Gui 5% base rare drop (Normal Mode + Connoisseur Catalog after completing ALL SEVEN Cie’th Stone Circle Missions 56–62)', usedFor: 'Super Ribbon, Wurtzite Bangle, Kaiser Knuckles, Magistral Crest, Procyons (Imperial Armlet drops free from Ch. 13 Tiamat!)' },
  { id: 'cat-trapezohedron', name: 'Trapezohedron', shopPrice: 'R&D Depot — 2,000,000 gil', bestFarmSource:       'Adamantoise/Adamantortoise 1% base or Long Gui 5% base rare drop (Normal Mode, post-M56–62) OR dismantle any of the 9 maxed Tier-3★ lines: Kain’s Lance★ (Dragoon/Gae Bolg/Pandoran/Punisher/Shamanic) or Nirvana★ (Belladonna/Healer’s/Mistilteinn/Tigerclaw) → 3× Trapezohedron! (Never Taming Pole, Heavenly Axis, or the 9 other 0-Trap lines — flagged on the Weapons tab.)', usedFor: 'All Tier-2 → Tier-3 Ultimate Weapons (6 minimum needed)' },
];

export const BHAKTI_PARTS: BhaktiPartEntry[] = [
  { id: 'bhakti-part-01', name: 'Power Cable', location: 'Village Proper — cargo cart outside Dilapidated Dwelling', note: 'Glowing salvage point in the open courtyard (examine Bhakti first).' },
  { id: 'bhakti-part-02', name: 'Battery Pack', location: 'Desolate Mill — wall/shelves after the Vetala', note: 'Defeat the Vetala inside the mill to claim.' },
  { id: 'bhakti-part-03', name: 'Trochoid Gear', location: 'Village Proper — lone Vampire wandering among giant tree roots', note: 'Defeat the lone red-marked Vampire outdoors.' },
  { id: 'bhakti-part-04', name: 'Aspheric Lens', location: 'Deserted Schoolhouse — ground-floor desk after Vetala + 2 Chonchons', note: 'Defeat the enemies inside the schoolhouse.' },
  { id: 'bhakti-part-05', name: 'Metal Plate', location: 'Rust-eaten Bridge — red-marked wall/old sign right after crossing the opening metal sheets (near Derelict Depot)', note: 'At the start of the bridge — farther wrecked train cars are the Taming Pole landmark, not the Metal Plate.' },
  { id: 'bhakti-inspect', name: 'Final Treasure Hunter Inspection', location: 'Dilapidated Dwelling (Speak to Bhakti)', note: 'Unlocks Treasure Hunter trophy/achievement once all 221 items have been held!' },
];

export const ALL_TREASURE_IDS: string[] = [
  ...WEAPON_FAMILIES.flatMap((w) => [`wpn-t1-${w.id}`, `wpn-t2-${w.id}`]),
  ...ULTIMATE_WEAPON_KEYS.map((u) => u.id),
  ...ACCESSORY_CHAINS.flatMap((c) => c.tiers.map((t) => t.id)),
];

const MANDATORY_TREASURE_HUNTER_ACCESSORY_UPGRADES = new Set([
  'whistlewind scarf',
  'frost ring',
  'blaze ring',
  'icicle ring',
  'fulmen ring',
  'riptide ring',
  'gale ring',
  'siltstone ring',
  'collector catalog',
  "general's belt",
  "witch's bracelet",
  'adamant bangle',
  'power glove',
  'weirding glyph',
  'ribbon',
  "giant's glove",
  'glass buckle',
  'metal armband',
  'serenity sachet',
  'glass orb',
  'star pendant',
  'pearl necklace',
  'warding talisman',
  'pain dampener',
  'white cape',
  'rainbow anklet',
  "cherub's crown",
  "watchman's amulet",
  "hero's amulet",
  "zealot's amulet",
  'flamebane brooch',
  'frostbane brooch',
  'sparkbane brooch',
  'aquabane brooch',
  'hermes sandals',
]);

const allTier1WeaponComponentGil = WEAPON_FAMILIES.reduce((sum, w) => sum + w.tier1ComponentGil, 0);
const cheapestTier2ByChar = new Map<CharacterId, number>();
for (const w of WEAPON_FAMILIES) {
  const prev = cheapestTier2ByChar.get(w.character);
  if (prev === undefined || w.tier2ComponentGil < prev) {
    cheapestTier2ByChar.set(w.character, w.tier2ComponentGil);
  }
}
const sixCheapestTier2ComponentGil = [...cheapestTier2ByChar.values()].reduce((a, b) => a + b, 0);
const mandatoryAccessoryComponentGil = ACCESSORY_CHAINS.flatMap((c) => c.tiers)
  .filter((t) => MANDATORY_TREASURE_HUNTER_ACCESSORY_UPGRADES.has(normalizeItemName(t.name)))
  .reduce((sum, t) => {
    const isPromotedIcicle = normalizeItemName(t.name) === 'icicle ring';
    return sum + (isPromotedIcicle && t.componentGilFromPromote ? t.componentGilFromPromote : t.componentGilFromLv1);
  }, 0);
const minimumCatalystShopGil = TREASURE_HUNTER_CATALYST_BUDGET.reduce(
  (sum, row) => sum + row.minShopGil,
  0,
);

export const TREASURE_HUNTER_GIL_SUMMARY = {
  minimumCatalystShopGil,
  minimumCatalystShopGilWithTiaraDismantle: minimumCatalystShopGil - 60000,
  allTier1WeaponComponentGil,
  sixCheapestTier2ComponentGil,
  mandatoryAccessoryComponentGil,
  mandatoryAccessoryCount: MANDATORY_TREASURE_HUNTER_ACCESSORY_UPGRADES.size,
  totalComponentGil:
    allTier1WeaponComponentGil + sixCheapestTier2ComponentGil + mandatoryAccessoryComponentGil,
  combinedMinimumGil:
    minimumCatalystShopGil +
    allTier1WeaponComponentGil +
    sixCheapestTier2ComponentGil +
    mandatoryAccessoryComponentGil,
  notes:
    'Shop-standardized 3× Sturdy Bone + Superconductor / Ultracompact Reactor estimates assuming all free story/boss/mission/Chocobo drops (including Ch. 7 Shield Talisman & Uraninite, Ch. 9 Soulfont & Blessed Talismans, and Ch. 11 Dahaka’s Tetradic Tiara) plus Normal-Mode farming for Scarletite (Sacrifice), Dark Matter (Shaolong Gui), and Trapezohedron (Oretoise/Long Gui or 1→3 dismantle). Actual Gil spent is lower if you use dropped parts; excludes buying the 6 Gilgamesh, Inc. weapons if not farmed in Faultwarrens.',
} as const;
