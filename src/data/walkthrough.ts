import type { WalkthroughChapter } from '../types/guide';
import { BOSSES_CH07_TO_09 } from './walkthroughBosses07to09';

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
      'Lightning and Sazh open on the rail. The route switches groups several times, so use a separate Save Station slot before each stretch closes.',
    ponrBanners: [
      {
        id: 'ponr-ch01',
        severity: 'critical',
        title: 'Chapter 1 — One-way party switches',
        when: 'Each party switch (11-E, 6-W, Snow leaving 3-N) and Hope/Vanille examining their hover vehicle',
        consequence: 'Early segments seal immediately on party switch — you cannot backtrack with a later group. PSICOM Aerial Recon is Chapter 1-only.',
        checklistBeforeProceeding: [
          'Lightning/Sazh (13-E→11-E): grab the 50 Gil behind the 11-E landing spot and defeat the Aerial Recon on 12-E (Snow’s 3-N Recons finish its Bestiary checkmark).',
          'Snow (5-W→6-W): grab 50 Gil behind 5-W start and Iron Bangle left of post-cutscene 6-W start.',
          'Snow (3-N): grab Power Circle straight ahead on the main path and 100 Gil in the right-hand nook past the left stairs/catwalk before Snow leaves.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch01-cp-01',
        label: 'Finish the viaduct sweep and defeat the 12-E Recon',
        detail:
          'Check this off after grabbing all four spheres and winning the 12-E Recon battle. Its full Bestiary entry finishes later during Snow’s 3-N fight.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Switching from Lightning/Sazh on 11-E seals 13-E/12-E/11-E permanently.',
      },
      {
        id: 'ch01-cp-02',
        label: 'Win both opening Warmech rounds',
        detail:
          'Both rounds share a single Bestiary entry; the much later rematch is a separate enemy entry.',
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
        weaknesses: 'Use normal attacks; you cannot exploit elemental weaknesses in the opening battle.',
        staggerNotes: 'Do not try to force a stagger here. You have two ATB slots and Blitz consumes both.',
        recommendedParty: 'Lightning / Sazh (Fixed)',
        paradigms: [],
        strategy: [
          'Queue two Attacks per bar against the lone Warmech. Sazh follows your target.',
          'After the scene, repeat the same plan. If Wave Cannon leaves either character low, select Items → Potion; it heals the group without spending your attack bar.',
        ],
        dropsAndRewards: 'Potions after the second round. Confirm the Warmech’s white Bestiary checkmark at the first Save Station.',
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
        title: 'Chapter 2 — One-way ruins',
        when: 'Entering the final inner sanctum boss fight',
        consequence: 'The entire Chapter 2 structure seals permanently after victory.',
        checklistBeforeProceeding: [
          'Pick up Gladius (Lightning’s weapon) along with the Phoenix Down and Fortisol spheres on side paths.',
          'Keep the Doctor’s Code dropped by the chapter boss — never sell it.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch02-cp-01',
        label: 'Finish the Pulse Vestige sphere and pre-Libra sweep',
        detail:
          'Confirm all 11 spheres and the white Scandroid and Myrmidon Bestiary checkmarks. Earlier routes are already closed, so use your segment saves if you missed something.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Backtrack on the Sacrarium and Ambulatory return passes. The two House of Stairs spheres must be picked up on their own visits.',
        linkedTreasureId: 'lightning-gladius',
      },
      {
        id: 'ch02-cp-02',
        label: 'Defeat Chapter 2 Boss & both Manipulators (3 Bestiary entries) and keep Doctor’s Code',
        detail:
          'Destroy both the Right Manipulator and Left Manipulator before finishing the core — all three have separate Bestiary entries. Its guaranteed drop is Doctor’s Code, one of only three copies in the game, so hold onto it.',
        spoilerDetail: 'Boss: fal’Cie Anima + Right Manipulator + Left Manipulator.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Defeat both Manipulators before finishing the core, and never sell Doctor’s Code.',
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
          'Destroy both 300-HP Manipulators (Right Manipulator and Left Manipulator) at least once so each completes its own Bestiary entry.',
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
    leadPartySafe: 'Lightning / Snow / Vanille, then Lightning / Vanille / Sazh; Snow solo trial',
    overview:
      'Paradigms and Crystarium (Stage 1) open early, while Techniques and Libra unlock mid-chapter at the Alpha Behemoth tutorial (defeat early Ghoul, Wight, Warden, Enforcer, and Bloodfang Bass packs along the way since they do not return afterward). Grab the first Spark Ring in Forgotten Commons.',
    ponrBanners: [
      {
        id: 'ponr-ch03',
        severity: 'critical',
        title: 'Chapter 3 — Frozen lakebed cutoff',
        when: 'Climbing the stairs into the final Chapter 3 boss encounter',
        consequence: 'Lake Bresha and its Spark Ring and early weapon spheres close permanently.',
        checklistBeforeProceeding: [
          'Open the Spark Ring sphere in Forgotten Commons — never sell Elemental Rings.',
          'Collect Pearlwing Staff (Vanille) and Deneb Duellers (Sazh).',
          'Use Libra on every new enemy species and boss once Techniques open.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch03-cp-01',
        label: 'Activate Crystarium Stage 1 & set opening paradigms',
        detail:
          'Spend the first CP in the party’s available roles and set Relentless Assault and Solidarity before the fork. Techniques and Libra unlock later in Lake Bresha at the Alpha Behemoth tutorial.',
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
          'Pearlwing Staff is at the opening left fork in The Waters Stilled; Magician’s Mark is in Amid Timebound Waves (left behind the soldiers); Deneb Duellers is across the left tube in Encased in Crystal (with 240 Gil). Before climbing the Echoes of the Past stairs into Garuda Interceptor, grab Phoenix Down (right) and Librascope ×2 (left) by the final save station — and don’t miss the Librascope on the ledge behind the Alpha Behemoth tutorial.',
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
        id: 'boss-ch03-warmech',
        name: { safe: 'Manasvin Warmech (Rematch)', real: 'Manasvin Warmech (Ch. 3 Rematch)', isSpoiler: false },
        location: 'Lake Bresha — A Silent Maelstrom',
        weaknesses: 'Weak to Lightning and Water. Libra is still locked until the Alpha Behemoth ahead, and winning completes this new Bestiary entry automatically.',
        staggerNotes: '32,400 HP; staggers at 160% and can still attack while staggered.',
        recommendedParty: 'Lightning / Snow / Vanille (fixed)',
        partyOrder: ['Lightning', 'Snow', 'Vanille'],
        paradigms: [
          { name: 'Solidarity', roles: ['COM', 'SEN', 'MED'], usage: 'Start here to survive its opening burst. Repair HP before shifting.', isDefault: true },
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Push chain after the burst. Go back to Solidarity when the next Wave Cannon or Crystal Rain appears.' },
        ],
        strategy: [
          'Stay defensive through Wave Cannon and the following Crystal Rain. Use a Potion if Vanille cannot catch up.',
          'Stagger to finish; do not ignore the next attack cue just because the gauge is orange.',
        ],
        dropsAndRewards: 'Digital Circuit. Your party changes immediately after the battle.',
      },
      {
        id: 'boss-ch03-garuda',
        name: { safe: 'Chapter 3 Winged Mech', real: 'Garuda Interceptor', isSpoiler: true },
        location: 'Lake Bresha Ruins',
        weaknesses: 'Weak to Wind; immune to Earth.',
        staggerNotes: 'Staggering removes its Phase 2 barrier cleanly.',
        recommendedParty: 'Lightning / Vanille / Sazh (Fixed)',
        partyOrder: ['Lightning', 'Vanille', 'Sazh'],
        paradigms: [
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Fast stagger build' },
          { name: 'Diversity', roles: ['COM', 'MED', 'RAV'], usage: 'Sustain while keeping chain alive' },
        ],
        strategy: [
          'Open in Relentless Assault. Libra reveals the Wind weakness to allies such as Sazh if he learned Aero.',
          'When it circles for Hellstorm Bolt, go to Diversity if the party is not healthy enough to take the hit. After healing, finish the Stagger in Relentless Assault.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 2, Sazh’s Synergist & Vanille’s Saboteur',
      },
      {
        id: 'boss-ch03-shiva',
        name: { safe: 'Snow’s Gestalt Trial', real: 'Shiva Sisters (Nix & Stiria)', isSpoiler: true },
        location: 'Lake Bresha Crystallized Basin',
        weaknesses: 'Won by filling the Gestalt Gauge rather than reducing HP to zero.',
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
      'Keep an eye on missables here: two Ember Rings, two Spark Rings (including Hope’s one-run Pulse Armament walker sequence), and the Chapter 4 Targeting Beacon (975 HP). Missable here — Chapter 12’s 15,840-HP Targeting Beacon is a different enemy entry.',
    ponrBanners: [
      {
        id: 'ponr-ch04',
        severity: 'critical',
        title: 'Chapter 4 — Pulse Armament cutoff & Targeting Beacon',
        when: 'Finishing Hope’s Pulse Armament sequence, leaving Scavenger’s Trail, and walking toward open sky after Scrap Processing',
        consequence: 'The 975-HP Chapter 4 Targeting Beacon is missable here — Chapter 12’s 15,840-HP Targeting Beacon is a separate Bestiary entry and won’t fill it in. Pulse Armament also cannot be replayed once completed.',
        checklistBeforeProceeding: [
          'Scavenger’s Trail (Hope’s Pulse Armament): clear all 43/43 enemies (trampling stragglers counts) to guarantee the Spark Ring prize sphere, with 40+ Sweeping Blow kills if you want the 999 Gil bonus.',
          'Scavenger’s Trail (Combat): keep both a PSICOM Tracker and an Uhlan alive until the Tracker deploys the 975-HP Targeting Beacon, then scan it immediately.',
          'Collect the Ember Ring in Devastated Dreams and Scrap Processing, Ninurta, the upper Scavenger’s Trail Spark Ring, and 300 Gil in the Scrap Processing exit tunnel before walking toward open sky.',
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
        label: 'Finish both walker rounds and unlock Stage 3',
        detail: 'The second victory opens Sazh’s Commando and Lightning’s Medic. The separate one-run walker challenge comes later.',
        spoilerDetail: 'Mid-boss: Dreadnought. Both rounds share one Bestiary entry.',
        tags: ['base'],
      },
      {
        id: 'ch04-cp-03',
        label: 'Scan Ch. 4 Targeting Beacon (975 HP — missable here) & upper Spark Ring',
        detail:
          'Keep the Tracker and Uhlan alive until the Tracker deploys the Beacon, then use a Librascope once it appears. Chapter 12’s Targeting Beacon is a separate Bestiary entry, so don’t leave without this one. Take the upper Spark Ring before you leave.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Leaving Scavenger’s Trail seals the 975-HP Targeting Beacon permanently.',
        linkedTreasureId: 'acc-spark-ring',
      },
      {
        id: 'ch04-cp-04',
        label: 'Finish the Scrap Processing treasure detours',
        detail: 'Check the generator branches and the final 300 Gil sphere in the exit tunnel before walking into the open.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Walking toward open sky switches away from this route for good.',
      },
    ],
    bosses: [
      {
        id: 'boss-ch04-dreadnought',
        name: { safe: 'Chapter 4 Heavy Walker', real: 'Dreadnought', isSpoiler: true },
        location: 'Vile Peaks Salvage Yard',
        weaknesses: 'No elemental weaknesses; vulnerable to Deprotect and Deshell.',
        staggerNotes: 'Sazh SYN buffs + Vanille SAB debuffs double stagger output; reapply debuffs after Steam Clean.',
        recommendedParty: 'Sazh / Lightning / Vanille (fixed); use the deck above.',
        paradigms: [],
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
        staggerNotes: 'Open in Symbiosis (Lightning MED / Hope SYN). Ullr’s Shield is your safe window for Dualcasting, not an attack to guard against.',
        recommendedParty: 'Lightning / Hope (Fixed)',
        paradigms: [],
        strategy: [
          'Heal immediately on turn 1 while Hope casts Protect/Shell.',
          'When Ullr’s Shield appears, use Dualcasting to fill the gauge. Return to a healing setup when the next combo begins. Press the on-screen Gestalt command when full.',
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
    revisitNote: 'Collect on your first pass; the final boss lift closes the forest route.',
    crystariumCap: 'Stage 4 unlocked after Chapter 5 end boss',
    leadPartySafe: 'Hope leads Lightning through Site K; Lightning leads after the ten-Crawler fight.',
    overview:
      'Pick up Edged Carbine and Hawkeye (Hope’s top Magic boomerang), and scan the missable Corps Marksman and Milvus Velocycle in Bioweapons Maintenance before riding the final lift.',
    ponrBanners: [
      {
        id: 'ponr-ch05',
        severity: 'critical',
        title: 'Chapter 5 — Research wilds & missable Bestiary scans',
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
        label: 'Collect Hawkeye and Edged Carbine',
        detail:
          'Hawkeye is in the Research Corridor by the Vespids. Edged Carbine is in Trial Range N by the Barbed Specter. They increase Magic for Hope and Lightning respectively.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Taking the Bioweapons Maintenance elevator triggers Aster Protoflorian and seals Chapter 5.',
        linkedTreasureId: 'hope-hawkeye',
      },
      {
        id: 'ch05-cp-02',
        label: 'Complete Corps Marksman & Milvus Velocycle Bestiary entries',
        detail:
          'The last formation before the Bioweapons Maintenance lift has Marksmen and a Milvus Velocycle — confirm both white checkmarks. If Watchman is still incomplete, head back to the earlier patrols, as it’s a separate encounter.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Taking the final lift to the Chapter 5 end boss.',
      },
      {
        id: 'ch05-cp-03',
        label: 'Win the Chapter 5 boss fight and unlock Stage 4',
        detail:
          'The boss shifts its elemental affinity mid-fight and absorbs its active element. Cast Libra and cancel queued spells of the absorbed element.',
        spoilerDetail: 'Boss: Aster Protoflorian.',
        tags: ['base'],
      },
    ],
    bosses: [
      {
        id: 'boss-ch05-aster',
        name: { safe: 'Chapter 5 Bio-Specimen', real: 'Aster Protoflorian', isSpoiler: true },
        location: 'Bioweapons Upper Arena',
        weaknesses: 'Halves elemental damage initially. Exoproofing makes it absorb the named element and exposes the opposite weakness.',
        staggerNotes: 'Use Libra and cancel queued attacks of the absorbed element. Non-elemental Attack or Ruin is reliable if your current spells are a poor match.',
        recommendedParty: 'Lightning / Hope (Fixed)',
        paradigms: [],
        strategy: [
          'Open in Supersoldier (Lightning COM / Hope SYN) to get Protect and Shell. Use Slash & Burn to build chain and War & Peace to recover.',
          'Heal for Efflorescence. If Lightning has learned Launch, use it during Stagger to limit retaliation.',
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
    leadPartySafe: 'Vanille / Sazh (2-member party)',
    overview:
      'An important chapter for Treasure Hunter and the Bestiary. Pick up both the Aqua Ring (Rain-spotted Vale) and an early Doctor’s Code (Sun-dappled Trail side path), and flip the weather orbs to scan all six Sunleth-exclusive enemies.',
    ponrBanners: [
      {
        id: 'ponr-ch06',
        severity: 'critical',
        title: 'Chapter 6 — Aqua Ring, Doctor’s Code & six weather-locked enemies',
        when: 'Triggering the twin end-boss fight at the end of Sunleth',
        consequence: 'All six Sunleth-exclusive Bestiary entries and its spheres vanish permanently once you enter the boss fight.',
        checklistBeforeProceeding: [
          'Pick up Aqua Ring in Rain-spotted Vale and keep it for Riptide → Nereid Ring.',
          'Pick up Doctor’s Code on the Sun-dappled Trail side path after the Gremlins.',
          'Toggle weather orbs to encounter and scan Flandragora, Hedge Frog, Scalebeast, Mud Frog, Garchimacera, and Wyvern.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch06-cp-01',
        label: 'Loot Doctor’s Code (Sun-dappled Trail) & Belladonna Wand',
        detail:
          'Take the optional side path after the Gremlins on Sun-dappled Trail for Doctor’s Code (one of only three copies in the game). Belladonna Wand is also here and stays Vanille’s best debuffing weapon all game.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Completing Chapter 6 seals Sunleth permanently.',
        linkedTreasureId: 'acc-doctors-code',
      },
      {
        id: 'ch06-cp-02',
        label: 'Loot Aqua Ring (Rain-spotted Vale)',
        detail:
          'Hold onto this Aqua Ring — keeping it gives you a clean Water Ring upgrade path (Aqua → Riptide → Nereid Ring) without spending your backup Water Charm.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Triggering the Chapter 6 boss encounter.',
        linkedTreasureId: 'acc-aqua-ring',
      },
      {
        id: 'ch06-cp-03',
        label: 'Toggle both weather states in Rain-spotted Vale & scan all six Sunleth-exclusive enemies',
        detail:
          'Scan Flandragora, Hedge Frog, Scalebeast, and Mud Frog in rain, plus Garchimacera and Wyvern in sunshine, before Hemmed in Stone. (Gremlin also appears here, though you first met it in Chapter 4.)',
        tags: ['base', 'missable'],
        cutoffWarning: 'Entering Hemmed in Stone for Enki & Enlil seals Sunleth permanently.',
      },
      {
        id: 'ch06-cp-04',
        label: 'Defeat Chapter 6 Twin Bosses (guaranteed Fulmen & Riptide Ring drops; unlocks Stage 5)',
        detail:
          'One is weak to Water and immune to Lightning; the other is weak to Lightning and immune to Water. Vanille’s Poison and defense debuffs paired with Sazh’s Bravery, Faith, and En-spells bring them down one at a time (focus Enlil with Water first, then Enki with Lightning). Enlil drops a guaranteed Fulmen Ring and Enki drops a guaranteed Riptide Ring — keep both.',
        spoilerDetail: 'Bosses: Enki (Riptide Ring) and Enlil (Fulmen Ring).',
        tags: ['base'],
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
    leadPartyReal: 'Lightning/Hope, Snow/Hope, Fang/Lightning, then a trio with Hope',
    overview:
      'Four distinct progressive cutoffs: Nutriculture Complex (Aqua Ring + Lucidon Intel), Rivera Towers (Snow/Hope’s first Ushumgal Subjugator), Lightning/Fang’s urban pass (Gae Bolg in Western Promenade, Axis Blade in Central Arcade), and the Estheim Residence attack before Havoc Skytank.',
    ponrBanners: [
      {
        id: 'ponr-ch07',
        severity: 'critical',
        title: 'Chapter 7 — Four progressive lockouts (Nutriculture, Rivera Towers, Urban Pass & Residence)',
        when: 'Nutriculture exit platform → Rivera Towers boss → Lightning/Fang segment switch → Havoc Skytank',
        consequence: 'Each sub-area seals permanently on transition. Scan both Ushumgal Subjugator fights (separate Bestiary entries) and all four Havoc Skytank parts.',
        checklistBeforeProceeding: [
          'Nutriculture Complex: flip side-platform switches for both rooms (Holy Water ×4 / Phoenix Down, then Mobius Coil ×2 / Aqua Ring) and scan the Nutriculture-exclusive Lucidon (found on walkways and in the second side room).',
          'Pedestrian Terraces: take Paladin on the raised central platform before the ice-drop scene. Rivera Towers: take Vidofnir before Snow and Hope’s pursuit boss.',
          'Fang and Lightning: take Gae Bolg in Western Promenade and Axis Blade in Central Arcade.',
          'Estheim Residence: take Brawler’s Wristband and scan an Aerial Sniper during the one-time TV raid. Use a Librascope on all five targets of the final battle.',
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
        label: 'Finish the towers, promenade, arcade, and residence sweeps',
        detail:
          'Take Paladin in Pedestrian Terraces and Vidofnir in Rivera Towers. On the next pass, take Gae Bolg in Western Promenade and Axis Blade in Central Arcade. At the residence, take Brawler’s Wristband and confirm your Bestiary entries from the one-time TV raid before going to the escape door.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Each party switch / boss trigger seals its sub-area permanently.',
      },
      {
        id: 'ch07-cp-03',
        label: 'Defeat Chapter 7 Final Boss (Unlocks Stage 6 & Instrument of Shame)',
        detail:
          'Scan all five targets at the start. Destroy both turrets and hulls; then expose the Main Cannon and finish the airship.',
        spoilerDetail: 'Bosses: Ushumgal Subjugator (×2) and Havoc Skytank.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-shame',
      },
    ],
    bosses: BOSSES_CH07_TO_09['ch-07'],
  },
  {
    id: 'ch-08',
    chapterNumber: 8,
    safeTitle: 'City of Dreams',
    realTitle: 'Nautilus',
    isTitleSpoiler: true,
    regionSummary: 'Entertainment park and clockwork plaza.',
    revisitable: 'never',
    revisitNote: 'Set Vanille’s equipment before Midlight Reaper. Finish the park before starting the trial from the Keep.',
    crystariumCap: 'No new Crystarium stage in Chapter 8 (remains Stage 6)',
    leadPartySafe: 'Sazh / Vanille (2-member party)',
    overview:
      'Short story-heavy chapter with an optional Sheep/Chocobo park diversion, Spica Defenders sphere, Midlight Reaper boss, and Sazh’s Gestalt Trial.',
    ponrBanners: [
      {
        id: 'ponr-ch08',
        severity: 'warning',
        title: 'Chapter 8 — All five Nautilus spheres & Chocobo Chick prize',
        when: 'Passing the marker past the Clock Tower save station into Midlight Reaper → Brynhildr',
        consequence: 'Winning Midlight Reaper removes Vanille from the field party. Sweep all five spheres before that fight so you can save and set up both battles together.',
        checklistBeforeProceeding: [
          'Park Square: Phoenix Down sphere.',
          'Chocobo Corral: find the runaway chocobo chick four times to spawn the Star Pendant sphere.',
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
          'Midlight Reaper is weak to Fire and Ice and immune to Lightning. In Sazh’s Gestalt Trial, avoid Fire completely (the boss absorbs it) — buff with Synergist and build chain with Ice and physical hits.',
        spoilerDetail: 'Trial: Brynhildr.',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-wrath',
      },
    ],
    bosses: BOSSES_CH07_TO_09['ch-08'],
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
      'Your full roster reunites near Bridge Access. Pick up both the Ember Ring (Crew Corridors) and Spark Ring (Starboard Weather Deck), plus Lifesaber, Pandoran Spear, Umbra, and Whistlewind Scarf.',
    ponrBanners: [
      {
        id: 'ponr-ch09',
        severity: 'critical',
        title: 'Chapter 9 — Progressive flagship lockouts (last Crew Corridors return from Rotary Shaft)',
        when: 'Leaving Rotary Shaft → finishing Primary Engine Bay → Weather Deck exit → final Bridge door',
        consequence: 'Take the Ember Ring on the first pass. When Lightning returns in Rotary Shaft, use the door behind her for the last Crew Corridors backtrack before the next exit.',
        checklistBeforeProceeding: [
          'Lightning’s trio: collect Landing Deck, External Berths (4 Silicone Oils on the high ledge), Crew Corridors, and Rotary Shaft spheres before the Rotary Shaft exit marker.',
          'Sazh and Vanille: open both Cargo Access spheres and both Engine Bay spheres before the forced battle at the Engine Bay exit.',
          'Starboard Weather Deck: grab Spark Ring in the last large deck area before Kalavinka Striker.',
          'Bridge Access: sweep the Umbra and Whistlewind Scarf branches before walking past the final save station into the Chapter 9 boss, and scan all four Pauldrons and Ailettes.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch09-cp-01',
        label: 'Loot Ember Ring, Lifesaber & Pandoran Spear (Crew Corridors) + Spark Ring (Starboard Weather Deck)',
        detail:
          'Take Ember Ring, Lifesaber, and Pandoran Spear on the first Crew Corridors pass. If you missed any, turn around as soon as Lightning returns after Cargo Access, before leaving Rotary Shaft. Take the Spark Ring on Weather Deck before the Striker pair.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Finish Crew Corridors before leaving Rotary Shaft; sweep the Weather Deck before the twin striker fights and the flagship before the final bridge door.',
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
          'Scan the four attachments and main body together before destroying anything. Deal direct damage during Destrudo’s charge, then recover with Combat Clinic before it lands.',
        spoilerDetail: 'Bosses: Kalavinka Striker (absorbs Lightning!) and Barthandelus (1st encounter).',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-truth',
      },
    ],
    bosses: BOSSES_CH07_TO_09['ch-09'],
  },
  {
    id: 'ch-10',
    chapterNumber: 10,
    safeTitle: 'The Hidden Facility',
    realTitle: 'The Fifth Ark',
    isTitleSpoiler: true,
    regionSummary: 'Subterranean training facility beneath Cocoon.',
    revisitable: 'never',
    revisitNote: 'Do the Ark sweep before entering the Vaults. The closing door cuts off the earlier halls; two Berserkers remain inside.',
    crystariumCap: 'Stage 7 at entry; Secondary Roles & free leader selection open after the Upper Traverse stairs fight; Stage 8 unlocks after the mid-boss',
    leadPartySafe: 'Lightning leads for the opening stairs fight, then full 6-character roster with free leader selection',
    overview:
      'All six roles and free leader selection open right after the first Upper Traverse stairs fight. Watch closely for three summoned enemies to trigger and scan before entering the Vaults: Phosphoric Ooze → Merge (Alchemic Ooze), Imp → Conjure (Ahriman), and Berserker → Forge Blade (Berserker’s Centaurion Blade — a separate Bestiary entry from the Chapter 11 Tyrant’s and Chapter 13 Immortal’s Blades).',
    ponrBanners: [
      {
        id: 'ponr-ch10',
        severity: 'critical',
        title: 'Chapter 10 — Fifth Ark summoned enemies (three separate Centaurion Blades)',
        when: 'Entering the Vaults from Substratal Conflux',
        consequence: 'Alchemic Ooze, Ahriman, and the Berserker’s Centaurion Blade are missable here — Chapter 13’s Immortal Blade is a separate Bestiary entry and won’t fill in Chapter 10’s.',
        checklistBeforeProceeding: [
          'Trigger and scan all three Fifth Ark summons: let Phosphoric Oozes cast Merge for Alchemic Ooze, let an Imp cast Conjure for Ahriman, and let a Berserker cast Forge Blade for its Centaurion Blade.',
          'Scan remaining Ark exclusives (Pulsework Knight, Circuitron, Noctilucale, Phosphoric Ooze, Stikini, Berserker, Greater Behemoth, Imp). Skata’ne also returns in Ch. 11 Mah’habara Abandoned Dig.',
          'Pick up Rigels (Hibernatorium), Alicanto (Inner Conduit), and Feymark (The Synthrona). Tetradic Crown is the mid-boss battle reward, not a field sphere.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch10-cp-01',
        label: 'Unlock Secondary Roles in Upper Traverse & defeat Chapter 10 Mid-Boss (Tetradic Crown battle reward + Stage 8)',
        detail:
          'All six roles open in Upper Traverse; keep buffs up against the mid-boss, shift to Sentinel and Medic during his aggressive stance, and hold onto the Tetradic Crown battle reward for Treasure Hunter.',
        spoilerDetail: 'Mid-Boss: Cid Raines (awards Tetradic Crown + Moogleworks shop pass).',
        tags: ['base'],
        linkedTreasureId: 'acc-tetradic-crown',
      },
      {
        id: 'ch10-cp-02',
        label: 'Trigger & scan all 3 Fifth Ark spawns (Alchemic Ooze, Ahriman, Berserker Centaurion Blade) + exclusives',
        detail:
          'Let Phosphoric Oozes Merge into Alchemic Ooze, let an Imp Conjure Ahriman, and let a Berserker Forge Blade into its Centaurion Blade, scanning each as soon as it appears. (The Berserker, Mission 49 Tyrant, and Chapter 13 Immortal Blades are three separate Bestiary entries.) Also scan Pulsework Knight, Circuitron, Noctilucale, Stikini, and Greater Behemoth.',
        tags: ['base', 'missable'],
        cutoffWarning: 'The Vaults door closes behind you. Finish Ooze and Ahriman before crossing; Berserkers inside are a backup for their Blade.',
      },
      {
        id: 'ch10-cp-03',
        label: 'Loot Rigels (Hibernatorium), Alicanto (Inner Conduit) & Feymark (Synthrona), then clear Fang’s Trial',
        detail:
          'Sweep the 15 Ark spheres before the Vaults door. Mark this after Fang’s trial, before heading to the blue walkway onward.',
        spoilerDetail: 'Trial: Bahamut.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Entering the Vaults ends the earlier sphere sweep.',
        linkedAchievementId: 'ach-instrument-of-hope',
      },
    ],
    bosses: [
      {
        id: 'boss-ch10-raines',
        name: { safe: 'Chapter 10 Cavalry Officer', real: 'Cid Raines', isSpoiler: true },
        location: 'Fifth Ark Upper Chamber',
        weaknesses: 'No elemental weaknesses; vulnerable to Slow/Deprotect/Deshell (he cleanses via Metamorphose).',
        staggerNotes: 'Build your chain during Recovery Shift. Defend and heal through his Offensive Shift and Seraphic Ray.',
        recommendedParty: 'Use the party and Stage 7 deck in the route above.',
        paradigms: [],
        strategy: [
          'Reapply debuffs and defensive buffs after the phase change. Hope does not have Haste at this stage.',
          'Launch can interrupt retaliation during Stagger if the Commando has learned it.',
        ],
        dropsAndRewards: 'Tetradic Crown, Moogleworks shop, and Stage 8.',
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
          'Use Combat Clinic (Fang SEN / Lightning MED / Vanille MED) for the opening and whenever the combos overwhelm you.',
          'Build Gestalt with debuffs or chains in the gaps; do not chase an HP kill. Press Gestalt as soon as it fills.',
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
      'Welcome to the open world. Collect all six finite Elemental Charms (hold onto them until their Ring families are finished), unlock Chocobos through Mission 14, repair the village robot for Treasure Hunter later, and open useful Waystones. Save heavy endgame missions and Circle Missions 56–62 for Postgame Stage 10.',
    ponrBanners: [
      {
        id: 'ponr-ch11-scenes',
        severity: 'warning',
        title: 'Chapter 11 — Optional Yaschas scene & temporary departure',
        when: 'Boarding the airship after the Chapter 11 end boss',
        consequence:
          'Confirming departure on the Oerba airship only closes Gran Pulse temporarily until the Chapter 13 Vallis Media portal — ordinary Gran Pulse spheres are not permanently missable. Do trigger the optional Yaschas Massif story Datalog scene before Chapter 12, and hold off on finishing all seven Cie’th Stone Circle Missions (56–62) until you’re ready for Steppe turtle evolution.',
        checklistBeforeProceeding: [
          'Yaschas Massif optional scenes (not Bestiary entries or Analects): enter Paddraean Archaeopolis for the Fang/Vanille scene, then walk back through Ascendant Scarp for the Hope/Snow scene — that return walk adds a story Datalog entry before Chapter 12.',
          'Sulyya Springs: examine the water edge to raise hidden platforms for Uraninite + Riptide Ring (1st raised platform) and Mnar Stone + Water Charm (2nd raised platform).',
          'Steppe evolution warning: finishing all seven of Missions 56–62 (not Mission 62 alone) evolves most Steppe turtles into Long Gui and Shaolong Gui. Missions 33 and 63 keep normal Adamanchelid and Adamantortoise Bestiary entries available afterward.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch11-cp-01',
        label: 'See all three optional Yaschas Massif scenes',
        detail:
          'Walk through Tsubaddran Highlands into Paddraean Archaeopolis, then back through Ascendant Scarp. Walking the return leg matters; the scene there adds a story Datalog entry.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Take the Yaschas detour before following the story into Mah’habara.',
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
        label: 'Dig 20 buried treasures by Chocobo (Guaranteed Ribbon & Gysahl Wreath)',
        detail:
          'After unlocking Chocobos via Mission 14 (Gysahl Reins), digging 5 times guarantees Tetradic Crown, 10 guarantees Tetradic Tiara, and 20 guarantees Ribbon (and earns Gysahl Wreath).',
        tags: ['base', 'postgame'],
      },
      {
        id: 'ch11-cp-04',
        label: 'Clear Hope’s & Vanille’s Gestalt Trials and mandatory Tower Menhirrim (M21–M26)',
        detail:
          'Pass both Chapter 11 Gestalt Trials and ascend the Tower via mandatory story Missions 21–26.',
        spoilerDetail: 'Trials: Alexander (Hope) & Hecatoncheir (Vanille). Tower Boss: Dahaka.',
        tags: ['base'],
      },
      {
        id: 'ch11-cp-05',
        label: 'Repair the Village Robot (5 spare parts) & defeat Ch. 11 Finale Boss (Stage 9 & Instrument of Faith)',
        detail:
          'Gather all five robot parts in the final Chapter 11 village for generous endgame loot (including Platinum Ingots and Ultracompact Reactors) and to unlock Treasure Hunter verification later. Defeat the Chapter 11 finale boss to unlock Crystarium Stage 9, Instrument of Faith, and Mission 55 (Growth Egg).',
        spoilerDetail: 'Robot: Bhakti in Oerba. Boss: Barthandelus (2nd encounter).',
        tags: ['base'],
        linkedAchievementId: 'ach-instrument-of-faith',
      },
    ],
    bosses: [
      {
        id: 'boss-ch11-alexander',
        name: { safe: 'Hope’s Gestalt Trial', real: 'Alexander', isSpoiler: true },
        location: 'Vallis Media',
        weaknesses: 'Protecting allies, healing, and building chain fill the Gestalt gauge. It is not an HP race.',
        staggerNotes: 'Defend for Blast Punch. Use Delta Attack in the gaps.',
        recommendedParty: 'Hope / Lightning / Fang (fixed)',
        paradigms: [],
        strategy: [
          'Start in Protection (SYN / MED / SEN) and manually queue Protect. Use Combat Clinic (MED / MED / SEN) to recover.',
          'Shift to Delta Attack (RAV / COM / SEN) when it is safe to build chain. Press Gestalt when the gauge fills.',
        ],
        dropsAndRewards: 'Hope’s Eidolith and one extra ATB segment.',
      },
      {
        id: 'boss-ch11-hecatoncheir',
        name: { safe: 'Vanille’s Gestalt Trial', real: 'Hecatoncheir', isSpoiler: true },
        location: 'Mah’habara — Flower-filled Fissure',
        weaknesses: 'Debuffs, healing, and chain build Gestalt. Fang can cover Sentinel while Vanille acts.',
        staggerNotes: 'Avoid physical attacks during Looming Wrath; heal or debuff while it waits.',
        recommendedParty: 'Vanille / Fang (fixed)',
        paradigms: [],
        strategy: [
          'Open in Stumbling Block (SAB / SEN), then use Lifeguard (MED / SEN) through heavy combos.',
          'Use Slash & Burn (RAV / COM) only in a safe attack window. Press the Gestalt command when the bar is full.',
        ],
        dropsAndRewards: 'Vanille’s Eidolith and one extra ATB segment.',
      },
      {
        id: 'boss-ch11-dahaka',
        name: { safe: 'Chapter 11 Tower Apex Guardian', real: 'Dahaka', isSpoiler: true },
        location: 'Taejin’s Tower — Apex',
        weaknesses: 'Use Imperil and build chain. Do not spend turns on Deshell against it.',
        staggerNotes: 'Stagger quickly with the offensive deck; use your defensive deck and remedies when the party is in danger.',
        recommendedParty: 'Use the Stage 8 setup at the Apex save.',
        paradigms: [],
        strategy: [
          'Watch for Foul Utterance: clear ailments with Esuna or remedies, then put your protections back on.',
          'Keep your Commando on the target while Ravagers raise the chain.',
        ],
        dropsAndRewards: 'Opens path to Ch. 11 Terminus Village + unlocks Mission 27',
      },
      {
        id: 'boss-ch11-barthandelus2',
        name: { safe: 'Chapter 11 Bridge Boss', real: 'Barthandelus (2nd Encounter)', isSpoiler: true },
        location: 'Ch. 11 Terminus Village — Rust-eaten Bridge',
        weaknesses: 'Use a Saboteur to improve damage and control the pace. Reapply useful debuffs after a cleanse.',
        staggerNotes: 'Defend and heal through Thanatosian Laughter, then switch back to chain building.',
        recommendedParty: 'Use the Stage 8 party prepared in the bridge segment.',
        paradigms: [],
        strategy: [
          'Keep defensive buffs active. Hope’s Haste is not available until you win this fight and open Stage 9.',
          'Clear ailments that stop your healer or attacker before resuming the assault.',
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
      'Grand Prix Circuit never reopens after the Skywalk exit cutscene. The Chapter 13 Eden portal lets you backtrack at least to the Leviathan Plaza Adamantoise, though sweeping Siren Park on your first pass is still easiest.',
    crystariumCap: 'No new Crystarium stage in Chapter 12 (remains Stage 9)',
    leadPartySafe: 'Full 6-character roster',
    overview:
      'A fast-paced gauntlet through Eden. Grab Lionheart and 9,240 Gil in Grand Prix Circuit before the Skywalk cutscene, scan the separate Chapter 12 Targeting Beacon (15,840 HP) deployed by a Sanctum Seraph on The Skywalk, collect Siren Park’s single sphere holding Blaze Ring ×2, and either defeat the Leviathan Plaza Adamantoise before touching the glass spheres or take the solid outer walkway and come back later.',
    ponrBanners: [
      {
        id: 'ponr-ch12',
        severity: 'critical',
        title: 'Chapter 12 — Grand Prix Circuit, Targeting Beacon & breakable glass',
        when: 'Exiting Grand Prix Circuit → taking the Skywalk elevator to Expressway → approaching Leviathan Plaza glass',
        consequence:
          'Grand Prix Circuit seals permanently. Chapter 12’s 15,840-HP Targeting Beacon is a separate Bestiary entry from Chapter 4’s, and once the Leviathan Plaza glass breaks, any unopened sphere on it (Particle Accelerator ×6 left, Plush Chocobo right) is lost for good.',
        checklistBeforeProceeding: [
          'Grand Prix Circuit: grab Lionheart (by the float) and 9,240 Gil (catwalk right of the 2nd platform) before the exit cutscene to Skywalk.',
          'The Skywalk (final formation before the Expressway elevator): leave a Sanctum Seraph alive alongside the Bulwarker until the Seraph deploys the 15,840-HP Targeting Beacon, then scan both the Beacon and the Bulwarker.',
          'First-pass weapon & ring sweep: Rebel Heart & Otshirvani (Expressway), Punisher (Ramuh Interchange), single sphere of Blaze Ring ×2 & Champion’s Badge (Siren Park), Antares Deluxes (Leviathan Plaza), Mistilteinn (Edenhall Grand Foyer), Power Glove (Edenhall).',
          'Leviathan Plaza glass: either defeat the plaza Adamantoise before approaching the glass to claim Particle Accelerator ×6 (left) and Plush Chocobo (right) now, or stay on the solid outer walkway to bypass it safely and return later through the Chapter 13 Eden portal.',
        ],
      },
    ],
    checkpoints: [
      {
        id: 'ch12-cp-01',
        label: 'Loot Grand Prix Circuit (Lionheart, 9,240 Gil) & scan Ch. 12 Targeting Beacon (15,840 HP) on Skywalk',
        detail:
          'Collect Lionheart near the float and 9,240 Gil on the catwalk right of the 2nd platform before the Skywalk cutscene. In the final Skywalk battle before the Expressway elevator, leave a Sanctum Seraph alive with the Bulwarker until the Seraph deploys the separate 15,840-HP Targeting Beacon — scan both before advancing.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Grand Prix Circuit exit cutscene; taking the Skywalk elevator to Expressway.',
      },
      {
        id: 'ch12-cp-02',
        label: 'Finish the Eden sweep through Leviathan Plaza, including both glass spheres',
        detail:
          'Check the route through Expressway, Ramuh Interchange and Siren Park, then collect Antares Deluxes and both glass spheres at the Plaza. If you take the outer bypass, leave this milestone unchecked until you return and defeat the Adamantoise.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Stepping onto the glass or opening either sphere while the Adamantoise lives loses the unopened treasure. Siren Park can be revisited from the later Eden portal.',
        linkedTreasureId: 'acc-blaze-ring',
      },
      {
        id: 'ch12-cp-03',
        label: 'Win both armored-frame battles and enter Chapter 13',
        detail:
          'Your first fight is on the Expressway and the rematch is in the capital hall. Check this after you win the rematch and move on.',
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
        staggerNotes: 'At half HP it deactivates its limiters, heals, and gains permanent Deprotect and Deshell. Those are scripted; you cannot apply them with your Saboteur.',
        recommendedParty: 'Fang / Lightning / Hope; use the Stage 9 deck above.',
        paradigms: [],
        strategy: [
          'Build chain once safe. Stop squeezing in attacks once Retaliatory Strike is announced; shift to Combat Clinic before the hits.',
          'After Limiters Deactivated, refresh buffs and use the scripted defense drops to finish the second HP bar.',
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
      'The Tesseracts change after the statue encounters. Check each cutoff on the route; the return portals do not restore the original platforms.',
    crystariumCap: 'Stage 10 unlocks after clearing the final boss & loading your Clear Save',
    leadPartySafe: 'Full 6-character roster — postgame continues seamlessly from Clear Save',
    overview:
      'The Tesseracts shifts into new layouts as you progress, so don’t wait until Tiamat Eliminator to sweep it. Each platform rearrangement seals earlier sections behind you (23 spheres across Sections 1–6 plus one Narthex Ethersol), and every Tesseract-exclusive enemy — including Immortal’s separate Centaurion Blade — must be scanned before its transfer.',
    ponrBanners: [
      {
        id: 'ponr-ch13-tesseracts',
        severity: 'critical',
        title: 'Four one-way platform shifts in The Tesseracts',
        when: 'Section 3 fal’Cie statue → Section 4 Jabberwocky/Bandersnatch statue → Section 5 Wladislaus statue → Section 6 Tiamat statue',
        consequence:
          'Each platform shift permanently seals the earlier Tesseract sections. The post-Tiamat warp closes the deep route for good, though the entrance hub with the Gran Pulse and Eden portals stays reachable from the Narthex.',
        checklistBeforeProceeding: [
          'Sections 1–3 (before activating the Section 3 fal’Cie statue): scan Aquila Velocycle, Megrim Thresher, and Dagonite; collect Aegisol ×2, Tear of Woe ×9, Gale Ring (left ramp), and Shamanic Spear (short Dagonite dead end — also buyable later at Gilgamesh, Inc.).',
          'Section 4 (before the Jabberwocky & Bandersnatch transfer): collect the Tetradic Crown detour, Starblossom Seed ×6, Black Mycelium ×8, and Rhodochrosite, and scan both Jabberwocky and Bandersnatch.',
          'Section 5 (before activating the Wladislaus statue): let Immortal cast Forge Blade and scan its Centaurion Blade, then take the warp behind Immortal for Weirding Glyph, Adamant Bangle, Scarletite, and the unique Elixir sphere.',
          'Section 6: grab the two Gil spheres and finish the Templar and optional rematch sweeps before examining the Tiamat statue. The later portal closes the fast Sacrifice respawn loop.',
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
        label: 'Scan all Tesseract exclusives before each transfer (including Immortal’s Centaurion Blade)',
        detail:
          'Sections 1–3: Aquila Velocycle, Megrim Thresher, and Dagonite. Section 4: Jabberwocky and Bandersnatch. Section 5: Immortal and its summoned Centaurion Blade (a separate Bestiary entry from Ch. 10’s Berserker and Mission 49’s Tyrant). Section 6: Sanctum Templar, Wladislaus, and Tiamat Eliminator (multiple Templar and Wladislaus encounters appear before the Narthex).',
        tags: ['base', 'missable'],
        cutoffWarning: 'Finish each encounter before the statue that changes its area; do not defer the final ramp scans to the Narthex portal.',
      },
      {
        id: 'ch13-cp-03',
        label: 'Finish the Tesseracts sphere sweep and take the Narthex Ethersol',
        detail:
          'Section 3 (before the fal’Cie statue): Aegisol ×2, Tear of Woe ×9, Gale Ring, Shamanic Spear (buyable at Gilgamesh, Inc., free here). Section 4 (before the duo): Tetradic Crown, Starblossom Seed ×6, Black Mycelium ×8, Rhodochrosite. Section 5 (take the warp behind Immortal before activating the Wladislaus statue): Weirding Glyph, Adamant Bangle, Scarletite, and the unique Elixir sphere. Section 6: 3,000 and 5,000 Gil plus the Narthex Ethersol.',
        tags: ['base', 'missable'],
        cutoffWarning: 'Each platform transformation seals prior Tesseracts spheres permanently.',
        linkedTreasureId: 'acc-gale-ring',
      },
      {
        id: 'ch13-cp-04',
        label: 'Defeat the Final Gauntlet (Instrument of Change + Unlock Stage 10 Postgame)',
        detail:
          'After the credits, save your Clear Game file and reload it to unlock Crystarium Stage 10, finish all 64 Cie’th Stone Missions, earn Superstar (a five-star final battle — much easier at Stage 10 with the Gold Watch), and check in with the repaired robot in the Chapter 11 village to unlock Treasure Hunter.',
        spoilerDetail: 'Final three battles: Barthandelus, then two forms of Orphan. Poison works in the second fight; the last boss only takes damage during Stagger.',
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
        recommendedParty: 'Use the three-person party and deck prepared before the statue.',
        paradigms: [],
        strategy: [
          'Do not try to stagger normally — apply an En-spell + Bravery and hammer with Commandos while a Sentinel tanks.',
        ],
      },
      {
        id: 'boss-ch13-tiamat',
        name: { safe: 'Tesseract Final Gatekeeper', real: 'Tiamat Eliminator', isSpoiler: true },
        location: 'Final Tesseract Platform',
        weaknesses: 'Use debuffs in its ground form; the aerial form resists this approach. Both transitions reset chain.',
        staggerNotes: 'Build and exploit Stagger on the ground. Defend against Laser Rain and Pinpoint Beam.',
        recommendedParty: 'Use the three-person deck in the route just above.',
        paradigms: [],
        strategy: [
          'Refresh buffs as needed, but do not spend a whole form chasing a chain that the next transformation will erase.',
          'Defend for the burst, heal, and resume the ground-form assault.',
        ],
        dropsAndRewards: 'Imperial Armlet.',
      },
      {
        id: 'boss-ch13-final',
        name: { safe: 'Final Story Gauntlet (Superstar 5★ Target)', real: 'Barthandelus (3rd) → Orphan (1st & 2nd Forms)', isSpoiler: true },
        location: 'Nascent Throne (Narthex)',
        weaknesses: 'Poison is useful in fight two. In fight three, the boss opens with Doom and cannot take damage outside Stagger.',
        staggerNotes: 'Superstar rates only the third fight. You can replay it later with Gold Watch.',
        recommendedParty: 'Vanille / Fang / Hope (Stage 9; primary roles)',
        paradigms: [],
        strategy: [
          'Use the same deck for all three fights. The following steps explain how to shift in each round.',
        ],
        dropsAndRewards: 'Save after the credits and reload that save to open Crystarium Stage 10.',
      },
    ],
  },
];

export const TOTAL_WALKTHROUGH_CHECKPOINTS = WALKTHROUGH_CHAPTERS.reduce(
  (sum, ch) => sum + ch.checkpoints.length,
  0,
);
