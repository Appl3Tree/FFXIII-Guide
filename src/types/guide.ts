export type ScopeTag =
  | 'base'
  | 'missable'
  | 'postgame'
  | 'dlc'
  | 'ng-plus'
  | 'platform-specific';

export type RoleCode = 'COM' | 'RAV' | 'SEN' | 'SAB' | 'SYN' | 'MED';

export type TrapSeverity =
  | 'fatal'
  | 'high-risk'
  | 'limited'
  | 'buyable';

export type GuidePlatform = 'ps3' | 'pc' | 'xbox';

export type PlaystyleMode = 'story' | 'platinum' | '100%';

export type RecoveryStatus = 'permanent' | 'clear-save' | 'dismantle-backup' | 'temporary';

export type ReferenceTab = 'bestiary' | 'items' | 'analects' | 'trophies' | 'farming';

export type ActiveView =
  | 'journey'
  | 'walkthrough'
  | 'missables'
  | 'treasure-hunter'
  | 'missions'
  | 'crystarium'
  | 'reference'
  | 'datalog'
  | 'items'
  | 'achievements'
  | 'platforms';

export interface TreasureSphereEntry {
  id: string;
  chapterNumber: number;
  chapterId: string;
  location: string;
  map: string;
  item: string;
  notes: string;
  gearReference?: string;
  conditionalReward?: boolean;
  missable: boolean;
  cutoffTrigger: string;
}

export interface EnemyIntelEntry {
  id: string;
  slot: number;
  category:
    | 'Soldiers'
    | 'Militarized Units'
    | 'Feral Creatures'
    | 'Pulse Automata'
    | "Cie'th"
    | 'Others';
  subcategory: string;
  name: string;
  variantLabel?: string;
  spoilerSafeName?: string;
  hp: string;
  staggerPoint: string;
  commonDrop: string;
  rareDrop: string;
  firstChapter: number;
  chapters: number[];
  locations: string[];
  missable: boolean;
  cutoffNote: string;
}

export interface AnalectEntry {
  id: string;
  numeral: string;
  title: string;
  acquisition: string;
  spoilerAcquisition?: string;
  linkedMissionNumber?: number;
  missable: boolean;
}

export interface SpoilerString {
  safe: string;
  real: string;
  isSpoiler?: boolean;
}

export interface ParadigmSetup {
  name: string;
  roles: RoleCode[];
  usage: string;
  isDefault?: boolean;
}

export interface BossQuickCard {
  weakness: string;
  immunity: string;
  reward: string;
  stagger: string;
  warning: string;
}

export interface BossEncounter {
  id: string;
  name: SpoilerString;
  location: string;
  weaknesses: string;
  staggerNotes: string;
  quickCard: BossQuickCard;
  recommendedParty: string;
  partyOrder?: string[];
  paradigms: ParadigmSetup[];
  strategy: string[];
  spoilerNotes?: string;
  dropsAndRewards?: string;
}

export type WalkthroughCalloutTone =
  | 'missable'
  | 'tactics'
  | 'crystarium'
  | 'shop'
  | 'intel'
  | 'achievement'
  | 'spoiler';

export type WalkthroughBlock =
  | {
      kind: 'prose';
      text: string;
      spoilerText?: string;
    }
  | {
      /** Inline Treasure Sphere pickup(s) placed at the exact spot the player reaches them */
      kind: 'pickup';
      sphereIds: string[];
      note?: string;
    }
  | {
      /** Inline Party, Role, Crystarium Stage, Equipment Handoff, Shop & Paradigm Deck prep card */
      kind: 'prep';
      title: string;
      partyOrder: string[];
      crystarium?: string[];
      equipment?: string[];
      shop?: string[];
      deck?: ParadigmSetup[];
    }
  | {
      /** Authored Pre-Fight Cie'th Stone Hunt Plan placed at the stone/decision BEFORE accepting or fighting */
      kind: 'hunt-plan';
      missionNumbers: readonly number[];
    }
  | {
      /** Inline Zone Encounter & Enemy Intel strip placed BEFORE the player fights the zone's enemies */
      kind: 'encounters';
      zoneLabel: string;
      scanRule: string;
      intelIds: string[];
      notes?: Record<string, string>;
      quickCard?: BossQuickCard;
    }
  | {
      /** Inline Boss / Trial card placed at the exact moment the fight occurs */
      kind: 'boss';
      bossId: string;
      intelIds?: string[];
      preFightCheck?: string[];
    }
  | {
      /** Inline Story Milestone / Achievement / Cross-View Jump placed at the exact completion beat */
      kind: 'milestone';
      checkpointIds: string[];
      linkedMissionNumbers?: number[];
      treasureRewards?: { id: string; name: string }[];
      linkedAchievementIds?: string[];
      linkedAnalectIds?: string[];
    }
  | {
      /** Live Point-of-No-Return Gate Check placed directly BEFORE a cutoff lift/door/party switch */
      kind: 'gate-check';
      title: string;
      trigger: string;
      access?: 'temporary' | 'changed';
      recovery?: RecoveryStatus;
      requiredSphereIds: string[];
      /** Conditional pickups guarded by this decision, even if their route directions appear afterward. */
      guardedSphereIds?: string[];
      /** Chapter departure can follow optional detours whose directions are printed later. */
      includeChapterPickups?: boolean;
      requiredIntelIds?: string[];
      requiredCheckpointIds?: string[];
      unequipReminder?: string;
    }
  | {
      kind: 'route-link';
      sectionId: string;
      anchorId?: string;
      label: string;
    }
  | {
      kind: 'callout';
      tone: WalkthroughCalloutTone;
      title: string;
      body: string;
      bullets?: string[];
      fold?: boolean;
    };

export interface WalkthroughAreaSection {
  id: string;
  chapterId: string;
  order: number;
  title: string;
  safeTitle?: string;
  party: string;
  partyReal?: string;
  cutoffWarning?: string;
  cutoffRecovery?: RecoveryStatus;
  optional?: boolean;
  narrative: WalkthroughBlock[];
}

export interface WalkthroughCheckpoint {
  id: string;
  label: string;
  detail: string;
  spoilerDetail?: string;
  tags: ScopeTag[];
  cutoffWarning?: string;
  linkedTreasureId?: string;
  linkedMissionNumber?: number;
  linkedAchievementId?: string;
}

export interface PointOfNoReturnBanner {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  recovery?: RecoveryStatus;
  title: string;
  when: string;
  consequence: string;
  checklistBeforeProceeding: string[];
}

export interface WalkthroughChapter {
  id: string;
  chapterNumber: number;
  safeTitle: string;
  realTitle: string;
  isTitleSpoiler?: boolean;
  regionSummary: string;
  revisitable: 'never' | 'partial' | 'always-post-ch11';
  revisitNote: string;
  crystariumCap?: string;
  leadPartySafe: string;
  leadPartyReal?: string;
  overview: string;
  spoilerContext?: string;
  ponrBanners: PointOfNoReturnBanner[];
  checkpoints: WalkthroughCheckpoint[];
  bosses: BossEncounter[];
}

export type CharacterId =
  | 'lightning'
  | 'sazh'
  | 'snow'
  | 'hope'
  | 'vanille'
  | 'fang';

export interface WeaponFamily {
  id: string;
  character: CharacterId;
  characterName: string;
  tier1Name: string;
  tier1Source: string;
  shopName: string;
  tier1Catalyst: string;
  tier1CatalystGil: number;
  tier1Rank: number;
  tier1PreStarLevel: number;
  tier1MaxLevel: number;
  tier1ExpToStar: number;
  tier1ComponentGil: number;
  tier1Recipe: string;
  tier2Name: string;
  tier2Catalyst: string;
  tier2Rank: number;
  tier2StartLevel: string;
  tier2PreStarLevel: number;
  tier2MaxLevel: number;
  tier2ExpFromPromote: number;
  tier2ComponentGil: number;
  tier2Recipe: string;
  tier3Name: string;
  tier3PreStarLevel: number;
  tier3MaxLevel: number;
  tier3ExpFromPromote: number;
  tier3ComponentGil: number;
  dismantleTrapYield: 0 | 1 | 2 | 3;
  specialProperty: string;
  synthesisGroup: string;
  trapSeverity: TrapSeverity;
  notes: string;
}

export interface AccessoryTierEntry {
  id: string;
  name: string;
  catalystToNext?: string;
  catalystGil?: number;
  source: string;
  buyableShop?: string;
  rank: number;
  preStarLevel: number;
  maxLevel: number;
  canAcquireAtLv1: boolean;
  hasDismantleUse?: boolean;
  promotesToStar?: boolean;
  expFromLv1: number;
  componentGilFromLv1: number;
  recipeFromLv1: string;
  promotedFromName?: string;
  expFromPromote?: number;
  componentGilFromPromote?: number;
  recipeFromPromote?: string;
}

export interface AccessoryChain {
  id: string;
  category:
    | 'Elemental Rings'
    | 'Elemental Charms'
    | 'Status Resistance'
    | 'Physical & Magic Defense'
    | 'Stat Boosters'
    | 'ATB & Battle Utility'
    | 'Catalogs & Growth'
    | 'Special & Synthesis';
  tiers: AccessoryTierEntry[];
  trapSeverity: TrapSeverity;
  trapWarning?: string;
  dismantleNote?: string;
  tags: ScopeTag[];
}

export interface CatalystInfo {
  id: string;
  name: string;
  shopPrice?: string;
  shopUnlockedBy?: string;
  bestFarmSource: string;
  usedFor: string;
}

export interface BhaktiPartEntry {
  id: string;
  name: string;
  location: string;
  note: string;
}

export interface CiethMission {
  number: number;
  id: string;
  title: string;
  rank: 'D' | 'C' | 'B' | 'A';
  stoneLocation: string;
  targetName: SpoilerString;
  targetLocation: string;
  unlockCondition: string;
  firstReward: string;
  secondaryReward: string;
  isWaystone: boolean;
  isTitansTrial: boolean;
  titansTier?: string;
  tags: ScopeTag[];
  fiveStarTips: string;
}

export interface MissionRoutePhase {
  id: string;
  phaseNumber: number;
  title: string;
  summary: string;
  missionNumbers: readonly number[];
}

export interface AchievementEntry {
  id: string;
  name: string;
  grade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  xboxGamerscore?: number;
  platforms: ('PS3' | 'Xbox' | 'Steam')[];
  category: 'Story' | 'Missions' | 'Treasure & Growth' | 'Combat';
  conditionSafe: string;
  conditionReal?: string;
  isMissable: boolean;
  missableReason?: string;
  guideTip: string;
  tags: ScopeTag[];
}

export interface GuidePreferences {
  spoilerSafe: boolean;
  theme: 'dark' | 'light';
  platform?: GuidePlatform;
  reviewedCutoffs?: string[];
  activeChapterId: string;
  bookmarkedSectionId?: string;
  hideCompleted: boolean;
  activeScopes: ScopeTag[];
}

export interface GuidePersistedState {
  checked: Record<string, true>;
  notes: Record<string, string>;
  preferences: GuidePreferences;
}

export type SyncStatus =
  | 'local-only'
  | 'signed-out'
  | 'loading-cloud'
  | 'saving'
  | 'saved'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  local: GuidePersistedState;
  cloud: GuidePersistedState;
  merged: GuidePersistedState;
  base?: GuidePersistedState | null;
  reason?: 'initial-load' | 'concurrent-write';
  localOnlyKeys: string[];
  cloudOnlyKeys: string[];
  differingNoteKeys: string[];
}

export interface SearchResultItem {
  id: string;
  kind:
    | 'chapter'
    | 'checkpoint'
    | 'sphere'
    | 'missable'
    | 'weapon'
    | 'accessory'
    | 'item'
    | 'mission'
    | 'intel'
    | 'analect'
    | 'boss'
    | 'achievement'
    | 'mechanic';
  title: string;
  titleLower: string;
  subtitle: string;
  isMissable?: boolean;
  targetView: ActiveView;
  targetChapterId?: string;
  targetSubTab?: 'accessories' | 'weapons' | 'catalysts';
  targetItemsTab?: 'components' | 'consumables' | 'weapons' | 'accessories' | 'key-items' | 'shops';
  targetAnchorId?: string;
  keywords: string;
}
