import type { ParadigmSetup, RoleCode, SpoilerString } from '../types/guide';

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

export interface CuratedParadigmEntry {
  name: string;
  composition: string;
  roles?: [RoleCode, RoleCode, RoleCode];
  twoMemberRoles?: [RoleCode, RoleCode];
  usage: string;
}

export interface ParadigmDeckTier {
  id: string;
  era: 'Early Game' | 'Midgame' | 'Postgame & Endgame';
  chapterRange: string;
  summary: string;
  recommendedDeck?: ParadigmSetup[];
  stapleParadigms: CuratedParadigmEntry[];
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
    safeUnlockPoint: 'Start of Chapter 3 (initial Crystarium awakening)',
    trigger: {
      safe: 'Automatic story event at the opening of Chapter 3',
      real: 'Automatic story awakening at Lake Bresha after the l\'Cie branding',
      isSpoiler: true,
    },
    notes:
      'Unlocks the Paradigm system, initial primary roles, and Libra. Chapters 1 and 2 have no Crystarium progression.',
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
      'Unlocks immediately after the Chapter 3 boss victory (not after Chapter 4). Expands initial primary role trees.',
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
      'Opens critical Synergist buffs and Saboteur debuffs during the split-party segments.',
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
    safeUnlockPoint: 'Midway through Chapter 10 (+ all 6 roles unlocked)',
    trigger: {
      safe: 'Defeat Chapter 10 mid-boss',
      real: 'Defeat Cid Raines in The Fifth Ark',
      isSpoiler: true,
    },
    notes:
      'All six secondary roles open at the start of Chapter 10 (Upper Traverse), while Crystarium Stage 8 expands mid-chapter after the boss. Secondary roles cost significantly more CP per node than primary roles.',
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
    identity: 'Physical and non-elemental magical DPS; stabilizes the Chain Gauge timer.',
    coreBonusLabel: 'Damage Dealt Multiplier',
    stackingRule:
      'Active self bonus applies to the Commando; party bonuses from multiple Commandos stack additively for allies.',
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
    identity: 'Elemental and multi-hit chain building; drives enemies rapidly to Stagger.',
    coreBonusLabel: 'Flat Chain Bonus Increase',
    stackingRule:
      'Adds directly to base chain-bonus gain per hit; multiple Ravager party bonuses stack additively.',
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
    identity: 'Provokes targets, mitigates heavy AoE/single-target hits, and preserves chain duration.',
    coreBonusLabel: 'Damage Taken Multiplier',
    stackingRule:
      'Damage reduction combines multiplicatively across multiple Sentinels (e.g., Tortoise SEN/SEN/SEN drastically cuts lethal AoE damage).',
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
    identity: 'Inflicts debuffs and status ailments while adding moderate chain duration.',
    coreBonusLabel: 'Status Affliction Success Multiplier',
    stackingRule:
      'Multiplies base status/debuff infliction rate; party bonuses from multiple Saboteurs stack additively (crucial for Poison, Daze, Slow, and Death).',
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
    identity: 'Applies Haste, Protect/Shell, Bravery/Faith, Veil, and En-elemental weapon buffs.',
    coreBonusLabel: 'Beneficial Buff Duration Multiplier',
    stackingRule:
      'Extends duration of positive statuses cast; party bonuses from multiple Synergists stack additively.',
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
    identity: 'Restores party HP, cleanses ailments with Esuna, and revives fallen allies with Raise.',
    coreBonusLabel: 'HP Recovery Multiplier',
    stackingRule:
      'Increases healing spell potency; party bonuses from multiple Medics stack additively.',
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

export const PARADIGM_DECKS: ParadigmDeckTier[] = [
  {
    id: 'deck-early',
    era: 'Early Game',
    chapterRange: 'Chapters 3–6 (Two-Member & Split Parties)',
    summary:
      'Forced two-person teams require pairing one chain-stabilizer (COM, SAB, or SEN) with a chain-builder (RAV) or support (SYN/MED). Never stay in pure RAV/RAV on an unstaggered foe before landing at least one COM or SAB action.',
    stapleParadigms: [
      {
        name: 'Slash & Burn',
        composition: 'COM / RAV',
        twoMemberRoles: ['COM', 'RAV'],
        usage: 'Default offensive stance: COM stabilizes the gauge while RAV raises chain bonus.',
      },
      {
        name: 'Dualcasting',
        composition: 'RAV / RAV',
        twoMemberRoles: ['RAV', 'RAV'],
        usage: 'Rapid chain push once the gauge has been stabilized by COM or SAB.',
      },
      {
        name: 'War & Peace',
        composition: 'COM / MED',
        twoMemberRoles: ['COM', 'MED'],
        usage: 'Top off HP without letting the enemy Chain Gauge expire.',
      },
      {
        name: 'Undermine',
        composition: 'RAV / SAB',
        twoMemberRoles: ['RAV', 'SAB'],
        usage: 'Signature Chapter 4/6 setup: SAB lands Deprotect/Deshell while preserving chain.',
      },
      {
        name: 'Tide Turner',
        composition: 'SAB / SYN',
        twoMemberRoles: ['SAB', 'SYN'],
        usage: 'Controlled boss opener for Haste/En-element buffs plus enemy debuffs.',
      },
      {
        name: 'Lifeguard',
        composition: 'SEN / MED',
        twoMemberRoles: ['SEN', 'MED'],
        usage: 'Emergency survival stance in fragile two-member fights.',
      },
      {
        name: 'Symbiosis',
        composition: 'SYN / MED',
        twoMemberRoles: ['SYN', 'MED'],
        usage: 'Essential opener for Eidolon trials that reward healing and buffing simultaneously.',
      },
    ],
  },
  {
    id: 'deck-midgame',
    era: 'Midgame',
    chapterRange: 'Chapters 7–10 (Three-Member Fixed & Reunited Teams)',
    summary:
      'Three-person combat revolves around opening with Haste/debuffs, building chain in Relentless Assault, and surviving boss wind-ups with Sentinel/Medic shifts.',
    recommendedDeck: [
      {
        name: 'Evened Odds',
        roles: ['SAB', 'SYN', 'MED'],
        usage: 'Safe boss opener: land Haste/Protect/Shell and Deprotect/Deshell/Slow while healing.',
      },
      {
        name: 'Relentless Assault',
        roles: ['COM', 'RAV', 'RAV'],
        usage: 'Primary exploration and boss stagger-building paradigm.',
      },
      {
        name: 'Diversity',
        roles: ['COM', 'RAV', 'MED'],
        usage: 'Sustained offense when incoming damage is steady.',
      },
      {
        name: 'Bully',
        roles: ['COM', 'SAB', 'SYN'],
        usage: 'Aggressive buff/debuff setup when healing is not immediately needed.',
      },
      {
        name: 'Solidarity',
        roles: ['COM', 'SEN', 'MED'],
        usage: 'Hold the Chain Gauge steady while tanking and recovering.',
      },
      {
        name: 'Combat Clinic',
        roles: ['SEN', 'MED', 'MED'],
        usage: 'Emergency party stabilization after telegraphed boss AoEs.',
      },
    ],
    stapleParadigms: [
      {
        name: 'Decimation',
        composition: 'COM / RAV / SYN',
        roles: ['COM', 'RAV', 'SYN'],
        usage: 'Fast trash-mob opener when an ally Synergist knows Haste.',
      },
      {
        name: 'Protection',
        composition: 'SEN / SYN / MED',
        roles: ['SEN', 'SYN', 'MED'],
        usage: 'Safely reapply stripped buffs after boss dispel attacks.',
      },
    ],
  },
  {
    id: 'deck-postgame',
    era: 'Postgame & Endgame',
    chapterRange: 'Chapter 11–Postgame (Missions, Oretoises & Cie\'th Marks)',
    summary:
      'Duplicate your main DPS paradigm (Relentless Assault or Cerberus) to abuse the hidden 12-second ATB-refresh shift mechanic, and slot Tortoise (SEN/SEN/SEN) for lethal boss nukes.',
    recommendedDeck: [
      {
        name: 'Relentless Assault #1',
        roles: ['COM', 'RAV', 'RAV'],
        usage: 'Primary stagger-push and post-stagger hybrid damage.',
      },
      {
        name: 'Relentless Assault #2 (or Cerberus)',
        roles: ['COM', 'COM', 'COM'],
        usage: 'Shift every 2 full ATB bars (~12s) for instant free ATB refills and maximum Stagger burst.',
      },
      {
        name: 'Tri-disaster',
        roles: ['RAV', 'RAV', 'RAV'],
        usage: 'Fastest chain gain to 999% once at least one COM/SAB hit has anchored chain duration.',
      },
      {
        name: 'Evened Odds',
        roles: ['SAB', 'SYN', 'MED'],
        usage: 'Balanced buff/debuff maintenance.',
      },
      {
        name: 'Tortoise',
        roles: ['SEN', 'SEN', 'SEN'],
        usage: 'Mandatory damage-reduction wall for telegraphed nukes (Ultima, Quake, Wicked Whirl, Merciless Judgment).',
      },
      {
        name: 'Salvation (or Combat Clinic)',
        roles: ['MED', 'MED', 'MED'],
        usage: 'Instant full-party recovery immediately after surviving a nuke in Tortoise.',
      },
    ],
    stapleParadigms: [
      {
        name: 'Cerberus',
        composition: 'COM / COM / COM',
        roles: ['COM', 'COM', 'COM'],
        usage: 'Peak physical/Ruinga DPS window on staggered high-HP targets; pair two copies for ATB-refresh loops.',
      },
      {
        name: 'Infiltration',
        composition: 'SAB / SAB / SAB',
        roles: ['SAB', 'SAB', 'SAB'],
        usage: 'Stacks Saboteur party bonuses to land low-odds Poison, Slow, Imperil, or Daze rapidly.',
      },
      {
        name: 'Rapid Growth',
        composition: 'SYN / SYN / SYN',
        roles: ['SYN', 'SYN', 'SYN'],
        usage: 'Fastest full-party buffing when recovering from boss buff-wipes.',
      },
      {
        name: 'Attrition',
        composition: 'SAB / SEN / MED',
        roles: ['SAB', 'SEN', 'MED'],
        usage: 'Safe Poison/Death stall setup while Sentinel absorbs aggro.',
      },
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
