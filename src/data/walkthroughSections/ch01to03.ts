import type { WalkthroughAreaSection } from '../../types/guide';

export const SECTIONS_CH01_TO_03: WalkthroughAreaSection[] = [
  {
    "id": "sec-ch01-01-viaduct-13e-11e",
    "chapterId": "ch-01",
    "order": 1,
    "title": "Aerorail Trussway 13-E → 11-E",
    "party": "Lightning / Sazh",
    "cutoffWarning": "Before the story switches away from Lightning and Sazh on 11-E, this entire viaduct route seals permanently. Finish all four spheres and defeat the PSICOM Aerial Recon on 12-E before riding the lift.",
    "narrative": [
      {
        "kind": "prose",
        "text": "The opening battle on 13-E is a two-part tutorial against Manasvin Warmech separated by a mid-fight cutscene: a 360-HP opening round followed immediately by a 990-HP round that adds Wave Cannon (both rounds share one Enemy Intel row that completes on victory). Queue two Attacks per full bar against the lone mech, continue attacking after the mid-fight scene, and use a party-wide Potion if Wave Cannon leaves HP low."
      },
      {
        "kind": "prose",
        "text": "When control returns, check your starting inventory, read the Datalog if desired, and save at the station ahead. Defeat the two PSICOM Wardens, use the glowing blue circle to vault the debris, and stay on the main route through the next Warden and Enforcer groups. Open the plainly visible Potion sphere before the conversation triggers."
      },
      {
        "kind": "prose",
        "text": "In 12-E, clear the Warden with two Pantherons, then climb the right-hand stairs for 2 Potions. Return to the rail, save before the stacked crates, and defeat the PSICOM Enforcer with the flying Aerial Recon. Immediately climb the opposite, left-side stairs for the Iron Bangle; equip it on Lightning, whose KO ends the battle."
      },
      {
        "kind": "prose",
        "text": "Continue through the crates, watch the scene below, and descend to the lower route. Before advancing, turn into the niche behind the beginning of 11-E for 50 Gil. After the item tutorial and the forced backtrack, beat the Warden plus Pantherons, save on the raised platform, then activate its control panel to ride the 11-E lift to Skybridge No. 369 and stagger the PSICOM Marauder before cleaning up its two Enforcers."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "One-way viaduct sweep",
        "body": "Every sphere in this segment becomes unavailable at the party switch. Keep a recovery save on the viaduct if needed.",
        "bullets": [
          "13-E main path: Potion.",
          "12-E right platform: 2 Potions; left platform: Iron Bangle.",
          "11-E lower-route niche: 50 Gil.",
          "Defeat the PSICOM Aerial Recon on 12-E (and all Recons in Snow's 3-N fight later) so its white Intel tick completes before Chapter 1 ends."
        ]
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Pre-Libra Intel",
        "body": "Without Libra, Enemy Intel fills from defeating required counts — stalling for enemy turns does not build Intel. Opening Manasvin Warmech and PSICOM Marauder both complete automatically on victory.",
        "bullets": [
          "Defeat the PSICOM Aerial Recon on 12-E now, then defeat all Recons in Snow's 3-N battle later to finish its Chapter 1-only entry.",
          "PSICOM Marauder appears on Skybridge No. 369 after the 11-E lift with two Enforcers; stagger the Marauder first, then clean up the Enforcers."
        ]
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Marauder and Warmech",
        "body": "Against the opening Warmech, queue two Attacks per full bar, keep attacking after the mid-fight cutscene, and use a party-wide Potion if Wave Cannon leaves HP low. On Skybridge No. 369, stagger the PSICOM Marauder first before cleaning up its two Enforcers."
      }
    ],
    "sphereIds": [
      "sph-ch01-01",
      "sph-ch01-02",
      "sph-ch01-03",
      "sph-ch01-04"
    ],
    "intelIds": [
      "intel-001",
      "intel-008",
      "intel-016",
      "intel-021",
      "intel-053",
      "intel-069"
    ],
    "checkpointIds": [
      "ch01-cp-01",
      "ch01-cp-02"
    ],
    "bossIds": [
      "boss-ch01-manasvin"
    ],
    "linkedAchievementIds": [
      "ach-instrument-of-fate"
    ]
  },
  {
    "id": "sec-ch01-02-trussway-5w-6w",
    "chapterId": "ch-01",
    "order": 2,
    "title": "Aerorail Trussway 5-W → 6-W",
    "party": "Snow with temporary allies",
    "cutoffWarning": "The 5-W and 6-W route cannot be revisited after the next party change. Collect the 50 Gil and Iron Bangle before moving the story on.",
    "narrative": [
      {
        "kind": "prose",
        "text": "As Snow, turn completely around before taking a step: the sphere behind the starting point contains 50 Gil. Save at the station ahead, then enter 6-W for the scene. Snow’s two temporary companions act on their own and may use items, so concentrate on keeping enemy groups under pressure."
      },
      {
        "kind": "prose",
        "text": "Push forward through the Warden and Pantheron formation, then the Enforcer-led group, then the final Enforcer/Warden pack. After the civilian scene, control returns on the same map. Turn left immediately to collect the Iron Bangle, then equip it on Snow or save it for Hope (Gadot and Lebreau cannot equip accessories)."
      },
      {
        "kind": "prose",
        "text": "Save on the right side of the trussway. Continue through the next Enforcer/Warden group and the narrow passage containing Pantherons and Wardens; the larger foe beyond is Beta Behemoth, whose Intel completes on victory. Its swings are slow, and the temporary allies are generous with Potions, so attack steadily rather than trying to conserve resources."
      },
      {
        "kind": "prose",
        "text": "After Beta Behemoth, control briefly returns to Lightning and Sazh for a mandatory Myrmidon battle before shifting back to Snow on 3-N. Chain the Myrmidon to stagger, use a Potion manually if necessary, and defeat it — defeating this Chapter 1 unit plus both Chapter 2 Ambulatory units completes Myrmidon's Intel."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Snow route pickups",
        "body": "Both spheres are physical one-time treasures.",
        "bullets": [
          "Turn around at 5-W start for 50 Gil.",
          "After the 6-W civilian scene, take the sphere on the left for an Iron Bangle.",
          "Keep the Iron Bangle; early accessories contribute to the eventual Treasure Hunter collection."
        ]
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Final early Behemoth and Myrmidon checks",
        "body": "Beta Behemoth is Chapter 1-only, while Myrmidon’s final availability is Chapter 2. Make sure both entries have appeared in the Datalog before later story transitions."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Beta Behemoth",
        "body": "Use Snow's normal attacks or Auto-battle. Do not panic if its claw attacks hurt: its recovery is slow, and the supporting allies automatically cover yellow HP with Potions."
      }
    ],
    "sphereIds": [
      "sph-ch01-05",
      "sph-ch01-06"
    ],
    "intelIds": [
      "intel-036",
      "intel-065"
    ],
    "checkpointIds": [
      "ch01-cp-03"
    ]
  },
  {
    "id": "sec-ch01-03-trussway-3n",
    "chapterId": "ch-01",
    "order": 3,
    "title": "Aerorail Trussway 3-N",
    "party": "Snow with temporary ally",
    "cutoffWarning": "Snow's departure from 3-N permanently locks this route. Take both spheres before following the final vehicles.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After the scene, walk straight ahead on the main path and open the Power Circle sphere. Equip it on Snow immediately: the physical Strength increase matters more than the accompanying Magic reduction at this point."
      },
      {
        "kind": "prose",
        "text": "Save at the nearby station, then continue into the Pantheron and PSICOM Aerial Recon formation. The ally support is thinner here, so use a Potion if Snow or the companion is being focused. Defeat every Aerial Recon in this battle and verify its white Intel tick in the Datalog before Snow leaves 3-N."
      },
      {
        "kind": "prose",
        "text": "Follow the S-shaped sequence of elevated platforms. Take the left stairs/catwalk as the route bends, then look into the right-hand nook after descending on the far side for 100 Gil. Return to the main path, clear the final soldiers, and approach the vehicles only after the nook is empty."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Two-sphere final sweep",
        "body": "The Power Circle is in plain sight, but the 100 Gil is easy to walk past.",
        "bullets": [
          "Power Circle: straight ahead as Snow gains control.",
          "100 Gil: right-hand niche midway through the S-shaped platforms, after the left stairs/catwalk.",
          "Do not sell the Power Circle; it is a unique early weapon."
        ]
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Snow's last push",
        "body": "Use Hand Grenade only when enemies cluster; otherwise normal attacks are more reliable. Potions affect the group and cost no ATB time, so use one promptly when the leader is threatened."
      }
    ],
    "sphereIds": [
      "sph-ch01-07",
      "sph-ch01-08"
    ],
    "intelIds": [
      "intel-016"
    ]
  },
  {
    "id": "sec-ch01-04-skybridge-103",
    "chapterId": "ch-01",
    "order": 4,
    "title": "Skybridge No. 103",
    "party": "Hope / Vanille",
    "cutoffWarning": "Examining the hover vehicle ends Chapter 1 and permanently closes every Hanging Edge route.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Control shifts to Hope and Vanille near the final hover vehicles. There are no remaining field spheres behind this starting point, so listen to the optional dialogue if wanted, then save before committing."
      },
      {
        "kind": "prose",
        "text": "Walk to the end of the path and examine the hover vehicle. This is the final irreversible interaction of the chapter; use it only after confirming the 13-E through 11-E, 5-W through 6-W, and 3-N treasure sweeps are complete."
      },
      {
        "kind": "prose",
        "text": "The vehicle sequence joins the routes and ends the chapter. The next area opens a new shop network after its first battle, but it does not restore access to anything left behind here."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Chapter transition",
        "body": "Completing the hover-vehicle finale unlocks Instrument of Dissent. Note that this scene is already past every Hanging Edge battle and sphere — recovery saves must be kept in the earlier viaduct and Snow segments."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Segment wrap-up",
        "body": "Before committing, verify you kept earlier saves if anything was missed: all eight Hanging Edge spheres and Chapter 1-only PSICOM Aerial Recon, Beta Behemoth, and Manasvin Warmech Intel are already sealed once Hope and Vanille reach the hover vehicle."
      }
    ],
    "sphereIds": [],
    "intelIds": [],
    "checkpointIds": [
      "ch01-cp-04"
    ],
    "linkedAchievementIds": [
      "ach-instrument-of-dissent"
    ]
  },
  {
    "id": "sec-ch02-01-sacrarium-first-pass",
    "chapterId": "ch-02",
    "order": 1,
    "title": "Sacrarium — First Pass",
    "party": "Vanille / Hope",
    "cutoffWarning": "Collect the 30 Gil, 4 Potions, and Iron Bangle now; if anything is missed, your only remaining chance to backtrack is during Vanille and Hope's return pass before the Oblatorium event.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After the opening scene, defeat the lone Pantheron to receive B&W Outfitters. Turn back toward the crashed hovercraft and take the 30 Gil sphere behind the starting area, then return uphill to the Save Station. B&W Outfitters now appears at Save Stations, but do not spend Gil on Iron Bangles: the route supplies enough."
      },
      {
        "kind": "prose",
        "text": "At the raised level, take the left branch rather than the marker route. Sneak up behind the three Zwerg Scandroids for a preemptive strike, then open their sphere for 4 Potions. Descend toward the marker stairs, defeat the second Scandroid group by the crashed vehicle, and take the Iron Bangle on the opposite side from the original start."
      },
      {
        "kind": "prose",
        "text": "Use the blue circle to cross the rubble and clear the final Pantherons before the story switches to Snow in House of Stairs."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "B&W Outfitters unlock",
        "body": "The first Pantheron battle awards the retail-network pass. It currently offers Iron Bangles, while Unicorn Mart offers Potions and Phoenix Downs. Preserve Gil and use the free Bangles instead."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Sacrarium pass-1 spheres",
        "body": "Grab all three spheres on the way through.",
        "bullets": [
          "Behind the crash: 30 Gil.",
          "Left raised platform behind three Zwerg Scandroids: 4 Potions.",
          "Lower area opposite the start: Iron Bangle."
        ]
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Zwerg Scandroid kill count",
        "body": "Zwerg Scandroid is permanently unavailable after Chapter 2. Defeat at least 7 Zwerg Scandroids across your Chapter 2 packs (approaching from behind gives reliable preemptive strikes) to complete its Intel row."
      }
    ],
    "sphereIds": [
      "sph-ch02-01",
      "sph-ch02-02",
      "sph-ch02-03"
    ],
    "intelIds": [
      "intel-053",
      "intel-056"
    ]
  },
  {
    "id": "sec-ch02-02-house-of-stairs-first-pass",
    "chapterId": "ch-02",
    "order": 2,
    "title": "House of Stairs — First Pass",
    "party": "Snow",
    "cutoffWarning": "Operating the first mechanism shifts the layout and switches to Lightning and Sazh; grab the 2 Potions behind Snow before activating it.",
    "narrative": [
      {
        "kind": "prose",
        "text": "On Snow's first visit, save, turn around, and climb back up the stairs behind the starting point for 2 Potions. Return to the main route, defeat the Pantheron pair, and activate the green-lit mechanism at the map marker to rearrange the structure."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "First House of Stairs treasure",
        "body": "Take the 2-Potion sphere behind Snow's starting position before operating the mechanism; the rearranged second pass has its own separate sphere and does not restore this one."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Solo Snow",
        "body": "Snow has no healer here. Use Potions early rather than waiting for critical HP, and favor straightforward attacks against the Pantherons."
      }
    ],
    "sphereIds": [
      "sph-ch02-04"
    ],
    "intelIds": []
  },
  {
    "id": "sec-ch02-03-ambulatory-first-pass",
    "chapterId": "ch-02",
    "order": 3,
    "title": "Ambulatory — First Pass",
    "party": "Lightning / Sazh",
    "cutoffWarning": "Collect Phoenix Down and Gladius now; if missed, you can still backtrack for them during Ambulatory II before riding the Nave lift.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Ignore the prompt to consume a Deceptisol; this route does not justify spending a scarce shroud. Save, defeat the Pantherons charging down the first stairs, and avoid overusing Blitz against mobile targets unless they have gathered together."
      },
      {
        "kind": "prose",
        "text": "At the first open area, take the left side. Defeat the Zwerg Scandroids and claim the Phoenix Down; also clear the opposite Scandroid group for spoils and to keep building toward the 7-kill Zwerg Scandroid Intel requirement. The Myrmidon blocking the next stairs is tougher, so chain it and use a Potion if Lightning is pressured."
      },
      {
        "kind": "prose",
        "text": "In the second open area, clear the Pantheron with two Zwerg Scandroids and take the Gladius from the corner. Equip it to Lightning at once for the Strength increase. Continue to the Myrmidon/Pantheron pair, remove the Pantheron first, then defeat the second Myrmidon before the scene switches back to Snow."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Phoenix Down and Gladius",
        "body": "The Phoenix Down is on the first open area's left side. Gladius is in the second open area after the Pantheron plus two Zwerg Scandroids; keep Gladius for Treasure Hunter."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Last chapter for Myrmidon and Zwerg Scandroid",
        "body": "Defeating the Chapter 1 Myrmidon plus both Ambulatory Myrmidons completes Myrmidon's Intel row. Defeating at least 7 Zwerg Scandroids across Chapter 2 packs completes Zwerg Scandroid."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Use early command execution",
        "body": "When only one more hit is needed for a kill or stagger, execute the filled portion of the ATB gauge early rather than waiting for every segment."
      }
    ],
    "sphereIds": [
      "sph-ch02-05",
      "sph-ch02-06"
    ],
    "intelIds": [
      "intel-036",
      "intel-056"
    ]
  },
  {
    "id": "sec-ch02-04-house-of-stairs-second-pass",
    "chapterId": "ch-02",
    "order": 4,
    "title": "House of Stairs — Second Pass",
    "party": "Snow",
    "cutoffWarning": "Jumping onto the lowered lift ends Snow's House of Stairs segment permanently. Take the second 2-Potion sphere before operating the mechanism.",
    "narrative": [
      {
        "kind": "prose",
        "text": "When control returns to Snow, the layout has shifted. The fork directly behind him holds a second 2-Potion sphere on the central route; take it before heading toward the marker. Defeat the Pantheron with two Zwerg Scandroids in the middle (approaching from behind for a preemptive strike) and activate the second mechanism."
      },
      {
        "kind": "prose",
        "text": "The device lowers the elevator. Walk to the end of the newly opened route and use the blue-circle jump onto the lift to transition back to Vanille and Hope in Sacrarium."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Second House of Stairs sphere",
        "body": "Grab the 2-Potion sphere behind Snow before riding the lift; this branch cannot be revisited once Snow jumps aboard."
      }
    ],
    "sphereIds": [
      "sph-ch02-07"
    ],
    "intelIds": []
  },
  {
    "id": "sec-ch02-05-sacrarium-oblatorium",
    "chapterId": "ch-02",
    "order": 5,
    "title": "Sacrarium Return & Oblatorium",
    "party": "Vanille / Hope, then Snow / Vanille / Hope",
    "cutoffWarning": "Triggering the central-platform Oblatorium event permanently seals Sacrarium and Oblatorium. Backtrack for any missed pass-1 spheres and open both Fortisol and 100 Gil first.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Back with Vanille and Hope in Sacrarium, backtrack first if you missed any pass-1 sphere (30 Gil, 4 Potions, or Iron Bangle). Defeat the two Zwerg Scandroids ahead, climb the stairs, and turn away from the marker onto the central platform. Clear the four Scandroids protecting the Fortisol; leave that shroud unused for now."
      },
      {
        "kind": "prose",
        "text": "Follow the marker into Oblatorium. Save on the right, defeat the Pantherons beside the route, and take the 100 Gil sphere before triggering the central-platform event. In the ensuing Ghoul battle, Snow takes the lead; defeat the Ghouls to record their first appearance (Ghoul remains available through Chapter 3)."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Last chance for Sacrarium & Oblatorium",
        "body": "Confirm all five Sacrarium/Oblatorium spheres (30 Gil, 4 Potions, Iron Bangle, Fortisol, and 100 Gil) and the 7-kill Zwerg Scandroid Intel tick before starting the Oblatorium event."
      }
    ],
    "sphereIds": [
      "sph-ch02-08",
      "sph-ch02-09"
    ],
    "intelIds": [
      "intel-194"
    ]
  },
  {
    "id": "sec-ch02-06-ambulatory-second-pass",
    "chapterId": "ch-02",
    "order": 6,
    "title": "Ambulatory — Second Pass and Nave",
    "party": "Lightning / Sazh",
    "cutoffWarning": "Riding the moving platform out of the Nave seals Ambulatory and the Nave permanently. Collect the Power Wristband (and backtrack for any missed pass-1 Phoenix Down or Gladius) before stepping onto the lift.",
    "narrative": [
      {
        "kind": "prose",
        "text": "Back with Lightning and Sazh, turn into the dead-end branch immediately to the left. Ambush the two Ghouls if their movement permits, defeat them, and open the Power Wristband sphere. Equip it on either physical attacker (Lightning is the usual choice). If you missed Phoenix Down or Gladius during Ambulatory I, backtrack now before advancing."
      },
      {
        "kind": "prose",
        "text": "Return to the rising main path and clear each Ghoul formation. The larger Ghast near the upper level is more durable but needs no special answer beyond keeping pressure on it. Save at the station before entering the Nave."
      },
      {
        "kind": "prose",
        "text": "The Nave is a narrow Cie'th gauntlet. Hug the side of the corridor, wait until a Ghoul looks away, and rush in for preemptive strikes where possible. Use a Potion during the final pair of Ghasts if HP drops low (HP restores automatically after battle), then ride the moving platform forward to Anima's Throne — Wights first appear after this lift, not before."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Power Wristband branch",
        "body": "The branch is at the very start of the second Ambulatory visit on the left. It ends at two Ghouls and the Power Wristband sphere; it is not on the main story line."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Cie'th roster",
        "body": "Ghoul, Ghast, and Wight all disappear after Chapter 3. This pass introduces Ghast alongside Ghoul; Wights do not appear until after the Nave lift on Anima's Throne."
      }
    ],
    "sphereIds": [
      "sph-ch02-10"
    ],
    "intelIds": [
      "intel-195"
    ]
  },
  {
    "id": "sec-ch02-07-animas-throne",
    "chapterId": "ch-02",
    "order": 7,
    "title": "Anima's Throne",
    "safeTitle": "Inner Sanctum",
    "party": "Lightning / Snow / Sazh",
    "partyReal": "Lightning / Snow / Sazh",
    "cutoffWarning": "Walking beyond the top Save Station into the boss encounter ends all Chapter 2 exploration. Take the 5 Potions and ensure every Chapter 2 Intel entry is recorded first.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After the elevator scenes, the fixed battle HUD order is Lightning / Snow / Sazh. Review accessories before moving on: distribute Iron Bangles and the Power Wristband. Fight the Ghouls and newly encountered flying Wights on the ascent rather than skipping them, then reach the top platform."
      },
      {
        "kind": "prose",
        "text": "The Save Station is on one side of the upper platform; cross directly to the opposite side for the sphere containing 5 Potions. Save after opening it. This is the final opportunity to prepare, because the next hallway begins the chapter boss sequence."
      },
      {
        "kind": "prose",
        "text": "In the boss battle, kill both 300-HP Manipulators (Right Manipulator and Left Manipulator) before attacking the core — each kill completes its own Intel row. While both arms are down, the core enters Initiating Regeneration, opening a safe damage window (not a stagger window). Switch back to the arms whenever they regenerate, especially after the core drops below half HP."
      },
      {
        "kind": "prose",
        "text": "Use Potions during the fight whenever party HP drops low, then finish the exposed core (Anima's own Intel row completes on victory). The guaranteed reward is Doctor's Code. Keep it permanently: on the party leader it improves restorative-item healing and it is a finite accessory required for a complete equipment collection."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Three separate boss rows",
        "body": "The core, Right Manipulator, and Left Manipulator are three different Enemy Intel entries. Kill each 300-HP arm at least once before ending the encounter (Anima's own row completes on victory)."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Doctor's Code",
        "body": "Doctor's Code is awarded by the battle. Never sell or dismantle it. Keep it equipped on the leader during the early chapters if frequent Potion use is needed."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Chapter completion",
        "body": "The scenes after the sanctum encounter conclude Chapter 2 and unlock Instrument of Tragedy at the Chapter 3 transition."
      }
    ],
    "sphereIds": [
      "sph-ch02-11"
    ],
    "intelIds": [
      "intel-200",
      "intel-218",
      "intel-219",
      "intel-220"
    ],
    "checkpointIds": [
      "ch02-cp-01",
      "ch02-cp-02",
      "ch02-cp-03"
    ],
    "bossIds": [
      "boss-ch02-anima"
    ],
    "linkedAchievementIds": [
      "ach-instrument-of-tragedy"
    ]
  },
  {
    "id": "sec-ch03-01-waters-stilled",
    "chapterId": "ch-03",
    "order": 1,
    "title": "The Waters Stilled",
    "party": "Lightning / Snow / Vanille",
    "cutoffWarning": "The route remains linear and becomes unavailable after the chapter. Clear both opening forks before progressing beyond the PSICOM Warden tutorial.",
    "narrative": [
      {
        "kind": "prose",
        "text": "The opening Ghast battle introduces Paradigms. Leave Relentless Assault active to finish it, then accept the Crystarium tutorial a few steps ahead. Spend Stage 1 CP in the characters' primary roles first: Lightning's Commando/Ravager routes, Snow's Commando/Sentinel routes, and Vanille's Ravager/Medic routes."
      },
      {
        "kind": "prose",
        "text": "At the first fork, take the left path first, defeat the Ghouls and Ghasts, and open the Pearlwing Staff sphere at the end. Equip it to Vanille: its Magic increase is ideal for her Ravager and Medic work. Return to the fork, save, and follow the other branch."
      },
      {
        "kind": "prose",
        "text": "Clear the next formation and take 7 Chipped Fangs from the right-side platform. Use the blue-circle rubble climb, then check the small right-hand alcove before approaching the scene for 200 Gil. After the PSICOM Warden command-execution tutorial, continue toward the next zone."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "Stage 1 priorities",
        "body": "Buy useful abilities and stat nodes in active roles instead of scattering CP into every branch. Lightning should retain both offensive roles, Vanille needs Medic access, and Snow should have enough Sentinel development to protect the leader when a heavy attack is telegraphed."
      },
      {
        "kind": "paradigms",
        "title": "Opening Lake Bresha deck",
        "note": "Role order is Lightning / Snow / Vanille.",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Default chain building and stagger pressure."
          },
          {
            "name": "Solidarity",
            "roles": [
              "COM",
              "SEN",
              "MED"
            ],
            "usage": "Use when a strong multi-target attack is imminent or the leader needs recovery."
          }
        ]
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Begin the Libra habit",
        "body": "Libra becomes available in this chapter. Use it on every newly encountered enemy family when it is introduced; identified weaknesses guide ally AI and build a complete Enemy Intel entry faster."
      }
    ],
    "sphereIds": [
      "sph-ch03-01",
      "sph-ch03-02",
      "sph-ch03-03"
    ],
    "intelIds": [
      "intel-194",
      "intel-195"
    ],
    "checkpointIds": [
      "ch03-cp-01"
    ]
  },
  {
    "id": "sec-ch03-02-amid-timebound-waves",
    "chapterId": "ch-03",
    "order": 2,
    "title": "Amid Timebound Waves",
    "party": "Lightning / Snow / Vanille",
    "cutoffWarning": "All side alcoves and both branches are permanent one-time pickups. Clear them before following the uphill exit.",
    "narrative": [
      {
        "kind": "prose",
        "text": "You have entered this area when the first formation contains three Wights and two Ghasts. Scan the Wight with Libra before defeating the formation, then take 5 Cie'th Tears from their platform. At the next fork, clear the Breshan Bass on the left branch for the Silver Bangle, then return to the main route and save."
      },
      {
        "kind": "prose",
        "text": "Breshan Bass are dangerous when they swarm one character, particularly Lightning. Start their fights from behind when possible and shift to Solidarity if her HP falls quickly. After the party banter area, defeat the Pantheron pack and take the Phoenix Down from the left recess and 50 Gil from the right rise."
      },
      {
        "kind": "prose",
        "text": "Cross the narrow center of the route and check the left-side shadows after the next Pantherons for 8 Strange Fluids. Continue to the two PSICOM Enforcers and PSICOM Warden. Their left-side sphere contains Magician's Mark; equip it on Vanille for the immediate Magic improvement."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Full fork order",
        "body": "Take the first left fork for Silver Bangle, then collect the later left Phoenix Down, right 50 Gil, left shadowed Strange Fluids, and left Magician's Mark behind the PSICOM soldiers."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "New lakebed enemies",
        "body": "Libra Wight, Breshan Bass, and the returning PSICOM units. Wight's final opportunity is Chapter 3, while the Chapter 3 Enforcer and Warden opportunities are also permanent."
      },
      {
        "kind": "paradigms",
        "title": "Handling Bass swarms",
        "note": "Switch preemptively rather than waiting for the leader to be nearly down.",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Use after a preemptive strike or while enemies are controlled."
          },
          {
            "name": "Solidarity",
            "roles": [
              "COM",
              "SEN",
              "MED"
            ],
            "usage": "Stabilize when several Bass concentrate on Lightning."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch03-04",
      "sph-ch03-05",
      "sph-ch03-06",
      "sph-ch03-07",
      "sph-ch03-08",
      "sph-ch03-09"
    ],
    "intelIds": [
      "intel-001",
      "intel-008",
      "intel-053",
      "intel-089",
      "intel-200"
    ]
  },
  {
    "id": "sec-ch03-03-frozen-crystal-pillars-upper-walkways",
    "chapterId": "ch-03",
    "order": 3,
    "title": "Frozen Crystal Pillars and Upper Walkways",
    "party": "Lightning / Snow / Vanille, then Lightning / Vanille / Sazh",
    "cutoffWarning": "The Encased in Crystal, Frozen Falls, Mirrored Morass, and Gates of Antiquity branches do not reopen. Search every tube, ledge, and side room before climbing onward.",
    "narrative": [
      {
        "kind": "prose",
        "text": "At A Silent Maelstrom, save and equip the Silver Bangle on Lightning before the 32,400-HP Manasvin Warmech rematch — your party is still Lightning / Snow / Vanille. Shift to Solidarity to absorb Wave Cannon and Crystal Rain with Snow guarding and Vanille healing, heal up, then return to Relentless Assault. Snow leaves after this rematch, changing the party to Lightning / Vanille / Sazh; take the right fork in Encased in Crystal for 6 Strange Fluids."
      },
      {
        "kind": "prose",
        "text": "Drop to the Pantherons, cross the left tube first, and collect Deneb Duellers plus 240 Gil at its dead end in Encased in Crystal. Climb back, take the right tube, clear the Breshan Bass and Bloodfang Bass, then turn right and back to the third tube beneath the blue circle for 6 Enigmatic Fluids. Examine the frozen machine to open the bridge, then take the upper-right Pantheron branch for 7 Wicked Fangs."
      },
      {
        "kind": "prose",
        "text": "During the Alpha Behemoth tutorial fight, use Libra on the Behemoth immediately (fire and water are its weaknesses); once it falls, turn back to the right ledge behind the fight for a Librascope. Continue through the new Trackers and Watchdrones, scan both, and take 2 Digital Circuits from the right fork before leaving the crystal paths."
      },
      {
        "kind": "prose",
        "text": "At Frozen Falls, take the right ascent for 2 Paraffin Oils, then collect 50 Gil where both climbs meet. At the top, turn right before the Watchdrone/Ciconia Velocycle fight for 3 Insulated Cabling. Save after the Velocycle, collect 30 Gil and 6 Begrimed Claws through Mirrored Morass, then enter Gates of Antiquity."
      },
      {
        "kind": "prose",
        "text": "In Gates of Antiquity, take 600 Gil from the room right of the entrance. Ambush the patrolling Alpha Behemoth from behind if possible, then use the narrow diagonal path on the right side of the stairs for 2 Digital Circuits. Scan Watchdrone, Ranger, and the other new soldiers before using the left ramp to reach Forgotten Commons."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Warmech, Alpha Behemoth, and Velocycle",
        "body": "For Warmech, defend before Crystal Rain and heal immediately after. For Alpha Behemoth, Libra makes allies use fire and water; finish it before its charged Heave sequence becomes dangerous. The Ciconia Velocycle hits hard, so do not enter its fight with damaged HP bars."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Major scan sweep",
        "body": "Use Libra on Manasvin Warmech, Alpha Behemoth, Bloodfang Bass, Breshan Bass, PSICOM Tracker, Watchdrone, Ciconia Velocycle, and PSICOM Ranger. These are all finite early entries."
      },
      {
        "kind": "paradigms",
        "title": "Lightning / Vanille / Sazh deck",
        "note": "Role order after Snow departs is Lightning / Vanille / Sazh; Sazh presently contributes as Ravager.",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Build chain and stagger quickly after Libra exposes weaknesses."
          },
          {
            "name": "Diversity",
            "roles": [
              "COM",
              "MED",
              "RAV"
            ],
            "usage": "Keep the chain moving while Vanille restores the party."
          }
        ]
      }
    ],
    "sphereIds": [
      "sph-ch03-10",
      "sph-ch03-11",
      "sph-ch03-12",
      "sph-ch03-13",
      "sph-ch03-14",
      "sph-ch03-15",
      "sph-ch03-16",
      "sph-ch03-17",
      "sph-ch03-18",
      "sph-ch03-19",
      "sph-ch03-20",
      "sph-ch03-21",
      "sph-ch03-22",
      "sph-ch03-23"
    ],
    "intelIds": [
      "intel-002",
      "intel-034",
      "intel-042",
      "intel-066",
      "intel-070",
      "intel-088",
      "intel-089",
      "intel-009"
    ]
  },
  {
    "id": "sec-ch03-04-forgotten-commons",
    "chapterId": "ch-03",
    "order": 4,
    "title": "Forgotten Commons",
    "party": "Lightning / Vanille / Sazh",
    "cutoffWarning": "The Spark Ring is permanently lost after Lake Bresha. Do not leave the central circular ruins without opening both Forgotten Commons spheres.",
    "narrative": [
      {
        "kind": "prose",
        "text": "At the first blue-circle junction, turn right, descend the stairs, then turn right again into the dead end for 7 Begrimed Claws. Return to the central circle and approach the Ranger/Crusader group; scan Crusader with Libra before ending the fight."
      },
      {
        "kind": "prose",
        "text": "Clear the next Ranger-and-Crusader patrol, then search the far side of the circular room rather than following the obvious exit. The Spark Ring sphere is against the back corner. It protects against lightning damage but is more important as a finite elemental-ring chain piece."
      },
      {
        "kind": "prose",
        "text": "After both spheres, take the stairs opposite the Spark Ring, moving past the waiting party members into A City No Longer. Do not shortcut this route later: the long route contains the next set of unique treasures and Enemy Intel."
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Spark Ring — keep forever",
        "body": "This is an essential limited accessory for a 100% equipment file. It is not a vendor purchase. Keep it for eventual upgrades rather than selling, dismantling, or using it as upgrade material."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Crusader",
        "body": "Crusader is a Chapter 3-only Intel entry. Libra it at the first encounter, then remove the accompanying Rangers before concentrating on the sturdy central unit."
      }
    ],
    "sphereIds": [
      "sph-ch03-24",
      "sph-ch03-25"
    ],
    "intelIds": [
      "intel-037"
    ],
    "checkpointIds": [
      "ch03-cp-02"
    ]
  },
  {
    "id": "sec-ch03-05-echoes-of-the-past",
    "chapterId": "ch-03",
    "order": 5,
    "title": "Echoes of the Past",
    "party": "Lightning / Vanille / Sazh",
    "cutoffWarning": "Climbing the final stairs beyond the Echoes of the Past Save Station starts Garuda Interceptor and permanently seals Lake Bresha. Loot both final spheres and complete the long route first.",
    "narrative": [
      {
        "kind": "prose",
        "text": "In A City No Longer, take the 3-Potion sphere from the left alcove, save, and learn Sazh's Aero in his Ravager Crystarium if possible. Ignore Vanille's suggested wall shortcut: take the longer route for the treasure and battles. Defeat Pantherons, then remove the Wardens before focusing the new PSICOM Executioner and scan it with Libra."
      },
      {
        "kind": "prose",
        "text": "Continue through the Tracker/Ranger groups to the Millerite sphere on the outer path. In the large open room, take the upper-right stairs before entering the center, clear the Tracker and Ranger, and take Ferroelectric Film. Use the blue circle behind it to drop down, defeat the waiting soldiers and Executioner, then enter Echoes of the Past."
      },
      {
        "kind": "prose",
        "text": "At the final Save Station, take the Phoenix Down to the right and 2 Librascopes to the left before saving. These are the last field spheres of the chapter. Climb only after your Crystarium spending, equipment, and all Lake Bresha pickups are complete."
      },
      {
        "kind": "prose",
        "text": "Libra Garuda Interceptor at once: it is weak to Wind, so Sazh's Aero materially improves the fight. In phase one, keep chaining in Relentless Assault and heal before its heavy lightning blast. In phase two, Barrier heavily reduces damage until a stagger; force the stagger quickly, heal before Hellstorm Bolt, and unload while Barrier is down."
      },
      {
        "kind": "callout",
        "tone": "shop",
        "title": "Up in Arms unlock",
        "body": "The phase-two victory awards the Up in Arms retail-network pass, opening a basic weapon shop at Save Stations. It also awards a Silver Bangle."
      },
      {
        "kind": "callout",
        "tone": "crystarium",
        "title": "Stage 2 & new roles open after round two",
        "body": "Garuda's second-round victory unlocks Crystarium Stage 2, Sazh's Synergist role, and Vanille's Saboteur role. Spend the newly available CP after the battle sequence."
      },
      {
        "kind": "paradigms",
        "title": "Garuda Interceptor deck",
        "note": "Role order is Lightning / Vanille / Sazh. Arrive at each predictable area attack with enough HP to survive it.",
        "deck": [
          {
            "name": "Relentless Assault",
            "roles": [
              "COM",
              "RAV",
              "RAV"
            ],
            "usage": "Rapidly stagger Garuda and remove phase-two Barrier."
          },
          {
            "name": "Diversity",
            "roles": [
              "COM",
              "MED",
              "RAV"
            ],
            "usage": "Recover after lightning damage while preserving offensive momentum."
          }
        ]
      },
      {
        "kind": "callout",
        "tone": "missable",
        "title": "Final Lake Bresha exit check",
        "body": "Finish your entire Lake Bresha sweep before climbing the Echoes of the Past stairs — Snow's upcoming trial cannot recover any earlier pickups or encounters. Verify Pearlwing Staff, Deneb Duellers, Magician's Mark, Spark Ring, the Alpha Behemoth Librascope, and both Echoes spheres."
      }
    ],
    "sphereIds": [
      "sph-ch03-26",
      "sph-ch03-27",
      "sph-ch03-28",
      "sph-ch03-29",
      "sph-ch03-30"
    ],
    "intelIds": [
      "intel-022",
      "intel-072"
    ],
    "checkpointIds": [
      "ch03-cp-03"
    ],
    "bossIds": [
      "boss-ch03-garuda"
    ]
  },
  {
    "id": "sec-ch03-06-silent-maelstrom",
    "chapterId": "ch-03",
    "order": 6,
    "title": "A Silent Maelstrom",
    "party": "Snow",
    "cutoffWarning": "This sequence resolves Chapter 3; Lake Bresha is already sealed once you climb to Garuda, so Snow's trial cannot recover earlier spheres or encounters.",
    "narrative": [
      {
        "kind": "prose",
        "text": "After Garuda, control switches to Snow for a scripted PSICOM soldier encounter — the story advances win or lose. The following encounter is a Gestalt trial, not an ordinary HP race."
      },
      {
        "kind": "prose",
        "text": "Against the Shiva Sisters, do not attempt to defeat them by reducing HP. The objective is to fill the Gestalt Gauge before Snow's Doom timer expires. Shift Snow to Sentinel and manually queue Steelguard against Nix's attacks rather than relying on Auto-battle, which may waste turns on Provoke."
      },
      {
        "kind": "prose",
        "text": "Hold Steelguard through Nix's physical strings, especially Pirouette, to fill the gauge rapidly; Stiria supplies occasional healing. Press the Gestalt command the instant the gauge is full to claim the Shiva Eidolith and Snow's 4th ATB segment."
      },
      {
        "kind": "callout",
        "tone": "tactics",
        "title": "Snow's Gestalt trial",
        "body": "Steelguard is the key action. Nix's attacks feed the Gestalt Gauge while Snow guards; losing all HP is still a Game Over, so stay defensive and press Gestalt as soon as the gauge fills."
      },
      {
        "kind": "callout",
        "tone": "intel",
        "title": "Two final Chapter 3-only entries",
        "body": "Nix and Stiria are distinct Enemy Intel rows. Let the battle begin normally and ensure both appear in the Datalog before ending the Gestalt trial."
      },
      {
        "kind": "callout",
        "tone": "achievement",
        "title": "Chapter 3 completion",
        "body": "Clearing the trial awards the Shiva Eidolith and Snow's 4th ATB segment (Stage 2 already unlocked after Garuda), concludes Chapter 3, and unlocks Instrument of Flight."
      }
    ],
    "sphereIds": [],
    "intelIds": [
      "intel-233",
      "intel-234"
    ],
    "checkpointIds": [
      "ch03-cp-04"
    ],
    "bossIds": [
      "boss-ch03-shiva"
    ],
    "linkedAchievementIds": [
      "ach-instrument-of-flight"
    ]
  }
];
