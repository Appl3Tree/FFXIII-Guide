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
        title: 'Last Chance — Chapter 1 Progressive Segment Lockouts',
        when: 'Each party switch (11-E, 6-W, Snow leaving 3-N) and Hope/Vanille examining their hover vehicle',
        consequence: 'Early segments seal immediately on party switch — you cannot backtrack with a later group. PSICOM Aerial Recon is Chapter 1-only.',
        checklistBeforeProceeding: [
          'Lightning/Sazh (13-E→11-E): grab 50 Gil behind the 11-E landing point and defeat the Aerial Recon on 12-E (defeating Snow’s 3-N Recons finishes its Datalog tick).',
          'Snow (5-W→6-W): grab 50 Gil behind 5-W start and Iron Bangle left of post-cutscene 6-W start.',
          'Snow (3-N): grab Power Circle straight ahead on the main path and 100 Gil in the right-hand nook past the left stairs/catwalk before Snow leaves.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch01-cp-01',
        label: 'Sweep Lightning/Sazh viaduct spheres (13-E → 11-E) & check Aerial Recon Intel',
        detail:
          'Open Potion (13-E), 2 Potions & Iron Bangle (12-E), and 50 Gil tucked behind your landing point on 11-E. Libra is NOT unlocked yet — fight PSICOM Aerial Recon thoroughly (12-E & Snow’s 3-N) and check its Datalog tick before leaving.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Switching from Lightning/Sazh on 11-E seals 13-E/12-E/11-E permanently.',
      },
      {
        id: 'ch01-cp-02',
        label: 'Defeat Manasvin Warmech (Instrument of Fate)',
        detail:
          'Use Blitz/Attack combos and heal with Potions during Wave Cannon wind-ups. Both the 360-HP and 990-HP Chapter 1 rounds share a single Enemy Intel entry (Ch. 3’s Warmech is a separate row).',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-fate',
      },
      {
        id: 'ch01-cp-03',
        label: 'Sweep Snow’s 5-W, 6-W & 3-N spheres (Power Circle, Iron Bangle, Gil)',
        detail:
          'Grab 50 Gil behind Snow’s 5-W start and Iron Bangle left of his post-scene 6-W start. On 3-N, Power Circle sits straight ahead on the main path, and 100 Gil sits in the right-hand nook after crossing the left stairs/catwalk.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Snow’s departure seals 3-N; Hope/Vanille examining their hover vehicle ends Chapter 1.',
        linkedTreasureId: 'snow-power-circle',
      },
      {
        id: 'ch01-cp-04',
        label: 'Complete Chapter 1 via Hope/Vanille hover vehicle (Instrument of Dissent)',
        detail: 'Examine Hope/Vanille’s hover vehicle to conclude the rail escape and unlock Instrument of Dissent.',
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
        label: 'Sweep all 11 Pulse Vestige spheres across both Ambulatory passes & verify Zwerg Scandroid / Myrmidon Intel',
        detail:
          'Sweep Vanille/Hope (Sacrarium: 30 Gil behind start, Iron Bangle opposite) and Snow (House of Stairs: 2 Potions behind start on both visits). Gladius is in the second open Ambulatory area on Lightning/Sazh’s FIRST visit (past a Pantheron + 2 Zwerg Scandroids); Power Wristband is on the left branch with 2 Ghouls at the start of their SECOND Ambulatory visit. Pre-Libra chapter: fight Zwerg Scandroid & Myrmidon until their Datalog ticks fill (last chance for both!). Grab Potion ×5 across from the Anima’s Throne save station.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Each party switch seals its segment; triggering the Anima’s Throne boss seals Chapter 2 permanently.',
        linkedTreasureId: 'lightning-gladius',
      },
      {
        id: 'ch02-cp-02',
        label: 'Defeat Chapter 2 Boss & both Manipulators (3 separate Intel rows) + retain Doctor’s Code',
        detail:
          'Destroy BOTH Right Manipulator and Left Manipulator before finishing the core — all three are separate Datalog Enemy Intel entries! Guaranteed common drop is Doctor’s Code (one of only 3 finite copies — never sell it!).',
        spoilerDetail: 'Boss: fal’Cie Anima + Right Manipulator + Left Manipulator.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Defeat both Manipulators before finishing the core; NEVER sell Doctor’s Code.',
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
        weaknesses: 'No elemental weaknesses; destroy both 300-HP Manipulators to force Initiating Regeneration.',
        staggerNotes: 'Destroying both Manipulators opens a safe damage window during Initiating Regeneration (not a stagger window).',
        recommendedParty: 'Lightning / Snow / Sazh (Fixed)',
        paradigms: [],
        strategy: [
          'Kill both 300-HP Manipulators (Right Manipulator and Left Manipulator) at least once — each completes its own Intel row.',
          'Attack the core during Initiating Regeneration, switch back to the arms when they regenerate, and use Potions during the fight if needed.',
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
        label: 'Loot Pearlwing Staff, Magician’s Mark, Deneb Duellers & final Echoes spheres',
        detail:
          'Pearlwing Staff is at the opening left fork in The Waters Stilled; Magician’s Mark is in Amid Timebound Waves (left behind the soldiers); Deneb Duellers is across the left tube in Encased in Crystal (with 240 Gil). Before climbing Echoes of the Past stairs into Garuda Interceptor, grab Phoenix Down (right) and Librascope ×2 (left) by the final save station. Also note the Librascope sphere on the ledge behind the Alpha Behemoth Libra tutorial!',
        tags: ['base', 'missable'],
        cutoffWarning: 'Climbing the Echoes of the Past stairs into Garuda Interceptor seals Lake Bresha permanently.',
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
        recommendedParty: 'Lightning / Vanille / Sazh (Fixed)',
        paradigms: [
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Fast stagger build' },
          { name: 'Diversity', roles: ['COM', 'MED', 'RAV'], usage: 'Sustain while keeping chain alive' },
        ],
        strategy: [
          'Open with Libra so Ravagers spam Aero.',
          'Shift to Diversity after Hellstorm Bolt, then finish stagger in Relentless Assault.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 2, Sazh’s Synergist & Vanille’s Saboteur',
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
      'Huge missable alert chapter: two Ember Rings, two Spark Ring spheres (including Hope’s one-run Pulse Armament walker mini-game), AND a PERMANENTLY MISSABLE Chapter 4 Targeting Beacon (975 HP — Chapter 12’s 15,840-HP Beacon is a SEPARATE Datalog row!).',
    ponrBanners: [
      {
        id: 'ponr-ch04',
        severity: 'critical',
        title: 'Last Chance — Pulse Armament One-Run Cutoff & Chapter 4 Targeting Beacon',
        when: 'Finishing Hope’s Pulse Armament sequence, leaving Scavenger’s Trail, and walking toward open sky after Scrap Processing',
        consequence: 'The 975-HP Chapter 4 Targeting Beacon is PERMANENTLY MISSABLE (Ch. 12 does NOT recover it — they are two separate Datalog entries!). Pulse Armament cannot be replayed once completed.',
        checklistBeforeProceeding: [
          'Scavenger’s Trail (Hope’s Pulse Armament): defeat ALL 43/43 enemies (trampling stragglers counts!) to guarantee the Spark Ring prize sphere, with 40+ Sweeping Blow kills for 999 Gil.',
          'Scavenger’s Trail (Combat): keep BOTH PSICOM Tracker and Uhlan alive until the human Tracker deploys the 975-HP Targeting Beacon — scan it with Libra immediately!',
          'Loot Ember Ring in Devastated Dreams AND Scrap Processing, Ninurta, the upper Scavenger’s Trail Spark Ring, and 300 Gil in the Scrap Processing exit tunnel before walking toward open sky.',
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
        cutoffWarning: 'Switching parties / leaving Devastated Dreams seals it permanently.',
        linkedTreasureId: 'acc-ember-ring',
      },
      {
        id: 'ch04-cp-02',
        label: 'Defeat Chapter 4 Mid-Boss (Unlocks Crystarium Stage 3) & ace Pulse Armament',
        detail:
          'Debuff Dreadnought with Vanille (Deprotect/Deshell) and buff with Sazh (Synergist). Later in Scavenger’s Trail during Hope’s one-run Pulse Armament walker sequence, defeat ALL 43/43 enemies to guarantee the Spark Ring sphere (and 40+ Sweeping Blow kills for 999 Gil).',
        spoilerDetail: 'Mid-Boss: Dreadnought (both battle rounds share 1 Datalog entry).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Pulse Armament is a one-run segment cutoff.',
      },
      {
        id: 'ch04-cp-03',
        label: 'Scan Ch. 4 Targeting Beacon (975 HP — PERMANENTLY MISSABLE!) & upper Spark Ring',
        detail:
          'In Scavenger’s Trail, keep BOTH a PSICOM Tracker and an Uhlan alive until the human PSICOM Tracker deploys the 975-HP Targeting Beacon (the Uhlan uses it, not deploys it), then scan with Libra! IMPORTANT: Chapter 12’s Targeting Beacon is a DIFFERENT Datalog row — missing Ch. 4’s locks 238/238 Intel permanently. Also loot the separate Spark Ring on the upper Scavenger’s Trail route.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Leaving Scavenger’s Trail seals the 975-HP Targeting Beacon permanently.',
        linkedTreasureId: 'acc-spark-ring',
      },
      {
        id: 'ch04-cp-04',
        label: 'Sweep Scrap Processing (2nd Ember Ring, generator branches, exit 300 Gil) & clear Lightning’s Trial',
        detail:
          'Finish all Scrap Processing generator branches (including the 2nd Ember Ring and Iron Shell ×8) and grab 300 Gil in the exit tunnel before walking toward open sky. For Lightning’s trial, open with Symbiosis (SYN/MED).',
        spoilerDetail: 'Trial: Odin.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Walking toward open sky ends Chapter 4 permanently.',
        linkedAchievementId: 'ach-instrument-of-vengeance',
      },
    ],
    bosses: [
      {
        id: 'boss-ch04-dreadnought',
        name: { safe: 'Chapter 4 Heavy Walker', real: 'Dreadnought', isSpoiler: true },
        location: 'Vile Peaks Salvage Yard',
        weaknesses: 'No elemental weaknesses; vulnerable to Deprotect and Deshell.',
        staggerNotes: 'Sazh SYN buffs + Vanille SAB debuffs double stagger output; reapply debuffs after Steam Clean.',
        recommendedParty: 'Sazh / Lightning / Vanille (Fixed)',
        paradigms: [
          { name: 'Smart Bomb', roles: ['RAV', 'RAV', 'SAB'], usage: 'Push chain while applying or reapplying debuffs' },
          { name: 'Bully', roles: ['SYN', 'COM', 'SAB'], usage: 'Establish buffs & debuffs while holding chain' },
          { name: 'Relentless Assault', roles: ['RAV', 'COM', 'RAV'], usage: 'Sustained stagger damage' },
          { name: 'Tri-disaster', roles: ['RAV', 'RAV', 'RAV'], usage: 'Rapid stagger push' },
          { name: 'Diversity', roles: ['RAV', 'COM', 'MED'], usage: 'Recover from Wrecking Ball / fire damage' },
        ],
        strategy: [
          'Equip the Devastated Dreams Ember Ring on Sazh for round 2 fire attacks.',
          'Open with Bully/Smart Bomb, reapply debuffs after Steam Clean, heal in Diversity, and burn during Stagger.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 3, Sazh’s Commando & Lightning’s Medic (after round 2)',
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
          'Scan Corps Marksman and Milvus Velocycle in Bioweapons Maintenance with Libra before the boss elevator.',
          'Grab Hawkeye (Research Corridor ledge guarded by Vespids), Edged Carbine (Field Trial Range N guarded by Barbed Specter), and the final Ethersol near the Bioweapons Maintenance save station.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch05-cp-01',
        label: 'Loot Hawkeye (Research Corridor) & Edged Carbine (Field Trial Range N) + final Ethersol',
        detail:
          'Hawkeye sits on the Research Corridor ledge guarded by Vespids (Hope’s highest raw Magic weapon); Edged Carbine is in Field Trial Range N guarded by a Barbed Specter. Grab the final Ethersol by the Bioweapons Maintenance save station before riding the boss elevator.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Taking the Bioweapons Maintenance elevator triggers Aster Protoflorian and seals Chapter 5.',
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
        label: 'Toggle BOTH weather states in Rain-spotted Vale & scan all 6 Sunleth-exclusive enemies',
        detail:
          'Scan Flandragora, Hedge Frog, Scalebeast, Mud Frog (RAIN weather), Garchimacera, and Wyvern (SUNNY weather) with Libra before Hemmed in Stone. (Gremlin also appears here, but first appears in Ch. 4.)',
        tags: ['base', 'missable'],
        cutoffWarning: 'Entering Hemmed in Stone for Enki & Enlil seals Sunleth permanently.',
      },
      {
        id: 'ch06-cp-04',
        label: 'Defeat Chapter 6 Twin Bosses (100% Fulmen & Riptide Ring drops! Unlocks Stage 5)',
        detail:
          'One is weak to Water (immune Lightning); the other is weak to Lightning (immune Water). Vanille’s Poison + Deprotect/Deshell paired with Sazh’s Bravery/Faith + Enwater/Enthunder melts them one at a time (focus Enlil with Water first, then Enki with Lightning). Bonus: Enlil drops a guaranteed Fulmen Ring and Enki drops a guaranteed Riptide Ring — NEVER sell either!',
        spoilerDetail: 'Bosses: Enki (100% Riptide Ring) & Enlil (100% Fulmen Ring).',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-rebellion',
      },
    ],
    bosses: [
      {
        id: 'boss-ch06-enki-enlil',
        name: { safe: 'Chapter 6 Twin Beasts', real: 'Enki & Enlil', isSpoiler: true },
        location: 'Sunleth Overlook',
        weaknesses: 'Enlil is weak to Water (immune Lightning), Enki is weak to Lightning (immune Water); both vulnerable to Poison/Deprotect/Deshell.',
        staggerNotes: 'Focus Enlil first with Water to stop dual AoE blasts, then switch to Lightning for Enki.',
        recommendedParty: 'Vanille / Sazh (Fixed)',
        paradigms: [],
        strategy: [
          'Buff Bravery/Faith + Enwater/Enthunder with Sazh while Vanille scans both (or uses a Librascope) and applies Poison/Deprotect/Deshell.',
          'Focus Enlil first with Water during Stagger, then refresh buffs/debuffs and finish Enki with Lightning.',
        ],
        dropsAndRewards: 'Guaranteed Riptide Ring (Enki) & Fulmen Ring (Enlil) + Unlocks Crystarium Stage 5',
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
      'Four distinct progressive cutoffs: Nutriculture Complex (Aqua Ring + Lucidon Intel), Rivera Towers (Snow/Hope’s first Ushumgal Subjugator), Lightning/Fang’s urban pass (Gae Bolg in Western Promenade, Axis Blade in Central Arcade), and the Estheim Residence attack before Havoc Skytank.',
    ponrBanners: [
      {
        id: 'ponr-ch07',
        severity: 'critical',
        title: '4 Progressive Lockouts — Nutriculture, Rivera Towers, Urban Pass & Residence',
        when: 'Nutriculture exit platform → Rivera Towers boss → Lightning/Fang segment switch → Havoc Skytank',
        consequence: 'Each sub-area seals permanently on transition. Scan BOTH Ushumgal Subjugator fights (separate Datalog rows!) and all 4 Havoc Skytank parts.',
        checklistBeforeProceeding: [
          'Nutriculture Complex: flip side-platform switches for BOTH rooms (Holy Water ×4 / Phoenix Down, then Mobius Coil ×2 / Aqua Ring) and scan Nutriculture-exclusive Lucidon (appears on walkways AND optional side room).',
          'Rivera Towers: sweep spheres (including Paladin) before Snow/Hope’s Ushumgal Subjugator #1.',
          'Lightning/Fang pass: loot Gae Bolg (Western Promenade) and Axis Blade (Central Arcade) — NOT in Rivera Towers.',
          'Estheim Residence defense: grab Brawler’s Wristband & Vidofnir detours before Havoc Skytank (scan all 4 hull/turret targets!).',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch07-cp-01',
        label: 'Open both Nutriculture switch rooms (Aqua Ring) & scan Lucidon',
        detail:
          'Before riding the Nutriculture exit platform to street level, operate the side-platform switches to open both side rooms (Holy Water ×4 + Phoenix Down, then Mobius Coil ×2 + Aqua Ring). Scan Lucidon (exclusive to Nutriculture Complex — found on walkways as well as the optional Flanitor/Lucidon room).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Taking the Nutriculture exit platform to street level seals it immediately.',
        linkedTreasureId: 'acc-aqua-ring',
      },
      {
        id: 'ch07-cp-02',
        label: 'Sweep Rivera Towers (Paladin), Lightning/Fang pass (Gae Bolg, Axis Blade) & Residence (Vidofnir, Brawler’s Wristband)',
        detail:
          'Sweep Rivera Towers before Snow/Hope’s Ushumgal Subjugator #1. During Lightning/Fang’s separate pass, grab Gae Bolg in Western Promenade and Axis Blade in Central Arcade. Scan Ushumgal Subjugator #2 in Felix Heights, then finish the Estheim Residence detours (Brawler’s Wristband) before Havoc Skytank.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Each party switch / boss trigger seals its sub-area permanently.',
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
        title: 'Last Chance — All 5 Nautilus Spheres & Chocobo Chick Prize',
        when: 'Passing the marker past the Clock Tower save station into Midlight Reaper → Brynhildr',
        consequence: 'All 5 Nautilus spheres become permanently inaccessible once Midlight Reaper triggers.',
        checklistBeforeProceeding: [
          'Park Square: Phoenix Down sphere.',
          'Chocobo Corral: examine the runaway chocobo chick FOUR times to spawn the Star Pendant sphere.',
          'The Mall: Spica Defenders sphere (Sazh).',
          'The Clock Tower: Guardian Amulet and Healer’s Staff (Vanille) spheres before passing the save station.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch08-cp-01',
        label: 'Collect all 5 Nautilus spheres (Phoenix Down, Star Pendant, Spica Defenders, Guardian Amulet, Healer’s Staff)',
        detail:
          'Grab Phoenix Down in Park Square, find the chocobo chick 4 times in Chocobo Corral for the conditional Star Pendant sphere, grab Spica Defenders in The Mall, and collect Guardian Amulet + Healer’s Staff at The Clock Tower before passing the save station.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Passing the marker beyond the Clock Tower save station triggers Midlight Reaper → Brynhildr.',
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
        title: 'Progressive Flagship Lockouts — Crew Corridors BEFORE Party Switch!',
        when: 'Exiting Crew Corridors → finishing Primary Engine Bay → Kalavinka Striker → Bridge Access finale boss',
        consequence: 'Do NOT wait until Bridge Access for Ember Ring! Exiting Crew Corridors switches control to Sazh/Vanille and seals Crew Corridors permanently.',
        checklistBeforeProceeding: [
          'Crew Corridors (Lightning/Fang/Hope): grab Ember Ring, Lifesaber, and Pandoran Spear BEFORE exiting Crew Corridors.',
          'Sazh/Vanille pass (Cargo Access → Rotary Shaft → Primary Engine Bay → External Berths): sweep every sphere (incl. Silicone Oil ×4 on External Berths high ledge) before finishing Primary Engine Bay.',
          'Starboard Weather Deck: grab Spark Ring in the last large deck area BEFORE Kalavinka Striker.',
          'Bridge Access: sweep Umbra & Whistlewind Scarf branches before walking past the final save station into the Chapter 9 boss (scan all 4 Pauldrons/Ailettes!).',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch09-cp-01',
        label: 'Loot Ember Ring, Lifesaber & Pandoran Spear (Crew Corridors) + Spark Ring (Starboard Weather Deck)',
        detail:
          'CRITICAL TIMING: Grab Ember Ring, Lifesaber, and Pandoran Spear BEFORE exiting Crew Corridors (where control switches to Sazh/Vanille). Finish Sazh/Vanille’s Cargo Access → Primary Engine Bay sweep, then grab Spark Ring in the last large Starboard Weather Deck area before Kalavinka Striker.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Exiting Crew Corridors seals Ember Ring immediately; Kalavinka seals Starboard Weather Deck; Bridge Access finale seals the flagship.',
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
    revisitNote: 'Sweep all Fifth Ark spheres and spawns BEFORE opening the Apse door to Bahamut (the blue walkway after Bahamut ends Chapter 10 permanently).',
    crystariumCap: 'ALL 6 ROLES unlock at Chapter 10 start; Stage 8 unlocks mid-chapter after the boss!',
    leadPartySafe: 'Full 6-character roster with free party leader selection',
    overview:
      'Secondary Roles unlock for all 6 characters at Chapter 10 start! Huge Enemy Intel alert: 3 spawned targets MUST be triggered and scanned here — Phosphoric Ooze → Merge (Alchemic Ooze), Imp → Conjure (Ahriman), and Berserker → Forge Blade (Berserker’s Centaurion Blade — a SEPARATE Datalog row from Ch. 11 Tyrant & Ch. 13 Immortal!).',
    ponrBanners: [
      {
        id: 'ponr-ch10',
        severity: 'critical',
        title: 'Last Chance — Fifth Ark Spawned Enemy Intel (3 Separate Centaurion Blades!)',
        when: 'Opening the Apse door to Bahamut (the blue walkway afterward exits Chapter 10 forever)',
        consequence: 'Alchemic Ooze, Ahriman, and Berserker’s Centaurion Blade are PERMANENTLY MISSABLE here. Chapter 13’s Immortal Blade is a DIFFERENT Datalog row and does NOT cover Chapter 10’s!',
        checklistBeforeProceeding: [
          'Trigger & Libra-scan all 3 Fifth Ark spawns: let Phosphoric Oozes cast Merge → Alchemic Ooze; let an Imp cast Conjure → Ahriman; let a Berserker cast Forge Blade → Centaurion Blade.',
          'Scan remaining Ark exclusives (Pulsework Knight, Circuitron, Noctilucale, Phosphoric Ooze, Stikini, Berserker, Greater Behemoth, Imp). Note: Skata’ne also returns in Ch. 11 Mah’habara Abandoned Dig.',
          'Loot Rigels (Hibernatorium), Alicanto (Inner Conduit), and Feymark (The Synthrona). Tetradic Crown is the mid-boss battle reward, not a field sphere.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch10-cp-01',
        label: 'Unlock Secondary Roles at start & defeat Chapter 10 Mid-Boss (Tetradic Crown battle reward + Stage 8)',
        detail:
          'All 6 roles open in Upper Traverse; keep buffs up against the mid-boss, shift to Sentinel/Medic during his aggressive stance, and retain the Tetradic Crown battle reward for Treasure Hunter!',
        spoilerDetail: 'Mid-Boss: Cid Raines (awards Tetradic Crown + Moogleworks shop pass).',
        tags: ['base'],
        linkedTreasureId: 'acc-tetradic-crown',
      },
      {
        id: 'ch10-cp-02',
        label: 'Trigger & scan all 3 Fifth Ark spawns (Alchemic Ooze, Ahriman, Berserker Centaurion Blade) + exclusives',
        detail:
          'Let Phosphoric Oozes Merge into Alchemic Ooze, let an Imp Conjure Ahriman, and let a Berserker Forge Blade into its Centaurion Blade — then scan each immediately! (Berserker, M49 Tyrant, and Ch. 13 Immortal Blades are THREE distinct Datalog rows.) Also scan Pulsework Knight, Circuitron, Noctilucale, Stikini, and Greater Behemoth.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Opening the Apse door / taking the blue walkway after Bahamut seals Chapter 10 permanently.',
      },
      {
        id: 'ch10-cp-03',
        label: 'Loot Rigels (Hibernatorium), Alicanto (Inner Conduit) & Feymark (Synthrona), then clear Fang’s Trial',
        detail:
          'Sweep all 15 Fifth Ark spheres before opening the Apse door to Fang’s Gestalt Trial (blue walkway after victory transitions to Chapter 11).',
        spoilerDetail: 'Trial: Bahamut.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Opening the Apse door to Bahamut.',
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
          'Confirming departure on the Oerba airship only temporarily closes Gran Pulse until the Chapter 13 Vallis Media portal — ordinary Gran Pulse spheres are NOT permanently missable! However, trigger the optional Yaschas Massif story Datalog scene before Ch. 12, and NEVER finish ALL SEVEN Cie’th Stone Circle Missions (56–62) until ready for Steppe Gui evolution.',
        checklistBeforeProceeding: [
          'Yaschas Massif optional scenes (NOT Enemy Intel or Analects): enter Paddraean Archaeopolis (Fang/Vanille scene), then walk back through Ascendant Scarp (Hope/Snow scene — adds a story Datalog entry!) before advancing to Chapter 12.',
          'Sulyya Springs: examine the water edge to raise hidden platforms for Uraninite + Riptide Ring (1st raised platform) and Mnar Stone + Water Charm (2nd raised platform).',
          'Steppe Gui warning: completing ALL SEVEN of Missions 56–62 (not M62 alone) evolves most Steppe turtles into Long Gui / Shaolong Gui (M33 & M63 preserve Adamanchelid & Adamantortoise Intel).',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch11-cp-01',
        label: 'Trigger Yaschas Massif optional scenes (Paddraean → Ascendant Scarp) & unlock early Waystones (M04/06/08/09)',
        detail:
          'Visit Yaschas Massif for Missions 03–07 (Mission 07 unlocks R&D Depot!). Enter Paddraean Archaeopolis for the Fang/Vanille scene, then walk back through Ascendant Scarp for the Hope/Snow scene (adds a story Datalog entry — neither scene is an Enemy Intel scan or Analect).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Trigger the Paddraean Archaeopolis → Ascendant Scarp story Datalog scene before departing for Chapter 12.',
        linkedMissionNumber: 7,
      },
      {
        id: 'ch11-cp-02',
        label: 'Collect all 6 finite Elemental Charms (incl. Sulyya Springs raised platforms)',
        detail:
          'Fire/Ice/Lightning/Wind/Earth Charms are in Archylte Steppe spheres (2nd Ice Charm in Mah’habara); Water Charms are in Font of Namva & Sulyya Springs (examine the water in Sulyya Springs to raise platforms: 1st has Uraninite + Riptide Ring, 2nd has Mnar Stone + Water Charm). Never sell your last Charm or Ring recovery route!',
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
        dropsAndRewards: 'Guaranteed Goddess’s Favor drop + Analect XII + Unlocks Crystarium Stage 9 & Mission 55 prerequisite',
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
      'Grand Prix Circuit NEVER reopens after the Skywalk exit cutscene! The Chapter 13 Eden portal allows backtracking at least to the Leviathan Plaza Adamantoise (safe practice: sweep Siren Park on first pass before entering Leviathan Plaza).',
    crystariumCap: 'No new Crystarium stage in Chapter 12 (remains Stage 9)',
    leadPartySafe: 'Full 6-character roster',
    overview:
      'High-intensity gauntlet through Eden. Grab Lionheart & 9,240 Gil in Grand Prix Circuit before the Skywalk cutscene, scan the SEPARATE Chapter 12 Targeting Beacon (15,840 HP) deployed by Sanctum Seraph on The Skywalk, collect Siren Park’s single sphere containing Blaze Ring ×2, and KILL the Leviathan Plaza Adamantoise before approaching the breakable glass floor!',
    ponrBanners: [
      {
        id: 'ponr-ch12',
        severity: 'critical',
        title: 'Last Chance — Grand Prix Circuit, Ch. 12 Targeting Beacon & Breakable Glass',
        when: 'Exiting Grand Prix Circuit → taking the Skywalk elevator to Expressway → approaching Leviathan Plaza glass',
        consequence:
          'Grand Prix Circuit seals permanently. Chapter 12’s 15,840-HP Targeting Beacon is a DISTINCT Datalog entry from Chapter 4’s! Once the Leviathan Plaza glass breaks, any unopened sphere on it (Particle Accelerator ×6 left / Plush Chocobo right) is lost forever.',
        checklistBeforeProceeding: [
          'Grand Prix Circuit: grab Lionheart (by the float) and 9,240 Gil (catwalk right of 2nd platform) BEFORE the exit cutscene to Skywalk.',
          'The Skywalk (final formation before Expressway elevator): leave a Sanctum Seraph alive alongside the Bulwarker until the Seraph deploys the 15,840-HP Targeting Beacon — scan BOTH Beacon and Bulwarker!',
          'First-pass weapon & ring sweep: Rebel Heart & Otshirvani (Expressway), Punisher (Ramuh Interchange), single sphere of Blaze Ring ×2 & Champion’s Badge (Siren Park), Antares Deluxes (Leviathan Plaza), Mistilteinn (Edenhall Grand Foyer), Power Glove (Edenhall).',
          'Leviathan Plaza glass: KILL the plaza Adamantoise BEFORE approaching the glass to guarantee BOTH Particle Accelerator ×6 (left) and Plush Chocobo (right). Do NOT rely on trying to sidestep while it lives!',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch12-cp-01',
        label: 'Loot Grand Prix Circuit (Lionheart, 9,240 Gil) & scan Ch. 12 Targeting Beacon (15,840 HP) on Skywalk',
        detail:
          'Collect Lionheart near the float and 9,240 Gil on the catwalk right of the 2nd platform before the Skywalk cutscene. In the final Skywalk battle before the elevator to Expressway, leave a Sanctum Seraph alive with the Bulwarker until the Seraph deploys the separate 15,840-HP Targeting Beacon — scan BOTH before advancing!',
        tags: ['base', 'missable'],
        cutoffWarning: 'Grand Prix Circuit exit cutscene; taking the Skywalk elevator to Expressway.',
      },
      {
        id: 'ch12-cp-02',
        label: 'Sweep Expressway/Ramuh/Siren Park (1 sphere of Blaze Ring ×2) & kill Plaza Adamantoise for BOTH glass spheres',
        detail:
          'Collect Rebel Heart & Otshirvani (Expressway), Punisher (Ramuh Interchange), Siren Park’s single sphere containing Blaze Ring ×2 (lower-park right branch) & Champion’s Badge, Antares Deluxes (Leviathan Plaza), Mistilteinn (Edenhall Grand Foyer), and Power Glove (Edenhall). For Leviathan Plaza’s breakable glass (Particle Accelerator ×6 left, Plush Chocobo right), KILL the Adamantoise first (or return via Ch. 13’s Eden portal at Stage 10) so the glass never shatters before looting both!',
        tags: ['base', 'missable'],
        cutoffWarning: 'Shattering Leviathan Plaza glass loses unopened spheres permanently; sweep Siren Park before Leviathan Plaza.',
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
      'Tesseracts platforms seal PROGRESSIVELY at each fal’Cie rearrangement (not just at Tiamat!). After Tiamat’s warp to Narthex, the deep Tesseracts route & Wladislaus area vanish forever, though the Narthex portal still returns to the opening entrance hub (with Gran Pulse & Eden portals) on a Clear Save.',
    crystariumCap: 'Stage 10 unlocks AFTER clearing the final boss & loading your Clear Save',
    leadPartySafe: 'Full 6-character roster — postgame continues seamlessly from Clear Save',
    overview:
      'PROGRESSIVE ONE-WAY DUNGEON ALERT: Do NOT wait until Tiamat Eliminator to sweep The Tesseracts! Each fal’Cie platform rearrangement seals prior sections behind you (23 Tesseracts spheres across Sections 1–6 + 1 Narthex Ethersol sphere). Scan all Tesseract-exclusive enemies (including Immortal’s separate Centaurion Blade!) before each transfer.',
    ponrBanners: [
      {
        id: 'ponr-ch13-tesseracts',
        severity: 'critical',
        title: '4 PROGRESSIVE TESSERACTS LOCKS — Warn Before EACH Platform Rearrangement!',
        when: 'Section 3 fal’Cie statue → Section 4 Jabberwocky/Bandersnatch transfer → Section 5 Wladislaus statue → Post-Tiamat Narthex warp',
        consequence:
          'Each rearrangement permanently seals earlier Tesseract sections! The post-Tiamat warp closes the deep route forever (the entrance hub with Gran Pulse/Eden portals remains reachable from Narthex).',
        checklistBeforeProceeding: [
          'Sections 1–3 (BEFORE activating the Section 3 fal’Cie statue): scan Aquila Velocycle, Megrim Thresher & Dagonite; loot Aegisol ×2, Tear of Woe ×9, Gale Ring (left ramp), and Shamanic Spear (short Dagonite dead end — also buyable later at Gilgamesh, Inc.).',
          'Section 4 (BEFORE Jabberwocky & Bandersnatch transfer): loot Tetradic Crown detour, Starblossom Seed ×6, Black Mycelium ×8, and Rhodochrosite; scan Jabberwocky & Bandersnatch.',
          'Section 5 (BEFORE triggering the Wladislaus statue): let Immortal cast Forge Blade → scan Immortal’s Centaurion Blade, then take the WARP BEHIND IMMORTAL for Weirding Glyph, Adamant Bangle, Scarletite, and the unique Elixir sphere!',
          'Section 6 (BEFORE post-Tiamat warp to Narthex): scan Sanctum Templar, Wladislaus & Tiamat Eliminator (guaranteed Imperial Armlet drop!), and grab 3,000 & 5,000 Gil on the final ramps. (Narthex final 3 battles are replayable from Clear Save; scan BOTH Orphan forms manually.)',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch13-cp-01',
        label: 'Note the two Return Portals in the opening hub (Vallis Media & Eden — backtracks at least to Leviathan Plaza)',
        detail:
          'The Narthex portal returns to this opening hub even after Tiamat and on a Clear Save (Sacrifices remain available with less convenient respawns). Left portal returns to Gran Pulse; right portal returns to Eden.',
        tags: ['base'],
      },
      {
        id: 'ch13-cp-02',
        label: 'Scan all Tesseract exclusives BEFORE each transfer (incl. Immortal’s Centaurion Blade)',
        detail:
          'Sections 1–3: Aquila Velocycle, Megrim Thresher, Dagonite. Section 4: Jabberwocky & Bandersnatch. Section 5: Immortal AND its summoned Centaurion Blade (separate Datalog row from Ch. 10 Berserker & M49 Tyrant!). Section 6: Sanctum Templar, Wladislaus & Tiamat Eliminator (multiple Templar/Wladislaus encounters exist before Narthex).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Progressive locks at Section 3 statue, Section 4 duo, Section 5 Wladislaus, and post-Tiamat warp.',
      },
      {
        id: 'ch13-cp-03',
        label: 'Sweep all 23 Tesseracts spheres before each transformation (Gale Ring, Tetradic Crown, Warp Behind Immortal)',
        detail:
          'Section 3 (before fal’Cie statue): Aegisol ×2, Tear of Woe ×9, Gale Ring, Shamanic Spear (buyable at Gilgamesh, Inc., free here). Section 4 (before duo): Tetradic Crown, Starblossom Seed ×6, Black Mycelium ×8, Rhodochrosite. Section 5 (use WARP BEHIND IMMORTAL before Wladislaus statue!): Weirding Glyph, Adamant Bangle, Scarletite, and the unique Elixir sphere. Section 6: 3,000 & 5,000 Gil + Narthex Ethersol.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Each platform transformation seals prior Tesseracts spheres permanently.',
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
          'Remember: taking the warp AFTER this victory seals the deep Tesseracts route forever (entrance hub stays reachable from Narthex)!',
        ],
        dropsAndRewards: 'Guaranteed Imperial Armlet drop (saves 840,000 gil Dark Matter!)',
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
