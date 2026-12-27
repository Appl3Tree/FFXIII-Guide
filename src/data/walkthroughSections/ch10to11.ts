import type { WalkthroughAreaSection } from '../../types/guide';

export const SECTIONS_CH10_TO_11: WalkthroughAreaSection[] = [
  {
    "id": "sec-ch10-01-upper-traverse-vestibular-hold",
    "chapterId": "ch-10",
    "order": 1,
    "title": "Upper Traverse & Vestibular Hold",
    "party": "Lightning initially; then freely selectable full party",
    "cutoffWarning": "Collect both Vestibular Hold spheres—Hero's Amulet on the right middle platform and 8 Bomb Shells down the left stairs—before descending into Lower Traverse.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After the opening conversation, save at the first station and run down the hall past Hope to reunite the group. At the next Save Station, rebuild the Battle Team before advancing: Lightning is still forced as leader until the first encounter, but this is your last calm menu stop before the Chapter 10 difficulty jump."
      },
      {
        "kind": "prose",
        "text": "The two Pulsework Knights at the Upper Traverse stairs are compulsory. Libra one, win the fight, and Role Development opens immediately. Continue into Vestibular Hold only after arranging a stable combat deck; return to this save point if you need to revise it."
      },
      {
        "kind": "prose",
        "text": "In Vestibular Hold, the first Knight-and-Circuitron pair teaches the priority for this zone: kill Circuitrons before they can Self-Destruct. Take the right middle platform first for the Hero's Amulet, then clear the next upper platform and descend the left stairs to three Circuitrons guarding eight Bomb Shells."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "Secondary roles are available, not urgent",
        "body": "Every character can now enter every role, but off-role routes cost substantially more CP and supply weaker abilities. Finish useful nodes in primary roles first: Fang COM, Lightning RAV/COM, Hope RAV/MED/SYN, Vanille SAB/MED, Sazh SYN, and Snow SEN."
      },
      {
        "kind": "paradigms",
        "title": "Fifth Ark exploration deck",
        "note": "Use Fang / Lightning / Hope where available; swap Hope for Vanille if you need stronger debuffs.",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Build and maintain Chain on ordinary groups."
          },
          {
            "name": "Diversity",
            "roles": [
              "COM",
              "RAV",
              "MED"
            ],
            "usage": "Keep attacking while the third member restores the party."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Use immediately if a large mob focuses the leader."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch10-01",
      "sph-ch10-02"
    ],
    "intelIds": [
      "intel-175",
      "intel-190"
    ]
  },
  {
    "id": "sec-ch10-02-lower-traverse-high-conflux",
    "chapterId": "ch-10",
    "order": 2,
    "title": "Lower Traverse & High Conflux",
    "party": "Player-selected three-person party",
    "cutoffWarning": "Collect all three Lower Traverse spheres (Saint's Amulet, 10 Medicinal Oils, Rainbow Anklet) and High Conflux's 600 Gil sphere before entering Hibernatorium.",
    "narrative": [
      {
        "kind": "prose",
        "text": "From the Lower Traverse station, clear the first Noctilucale pack, then head south/backward down the far-left rear track (3 Noctilucales + 2 Phosphoric Oozes) for the Saint's Amulet. Return to the station and take the forward-left tunnel north (the forward-right tunnel is blocked by a solid wall)."
      },
      {
        "kind": "prose",
        "text": "At the end of the forward-left tunnel, turn right and climb the blue-lit metal wreckage over into the walled-off right tunnel (10 Noctilucales) for 10 Medicinal Oils. Drop back down, take the narrow left walkway past four Phosphoric Oozes, and at the four-way intersection take the branch opposite (right of) the Save Station for the Rainbow Anklet."
      },
      {
        "kind": "prose",
        "text": "At High Conflux, ignore the long outer return routes and use the central drop ledges to descend. Kill Stikini before Skata'ne: Forbidden Dance can Daze a party member and turn a safe fight into a collapse. The 600 Gil sphere sits on the middle level after its Skata'ne/Stikini guard pack."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Make the Alchemic Ooze appear",
        "body": "Do not erase every Phosphoric Ooze at once if its Enemy Intel is incomplete. In the mixed Ooze groups, kill the Noctilucales first, leave two weakened Oozes alive, and wait for Merge. Cast Libra twice (or use a Librascope) on the resulting Alchemic Ooze if you only spawn one, then kill Oozes quickly afterward to preserve battle ratings."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Skata'ne and Stikini",
        "body": "Scan both on the first High Conflux encounter. Stikini's Daze is the urgent threat; a Rainbow Anklet is emergency insurance, but target priority is safer than relying on it."
      }
    ],
    "sphereIds": [
      "sph-ch10-03",
      "sph-ch10-04",
      "sph-ch10-05",
      "sph-ch10-06"
    ],
    "intelIds": [
      "intel-104",
      "intel-105",
      "intel-116",
      "intel-146",
      "intel-147"
    ]
  },
  {
    "id": "sec-ch10-03-hibernatorium-inner-conduit-mezzanine",
    "chapterId": "ch-10",
    "order": 3,
    "title": "Hibernatorium, Inner Conduit & Mezzanine",
    "safeTitle": "Hibernatorium, Inner Conduit & Cavalry Officer",
    "party": "Player-selected three-person party",
    "cutoffWarning": "The Mezzanine boss is a one-way story fight; save at the second Inner Conduit station, collect Ethersol, and trigger Ahriman before entering the final hallway.",
    "narrative": [
      {
        "kind": "prose",
        "text": "In Hibernatorium, allow one Berserker to cast Forge Blade once, cast Libra twice (or use a Librascope) on the newly forged Centaurion Blade—because defeating the Berserker ends the battle without killing the Blade—then focus the Berserker. In later Berserker fights, stagger and launch it quickly to interrupt Forge Blade. After both initial Berserkers fall, take the far-right Rigels sphere and activate the lift console."
      },
      {
        "kind": "prose",
        "text": "At the Inner Conduit station, jump down toward the four Imps on the entrance-right side and take the Auric Amulet behind them. Follow the main hall through the Ooze and Imp formations, bait the Greater Behemoth into turning around for a preemptive strike, and take the Alicanto branch after the second curved hall."
      },
      {
        "kind": "prose",
        "text": "Use the blue circles to climb to the 10-Noctilucale platform, then one platform higher for the Greater Behemoth and seven Gargantuan Claws. Back on the main route, clear the far-right Imp alcove for the Metal Armband. The second Save Station has an Ethersol immediately to its right."
      },
      {
        "kind": "prose",
        "text": "Beyond that Save Station lies the Mezzanine. Optimize for Defense if necessary, put HP accessories on the active party, then enter the final corridor. Victory grants a Tetradic Crown, the Moogleworks retail pass, and Stage 8 of the Crystarium."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Safest Ahriman opportunity",
        "body": "The four Imps beside the Metal Armband in Inner Conduit are the safest controlled setup for Conjure. Shift defensive, stop attacking, wait for one Imp to summon Ahriman, and cast Libra twice before finishing it. One final Imp group (with two Pulsework Knights) also appears after Cid Raines at the start of Basement Conflux."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Greater Behemoth",
        "body": "A preemptive strike is worth setting up. If it stands on two legs, its attack rate rises sharply; shift to MED support or a full defensive deck to clear Painga and survive. Do not let a battle rating matter more than preserving the leader."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Cavalry Officer battle",
        "body": "Begin in SAB/SYN/MED to Libra, establish Protect and Shell, and attempt Slow briefly. Attack with COM/RAV/RAV or COM/RAV/MED. When Metamorphose begins near 60% HP, immediately shift to SEN/MED/MED to survive Seraphic Ray. Reapply buffs and debuffs when they are stripped; do not greed for damage during the recovery."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Moogleworks unlocked",
        "body": "The boss unlocks Moogleworks. Its Whistlewind Scarf and Speed Sash are situational, while the Collector Catalog is useful much later for common drops; do not drain upgrade money merely to buy one now."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "Stage 8 spending",
        "body": "Prioritize new ATB crystals, accessory slots, and abilities in roles you actively use. Stage 8 opens enough expensive routes that keeping a CP reserve is more valuable than filling weak tertiary-role stat nodes."
      },
      {
        "kind": "paradigms",
        "title": "Mid-boss deck",
        "deck": [
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "SYN",
              "MED"
            ],
            "usage": "Open for Libra, debuffs, and defensive buffs."
          },
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Push chain only while the enemy is not pressuring the party."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Use for Seraphic Ray and any dangerous recovery window."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch10-07",
      "sph-ch10-08",
      "sph-ch10-09",
      "sph-ch10-10",
      "sph-ch10-11",
      "sph-ch10-12"
    ],
    "intelIds": [
      "intel-096",
      "intel-097",
      "intel-151",
      "intel-183",
      "intel-184",
      "intel-231"
    ],
    "checkpointIds": [
      "ch10-cp-02",
      "ch10-cp-01"
    ],
    "bossIds": [
      "boss-ch10-raines"
    ]
  },
  {
    "id": "sec-ch10-04-synthrona-conflux",
    "chapterId": "ch-10",
    "order": 4,
    "title": "The Synthrona & Conflux",
    "party": "Player-selected three-person party",
    "cutoffWarning": "Complete all Fifth Ark backtracking before entering Vaults from Substratal Conflux—the Vaults door locks behind you and leads directly into The Apse.",
    "narrative": [
      {
        "kind": "prose",
        "text": "The full six-character roster remains freely selectable until you enter The Apse. Riding the elevator down from Mezzanine triggers a three-Circuitron ambush before Central Conflux; descend Central Conflux by the marked drop ledges (its three-way enemy packs begin damaged, though all sides target you once combat starts). The Synthrona opens with four Circuitrons—remove them before Self-Destruct—followed by two Pulsework Knights and a Stikini."
      },
      {
        "kind": "prose",
        "text": "After the two octagonal rooms, enter the right-side alcove for Snow's Feymark. Descend into Basement Conflux (its opening group of Imps with two Pulsework Knights is the final Ahriman summon chance if you missed Inner Conduit), then use the left exit in Hypogeum's three-door room for three Electrodes behind a Berserker before taking the lift onward."
      },
      {
        "kind": "prose",
        "text": "Next is Transept (one Berserker and a Save Station), followed by Substratal Conflux (Skata'ne and Stikini packs plus a left side hall holding two Otherworldly Bones). Finish every Fifth Ark sphere and Intel sweep before stepping from Substratal Conflux into Vaults: the Vaults door locks permanently behind you, leaving only two Berserkers and the final Save Station before The Apse."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Conflux ambushes",
        "body": "The enemies fighting one another begin at reduced HP, so use this to your advantage. On dangerous packs, eliminate Circuitrons first, then Stikini, then the remaining large enemy; shift to COM/RAV/MED rather than trying to race an unsafe pack."
      }
    ],
    "sphereIds": [
      "sph-ch10-13",
      "sph-ch10-14",
      "sph-ch10-15"
    ],
    "intelIds": []
  },
  {
    "id": "sec-ch10-05-apse",
    "chapterId": "ch-10",
    "order": 5,
    "title": "The Apse",
    "safeTitle": "Fang's Gestalt Trial",
    "party": "Fang / Lightning / Vanille",
    "cutoffWarning": "Fifth Ark backtracking ended upon entering Vaults; opening the Apse door locks the party to Fang / Lightning / Vanille for Fang's mandatory trial.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Before entering Vaults and opening the Apse door, confirm all 15 Fifth Ark spheres are collected and equip Fang, Lightning, and Vanille for the locked trial team."
      },
      {
        "kind": "prose",
        "text": "The trial begins with Doom on Fang. Its goal is Gestalt progress, not conventional damage: defend with Fang, heal through each assault, cast Libra twice (or use a Librascope) on Bahamut since it awards zero kill Libra points, and make brief chain-building shifts only when everyone is healthy."
      },
      {
        "kind": "prose",
        "text": "After victory, follow the illuminated blue walkway all the way down rather than searching for a side route. Its terminal cutscene closes Chapter 10 and unlocks Instrument of Hope at the start of Chapter 11."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Fang's Gestalt Trial",
        "body": "Open in SEN/MED/MED and repeatedly use Mediguard or Steelguard through swipe, swipe, Whirlwind, then the heavy finisher. Briefly move to COM/RAV/RAV or COM/RAV/MED after a full heal to add chain. Return to the defensive deck before the next sequence and press Gestalt as soon as the gauge fills."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Instrument of Hope",
        "body": "The blue walkway's ending closes Chapter 10 and automatically grants Instrument of Hope upon starting Chapter 11."
      }
    ],
    "sphereIds": [],
    "intelIds": [
      "intel-238"
    ],
    "checkpointIds": [
      "ch10-cp-03"
    ],
    "bossIds": [
      "boss-ch10-bahamut"
    ],
    "linkedAchievementIds": [
      "ach-instrument-of-hope"
    ]
  },
  {
    "id": "sec-ch11-01-vallis-media",
    "chapterId": "ch-11",
    "order": 1,
    "title": "Vallis Media: Base Camp & Fingers of Stone",
    "party": "Full party; temporarily replace Hope until the story reunites him",
    "cutoffWarning": "Before leaving for the Steppe, defeat the Dire Flan and take Fang's Partisan; return behind the waterfall later for the Rune Bracelet.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Base Camp resets the active party to Lightning / Snow / Sazh. Save behind the starting position and swap in Vanille (or your preferred magic/healing setup) while Hope is absent. Work through the early Alraune and Flan groups, using Libra on every new enemy. Dire Flan guards Fang's Partisan on the Fingers of Stone main path."
      },
      {
        "kind": "prose",
        "text": "The party reunites at the clearing, immediately beginning Hope's Gestalt Trial. Afterward, continue through the story exit to the Central Expanse, but remember that Vallis remains available through the Southern Funnelway."
      },
      {
        "kind": "prose",
        "text": "When returning for Mission 08, pass through Base Camp to Atzilut's Tears. Its completion gives a Collector Catalog. At the waterfall near the Fingers of Stone/Yaschas route, turn right and step behind the falling water for the Rune Bracelet."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Alexander trial",
        "body": "Libra immediately with the forced Hope / Lightning / Fang team. Rotate Hope through SYN and MED while Fang absorbs physical pressure; Protect is especially valuable. Shift briefly to RAV/COM/RAV or RAV/COM/SEN (never put Hope in secondary COM) after buffs and healing are settled to increase chain, then return to support before Blast Punch pressure accumulates."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "Chapter 11 spending priorities",
        "body": "With larger CP rewards now arriving, route toward ATB crystals, accessory slots, and useful abilities before ordinary stat nodes. Hope gains +1 ATB segment from Alexander's Eidolith (reaching 5 ATB segments once Hope's Stage 8 Synergist ATB node is bought), making support and chain-building decks noticeably smoother."
      }
    ],
    "sphereIds": [
      "sph-ch11-01",
      "sph-ch11-06"
    ],
    "intelIds": [
      "intel-108",
      "intel-117",
      "intel-138",
      "intel-139",
      "intel-236"
    ]
  },
  {
    "id": "sec-ch11-02-archylte-steppe",
    "chapterId": "ch-11",
    "order": 2,
    "title": "Archylte Steppe: Central Expanse, Highplain & Eastern Tors",
    "party": "Full party",
    "cutoffWarning": "Do not enter Mah'habara through the Northern Highplain until Mission 14, the Chocobo-only ledges, the Steppe's finite Elemental Charms, and the three missable Yaschas Massif optional scenes have been completed.",
    "narrative": [
      {
        "kind": "prose",
        "text": "From the Southern Funnelway, activate Mission 01 and follow its marker across Central Expanse, then immediately accept and complete Mission 02. Sweep the near field, northeast gap, and Mission 03-side area for Rod of Thorns, Lightning Charm, Wind Charm, and Zephyr Ring, then detour immediately into Section 03 (Yaschas Massif Missions 03–07 plus its three optional scenes) and Vallis Media Mission 08—otherwise Missions 09, 10, and 12 remain locked."
      },
      {
        "kind": "prose",
        "text": "After returning from Yaschas Massif and Vallis Media, take Mission 09 at the southwest stone to unlock another Waystone. Continue through Missions 10–14: Mission 12 removes the red Paling into Western Benchland, but complete Mission 13 before crossing over for Mission 14 at the Font of Namva. Mission 14 grants Gysahl Reins and makes Chocobos rideable."
      },
      {
        "kind": "prose",
        "text": "Ride a Chocobo to every previously inaccessible cliff: the Central Expanse ridge west of the lake has Scarletite, the lake island has two Mnar Stones, Northern Highplain's east cliff has a Gold Nugget, and the Eastern Tors central cliff route leads to Diabolic Tails and eventually Aggra's Trough. Search the Font of Namva for its two standard spheres and the repeatable floating sparkle."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Preserve the finite Elemental Charms",
        "body": "Collect the Lightning, Wind, Fire, Ice, Earth, and Water Charms from their fixed Steppe, Mah'habara, and Sulyya locations. They are finite accessories; do not sell them or use them as upgrade materials. The second Ice Charm is in Mah'habara and the final Water Charm is on Sulyya's raised second platform."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Chocobo treasure route",
        "body": "After Mission 14, mount any bird marked by a feather. Stop when its exclamation icon appears, let its head point toward the brown dig patch, and dig repeatedly. The 20th buried treasure is a guaranteed Ribbon. Avoid colliding with giant Oretoises: they empty all three morale feathers at once."
      },
      {
        "kind": "callout",
        "tone": "spoiler",
        "title": "Do not complete the whole Eastern Tors stone circle yet",
        "body": "Missions 56–62 are available during the later Chapter 11 window. Completing all seven converts Steppe Adamanchelids into Shaolong Guis and converts Adamantortoises plus all Steppe Adamantoises except one (on Northern Highplain) into Long Guis. Leave at least one unfinished until you are ready for that ecosystem change."
      },
      {
        "kind": "paradigms",
        "title": "Open-field deck",
        "deck": [
          {
            "name": "Decimation",
            "roles": [
              "COM",
              "RAV",
              "SYN"
            ],
            "usage": "Open ordinary fights with buffs while retaining damage."
          },
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Exploit preemptive strikes and stagger windows."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Stabilize after large Steppe packs focus the leader."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch11-02",
      "sph-ch11-03",
      "sph-ch11-04",
      "sph-ch11-05",
      "sph-ch11-19",
      "sph-ch11-20",
      "sph-ch11-21",
      "sph-ch11-22",
      "sph-ch11-23",
      "sph-ch11-24",
      "sph-ch11-25",
      "sph-ch11-26",
      "sph-ch11-27",
      "sph-ch11-28",
      "sph-ch11-29",
      "sph-ch11-30",
      "sph-ch11-31",
      "sph-ch11-32",
      "sph-ch11-33",
      "sph-ch11-34",
      "sph-ch11-35",
      "sph-ch11-36",
      "sph-ch11-37",
      "sph-ch11-38",
      "sph-ch11-39",
      "sph-ch11-40",
      "sph-ch11-89",
      "sph-ch11-90"
    ],
    "intelIds": [
      "intel-082",
      "intel-083",
      "intel-084",
      "intel-085",
      "intel-086",
      "intel-087",
      "intel-098",
      "intel-099",
      "intel-113",
      "intel-114",
      "intel-121",
      "intel-122",
      "intel-127",
      "intel-128",
      "intel-129",
      "intel-130",
      "intel-131",
      "intel-132",
      "intel-133",
      "intel-134",
      "intel-135",
      "intel-136",
      "intel-137",
      "intel-148",
      "intel-149",
      "intel-152",
      "intel-153",
      "intel-154",
      "intel-155",
      "intel-156",
      "intel-157",
      "intel-158",
      "intel-161",
      "intel-164",
      "intel-165",
      "intel-168",
      "intel-169",
      "intel-170",
      "intel-171",
      "intel-172",
      "intel-173",
      "intel-176",
      "intel-177",
      "intel-178",
      "intel-181"
    ],
    "checkpointIds": [
      "ch11-cp-02",
      "ch11-cp-03"
    ],
    "linkedMissionNumbers": [
      1,
      2,
      9,
      12,
      14,
      15,
      16,
      17,
      56,
      57,
      58,
      59,
      60,
      61,
      62
    ]
  },
  {
    "id": "sec-ch11-03-yaschas-massif",
    "chapterId": "ch-11",
    "order": 3,
    "title": "Yaschas Massif",
    "party": "Full party",
    "cutoffWarning": "Trigger the optional Tsubaddran, Paddraean, and Ascendant Scarp scenes before advancing the story into Mah'habara Subterra or past Chapter 11, which permanently cuts them off.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Enter from Vallis into Tsubaddran Highlands, save on the left, and complete Mission 03. Open the nine Diabolic Tails sphere beyond its area, then accept Mission 04 from the first Waystone; completing it activates the fast-travel network. Continue to Mission 05 and sweep the Ascendant Scarp/Tsumitran Basin branches before heading north."
      },
      {
        "kind": "prose",
        "text": "From the Ascendant Scarp split, take the left route through Deepgap and the right fork in Pass of Paddra for the Mythril Bangle. Paddraean Archaeopolis contains Mission 06 near its entrance, three treasure branches, and Mission 07 farther through the ruins. Mission 07 unlocks the R&D Depot."
      },
      {
        "kind": "prose",
        "text": "Do the optional story scenes in chronological travel order: approach the marked Tsubaddran Highlands spot for Hope and Vanille, enter Paddraean Archaeopolis for Fang and Vanille, then backtrack to the Ascendant Scarp open area for the Hope and Snow scene and its Datalog addition. Waystone travel itself does not lock them out, but advancing the story into Mah'habara Subterra or past Chapter 11 is the permanent cutoff."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "R&D Depot opens after Mission 07",
        "body": "This shop sells high-value mechanical components and catalysts. It is the signal to begin selective equipment upgrading, not an instruction to buy expensive parts blindly; use the free components and Bhakti rewards first, and invest in weapons you intend to keep."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Kelger's Cup",
        "body": "Completing Missions 01 through 05 earns the mission-chain achievement/trophy."
      }
    ],
    "sphereIds": [
      "sph-ch11-07",
      "sph-ch11-08",
      "sph-ch11-09",
      "sph-ch11-10",
      "sph-ch11-11",
      "sph-ch11-12",
      "sph-ch11-13",
      "sph-ch11-14",
      "sph-ch11-15",
      "sph-ch11-16",
      "sph-ch11-17",
      "sph-ch11-18"
    ],
    "intelIds": [
      "intel-100",
      "intel-101",
      "intel-110",
      "intel-111",
      "intel-118",
      "intel-120",
      "intel-145",
      "intel-202",
      "intel-203",
      "intel-204",
      "intel-211"
    ],
    "checkpointIds": [
      "ch11-cp-01"
    ],
    "linkedMissionNumbers": [
      3,
      4,
      5,
      6,
      7
    ]
  },
  {
    "id": "sec-ch11-04-mahhabara-subterra",
    "chapterId": "ch-11",
    "order": 4,
    "title": "Mah'habara Subterra",
    "party": "Full party; Vanille and Fang for the mandatory trial",
    "cutoffWarning": "Boarding Atomos progresses to Sulyya Springs; return later through Atomos before leaving Chapter 11 to clear the Abandoned Dig detour.",
    "narrative": [
      {
        "kind": "prose",
        "text": "In Maw of the Abyss, take the early left path only far enough to note the Juggernaut-gated Platinum Bangle; leave it for the post-Mission 29 revisit. Take Hauteclaire from the main path, then clear Earthworks' two left alcoves for Electrodes and Chobham Armors. Cryohedrons must die before their Self-Destruct."
      },
      {
        "kind": "prose",
        "text": "In Twilit Cavern, take the down-right platform for Tesla Turbines before accepting Mission 18. Cross the bridge, take two Saint's Amulets, then save at Flower-filled Fissure. The mandatory trial uses only Vanille and Fang; spend a little CP in Vanille's MED path first if it has been neglected."
      },
      {
        "kind": "prose",
        "text": "After the trial, sweep Dusktide Grotto's Ice Charm, right-side Particle Accelerator, upper Crystal Oscillators, and lower Perfect Conductors. At Deep in the Dark, board Atomos. Later, accept Mission 30 (Syphax, stone on Haerii Oldroad) BEFORE teleporting to Sulyya Springs and boarding Atomos back—Atomos drops you off already on the An Asylum from Light side, and having Mission 30 active opens the locked Abandoned Dig room (2 Particle Accelerators + 4 Perfect Conductors)."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Hecatoncheir trial",
        "body": "With the fixed Vanille / Fang slot order, Libra immediately and open in SAB/SEN (Stumbling Block) so Vanille lands debuffs while Fang guards. Shift to MED/SEN (Lifeguard) through Looming Wrath and heavy salvos, and use brief windows in SAB/COM (Divide & Conquer) and RAV/COM (Slash & Burn) or RAV/SEN (Draw & Quarter) once both characters are stable."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Optional-zone scans",
        "body": "The post-Mission 30 branches introduce or repeat Strigoi, Vetala, Yaksha, and Yakshini. Scan the first examples while the fight is controllable, then use the two Abandoned Dig rooms opened by Mission 30 for their components."
      }
    ],
    "sphereIds": [
      "sph-ch11-41",
      "sph-ch11-42",
      "sph-ch11-43",
      "sph-ch11-44",
      "sph-ch11-45",
      "sph-ch11-46",
      "sph-ch11-47",
      "sph-ch11-48",
      "sph-ch11-49",
      "sph-ch11-50",
      "sph-ch11-91",
      "sph-ch11-92",
      "sph-ch11-93",
      "sph-ch11-94",
      "sph-ch11-95",
      "sph-ch11-96",
      "sph-ch11-97",
      "sph-ch11-98"
    ],
    "intelIds": [
      "intel-140",
      "intel-141",
      "intel-142",
      "intel-143",
      "intel-179",
      "intel-180",
      "intel-191",
      "intel-193",
      "intel-197",
      "intel-207",
      "intel-213",
      "intel-237"
    ],
    "linkedMissionNumbers": [
      18,
      29,
      30,
      53
    ]
  },
  {
    "id": "sec-ch11-05-sulyya-springs",
    "chapterId": "ch-11",
    "order": 5,
    "title": "Sulyya Springs",
    "party": "Full party",
    "cutoffWarning": "Before continuing from Skyreach to Taejin's Tower, raise both lake platforms and take all lake-side spheres; returning is possible, but this is the cleanest route.",
    "narrative": [
      {
        "kind": "prose",
        "text": "At Ceiling of Sky, save and activate Mission 19 if Mission 18 is complete. Continue into Subterranean Lake, take the Strange Fluids from the first platform, defeat the five Ceratosaurs, then examine the single water pool edge on that platform to trigger Bismarck and raise both treasure platforms at once."
      },
      {
        "kind": "prose",
        "text": "Return across the new path to the entrance raised platform. Its Ceratoraptor/Orobon pack guards Uraninite and a Riptide Ring; focus the three Orobons first because their water attacks can inflict Daze and Slow. Take the nearby Enigmatic Fluids, then visit the second raised platform at the base of the island climb for Mnar Stone and Water Charm."
      },
      {
        "kind": "prose",
        "text": "Climb the right-hand islands for Aquabane Brooch, Moistened Scales, and Seapetal Scales, then finish through Ceiling of Sky for Abyssal Scales and Skyreach for the Cie'th Tear."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Lake enemy priority",
        "body": "Against three Orobons plus Ceratoraptors, remove Orobons first. Against two Orobons plus two Ceratoraptors, remove Ceratoraptors first because their rapid multi-hit attacks become the larger immediate threat. Use a defensive shift early rather than after the leader has been focused."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Finite Elemental Charm coverage",
        "body": "Sulyya's second raised platform holds a second copy of the Water Charm, completing coverage of all six finite Elemental Charm types (eight total pickups across Steppe, Mah'habara, and Sulyya). Keep every copy."
      }
    ],
    "sphereIds": [
      "sph-ch11-51",
      "sph-ch11-52",
      "sph-ch11-53",
      "sph-ch11-54",
      "sph-ch11-55",
      "sph-ch11-56",
      "sph-ch11-57",
      "sph-ch11-58",
      "sph-ch11-59",
      "sph-ch11-60",
      "sph-ch11-61"
    ],
    "intelIds": [
      "intel-092",
      "intel-093",
      "intel-163"
    ],
    "linkedMissionNumbers": [
      19
    ]
  },
  {
    "id": "sec-ch11-06-taejins-tower",
    "chapterId": "ch-11",
    "order": 6,
    "title": "Taejin's Tower: Tiers 1–7 & Apex",
    "party": "Full party",
    "cutoffWarning": "The Apex elevator to Oerba is the story exit; first collect both Apex spheres, defeat Dahaka, activate the Apex Menhirrim to visit Seventh Tier (Collector Catalog + all-floor Menhirrim), and optionally accept Mission 27 on Apex and ride the central elevator nonstop straight down to Ground Tier for Mithridates.",
    "narrative": [
      {
        "kind": "prose",
        "text": "At Palisades, accept Mission 20 (it has no prerequisites and is always active), take the 20 Sinister Fangs behind its mark, and enter Ground Tier. Sweep Ground Tier clockwise and across from the elevator for 4,721 Gil, Sparkbane Brooch, and Chipped Fangs. Ride the marked lift to Second Tier."
      },
      {
        "kind": "prose",
        "text": "The Menhirrim progression is mandatory: accept and complete Missions 21, 22, and 23 on Second Tier, speak to the Third Tier statue to rearrange the structure, then use the central elevator sequence through Fourth, Fifth, and Sixth Tiers. Take the off-route spheres before each lift: Spark Plugs, Simurgh, Metal Armbands, Glass Orbs, Ancient Bones, Gale Ring, and Rainbow Anklets."
      },
      {
        "kind": "prose",
        "text": "Complete Mission 24 on Fifth Tier, then on Sixth Tier loot the pre-M25 room (Unsetting Sun and 4 Tears of Woe) on the way down to Vetala for Mission 25. Next, trigger the blocked Fifth Tier balcony Dahaka scene, climb back through Vetala's room to Sixth Tier for Penanggalan (Mission 26), and return to the Fifth Tier balcony statue to unlock the central lift and reach the post-M26 Sixth Tier room (8 Tears of Remorse and Clay Ring). At Apex, collect both Apex spheres and save before defeating Dahaka; afterward activate the Apex Menhirrim to visit Seventh Tier (Collector Catalog and all-floor Menhirrim), and optionally accept Mission 27 on Apex and ride the central elevator nonstop straight down to Ground Tier for Mithridates."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Tower Menhirrim mission rules",
        "body": "Missions 21–26 are progression locks, not optional hunts. For Gelatitan (M21), exploit its Fire, Ice, and Wind magic weaknesses; for Ambling Bellows (M22), kill its two Cryptos escorts first; for Vetala (M25), expect two staggers because Inertial Barrier returns; for Penanggalan (M26), eliminate its Chonchon escorts first."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Apex guardian",
        "body": "Open in SAB/SYN/MED to Libra and establish debuffs and buffs. Remove Imperil with Esuna, recast after Diluvial Plague, and shift to COM/RAV/RAV only during stable windows. The boss stops attacking while staggered; plan for more than one stagger and use SEN/MED/MED to survive heavy magic."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "After the Apex",
        "body": "The victory gives a large CP payout, but Stage 9 is close. Spend enough to strengthen active primary and secondary roles, then avoid draining CP into roles you will not field before the Chapter 11 finale."
      },
      {
        "kind": "paradigms",
        "title": "Tower boss deck",
        "deck": [
          {
            "name": "Evened Odds",
            "roles": [
              "SAB",
              "SYN",
              "MED"
            ],
            "usage": "Open and rebuild debuffs, buffs, and HP."
          },
          {
            "name": "Decimation",
            "roles": [
              "COM",
              "RAV",
              "SYN"
            ],
            "usage": "Maintain offense while restoring buffs."
          },
          {
            "name": "Combat Clinic",
            "roles": [
              "SEN",
              "MED",
              "MED"
            ],
            "usage": "Recover from elemental barrages and status-heavy turns."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch11-62",
      "sph-ch11-63",
      "sph-ch11-64",
      "sph-ch11-65",
      "sph-ch11-66",
      "sph-ch11-67",
      "sph-ch11-68",
      "sph-ch11-69",
      "sph-ch11-70",
      "sph-ch11-71",
      "sph-ch11-72",
      "sph-ch11-73",
      "sph-ch11-74",
      "sph-ch11-75",
      "sph-ch11-76",
      "sph-ch11-77",
      "sph-ch11-78",
      "sph-ch11-79",
      "sph-ch11-80"
    ],
    "intelIds": [
      "intel-104",
      "intel-106",
      "intel-107",
      "intel-182",
      "intel-185",
      "intel-186",
      "intel-196",
      "intel-198",
      "intel-205",
      "intel-206",
      "intel-221"
    ],
    "checkpointIds": [
      "ch11-cp-04"
    ],
    "bossIds": [
      "boss-ch11-dahaka"
    ],
    "linkedMissionNumbers": [
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27
    ]
  },
  {
    "id": "sec-ch11-07-oerba",
    "chapterId": "ch-11",
    "order": 7,
    "title": "Oerba",
    "safeTitle": "Ch. 11 Terminus Village — Robot Repair & Bridge Finale",
    "party": "Full party",
    "cutoffWarning": "The airship after the bridge boss advances to Chapter 12 and temporarily locks this chapter's free exploration; turn around to finish Chapter 11 side-regions first if desired.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Save in Village Proper, take the left side road for Perovskite, activate Mission 28's stone, then proceed through the village. The central Seeker/Chonchon pack is a good place to use wide Commando attacks. Open Heavenly Axis after the Seeker/Vampire group, take the nearby Librascope, and clear Mission 28's 10 Ceratosaurs (1 + 9) with Blitz and Ruinga to activate the Oerba Waystone."
      },
      {
        "kind": "prose",
        "text": "Inspect Bhakti in the Dilapidated Dwelling before collecting parts. Take the Power Cable from the central village rubble, Battery Pack downstairs in the Dilapidated Dwelling workshop, Trochoid Gear from the root-room Vampire, and Aspheric Lens from the Deserted Schoolhouse back wall. On the schoolhouse upper floor, take the Moogle Puppet and Pleiades Hi-Powers."
      },
      {
        "kind": "prose",
        "text": "At Derelict Depot, cross the opening metal sheets onto Rust-eaten Bridge, grab the Flamebane Brooch immediately to the left of the bridge entrance, then walk down to inspect the red-marked rubble beside the old sign for the Metal Plate. Continue through the wrecked train cars for the Taming Pole, return to Bhakti for the repair rewards, then retrace the bridge to the final Save Station and Ethersol. After defeating Barthandelus, examine the Cie'th Stone that appears to spawn the airship to Chapter 12."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Bhakti repair rewards",
        "body": "After all five parts, speak to Bhakti again for Deceptisols, Ultracompact Reactors, a Gold Nugget, Perfumes, and three Platinum Ingots. Sell the high-value components only if needed for a focused upgrade plan; the cash is intended to fund weapons before Chapter 12."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Bridge boss",
        "body": "Start SAB/SYN/MED or COM/RAV/SYN to Libra, establish buffs and debuffs, then attack. Shift to defensive healing when Thanatosian Laughter begins; its multi-hit line can catch the whole party. Keep a Medic available for Curse, Daze, Poison, Fog, and Pain."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "Stage 9 unlocked",
        "body": "The finale expands the Crystarium and grants 100,000 CP. Prioritize distinctive new active abilities and role utility rather than automatically filling every stat node. Stage 9 is also the prerequisite progression state for the later Growth Egg route through Mission 55."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Instrument of Faith",
        "body": "The Chapter 11 finale grants Goddess's Favor, Analect XII, and Stage 9 access; boarding the airship to Chapter 12 unlocks Instrument of Faith."
      }
    ],
    "sphereIds": [
      "sph-ch11-81",
      "sph-ch11-82",
      "sph-ch11-83",
      "sph-ch11-84",
      "sph-ch11-85",
      "sph-ch11-86",
      "sph-ch11-87",
      "sph-ch11-88"
    ],
    "intelIds": [
      "intel-209",
      "intel-227"
    ],
    "checkpointIds": [
      "ch11-cp-05"
    ],
    "bossIds": [
      "boss-ch11-barthandelus2"
    ],
    "linkedMissionNumbers": [
      28,
      55
    ],
    "linkedAchievementIds": [
      "ach-instrument-of-faith"
    ]
  },
  {
    "id": "sec-ch11-08-optional-endgame-side-regions",
    "chapterId": "ch-11",
    "order": 8,
    "title": "Optional Endgame Side-Regions: Haerii Archaeopolis & The Faultwarrens",
    "party": "Full party",
    "cutoffWarning": "Mission 34 opens the Faultwarrens; its later Titan's Trials are deliberately tuned above the Chapter 11 story route, so do not force the entire chain before Chapter 12–13 unless seeking the challenge.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After the Oerba finale, use its Waystone to return to the Steppe, then ride a Chocobo through Eastern Tors, Aggra's Trough, and Aggra's Pasture (you can ride past the Ochu). Speak to the large sheep for Fluffy Wool and revisit adult sheep under different weather for other wool types, then accept Mission 30 at its stone on Haerii Oldroad FIRST before teleporting."
      },
      {
        "kind": "prose",
        "text": "With Mission 30 active, teleport to Sulyya Springs—Ceiling of Sky and board Atomos back to Mah'habara: Atomos drops you off already on the An Asylum from Light side, and Mission 30 opens the locked Abandoned Dig room (2 Particle Accelerators + 4 Perfect Conductors). Clear Mission 30, then enter Haerii Archaeopolis for Missions 31 and 33, warp to Vallis Media — Earthen Bosom for Mission 32, and accept Mission 34 on Archylte Steppe — Way of the Ancients to open the Faultwarrens."
      },
      {
        "kind": "prose",
        "text": "Haerii's upper ruins hold a Collector Catalog, while its outer corners and shadowed ruins contain the remaining local spheres. After Mission 34, climb by the Haerii Waystone to Faultwarrens. Its seven physical spheres are on A Dance of Shadow, Via Lunae, Via Solis, The Gaian Path, The Sylphid Path, and The Nereid Path; route selections determine which Titan's Trial mark appears at each final throne."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Titan's Trials overview",
        "body": "Missions 35–51 are a branching sequence: repeat early trial paths to reach all six final throne targets, then unlock Mission 51 after the others. Missions 45 and 46 are especially severe. Completing Mission 34 is enough to open the region; saving the full trial set until after Chapters 12 and 13 is the balanced 100% route."
      },
      {
        "kind": "callout",
        "tone": "spoiler",
        "title": "Steppe ecosystem warning",
        "body": "The Eastern Tors stone-circle Missions 56–62 alter the Steppe's largest roaming Oretoises after all seven are cleared. Complete them only when ready to replace many ordinary large targets with much more dangerous variants."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Natural Selector",
        "body": "The Faultwarrens achievement/trophy is awarded only after all Titan's Trials through Mission 51. It is endgame content, not a Chapter 11 power check."
      }
    ],
    "sphereIds": [
      "sph-ch11-99",
      "sph-ch11-100",
      "sph-ch11-101",
      "sph-ch11-102",
      "sph-ch11-103",
      "sph-ch11-104",
      "sph-ch11-105",
      "sph-ch11-106",
      "sph-ch11-107",
      "sph-ch11-108"
    ],
    "intelIds": [
      "intel-159",
      "intel-160",
      "intel-166",
      "intel-167",
      "intel-201",
      "intel-208",
      "intel-210",
      "intel-212",
      "intel-214",
      "intel-215",
      "intel-217"
    ],
    "linkedMissionNumbers": [
      30,
      31,
      32,
      33,
      34,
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
      51,
      56,
      57,
      58,
      59,
      60,
      61,
      62
    ]
  }
];
