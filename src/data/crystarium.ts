import type { RoleCode, SpoilerString } from '../types/guide';

export interface CrystariumStageEntry {
  stage: number;
  id: string;
  chapterNumber: number;
  safeUnlockPoint: string;
  trigger: SpoilerString;
  notes: string;
}

export interface RoleLevelBonusRow {
  level: 1 | 2 | 3 | 4 | 5;
  selfBonus: string;
  partyBonus: string;
}

export interface RoleBonusEntry {
  role: RoleCode;
  name: string;
  identity: string;
  coreBonusLabel: string;
  stackingRule: string;
  primaryCharactersSafe: string;
  primaryCharactersReal: string;
  levels: RoleLevelBonusRow[];
}

export interface MechanicHighlight {
  id: string;
  title: string;
  badge: string;
  formula?: string;
  summary: string;
  bulletPoints: string[];
  spoilerNote?: string;
}

export const CRYSTARIUM_STAGES: CrystariumStageEntry[] = [
  {
    stage: 1,
    id: 'crystarium-stage-01',
    chapterNumber: 3,
    safeUnlockPoint: 'Start of Chapter 3',
    trigger: {
      safe: 'Automatic story event at the opening of Chapter 3',
      real: 'Automatic story awakening at Lake Bresha after the l\'Cie branding',
      isSpoiler: true,
    },
    notes:
      'After the first Chapter 3 fight, spend CP to learn abilities in your starting roles. You learn to scan enemies with Libra later in the chapter.',
  },
  {
    stage: 2,
    id: 'crystarium-stage-02',
    chapterNumber: 3,
    safeUnlockPoint: 'End of Chapter 3',
    trigger: {
      safe: 'Defeat Chapter 3 end boss',
      real: 'Defeat Garuda Interceptor at Lake Bresha',
      isSpoiler: true,
    },
    notes:
      'The main boss fight opens new abilities for your starting roles. Sazh can now use Synergist and Vanille can use Saboteur.',
  },
  {
    stage: 3,
    id: 'crystarium-stage-03',
    chapterNumber: 4,
    safeUnlockPoint: 'Midway through Chapter 4',
    trigger: {
      safe: 'Defeat Chapter 4 mid-boss',
      real: 'Defeat Dreadnought in The Vile Peaks',
      isSpoiler: true,
    },
    notes:
      'Sazh can now use Commando and Lightning can use Medic. Synergist and Saboteur also get more spells.',
  },
  {
    stage: 4,
    id: 'crystarium-stage-04',
    chapterNumber: 5,
    safeUnlockPoint: 'Near end of Chapter 5',
    trigger: {
      safe: 'Defeat Chapter 5 end boss',
      real: 'Defeat Aster Protoflorian in The Gapra Whitewood',
      isSpoiler: true,
    },
    notes:
      'Expands primary trees ahead of Chapter 6\'s dual-boss encounter.',
  },
  {
    stage: 5,
    id: 'crystarium-stage-05',
    chapterNumber: 6,
    safeUnlockPoint: 'End of Chapter 6',
    trigger: {
      safe: 'Defeat Chapter 6 twin end bosses',
      real: 'Defeat Enki & Enlil in The Sunleth Waterscape',
      isSpoiler: true,
    },
    notes:
      'Adds key midgame ATB and role abilities prior to Chapter 7\'s urban encounters.',
  },
  {
    stage: 6,
    id: 'crystarium-stage-06',
    chapterNumber: 7,
    safeUnlockPoint: 'End of Chapter 7 (no expansion in Chapter 8)',
    trigger: {
      safe: 'Defeat Chapter 7 finale boss',
      real: 'Defeat Havoc Skytank in Palumpolum',
      isSpoiler: true,
    },
    notes:
      'Chapter 8 does not grant a Crystarium expansion; Stage 6 remains the cap until the end of Chapter 9.',
  },
  {
    stage: 7,
    id: 'crystarium-stage-07',
    chapterNumber: 9,
    safeUnlockPoint: 'End of Chapter 9',
    trigger: {
      safe: 'Defeat Chapter 9 end boss',
      real: 'Defeat Barthandelus (1st encounter) aboard The Palamecia',
      isSpoiler: true,
    },
    notes:
      'Follows full battle-party selection near Bridge Access and prepares the party for Chapter 10.',
  },
  {
    stage: 8,
    id: 'crystarium-stage-08',
    chapterNumber: 10,
    safeUnlockPoint: 'Midway through Chapter 10',
    trigger: {
      safe: 'Defeat Chapter 10 mid-boss',
      real: 'Defeat Cid Raines in The Fifth Ark',
      isSpoiler: true,
    },
    notes:
      'The opening Knight battle opens secondary trees at Stage 7; the mid-boss opens Stage 8 separately. Learn an ability in a secondary tree before equipping that role.',
  },
  {
    stage: 9,
    id: 'crystarium-stage-09',
    chapterNumber: 11,
    safeUnlockPoint: 'End of Chapter 11 (no expansion in Chapter 12)',
    trigger: {
      safe: 'Defeat Chapter 11 final boss',
      real: 'Defeat Barthandelus (2nd encounter) at Oerba',
      isSpoiler: true,
    },
    notes:
      'Chapter 12 has no Crystarium expansion. Stage 9 also satisfies the story prerequisite for Missions 55 (Growth Egg) and 64 (Gold Watch).',
  },
  {
    stage: 10,
    id: 'crystarium-stage-10',
    chapterNumber: 13,
    safeUnlockPoint: 'Post-credits / Clear-game save after Chapter 13',
    trigger: {
      safe: 'Defeat the final story boss and load the clear-game save',
      real: 'Defeat Orphan (Final Form) in Orphan\'s Cradle and load the clear save',
      isSpoiler: true,
    },
    notes:
      'Required to reach Role Level 5 on primary roles, earn the six Role Seal achievements, and complete Master\'s Seal.',
  },
];

export const ROLE_BONUSES: RoleBonusEntry[] = [
  {
    role: 'COM',
    name: 'Commando',
    identity: 'Deals physical and non-elemental magic damage and keeps the Chain Gauge from draining too quickly.',
    coreBonusLabel: 'Damage dealt',
    stackingRule:
      'Each Commando gets their own larger bonus. Add the party bonuses together when more than one Commando is active.',
    primaryCharactersSafe: '4 primary specialists (others unlock in Chapter 10)',
    primaryCharactersReal: 'Lightning, Sazh, Snow, Fang',
    levels: [
      { level: 1, selfBonus: '×2.00 damage', partyBonus: '×1.05 damage' },
      { level: 2, selfBonus: '×2.10 damage', partyBonus: '×1.05 damage' },
      { level: 3, selfBonus: '×2.20 damage', partyBonus: '×1.10 damage' },
      { level: 4, selfBonus: '×2.30 damage', partyBonus: '×1.10 damage' },
      { level: 5, selfBonus: '×2.50 damage', partyBonus: '×1.15 damage' },
    ],
  },
  {
    role: 'RAV',
    name: 'Ravager',
    identity: 'Uses elemental attacks and spells to fill the Chain Gauge quickly.',
    coreBonusLabel: 'Extra chain per hit',
    stackingRule:
      'Each bonus adds directly to the chain gained per hit. Add the party bonuses together when more than one Ravager is active.',
    primaryCharactersSafe: 'Primary elemental chain builders (all unlock in Chapter 10)',
    primaryCharactersReal: 'Lightning, Sazh, Snow, Hope, Vanille',
    levels: [
      { level: 1, selfBonus: '+1.0 chain', partyBonus: '+0.1 chain' },
      { level: 2, selfBonus: '+1.5 chain', partyBonus: '+0.1 chain' },
      { level: 3, selfBonus: '+2.0 chain', partyBonus: '+0.2 chain' },
      { level: 4, selfBonus: '+2.5 chain', partyBonus: '+0.2 chain' },
      { level: 5, selfBonus: '+3.0 chain', partyBonus: '+0.3 chain' },
    ],
  },
  {
    role: 'SEN',
    name: 'Sentinel',
    identity: 'Provokes enemies, reduces heavy AoE and single-target damage, and keeps the Chain Gauge from draining.',
    coreBonusLabel: 'Damage taken',
    stackingRule:
      'Multiply the damage factors together when more than one Sentinel is active. That’s why Tortoise, with three Sentinels, is so good for surviving a hit that targets the whole party.',
    primaryCharactersSafe: 'Primary tanks (all unlock in Chapter 10)',
    primaryCharactersReal: 'Snow, Fang',
    levels: [
      { level: 1, selfBonus: '×0.65 damage taken', partyBonus: '×0.92 damage taken' },
      { level: 2, selfBonus: '×0.63 damage taken', partyBonus: '×0.92 damage taken' },
      { level: 3, selfBonus: '×0.60 damage taken', partyBonus: '×0.89 damage taken' },
      { level: 4, selfBonus: '×0.56 damage taken', partyBonus: '×0.89 damage taken' },
      { level: 5, selfBonus: '×0.50 damage taken', partyBonus: '×0.86 damage taken' },
    ],
  },
  {
    role: 'SAB',
    name: 'Saboteur',
    identity: 'Weakens enemies with negative effects and keeps the Chain Gauge up a little longer.',
    coreBonusLabel: 'Chance to land negative effects',
    stackingRule:
      'Multiply the base chance to land a spell by the bonus. Add the party bonuses together when more than one Saboteur is active, which helps spells like Poison, Daze, Slow, and Death.',
    primaryCharactersSafe: 'Primary debuffers (all unlock in Chapter 10)',
    primaryCharactersReal: 'Vanille, Fang',
    levels: [
      { level: 1, selfBonus: '×1.20 success rate', partyBonus: '×1.04 success rate' },
      { level: 2, selfBonus: '×1.24 success rate', partyBonus: '×1.04 success rate' },
      { level: 3, selfBonus: '×1.28 success rate', partyBonus: '×1.08 success rate' },
      { level: 4, selfBonus: '×1.33 success rate', partyBonus: '×1.08 success rate' },
      { level: 5, selfBonus: '×1.40 success rate', partyBonus: '×1.12 success rate' },
    ],
  },
  {
    role: 'SYN',
    name: 'Synergist',
    identity: 'Strengthens allies with spells such as Haste, Protect, Shell, Bravery, Faith, and Veil. En-spells add an element to weapon attacks.',
    coreBonusLabel: 'Time that buffs last',
    stackingRule:
      'These bonuses make helpful effects last longer. Add the party bonuses together when more than one Synergist is active.',
    primaryCharactersSafe: 'Primary buffers (all unlock in Chapter 10)',
    primaryCharactersReal: 'Sazh, Hope',
    levels: [
      { level: 1, selfBonus: '×1.20 buff duration', partyBonus: '×1.05 buff duration' },
      { level: 2, selfBonus: '×1.35 buff duration', partyBonus: '×1.05 buff duration' },
      { level: 3, selfBonus: '×1.50 buff duration', partyBonus: '×1.10 buff duration' },
      { level: 4, selfBonus: '×1.65 buff duration', partyBonus: '×1.10 buff duration' },
      { level: 5, selfBonus: '×1.80 buff duration', partyBonus: '×1.15 buff duration' },
    ],
  },
  {
    role: 'MED',
    name: 'Medic',
    identity: 'Heals the party, removes ailments with Esuna, and revives fallen allies with Raise.',
    coreBonusLabel: 'HP restored',
    stackingRule:
      'These bonuses make healing spells stronger. Add the party bonuses together when more than one Medic is active.',
    primaryCharactersSafe: 'Primary healers (all unlock in Chapter 10)',
    primaryCharactersReal: 'Lightning, Hope, Vanille',
    levels: [
      { level: 1, selfBonus: '×1.20 healing', partyBonus: '×1.03 healing' },
      { level: 2, selfBonus: '×1.23 healing', partyBonus: '×1.03 healing' },
      { level: 3, selfBonus: '×1.26 healing', partyBonus: '×1.06 healing' },
      { level: 4, selfBonus: '×1.29 healing', partyBonus: '×1.06 healing' },
      { level: 5, selfBonus: '×1.32 healing', partyBonus: '×1.10 healing' },
    ],
  },
];

export const MECHANICS_HIGHLIGHTS: MechanicHighlight[] = [
  {
    id: 'mech-stagger-vs-duration',
    title: 'Chain Bonus vs. Chain Duration (Stagger Window Math)',
    badge: 'Core Combat',
    formula: 'Stagger Duration = clamp(2 × Remaining Chain Duration, 8s, 45s)',
    summary:
      'Chain Bonus (%) and Chain Duration (seconds remaining before the gauge empties) are two completely separate hidden values.',
    bulletPoints: [
      'Chain Bonus directly multiplies all damage dealt (e.g., 250.0% = 2.5× base damage) and jumps by +100% the instant Stagger triggers.',
      'Ravagers add large Chain Bonus % per hit, but add very little Chain Duration — opening in pure RAV/RAV causes the gauge to drain almost immediately.',
      'Commandos, Saboteurs, and Sentinels add substantial Chain Duration per action, anchoring the gauge so Ravagers can safely push to Stagger.',
      'Stagger lasts twice the remaining hidden Chain Duration at the moment of stagger, clamped between a minimum of 8 seconds and a maximum of 45 seconds.',
    ],
  },
  {
    id: 'mech-five-star-target-time',
    title: '5-Star Battle Rating, Target Time & Low-Tier Weapon Strategy',
    badge: 'L\'Cie Paragon / Superstar',
    formula:
      'Target Time = (Enemy Strength / Party Strength) + 8  |  Score = (Target − Actual) × (10,000 / Target) + 10,000',
    summary:
      'Scoring 13,000+ points awards a 5-Star rating. Because Party Strength sits in the denominator of Target Time, over-upgraded stats actually shrink your clock.',
    bulletPoints: [
      'Party Member Strength is computed from each member\'s higher offensive stat (Strength or Magic) and ATB segment count.',
      'Equipping Tier-1 / unupgraded weapons lowers your Party Strength denominator while keeping Crystarium abilities and accessory passives intact, giving a much more generous Target Time.',
      'Equipping the Gold Watch (Mission 64 reward) multiplies Target Time by ×1.10 (+10% allowed time).',
      '5-Star ratings multiply rare item drop rates by ×5, whereas 0-Star ratings boost Shroud drop odds.',
    ],
  },
  {
    id: 'mech-preemptive-strike',
    title: 'Preemptive Strike 1.2× Score Multiplier & Shrouds',
    badge: 'Speed & Drops',
    formula: 'Final Score = Base Score × 1.2 (on Preemptive Strike)',
    summary:
      'Triggering a Preemptive Strike starts every enemy near Stagger AND multiplies your final battle score by 1.2×.',
    bulletPoints: [
      'Approach enemies from behind outside their vision cone, or pop a Deceptisol before touching hard Cie\'th Mission marks that allow ambushes.',
      'Fortisol (Auto-Bravery/Faith/Haste) and Aegisol (Auto-Protect/Shell/Veil/Vigilance) save 20–40 seconds of opening Synergist setup on tight 5-Star timers.',
      'Shroud drops use an independent per-battle roll — Easy Mode does NOT increase Shroud drop rates.',
    ],
  },
  {
    id: 'mech-atb-refresh',
    title: 'ATB Refresh Canceling (12-Second Paradigm Shift Timer)',
    badge: 'Advanced DPS',
    summary:
      'Your first Paradigm Shift in battle — and any shift made at least 12 seconds after the previous free refill — instantly fills every party member\'s ATB gauge.',
    bulletPoints: [
      'Put two identical copies of your main DPS deck (e.g., two Relentless Assault or two Cerberus paradigms) in your Paradigm Deck.',
      'Execute two full ATB bars (~12 seconds), then shift to the duplicate paradigm right as your last hit lands to skip the entire ATB recharge bar.',
      'Essential for one-stagger kills on high-HP postgame marks before they stand back up.',
    ],
  },
  {
    id: 'mech-secondary-roles',
    title: 'Chapter 10 Role Development (Primary vs. Secondary Roles)',
    badge: 'Crystarium CP',
    summary:
      'Every character starts with 3 primary roles and unlocks the remaining 3 secondary roles midway through Chapter 10.',
    bulletPoints: [
      'A character cannot be assigned to a secondary role in a Paradigm until you spend CP to unlock at least the first ability node in that role\'s Crystarium.',
      'Secondary role trees have far higher CP costs per node and fewer stat nodes than primary trees — max primary roles first during story play.',
      'Selective early dips (such as Fang Synergist for Bravera/Faithra or Lightning Sentinel for Elude) are high-value postgame investments once you earn the Growth Egg (2× CP).',
    ],
  },
];
