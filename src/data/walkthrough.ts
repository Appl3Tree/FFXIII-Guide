import type { WalkthroughChapter } from '../types/guide';

export const WALKTHROUGH_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'ch-01',
    chapterNumber: 1,
    safeTitle: 'The Rail Escape',
    realTitle: 'The Hanging Edge',
    isTitleSpoiler: false,
    regionSummary: 'Elevated transit railway and Purge barricade.',
    revisitable: 'never',
    revisitNote: 'Permanently sealed upon finishing Chapter 1.',
    crystariumCap: 'None (Crystarium opens in Chapter 3)',
    leadPartySafe: 'Rotating opening groups (Lightning/Sazh, Snow & allies, Hope/Vanille)',
    overview:
      'Linear opening chapter introducing ATB combat and field Treasure Spheres. Grab every sphere along the bridge and Snow’s barricade before boarding the hoverbike.',
    ponrBanners: [
      {
        id: 'ponr-ch01',
        severity: 'critical',
        title: 'Last Chance — Chapter 1 One-Way Area',
        when: 'Riding Snow’s hoverbike and ending the chapter',
        consequence: 'All Chapter 1 spheres and encounters become permanently inaccessible.',
        checklistBeforeProceeding: [
          'Open every Treasure Sphere along the train wreck and broken viaduct.',
          'Collect the Power Circle sphere during Snow’s segment (buyable much later, saves early gil).',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch01-cp-01',
        label: 'Collect Iron Bangle & early Potion spheres (Lightning/Sazh)',
        detail:
          'Check every side alcove along the burning viaduct before advancing past the barricades. Equip the Iron Bangle immediately.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Leaving the viaduct at the end of Lightning’s opening sequence.',
      },
      {
        id: 'ch01-cp-02',
        label: 'Defeat Manasvin Warmech (Instrument of Fate)',
        detail:
          'Use Blitz/Attack combos and heal with Potions during Wave Cannon wind-ups. Unlocks your first story trophy/achievement mid-Chapter 1.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-fate',
      },
      {
        id: 'ch01-cp-03',
        label: 'Collect Power Circle & Gil spheres before Snow’s hoverbike',
        detail:
          'Sweep the far side of the plaza before interacting with the hoverbike. Power Circle is a closed-area sphere (later buyable in Up in Arms, so not a fatal Trophy lock, but worth grabbing free).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Mounting the hoverbike seals Snow’s plaza permanently.',
        linkedTreasureId: 'snow-power-circle',
      },
      {
        id: 'ch01-cp-04',
        label: 'Complete Chapter 1 (Instrument of Dissent)',
        detail: 'Finish the rail escape sequence to enter Chapter 2 and unlock Instrument of Dissent.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-dissent',
      },
    ],
    bosses: [
      {
        id: 'boss-ch01-manasvin',
        name: { safe: 'Manasvin Warmech', real: 'Manasvin Warmech', isSpoiler: false },
        location: 'Hanging Edge Viaduct',
        weaknesses: 'Tutorial encounter — standard physical/Blitz pressure; heal after Wave Cannon.',
        staggerNotes: 'Build chain steadily with Lightning and Sazh; Potions heal the whole party.',
        recommendedParty: 'Lightning / Sazh (Fixed)',
        paradigms: [],
        strategy: [
          'Use Auto-Battle / Attack combos and keep HP above 50% with Potions.',
          'Save Blitz when small troopers accompany mechs.',
        ],
        dropsAndRewards: 'Story progression',
      },
    ],
  },
  {
    id: 'ch-02',
    chapterNumber: 2,
    safeTitle: 'Into the Ruins',
    realTitle: 'The Pulse Vestige',
    isTitleSpoiler: true,
    regionSummary: 'Ancient monolith interior with shifting crystal walkways.',
    revisitable: 'never',
    revisitNote: 'Permanently sealed immediately after the chapter boss.',
    crystariumCap: 'None (Crystarium opens at start of Chapter 3)',
    leadPartySafe: 'Sequential pairs converging into a 3-member finale team',
    overview:
      'Navigate the ruins across split groups. Grab the Gladius sphere for Lightning and keep Potions stocked for the chapter finale boss, whose common drop is an early Doctor’s Code.',
    spoilerContext: 'Inside the Pulse Vestige, the party confronts the Pulse fal’Cie Anima and becomes l’Cie.',
    ponrBanners: [
      {
        id: 'ponr-ch02',
        severity: 'critical',
        title: 'Last Chance — Chapter 2 One-Way Ruins',
        when: 'Entering the final inner sanctum boss fight',
        consequence: 'The entire Chapter 2 structure is permanently sealed after victory.',
        checklistBeforeProceeding: [
          'Loot Gladius (Lightning weapon) and Phoenix Down / Fortisol spheres on side paths.',
          'Keep Doctor’s Code dropped by the chapter boss — NEVER sell it.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch02-cp-01',
        label: 'Loot Power Wristband & Gladius Treasure Spheres',
        detail:
          'Check every branch walkway in the upper chambers before activating the elevator. Gladius gives Lightning high early Strength.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Ascending to the final sanctum boss.',
        linkedTreasureId: 'lightning-gladius',
      },
      {
        id: 'ch02-cp-02',
        label: 'Defeat Chapter 2 Boss & retain Doctor’s Code drop',
        detail:
          'Destroy both Manipulators first so the core becomes chainable. Common drop is Doctor’s Code (only 3 finite copies in the entire game — never sell it!).',
        spoilerDetail: 'Boss: fal’Cie Anima (Right & Left Manipulators must fall first).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Do NOT sell Doctor’s Code after obtaining it.',
        linkedTreasureId: 'acc-doctors-code',
      },
      {
        id: 'ch02-cp-03',
        label: 'Complete Chapter 2 (Instrument of Tragedy)',
        detail: 'Unlocks Chapter 3 and the Crystarium / Paradigm systems.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-tragedy',
      },
    ],
    bosses: [
      {
        id: 'boss-ch02-anima',
        name: { safe: 'Chapter 2 Sanctum Core', real: 'Anima', isSpoiler: true },
        location: 'Inner Sanctum',
        weaknesses: 'No elemental weaknesses; Manipulators shield the core from chain building.',
        staggerNotes: 'Core cannot be effectively chained while Right/Left Manipulators stand.',
        recommendedParty: 'Lightning / Sazh / Snow (Fixed)',
        paradigms: [],
        strategy: [
          'Focus-fire Right Manipulator, then Left Manipulator.',
          'Unleash full chains on the exposed core and heal with Potions when Manipulators regenerate.',
        ],
        dropsAndRewards: 'Doctor’s Code (Common drop — keep for Treasure Hunter!)',
      },
    ],
  },
  {
    id: 'ch-03',
    chapterNumber: 3,
    safeTitle: 'Frozen Passage',
    realTitle: 'Lake Bresha',
    isTitleSpoiler: false,
    regionSummary: 'Crystallized lakebed and frozen ruins.',
    revisitable: 'never',
    revisitNote: 'Permanently sealed upon defeating the Chapter 3 end boss.',
    crystariumCap: 'Stage 1 at chapter start → Stage 2 unlocked after Chapter 3 end boss',
    leadPartySafe: 'Lightning / Snow / Vanille, then Lightning / Sazh / Vanille; Snow solo trial',
    overview:
      'Paradigms, Crystarium (Stage 1), and Libra unlock here! Begin scanning every new enemy with Libra/Librascope for Loremaster (100 full entries) and 100% Enemy Intel. Grab the first Spark Ring in Forgotten Commons.',
    ponrBanners: [
      {
        id: 'ponr-ch03',
        severity: 'critical',
        title: 'Last Chance — Chapter 3 Frozen Lakebed',
        when: 'Climbing the stairs into the final Chapter 3 boss encounter',
        consequence: 'Lake Bresha and its Spark Ring / early weapon spheres close permanently.',
        checklistBeforeProceeding: [
          'Open the Spark Ring sphere in Forgotten Commons (NEVER sell Elemental Rings!).',
          'Collect Pearlwing Staff (Vanille) and Deneb Duellers (Sazh) spheres.',
          'Use Libra on every new enemy species and boss.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch03-cp-01',
        label: 'Activate Crystarium Stage 1 & begin Libra scanning',
        detail:
          'Spend CP in primary roles (COM/RAV/MED) and use Libra once per new enemy family so AI allies exploit weaknesses automatically.',
        tags: ['base'],
      },
      {
        id: 'ch03-cp-02',
        label: 'Loot Spark Ring in Forgotten Commons (Treasure Hunter Protection)',
        detail:
          'Located off the side ruin path in Forgotten Commons. No elemental ring is sold in shops — keep this Spark Ring safe for upgrading to Fulmen → Raijin Ring (backup recovery exists via ★ Lightning Charm dismantle, but keeping this sphere saves major hassle).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Leaving Lake Bresha after the Chapter 3 boss seals Forgotten Commons permanently.',
        linkedTreasureId: 'acc-spark-ring',
      },
      {
        id: 'ch03-cp-03',
        label: 'Loot Pearlwing Staff, Deneb Duellers & Magician’s Mark spheres',
        detail: 'Explore side terraces around the frozen waterworks before triggering the end-boss stairs.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Triggering the Chapter 3 boss stairs.',
      },
      {
        id: 'ch03-cp-04',
        label: 'Clear Chapter 3 Boss & Snow’s Trial (Unlocks Stage 2 & Instrument of Flight)',
        detail:
          'Defeat the winged mech (weak to Wind, Stagger removes phase-2 barrier) to unlock Crystarium Stage 2 immediately, then pass Snow’s defensive Gestalt trial.',
        spoilerDetail: 'Boss: Garuda Interceptor. Trial: Shiva Sisters (Nix & Stiria).',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-flight',
      },
    ],
    bosses: [
      {
        id: 'boss-ch03-garuda',
        name: { safe: 'Chapter 3 Winged Mech', real: 'Garuda Interceptor', isSpoiler: true },
        location: 'Lake Bresha Ruins',
        weaknesses: 'Weak to Wind; immune to Earth.',
        staggerNotes: 'Staggering removes its Phase 2 barrier cleanly.',
        recommendedParty: 'Lightning / Sazh / Vanille (Fixed)',
        paradigms: [
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Fast stagger build' },
          { name: 'Diversity', roles: ['COM', 'RAV', 'MED'], usage: 'Sustain while keeping chain alive' },
        ],
        strategy: [
          'Open with Libra so Ravagers spam Aero.',
          'Shift to Diversity after Hellstorm Bolt, then finish stagger in Relentless Assault.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 2',
      },
      {
        id: 'boss-ch03-shiva',
        name: { safe: 'Snow’s Gestalt Trial', real: 'Shiva Sisters (Nix & Stiria)', isSpoiler: true },
        location: 'Lake Bresha Crystallized Basin',
        weaknesses: 'Won by filling the Gestalt Gauge — NOT by reducing HP to zero.',
        staggerNotes: 'Yields to Sentinel defense (Steelguard) and enduring attacks.',
        recommendedParty: 'Snow (Solo)',
        paradigms: [],
        strategy: [
          'Stay in Sentinel and queue Steelguard through the attacker’s combos.',
          'Press Square/X (Gestalt) the instant the gauge fills.',
        ],
        dropsAndRewards: 'Snow’s Eidolon unlocked',
      },
    ],
  },
  {
    id: 'ch-04',
    chapterNumber: 4,
    safeTitle: 'The Scraplands',
    realTitle: 'The Vile Peaks',
    isTitleSpoiler: false,
    regionSummary: 'Industrial junkyard cliffs and salvage processing lanes.',
    revisitable: 'never',
    revisitNote: 'Permanently sealed when walking toward the blue sky after Scrap Processing.',
    crystariumCap: 'Stage 3 unlocked mid-chapter after defeating the Chapter 4 mid-boss',
    leadPartySafe: 'Alternating Sazh/Vanille and Lightning/Hope pairs',
    overview:
      'Huge missable alert chapter: two Ember Rings, Spark Ring spheres, AND a missable Datalog enemy (Targeting Beacon summoned by Uhlan in Scavenger’s Trail). Do not kill Uhlans too fast before letting one summon a Targeting Beacon!',
    ponrBanners: [
      {
        id: 'ponr-ch04',
        severity: 'critical',
        title: 'Last Chance — Chapter 4 Scraplands & Targeting Beacon Intel',
        when: 'Walking toward the blue sky exit after Scrap Processing',
        consequence: 'All Vile Peaks spheres (Ember Rings, Spark Ring, Ninurta) close permanently.',
        checklistBeforeProceeding: [
          'Loot Ember Ring in Devastated Dreams AND Scrap Processing (NEVER sell!).',
          'Loot Spark Ring in Scavenger’s Trail (plus Pulse Armament bonus) and Ninurta.',
          'Let an Uhlan summon a Targeting Beacon in Scavenger’s Trail and scan it with Libra for 100% Enemy Intel.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch04-cp-01',
        label: 'Loot Ember Ring (Devastated Dreams) & Ninurta sphere',
        detail:
          'Check every side salvage ramp during Hope/Lightning’s climb. Keep the Ember Ring safely for Blaze → Salamandrine Ring.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Leaving Vile Peaks seals Devastated Dreams permanently.',
        linkedTreasureId: 'acc-ember-ring',
      },
      {
        id: 'ch04-cp-02',
        label: 'Defeat Chapter 4 Mid-Boss (Unlocks Crystarium Stage 3)',
        detail:
          'Debuff with Vanille (Deprotect/Deshell) and buff with Sazh (Synergist), then chain through Stagger.',
        spoilerDetail: 'Mid-Boss: Dreadnought.',
        tags: ['base'],
      },
      {
        id: 'ch04-cp-03',
        label: 'Scan summoned Targeting Beacon (100% Enemy Intel) & loot Spark Ring',
        detail:
          'In Scavenger’s Trail, stall an Uhlan briefly until it calls a Targeting Beacon, then cast Libra (one more chance exists in Ch. 12 Skywalk via Bulwarker). Also grab the Spark Ring sphere nearby.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Leaving Scavenger’s Trail / finishing Chapter 4.',
        linkedTreasureId: 'acc-spark-ring',
      },
      {
        id: 'ch04-cp-04',
        label: 'Loot 2nd Ember Ring (Scrap Processing) & clear Lightning’s Trial (Instrument of Vengeance)',
        detail:
          'Check the Scrap Processing side platform for a second Ember Ring before the blue-sky exit. For Lightning’s trial, open with Symbiosis (SYN/MED) to heal wounded allies and build chain.',
        spoilerDetail: 'Trial: Odin.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Walking toward the blue sky ends Chapter 4 permanently.',
        linkedAchievementId: 'ach-instrument-of-vengeance',
      },
    ],
    bosses: [
      {
        id: 'boss-ch04-dreadnought',
        name: { safe: 'Chapter 4 Heavy Walker', real: 'Dreadnought', isSpoiler: true },
        location: 'Vile Peaks Salvage Yard',
        weaknesses: 'No elemental weaknesses; vulnerable to Deprotect and Deshell.',
        staggerNotes: 'Sazh SYN buffs + Vanille SAB debuffs double stagger output.',
        recommendedParty: 'Sazh / Vanille (Fixed)',
        paradigms: [
          { name: 'Tide Turner / Undermine', roles: ['SYN', 'SAB', 'MED'], usage: 'Apply buffs & debuffs first' },
        ],
        strategy: [
          'Open with Synergist + Saboteur, heal after Steam Clean, then burn during Stagger.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 3',
      },
      {
        id: 'boss-ch04-odin',
        name: { safe: 'Lightning’s Gestalt Trial', real: 'Odin', isSpoiler: true },
        location: 'Vile Peaks Ravine',
        weaknesses: 'Gestalt Gauge yields to healing wounded allies and building chain.',
        staggerNotes: 'Start in MED/SYN (Symbiosis) to survive Ullr’s Shield & Razor Gale.',
        recommendedParty: 'Lightning / Hope (Fixed)',
        paradigms: [],
        strategy: [
          'Heal immediately on turn 1 while Hope casts Protect/Shell.',
          'Swap to RAV/RAV (Dualcasting) between the trial boss’s combos to top off Gestalt quickly.',
        ],
        dropsAndRewards: 'Lightning’s Eidolon unlocked',
      },
    ],
  },
  {
    id: 'ch-05',
    chapterNumber: 5,
    safeTitle: 'The Research Wilds',
    realTitle: 'The Gapra Whitewood',
    isTitleSpoiler: false,
    regionSummary: 'Bioweapon forest testing corridors.',
    revisitable: 'never',
    revisitNote: 'Facility lifts seal prior zones; chapter completion seals the entire forest.',
    crystariumCap: 'Stage 4 unlocked after Chapter 5 end boss',
    leadPartySafe: 'Lightning / Hope (2-member party)',
    overview:
      'Collect Edged Carbine and Hawkeye spheres (Hope’s top Magic boomerang!), and make sure to Libra-scan the missable Corps Marksman and Milvus Velocycle in Bioweapons Maintenance before taking the final lift.',
    ponrBanners: [
      {
        id: 'ponr-ch05',
        severity: 'critical',
        title: 'Last Chance — Chapter 5 Research Wilds & Missable Intel',
        when: 'Taking the final lift up to the Chapter 5 boss',
        consequence: 'All prior Gapra Whitewood corridors and unique enemy scans close permanently.',
        checklistBeforeProceeding: [
          'Scan Corps Marksman and Milvus Velocycle in Bioweapons Maintenance with Libra.',
          'Grab Edged Carbine (Lightning), Hawkeye (Hope), and Magician’s Mark spheres.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch05-cp-01',
        label: 'Loot Edged Carbine & Hawkeye Treasure Spheres',
        detail: 'Check side forest clearings before crossing each security bridge. Hawkeye gives Hope his highest raw Magic.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Riding the maintenance lifts forward seals prior sections.',
        linkedTreasureId: 'hope-hawkeye',
      },
      {
        id: 'ch05-cp-02',
        label: 'Scan Corps Marksman & Milvus Velocycle (100% Enemy Intel)',
        detail:
          'Inside Bioweapons Maintenance, cast Libra on both Corps Marksman and Milvus Velocycle before riding the final lift.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Taking the final lift to the Chapter 5 end boss.',
      },
      {
        id: 'ch05-cp-03',
        label: 'Defeat Chapter 5 End Boss (Unlocks Stage 4 & Instrument of Survival)',
        detail:
          'Boss shifts its elemental affinity mid-fight and absorbs its active element! Cast Libra and switch away from absorbed spells.',
        spoilerDetail: 'Boss: Aster Protoflorian.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-survival',
      },
    ],
    bosses: [
      {
        id: 'boss-ch05-aster',
        name: { safe: 'Chapter 5 Bio-Specimen', real: 'Aster Protoflorian', isSpoiler: true },
        location: 'Bioweapons Upper Arena',
        weaknesses: 'Halves all elements normally, shifts elemental state via Exoprotoplasm.',
        staggerNotes: 'Use Libra so AI avoids healing it; Hope’s Bar-spells reduce incoming AoE.',
        recommendedParty: 'Lightning / Hope (Fixed)',
        paradigms: [],
        strategy: [
          'Open with SYN/MED (Protect/Shell + Veil), then swap between Slash & Burn (COM/RAV) and Dualcasting (RAV/RAV).',
          'Heal immediately after Seedburst.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 4',
      },
    ],
  },
  {
    id: 'ch-06',
    chapterNumber: 6,
    safeTitle: 'Sunlit Waters',
    realTitle: 'The Sunleth Waterscape',
    isTitleSpoiler: false,
    regionSummary: 'Lush weather-controlled forest sanctuary.',
    revisitable: 'never',
    revisitNote: 'Permanently sealed upon defeating the twin Chapter 6 bosses.',
    crystariumCap: 'Stage 5 unlocked after Chapter 6 twin bosses',
    leadPartySafe: 'Sazh / Vanille (2-member party)',
    overview:
      'Critical Treasure Hunter & Enemy Intel chapter! Grab both the Aqua Ring (Rain-spotted Vale) and the guaranteed early Doctor’s Code (Sun-dappled Trail side path), AND toggle weather switches to scan all 6 Sunleth-exclusive enemies.',
    ponrBanners: [
      {
        id: 'ponr-ch06',
        severity: 'critical',
        title: 'Last Chance — Aqua Ring, Doctor’s Code & 6 Exclusive Enemies',
        when: 'Triggering the twin end-boss fight at the end of Sunleth',
        consequence: 'All 6 Sunleth-exclusive Enemy Intel entries and its spheres vanish permanently.',
        checklistBeforeProceeding: [
          'Loot Aqua Ring in Rain-spotted Vale (keep safe for Riptide → Nereid Ring!).',
          'Loot Doctor’s Code on the Sun-dappled Trail side path after the Gremlins.',
          'Toggle weather orbs to encounter & Libra-scan: Flandragora, Hedge Frog, Scalebeast, Mud Frog, Garchimacera, Wyvern.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch06-cp-01',
        label: 'Loot Doctor’s Code (Sun-dappled Trail) & Belladonna Wand',
        detail:
          'Take the optional side path after the Gremlins on Sun-dappled Trail for Doctor’s Code (one of only 3 finite copies in the game). Belladonna Wand is Vanille’s best debuffing weapon all game!',
        tags: ['base', 'missable'],
        cutoffWarning: 'Completing Chapter 6 seals Sunleth permanently.',
        linkedTreasureId: 'acc-doctors-code',
      },
      {
        id: 'ch06-cp-02',
        label: 'Loot Aqua Ring (Rain-spotted Vale)',
        detail:
          'Do NOT sell this Aqua Ring! Keeping it gives you a clean Water Ring upgrade path (Aqua → Riptide → Nereid Ring) without spending your backup Water Charm.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Triggering the Chapter 6 boss encounter.',
        linkedTreasureId: 'acc-aqua-ring',
      },
      {
        id: 'ch06-cp-03',
        label: 'Toggle weather switches & scan all 6 Sunleth-only enemies (100% Intel)',
        detail:
          'Scan Flandragora, Hedge Frog, Scalebeast, Mud Frog (rain), Garchimacera, and Wyvern (sun/rain shift) with Libra before moving past the final weather orb.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Leaving Sunleth after the twin bosses.',
      },
      {
        id: 'ch06-cp-04',
        label: 'Defeat Chapter 6 Twin Bosses (Unlocks Stage 5 & Instrument of Rebellion)',
        detail:
          'One is weak to Lightning (immune Water); the other is weak to Water (immune Lightning). Poison + Deprotect/Deshell + Haste melts them one at a time.',
        spoilerDetail: 'Bosses: Enki & Enlil.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-rebellion',
      },
    ],
    bosses: [
      {
        id: 'boss-ch06-enki-enlil',
        name: { safe: 'Chapter 6 Twin Beasts', real: 'Enki & Enlil', isSpoiler: true },
        location: 'Sunleth Overlook',
        weaknesses: 'One beast is weak to Lightning (immune Water), the other weak to Water (immune Lightning); both vulnerable to Poison/Deprotect/Deshell.',
        staggerNotes: 'Focus one target to death first so you stop taking dual AoE blasts.',
        recommendedParty: 'Sazh / Vanille (Fixed)',
        paradigms: [],
        strategy: [
          'Buff Haste/Bravery/Faith with Sazh while Vanille applies Poison/Deprotect/Deshell.',
          'Burn one beast completely during Stagger, then finish the second easily.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 5',
      },
    ],
  },
  {
    id: 'ch-07',
    chapterNumber: 7,
    safeTitle: 'City Under Pressure',
    realTitle: 'Palumpolum',
    isTitleSpoiler: true,
    regionSummary: 'Dense urban corridors, nutriculture facility, and residential towers.',
    revisitable: 'never',
    revisitNote: 'Sub-areas seal progressively (Nutriculture platform, Rivera Towers, final boss).',
    crystariumCap: 'Stage 6 unlocked after Chapter 7 final boss',
    leadPartySafe: 'Rotating pairs & trios (Lightning/Hope, Snow/Hope, Lightning + ally)',
    leadPartyReal: 'Lightning/Hope, Snow/Hope, Lightning/Fang, then Snow/Hope/Fang',
    overview:
      'Collect the second Aqua Ring in Nutriculture Complex, scan the hidden Lucidon enemy in the Nutriculture secret room, and watch out for progressive sub-area lockouts.',
    ponrBanners: [
      {
        id: 'ponr-ch07',
        severity: 'critical',
        title: 'Progressive Lockouts — Nutriculture Complex & Palumpolum',
        when: 'Departing the Nutriculture platform, clearing Rivera Towers, and finishing Chapter 7',
        consequence: 'Aqua Ring sphere, secret Lucidon Intel, and Paladin/Gae Bolg/Axis Blade spheres close permanently.',
        checklistBeforeProceeding: [
          'Loot Aqua Ring in Nutriculture Complex before departing the platform.',
          'Enter the Nutriculture secret room to Libra-scan Lucidon (100% Enemy Intel).',
          'Collect Paladin, Gae Bolg, Axis Blade, Vidofnir, and Brawler’s Wristband spheres along urban side alleys.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch07-cp-01',
        label: 'Loot Aqua Ring & scan hidden Lucidon (Nutriculture Complex)',
        detail:
          'Check the side room in Nutriculture Complex for both the Aqua Ring sphere and the unique Lucidon encounter before taking the exit platform.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Departing the Nutriculture platform seals this sub-area immediately.',
        linkedTreasureId: 'acc-aqua-ring',
      },
      {
        id: 'ch07-cp-02',
        label: 'Loot Paladin, Axis Blade, Vidofnir & Gae Bolg spheres through city alleys',
        detail:
          'Sweep every urban side corridor before Rivera Towers and the residential defense sequence.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Defeating the Rivera Towers boss and triggering the Chapter 7 finale.',
      },
      {
        id: 'ch07-cp-03',
        label: 'Defeat Chapter 7 Final Boss (Unlocks Stage 6 & Instrument of Shame)',
        detail:
          'Destroy the 4 hull/turret attachments first — each destroyed component chunks main-body HP and opens the final stagger window.',
        spoilerDetail: 'Bosses: Ushumgal Subjugator (×2) and Havoc Skytank.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-shame',
      },
    ],
    bosses: [
      {
        id: 'boss-ch07-skytank',
        name: { safe: 'Chapter 7 Assault Airship', real: 'Havoc Skytank', isSpoiler: true },
        location: 'Estheim Residence Courtyard',
        weaknesses: 'Main body resists stagger/debuffs until hulls and turrets are destroyed.',
        staggerNotes: 'Break Port/Starboard Hulls & Turrets first; each drops huge main-body HP.',
        recommendedParty: 'Lightning / Snow / Hope (Fixed)',
        paradigms: [
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Break turrets quickly' },
          { name: 'Combat Clinic', roles: ['SEN', 'MED', 'MED'], usage: 'Recover after Main Cannon' },
          { name: 'Protection', roles: ['SEN', 'SYN', 'MED'], usage: 'Keep Protect/Shell active' },
        ],
        strategy: [
          'Keep Protect/Shell up with Hope and focus down both turrets, then both hulls.',
          'Once stripped, stagger and burn the main hull down.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 6',
      },
    ],
  },
  {
    id: 'ch-08',
    chapterNumber: 8,
    safeTitle: 'City of Dreams',
    realTitle: 'Nautilus',
    isTitleSpoiler: true,
    regionSummary: 'Entertainment park and clockwork plaza.',
    revisitable: 'never',
    revisitNote: 'Permanently sealed upon advancing past the Clock Tower save point.',
    crystariumCap: 'No new Crystarium stage in Chapter 8 (remains Stage 6)',
    leadPartySafe: 'Sazh / Vanille (2-member party)',
    overview:
      'Short story-heavy chapter with an optional Sheep/Chocobo park diversion, Spica Defenders sphere, Midlight Reaper boss, and Sazh’s Gestalt Trial.',
    ponrBanners: [
      {
        id: 'ponr-ch08',
        severity: 'warning',
        title: 'Last Chance — Chapter 8 Park Spheres',
        when: 'Advancing past the Clock Tower save point to the destination marker',
        consequence: 'All Nautilus spheres (Spica Defenders, etc.) become permanently inaccessible.',
        checklistBeforeProceeding: [
          'Open all park spheres before crossing the Clock Tower plaza.',
          'Use Libra on Midlight Reaper and during Sazh’s Gestalt Trial.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch08-cp-01',
        label: 'Collect Spica Defenders & Healer’s Staff (Clock Tower) spheres',
        detail: 'Check side walkways around the fountain, Chocobo enclosure, and Clock Tower alcove before advancing.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Advancing past the Clock Tower save point.',
      },
      {
        id: 'ch08-cp-02',
        label: 'Defeat Midlight Reaper & pass Sazh’s Gestalt Trial (Instrument of Wrath)',
        detail:
          'Midlight Reaper is weak to Fire/Ice and immune to Lightning. For Sazh’s Gestalt Trial, NEVER use Fire (boss absorbs Fire!) — buff allies with Synergist and chain with Ice/physical hits.',
        spoilerDetail: 'Trial: Brynhildr.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-wrath',
      },
    ],
    bosses: [
      {
        id: 'boss-ch08-brynhildr',
        name: { safe: 'Sazh’s Gestalt Trial', real: 'Brynhildr', isSpoiler: true },
        location: 'Nautilus Parade Plaza',
        weaknesses: 'Absorbs Fire! Weak to Ice. Gestalt fills via Synergist buffs and chain building.',
        staggerNotes: 'Cast Haste/Vigilance/Enfrost (avoid Enfire!) and alternate Tide Turner / Dualcasting.',
        recommendedParty: 'Sazh / Vanille (Fixed)',
        paradigms: [],
        strategy: [
          'Open with Sazh SYN + Vanille MED/SAB to stack buffs safely.',
          'Avoid Fire attacks completely; build chain with Frost Strike / Blizzard / Aero until Gestalt fills.',
        ],
        dropsAndRewards: 'Sazh’s Eidolon unlocked',
      },
    ],
  },
  {
    id: 'ch-09',
    chapterNumber: 9,
    safeTitle: 'The Flagship',
    realTitle: 'The Palamecia',
    isTitleSpoiler: true,
    regionSummary: 'Airborne dreadnought decks, crew corridors, and bridge access.',
    revisitable: 'never',
    revisitNote: 'Permanently sealed upon entering the Bridge Access finale boss.',
    crystariumCap: 'Stage 7 unlocked after Chapter 9 finale boss',
    leadPartySafe: 'Split teams reuniting into full customizable 3-member roster at Bridge Access',
    overview:
      'Milestone chapter: your full roster reunites near Bridge Access! Grab BOTH the Ember Ring (Crew Corridors) and Spark Ring (Starboard Weather Deck) spheres, plus Lifesaber, Pandoran Spear, Umbra, and Whistlewind Scarf.',
    ponrBanners: [
      {
        id: 'ponr-ch09',
        severity: 'critical',
        title: 'Last Chance — Flagship Elemental Rings & Bridge Access',
        when: 'Entering the boss sequence from the final Bridge Access save point',
        consequence: 'The entire flagship closes forever, along with its Ember Ring and Spark Ring spheres.',
        checklistBeforeProceeding: [
          'Loot Ember Ring in Crew Corridors and Spark Ring on Starboard Weather Deck.',
          'Collect Lifesaber, Pandoran Spear, Umbra (Bridge Access), and Whistlewind Scarf spheres.',
          'Prepare a defensive/healing Paradigm (Combat Clinic / Protection) for the Chapter 9 boss’s Destrudo blast.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch09-cp-01',
        label: 'Loot Ember Ring (Crew Corridors) & Spark Ring (Starboard Weather Deck)',
        detail:
          'Extra copies of Ember Ring and Spark Ring safeguard your Fire and Lightning Ring families for Treasure Hunter.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Entering the Bridge Access boss battle.',
        linkedTreasureId: 'acc-ember-ring',
      },
      {
        id: 'ch09-cp-02',
        label: 'Reunite full roster at Bridge Access & farm optional Incentives/Credit Chips',
        detail:
          'Soldiers along Bridge Access drop Credit Chips and Incentive Chips for easy midgame gil if needed.',
        tags: ['base'],
      },
      {
        id: 'ch09-cp-03',
        label: 'Defeat Chapter 9 Finale Boss (Unlocks Stage 7 & Instrument of Truth)',
        detail:
          'Destroy all 4 outer attachments first (each has its own elemental weakness — use Libra). When Destrudo charges, pump high damage to weaken it, then shift to SEN/MED/MED before impact.',
        spoilerDetail: 'Bosses: Kalavinka Striker (absorbs Lightning!) and Barthandelus (1st encounter).',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-truth',
      },
    ],
    bosses: [
      {
        id: 'boss-ch09-barthandelus',
        name: { safe: 'Chapter 9 Flagship Commander', real: 'Barthandelus (1st Encounter)', isSpoiler: true },
        location: 'Palamecia Bridge',
        weaknesses: 'Four attachments have distinct elemental weaknesses; main body vulnerable to Deprotect/Deshell/Slow/Imperil.',
        staggerNotes: 'Break all 4 attachments to expose main body; pressure during Destrudo charge to reduce damage.',
        recommendedParty: 'Lightning (Lead) + Hope + Fang (Recommended)',
        paradigms: [
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Break attachments & weaken Destrudo' },
          { name: 'Diversity', roles: ['COM', 'RAV', 'MED'], usage: 'Steady pressure with heals' },
          { name: 'Evened Odds', roles: ['SAB', 'SYN', 'MED'], usage: 'Debuff boss & restore Protect/Shell' },
          { name: 'Combat Clinic', roles: ['SEN', 'MED', 'MED'], usage: 'Survive Destrudo blast' },
        ],
        strategy: [
          'Cast Libra immediately and eliminate all four Pauldrons/Ailettes.',
          'Deal heavy damage while Destrudo charges (he flinches when weakened), then shift to Combat Clinic right before it fires.',
          'Watch out for Doom if the fight drags past 20 minutes — keep Haste/Bravery/Faith active.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 7',
      },
    ],
  },
  {
    id: 'ch-10',
    chapterNumber: 10,
    safeTitle: 'The Hidden Facility',
    realTitle: 'The Fifth Ark',
    isTitleSpoiler: true,
    regionSummary: 'Subterranean training facility beneath Cocoon.',
    revisitable: 'never',
    revisitNote: 'Permanently sealed upon opening the large door to the end-of-chapter Gestalt Trial.',
    crystariumCap: 'ALL 6 ROLES unlock at Chapter 10 start; Stage 8 unlocks mid-chapter after the boss!',
    leadPartySafe: 'Full 6-character roster with free party leader selection',
    overview:
      'Secondary Roles unlock for all 6 characters at the start of Chapter 10! Huge Enemy Intel alert: 11+ facility-exclusive enemies plus summoned Centaurion Blade appear here. Also collect Rigels, Alicanto, Feymark, and Tetradic Crown (from mid-boss).',
    ponrBanners: [
      {
        id: 'ponr-ch10',
        severity: 'critical',
        title: 'Last Chance — Fifth Ark Exclusive Enemy Intel Roster',
        when: 'Opening the large final chamber door to the Chapter 10 Gestalt Trial',
        consequence: 'All Fifth Ark-only Enemy Intel entries and spheres become permanently unavailable.',
        checklistBeforeProceeding: [
          'Libra-scan Fifth Ark exclusives: Pulsework Knight, Circuitron, Noctilucale, Phosphoric Ooze, Alchemic Ooze, Skata’ne, Stikini, Berserker, Greater Behemoth, Imp, Ahriman.',
          'Let the forging enemy summon Centaurion Blade and scan it before finishing the battle (backup chance in Ch. 13 Tesseracts).',
          'Keep Tetradic Crown awarded by the Chapter 10 mid-boss safely.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch10-cp-01',
        label: 'Unlock Secondary Roles at start & defeat Chapter 10 Mid-Boss (Unlocks Stage 8)',
        detail:
          'All 6 roles open in Upper Traverse; keep buffs up against the mid-boss, shift to Sentinel/Medic during his aggressive stance, and keep the Tetradic Crown drop for Treasure Hunter!',
        spoilerDetail: 'Mid-Boss: Cid Raines.',
        tags: ['base'],
        linkedTreasureId: 'acc-tetradic-crown',
      },
      {
        id: 'ch10-cp-02',
        label: 'Scan all Chapter 10 exclusive enemies & summoned Centaurion Blade',
        detail:
          'Use Libra/Librascope on every unique enemy type in the lower tiers (Pulsework Knight, Circuitron, Oozes, Skata’ne, Stikini, Berserker, Greater Behemoth, Imp, Ahriman, Centaurion Blade).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Opening the final chamber door seals Chapter 10 permanently.',
      },
      {
        id: 'ch10-cp-03',
        label: 'Loot Rigels, Alicanto & Feymark spheres, then clear Fang’s Trial (Instrument of Hope)',
        detail:
          'Sweep the side platforms before the final door. Fang’s Gestalt Trial yields to Sentinel defense, Saboteur debuffs, and steady chain.',
        spoilerDetail: 'Trial: Bahamut.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Opening the final door ends Chapter 10.',
        linkedAchievementId: 'ach-instrument-of-hope',
      },
    ],
    bosses: [
      {
        id: 'boss-ch10-raines',
        name: { safe: 'Chapter 10 Cavalry Officer', real: 'Cid Raines', isSpoiler: true },
        location: 'Fifth Ark Upper Chamber',
        weaknesses: 'No elemental weaknesses; vulnerable to Slow/Deprotect/Deshell (he cleanses via Metamorphose).',
        staggerNotes: 'Shift to SEN/MED during Offensive Shift; counterattack during Recovery Shift.',
        recommendedParty: 'Custom 3-member party (Free Leader)',
        paradigms: [
          { name: 'Evened Odds', roles: ['SAB', 'SYN', 'MED'], usage: 'Open with Slow & Protect/Haste' },
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Build Stagger during Recovery' },
          { name: 'Combat Clinic', roles: ['SEN', 'MED', 'MED'], usage: 'Tank Seraphic Ray' },
        ],
        strategy: [
          'Buff Haste/Protect/Shell immediately and tank his combo rushes with a Sentinel.',
          'Launch-lock him during Stagger to skip dangerous late-phase bursts.',
        ],
        dropsAndRewards: 'Tetradic Crown + Unlocks Crystarium Stage 8 & Secondary Roles',
      },
      {
        id: 'boss-ch10-bahamut',
        name: { safe: 'Fang’s Gestalt Trial', real: 'Bahamut', isSpoiler: true },
        location: 'Fifth Ark Lower Arena',
        weaknesses: 'Gestalt fills via Sentinel endurance, Saboteur debuffs, and chain building.',
        staggerNotes: 'Tank Megaflare / Whirlwind with Fang SEN, then apply Slow/Deprotect.',
        recommendedParty: 'Fang (Lead) + Lightning + Vanille (Fixed)',
        paradigms: [],
        strategy: [
          'Start in SEN/MED/MED or SEN/SAB/MED to survive opening bursts while filling Gestalt.',
          'Swap to COM/RAV/RAV when the trial boss enters countdown recovery.',
        ],
        dropsAndRewards: 'Fang’s Eidolon unlocked',
      },
    ],
  },
  {
    id: 'ch-11',
    chapterNumber: 11,
    safeTitle: 'The Open World',
    realTitle: 'Gran Pulse',
    isTitleSpoiler: true,
    regionSummary: '8 interconnected regions, 64 Cie’th Stone Missions, Chocobos, and Elemental Charms.',
    revisitable: 'always-post-ch11',
    revisitNote: 'Accessible throughout Chapter 11 and freely revisitable via the Chapter 13 portal / Postgame.',
    crystariumCap: 'Stage 9 unlocked after defeating the Chapter 11 finale boss',
    leadPartySafe: 'Full 6-character roster — free exploration & mission tracking',
    overview:
      'Welcome to the open hub! Collect all 6 finite Elemental Charms (NEVER sell/dismantle until their Ring families are done!), unlock Chocobos via Mission 14, repair the village robot for Treasure Hunter verification, and clear early Waystones. Save heavy endgame missions & Circle 56–62 for Postgame Stage 10!',
    ponrBanners: [
      {
        id: 'ponr-ch11-scenes',
        severity: 'warning',
        title: 'Optional Chapter 11 Datalog Entry & Temporary Departure',
        when: 'Boarding the airship after the Chapter 11 end boss',
        consequence:
          'Gran Pulse is NOT permanently lost (you return in Chapter 13 & Postgame), but trigger the Yaschas Massif Ascendant Scarp fal’Cie Datalog scene while here. Also NEVER complete Mission 62 until ready to upgrade Steppe turtles!',
        checklistBeforeProceeding: [
          'Trigger the optional fal’Cie Datalog scene at Yaschas Massif – Ascendant Scarp (plus the two optional party cutscenes at Tsubaddran Highlands Save Station & Paddraean Archaeopolis).',
          'Collect all 6 finite Elemental Charms across Archylte Steppe & Sulyya Springs (keep safe!).',
          'Unlock Chocobos (Mission 14) and repair the late Chapter 11 village robot (5 spare parts).',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch11-cp-01',
        label: 'Trigger Ascendant Scarp optional Datalog scene & unlock early Waystones (M04/06/08/09)',
        detail:
          'Visit Yaschas Massif early for Missions 03–07 (Mission 07 unlocks R&D Depot shop!) and trigger the optional fal’Cie scene at Ascendant Scarp plus the two optional party cutscenes at Tsubaddran Highlands & Paddraean Archaeopolis.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Trigger the Ascendant Scarp optional scene during Chapter 11 for complete Datalog.',
        linkedMissionNumber: 7,
      },
      {
        id: 'ch11-cp-02',
        label: 'Collect all 6 finite Elemental Charms (Treasure Hunter Recovery Safety Net)',
        detail:
          'Fire/Ice/Lightning/Wind/Earth Charms are in Archylte Steppe spheres (extra Ice Charm in Mah’habara); Water Charm is in Font of Namva & Sulyya Springs. NEVER sell or prematurely transmute them into Twenty-Sided Die before all 18 Elemental Rings are registered!',
        tags: ['base', 'missable'],
        cutoffWarning: 'Finite copies — do not sell or transmute to Twenty-Sided Die until Ring paths are secured.',
        linkedTreasureId: 'acc-fire-charm',
      },
      {
        id: 'ch11-cp-03',
        label: 'Complete Mission 14 (Unlock Chocobos) & dig 20 buried treasures (Guaranteed Ribbon)',
        detail:
          'Mission 14 awards Gysahl Reins. Digging 5 times guarantees Tetradic Crown, 10 guarantees Tetradic Tiara, and 20 guarantees Ribbon (and earns Gysahl Wreath).',
        tags: ['base', 'postgame'],
        linkedMissionNumber: 14,
      },
      {
        id: 'ch11-cp-04',
        label: 'Clear Hope’s & Vanille’s Gestalt Trials and mandatory Tower Menhirrim (M21–M26)',
        detail:
          'Pass both Chapter 11 Gestalt Trials and ascend the Tower via mandatory story Missions 21–26.',
        spoilerDetail: 'Trials: Alexander (Hope) & Hecatoncheir (Vanille). Tower Boss: Dahaka.',
        tags: ['base'],
        linkedMissionNumber: 21,
      },
      {
        id: 'ch11-cp-05',
        label: 'Repair the Village Robot (5 spare parts) & defeat Ch. 11 Finale Boss (Stage 9 & Instrument of Faith)',
        detail:
          'Gather all 5 robot parts in the final Chapter 11 village for free endgame loot (including Platinum Ingots & Ultracompact Reactors) and to unlock Treasure Hunter verification later. Defeat the Chapter 11 finale boss to unlock Crystarium Stage 9, Instrument of Faith, and Mission 55 (Growth Egg)!',
        spoilerDetail: 'Robot: Bhakti in Oerba. Boss: Barthandelus (2nd encounter).',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-faith',
      },
    ],
    bosses: [
      {
        id: 'boss-ch11-dahaka',
        name: { safe: 'Chapter 11 Tower Apex Guardian', real: 'Dahaka', isSpoiler: true },
        location: 'Taejin’s Tower — Apex',
        weaknesses: 'Halves physical damage; weak to magic/Imperil. Dispel its buffs after Foul Utterance.',
        staggerNotes: 'Stagger quickly with Tri-disaster / Relentless Assault after casting Imperil + Deshell.',
        recommendedParty: 'Custom 3-member party (RAV/SAB/SYN heavy)',
        paradigms: [
          { name: 'Evened Odds', roles: ['SAB', 'SYN', 'MED'], usage: 'Dispel buffs & cleanse ailments' },
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Magic-focused stagger burn' },
        ],
        strategy: [
          'Cast Dispel/Esuna promptly after Foul Utterance.',
          'Lean on Ravager magic rather than physical Commando strikes.',
        ],
        dropsAndRewards: 'Opens path to Ch. 11 Terminus Village + unlocks Mission 27',
      },
      {
        id: 'boss-ch11-barthandelus2',
        name: { safe: 'Chapter 11 Bridge Boss', real: 'Barthandelus (2nd Encounter)', isSpoiler: true },
        location: 'Ch. 11 Terminus Village — Rust-eaten Bridge',
        weaknesses: 'Halves all elements, but vulnerable to Deprotect, Deshell, Slow, and Imperil.',
        staggerNotes: 'Imperil removes elemental halving! Tank Thanatosian Laughter with Sentinel/Medic.',
        recommendedParty: 'Custom 3-member party',
        paradigms: [
          { name: 'Evened Odds', roles: ['SAB', 'SYN', 'MED'], usage: 'Apply Slow/Imperil/Deprotect/Deshell' },
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Primary DPS' },
          { name: 'Combat Clinic', roles: ['SEN', 'MED', 'MED'], usage: 'Survive Thanatosian Laughter' },
        ],
        strategy: [
          'Keep Haste, Protect, Shell, and Veil active; cleanse ailments promptly.',
          'Shift to Combat Clinic whenever Thanatosian Laughter is telegraphed.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 9 + Mission 55 (Growth Egg) prerequisite',
      },
    ],
  },
  {
    id: 'ch-12',
    chapterNumber: 12,
    safeTitle: 'The Capital Assault',
    realTitle: 'Eden / Edenhall',
    isTitleSpoiler: true,
    regionSummary: 'Grand highway, Siren Park, and capital hall gauntlet.',
    revisitable: 'partial',
    revisitNote:
      'Early Chapter 12 (Grand Prix Circuit & Siren Park) is permanently one-way! Only late Edenhall is reachable via the Ch. 13 portal.',
    crystariumCap: 'No new Crystarium stage in Chapter 12 (remains Stage 9)',
    leadPartySafe: 'Full 6-character roster',
    overview:
      'High-intensity gauntlet through the capital. Collect both Blaze Ring spheres in Siren Park, Lionheart, Rebel Heart, Otshirvani, Punisher, Mistilteinn, and Antares Deluxes, stay off the center glass floor in Leviathan Plaza until looting the side ledges, and scan Targeting Beacon via Bulwarker on the Skywalk if missed in Chapter 4!',
    ponrBanners: [
      {
        id: 'ponr-ch12',
        severity: 'critical',
        title: 'Last Chance — Early Chapter 12 Highway, Glass Floor Trap & Targeting Beacon',
        when: 'Stepping on Leviathan Plaza’s center glass floor / taking the final Ch. 12 lift into Ch. 13',
        consequence:
          'Grand Prix Circuit and Siren Park spheres (Blaze Ring ×2, Champion’s Badge, Particle Accelerators) and Skywalk Bulwarker scans cannot be revisited via the Ch. 13 portal. Stepping onto the center glass floor while the plaza turtle is alive shatters the floor and permanently locks both side-ledge spheres (Plush Chocobo & Particle Accelerators)!',
        checklistBeforeProceeding: [
          'Let a Bulwarker summon Targeting Beacon on the Skywalk & scan it if missed in Ch. 4.',
          'Loot Blaze Ring ×2 in Siren Park and Champion’s Badge, Power Glove, Rebel Heart, Otshirvani, Lionheart, Punisher, Mistilteinn & Antares Deluxes.',
          'Keep OFF Leviathan Plaza’s center glass floor until looting the side-ledge Particle Accelerators & Plush Chocobo (or kill the turtle first).',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch12-cp-01',
        label: 'Scan Bulwarker-summoned Targeting Beacon on Skywalk (Final Chance for 100% Intel)',
        detail:
          'If you missed Targeting Beacon in Chapter 4, let a Bulwarker summon one on the Skywalk and cast Libra before defeating it.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Advancing past the Skywalk into Siren Park.',
      },
      {
        id: 'ch12-cp-02',
        label: 'Loot Blaze Ring ×2, Champion’s Badge, Weapons & Glass-Floor Ledge Spheres',
        detail:
          'Sweep Siren Park completely for two Tier-2 Blaze Rings, Champion’s Badge, Rebel Heart, Otshirvani, Punisher, Mistilteinn, Lionheart, and Antares Deluxes. In Leviathan Plaza, hug the outer ledges to grab Particle Accelerators & Plush Chocobo BEFORE stepping onto the breakable center glass floor!',
        tags: ['base', 'missable'],
        cutoffWarning: 'Shattering the glass floor or taking the lift to Chapter 13.',
        linkedTreasureId: 'acc-blaze-ring',
      },
      {
        id: 'ch12-cp-03',
        label: 'Defeat Chapter 12 Aerial Boss (×2) & enter Chapter 13',
        detail:
          'Boss halves all elements and is status-immune; keep Haste/Protect/Shell active, stagger cleanly, and tank Retaliatory Strike with a Sentinel. (Note: Chapter 12’s finale grants no separate story achievement — Instrument of Faith unlocked at the start of Ch. 12.)',
        spoilerDetail: 'Bosses: Anavatapta Warmech and Proudclad (both encounters).',
        tags: ['base'],
      },
    ],
    bosses: [
      {
        id: 'boss-ch12-proudclad',
        name: { safe: 'Chapter 12 Armored Frame', real: 'Proudclad (2nd Encounter)', isSpoiler: true },
        location: 'Capital Grand Hall',
        weaknesses: 'Halves all elements; immune to all debuffs.',
        staggerNotes: 'Staggering triggers Limiters Deactivated (full heal once) and aerial mode; use Tortoise/Combat Clinic for Retaliatory Strike.',
        recommendedParty: 'Custom 3-member party (SYN + SEN recommended)',
        paradigms: [
          { name: 'Protection', roles: ['SEN', 'SYN', 'MED'], usage: 'Maintain Haste/Protect/Shell' },
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Push Stagger fast' },
          { name: 'Tortoise', roles: ['SEN', 'SEN', 'SEN'], usage: 'Survive Retaliatory Strike' },
        ],
        strategy: [
          'Do not waste turns with Saboteurs — the boss is completely debuff-immune.',
          'Shift to Tortoise or Combat Clinic whenever Retaliatory Strike appears.',
        ],
        dropsAndRewards: 'Access to Chapter 13',
      },
    ],
  },
  {
    id: 'ch-13',
    chapterNumber: 13,
    safeTitle: 'The Final Approach',
    realTitle: 'Orphan’s Cradle',
    isTitleSpoiler: true,
    regionSummary: 'Dimensional Tesseracts, return portals, and final throne.',
    revisitable: 'partial',
    revisitNote:
      'The Tesseracts seal PERMANENTLY when using the warp after the Tesseract Final Gatekeeper! Clear save returns you to the Narthex with portals back to Ch. 11 & late Ch. 12.',
    crystariumCap: 'Stage 10 unlocks AFTER clearing the final boss & loading your Clear Save',
    leadPartySafe: 'Full 6-character roster — postgame continues seamlessly from Clear Save',
    overview:
      'CRITICAL ONE-WAY DUNGEON ALERT: The Tesseracts vanish permanently after the Tesseract Final Gatekeeper! Scan all 9 Tesseract-exclusive enemies (including Immortal’s summoned Centaurion Blade) and grab Gale Ring, Tetradic Crown, Shamanic Spear, Adamant Bangle, Weirding Glyph, and Elixir before taking the Narthex warp.',
    ponrBanners: [
      {
        id: 'ponr-ch13-tesseracts',
        severity: 'critical',
        title: 'PERMANENT SEAL — Tesseracts Close Forever After Tesseract Gatekeeper',
        when: 'Taking the warp after the Tesseract Final Gatekeeper into the Narthex',
        consequence:
          'The Tesseracts can NEVER be revisited, even on a Clear Save! All 9 Tesseract-only Enemy Intel entries and spheres (Gale Ring, Tetradic Crown, Shamanic Spear, Adamant Bangle, Weirding Glyph, Elixir) are gone forever.',
        checklistBeforeProceeding: [
          'Libra-scan all 9 Tesseract exclusives (Sanctum Templar, Aquila Velocycle, Immortal, summoned Centaurion Blade via Forge Blade, Megrim Thresher, Dagonite, Jabberwocky, Bandersnatch, and the Tesseract Knight mini-boss).',
          'Loot Gale Ring (Section 3), Tetradic Crown (Section 4), and Shamanic Spear / Adamant Bangle / Weirding Glyph / Elixir (Section 5).',
          'Note: The Narthex final 3 battles are NOT a permanent lock — your Clear Save returns right before them with Stage 10 Crystarium unlocked!',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch13-cp-01',
        label: 'Note the two Return Portals in the opening chamber (Ch. 11 & Late Ch. 12)',
        detail:
          'Left portal returns to Vallis Media (open world); right portal returns to late Chapter 12. Both remain permanently accessible from the Narthex on your Clear Save.',
        tags: ['base'],
      },
      {
        id: 'ch13-cp-02',
        label: 'Scan all 9 Tesseract-exclusive enemies & summoned Centaurion Blade',
        detail:
          'Let Immortal use Forge Blade to summon Centaurion Blade and scan it. Scan Sanctum Templar, Aquila Velocycle, Megrim Thresher, Dagonite, Jabberwocky, Bandersnatch, and the Tesseract Knight mini-boss before the Narthex warp.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Taking the warp after the Tesseract Final Gatekeeper seals the Tesseracts permanently.',
      },
      {
        id: 'ch13-cp-03',
        label: 'Loot Gale Ring, Tetradic Crown, Shamanic Spear, Adamant Bangle & Weirding Glyph',
        detail:
          'Explore every Tesseract platform detour before fighting the final gatekeeper (Section 5 holds the unbuyable Adamant Bangle, Weirding Glyph, Shamanic Spear, and Elixir!). Also great spot to farm Sacrifices for Perfumes/Scarletite.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Warping to the Narthex after the Tesseract Final Gatekeeper.',
        linkedTreasureId: 'acc-gale-ring',
      },
      {
        id: 'ch13-cp-04',
        label: 'Defeat the Final Gauntlet (Instrument of Change + Unlock Stage 10 Postgame)',
        detail:
          'After credits, save your Clear Game file and reload it to unlock Crystarium Stage 10, finish all 64 Cie’th Stone Missions, earn Superstar (5★ final battle — much easier at Stage 10 with Gold Watch!), and inspect the repaired Ch. 11 village robot for Treasure Hunter.',
        spoilerDetail: 'Final 3 consecutive battles: Barthandelus (3rd), Orphan (1st form — Poison works!), Orphan (2nd form — Doom timer, requires 1-Stagger kill).',
        tags: ['base', 'postgame'],
        linkedAchievementId: 'ach-instrument-of-change',
      },
    ],
    bosses: [
      {
        id: 'boss-ch13-wladislaus',
        name: { safe: 'Tesseract Knight Mini-Boss', real: 'Wladislaus', isSpoiler: true },
        location: 'Tesseracts',
        weaknesses: 'Weak to all 6 elements; halves magic damage; effectively unstaggerable.',
        staggerNotes: 'Win with physical En-spell Commando attacks + Protect + Sentinel mitigation.',
        recommendedParty: 'Custom 3-member party (SYN + SEN + COM)',
        paradigms: [
          { name: 'Protection', roles: ['SEN', 'SYN', 'MED'], usage: 'Apply Protect & En-element' },
          { name: 'Solidarity', roles: ['COM', 'SEN', 'MED'], usage: 'Safe physical burn' },
        ],
        strategy: [
          'Do not try to stagger normally — apply an En-spell + Bravery and hammer with Commandos while a Sentinel tanks.',
        ],
      },
      {
        id: 'boss-ch13-tiamat',
        name: { safe: 'Tesseract Final Gatekeeper', real: 'Tiamat Eliminator', isSpoiler: true },
        location: 'Final Tesseract Platform',
        weaknesses: 'Form changes reset chain gauge. Do not rely on debuffs (sources conflict; win via buffs & stagger).',
        staggerNotes: 'Stagger & launch during ground form; defend against Laser Rain / Pinpoint Beam.',
        recommendedParty: 'Custom 3-member party',
        paradigms: [
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Fast ground-form stagger' },
          { name: 'Combat Clinic', roles: ['SEN', 'MED', 'MED'], usage: 'Survive Laser Rain' },
        ],
        strategy: [
          'Maintain Haste/Protect/Shell and burn during ground-form launch windows.',
          'Remember: taking the warp AFTER this victory seals the Tesseracts forever!',
        ],
      },
      {
        id: 'boss-ch13-final',
        name: { safe: 'Final Story Gauntlet (Superstar 5★ Target)', real: 'Barthandelus (3rd) → Orphan (1st & 2nd Forms)', isSpoiler: true },
        location: 'Nascent Throne (Narthex)',
        weaknesses: '1st Finale Form is vulnerable to Poison! Final Form takes zero damage until Staggered and inflicts Doom on leader.',
        staggerNotes: 'For Superstar (5★ final battle), return at Postgame Stage 10 with Gold Watch & moderate-tier weapons for a massive Target Time buffer.',
        recommendedParty: 'Lightning / Fang / Vanille (or Hope)',
        paradigms: [
          { name: 'Evened Odds', roles: ['SAB', 'SYN', 'MED'], usage: 'Poison/Slow/Imperil & rebuff' },
          { name: 'Tri-disaster', roles: ['RAV', 'RAV', 'RAV'], usage: 'Instant stagger on final form' },
          { name: 'Cerberus', roles: ['COM', 'COM', 'COM'], usage: 'One-stagger kill on final form' },
          { name: 'Combat Clinic', roles: ['SEN', 'MED', 'MED'], usage: 'Recover after Merciless Judgment' },
        ],
        strategy: [
          'In the middle fight, heal immediately after Merciless Judgment (reduces party HP drastically) and keep Poison ticking.',
          'In the final fight, stagger rapidly with Tri-disaster (RAV/RAV/RAV), apply Deprotect/Deshell, and kill in a single Stagger with Cerberus.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 10 (Clear Save) + Instrument of Change (+ Superstar if 5★)',
      },
    ],
  },
];

export const TOTAL_WALKTHROUGH_CHECKPOINTS = WALKTHROUGH_CHAPTERS.reduce(
  (sum, ch) => sum + ch.checkpoints.length,
  0,
);
