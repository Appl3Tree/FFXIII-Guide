import type {
  AccessoryChain,
  BhaktiPartEntry,
  CatalystInfo,
  CharacterId,
  WeaponFamily,
} from '../types/guide';
import { MISSION_64_DROP_RATES } from './missions';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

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
    'Kain’s Lance (from Taming Pole → Venus Gospel) — yields 0 Trapezohedrons (5× Platinum Ingot + organic components instead)',
    'Nirvana (from Heavenly Axis → Abraxas) — yields 0 Trapezohedrons (5× Platinum Ingot + organic components instead)',
  ],
} as const;

const THREE_TRAP_LOOKUP: Readonly<Record<string, true>> = Object.fromEntries(
  [
    ...TRAPEZOHEDRON_3X_DISMANTLE_LINES.kainsLance,
    ...TRAPEZOHEDRON_3X_DISMANTLE_LINES.nirvana,
  ].map((name) => [name, true as const]),
);
const ZERO_TRAP_LOOKUP: Readonly<Record<string, true>> = {
  'Taming Pole': true,
  'Heavenly Axis': true,
};

export const TRAPEZOHEDRON_DISMANTLE_CALLOUT = {
  kind: 'callout' as const,
  tone: 'tactics' as const,
  title: '1 → 3 Trapezohedrons — all 9 verified Tier-3★ dismantle lines (and 2 zero-Trap traps)',
  fold: true,
  body:
    'Nine Tier-3★ (Lv. 100) ultimates dismantle into 3× Trapezohedron (+ 36× Moonblossom Seed worth 216,000 Gil): Kain’s Lance★ built from Dragoon Lance, Gae Bolg, Pandoran Spear, Punisher, or Shamanic Spear; and Nirvana★ built from Belladonna Wand, Healer’s Staff, Mistilteinn, or Tigerclaw.',
  bullets: [
    'CRITICAL 0-TRAP WARNING: Kain’s Lance★ built from Taming Pole (Venus Gospel) and Nirvana★ built from Heavenly Axis (Abraxas) yield ZERO Trapezohedrons (5× Platinum Ingot instead)!',
    'Other Kain’s Lance / Nirvana lines (Bladed Lance, Partisan, Binding Rod, Pearlwing Staff, Rod of Thorns) yield only 2× Trapezohedron; dismantling any Tier-2 weapon yields 0.',
    'Cheapest picks are Pandoran Spear, Punisher, Gae Bolg, or Mistilteinn (all use farmable Scarletite for Tier 1 → 2; ~1.2M–1.5M net Gil in upgrade materials after selling Moonblossom Seeds, vs. 2,000,000 Gil per Trap at R&D Depot).',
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
  weapons: number;
  accessories: number;
  minimumTotal: string;
  notes: string;
}

export const TREASURE_HUNTER_CATALYST_BUDGET: readonly CatalystBudgetRow[] = [
  {
    catalyst: 'Millerite',
    weapons: 0,
    accessories: 0,
    minimumTotal: '0',
    notes: 'Buy Silver Bangle (800 Gil) instead of upgrading Iron Bangle with a 3,000-Gil Millerite.',
  },
  {
    catalyst: 'Rhodochrosite',
    weapons: 0,
    accessories: 1,
    minimumTotal: '1',
    notes: 'Whistlewind Scarf → Aurora Scarf (buy Nimbletoe Boots at Moogleworks for 6,000 Gil).',
  },
  {
    catalyst: 'Cobaltite',
    weapons: 3,
    accessories: 1,
    minimumTotal: '4',
    notes: '3 weapons + Frost Ring → Icicle Ring (keep Ch. 12 Champion’s Badge instead of transforming Gold Watch).',
  },
  {
    catalyst: 'Perovskite',
    weapons: 15,
    accessories: 22,
    minimumTotal: '37 (or 34)',
    notes: '15 weapons + 22 status/auto-buff/Sprint Shoes upgrades; drops to 34 if dismantling Tetradic Tiara★ for Shield, Soulfont & Shrouding Talismans + Sprint Shoes.',
  },
  {
    catalyst: 'Uraninite',
    weapons: 14,
    accessories: 6,
    minimumTotal: '20',
    notes: '14 weapons + all 6 Elemental Rings T2→T3 (Ch. 11 Oerba boss drops Goddess’s Favor free).',
  },
  {
    catalyst: 'Mnar Stone',
    weapons: 0,
    accessories: 1,
    minimumTotal: '1',
    notes: 'Collector Catalog → Connoisseur Catalog (get Twenty-Sided Die free from Mission 48; Energy Sash from M01/M59).',
  },
  {
    catalyst: 'Scarletite',
    weapons: 12,
    accessories: 0,
    minimumTotal: '12 (11 net)',
    notes: '12 weapons (11 externally if dismantling Goddess’s Favor★ for 1 Scarletite + Ribbon). Farm Sacrifice packs on Normal Mode.',
  },
  {
    catalyst: 'Adamantite',
    weapons: 3,
    accessories: 2,
    minimumTotal: '5',
    notes: '3 weapons + Champion’s Belt + Magus’s Bracelet (grab free Ch. 13 Adamant Bangle; 5 × 220,000 = 1.1M Gil at R&D Depot).',
  },
  {
    catalyst: 'Dark Matter',
    weapons: 1,
    accessories: 4,
    minimumTotal: '5',
    notes: 'Procyons → Betelgeuse Customs + Wurtzite Bangle, Kaiser Knuckles, Magistral Crest & Super Ribbon (Ch. 13 Tiamat Eliminator drops Imperial Armlet free!). Farm Shaolong Gui on Normal Mode.',
  },
  {
    catalyst: 'Trapezohedron',
    weapons: 6,
    accessories: 0,
    minimumTotal: '6',
    notes: '1 shared Tier-3 ultimate per character (farm Adamantoise/Long Gui on Normal Mode, or multiply 1 → 3 via any of the 9 verified Kain’s Lance★/Nirvana★ dismantle lines).',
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
    ? ` Verified 3× Trapezohedron dismantle line: max its Tier-3 ${tier3Name} to Lv. 100 (★) and dismantle for 3× Trapezohedron + 36× Moonblossom Seed.`
    : ZERO_TRAP_LOOKUP[tier1Name]
      ? ` WARNING: Maxing this line to Tier-3 ${tier3Name}★ and dismantling yields 0 Trapezohedrons (5× Platinum Ingot instead) — never use ${tier1Name} for Trap multiplication.`
      : '';

  return {
    id: `${character}-${slugify(tier1Name)}`,
    character,
    characterName,
    tier1Name,
    tier1Source: sourceAndShop,
    shopName,
    tier1Catalyst,
    tier2Name,
    tier2Catalyst: 'Trapezohedron',
    tier3Name,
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

function mkTier(name: string, source: string, catalystToNext?: string) {
  return {
    id: `acc-${slugify(name)}`,
    name,
    source,
    catalystToNext,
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
      mkTier('Twenty-Sided Die', `Mission 48 first clear (guaranteed) / Mission 64 common drop (base rate: ${MISSION_64_DROP_RATES.common}) / Any Charm★ + Mnar Stone`),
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
      mkTier('Ribbon', `20th Chocobo Dig (guaranteed) / Mission 64 rare drop (base rate: ${MISSION_64_DROP_RATES.rare}) / Dismantle Goddess’s Favor★`, 'Dark Matter'),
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
      mkTier('Shield Talisman', 'Upgrade Guardian Amulet★ with Perovskite'),
      mkTier('Auric Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Soulfont Talisman', 'Upgrade Auric Amulet★ with Perovskite'),
      mkTier('Watchman’s Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Shrouding Talisman', 'Upgrade Watchman’s Amulet★ / Dismantle Tetradic Tiara★'),
      mkTier('Hero’s Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Morale Talisman', 'Upgrade Hero’s Amulet★ with Perovskite'),
      mkTier('Saint’s Amulet', 'Magical Moments', 'Perovskite'),
      mkTier('Blessed Talisman', 'Upgrade Saint’s Amulet★ with Perovskite'),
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
      mkTier('Tetradic Tiara', '10th Chocobo Dig / Upgrade Tetradic Crown★ with Scarletite'),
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
  { id: 'cat-trapezohedron', name: 'Trapezohedron', shopPrice: 'R&D Depot — 2,000,000 gil', bestFarmSource: 'Adamantoise/Adamantortoise 1% base or Long Gui 5% base rare drop (Normal Mode, post-M56–62) OR dismantle any of the 9 maxed T3★ lines: Kain’s Lance★ (Dragoon/Gae Bolg/Pandoran/Punisher/Shamanic) or Nirvana★ (Belladonna/Healer’s/Mistilteinn/Tigerclaw) → 3 Traps! (NEVER Taming Pole or Heavenly Axis: 0 Traps!)', usedFor: 'All Tier-2 → Tier-3 Ultimate Weapons (6 minimum needed)' },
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
