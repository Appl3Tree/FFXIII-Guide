import type { WalkthroughAreaSection } from '../../types/guide';

export const SECTIONS_CH12_TO_13: WalkthroughAreaSection[] = [
  {
    "id": "sec-ch12-01-grand-prix-circuit",
    "chapterId": "ch-12",
    "order": 1,
    "title": "Grand Prix Circuit",
    "safeTitle": "The Capital Assault: Grand Prix Circuit",
    "party": "Lightning, Snow, Vanille",
    "cutoffWarning": "The Skywalk cutscene is the permanent cutoff: collect both Circuit spheres before approaching the destination marker; this map never reopens.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After the opening battle, save at the nearby station and reset your party and paradigms if desired; the forced team is Lightning, Snow, and Vanille. The circuit is a looped-looking set of floating paths, but blocked wreckage makes its practical route one-way."
      },
      {
        "kind": "prose",
        "text": "Take the left side around the large yellow flower. Defeat the two Varcolaci, then the next group of three. Continue around the far side of the flower to the float-like structure and open the Lionheart sphere."
      },
      {
        "kind": "prose",
        "text": "Continue onto the broad circular platform with the patrolling Bulwarker, then follow the available path around the crashed bike. At the next branching catwalk take the first right, follow it all the way to the end, then turn right again for the gil sphere. Only after both treasures are collected should you follow the marker toward the Skywalk."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Anavatapta Warmech",
        "body": "The battle starts directly in Odin's Gestalt Mode—there is no normal phase to enter Gestalt. Use Odin's Gestalt attacks until the gauge is nearly empty, then finish with Zantetsuken. If the machine survives and Odin leaves early, Omnegator grants complete damage immunity until Staggered (90 Chain Resistance); restarting is usually faster than forcing a Stagger.",
        "bullets": [
          "Techniques (Libra) and Items (Librascope) cannot be used in Gestalt Mode; victory automatically awards 1,000 Libra points and completes Anavatapta Warmech's Enemy Intel.",
          "The victory gives a Tesla Turbine and the Sanctum Labs retail-network pass.",
          "Sanctum Labs unlocks higher-end accessories; do not spend heavily on weapons that Eden will hand out."
        ]
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Circuit loot is permanently missable",
        "body": "Both physical spheres here disappear forever once you leave for the Skywalk. Lionheart is behind the flower-like float; 9,240 Gil is on the right-hand catwalk beyond the second platform."
      },
      {
        "kind": "paradigms",
        "title": "Eden travel deck",
        "note": "A balanced Lightning/Fang/Hope setup is excellent once free party selection returns; retain a defensive option while entering new formations.",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Default chain-building and Stagger damage."
          },
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "MED",
              "SYN"
            ],
            "usage": "Apply debuffs and buffs safely before hard groups."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Catch dangerous focus fire or recover from a bad opening."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch12-01",
      "sph-ch12-02"
    ],
    "intelIds": [
      "intel-071"
    ],
    "checkpointIds": [
      "ch12-cp-01"
    ]
  },
  {
    "id": "sec-ch12-02-skywalk",
    "chapterId": "ch-12",
    "order": 2,
    "title": "The Skywalk",
    "safeTitle": "The Capital Assault: Skywalk",
    "party": "Player-selected party",
    "cutoffWarning": "Activating the Expressway elevator is the permanent scan cutoff for Bulwarker and Chapter 12's 15,840-HP Targeting Beacon (Sanctum Seraph recurs at the start of Siren Park, but scanning all three together here is optimal).",
    "narrative": [
      {
        "kind": "prose",
        "text": "Save immediately on arrival. If you collected Lionheart, this is a convenient station to upgrade and equip it if its Quick Stagger effect fits your build. Start down the linear walkway through Corps Defenders, then two Corps Stewards with a Sanctum Archangel."
      },
      {
        "kind": "prose",
        "text": "Continue through the Adamantheron formation, keeping an eye on party HP rather than overcommitting to offense. The final mandatory group is the important one: a Bulwarker accompanied by Sanctum Seraphs."
      },
      {
        "kind": "prose",
        "text": "Do not burst the formation down. Leave at least one **Sanctum Seraph** alive alongside the **Bulwarker** until the Seraph deploys the separate **15,840-HP Targeting Beacon** for the Bulwarker to use. Scan the Targeting Beacon and confirm Bulwarker’s entry before finishing the fight and riding the elevator to the Expressway."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Permanent Targeting Beacon scan",
        "body": "The Skywalk elevator is the permanent cutoff for Bulwarker and Chapter 12's 15,840-HP Targeting Beacon. Leave the Bulwarker alive with at least one Sanctum Seraph until the Beacon appears, then use one Librascope to complete all three targets at once (Sanctum Seraph recurs at the start of Siren Park, so scanning all three together here is optimal)."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Skywalk Enemy Intel",
        "body": "Scan every first encounter before the elevator: Corps Defender, Corps Steward, Sanctum Archangel, Adamantheron, Sanctum Seraph, Bulwarker, and the deployed Targeting Beacon."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Sell military spoils",
        "body": "Eden's soldiers frequently drop Incentive Chips and Credit Chips. Sell them at a Save Station before reaching 99, since excess drops are discarded."
      }
    ],
    "sphereIds": [],
    "intelIds": [
      "intel-033",
      "intel-029",
      "intel-012",
      "intel-055",
      "intel-005",
      "intel-041",
      "intel-007"
    ]
  },
  {
    "id": "sec-ch12-03-expressway-ramuh-interchange",
    "chapterId": "ch-12",
    "order": 3,
    "title": "Expressway & Ramuh Interchange",
    "safeTitle": "The Capital Assault: Expressway and Interchange",
    "party": "Player-selected party",
    "cutoffWarning": "Collect all Expressway and Ramuh Interchange spheres on the first pass so you do not have to hike all the way back from Chapter 13's Edenhall portal (only Grand Prix Circuit is sealed permanently).",
    "narrative": [
      {
        "kind": "prose",
        "text": "The Expressway opens with a forced Behemoth King battle and a Save Station. Clear the Orobon packs, prioritizing the smaller enemies before the Behemoth King, then collect Rebel Heart from the right behind an overturned car."
      },
      {
        "kind": "prose",
        "text": "After the Amphisbaena drops through the roof, continue to the Proto-behemoth. Defeat it, then turn back toward where it jumped the barrier to collect Otshirvani. Save before the rubble jump and replace any Saboteur-focused support paradigm for the upcoming Proudclad battle."
      },
      {
        "kind": "prose",
        "text": "After Proudclad leaves, ride the left-side elevator down. Equip Earth resistance before entering Ramuh Interchange, defeat the scripted Adamanchelid, and take Punisher by the blue car on the right. Drop through the illuminated circle after the Humbaba, clear the lower combat lanes, collect the five Perfect Conductors from the overhanging bridge and 15,000 Gil from the opposite broken ramp, then descend the left stairway and open Siren Park's gate."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Proudclad, first encounter",
        "body": "Libra it, build party buffs, and use no Saboteur: Proudclad is effectively immune to debuffs. Its danger begins after a recovered Stagger, when Limiters Deactivated and Retaliatory Strike appear. Either defeat it in its first Stagger, summon to absorb Retaliatory Strike, or switch to Sentinel-plus-healing as soon as the attack name appears."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Adamanchelid",
        "body": "Use Clay Rings or other Earth resistance. Its pattern is stomps, Quake, more stomps, then Bay; heal through Quake and avoid letting Bay strip your setup. Daze buys time for buffs on lower-level teams; Ice damage, Deprotect, and Deshell help end the fight in one Stagger."
      },
      {
        "kind": "paradigms",
        "title": "Proudclad-safe deck",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Build chain until a Stagger."
          },
          {
            "name": "Protection",
            "roles": [
              "SEN",
              "MED",
              "SYN"
            ],
            "usage": "Prepare buffs while Provoke absorbs pressure."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Use instantly for Retaliatory Strike or recovery."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch12-03",
      "sph-ch12-04",
      "sph-ch12-05",
      "sph-ch12-06",
      "sph-ch12-07"
    ],
    "intelIds": [
      "intel-153",
      "intel-163",
      "intel-121",
      "intel-068",
      "intel-079",
      "intel-133",
      "intel-154"
    ]
  },
  {
    "id": "sec-ch12-04-siren-park",
    "chapterId": "ch-12",
    "order": 4,
    "title": "Siren Park",
    "safeTitle": "The Capital Assault: Siren Park",
    "party": "Player-selected party",
    "cutoffWarning": "Collect all four Siren Park spheres on the first pass so you do not have to hike all the way back from Chapter 13's Edenhall portal (only Grand Prix Circuit is sealed permanently).",
    "narrative": [
      {
        "kind": "prose",
        "text": "From the entry Save Station, climb the stairs and defeat the three-way battle. Ignore the forward continuation at the first fork and take the right branch into the lower park first; its dead-end sphere contains both Blaze Rings."
      },
      {
        "kind": "prose",
        "text": "Continue around the central building, using the paved side route to approach the Tyrant from behind if you want a Preemptive Strike. Pass the Vampires and defeat the Orobon/Inquisitrix group, prioritizing the Inquisitrixes because they buff the whole enemy side. Take the visible Librascope."
      },
      {
        "kind": "prose",
        "text": "Follow the loop to the upper-level circular park for six Particle Accelerators. Return to the branch you initially bypassed, clear the Adamantheron/Inquisitrix formation, then approach the Tyrant-versus-Vernal Harvester fight from the Harvester side for a Preemptive Strike. Before leaving, backtrack from the exit door along the right route, climb the stairs past the Orobons, and take the Champion's Badge."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Vernal Harvester and Tyrant",
        "body": "Preempt the battle if possible and eliminate the Vernal Harvester first; it is the immediate lethal threat. The Tyrant may forge a Centaurion Blade during that time, so kill the Blade before returning to the Tyrant."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "New enemies to scan",
        "body": "Use Libra on Sanctum Inquisitrix and Vernal Harvester on their first appearance. The park's other groups are useful repeat encounters if their entries need completion."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "One sphere, two Blaze Rings",
        "body": "The lower-right park branch holds a single sphere containing Blaze Ring ×2. Do not mistake it for two nearby pickups."
      }
    ],
    "sphereIds": [
      "sph-ch12-08",
      "sph-ch12-09",
      "sph-ch12-10",
      "sph-ch12-11"
    ],
    "intelIds": [
      "intel-020",
      "intel-075"
    ]
  },
  {
    "id": "sec-ch12-05-leviathan-plaza",
    "chapterId": "ch-12",
    "order": 5,
    "title": "Leviathan Plaza",
    "safeTitle": "The Capital Assault: Leviathan Plaza",
    "party": "Player-selected party",
    "cutoffWarning": "Neither step onto the glass floor NOR open either glass sphere while the Plaza Adamantoise is alive—doing either triggers the cutscene that smashes the glass and permanently destroys the other sphere. If deferring the turtle, route strictly along the solid outer metal walkways/ramps.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Follow the curved entrance walkway all the way to its end before proceeding; the first sphere, just beyond the Save Station, contains Antares Deluxes. Descend the stairs and advance through the Humbaba and Juggernaut route, saving after the scene near the large open plaza."
      },
      {
        "kind": "prose",
        "text": "The enormous Adamantoise to the left is the key decision. A normal story-level party cannot reliably overpower it, but with Vanille's Death (Stage 9 SAB) and Hope's Haste (Stage 9 SYN), you can attempt the Hecatoncheir-and-Death method: let Hope cast Haste, summon Hecatoncheir to topple the turtle, immediately enter Gestalt and execute Gaian Salvo to dismiss Hecatoncheir so Fang and Hope return, then land debuffs and spam Death. Kill it before touching the glass or either sphere if you want the treasures now."
      },
      {
        "kind": "prose",
        "text": "After defeating the Adamantoise, cross the intact glass to claim six Particle Accelerators from the left sphere and the Plush Chocobo from the right. Then use the two turnstile-like side rooms for 12 Hellish Talons on the left and 17 on the right. Clear the Archangel/Celebrant groups at the far end and enter Edenhall."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Breakable glass: stop here",
        "body": "Neither step onto the glass platforms NOR open either sphere (Particle Accelerator ×6 or Plush Chocobo) while the plaza Adamantoise is alive—doing either triggers the cutscene that smashes the glass and permanently destroys the other sphere. If deferring the turtle, route strictly along the solid outer metal walkways and ramps into the side turnstile rooms; when returning backward from Chapter 13's Edenhall portal, take those same outer walkways past the glass to defeat the Adamantoise outside before touching the glass or either sphere."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Plaza Adamantoise early kill",
        "body": "Requires Vanille's Death (Stage 9 SAB) and Hope's Haste (Stage 9 SYN). Use Vanille/Fang/Hope with Belladonna Wand and a Collector Catalog. Start in SAB/SAB/SYN, wait for Haste on Vanille, and summon Hecatoncheir to topple the turtle. Because Paradigm Shift is disabled while an Eidolon is active, immediately enter Gestalt and execute Gaian Salvo to dismiss Hecatoncheir—keeping the turtle toppled while bringing Fang and Hope back for debuffs, Haste, and 12-second Paradigm Shift ATB refreshes while spamming Death (alternatively, spam Death without shifting while Hecatoncheir remains out). If it stands, retry from the Save Station."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Plaza combat notes",
        "body": "Scan the Adamantoise, Juggernaut, Sanctum Celebrant, and any remaining Sanctum Archangel. Juggernaut periodically removes debuffs; prioritize party buffs rather than trying to maintain every status."
      }
    ],
    "sphereIds": [
      "sph-ch12-12",
      "sph-ch12-13",
      "sph-ch12-14",
      "sph-ch12-15",
      "sph-ch12-16"
    ],
    "intelIds": [
      "intel-127",
      "intel-193",
      "intel-015"
    ],
    "checkpointIds": [
      "ch12-cp-02"
    ]
  },
  {
    "id": "sec-ch12-06-edenhall-grand-foyer-edenhall",
    "chapterId": "ch-12",
    "order": 6,
    "title": "Edenhall Grand Foyer & Edenhall",
    "safeTitle": "The Capital Assault: Grand Foyer and Inner Hall",
    "party": "Player-selected party",
    "cutoffWarning": "The elevator after the Chapter 12 armored-frame battle commits to Chapter 13. Save after the victory; the chapter-end achievement then unlocks.",
    "narrative": [
      {
        "kind": "prose",
        "text": "The Grand Foyer is a quiet civilian corridor. Walk straight through it and take Mistilteinn from the sphere halfway down the hall. It is a collection weapon rather than a recommended field weapon, because its benefit depends on allies being KO'd."
      },
      {
        "kind": "prose",
        "text": "In Edenhall, the Tyrant behind you is optional, while the Juggernaut ahead blocks progress. Defeat the Juggernaut, then the Archangel and Inquisitrix formations. At the second Save Station, run up the stairs before proceeding to collect the Power Glove, then return and save."
      },
      {
        "kind": "prose",
        "text": "Fight through the Sacrifice groups, using preemptive strikes where possible. Fog or Fogga prevents their Anathema status barrage; their Perfume and Scarletite drops preview a valuable later farming route. Take Ethersol beside the final lone Sacrifice, set a Sentinel defense, then approach the wreckage for the second Proudclad battle."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Proudclad, second encounter",
        "body": "Libra again; it is a separate entry. Saboteurs are still useless, so use Synergist buffs, Commando/Ravager pressure, and a Sentinel safety paradigm. It alternates Annihilation and Aerial Defense, using Oneiric Maelstrom on each transition. At half health it restores itself via Limiters Deactivated but gains unremovable Deprotect and Deshell; survive Retaliatory Strike after future Staggers and finish aggressively."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Eden Pharmaceuticals",
        "body": "The victory gives a Royal Armlet and unlocks Eden Pharmaceuticals, the shop for Shrouds. Use it to restock Fortisol, Aegisol, and Deceptisol only when the planned encounter justifies the cost."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Chapter completion",
        "body": "Ride the elevator after saving to finish Chapter 12 and unlock Instrument of Faith."
      },
      {
        "kind": "paradigms",
        "title": "Second Proudclad deck",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Build chains and exploit the post-Limiters damage vulnerability."
          },
          {
            "name": "Protection",
            "roles": [
              "SEN",
              "MED",
              "SYN"
            ],
            "usage": "Refresh Protect, Shell, Haste, and healing while absorbing attacks."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Use for Oneiric Maelstrom, Retaliatory Strike, or emergency recovery."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch12-17",
      "sph-ch12-18",
      "sph-ch12-19"
    ],
    "intelIds": [
      "intel-199",
      "intel-080"
    ],
    "checkpointIds": [
      "ch12-cp-03"
    ],
    "bossIds": [
      "boss-ch12-proudclad"
    ]
  },
  {
    "id": "sec-ch13-01-opening-hub-return-portals",
    "chapterId": "ch-13",
    "order": 1,
    "title": "Opening Hub & Return Portals",
    "safeTitle": "The Final Approach: Opening Hub",
    "party": "Player-selected party",
    "cutoffWarning": "Do not activate the central progression fal'Cie until you have checked the portal layout and completed any desired return trip; later transformations progressively remove Tesseract routes.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Save at the first station and clear the four-Sacrifice group on the left and three-Sacrifice group on the right if you can manage them. A Preemptive Strike is valuable; use Fog/Fogga to stop Anathema and keep a Medic ready for Poison, Slow, and Imperil."
      },
      {
        "kind": "prose",
        "text": "Walk to the upper platform near the map marker to make the return portals appear. The left portal returns to Vallis Media on Gran Pulse; the right returns to Eden and can take you back at least as far as Leviathan Plaza, including the Adamantoise-and-glass cleanup if necessary."
      },
      {
        "kind": "prose",
        "text": "The inactive-looking fal'Cie back at the hub is the one that advances the dungeon by summoning lifts. Before touching it, you may farm the two nearby Sacrifice packs: approach the central fal'Cie without activating it to make defeated packs respawn, then rotate between them and the Save Station."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Last convenient preparation loop",
        "body": "Use the portals now for upgrades, Mission 55, accessory purchases, or Chapter 12 glass cleanup. The Narthex portal also returns here after a Clear Save, but later Tesseract branches do not all reopen."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Sacrifice farming preview",
        "body": "A successful Preemptive Strike, followed by Fog/Fogga and focused kills, makes these packs manageable. They award 1,440 CP each and can drop Perfume or Scarletite; equip a Collector Catalog if farming before the final point of no return."
      },
      {
        "kind": "paradigms",
        "title": "Sacrifice control deck",
        "deck": [
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "MED",
              "SYN"
            ],
            "usage": "Apply Fog and party buffs while maintaining safe healing."
          },
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Finish disabled Sacrifices quickly."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Recover if several Anathemas land."
          }
        ]
      }
    ],
    "sphereIds": [],
    "intelIds": [
      "intel-199"
    ],
    "checkpointIds": [
      "ch13-cp-01"
    ]
  },
  {
    "id": "sec-ch13-02-tesseracts-sections-1-2",
    "chapterId": "ch-13",
    "order": 2,
    "title": "The Tesseracts — Sections 1–2",
    "safeTitle": "The Final Approach: Tesseracts 1–2",
    "party": "Player-selected party",
    "cutoffWarning": "Before activating the first rearrangement statue, collect every Section 1 and Section 2 sphere; each platform layout is lost when the fal'Cie changes it.",
    "narrative": [
      {
        "kind": "prose",
        "text": "From the hub, first take the optional route opposite the central fal'Cie. Descend to the Aquila Velocycle, scan it, then continue along the lower level to the second Aquila and its Librascope sphere. Climb the blocks back up, defeat the Megrim Thresher, and collect Cherub's Crown on the left and Millerite on the right."
      },
      {
        "kind": "prose",
        "text": "Return to the central fal'Cie and activate it. Take the platform on your left from its perspective—the platform behind your party—not the one your leader initially faces. At the junction, take the right branch first to the dead-end Supercharger ×4 sphere."
      },
      {
        "kind": "prose",
        "text": "Return to the junction and take the other branch. After the Aquila, take the right fork for Perfect Conductors ×4, proceed down the ramp for Turboprops ×5, then backtrack to the fork and take the left route. Defeat the Megrim Thresher, collect Particle Accelerators ×2, continue to Uraninite, and ride the platform back to the hub."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Aquila and Megrim scans",
        "body": "Both are permanently missable later. Aquila's charged Plasma Cannon can hit the entire party for roughly 5,000 damage; stagger or shift defensive before it fires. Megrim Thresher is not naturally Ice-weak—it halves Physical, Magic, Fire, and Lightning and takes normal (100%) damage from Ice, Water, Wind, and Earth—so pair Imperil + Deprotect/Deshell with Enfrost/Enwater."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Section 1–2 sweep",
        "body": "Do not activate the next statue until you have collected Librascope, Millerite, Cherub's Crown, Supercharger ×4, Perfect Conductor ×4, Turboprop ×5, Particle Accelerator ×2, and Uraninite."
      },
      {
        "kind": "paradigms",
        "title": "Aquila-safe deck",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Stagger Aquilas before Plasma Cannon completes."
          },
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "MED",
              "SYN"
            ],
            "usage": "Pair Imperil + Deprotect/Deshell with Enfrost/Enwater and defensive buffs for Megrim."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Use if Plasma Cannon cannot be interrupted."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch13-01",
      "sph-ch13-02",
      "sph-ch13-03",
      "sph-ch13-04",
      "sph-ch13-05",
      "sph-ch13-06",
      "sph-ch13-07",
      "sph-ch13-08"
    ],
    "intelIds": [
      "intel-045",
      "intel-047"
    ]
  },
  {
    "id": "sec-ch13-03-tesseracts-section-3",
    "chapterId": "ch-13",
    "order": 3,
    "title": "The Tesseracts — Section 3",
    "safeTitle": "The Final Approach: Tesseract 3",
    "party": "Player-selected party",
    "cutoffWarning": "Before activating the first fal'Cie statue at this section's end, collect all five spheres, especially the finite Gale Ring (permanently lost from this section once rearranged; never sell elemental rings).",
    "narrative": [
      {
        "kind": "prose",
        "text": "Ride the other hub lift and take the Seaking's Beard ×20 sphere immediately in front of you. Proceed toward the marker, scan the first Dagonite, then prepare for the pack of three. These are stronger Orobon variants; a Preemptive Strike and focus fire avoid their disruptive attacks."
      },
      {
        "kind": "prose",
        "text": "From the lift-facing direction, take the ramp on the left to the upper level. Defeat the two Sacrifices and take Aegisol ×2. Cross the same upper platform, defeat the three Sacrifices, then use the left fork for Tears of Woe ×9 and the right fork for the Gale Ring."
      },
      {
        "kind": "prose",
        "text": "Return to the lower route toward the statue. Just before it, take the short side path that bends away from the fal'Cie; defeat the Dagonites guarding its end to obtain Shamanic Spear. It is also buyable later from Gilgamesh, Inc., but collect this copy now. Save only after every branch is empty, then trigger the first statue."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Finite Gale Ring",
        "body": "The Gale Ring lies on the right fork of the upper-left ramp network. It is a finite Gale Ring (3 direct copies exist across the game) that is permanently lost from this section once rearranged; never sell elemental rings."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Dagonite",
        "body": "Scan the lone Dagonite before the first pack. It is permanently missable after the Tesseract progression; its Seaking's Beard drop is also much harder to source later."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Shamanic Spear backup",
        "body": "Gilgamesh, Inc. eventually sells Shamanic Spear, so its acquisition is recoverable; its physical Strength is poor, so retain it for collection rather than equipping it."
      }
    ],
    "sphereIds": [
      "sph-ch13-09",
      "sph-ch13-10",
      "sph-ch13-11",
      "sph-ch13-12",
      "sph-ch13-13"
    ],
    "intelIds": [
      "intel-162"
    ]
  },
  {
    "id": "sec-ch13-04-tesseracts-section-4",
    "chapterId": "ch-13",
    "order": 4,
    "title": "The Tesseracts — Section 4",
    "safeTitle": "The Final Approach: Tesseract 4",
    "party": "Player-selected party",
    "cutoffWarning": "Before examining the statue that begins the Jabberwocky and Bandersnatch transfer, take Tetradic Crown, Starblossom Seeds, Black Mycelia, and Rhodochrosite from every branch.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After the first rearrangement, defeat the Sacrifice/Aquila pair, then continue along the main level rather than taking the return ramp. Work past the Dagonite/Sacrifice groups, use the drop point at the far end, and clear the final Sacrifice/Aquila formation to take Tetradic Crown."
      },
      {
        "kind": "prose",
        "text": "Ride the next lift and save. Take the right path first: clear the Dagonites and Aquila, then the Dagonite/Sanctum Templar group. At the far end, take Starblossom Seed ×6; these are unusually inconvenient to replace, so keep them instead of selling them."
      },
      {
        "kind": "prose",
        "text": "Return to the Section 4 Save Station—there is no walkable left path. First drop down the illuminated blue circle near the Save Station onto the lower patrolling-Templar platform, then take the next left blue-circle drop for Black Mycelium ×8. Jump back to that lower path, pass the Templar/Sacrifice group to the left branch for Rhodochrosite, jump back up, and drop off the far side past two Sacrifices and a Templar to a second Save Station at the boss statue."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Section 4 before the transfer",
        "body": "The Jabberwocky and Bandersnatch statue is a hard layout cutoff. Confirm all four Section 4 spheres before examining it."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Sanctum Templar and Woodwraiths",
        "body": "Scan Sanctum Templar before its later cutoff. For Jabberwocky and Bandersnatch, use a Librascope at the start, buff/debuff, and respect their hard immunities: Jabberwocky is 100% immune to Magic (use physical attackers or -strike Ravagers like Lightning, Fang, Snow, or Sazh; Hope's spells deal 0), while Bandersnatch is 100% immune to Physical (use magic). Kill Jabberwocky first to stop mutual healing and its heavy magic pressure."
      },
      {
        "kind": "paradigms",
        "title": "Jabberwocky and Bandersnatch deck",
        "note": "Jabberwocky is 100% immune to Magic (bring physical/-strike attackers) and Bandersnatch is 100% immune to Physical (switch to magic once Jabberwocky falls).",
        "deck": [
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "MED",
              "SYN"
            ],
            "usage": "Establish buffs and debuffs while both bosses are alive."
          },
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Pressure Jabberwocky to prevent repeated mutual healing."
          },
          {
            "name": "Diversity",
            "roles": [
              "COM",
              "RAV",
              "MED"
            ],
            "usage": "Keep offense active while recovering from Breath of the Wood."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch13-14",
      "sph-ch13-15",
      "sph-ch13-16",
      "sph-ch13-17"
    ],
    "intelIds": [
      "intel-025",
      "intel-126",
      "intel-125"
    ]
  },
  {
    "id": "sec-ch13-05-tesseracts-section-5",
    "chapterId": "ch-13",
    "order": 5,
    "title": "The Tesseracts — Section 5",
    "safeTitle": "The Final Approach: Tesseract 5",
    "party": "Player-selected party",
    "cutoffWarning": "Examining the Wladislaus statue at the end of Section 5 is the permanent cutoff for the four hidden-platform spheres AND for scanning Aquila Velocycle, Megrim Thresher, Dagonite, Immortal, and Immortal's Centaurion Blade.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After the paired-boss transfer, save and approach the Immortal. Do not kill it immediately: allow Forge Blade to create its Centaurion Blade, then scan both targets. This is the only Chapter 13 opportunity for the Immortal Blade entry."
      },
      {
        "kind": "prose",
        "text": "Once the Immortal is defeated, step just past where the Immortal stood and examine the large central fal'Cie warp to reach the hidden treasure platform. Take Weirding Glyph from the left and Adamant Bangle from the right, then use the far warp to descend."
      },
      {
        "kind": "prose",
        "text": "On the lower hidden platform, collect Scarletite from the left and the unique Elixir from the right. Warp back to the main floor, choose either combat lane toward the far Save Station, and complete all Aquila Velocycle, Megrim Thresher, Dagonite, Immortal, and Centaurion Blade scans before examining the Wladislaus statue."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Unique Elixir and hidden warp",
        "body": "The Elixir is the sole direct Elixir sphere in the game. The large central fal'Cie warp just past the Immortal and all four hidden treasures vanish after the Wladislaus-triggered transformation; claim them before touching the statue."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Immortal and Centaurion Blade",
        "body": "Wait for Forge Blade, then scan Immortal and its summoned Centaurion Blade. This Blade is distinct from earlier Tyrant-created blades and is permanently missable once you examine the Wladislaus statue."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Final pre-Wladislaus scan cutoff",
        "body": "Examining the Wladislaus statue permanently cuts off Aquila Velocycle, Megrim Thresher, Dagonite, Immortal, and Immortal's Centaurion Blade. The left path holds Aquila Velocycles and a Megrim Thresher with Templar; the right holds Dagonite/Sacrifice groups. Take whichever lane finishes your scans, then meet at the final Sacrifice/Megrim battle and save."
      }
    ],
    "sphereIds": [
      "sph-ch13-18",
      "sph-ch13-19",
      "sph-ch13-20",
      "sph-ch13-21"
    ],
    "intelIds": [
      "intel-187",
      "intel-188"
    ],
    "checkpointIds": [
      "ch13-cp-02",
      "ch13-cp-03"
    ]
  },
  {
    "id": "sec-ch13-06-tesseracts-section-6-narthex-finale",
    "chapterId": "ch-13",
    "order": 6,
    "title": "The Tesseracts — Section 6 & The Narthex Finale",
    "safeTitle": "The Final Approach: Final Gate and Finale",
    "party": "Player-selected party",
    "cutoffWarning": "Examining the Tiamat Eliminator statue is the permanent cutoff for Sanctum Templar and the Section 6 Gil spheres (3,000 + 5,000 Gil). The post-Tiamat Narthex portal permanently ends the fast Tesseracts Sacrifice respawn loop.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Fight Wladislaus after protecting against Deprotect and Deshell. It has a 999% Stagger threshold, so treat the battle as sustained physical damage: Libra, build buffs, land Deprotect if possible, and use a Sentinel whenever Mounting Contempt is telegraphed. The statue then rearranges the final ramps."
      },
      {
        "kind": "prose",
        "text": "Climb the red ramps on the right, taking 3,000 Gil first and 5,000 Gil higher up. The Wladislaus/Templar pair is optional but useful CP; the next Jabberwocky/Bandersnatch pair can be preempted by hugging the right edge. Take the optional straight-ahead Wladislaus rematch only if you want its CP, then clear the three Sanctum Templars at the marker and confirm Sanctum Templar's scan plus both Section 6 Gil spheres before examining the Tiamat Eliminator statue."
      },
      {
        "kind": "prose",
        "text": "Equip Ice resistance, save, and fight Tiamat Eliminator. Its aerial form is status-immune and its ground form can be debuffed and launched; rebuild the chain after Lift-off or Descent resets it. Tiamat always drops an Imperial Armlet. After the final portal, save in the Narthex, collect Ethersol in the hallway, then prepare for the uninterrupted three-battle finale."
      },
      {
        "kind": "prose",
        "text": "Final Form 1 absorbs Ice, Lightning, and Water and nullifies Earth (weak to Fire and Wind)—cast Libra immediately so AI Ravagers do not heal it, and heal right after Thanatosian Laughter so Ultima never lands on a critical party. Final Form 2 opens with Merciless Judgment on Turn 1, on mode shifts (Consummate Light / Consummate Darkness), and upon recovering from Stagger (~96–99% current HP while locking Paradigm Shift); any character afflicted with Poison when Merciless Judgment lands dies immediately on the next tick. It is also vulnerable to your own Poison (1% max HP / 67,800 damage per 3 seconds via Vanille, Lightning, Sazh, or Hope; Fang lacks Poison). Final Form 3 is 100% immune to all damage outside Stagger, casts Temporal Hollow every ~70 seconds while unstaggered (resetting Chain and stripping buffs/debuffs), and becomes vulnerable to Death while Staggered. Choosing Retry on Game Over restarts only the current form (allowing deck and gear edits), not the entire three-fight gauntlet.",
        "spoilerText": "Barthandelus (Final Form 1) absorbs Ice, Lightning, and Water and nullifies Earth (weak to Fire/Wind)—cast Libra immediately so AI Ravagers do not heal him, and recover after Thanatosian Laughter before Ultima. Orphan Form 1 opens with Merciless Judgment on Turn 1, on Consummate Light/Darkness mode shifts, and upon Stagger recovery (~96–99% current HP while locking Paradigm Shift); any poisoned ally dies on the next tick after Merciless Judgment. Orphan Form 1 is vulnerable to player Poison (67,800 dmg/3s via Vanille, Lightning, Sazh, or Hope; Fang lacks Poison). Orphan Form 2 is 100% immune to all damage outside Stagger, casts Temporal Hollow every ~70s while unstaggered (resetting Chain and stripping buffs/debuffs), and is vulnerable to Death while Staggered. Retry restarts only the current form with full deck/gear editing."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Section 6 & Narthex portal cutoffs",
        "body": "Collect both Section 6 Gil spheres (3,000 + 5,000 Gil) and finish scanning Sanctum Templar (plus Jabberwocky, Bandersnatch, and Wladislaus if still incomplete) before examining the Tiamat Eliminator statue. After defeating Tiamat, finish any desired Sacrifice farming before taking the Narthex portal—the fast Tesseracts Sacrifice respawn loop is permanently gone once you enter the Narthex."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Tiamat and final gauntlet",
        "body": "Use Libra on Tiamat, refresh buffs after Laser Rain and Pinpoint Beam remove them, and exploit ground-phase debuffs. In the final gauntlet, remove Growth Egg and Catalogs because all three battles award 0 CP and no drops; a Cherub's Crown on the leader helps against instant death in Final Form 2. Both Final Form 2 and Final Form 3 award only 30 Libra points on victory, so use 2× Libra or 1 Librascope on each form for complete Enemy Intel ticks."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Clear Save, Stage 10, and replay",
        "body": "Defeat the three-battle finale, scan Final Form 2 and Final Form 3 manually (2× Libra or 1 Librascope each), and save the Clear Game data. Stage 10 of the Crystarium unlocks, the final gauntlet becomes replayable from the Narthex, and earning 5 stars on Final Form 3 unlocks Superstar."
      },
      {
        "kind": "paradigms",
        "title": "Final-battle deck",
        "deck": [
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "MED",
              "SYN"
            ],
            "usage": "Open with buffs and Imperil/defense debuffs."
          },
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Build chain and capitalize during Stagger."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Recover from Thanatosian Laughter, Merciless Judgment, or dangerous strings."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch13-22",
      "sph-ch13-23",
      "sph-ch13-24"
    ],
    "intelIds": [
      "intel-216",
      "intel-078",
      "intel-228",
      "intel-229",
      "intel-230"
    ],
    "checkpointIds": [
      "ch13-cp-04"
    ],
    "bossIds": [
      "boss-ch13-wladislaus",
      "boss-ch13-tiamat",
      "boss-ch13-final"
    ]
  }
];

export const SECTIONS_POSTGAME: WalkthroughAreaSection[] = [
  {
    "id": "sec-postgame-01-clear-save-growth-egg",
    "chapterId": "postgame",
    "order": 1,
    "title": "Postgame Phase 1: Clear Save, Stage 10 & Growth Egg",
    "party": "Vanille, Fang, Hope",
    "narrative": [
      {
        "kind": "prose",
        "text": "Load the Clear Save—you spawn in The Narthex, and the three-battle finale awards 0 CP, so spend your banked CP first in each character's primary Stage 10 roles. Keep any reserve below the 999,999 CP cap, and hold off on secondary roles until primary Stage 10 development is secure."
      },
      {
        "kind": "prose",
        "text": "Take the Narthex warp portal back to the Tesseract hub, then use the hub's left portal to Gran Pulse (Vallis Media). Ensure Mission 14 (Defender of the Flock, which unlocks Chocobos) is complete—Mission 55's Cie'th Stone requires both Stage 9 and Mission 14, and you need a Chocobo to ride up Eastern Tors into Aggra's Pasture. Fast-travel to Oerba Village Proper (via the Mission 28 Waystone if unlocked), climb to the roof/upper floor of the Deserted Schoolhouse to accept Mission 55, then ride to Aggra's Pasture for Neochu and its Picochus."
      },
      {
        "kind": "prose",
        "text": "For the early clear, make Vanille leader with Fang and Hope. Equip Belladonna Wand, start under Fortisol and Aegisol, use Vanille/Fang/Hope as SAB/SEN/MED, manually land Imperil, and spam Death while Fang provokes and Hope heals. Alternate two identical paradigms after one or two casts for ATB refresh; after Neochu falls, finish the Picochus normally."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "Growth Egg priority",
        "body": "Mission 55 awards Growth Egg, doubling CP from all battles only while it is equipped on an active party member. Equip it immediately after the victory and leave it on during every planned CP farm."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Neochu Death setup",
        "body": "Fang must remain Sentinel to draw attacks; Hope remains Medic; Vanille manually casts Imperil, then Death. If Neochu uses Screech or drops the leader before Death procs, retry. This is intentionally luck-driven, not a reliable conventional kill at low development."
      },
      {
        "kind": "paradigms",
        "title": "Mission 55 early-clear deck",
        "deck": [
          {
            "name": "Attrition A",
            "roles": [
              "SAB",
              "SEN",
              "MED"
            ],
            "usage": "Vanille casts Imperil and Death while Fang tanks and Hope heals."
          },
          {
            "name": "Attrition B",
            "roles": [
              "SAB",
              "SEN",
              "MED"
            ],
            "usage": "Alternate with Attrition A for ATB refresh."
          },
          {
            "name": "Relentless Assault",
            "roles": [
              "RAV",
              "COM",
              "RAV"
            ],
            "usage": "Clean up Picochus after Neochu dies."
          }
        ]
      }
    ],
    "sphereIds": [],
    "intelIds": [],
    "linkedMissionNumbers": [
      55
    ]
  },
  {
    "id": "sec-postgame-02-chocobo-digging-waystones-palings",
    "chapterId": "postgame",
    "order": 2,
    "title": "Postgame Phase 2: Chocobo Digging, Waystones & Palings",
    "party": "Exploration party",
    "narrative": [
      {
        "kind": "prose",
        "text": "Ensure Mission 14 is complete so Chocobos can be ridden on the Archylte Steppe. Mount one, watch for the exclamation mark, stop to see which way it faces, and follow its increasingly rapid alert to brown grass patches."
      },
      {
        "kind": "prose",
        "text": "Dig repeatedly, leaving and re-entering the Steppe or saving and reloading to refresh treasure locations. The twentieth dig guarantees Ribbon; the same milestone completes the Gysahl Wreath achievement. Keep the Ribbon for later status-heavy encounters rather than selling or dismantling it."
      },
      {
        "kind": "prose",
        "text": "Then make a clean exploration pass: activate every available Cie'th Waystone for fast travel and open every accessible Cie'th Paling. The goal is all ten Waystones and all three Palings, which turns postgame mission routing from long walks into short warps."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Gysahl Wreath and guaranteed Ribbon",
        "body": "The twentieth Chocobo excavation awards the guaranteed Ribbon and Gysahl Wreath. Earlier milestone digs also provide guaranteed Gold Nugget, Tetradic gear, and Entite Ring."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Protect Chocobo morale",
        "body": "The mount has three morale feathers. Contact with enemies costs morale, while giant Oretoises can empty it immediately. Ride around enemy arcs rather than through them while hunting."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Navigation is an investment",
        "body": "Waystones and Palings are not merely map completion: they cut farming and mission travel time dramatically. Activate them before beginning repeated Mission 24, Faultwarrens, or turtle routes."
      }
    ],
    "sphereIds": [],
    "intelIds": [],
    "linkedAchievementIds": [
      "ach-gysahl-wreath"
    ]
  },
  {
    "id": "sec-postgame-03-primary-secondary-crystarium",
    "chapterId": "postgame",
    "order": 3,
    "title": "Postgame Phase 3: Max Primary and Secondary Roles",
    "party": "Fang, Lightning, Hope",
    "narrative": [
      {
        "kind": "prose",
        "text": "With Growth Egg equipped, finish Stage 10 in every character's three primary roles before buying secondary-role nodes. This preserves practical party strength and gives the greatest immediate benefit to missions and farming."
      },
      {
        "kind": "prose",
        "text": "For easy CP, repeatedly ambush the Behemoth King/Megistotherian fight near Mah'habara Subterra's Steppe entrance. It grants 6,600 base CP and reliably begins with a Preemptive Strike; launch the weakened Behemoth King, then finish Megistotherian."
      },
      {
        "kind": "prose",
        "text": "When you want CP plus Gil, repeat Mission 24 in Taejin's Tower: kill the two Yakshinis first (Mushussu absorbs or resists all elements while the Yakshinis spam buffs and debuffs), claim the 6,000 CP and 2 Moonblossom Seeds per repeat clear (6 on first clear), return to the stone, and restart. Once primary roles are complete and a party can reliably defeat turtles, move from CP-only loops into Adamantoise farming."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "Secondary-role order",
        "body": "After primaries, start with SAB and SYN secondaries for flexible debuffs and buffs. Build enough secondary Medic and Sentinel access to keep defensive paradigms available across multiple party combinations."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "When to abandon pure CP farms",
        "body": "If primary Stage 9/10 progress is already strong, Gil farms are more efficient because they also award CP. Do not cap any character at 999,999 unspent CP; spend before a large reward is lost."
      },
      {
        "kind": "paradigms",
        "title": "Early turtle-development deck",
        "note": "On Fang/Lightning/Hope, Rapid Growth (SYN/SYN/SYN) requires unlocking secondary SYN on Fang and Lightning, and Tri-Disaster (RAV/RAV/RAV) requires secondary RAV on Fang. Keep a SAB paradigm so Fang can land Imperil and Deprotect on legs and the toppled body.",
        "deck": [
          {
            "name": "Rapid Growth",
            "roles": [
              "SYN",
              "SYN",
              "SYN"
            ],
            "usage": "Build Haste, Protect, Shell, Bravery, and Faith before hard hunts (requires secondary SYN on Fang and Lightning)."
          },
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "MED",
              "SYN"
            ],
            "usage": "Land Imperil and Deprotect on turtle legs and the toppled body while maintaining buffs and healing."
          },
          {
            "name": "Tri-Disaster",
            "roles": [
              "RAV",
              "RAV",
              "RAV"
            ],
            "usage": "Rapidly stagger legs or targets with moderate chain resistance (requires secondary RAV on Fang)."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Stabilize after Quake, Roar, or a failed offensive cycle."
          }
        ]
      }
    ],
    "sphereIds": [],
    "intelIds": [],
    "linkedMissionNumbers": [
      24
    ]
  },
  {
    "id": "sec-postgame-04-faultwarrens-titans-trials",
    "chapterId": "postgame",
    "order": 4,
    "title": "Postgame Phase 4: Faultwarrens — Titan's Trials",
    "party": "Fang, Lightning, Hope",
    "narrative": [
      {
        "kind": "prose",
        "text": "Enter the Faultwarrens from Haerii Archaeopolis after Mission 34. Truthseeker's Rise is the lobby: save there, take Mission 35 to start, and use each area's one-way return warp stone to Truthseeker's Rise (not Waystones) rather than forcing an unwanted branch."
      },
      {
        "kind": "prose",
        "text": "The trials form a pyramid: clear Missions 35–50 across six deliberate runs through the A, B, C, D, and E paths—make sure to include C2 (Via Stellarum / Mission 39) on at least one of those six E-tier runs, as it is easy to skip accidentally."
      },
      {
        "kind": "prose",
        "text": "After Missions 35–50 are complete, make a 7th run through A1→B→C→D to unlock Mission 51 (7 total runs minimum). Defeat Attacus for Genji Glove #1, then visit Gilgamesh, Inc. and buy any collection weapons still missing, including the recoverable Shamanic Spear."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Attacus: no Stagger plan",
        "body": "Attacus has 999% Stagger and extreme chain resistance. Apply Slow first and Deprotect second, build a modest chain, then use physical offense. Reapply debuffs after its phase changes and bring a Sentinel in for Meditate or a full defensive setup if underleveled."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Natural Selector and Genji Glove",
        "body": "Missions 35–51 complete Titan's Trials and earn Natural Selector. Mission 51 grants the first Genji Glove, enabling damage beyond 99,999 and making later turtle damage phases much more practical."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Gilgamesh, Inc.",
        "body": "Mission 46 unlocks Gilgamesh, Inc. Use it to fill missed weapon collection entries only after preserving your upgrade budget; bought weapons still count toward Treasure Hunter."
      }
    ],
    "sphereIds": [],
    "intelIds": [],
    "linkedMissionNumbers": [
      35,
      36,
      37,
      38,
      39,
      40,
      41,
      42,
      43,
      44,
      45,
      46,
      47,
      48,
      49,
      50,
      51
    ],
    "linkedAchievementIds": [
      "ach-natural-selector"
    ]
  },
  {
    "id": "sec-postgame-05-circle-missions-56-64",
    "chapterId": "postgame",
    "order": 5,
    "title": "Postgame Phase 5: Farming Checklist, Cie'th Stone Circle & Final Missions",
    "party": "Fang, Lightning, Hope",
    "narrative": [
      {
        "kind": "prose",
        "text": "Before finishing the Cie'th Stone Circle, decide whether you still need repeated Steppe Adamantortoise farming. Completing all seven Circle missions (56–62) converts Steppe Adamanchelids into Shaolong Guis AND converts Steppe Adamantortoises plus all Steppe Adamantoises (except the lone Northern Highplain Adamantoise) into Long Guis."
      },
      {
        "kind": "prose",
        "text": "Also clean up Missions 52, 53, and 54 (Gigantuar / Floraphobe—trigger the Cactuar cutscene on the Eastern Tors chocobo plateau to activate Stone 54 in Northern Highplain). Note that neither Mission 63 nor Mission 64 requires finishing the Circle: Mission 63 (Sulyya Springs, Genji Glove #3) unlocks as soon as you reach the Faultwarrens after Mission 34, and Mission 64 (Oerba Rust-eaten Bridge) unlocks once Missions 27, 51, and Crystarium Stage 9 are complete. Leave one Circle mission unfinished while farming normal Steppe turtles if desired, then finish Missions 56–62 to unlock Shaolong Guis and Long Guis."
      },
      {
        "kind": "prose",
        "text": "For Mission 63, use the Adamantortoise fight as a test of a mature turtle strategy: Earth resistance, Sentinel recovery, debuffed legs, then full offense while the body is down. For Mission 64's Vercingetorix, completing the hunt at ANY star rating (0–5 stars) guarantees the Gold Watch (+ Analect XIII) on first clear—a safe Poison-and-Tortoise survival clear is completely valid to claim Gold Watch early, then replay with Gold Watch equipped to 5-star Mission 64 for L'Cie Paragon."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Do not rush the Circle (and never sell Gold Watch)",
        "body": "Completing all Missions 56–62 converts Steppe Adamanchelids to Shaolong Guis and converts Adamantortoises + every Steppe Adamantoise except the lone Northern Highplain Adamantoise into Long Guis. Farm normal Adamantortoise drops first, and never sell or dismantle Gold Watch before Treasure Hunter is logged."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Vercingetorix and Gold Watch",
        "body": "First-clear victory on Mission 64 at ANY star rating (0–5 stars) guarantees Gold Watch (+ Analect XIII), so do not hesitate to use a safe Poison + Tortoise (SEN/SEN/SEN) survival clear to secure it first. Once you have Gold Watch equipped, return with capped roles and strong gear to 5-star Mission 64 for L'Cie Paragon."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Mission finish line",
        "body": "Missions 52–54 (including Gigantuar for Floraphobe) and 56–64 complete the 64-hunt roster toward Galuf's Grail and L'Cie Paragon. Preserve prior five-star records: later lower-ranked replays do not overwrite an existing five-star result."
      }
    ],
    "sphereIds": [],
    "intelIds": [],
    "linkedMissionNumbers": [
      52,
      53,
      54,
      56,
      57,
      58,
      59,
      60,
      61,
      62,
      63,
      64
    ],
    "linkedAchievementIds": [
      "ach-floraphobe",
      "ach-galufs-grail",
      "ach-lcie-paragon"
    ]
  },
  {
    "id": "sec-postgame-06-endgame-farming-treasure-hunter-superstar",
    "chapterId": "postgame",
    "order": 6,
    "title": "Postgame Phase 6: Endgame Farming, Treasure Hunter & Superstar",
    "party": "Fang, Lightning, Hope",
    "narrative": [
      {
        "kind": "prose",
        "text": "Farm Adamantoise or Adamantortoise for Platinum Ingots and Trapezohedrons with the relevant Catalogs equipped. For lower-development teams, Vanille can use the Eidolon-Death route; for mature teams, debuff and break both legs, then build a high chain on the toppled body and finish with Fang's Highwind and Commando damage."
      },
      {
        "kind": "prose",
        "text": "Farm Sacrifices for Scarletite before relying on purchases, and farm Shaolong Gui for Dark Matter after the Circle transformation; also defeat a Long Gui on the evolved Steppe to unlock Adamant Will. Keep Connoisseur Catalog equipped for rare drops, and on PC/International versions remember that Normal Mode is mandatory for Trapezohedron and Dark Matter drops (Easy Mode sets all rare drops to 0%, even though it boosts common Platinum Ingots to ~93% with Collector Catalog). For the 3-Trapezohedron dismantle trick, transform a maxed Tier 2 weapon from a valid line (Belladonna Wand, Mistilteinn, Punisher, Shamanic Spear, or Dragoon Lance) with 1 Trapezohedron into its Tier 3 ultimate weapon (Nirvana or Kain's Lance), level that Tier 3 weapon to Lv. ★, and dismantle the maxed Tier 3 weapon for 3 Trapezohedrons (+2 net). NEVER dismantle at Tier 2—that yields 0 Trapezohedrons and destroys the weapon."
      },
      {
        "kind": "prose",
        "text": "For Treasure Hunter, obtain every one of the 221 weapon and accessory entries on the same save. Upgrade and transform carefully: an item counts once it has touched the inventory, even if later sold or dismantled. When the collection is complete, inspect repaired Bhakti in Oerba's Dilapidated Dwelling to receive the confirmation and achievement."
      },
      {
        "kind": "prose",
        "text": "Finally return through the Narthex portal and replay the final gauntlet with a fully developed party. Superstar requires 5 stars ONLY on the final battle against the final boss's true/second form (there is no overall 3-fight average); equipping Gold Watch and lower-stat Tier 1 weapons widens the Target Time window significantly."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Catalyst, Easy Mode, and 3-Trap dismantle rules",
        "body": "Treasure Hunter needs broad catalyst planning: Adamantite, Cobaltite, Dark Matter, Mnar Stone, Perovskite, Scarletite, Rhodochrosite, Trapezohedron, and Uraninite. On PC/International, stay on Normal Mode whenever farming Trapezohedrons or Dark Matter (Easy Mode zeroes all rare drops). When using the 3-Trapezohedron trick, you must upgrade to Tier 3 (Nirvana or Kain's Lance) and max it to Lv. ★ before dismantling—never dismantle at Tier 2."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Adamant Will, Bhakti, and Superstar",
        "body": "Defeat one Long Gui for Adamant Will. Treasure Hunter does not require holding all 221 pieces simultaneously, only having acquired each on one save before inspecting Bhakti. Then replay the finale for Superstar: only the final battle (Final Form 3) needs a 5-star rating—Gold Watch and lower-stat Tier 1 weapons widen Target Time."
      },
      {
        "kind": "paradigms",
        "title": "Mature Adamantoise deck",
        "note": "On Fang/Lightning/Hope, Rapid Growth (SYN/SYN/SYN) requires secondary SYN on Fang and Lightning, and Tri-Disaster (RAV/RAV/RAV) requires secondary RAV on Fang. Include a SAB paradigm so Fang can apply Imperil and Deprotect before pushing chain and Highwind.",
        "deck": [
          {
            "name": "Rapid Growth",
            "roles": [
              "SYN",
              "SYN",
              "SYN"
            ],
            "usage": "Establish Haste, Protect, Shell, Bravery, and Faith (requires secondary SYN on Fang and Lightning)."
          },
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "MED",
              "SYN"
            ],
            "usage": "Land Imperil and Deprotect on legs and the toppled body while keeping buffs and HP topped up."
          },
          {
            "name": "Tri-Disaster",
            "roles": [
              "RAV",
              "RAV",
              "RAV"
            ],
            "usage": "Stagger each leg and later push the toppled body to a high chain (requires secondary RAV on Fang)."
          },
          {
            "name": "Cerberus",
            "roles": [
              "COM",
              "COM",
              "COM"
            ],
            "usage": "Cash out a high chain on the toppled body with Highwind."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Survive Roar, Quake, or a failed one-Stagger finish."
          }
        ]
      }
    ],
    "sphereIds": [],
    "intelIds": [],
    "linkedAchievementIds": [
      "ach-treasure-hunter",
      "ach-superstar",
      "ach-adamant-will"
    ]
  }
];
