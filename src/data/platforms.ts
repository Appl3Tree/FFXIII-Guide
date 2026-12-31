import type { ScopeTag } from '../types/guide';

export interface PlatformEditionEntry {
  id: string;
  edition: string;
  easyMode: string;
  audioOptions: string;
  achievementSet: string;
  resolutionAndMedia: string;
  technicalNotes: string;
  tags: ScopeTag[];
}

export interface FarmingStep {
  step: number;
  id: string;
  title: string;
  safeTarget: string;
  realTarget: string;
  whenToFarm: string;
  difficultySetting: string;
  baseDrops: string;
  recommendedCatalog: string;
  strategyNotes: string;
}

export const PLATFORM_MATRIX: PlatformEditionEntry[] = [
  {
    id: 'plat-ps3-west',
    edition: 'PlayStation 3 (Original Western Release)',
    easyMode: 'No — Normal difficulty only in Western retail release.',
    audioOptions: 'English voice track only (Western discs).',
    achievementSet: '36 Trophies (35 shared + Ultimate Hero Platinum).',
    resolutionAndMedia:
      'Native 1280×720 (720p) gameplay (upscalable to 1080p) with uncompressed Blu-ray 1080p prerendered FMVs.',
    technicalNotes:
      'Reference console baseline; zero gameplay or Treasure Hunter item differences vs. other releases.',
    tags: ['base', 'platform-specific'],
  },
  {
    id: 'plat-ps3-jp-patched',
    edition: 'PlayStation 3 (Japanese Release, Patched)',
    easyMode: 'Yes — added via post-launch Japanese title update; toggleable anytime in Settings.',
    audioOptions: 'Japanese voice track (Asian-region releases vary in subtitle languages).',
    achievementSet: '36 Trophies (35 shared + Ultimate Hero Platinum).',
    resolutionAndMedia: 'Native 720p gameplay with Blu-ray 1080p FMVs.',
    technicalNotes:
      'Note that Easy Mode from this Japanese patch was never patched into Western retail PS3 copies.',
    tags: ['base', 'platform-specific'],
  },
  {
    id: 'plat-xbox360-west',
    edition: 'Xbox 360 (Original Western Release)',
    easyMode: 'No — Normal difficulty only (Japanese Ultimate Hits International added Easy Mode).',
    audioOptions: 'English voice track only in Western release.',
    achievementSet: '35 Achievements (1,000 Gamerscore; unlocks Serah GamerPic at 100%).',
    resolutionAndMedia:
      'Ships on 3 DVDs; original internal render resolution is 1024×576 with compressed Bink video FMVs.',
    technicalNotes:
      'Same save and achievement ID shared seamlessly when played on Xbox One / Series X|S.',
    tags: ['base', 'platform-specific'],
  },
  {
    id: 'plat-xbox-bc',
    edition: 'Xbox One / Xbox Series X|S (Backward Compatibility)',
    easyMode:
      'Follows disc/digital region — standard Western 360 license remains Normal-only (no Easy Mode).',
    audioOptions: 'Follows installed 360 region license (English on Western copies).',
    achievementSet: '35 Achievements (1,000G shared Xbox 360 list).',
    resolutionAndMedia:
      'Xbox One X / Series X Enhanced renders at native 3072×1728 (1728p — a 9× pixel count boost over 360, output-scaled for 4K displays, NOT native 3840×2160) plus upgraded 720p FMV assets across Xbox One & Series consoles.',
    technicalNotes:
      'Rock-solid 30 FPS performance and dramatically cleaner image/video quality than original 360 hardware.',
    tags: ['base', 'platform-specific'],
  },
  {
    id: 'plat-steam-pc',
    edition: 'Steam PC (2014 Port)',
    easyMode: 'Yes — Normal and Easy freely switchable anytime in Settings.',
    audioOptions:
      'Dual Audio (English or Japanese voice-over selectable in NA/EU builds; Asian Steam sub-region is JP-voice only).',
    achievementSet: '35 Steam Achievements.',
    resolutionAndMedia:
      'Arbitrary gameplay resolutions (added Dec 2014 patch) and up to 60 FPS; prerendered FMVs are 720p.',
    technicalNotes:
      'Unmodded port suffers from aggressive frame-pacing locks, controller-polling stutter, and >720p UI scaling quirks. Consider installing FF13NovaFix (Steam-only; do NOT combine with legacy FF13Fix).',
    tags: ['base', 'platform-specific'],
  },
  {
    id: 'plat-ms-store-pc',
    edition: 'Microsoft Store / Xbox App on PC (2021 Build)',
    easyMode: 'Yes — Normal and Easy switchable in Settings.',
    audioOptions: 'Region-dependent PC licensing (check store region before assuming dual audio).',
    achievementSet: '35 Xbox for Windows Achievements (1,000G separate Windows list).',
    resolutionAndMedia: 'Arbitrary gameplay resolutions and 60 FPS support; 720p FMVs.',
    technicalNotes:
      'Uses an updated 2021 launcher/executable that mitigates several original Steam stutters natively, though UWP/packaged restrictions prevent Steam-only DLL mods like FF13NovaFix.',
    tags: ['base', 'platform-specific'],
  },
];

export const FARMING_ROUTES: FarmingStep[] = [
  {
    step: 1,
    id: 'farm-step-01-ingots',
    title: 'Phase 1: Platinum Ingot Gil Farm (BEFORE Completing Missions 56–62)',
    safeTarget: 'Giant Steppe Oretoises (before completing the 7-stone Circle)',
    realTarget:
      'Adamantoise / Adamantortoise on Archylte Steppe (or Eden Leviathan Plaza Adamantoise)',
    whenToFarm:
      'Postgame Stage 10 with Growth Egg (M55), BEFORE completing the 7th Cie\'th Stone Circle mission (M56–62).',
    difficultySetting:
      'Easy Mode ON (PC / JP patched) when strictly farming common Platinum Ingots (150,000 gil each); Normal Mode if simultaneously hoping for 1% base / 5% five-star rare Trapezohedron drops.',
    baseDrops: 'Common: Platinum Ingot (25% base) | Rare: Trapezohedron (1% base)',
    recommendedCatalog:
      'Collector Catalog for Platinum Ingots (do NOT stack Connoisseur Catalog on Easy Mode; on Normal Mode, rare rolls evaluate BEFORE common rolls).',
    strategyNotes:
      'Finishing all seven Circle missions (56–62 in any order) permanently replaces nearly every Steppe Adamantoise/Adamantortoise with Long Gui and Shaolong Gui (leaving one roaming Steppe Adamantoise, Eden’s Leviathan Plaza Adamantoise, and repeatable Missions 33 and 63). Bank 3–5 million gil on the easier turtles first.',
  },
  {
    step: 2,
    id: 'farm-step-02-circle-transition',
    title: 'Phase 2: Clear the Cie\'th Stone Circle (Missions 56–62)',
    safeTarget: 'Complete all 7 Eastern Tors Circle stones when ready for apex drops',
    realTarget:
      'Complete all 7 distinct Circle missions (56–62 in any order; Mission 62 against two Raktavijas is commonly saved for last)',
    whenToFarm:
      'Once your primary weapons/accessories are leveled and Gil reserves are comfortable.',
    difficultySetting: 'Normal Mode recommended for Mission rewards and subsequent rare-drop hunts.',
    baseDrops: 'Unlocks Genji Glove #2 (Mission 62) and spawns Shaolong Gui + Long Gui on the Steppe.',
    recommendedCatalog: 'Equip Witch\'s Bracelets / Royal Armlets / Imperial Armlets for Mission 62.',
    strategyNotes:
      'Note: PSNProfiles\' older guide mistakenly cites Mission 53 as the Steppe replacement trigger — the true irreversible trigger is completing all seven Circle missions (56–62).',
  },
  {
    step: 3,
    id: 'farm-step-03-dark-matter',
    title: 'Phase 3: Dark Matter Farm (5 Required Total)',
    safeTarget: 'Mid-sized apex post-Circle Steppe turtle',
    realTarget: 'Shaolong Gui (Archylte Steppe, post-Missions 56–62)',
    whenToFarm:
      'After spawning Gui variants; you need exactly 5 Dark Matters for Treasure Hunter (Wurtzite Bangle, Kaiser Knuckles, Magistral Crest, Imperial Armlet if not dropped, Super Ribbon, Betelgeuse Customs — Imperial Armlet drops free from Ch. 13 Tiamat Eliminator, leaving 5 needed!).',
    difficultySetting:
      'MUST play on Normal Mode! Easy Mode suppresses/prevents rare drops.',
    baseDrops: 'Common: Gold Nugget (25% base, sells for 60,000 gil) | Rare: Dark Matter (5% base → 25% at 5-Star → 27.5% with Connoisseur Catalog)',
    recommendedCatalog: 'Connoisseur Catalog (equip on any active party member; multiple copies do NOT stack).',
    strategyNotes:
      'Inflict Slow, Deprotect, Deshell, Imperil, and Daze cycles with Fang/Lightning/Hope to beat Shaolong Gui in ~90s without buying 840,000-gil Dark Matters from R&D Depot.',
  },
  {
    step: 4,
    id: 'farm-step-04-trapezohedron',
    title: 'Phase 4: Trapezohedron Farm & 1→3 Dismantle Multiplication (6 Required Minimum)',
    safeTarget: 'Apex Steppe turtle OR deterministic Tier-3 weapon dismantle loop',
    realTarget:
      'Long Gui (5% base rare drop) OR max-and-dismantle Fang\'s Kain\'s Lance / Vanille\'s Nirvana',
    whenToFarm: 'Final step for the 6 shared Tier-3 ultimate weapons.',
    difficultySetting: 'MUST play on Normal Mode for Long Gui / Adamantoise Trapezohedron drops.',
    baseDrops: 'Long Gui — Common: Platinum Ingot (25% base) | Rare: Trapezohedron (5% base → 25% at 5-Star)',
    recommendedCatalog: 'Connoisseur Catalog + 5-Star battle rating.',
    strategyNotes:
      'Deterministic 1→3 Shortcut: Once you have JUST ONE Trapezohedron (or dismantle one ★ Genji Glove if desperate), upgrade any of the 9 verified lines to Tier-3★ (Lv. 100) and dismantle it for THREE Trapezohedra + 36× Moonblossom Seed: Fang’s Kain’s Lance★ from Dragoon Lance, Gae Bolg, Pandoran Spear, Punisher, or Shamanic Spear; or Vanille’s Nirvana★ from Belladonna Wand, Healer’s Staff, Mistilteinn, or Tigerclaw. CRITICAL WARNING: Kain’s Lance★ from Taming Pole and Nirvana★ from Heavenly Axis yield ZERO Trapezohedra (5× Platinum Ingot instead)!',
  },
  {
    step: 5,
    id: 'farm-step-05-scarletite',
    title: 'Phase 5: Scarletite & Perfume Farm',
    safeTarget: 'Late-game Chapter 12/13 humanoid cie\'th groups',
    realTarget: 'Sacrifice groups in Edenhall (via Ch. 13 Eden portal) or Orphan\'s Cradle',
    whenToFarm: 'Whenever short on Scarletite (otherwise 100,000 gil at The Motherlode) or Gil.',
    difficultySetting:
      'Normal Mode for Scarletite rare drops (25% at 5-Star); Easy Mode if purely farming common Perfume (12,500 gil each).',
    baseDrops: 'Common: Perfume (25% base) | Rare: Scarletite (5% base → 25% at 5-Star)',
    recommendedCatalog: 'Connoisseur Catalog (Normal) for Scarletite; Collector Catalog (Easy) for Perfume.',
    strategyNotes:
      'Open with Quake or Ruinga/Firaga blitzes for sub-15-second 5-Star clears right beside a Save Station.',
  },
];

export const EASY_MODE_RULES = {
  summary:
    'Easy Mode (available on Steam PC, Microsoft Store PC, patched JP PS3, and JP Xbox 360 International) can be toggled anytime in Settings with zero achievement penalty, but radically alters drop tables.',
  useEasyFor: [
    'Common item spoils — especially Platinum Ingots (150,000 gil) from Adamantoises/Adamantortoises paired with a Collector Catalog.',
    'Faster chain-gauge filling (2× chain gain on unstaggered foes) during non-drop story or mission clears.',
  ],
  useNormalFor: [
    'ALL rare item drops: Trapezohedron, Dark Matter, Scarletite, Ribbon, Tetradic Tiara. Easy Mode makes rare drops effectively zero / unavailable.',
    'Shroud farming note: Shrouds (Fortisol, Aegisol, Deceptisol, Ethersol) roll on a separate per-battle table unaffected by Easy Mode or item catalogs; lower star ratings increase Shroud odds.',
  ],
} as const;

export const ZERO_DLC_CLARIFICATION = {
  hasDlc: false,
  title: 'Zero Story or Achievement DLC Exists for Final Fantasy XIII',
  detail:
    'Planned downloadable content for Final Fantasy XIII (such as the Seventh Ark concept) was cancelled prior to release. Unlike Final Fantasy XIII-2 and Lightning Returns, FFXIII has zero paid DLC, zero costume packs, and zero DLC trophies/achievements on any platform.',
} as const;
