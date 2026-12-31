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
        quickCard: {
          weakness: 'Normal attacks; elemental abilities are not available.',
          immunity: 'None that change the opening plan.',
          reward: 'Potions after Round 2.',
          stagger: 'Use two Attacks per bar; do not chase Stagger.',
          warning: 'Heal with a Potion if Wave Cannon drops either character low.',
        },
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
        quickCard: {
          weakness: 'No elemental weakness; destroy the two 300-HP arms first.',
          immunity: 'Core counters melee above 50% HP while the arms remain.',
          reward: 'Doctor’s Code (one of three).',
          stagger: '300%; both arms down forces Initiating Regeneration and stops the counters.',
          warning: 'Potions before Resonant Magic below 50% HP; keep removing regrown arms.',
        },
        name: { safe: 'Chapter 2 Sanctum Core', real: 'Anima', isSpoiler: true },
        location: 'Inner Sanctum',
        weaknesses: 'No elemental weaknesses; destroy both 300-HP Manipulators to stop their AoE attacks and force Initiating Regeneration.',
        staggerNotes: '3,300 HP (300% Stagger). Above 50% HP, melee attacks on the core trigger a counter-swing; destroying both Manipulators starts Initiating Regeneration, disabling counters for a safe burst window.',
        recommendedParty: 'Lightning / Snow / Sazh (Fixed)',
        paradigms: [],
        strategy: [
          'Destroy both 300-HP Manipulators (Right Manipulator and Left Manipulator) first — this halts their AoE melee, avoids the core’s melee counter-swing, and completes both arm Bestiary entries.',
          'When both arms fall, unload full ATB bars into the core during Initiating Regeneration while it cannot counter.',
          'Below 50% HP, Magical Projection signals both Manipulators to fire Resonant Magic (party-wide AoE). Top off with a Potion whenever HP dips below roughly 150, and clear regenerating arms immediately.',
        ],
        dropsAndRewards: 'Guaranteed Doctor’s Code — equip it on the leader for stronger Potions.',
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
        quickCard: {
          weakness: 'Lightning and Water.',
          immunity: 'Libra is still locked; victory fills Intel.',
          reward: 'Digital Circuit.',
          stagger: '160%; press the chain during its six Plasma Bursts.',
          warning: 'Start in Solidarity for Wave Cannon → Crystal Rain.',
        },
        name: { safe: 'Manasvin Warmech (Rematch)', real: 'Manasvin Warmech (Ch. 3 Rematch)', isSpoiler: false },
        location: 'Lake Bresha — A Silent Maelstrom',
        weaknesses: 'Weak to Lightning and Water. Libra is still locked until the Alpha Behemoth ahead, and winning completes this new Bestiary entry automatically.',
        staggerNotes: '32,400 HP; staggers at 160% and still attacks while staggered. Follows a strict script: Wave Cannon → Crystal Rain → Plasma Burst ×6.',
        recommendedParty: 'Lightning / Snow / Vanille (fixed)',
        partyOrder: ['Lightning', 'Snow', 'Vanille'],
        paradigms: [
          { name: 'Solidarity', roles: ['COM', 'SEN', 'MED'], usage: 'Start here to survive its opening burst. Repair HP before shifting.', isDefault: true },
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Push chain after the burst. Go back to Solidarity when the next Wave Cannon or Crystal Rain appears.' },
        ],
        strategy: [
          'Hold Solidarity through the opening Wave Cannon and the instant Crystal Rain flashes so Snow provokes and softens the heavy hits while Vanille heals (a well-timed stagger can also interrupt Crystal Rain). Use a Potion if Vanille falls behind.',
          'Shift to Relentless Assault during the six lighter Plasma Bursts that follow, using Water and Lightning to break its 160% stagger threshold. Return to Solidarity whenever the loop cycles back to Wave Cannon and Crystal Rain—do not ignore the cue just because it is staggered.',
        ],
        dropsAndRewards: 'Digital Circuit. Your party changes immediately after the battle.',
      },
      {
        id: 'boss-ch03-garuda',
        quickCard: {
          weakness: 'Wind.',
          immunity: 'Null Earth; Round 2 Barrier cuts damage by 90%.',
          reward: 'Up in Arms pass, Silver Bangle and Stage 2.',
          stagger: '170%; use Aero to break the Round 2 Barrier.',
          warning: 'Round 2: four Shock Breaths, then Hellstorm Bolt. Heal before the fifth turn.',
        },
        name: { safe: 'Chapter 3 Winged Mech', real: 'Garuda Interceptor', isSpoiler: true },
        location: 'Lake Bresha Ruins',
        weaknesses: 'Weak to Wind; nullifies Earth. Round 2 opens with Barrier (90% physical and magical resistance) until staggered.',
        staggerNotes: 'Round 1 (8,000 HP, 170% Stagger) uses 5× sweeping melee → Shock Breath. Round 2 (16,200 HP) opens with Barrier (re-cast after stagger ends) → 4× Shock Breath → Hellstorm Bolt.',
        recommendedParty: 'Lightning / Vanille / Sazh (Fixed)',
        partyOrder: ['Lightning', 'Vanille', 'Sazh'],
        paradigms: [
          { name: 'Relentless Assault', roles: ['COM', 'RAV', 'RAV'], usage: 'Fast stagger build' },
          { name: 'Diversity', roles: ['COM', 'MED', 'RAV'], usage: 'Sustain while keeping chain alive' },
        ],
        strategy: [
          'Round 1: stay in Relentless Assault (shifting to Diversity only if HP dips) and cast Libra so Sazh and Vanille spam Aero. Finish Round 1 in Relentless Assault—Round 2 starts in the last Paradigm used in Round 1, letting Lightning anchor the chain immediately.',
          'Round 2: push through Barrier with Sazh and Vanille spamming Aero (optionally adding Tri-disaster breaks Barrier even faster once Lightning anchors the chain). Shift to Diversity before the fifth turn (Hellstorm Bolt, heavy Lightning AoE + launch) if still unstaggered—staggering during its animation does not cancel Hellstorm Bolt, though it cuts damage roughly in half.',
          'Once staggered, remain in Relentless Assault so Aero keeps it stunlocked in midair; if Barrier returns after Stagger ends, repeat the Aero push.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 2, Sazh’s Synergist & Vanille’s Saboteur',
      },
      {
        id: 'boss-ch03-shiva',
        quickCard: {
          weakness: 'Blizzard during ATB Charge; guard to fill Gestalt.',
          immunity: 'Fill Gestalt instead of trying to KO the attacker.',
          reward: 'Snow’s Eidolith and fourth ATB segment.',
          stagger: 'RAV in charge windows; SEN for the four-attack combo.',
          warning: 'Doom: 180 seconds. Guard before Pirouette or Wheel Grind.',
        },
        name: { safe: 'Snow’s Gestalt Trial', real: 'Shiva Sisters (Nix & Stiria)', isSpoiler: true },
        location: 'Lake Bresha Crystallized Basin',
        weaknesses: 'Won by filling the Gestalt Gauge before the 180-second Doom timer expires rather than reducing HP to zero.',
        staggerNotes: 'The attacker casts ATB Charge (around 0s, 60s, 80s, and 110s) before a 4-attack combo ending in Pirouette, Wheel Grind, or Blizzara. The healer auto-casts Curaga whenever Snow drops below 70% HP—do not waste Potions.',
        recommendedParty: 'Snow (Solo)',
        paradigms: [],
        strategy: [
          'Shift to Ravager during ATB Charge and queue 3× Blizzard (faster cast than Froststrike) for free gauge progress.',
          'The instant ATB Charge ends, shift to Sentinel (simply being in Sentinel fills the Gestalt Gauge on each hit; Steelguard adds extra cushion) to soak the 4-hit combo.',
          'Let the healer’s automatic Curaga handle recovery below 70% HP, and press the on-screen Gestalt command the moment the gauge fills.',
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
          'Scavenger’s Trail (Hope’s Pulse Armament): aim for all 43 enemies for the Spark Ring (trampling counts), or 43 Sweeping Blow kills if you want the optional 999 Gil. Guides disagree on lower thresholds; open the left prize sphere before overwriting your pre-drop save.',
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
        quickCard: {
          weakness: 'Deprotect and Deshell (100% susceptible).',
          immunity: 'Halves Physical and Magic.',
          reward: 'Omni-kit, Lenora’s Garage pass and Stage 3.',
          stagger: '200% both rounds. Reapply debuffs to force long Steam Clean pauses.',
          warning: 'Guard/heal for Pulverize in Round 1 and Wrecking Ball in Round 2.',
        },
        name: { safe: 'Chapter 4 Heavy Walker', real: 'Dreadnought', isSpoiler: true },
        location: 'Vile Peaks Salvage Yard',
        weaknesses: 'No elemental weaknesses; 50% physical and magical resistance, 100% vulnerable to Deprotect and Deshell.',
        staggerNotes: 'Round 1 (17,940 HP) and Round 2 (44,850 HP) both stagger at 200%, and Round 2 opens in the last Paradigm used in Round 1. Keep debuffs active so it burns turns on long-charge Steam Clean instead of Pulverize or Wrecking Ball.',
        recommendedParty: 'Sazh / Lightning / Vanille (fixed); use the deck above.',
        paradigms: [],
        strategy: [
          'Equip the Devastated Dreams Ember Ring on Sazh before starting; there is no menu between rounds.',
          'Round 1: open in Smart Bomb or Bully to land Deprotect and Deshell (plus Bravery on Lightning and Faith on Sazh/Vanille), push to 200% Stagger in Tri-disaster, and burn in Relentless Assault. Immediately shift back to Smart Bomb after Steam Clean (clears one debuff) so it keeps burning turns cleaning instead of using Pulverize.',
          'Round 2: cycles 2× Incinerate → Wrecking Ball (300–330 Fire damage) → Steam Clean if debuffed. Reapply buffs and debuffs in Bully/Smart Bomb, shift to Diversity so everyone stays above 330 HP before Wrecking Ball (or interrupt it with a timed stagger), and finish during Stagger.',
        ],
        dropsAndRewards: 'Unlocks Crystarium Stage 3, Sazh’s Commando & Lightning’s Medic (after round 2)',
      },
      {
        id: 'boss-ch04-odin',
        quickCard: {
          weakness: 'Cure real HP damage; build chain during Ullr’s Shield.',
          immunity: 'Ullr’s Shield cuts HP damage by 90%.',
          reward: 'Lightning’s Eidolith and fourth ATB segment.',
          stagger: 'Fill Gestalt with healing and chain; press the prompt as soon as it appears.',
          warning: 'Doom: 180 seconds. Refresh Protect/Shell and heal ahead of the next combo.',
        },
        name: { safe: 'Lightning’s Gestalt Trial', real: 'Odin', isSpoiler: true },
        location: 'Vile Peaks Ravine',
        weaknesses: '180-second Doom timer; the Gestalt Gauge fills fastest from Lightning healing wounded allies and building chain.',
        staggerNotes: 'Executes three paired combos (Flourish of Steel, Skyward Swing, Seismic Strike, Crushing Blow, and AoE Thundara, prioritizing Hope), then pauses for Ullr’s Shield (stops attacking, 90% damage reduction, recharges ATB).',
        recommendedParty: 'Lightning / Hope (Fixed)',
        paradigms: [],
        strategy: [
          'Open in Symbiosis (Lightning MED / Hope SYN) until Hope puts Protect and Shell on both characters. Manually cast Cure with Lightning after hits land—Lightning’s Cure fills the Gestalt Gauge faster than Hope’s, whereas Potions do not build the gauge at all (save Potions for emergencies).',
          'The instant Ullr’s Shield appears (always after the third combo / second Thundara), shift to Dualcasting (RAV/RAV) and manually queue ranged Thunder or Water so Lightning stays apart from Hope and avoids overlapping AoEs.',
          'Return to Double Dose or War & Peace as Ullr’s Shield ends, and press the on-screen Gestalt command the moment the gauge fills.',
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
        quickCard: {
          weakness: 'Use the opposite of the named Exoproofing element (200%).',
          immunity: 'Absorbs the active Exoproofing element; cancel queued spells of that element.',
          reward: 'Tungsten Bangle, Creature Comforts pass (stock in Ch. 6) and Stage 4.',
          stagger: '200%; aim for Ice, Lightning or Water phase so both allies can exploit it.',
          warning: 'Efflorescence hits the party; below half HP, watch for Bulb Smash.',
        },
        name: { safe: 'Chapter 5 Bio-Specimen', real: 'Aster Protoflorian', isSpoiler: true },
        location: 'Bioweapons Upper Arena',
        weaknesses: '129,600 HP; halves all elements at the start. Exoproofing absorbs the named element (and grants its En-effect) while exposing a 200% weakness to the opposite element.',
        staggerNotes: '200% Stagger. Avoid staggering during Exoproofing: Fire—Lightning has no Ice spell at Stage 3, slashing her Ravager damage; wait for Ice, Lightning, or Water Exoproofing instead.',
        recommendedParty: 'Lightning / Hope (Fixed)',
        paradigms: [],
        strategy: [
          'Open in Supersoldier (COM/SYN) with Libra so Hope applies Protect and Shell. Above 50% HP it loops Efflorescence (4-hit AoE) → 2× punch combos → Manadrive Missile → Exoproofing; below 50% HP it adds Cranial Plant (launch) and heavy Bulb Smash before Exoproofing.',
          'Shift to War & Peace (COM/MED) or toss a Potion before Efflorescence or Bulb Smash can drop either ally, and cancel queued spells whenever Exoproofing rotates to an absorbed element.',
          'Wait for Exoproofing: Ice, Lightning, or Water, push to Stagger in Dualcasting (shifting between two Dualcasting slots every ~12 seconds grants a free ATB Refresh), then move to Slash & Burn past ~500% chain so Lightning’s Launch stunlocks it. (Lightning’s Eidolon finisher can also instant-kill it around half HP above 900% chain.)',
        ],
        dropsAndRewards: 'Tungsten Bangle, Creature Comforts pass (stock opens in Chapter 6) and Crystarium Stage 4.',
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
        quickCard: {
          weakness: 'Lightning twin: Water. Water twin: Lightning. Both: Poison, Deprotect, Deshell.',
          immunity: 'Lightning twin nulls Lightning; water twin nulls Water.',
          reward: 'Riptide Ring, Fulmen Ring and Stage 5.',
          stagger: 'Stagger one at a time. Kill the lightning twin first; avoid double Bellow below 70%.',
          warning: 'Clear Deprotect after Thunderburst/Waterburst. Heal immediately on Enraged.',
        },
        name: { safe: 'Chapter 6 Twin Beasts', real: 'Enki & Enlil', isSpoiler: true },
        location: 'Hemmed in Stone',
        weaknesses: 'Weakness split: Enlil (70,200 HP) is weak to Water and immune to Lightning; Enki (70,200 HP) is weak to Lightning and immune to Water. Both are vulnerable to Poison, Deprotect, and Deshell.',
        staggerNotes: 'Focus Enlil first with Water so both twins do not enter their post-Bellow phase at once. Key cues: Waterburst/Thunderburst (95% Deprotect), Bellow (below 70% HP), and Enraged → Raging Torrent/Tempest (deals heavy friendly-fire damage to the other twin).',
        recommendedParty: 'Vanille / Sazh (Fixed)',
        paradigms: [],
        strategy: [
          'Open in Tide Turner: use a Librascope (or scan both) while Sazh casts Bravery, Faith, and Enwater and Vanille manually applies Poison, Deprotect, and Deshell to Enlil.',
          'On the opening turn and every third turn, Waterburst (Enki) and Thunderburst (Enlil) deal Magic-resistance-ignoring AoE with a 95% chance to inflict Deprotect—shift to War & Peace and cast Esuna before Trample lands.',
          'Below 70% HP, Bellow strips debuffs, raises debuff resistance (0% → 50%), and buffs the twin with Bravery, Faith, Haste, and its En-spell; return to Tide Turner to reapply Poison, Deprotect, and Deshell. Whenever Enraged appears (zero-damage prep), immediately shift to War & Peace to top off Vanille before Raging Torrent or Raging Tempest hits (it ignores Magic resistance, but also blasts the other twin for roughly 6,500–10,000 friendly-fire damage).',
          'Once Enlil falls, shift to Tide Turner or Symbiosis so Sazh switches from Enwater to Enthunder, reapply Poison and defense debuffs on Enki, and finish with Lightning during Stagger.',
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
        quickCard: {
          weakness: 'Slow, Deprotect and Deshell.',
          immunity: 'Guard cuts damage; Metamorphose cleanses debuffs.',
          reward: 'Tetradic Crown, Moogleworks pass and Stage 8.',
          stagger: '300%; Stagger in Offensive or Recovery Shift, not Defensive Shift.',
          warning: 'Combat Clinic on Metamorphose below 60% HP: Seraphic Ray dispels party buffs.',
        },
        name: { safe: 'Chapter 10 Cavalry Officer', real: 'Cid Raines', isSpoiler: true },
        location: 'Fifth Ark Upper Chamber',
        weaknesses: '226,800 HP (Stagger 300%). No elemental weaknesses; vulnerable to Slow, Deprotect, and Deshell (cleansed on Metamorphose).',
        staggerNotes: 'Above 60% HP he cycles Offensive Shift (5-hit combo + 3× Ruin + Ruinga), Defensive Shift (Guard = 90% damage reduction for 20s), and Recovery Shift (4× Cure/Esuna). Never trigger Stagger during Defensive Shift — he halves damage and immediately re-guards on recovery.',
        recommendedParty: 'Use the party and Stage 7 deck in the route above.',
        paradigms: [],
        strategy: [
          'Stagger during Offensive or Recovery Shift and juggle with Launch in Aggression (COM/COM/RAV) — a clean one-stagger kill skips Metamorphose entirely.',
          'Below 60% HP, Metamorphose triggers Seraphic Ray (ignores Magic resistance, AoE 696–860 damage, dispels all party buffs and boss debuffs). Shift to Combat Clinic as soon as Metamorphose appears.',
          'After Metamorphose, shifts are no longer announced and he adds self-buffs (Protect/Shell/Vigilance/Haste), AoE ailments (Poisonga/Deprotega/Deshellga/Dazega), and a 5-hit + 4-hit double combo. Cleanse Deshell and Daze immediately before Ruinga (1,300+ damage) and guard right after his double combo in case he skips Guard into Seraphic Ray. Hope does not have Haste yet.',
        ],
        dropsAndRewards: 'Tetradic Crown, Moogleworks e-pass (Whistlewind Scarf 1,000 Gil), and Stage 8.',
      },
      {
        id: 'boss-ch10-bahamut',
        quickCard: {
          weakness: 'Slow, Curse and defense debuffs.',
          immunity: 'Win by Gestalt, not by draining HP.',
          reward: 'Fang’s Eidolith and fourth ATB segment.',
          stagger: 'Chain and debuff between combos; use Sentinel to endure attacks and fill Gestalt.',
          warning: 'Doom: 180 seconds. Guard launching Whirlwind, Ignis and Inferno.',
        },
        name: { safe: 'Fang’s Gestalt Trial', real: 'Bahamut', isSpoiler: true },
        location: 'Fifth Ark Lower Arena',
        weaknesses: 'Doom 180s. Gestalt fills by amassing chain bonuses, enduring attacks as Sentinel, and inflicting Saboteur debuffs (100% vulnerable to Slow and Curse).',
        staggerNotes: 'Alternates two combos: Whirlwind → Umbral Vise → Ignis, or 2× Dragon Claws → Whirlwind → Inferno/Umbral Vise (Whirlwind, Ignis, and Inferno can Launch; Ignis and Inferno are magical).',
        recommendedParty: 'Fang (Lead) + Lightning + Vanille (Fixed)',
        paradigms: [],
        strategy: [
          'Open in Safe Subversion (SAB/MED/SAB) or Smart Bomb (SAB/RAV/RAV) to land Slow plus Deprotect, Deshell, and Imperil during the opening gap.',
          'Shift to Combat Clinic (Fang SEN / Lightning MED / Vanille MED) as he approaches for Whirlwind, Ignis, or Inferno, manually queuing Steelguard or Mediguard.',
          'Push brief chain or debuff windows between combos rather than chasing an HP kill, and press Gestalt as soon as the gauge fills.',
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
        recovery: 'clear-save',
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
        quickCard: {
          weakness: 'Heal wounds and buff the party to build Gestalt.',
          immunity: 'HP damage is not the win condition.',
          reward: 'Hope’s Eidolith and extra ATB segment.',
          stagger: 'Build chain for two bars during Lofty Challenge; press Gestalt when full.',
          warning: 'Doom: 180 seconds. Guard and heal for Blast Punch → Explosive Fist.',
        },
        name: { safe: 'Hope’s Gestalt Trial', real: 'Alexander', isSpoiler: true },
        location: 'Vallis Media',
        weaknesses: 'Doom 180s. Gestalt fills by amassing chain bonuses, healing wounded allies (MED), and strengthening allies (SYN).',
        staggerNotes: 'Attacks in pairs — 2× Steelcrusher, Soaring Uppercut → Obliterator (if launched), or Blast Punch → Explosive Fist (AoE + Launch) — then pauses with Lofty Challenge (idle safe window).',
        recommendedParty: 'Hope / Lightning / Fang (fixed)',
        paradigms: [],
        strategy: [
          'Start in Protection (SYN/MED/SEN) and manually cast Protect on all three allies (letting Fang attack once in COM first keeps her away from Hope and Lightning to avoid AoE splash).',
          'Shift to Combat Clinic (MED/MED/SEN) right after Blast Punch → Explosive Fist to heal and charge Gestalt.',
          'When Lofty Challenge appears, shift to Delta Attack (RAV/COM/SEN) or Relentless Assault for about two full ATB bars of free chain before returning to guard, then press Gestalt once full.',
        ],
        dropsAndRewards: 'Hope’s Eidolith and one extra ATB segment.',
      },
      {
        id: 'boss-ch11-hecatoncheir',
        quickCard: {
          weakness: 'Deprotect, Deshell and Imperil (100% susceptible).',
          immunity: 'Immune to Slow.',
          reward: 'Vanille’s Eidolith and extra ATB segment.',
          stagger: 'Build chain during the 20s Looming Wrath pause; repeat SAB spells manually.',
          warning: 'Doom: 180 seconds. Heal and guard after the pause for its attacks and Counter.',
        },
        name: { safe: 'Vanille’s Gestalt Trial', real: 'Hecatoncheir', isSpoiler: true },
        location: 'Mah’habara — Flower-filled Fissure',
        weaknesses: 'Doom 180s. Gestalt fills by amassing chain bonuses, healing wounded allies (MED), and inflicting Saboteur debuffs (100% vulnerable to Deprotect, Deshell, and Imperil; immune to Slow).',
        staggerNotes: 'Looming Wrath is a 20-second idle ATB-charging pause — your best window to attack and build chain, not a counter stance. Counter (or Force Projection) happens at the end of his two-attack combos (Pummel, Quake, Aerial Tackle, Hurricane Kick) after Looming Wrath ends.',
        recommendedParty: 'Vanille / Fang (fixed)',
        paradigms: [],
        strategy: [
          'Push attacks in Slash & Burn (RAV/COM) during Looming Wrath (moving Fang close also keeps Vanille away from non-Quake AoEs).',
          'In Stumbling Block (SAB/SEN), manually queue Deprotect, Deshell, and Imperil repeatedly — auto-SAB stops once all three land, whereas manual debuff spam fills Gestalt quickly.',
          'Shift to Lifeguard (MED/SEN) once Looming Wrath ends to heal through his attack chains and ending Counter, then press Gestalt when full.',
        ],
        dropsAndRewards: 'Vanille’s Eidolith and one extra ATB segment.',
      },
      {
        id: 'boss-ch11-dahaka',
        quickCard: {
          weakness: 'Imperil; Deprotect and Slow work best while Staggered.',
          immunity: 'Absorbs the previous storm pair (Fire + Lightning or Ice + Water).',
          reward: 'Tetradic Tiara and Mission 27 unlocked.',
          stagger: '320%; a timed Stagger interrupts all four signature casts and collapses it for 30 seconds.',
          warning: 'Guard Foul Utterance. Below 50%, cleanse and rebuff after Diluvial Plague.',
        },
        name: { safe: 'Chapter 11 Tower Apex Guardian', real: 'Dahaka', isSpoiler: true },
        location: 'Taejin’s Tower — Apex',
        weaknesses: '2,314,800 HP (Stagger 320%). Affinities shift after its elemental storms; use Imperil for magic damage, and exploit its 100% Deprotect and 50% Slow vulnerability while Staggered.',
        staggerNotes: 'All four signature attacks — Foul Utterance, Fulminous Firestorm, Bone-Chilling Breaker, and Diluvial Plague — are canceled if Stagger triggers mid-cast, leaving it collapsed for 30 seconds.',
        recommendedParty: 'Use the Stage 8 setup at the Apex save.',
        paradigms: [],
        strategy: [
          'Foul Utterance ignores Magic resistance (1,731–1,902 damage, up to 2,663 with Faith) and dispels 3 buffs; top off the leader with a Potion or Medic whenever HP turns yellow.',
          'Every ~60s it casts Fulminous Firestorm (Fire+Lightning AoE + Imperil, then absorbs Fire & Lightning) or Bone-Chilling Breaker (Ice+Water AoE + Imperil, then absorbs Ice & Water). Shift to Combat Clinic on the telegraph if Stagger will not interrupt in time.',
          'Below 50% HP, Diluvial Plague deals AoE damage, inflicts up to 7 ailments (Debrave, Defaith, Deprotect, Deshell, Poison, Slow, Curse), dispels party buffs, and starts a status-immune Wind phase that halves all elements. Cleanse with Esuna/Dispelga (or a summon) and Dispel its self-Faith and Haste right away.',
        ],
        dropsAndRewards: 'Tetradic Tiara + opens path to Ch. 11 Terminus Village + unlocks Mission 27',
      },
      {
        id: 'boss-ch11-barthandelus2',
        quickCard: {
          weakness: 'Imperil, Deprotect, Deshell and Slow.',
          immunity: 'Apoptosis cleanses its debuffs and strips your buffs.',
          reward: 'Goddess’s Favor, Analect XII and Stage 9.',
          stagger: '300%; the face reveal at 50% HP resets chain.',
          warning: 'Combat Clinic for Thanatosian Laughter; reapply the most important buffs after Apoptosis.',
        },
        name: { safe: 'Chapter 11 Bridge Boss', real: 'Barthandelus (2nd Encounter)', isSpoiler: true },
        location: 'Ch. 11 Terminus Village — Rust-eaten Bridge',
        weaknesses: '3,307,500 HP (Stagger 300%). Vulnerable to Imperil, Deprotect, Deshell, and Slow — reapply them right after Apoptosis.',
        staggerNotes: 'Adds 2 untargetable laser pods at 80% HP, 2 more at 60% HP (physical lasers inflict Pain, magic lasers inflict Fog), and reveals its face at 50% HP (resetting the chain gauge).',
        recommendedParty: 'Use the Stage 8 party prepared in the bridge segment.',
        paradigms: [],
        strategy: [
          'Below 50% HP, shift straight to Combat Clinic on Thanatosian Laughter (16 hits in a straight line ignoring Magic resistance).',
          'Apoptosis deals 10% of current HP to everyone, strips all party buffs, and cleanses all boss debuffs; shift to Attrition (SEN/SAB/MED) to reapply Imperil/Deprotect/Deshell/Slow instead of over-buffing with SYN (summoning and entering Gestalt right before Apoptosis lands preserves party buffs).',
          'Dazega, Poisonga, and Cursega carry an 80% AoE infliction rate — put a Rainbow Anklet on the leader for Daze, and keep Shell/Veil active (Hope’s Haste does not unlock until Stage 9 after this win).',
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
        quickCard: {
          weakness: 'No innate weakness; exploit permanent Deprotect/Deshell after Limiters Deactivated.',
          immunity: 'Halves all six elements and is immune to Saboteur debuffs.',
          reward: 'Royal Armlet and Eden Pharmaceuticals pass.',
          stagger: '150%; below 60% HP it fully heals. Mode changes reset chain.',
          warning: 'Guard Oneiric Maelstrom on the ground and Retaliatory Strike as air Stagger ends.',
        },
        name: { safe: 'Chapter 12 Armored Frame', real: 'Proudclad (2nd Encounter)', isSpoiler: true },
        location: 'Capital Grand Hall',
        weaknesses: '3,570,000 HP (Stagger 150%). Halves all six elements; immune to all Saboteur debuffs.',
        staggerNotes: 'Below 60% HP (not 50%), Limiters Deactivated restores full HP, grants permanent Bravery, Haste, Vigilance, Deprotect, and Deshell, and unlocks Oneiric Maelstrom in ground mode.',
        recommendedParty: 'Fang / Lightning / Hope; use the Stage 9 deck above.',
        paradigms: [],
        strategy: [
          'Starts grounded (5-hit Muon Blaster line + Stomp); after 7 attacks it lifts off via Aerial Defense Mode (AoE + Launch, resets chain), counts Charging 25% → 50% → 90%, and drops back via Annihilation Mode (resets chain).',
          'Shift to Combat Clinic on Oneiric Maelstrom (20-hit ground assault with jump/land AoE unlocked after Limiters Deactivated) and right before Stagger recovery while airborne, where Retaliatory Strike fires.',
          'Skip Saboteur slots; after Limiters Deactivated, refresh Haste and Protect and exploit its permanent Deprotect and Deshell to burn down the second HP bar.',
        ],
        dropsAndRewards: 'Royal Armlet, Eden Pharmaceuticals e-pass (Shrouds & Librascopes), and access to Chapter 13.',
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
        quickCard: {
          weakness: '200% elemental damage. En-spell + Physical Commando attacks.',
          immunity: 'Halves Magic.',
          reward: 'The next Tesseract layout opens.',
          stagger: '999%; skip ordinary Stagger and apply Deprotect.',
          warning: 'Guard Mounting Contempt immediately. Later charges drop from 7s to 5s to 3s.',
        },
        name: { safe: 'Tesseract Knight Mini-Boss', real: 'Wladislaus', isSpoiler: true },
        location: 'Tesseracts',
        weaknesses: '734,500 HP (Stagger 999%). Takes 200% damage from all six elements and 100% from Physical while halving Magic — pair an En-spell with Physical Commandos.',
        staggerNotes: 'Cycles 3 sword swings into Mounting Contempt on the same target (only 1 swing below 30% HP). Charge escalates from 7s (1st use) to 5s + 1 Wind AoE (2nd–3rd) to 3s + 2 Wind AoEs (4th+), with each Wind AoE capable of inflicting Deprotect, Deshell, and Dispel before the 4,430–5,470 Phys+Mag hit.',
        recommendedParty: 'Use the three-person party and deck prepared before the statue.',
        paradigms: [],
        strategy: [
          'Do not chase a normal 999% Stagger — apply Protect, Haste, and an En-spell, land Deprotect, and hammer with Physical Commandos.',
          'Shift to Combat Clinic (SEN/MED/MED) or Protection (SEN/MED/SYN) as soon as Mounting Contempt appears, then restore any dispelled Protect or En-spell afterward.',
          'Optional veteran skip: Random: Instant Chain (such as Lightning’s Army of One or Sazh’s Cold Blood) can trigger a 999% Stagger and reset Mounting Contempt’s escalation.',
        ],
      },
      {
        id: 'boss-ch13-tiamat',
        quickCard: {
          weakness: 'Grounded: Deprotect, Deshell, Slow, Poison, Imperil, Daze and Launch.',
          immunity: 'Airborne: immune to status ailments. Lift-off cleanses debuffs.',
          reward: 'Imperial Armlet and access to the Narthex.',
          stagger: '200%; Descent and Lift-off both reset chain. Launch during ground Stagger.',
          warning: 'Guard Photon Blaster; Pinpoint Beam and Laser Rain dispel buffs per hit.',
        },
        name: { safe: 'Tesseract Final Gatekeeper', real: 'Tiamat Eliminator', isSpoiler: true },
        location: 'Final Tesseract Platform',
        weaknesses: '3,825,000 HP (Stagger 200%). Airborne phase is immune to all status ailments; Grounded phase is vulnerable to Deprotect, Deshell, Slow, Poison, Imperil, Daze, and Launch.',
        staggerNotes: 'Shifts via Descent (air → ground on Stagger recovery or after 30 attacks) and Lift-off (ground → air on Stagger recovery); both reset chain, and Lift-off cleanses debuffs.',
        recommendedParty: 'Use the three-person deck in the route just above.',
        paradigms: [],
        strategy: [
          'Airborne: watch for Ice Grenades (5 hits + indefinite Slow), Tail Hammer (Launch + Imperil), and Overdrive after 15 attacks (heals 99,999 HP + 30s Haste/Bravery/Protect/Shell).',
          'Grounded: every hit of Pinpoint Beam (6 hits) and Laser Rain (2–4 hits) inflicts Dispel, and Photon Blaster fires a 10-hit line after 10 attacks. Do not waste turns re-buffing while grounded until after Stagger; shift to Combat Clinic for Photon Blaster or sustained Laser Rain.',
          'Apply debuffs right after Descent, Stagger quickly, and Launch-juggle in Aggression before Lift-off resets the fight.',
        ],
        dropsAndRewards: 'Guaranteed Imperial Armlet (saves an 840,000 Gil Dark Matter).',
      },
      {
        id: 'boss-ch13-final',
        quickCard: {
          weakness: 'Fight 1: non-elemental. Fight 2: Poison (~21,700 HP/sec). Fight 3: Death has 0% resistance in Stagger.',
          immunity: 'Fight 1 halves all elements. Fight 3 takes no damage outside Stagger.',
          reward: 'Clear Save and Stage 10; only Fight 3 counts for Superstar.',
          stagger: '250% → 400% → 500%. Break Fight 3’s chain threshold before Temporal Hollow resets it at 70s.',
          warning: 'Fight 1: Laughter → Ultima. Fight 2: pre-shift for Merciless Judgment (99% current HP) and resist Progenitorial Wrath’s Instant Death. Fight 3: Doom 420s.',
        },
        name: { safe: 'Final Story Gauntlet (Superstar 5★ Target)', real: 'Barthandelus (3rd) → Orphan (1st & 2nd Forms)', isSpoiler: true },
        location: 'Nascent Throne (Narthex)',
        weaknesses: 'Fight 1 (5,227,500 HP, Stagger 250%): halves all 6 elements, takes 100% Phys/Mag. Fight 2 (6,780,000 HP, Stagger 400%): vulnerable to Poison (99% res, 0.32% max HP/sec drain). Fight 3 (3,390,000 HP, Stagger 500%, Doom 420s): immune to all damage outside Stagger; 0% Death resistance while Staggered.',
        staggerNotes: 'Superstar rates only Fight 3 (replayable at Stage 10 with Gold Watch). Fight 2’s Merciless Judgment locks Paradigm Shifts during animation and cuts HP by 99%; Fight 3’s Temporal Hollow resets chain after 70s of raised unstaggered chain.',
        recommendedParty: 'Vanille / Fang / Hope (Stage 9; primary roles)',
        paradigms: [],
        strategy: [
          'Fight 1: Below 75% HP (or at 3 minutes), Thanatosian Laughter (16 hits, 12% current HP each, ignores Mag res) is often followed immediately by Ultima (up to 4,200 AoE, ignores Mag res). Shift to Combat Clinic on Thanatosian Laughter and heal above 4,500+ HP before Ultima lands.',
          'Fight 2: Pre-shift to Combat Clinic at battle start, every Consummate Light/Darkness switch (every 2m30s or on Stagger recovery), and 40% HP (Opposite Extremes) for Merciless Judgment (99% current HP — cleanse Poison, Deprotect, and Imperil immediately so Judgment or its aftermath cannot become lethal). Keep Poison ticking (~21,700 HP/sec), avoid Deshell during Consummate Light (doubles its white orb heal from 2,735 to 5,169), put Cherub’s/Seraph’s Crown on the leader for Progenitorial Wrath (50% base Instant-KO; targets SEN/MED in Consummate Light and targets the leader regardless of role below 40% HP), and Combat Clinic + Esuna through Dies Irae (4,114–4,784 AoE + 99% Deprotect/Deshell).',
          'Fight 3: Rush 500% Stagger within 70s before Temporal Hollow resets chain, carry Painkillers/Mallets for Necrosis (Pain + Fog), guard Rebirth (AoE + self Bravery/Faith/Haste/Veil) after Stagger ends, or exploit its hidden Staggered Death vulnerability with Vanille.',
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
