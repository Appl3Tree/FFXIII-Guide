import type { AnalectEntry, EnemyIntelEntry } from '../types/guide';

export const ENEMY_INTEL: EnemyIntelEntry[] = [
  {
    "id": "intel-001",
    "slot": 1,
    "category": "Soldiers",
    "subcategory": "PSICOM Shock Troops",
    "name": "PSICOM Enforcer",
    "hp": "171",
    "staggerPoint": "130.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 1,
    "chapters": [
      1,
      3
    ],
    "locations": [
      "Ch. 1: The Hanging Edge",
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last chance in early Chapter 3 (Lake Bresha) — defeat packs until the white Bestiary checkmark appears before advancing."
  },
  {
    "id": "intel-002",
    "slot": 2,
    "category": "Soldiers",
    "subcategory": "PSICOM Shock Troops",
    "name": "PSICOM Tracker",
    "hp": "1,296",
    "staggerPoint": "200.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 3,
    "chapters": [
      3,
      4
    ],
    "locations": [
      "Ch. 3: Lake Bresha",
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-003",
    "slot": 3,
    "category": "Soldiers",
    "subcategory": "PSICOM Shock Troops",
    "name": "PSICOM Scavenger",
    "hp": "9,660",
    "staggerPoint": "140.0%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Incentive Chip",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-004",
    "slot": 4,
    "category": "Soldiers",
    "subcategory": "PSICOM Shock Troops",
    "name": "PSICOM Raider",
    "hp": "20,592",
    "staggerPoint": "195.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-005",
    "slot": 5,
    "category": "Soldiers",
    "subcategory": "PSICOM Shock Troops",
    "name": "Sanctum Seraph",
    "hp": "140,800",
    "staggerPoint": "150.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden (Skywalk, Siren Park)"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 12 (Eden (Skywalk, Siren Park)). Scan with Libra before advancing."
  },
  {
    "id": "intel-006",
    "slot": 6,
    "category": "Soldiers",
    "subcategory": "PSICOM Shock Troops",
    "name": "Targeting Beacon",
    "variantLabel": "Ch. 4 (975 HP)",
    "hp": "975",
    "staggerPoint": "200.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks — Scavenger's Trail"
    ],
    "missable": true,
    "cutoffNote": "PERMANENT MISSABLE: Keep PSICOM Tracker + Uhlan alive in Scavenger’s Trail until the human Tracker deploys the 975-HP Beacon; scan before killing it. Ch. 12’s Beacon is a SEPARATE entry."
  },
  {
    "id": "intel-007",
    "slot": 7,
    "category": "Soldiers",
    "subcategory": "PSICOM Shock Troops",
    "name": "Targeting Beacon",
    "variantLabel": "Ch. 12 (15,840 HP)",
    "hp": "15,840",
    "staggerPoint": "200.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden — The Skywalk"
    ],
    "missable": true,
    "cutoffNote": "PERMANENT MISSABLE: In the final Skywalk formation before the Expressway elevator, leave a Sanctum Seraph alive with the Bulwarker until the Seraph deploys the 15,840-HP Beacon; scan both before advancing."
  },
  {
    "id": "intel-008",
    "slot": 8,
    "category": "Soldiers",
    "subcategory": "PSICOM Hunters",
    "name": "PSICOM Warden",
    "hp": "84",
    "staggerPoint": "120.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 1,
    "chapters": [
      1,
      3
    ],
    "locations": [
      "Ch. 1: The Hanging Edge",
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last chance in early Chapter 3 (Lake Bresha) — defeat packs until the white Bestiary checkmark appears before advancing."
  },
  {
    "id": "intel-009",
    "slot": 9,
    "category": "Soldiers",
    "subcategory": "PSICOM Hunters",
    "name": "PSICOM Ranger",
    "hp": "324",
    "staggerPoint": "200.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 3,
    "chapters": [
      3,
      4
    ],
    "locations": [
      "Ch. 3: Lake Bresha",
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-010",
    "slot": 10,
    "category": "Soldiers",
    "subcategory": "PSICOM Hunters",
    "name": "PSICOM Predator",
    "hp": "3,780",
    "staggerPoint": "140.0%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Incentive Chip",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-011",
    "slot": 11,
    "category": "Soldiers",
    "subcategory": "PSICOM Hunters",
    "name": "PSICOM Infiltrator",
    "hp": "9,504",
    "staggerPoint": "160.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-012",
    "slot": 12,
    "category": "Soldiers",
    "subcategory": "PSICOM Hunters",
    "name": "Sanctum Archangel",
    "hp": "528,000",
    "staggerPoint": "130.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-013",
    "slot": 13,
    "category": "Soldiers",
    "subcategory": "PSICOM Artillery",
    "name": "PSICOM Bombardier",
    "hp": "11,340",
    "staggerPoint": "140.0%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Incentive Chip",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-014",
    "slot": 14,
    "category": "Soldiers",
    "subcategory": "PSICOM Artillery",
    "name": "PSICOM Destroyer",
    "hp": "23,760",
    "staggerPoint": "150.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-015",
    "slot": 15,
    "category": "Soldiers",
    "subcategory": "PSICOM Artillery",
    "name": "Sanctum Celebrant",
    "hp": "88,000",
    "staggerPoint": "140.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-016",
    "slot": 16,
    "category": "Soldiers",
    "subcategory": "PSICOM Airborne",
    "name": "PSICOM Aerial Recon",
    "hp": "189",
    "staggerPoint": "110.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 1,
    "chapters": [
      1
    ],
    "locations": [
      "Ch. 1: The Hanging Edge"
    ],
    "missable": true,
    "cutoffNote": "Defeat the 12-E Recon and all three Recons in Snow’s 3-N fight. Confirm the white tick before examining Snow’s bike. By the time Hope leads, both routes have closed."
  },
  {
    "id": "intel-017",
    "slot": 17,
    "category": "Soldiers",
    "subcategory": "PSICOM Airborne",
    "name": "PSICOM Aerial Sniper",
    "hp": "7,350",
    "staggerPoint": "110.0%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Incentive Chip",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-018",
    "slot": 18,
    "category": "Soldiers",
    "subcategory": "PSICOM Airborne",
    "name": "PSICOM Dragoon",
    "hp": "12,024",
    "staggerPoint": "110.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-019",
    "slot": 19,
    "category": "Soldiers",
    "subcategory": "PSICOM Epopts",
    "name": "PSICOM Huntress",
    "hp": "11,960",
    "staggerPoint": "180.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-020",
    "slot": 20,
    "category": "Soldiers",
    "subcategory": "PSICOM Epopts",
    "name": "Sanctum Inquisitrix",
    "hp": "132,000",
    "staggerPoint": "130.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Perfume",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-021",
    "slot": 21,
    "category": "Soldiers",
    "subcategory": "PSICOM Elites",
    "name": "PSICOM Marauder",
    "hp": "600",
    "staggerPoint": "104.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "None",
    "firstChapter": 1,
    "chapters": [
      1
    ],
    "locations": [
      "Ch. 1: The Hanging Edge"
    ],
    "missable": true,
    "cutoffNote": "Chapter 1 only. Victory automatically completes the Enemy Intel entry."
  },
  {
    "id": "intel-022",
    "slot": 22,
    "category": "Soldiers",
    "subcategory": "PSICOM Elites",
    "name": "PSICOM Executioner",
    "hp": "4,050",
    "staggerPoint": "130.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Millerite",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 3 (Lake Bresha). Scan with Libra before advancing."
  },
  {
    "id": "intel-023",
    "slot": 23,
    "category": "Soldiers",
    "subcategory": "PSICOM Elites",
    "name": "PSICOM Warlord",
    "hp": "22,680",
    "staggerPoint": "120.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Rhodochrosite",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-024",
    "slot": 24,
    "category": "Soldiers",
    "subcategory": "PSICOM Elites",
    "name": "PSICOM Reaver",
    "hp": "59,400",
    "staggerPoint": "250.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Cobaltite",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-025",
    "slot": 25,
    "category": "Soldiers",
    "subcategory": "PSICOM Elites",
    "name": "Sanctum Templar",
    "hp": "565,000",
    "staggerPoint": "200.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Perovskite",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Multiple encounters in Chapter 13; the last opportunity is before examining the final Tesseracts statue, not the later Narthex portal."
  },
  {
    "id": "intel-026",
    "slot": 26,
    "category": "Soldiers",
    "subcategory": "Corps Footmen",
    "name": "Corps Regular",
    "hp": "1,560",
    "staggerPoint": "150.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-027",
    "slot": 27,
    "category": "Soldiers",
    "subcategory": "Corps Footmen",
    "name": "Corps Watchman",
    "hp": "6,048",
    "staggerPoint": "150.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-028",
    "slot": 28,
    "category": "Soldiers",
    "subcategory": "Corps Footmen",
    "name": "Corps Pacifex",
    "hp": "5,670",
    "staggerPoint": "130.0%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Credit Chip",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-029",
    "slot": 29,
    "category": "Soldiers",
    "subcategory": "Corps Footmen",
    "name": "Corps Steward",
    "hp": "66,000",
    "staggerPoint": "130.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-030",
    "slot": 30,
    "category": "Soldiers",
    "subcategory": "Corps Gunmen",
    "name": "Corps Gunner",
    "hp": "1,092",
    "staggerPoint": "150.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 4,
    "chapters": [
      4,
      8
    ],
    "locations": [
      "Ch. 4: The Vile Peaks",
      "Ch. 8: Nautilus"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 8 (Nautilus). Scan with Libra before advancing."
  },
  {
    "id": "intel-031",
    "slot": 31,
    "category": "Soldiers",
    "subcategory": "Corps Gunmen",
    "name": "Corps Marksman",
    "hp": "2,205",
    "staggerPoint": "150.0%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Check in Chapter 5 (Gapra Whitewood) before taking the Bioweapons Maintenance elevator to Aster Protoflorian."
  },
  {
    "id": "intel-032",
    "slot": 32,
    "category": "Soldiers",
    "subcategory": "Corps Gunmen",
    "name": "Corps Tranquifex",
    "hp": "3,612",
    "staggerPoint": "135.0%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Credit Chip",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-033",
    "slot": 33,
    "category": "Soldiers",
    "subcategory": "Corps Gunmen",
    "name": "Corps Defender",
    "hp": "26,400",
    "staggerPoint": "120.0%",
    "commonDrop": "Credit Chip",
    "rareDrop": "Incentive Chip",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-034",
    "slot": 34,
    "category": "Militarized Units",
    "subcategory": "Drones",
    "name": "Watchdrone",
    "hp": "1,890",
    "staggerPoint": "110.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Paraffin Oil",
    "firstChapter": 3,
    "chapters": [
      3,
      4
    ],
    "locations": [
      "Ch. 3: Lake Bresha",
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-035",
    "slot": 35,
    "category": "Militarized Units",
    "subcategory": "Drones",
    "name": "Deckdrone",
    "hp": "15,840",
    "staggerPoint": "113.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Silicone Oil",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-036",
    "slot": 36,
    "category": "Militarized Units",
    "subcategory": "Tilters",
    "name": "Myrmidon",
    "hp": "1,260",
    "staggerPoint": "110.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Polymer Emulsion",
    "firstChapter": 1,
    "chapters": [
      1,
      2
    ],
    "locations": [
      "Ch. 1: The Hanging Edge",
      "Ch. 2: The Pulse Vestige"
    ],
    "missable": true,
    "cutoffNote": "Appears in Ch. 1 & Ch. 2; last opportunity in Chapter 2 before Anima."
  },
  {
    "id": "intel-037",
    "slot": 37,
    "category": "Militarized Units",
    "subcategory": "Tilters",
    "name": "Crusader",
    "hp": "7,290",
    "staggerPoint": "200.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Ferroelectric Film",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 3 (Lake Bresha). Scan with Libra before advancing."
  },
  {
    "id": "intel-038",
    "slot": 38,
    "category": "Militarized Units",
    "subcategory": "Tilters",
    "name": "Orion",
    "hp": "25,200",
    "staggerPoint": "250.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Superconductor",
    "firstChapter": 7,
    "chapters": [
      7,
      8
    ],
    "locations": [
      "Ch. 7: Palumpolum",
      "Ch. 8: Nautilus"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 8 (Nautilus). Scan with Libra before advancing."
  },
  {
    "id": "intel-039",
    "slot": 39,
    "category": "Militarized Units",
    "subcategory": "Tilters",
    "name": "Viking",
    "hp": "140,976",
    "staggerPoint": "160.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Perfect Conductor",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-040",
    "slot": 40,
    "category": "Militarized Units",
    "subcategory": "Golems",
    "name": "Uhlan",
    "hp": "10,842",
    "staggerPoint": "140.0%",
    "commonDrop": "Electrolytic Capacitor",
    "rareDrop": "Ceramic Armor",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-041",
    "slot": 41,
    "category": "Militarized Units",
    "subcategory": "Golems",
    "name": "Bulwarker",
    "hp": "264,000",
    "staggerPoint": "150.0%",
    "commonDrop": "Electrolytic Capacitor",
    "rareDrop": "Chobham Armor",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": true,
    "cutoffNote": "Scan in Chapter 12 Skywalk (alongside Sanctum Seraph’s Targeting Beacon) before the Expressway elevator."
  },
  {
    "id": "intel-042",
    "slot": 42,
    "category": "Militarized Units",
    "subcategory": "Cognispeeders",
    "name": "Ciconia Velocycle",
    "hp": "7,290",
    "staggerPoint": "160.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Insulated Cabling",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 3 (Lake Bresha). Scan with Libra before advancing."
  },
  {
    "id": "intel-043",
    "slot": 43,
    "category": "Militarized Units",
    "subcategory": "Cognispeeders",
    "name": "Falco Velocycle",
    "hp": "14,700",
    "staggerPoint": "140.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Fiber-optic Cable",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-044",
    "slot": 44,
    "category": "Militarized Units",
    "subcategory": "Cognispeeders",
    "name": "Milvus Velocycle",
    "hp": "25,200",
    "staggerPoint": "220.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Turbojet",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Check in Chapter 5 (Gapra Whitewood) before Aster Protoflorian."
  },
  {
    "id": "intel-045",
    "slot": 45,
    "category": "Militarized Units",
    "subcategory": "Cognispeeders",
    "name": "Aquila Velocycle",
    "hp": "282,500",
    "staggerPoint": "250.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "Tesla Turbine",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Scan on the early platforms or on the last Tesseracts 5 patrol before examining the Wladislaus statue."
  },
  {
    "id": "intel-046",
    "slot": 46,
    "category": "Militarized Units",
    "subcategory": "Armatures",
    "name": "Midlight Reaper",
    "hp": "100,800",
    "staggerPoint": "160.0%",
    "commonDrop": "Gyroscope",
    "rareDrop": "Piezoelectric Element",
    "firstChapter": 8,
    "chapters": [
      8
    ],
    "locations": [
      "Ch. 8: Nautilus"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 8 (Nautilus). Scan with Libra before advancing."
  },
  {
    "id": "intel-047",
    "slot": 47,
    "category": "Militarized Units",
    "subcategory": "Armatures",
    "name": "Megrim Thresher",
    "hp": "1,017,000",
    "staggerPoint": "300.0%",
    "commonDrop": "Gyroscope",
    "rareDrop": "Crystal Oscillator",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Scan on the early platforms or on the last Tesseracts 5 patrol before examining the Wladislaus statue."
  },
  {
    "id": "intel-048",
    "slot": 48,
    "category": "Militarized Units",
    "subcategory": "Armatures",
    "name": "Havoc Skytank",
    "hp": "441,000",
    "staggerPoint": "—",
    "commonDrop": "Uraninite",
    "rareDrop": "None",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-049",
    "slot": 49,
    "category": "Militarized Units",
    "subcategory": "Armatures",
    "name": "Starboard Hull",
    "hp": "12,600",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-050",
    "slot": 50,
    "category": "Militarized Units",
    "subcategory": "Armatures",
    "name": "Starboard Turret",
    "hp": "10,710",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-051",
    "slot": 51,
    "category": "Militarized Units",
    "subcategory": "Armatures",
    "name": "Portside Hull",
    "hp": "12,600",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-052",
    "slot": 52,
    "category": "Militarized Units",
    "subcategory": "Armatures",
    "name": "Portside Turret",
    "hp": "10,710",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-053",
    "slot": 53,
    "category": "Militarized Units",
    "subcategory": "Razorclaws",
    "name": "Pantheron",
    "hp": "375",
    "staggerPoint": "103.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Wicked Fang",
    "firstChapter": 1,
    "chapters": [
      1,
      2,
      3,
      4
    ],
    "locations": [
      "Ch. 1: The Hanging Edge",
      "Ch. 2: The Pulse Vestige",
      "Ch. 3: Lake Bresha",
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-054",
    "slot": 54,
    "category": "Militarized Units",
    "subcategory": "Razorclaws",
    "name": "Thexteron",
    "hp": "3,120",
    "staggerPoint": "120.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Wicked Fang",
    "firstChapter": 4,
    "chapters": [
      4,
      5
    ],
    "locations": [
      "Ch. 4: The Vile Peaks",
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-055",
    "slot": 55,
    "category": "Militarized Units",
    "subcategory": "Razorclaws",
    "name": "Adamantheron",
    "hp": "96,800",
    "staggerPoint": "120.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Sinister Fang",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-056",
    "slot": 56,
    "category": "Militarized Units",
    "subcategory": "Zwerg Droids",
    "name": "Zwerg Scandroid",
    "hp": "57",
    "staggerPoint": "130.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Thickened Hide",
    "firstChapter": 2,
    "chapters": [
      2
    ],
    "locations": [
      "Ch. 2: The Pulse Vestige"
    ],
    "missable": true,
    "cutoffNote": "Last chance in Chapter 2 (Pulse Vestige) — defeat Scandroid packs until the white Bestiary checkmark appears before entering the inner sanctum."
  },
  {
    "id": "intel-057",
    "slot": 57,
    "category": "Militarized Units",
    "subcategory": "Zwerg Droids",
    "name": "Zwerg Metrodroid",
    "hp": "2,160",
    "staggerPoint": "200.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Smooth Hide",
    "firstChapter": 8,
    "chapters": [
      8
    ],
    "locations": [
      "Ch. 8: Nautilus"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 8 (Nautilus). Scan with Libra before advancing."
  },
  {
    "id": "intel-058",
    "slot": 58,
    "category": "Militarized Units",
    "subcategory": "Vespids",
    "name": "Vespid",
    "hp": "6,930",
    "staggerPoint": "230.0%",
    "commonDrop": "Molted Tail",
    "rareDrop": "Barbed Tail",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-059",
    "slot": 59,
    "category": "Militarized Units",
    "subcategory": "Vespids",
    "name": "Vespid Soldier",
    "hp": "12,960",
    "staggerPoint": "220.0%",
    "commonDrop": "Molted Tail",
    "rareDrop": "Barbed Tail",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-060",
    "slot": 60,
    "category": "Militarized Units",
    "subcategory": "Leeches",
    "name": "Frag Leech",
    "hp": "1,575",
    "staggerPoint": "200.0%",
    "commonDrop": "Gummy Oil",
    "rareDrop": "Fragrant Oil",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-061",
    "slot": 61,
    "category": "Militarized Units",
    "subcategory": "Armadons",
    "name": "Lucidon",
    "hp": "10,080",
    "staggerPoint": "120.0%",
    "commonDrop": "Segmented Carapace",
    "rareDrop": "Iron Shell",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Chapter 7 Nutriculture Complex-exclusive (found on walkways and in the optional side room). Scan before taking exit platform to street level."
  },
  {
    "id": "intel-062",
    "slot": 62,
    "category": "Militarized Units",
    "subcategory": "Armadons",
    "name": "Thermadon",
    "hp": "43,200",
    "staggerPoint": "165.0%",
    "commonDrop": "Segmented Carapace",
    "rareDrop": "Iron Shell",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-063",
    "slot": 63,
    "category": "Militarized Units",
    "subcategory": "Flan",
    "name": "Flanitor",
    "hp": "3,780",
    "staggerPoint": "115.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Vibrant Ooze",
    "firstChapter": 7,
    "chapters": [
      7,
      9
    ],
    "locations": [
      "Ch. 7: Palumpolum",
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-064",
    "slot": 64,
    "category": "Militarized Units",
    "subcategory": "Flan",
    "name": "Flanborg",
    "hp": "12,600",
    "staggerPoint": "190.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Vibrant Ooze",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-065",
    "slot": 65,
    "category": "Militarized Units",
    "subcategory": "Behemoths",
    "name": "Beta Behemoth",
    "hp": "1,800",
    "staggerPoint": "200.0%",
    "commonDrop": "Potion",
    "rareDrop": "None",
    "firstChapter": 1,
    "chapters": [
      1
    ],
    "locations": [
      "Ch. 1: The Hanging Edge"
    ],
    "missable": true,
    "cutoffNote": "Chapter 1 only. Victory automatically completes the Enemy Intel entry."
  },
  {
    "id": "intel-066",
    "slot": 66,
    "category": "Militarized Units",
    "subcategory": "Behemoths",
    "name": "Alpha Behemoth",
    "hp": "20,250",
    "staggerPoint": "500.0%",
    "commonDrop": "Begrimed Claw",
    "rareDrop": "Bestial Claw",
    "firstChapter": 3,
    "chapters": [
      3,
      5
    ],
    "locations": [
      "Ch. 3: Lake Bresha",
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-067",
    "slot": 67,
    "category": "Militarized Units",
    "subcategory": "Behemoths",
    "name": "Lodestar Behemoth",
    "hp": "37,800",
    "staggerPoint": "500.0%",
    "commonDrop": "Begrimed Claw",
    "rareDrop": "Bestial Claw",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 7 (Palumpolum). Scan with Libra before advancing."
  },
  {
    "id": "intel-068",
    "slot": 68,
    "category": "Militarized Units",
    "subcategory": "Behemoths",
    "name": "Proto-behemoth",
    "hp": "484,000",
    "staggerPoint": "200.0%",
    "commonDrop": "Begrimed Claw",
    "rareDrop": "Hellish Talon",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-069",
    "slot": 69,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Manasvin Warmech",
    "variantLabel": "Ch. 1 (Hanging Edge)",
    "hp": "990",
    "staggerPoint": "300.0%",
    "commonDrop": "Potion",
    "rareDrop": "None",
    "firstChapter": 1,
    "chapters": [
      1
    ],
    "locations": [
      "Ch. 1: The Hanging Edge"
    ],
    "missable": true,
    "cutoffNote": "Chapter 1 story boss (both rounds share one Bestiary entry)."
  },
  {
    "id": "intel-070",
    "slot": 70,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Manasvin Warmech",
    "variantLabel": "Ch. 3 (Lake Bresha)",
    "hp": "32,400",
    "staggerPoint": "160.0%",
    "commonDrop": "Digital Circuit",
    "rareDrop": "None",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "The Lake Bresha rematch is a separate entry from Chapter 1. Victory completes its Intel."
  },
  {
    "id": "intel-071",
    "slot": 71,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Anavatapta Warmech",
    "hp": "280,500",
    "staggerPoint": "250.0%",
    "commonDrop": "Tesla Turbine",
    "rareDrop": "None",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden"
    ],
    "missable": true,
    "cutoffNote": "Chapter 12 opening fight in Odin’s Gestalt Mode (Libra unavailable). Victory automatically completes its Intel."
  },
  {
    "id": "intel-072",
    "slot": 72,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Garuda Interceptor",
    "hp": "16,200",
    "staggerPoint": "200.0%",
    "commonDrop": "Silver Bangle",
    "rareDrop": "None",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 3 (Lake Bresha). Scan with Libra before advancing."
  },
  {
    "id": "intel-073",
    "slot": 73,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Kalavinka Striker",
    "hp": "122,400",
    "staggerPoint": "300.0%",
    "commonDrop": "Blessed Talisman",
    "rareDrop": "None",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-074",
    "slot": 74,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Aster Protoflorian",
    "hp": "129,600",
    "staggerPoint": "200.0%",
    "commonDrop": "Tungsten Bangle",
    "rareDrop": "None",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Only encountered as the Chapter 5 boss (The Gapra Whitewood). Scan with Libra before defeating it."
  },
  {
    "id": "intel-075",
    "slot": 75,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Vernal Harvester",
    "hp": "924,000",
    "staggerPoint": "200.0%",
    "commonDrop": "Electrode",
    "rareDrop": "Mobius Coil",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden (Siren Park, Edenhall)"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-076",
    "slot": 76,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Ushumgal Subjugator",
    "variantLabel": "1st Fight (Rivera Towers)",
    "hp": "126,000",
    "staggerPoint": "150.0%",
    "commonDrop": "Abominable Wing",
    "rareDrop": "None",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum — Rivera Towers"
    ],
    "missable": true,
    "cutoffNote": "Chapter 7 Snow/Hope boss in Rivera Towers. Scan with Libra before defeating."
  },
  {
    "id": "intel-077",
    "slot": 77,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Ushumgal Subjugator",
    "variantLabel": "2nd Fight (Felix Heights)",
    "hp": "378,000",
    "staggerPoint": "250.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 7,
    "chapters": [
      7
    ],
    "locations": [
      "Ch. 7: Palumpolum — Felix Heights"
    ],
    "missable": true,
    "cutoffNote": "Chapter 7 Lightning/Fang/Hope boss in Felix Heights (separate row). Scan with Libra."
  },
  {
    "id": "intel-078",
    "slot": 78,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "Tiamat Eliminator",
    "spoilerSafeName": "Ch. 13 Tesseract Gatekeeper",
    "hp": "3,825,000",
    "staggerPoint": "200.0%",
    "commonDrop": "Imperial Armlet",
    "rareDrop": "None",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Final statue fight in the Tesseracts. Victory completes its Intel and awards Imperial Armlet."
  },
  {
    "id": "intel-079",
    "slot": 79,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "The Proudclad",
    "variantLabel": "1st Fight (Expressway)",
    "spoilerSafeName": "Ch. 12 Armored Frame",
    "hp": "1,530,000",
    "staggerPoint": "150.0%",
    "commonDrop": "Particle Accelerator",
    "rareDrop": "None",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden — The Expressway"
    ],
    "missable": true,
    "cutoffNote": "First armored-frame battle on the Expressway. Victory completes this entry; the Edenhall battle is a separate row."
  },
  {
    "id": "intel-080",
    "slot": 80,
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "name": "The Proudclad",
    "variantLabel": "2nd Fight (Edenhall)",
    "spoilerSafeName": "Ch. 12 Armored Frame",
    "hp": "3,570,000",
    "staggerPoint": "150.0%",
    "commonDrop": "Royal Armlet",
    "rareDrop": "None",
    "firstChapter": 12,
    "chapters": [
      12
    ],
    "locations": [
      "Ch. 12: Eden — Edenhall"
    ],
    "missable": true,
    "cutoffNote": "Second armored-frame battle in Edenhall. Victory completes this separate entry."
  },
  {
    "id": "intel-081",
    "slot": 81,
    "category": "Feral Creatures",
    "subcategory": "Beasts",
    "name": "Silver Lobo",
    "hp": "6,300",
    "staggerPoint": "120.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Wicked Fang",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-082",
    "slot": 82,
    "category": "Feral Creatures",
    "subcategory": "Beasts",
    "name": "Gorgonopsid",
    "hp": "30,600",
    "staggerPoint": "160.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Monstrous Fang",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-083",
    "slot": 83,
    "category": "Feral Creatures",
    "subcategory": "Beasts",
    "name": "Uridimmu",
    "hp": "45,900",
    "staggerPoint": "200.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Sinister Fang",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Sulyya Springs",
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-084",
    "slot": 84,
    "category": "Feral Creatures",
    "subcategory": "Beasts",
    "name": "Amam",
    "hp": "446,250",
    "staggerPoint": "270.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Sinister Fang",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: The Faultwarrens",
      "Ch. 11: Vallis Media"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-085",
    "slot": 85,
    "category": "Feral Creatures",
    "subcategory": "Beasts",
    "name": "Mánagarmr",
    "hp": "155,232",
    "staggerPoint": "400.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Sinister Fang",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-086",
    "slot": 86,
    "category": "Feral Creatures",
    "subcategory": "Beasts",
    "name": "Ugallu",
    "hp": "282,960",
    "staggerPoint": "210.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Sinister Fang",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-087",
    "slot": 87,
    "category": "Feral Creatures",
    "subcategory": "Beasts",
    "name": "Megistotherian",
    "hp": "438,480",
    "staggerPoint": "450.0%",
    "commonDrop": "Chipped Fang",
    "rareDrop": "Monstrous Fang",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-088",
    "slot": 88,
    "category": "Feral Creatures",
    "subcategory": "Terraquatics",
    "name": "Bloodfang Bass",
    "hp": "81",
    "staggerPoint": "200.0%",
    "commonDrop": "Strange Fluid",
    "rareDrop": "Enigmatic Fluid",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last chance in early Chapter 3 (Lake Bresha) — defeat packs until the white Bestiary checkmark appears before advancing."
  },
  {
    "id": "intel-089",
    "slot": 89,
    "category": "Feral Creatures",
    "subcategory": "Terraquatics",
    "name": "Breshan Bass",
    "hp": "2,430",
    "staggerPoint": "130.0%",
    "commonDrop": "Strange Fluid",
    "rareDrop": "Enigmatic Fluid",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 3 (Lake Bresha). Scan with Libra before advancing."
  },
  {
    "id": "intel-090",
    "slot": 90,
    "category": "Feral Creatures",
    "subcategory": "Terraquatics",
    "name": "Hedge Frog",
    "hp": "513",
    "staggerPoint": "120.0%",
    "commonDrop": "Strange Fluid",
    "rareDrop": "Mysterious Fluid",
    "firstChapter": 6,
    "chapters": [
      6
    ],
    "locations": [
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Chapter 6 Sunleth Waterscape-exclusive. Complete entry before Enki & Enlil."
  },
  {
    "id": "intel-091",
    "slot": 91,
    "category": "Feral Creatures",
    "subcategory": "Terraquatics",
    "name": "Mud Frog",
    "hp": "9,450",
    "staggerPoint": "160.0%",
    "commonDrop": "Strange Fluid",
    "rareDrop": "Mysterious Fluid",
    "firstChapter": 6,
    "chapters": [
      6
    ],
    "locations": [
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Chapter 6 Sunleth Waterscape-exclusive — spawns during RAIN weather in Rain-spotted Vale!"
  },
  {
    "id": "intel-092",
    "slot": 92,
    "category": "Feral Creatures",
    "subcategory": "Terraquatics",
    "name": "Ceratosaur",
    "hp": "35,100",
    "staggerPoint": "300.0%",
    "commonDrop": "Strange Fluid",
    "rareDrop": "Ineffable Fluid",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Oerba",
      "Ch. 11: Sulyya Springs"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-093",
    "slot": 93,
    "category": "Feral Creatures",
    "subcategory": "Terraquatics",
    "name": "Ceratoraptor",
    "hp": "70,200",
    "staggerPoint": "150.0%",
    "commonDrop": "Strange Fluid",
    "rareDrop": "Ineffable Fluid",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Sulyya Springs"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-094",
    "slot": 94,
    "category": "Feral Creatures",
    "subcategory": "Spooks",
    "name": "Gremlin",
    "hp": "896",
    "staggerPoint": "130.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Thickened Hide",
    "firstChapter": 4,
    "chapters": [
      4,
      6
    ],
    "locations": [
      "Ch. 4: The Vile Peaks",
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 6 (The Sunleth Waterscape). Scan with Libra before advancing."
  },
  {
    "id": "intel-095",
    "slot": 95,
    "category": "Feral Creatures",
    "subcategory": "Spooks",
    "name": "Garchimacera",
    "hp": "3,510",
    "staggerPoint": "120.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Thickened Hide",
    "firstChapter": 6,
    "chapters": [
      6
    ],
    "locations": [
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Chapter 6 Sunleth Waterscape-exclusive. Complete entry before Enki & Enlil."
  },
  {
    "id": "intel-096",
    "slot": 96,
    "category": "Feral Creatures",
    "subcategory": "Spooks",
    "name": "Imp",
    "hp": "5,880",
    "staggerPoint": "120.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Smooth Hide",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-097",
    "slot": 97,
    "category": "Feral Creatures",
    "subcategory": "Spooks",
    "name": "Ahriman",
    "hp": "15,120",
    "staggerPoint": "150.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Smooth Hide",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "PERMANENT MISSABLE (Ch. 10 Fifth Ark): Wait for an Imp to cast Conjure Ahriman, then scan before leaving Fifth Ark!"
  },
  {
    "id": "intel-098",
    "slot": 98,
    "category": "Feral Creatures",
    "subcategory": "Spooks",
    "name": "Leyak",
    "hp": "15,300",
    "staggerPoint": "150.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Smooth Hide",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-099",
    "slot": 99,
    "category": "Feral Creatures",
    "subcategory": "Spooks",
    "name": "Rangda",
    "hp": "27,000",
    "staggerPoint": "170.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Smooth Hide",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-100",
    "slot": 100,
    "category": "Feral Creatures",
    "subcategory": "Spooks",
    "name": "Adroa",
    "hp": "21,600",
    "staggerPoint": "110.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Supple Leather",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-101",
    "slot": 101,
    "category": "Feral Creatures",
    "subcategory": "Spooks",
    "name": "Verdelet",
    "hp": "38,880",
    "staggerPoint": "103.0%",
    "commonDrop": "Torn Leather",
    "rareDrop": "Supple Leather",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-102",
    "slot": 102,
    "category": "Feral Creatures",
    "subcategory": "Daemons",
    "name": "Incubus",
    "hp": "2,964",
    "staggerPoint": "130.0%",
    "commonDrop": "Shattered Bone",
    "rareDrop": "Sturdy Bone",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-103",
    "slot": 103,
    "category": "Feral Creatures",
    "subcategory": "Daemons",
    "name": "Succubus",
    "hp": "975",
    "staggerPoint": "130.0%",
    "commonDrop": "Shattered Bone",
    "rareDrop": "Sturdy Bone",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-104",
    "slot": 104,
    "category": "Feral Creatures",
    "subcategory": "Daemons",
    "name": "Skata'ne",
    "hp": "23,520",
    "staggerPoint": "150.0%",
    "commonDrop": "Shattered Bone",
    "rareDrop": "Sturdy Bone",
    "firstChapter": 10,
    "chapters": [
      10,
      11
    ],
    "locations": [
      "Ch. 10: The Fifth Ark",
      "Ch. 11: Mah'habara"
    ],
    "missable": false,
    "cutoffNote": "Appears in Ch. 10 Fifth Ark AND recoverable in Ch. 11 Mah’habara — Abandoned Dig (post-M30)!"
  },
  {
    "id": "intel-105",
    "slot": 105,
    "category": "Feral Creatures",
    "subcategory": "Daemons",
    "name": "Stikini",
    "hp": "16,800",
    "staggerPoint": "130.0%",
    "commonDrop": "Shattered Bone",
    "rareDrop": "Sturdy Bone",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-106",
    "slot": 106,
    "category": "Feral Creatures",
    "subcategory": "Daemons",
    "name": "Yaksha",
    "hp": "61,446",
    "staggerPoint": "280.0%",
    "commonDrop": "Shattered Bone",
    "rareDrop": "Ancient Bone",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-107",
    "slot": 107,
    "category": "Feral Creatures",
    "subcategory": "Daemons",
    "name": "Yakshini",
    "hp": "58,212",
    "staggerPoint": "150.0%",
    "commonDrop": "Shattered Bone",
    "rareDrop": "Ancient Bone",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-108",
    "slot": 108,
    "category": "Feral Creatures",
    "subcategory": "Daemons",
    "name": "Rakshasa",
    "hp": "162,000",
    "staggerPoint": "185.0%",
    "commonDrop": "Shattered Bone",
    "rareDrop": "Ancient Bone",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Vallis Media"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-109",
    "slot": 109,
    "category": "Feral Creatures",
    "subcategory": "Stalkers",
    "name": "Barbed Specter",
    "hp": "9,009",
    "staggerPoint": "210.0%",
    "commonDrop": "Molted Tail",
    "rareDrop": "Barbed Tail",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-110",
    "slot": 110,
    "category": "Feral Creatures",
    "subcategory": "Stalkers",
    "name": "Triffid",
    "hp": "56,160",
    "staggerPoint": "180.0%",
    "commonDrop": "Molted Tail",
    "rareDrop": "Diabolic Tail",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-111",
    "slot": 111,
    "category": "Feral Creatures",
    "subcategory": "Stalkers",
    "name": "Mushussu",
    "hp": "121,275",
    "staggerPoint": "185.0%",
    "commonDrop": "Molted Tail",
    "rareDrop": "Entrancing Tail",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-112",
    "slot": 112,
    "category": "Feral Creatures",
    "subcategory": "Armadillons",
    "name": "Scalebeast",
    "hp": "37,125",
    "staggerPoint": "115.0%",
    "commonDrop": "Segmented Carapace",
    "rareDrop": "Iron Shell",
    "firstChapter": 6,
    "chapters": [
      6
    ],
    "locations": [
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Chapter 6 Sunleth Waterscape-exclusive. Complete entry before Enki & Enlil."
  },
  {
    "id": "intel-113",
    "slot": 113,
    "category": "Feral Creatures",
    "subcategory": "Armadillons",
    "name": "Gurangatch",
    "hp": "242,550",
    "staggerPoint": "200.0%",
    "commonDrop": "Segmented Carapace",
    "rareDrop": "Regenerating Carapace",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower",
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-114",
    "slot": 114,
    "category": "Feral Creatures",
    "subcategory": "Armadillons",
    "name": "Navidon",
    "hp": "242,550",
    "staggerPoint": "125.0%",
    "commonDrop": "Segmented Carapace",
    "rareDrop": "Regenerating Carapace",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-115",
    "slot": 115,
    "category": "Feral Creatures",
    "subcategory": "Nudibranchs",
    "name": "Crawler",
    "hp": "2,363",
    "staggerPoint": "200.0%",
    "commonDrop": "Gummy Oil",
    "rareDrop": "Fragrant Oil",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-116",
    "slot": 116,
    "category": "Feral Creatures",
    "subcategory": "Nudibranchs",
    "name": "Noctilucale",
    "hp": "5,040",
    "staggerPoint": "500.0%",
    "commonDrop": "Gummy Oil",
    "rareDrop": "Fragrant Oil",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-117",
    "slot": 117,
    "category": "Feral Creatures",
    "subcategory": "Nudibranchs",
    "name": "Alraune",
    "hp": "18,000",
    "staggerPoint": "290.0%",
    "commonDrop": "Gummy Oil",
    "rareDrop": "Esoteric Oil",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Vallis Media",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-118",
    "slot": 118,
    "category": "Feral Creatures",
    "subcategory": "Nudibranchs",
    "name": "Rafflesia",
    "hp": "127,500",
    "staggerPoint": "350.0%",
    "commonDrop": "Gummy Oil",
    "rareDrop": "Esoteric Oil",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-119",
    "slot": 119,
    "category": "Feral Creatures",
    "subcategory": "Wyverns",
    "name": "Wyvern",
    "hp": "48,600",
    "staggerPoint": "200.0%",
    "commonDrop": "Severed Wing",
    "rareDrop": "Scaled Wing",
    "firstChapter": 6,
    "chapters": [
      6
    ],
    "locations": [
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Chapter 6 Sunleth Waterscape-exclusive — spawns during SUNNY weather in Rain-spotted Vale!"
  },
  {
    "id": "intel-120",
    "slot": 120,
    "category": "Feral Creatures",
    "subcategory": "Wyverns",
    "name": "Svarog",
    "hp": "226,800",
    "staggerPoint": "280.0%",
    "commonDrop": "Severed Wing",
    "rareDrop": "Scaled Wing",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-121",
    "slot": 121,
    "category": "Feral Creatures",
    "subcategory": "Wyverns",
    "name": "Amphisbaena",
    "hp": "360,000",
    "staggerPoint": "350.0%",
    "commonDrop": "Severed Wing",
    "rareDrop": "Abominable Wing",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: Taejin's Tower",
      "Ch. 11: The Archylte Steppe",
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-122",
    "slot": 122,
    "category": "Feral Creatures",
    "subcategory": "Wyverns",
    "name": "Zirnitra",
    "hp": "2,475,000",
    "staggerPoint": "180.0%",
    "commonDrop": "Severed Wing",
    "rareDrop": "Menacing Wings",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: Sulyya Springs",
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: The Faultwarrens",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-123",
    "slot": 123,
    "category": "Feral Creatures",
    "subcategory": "Woodwraiths",
    "name": "Enki",
    "hp": "75,600",
    "staggerPoint": "150.0%",
    "commonDrop": "Riptide Ring",
    "rareDrop": "None",
    "firstChapter": 6,
    "chapters": [
      6
    ],
    "locations": [
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 6 (The Sunleth Waterscape). Scan with Libra before advancing."
  },
  {
    "id": "intel-124",
    "slot": 124,
    "category": "Feral Creatures",
    "subcategory": "Woodwraiths",
    "name": "Enlil",
    "hp": "70,200",
    "staggerPoint": "150.0%",
    "commonDrop": "Fulmen Ring",
    "rareDrop": "None",
    "firstChapter": 6,
    "chapters": [
      6
    ],
    "locations": [
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 6 (The Sunleth Waterscape). Scan with Libra before advancing."
  },
  {
    "id": "intel-125",
    "slot": 125,
    "category": "Feral Creatures",
    "subcategory": "Woodwraiths",
    "name": "Bandersnatch",
    "hp": "254,250",
    "staggerPoint": "200.0%",
    "commonDrop": "Moonblossom Seed",
    "rareDrop": "Starblossom Seed",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Scan during the Tesseracts 4 duo fight or its optional rematch in Tesseracts 6 before the final statue."
  },
  {
    "id": "intel-126",
    "slot": 126,
    "category": "Feral Creatures",
    "subcategory": "Woodwraiths",
    "name": "Jabberwocky",
    "hp": "678,000",
    "staggerPoint": "300.0%",
    "commonDrop": "Moonblossom Seed",
    "rareDrop": "Starblossom Seed",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Scan during the Tesseracts 4 duo fight or its optional rematch in Tesseracts 6 before the final statue."
  },
  {
    "id": "intel-127",
    "slot": 127,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Adamantoise",
    "hp": "5,343,000",
    "staggerPoint": "500.0%",
    "commonDrop": "Platinum Ingot",
    "rareDrop": "Trapezohedron",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-128",
    "slot": 128,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Left Foreleg",
    "variantLabel": "Adamantoise",
    "hp": "356,200",
    "staggerPoint": "300.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 12: Eden - Leviathan Plaza"
    ],
    "missable": false,
    "cutoffNote": "Permanent postgame access in Eden (Leviathan Plaza) and Archylte Steppe."
  },
  {
    "id": "intel-129",
    "slot": 129,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Right Foreleg",
    "variantLabel": "Adamantoise",
    "hp": "356,200",
    "staggerPoint": "300.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 12: Eden - Leviathan Plaza"
    ],
    "missable": false,
    "cutoffNote": "Permanent postgame access in Eden (Leviathan Plaza) and Archylte Steppe."
  },
  {
    "id": "intel-130",
    "slot": 130,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Adamantortoise",
    "hp": "3,699,000",
    "staggerPoint": "250.0%",
    "commonDrop": "Platinum Ingot",
    "rareDrop": "Trapezohedron",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Sulyya Springs"
    ],
    "missable": false,
    "cutoffNote": "Even after Missions 56–62 evolve the Steppe, you can still fight Adamantortoise anytime in repeatable Mission 63."
  },
  {
    "id": "intel-131",
    "slot": 131,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Left Foreleg",
    "variantLabel": "Adamantortoise",
    "hp": "246,600",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe (and repeatable M63)"
    ],
    "missable": false,
    "cutoffNote": "Even after M56–62 Steppe Gui evolution, repeatable Mission 63 preserves Adamantortoise & both forelegs."
  },
  {
    "id": "intel-132",
    "slot": 132,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Right Foreleg",
    "variantLabel": "Adamantortoise",
    "hp": "246,600",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe (and repeatable M63)"
    ],
    "missable": false,
    "cutoffNote": "Even after M56–62 Steppe Gui evolution, repeatable Mission 63 preserves Adamantortoise & both forelegs."
  },
  {
    "id": "intel-133",
    "slot": 133,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Adamanchelid",
    "hp": "956,250",
    "staggerPoint": "450.0%",
    "commonDrop": "Gold Dust",
    "rareDrop": "Scarletite",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Even after Missions 56–62 evolve the Steppe, you can still fight Adamanchelid anytime in repeatable Mission 33."
  },
  {
    "id": "intel-134",
    "slot": 134,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Long Gui",
    "spoilerSafeName": "Post-Circle Super-Oretoise",
    "hp": "16,200,000",
    "staggerPoint": "700.0%",
    "commonDrop": "Platinum Ingot",
    "rareDrop": "Trapezohedron",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe (Post-M56–62 Evolution)"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-135",
    "slot": 135,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Left Foreleg",
    "variantLabel": "Long Gui",
    "hp": "1,080,000",
    "staggerPoint": "450.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe (Post-M56–62 Evolution)"
    ],
    "missable": false,
    "cutoffNote": "Permanent postgame superboss part on Archylte Steppe after completing all seven M56–62."
  },
  {
    "id": "intel-136",
    "slot": 136,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Right Foreleg",
    "variantLabel": "Long Gui",
    "hp": "1,080,000",
    "staggerPoint": "450.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe (Post-M56–62 Evolution)"
    ],
    "missable": false,
    "cutoffNote": "Permanent postgame superboss part on Archylte Steppe after completing all seven M56–62."
  },
  {
    "id": "intel-137",
    "slot": 137,
    "category": "Feral Creatures",
    "subcategory": "Oretoises",
    "name": "Shaolong Gui",
    "spoilerSafeName": "Post-Circle Rare Oretoise",
    "hp": "10,800,000",
    "staggerPoint": "500.0%",
    "commonDrop": "Gold Nugget",
    "rareDrop": "Dark Matter",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe (Post-M56–62 Evolution)"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-138",
    "slot": 138,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Flan",
    "hp": "28,800",
    "staggerPoint": "200.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Transparent Ooze",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: Vallis Media"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-139",
    "slot": 139,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Dire Flan",
    "hp": "169,200",
    "staggerPoint": "200.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Transparent Ooze",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: Vallis Media"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-140",
    "slot": 140,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Monstrous Flan",
    "hp": "247,500",
    "staggerPoint": "200.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Transparent Ooze",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-141",
    "slot": 141,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Rust Pudding",
    "hp": "46,800",
    "staggerPoint": "150.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Wonder Gel",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-142",
    "slot": 142,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Ferruginous Pudding",
    "hp": "93,600",
    "staggerPoint": "150.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Wonder Gel",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-143",
    "slot": 143,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Corrosive Custard",
    "hp": "263,250",
    "staggerPoint": "150.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Wonder Gel",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-144",
    "slot": 144,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Flandragora",
    "hp": "7,290",
    "staggerPoint": "150.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Vibrant Ooze",
    "firstChapter": 6,
    "chapters": [
      6
    ],
    "locations": [
      "Ch. 6: The Sunleth Waterscape"
    ],
    "missable": true,
    "cutoffNote": "Chapter 6 Sunleth Waterscape-exclusive. Complete entry before Enki & Enlil."
  },
  {
    "id": "intel-145",
    "slot": 145,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Hybrid Flora",
    "hp": "216,000",
    "staggerPoint": "190.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Vibrant Ooze",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-146",
    "slot": 146,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Phosphoric Ooze",
    "hp": "6,720",
    "staggerPoint": "200.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Vibrant Ooze",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-147",
    "slot": 147,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Alchemic Ooze",
    "hp": "67,200",
    "staggerPoint": "300.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Vibrant Ooze",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "PERMANENT MISSABLE (Ch. 10 Fifth Ark): Wait for Phosphoric Oozes to cast Merge into Alchemic Ooze, then scan before leaving Fifth Ark!"
  },
  {
    "id": "intel-148",
    "slot": 148,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Gelatitan",
    "hp": "679,140",
    "staggerPoint": "300.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Wonder Gel",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-149",
    "slot": 149,
    "category": "Feral Creatures",
    "subcategory": "Flan",
    "name": "Ectopudding",
    "hp": "133,200",
    "staggerPoint": "600.0%",
    "commonDrop": "Murky Ooze",
    "rareDrop": "Wonder Gel",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-150",
    "slot": 150,
    "category": "Feral Creatures",
    "subcategory": "Behemoths",
    "name": "Feral Behemoth",
    "hp": "23,625",
    "staggerPoint": "120.0%",
    "commonDrop": "Begrimed Claw",
    "rareDrop": "Turbojet",
    "firstChapter": 5,
    "chapters": [
      5
    ],
    "locations": [
      "Ch. 5: The Gapra Whitewood"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 5 (The Gapra Whitewood). Scan with Libra before advancing."
  },
  {
    "id": "intel-151",
    "slot": 151,
    "category": "Feral Creatures",
    "subcategory": "Behemoths",
    "name": "Greater Behemoth",
    "hp": "75,600",
    "staggerPoint": "500.0%",
    "commonDrop": "Begrimed Claw",
    "rareDrop": "Bestial Claw",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-152",
    "slot": 152,
    "category": "Feral Creatures",
    "subcategory": "Behemoths",
    "name": "Kaiser Behemoth",
    "hp": "196,560",
    "staggerPoint": "500.0%",
    "commonDrop": "Begrimed Claw",
    "rareDrop": "Hellish Talon",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-153",
    "slot": 153,
    "category": "Feral Creatures",
    "subcategory": "Behemoths",
    "name": "Behemoth King",
    "hp": "487,620",
    "staggerPoint": "650.0%",
    "commonDrop": "Begrimed Claw",
    "rareDrop": "Gargantuan Claw",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: Yaschas Massif",
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-154",
    "slot": 154,
    "category": "Feral Creatures",
    "subcategory": "Behemoths",
    "name": "Humbaba",
    "hp": "1,320,000",
    "staggerPoint": "700.0%",
    "commonDrop": "Begrimed Claw",
    "rareDrop": "Hellish Talon",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: The Faultwarrens",
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-155",
    "slot": 155,
    "category": "Feral Creatures",
    "subcategory": "Goblins",
    "name": "Goblin",
    "hp": "86,400",
    "staggerPoint": "250.0%",
    "commonDrop": "Fractured Horn",
    "rareDrop": "Fiendish Horn",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-156",
    "slot": 156,
    "category": "Feral Creatures",
    "subcategory": "Goblins",
    "name": "Goblin Chieftain",
    "hp": "216,000",
    "staggerPoint": "250.0%",
    "commonDrop": "Fractured Horn",
    "rareDrop": "Fiendish Horn",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower",
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-157",
    "slot": 157,
    "category": "Feral Creatures",
    "subcategory": "Goblins",
    "name": "Munchkin",
    "hp": "25,920",
    "staggerPoint": "250.0%",
    "commonDrop": "Fractured Horn",
    "rareDrop": "Spined Horn",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-158",
    "slot": 158,
    "category": "Feral Creatures",
    "subcategory": "Goblins",
    "name": "Munchkin Maestro",
    "hp": "90,720",
    "staggerPoint": "250.0%",
    "commonDrop": "Fractured Horn",
    "rareDrop": "Spined Horn",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-159",
    "slot": 159,
    "category": "Feral Creatures",
    "subcategory": "Goblins",
    "name": "Borgbear",
    "hp": "396,000",
    "staggerPoint": "140.0%",
    "commonDrop": "Fractured Horn",
    "rareDrop": "Infernal Horn",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-160",
    "slot": 160,
    "category": "Feral Creatures",
    "subcategory": "Goblins",
    "name": "Borgbear Hero",
    "hp": "792,000",
    "staggerPoint": "200.0%",
    "commonDrop": "Fractured Horn",
    "rareDrop": "Infernal Horn",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-161",
    "slot": 161,
    "category": "Feral Creatures",
    "subcategory": "Sahagin",
    "name": "Sahagin",
    "hp": "64,800",
    "staggerPoint": "220.0%",
    "commonDrop": "Moistened Scale",
    "rareDrop": "Seapetal Scale",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: Vallis Media"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-162",
    "slot": 162,
    "category": "Feral Creatures",
    "subcategory": "Sahagin",
    "name": "Dagonite",
    "hp": "203,400",
    "staggerPoint": "200.0%",
    "commonDrop": "Moistened Scale",
    "rareDrop": "Seaking's Beard",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Defeat Dagonite on the early platforms or finish its Intel in Tesseracts 5 before examining the Wladislaus statue."
  },
  {
    "id": "intel-163",
    "slot": 163,
    "category": "Feral Creatures",
    "subcategory": "Sahagin",
    "name": "Orobon",
    "hp": "257,400",
    "staggerPoint": "125.0%",
    "commonDrop": "Moistened Scale",
    "rareDrop": "Abyssal Scale",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: Sulyya Springs",
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-164",
    "slot": 164,
    "category": "Feral Creatures",
    "subcategory": "Ochu",
    "name": "Ochu",
    "hp": "892,500",
    "staggerPoint": "888.0%",
    "commonDrop": "Chocobo Tail Feather",
    "rareDrop": "Sunpetal",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-165",
    "slot": 165,
    "category": "Feral Creatures",
    "subcategory": "Ochu",
    "name": "Microchu",
    "hp": "114,750",
    "staggerPoint": "444.0%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Gloomstalk",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-166",
    "slot": 166,
    "category": "Feral Creatures",
    "subcategory": "Ochu",
    "name": "Neochu",
    "hp": "2,625,000",
    "staggerPoint": "888.0%",
    "commonDrop": "Chocobo Tail Feather",
    "rareDrop": "Sunpetal",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Oerba",
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-167",
    "slot": 167,
    "category": "Feral Creatures",
    "subcategory": "Ochu",
    "name": "Picochu",
    "hp": "262,500",
    "staggerPoint": "444.0%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Gloomstalk",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe & Faultwarrens (M45 / M55)"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-168",
    "slot": 168,
    "category": "Feral Creatures",
    "subcategory": "Cactuars",
    "name": "Cactuar",
    "hp": "777,777",
    "staggerPoint": "777.0%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Cactuar Doll",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-169",
    "slot": 169,
    "category": "Feral Creatures",
    "subcategory": "Cactuars",
    "name": "Giant Cactuar",
    "hp": "777,777",
    "staggerPoint": "777.0%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Cactuar Doll",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-170",
    "slot": 170,
    "category": "Feral Creatures",
    "subcategory": "Cactuars",
    "name": "Cactuar Prime",
    "hp": "777,777",
    "staggerPoint": "777.0%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Cactuar Doll",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-171",
    "slot": 171,
    "category": "Feral Creatures",
    "subcategory": "Cactuars",
    "name": "Flowering Cactuar",
    "hp": "123,750",
    "staggerPoint": "111.0%",
    "commonDrop": "Chocobo Tail Feather",
    "rareDrop": "Ribbon",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-172",
    "slot": 172,
    "category": "Feral Creatures",
    "subcategory": "Cactuars",
    "name": "Gigantuar",
    "hp": "1,111,111",
    "staggerPoint": "777.0%",
    "commonDrop": "Chocobo Tail Feather",
    "rareDrop": "Cactuar Doll",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-173",
    "slot": 173,
    "category": "Feral Creatures",
    "subcategory": "Tonberries",
    "name": "Tonberry",
    "hp": "742,500",
    "staggerPoint": "666.0%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Tonberry Figurine",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe",
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-174",
    "slot": 174,
    "category": "Pulse Automata",
    "subcategory": "Pulsework Soldiers",
    "name": "Pulsework Soldier",
    "hp": "7,410",
    "staggerPoint": "150.0%",
    "commonDrop": "Spark Plug",
    "rareDrop": "Passive Detector",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-175",
    "slot": 175,
    "category": "Pulse Automata",
    "subcategory": "Pulsework Soldiers",
    "name": "Pulsework Knight",
    "hp": "25,200",
    "staggerPoint": "130.0%",
    "commonDrop": "Spark Plug",
    "rareDrop": "Radial Bearing",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-176",
    "slot": 176,
    "category": "Pulse Automata",
    "subcategory": "Pulsework Soldiers",
    "name": "Pulsework Gladiator",
    "hp": "36,221",
    "staggerPoint": "145.0%",
    "commonDrop": "Spark Plug",
    "rareDrop": "Thrust Bearing",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-177",
    "slot": 177,
    "category": "Pulse Automata",
    "subcategory": "Pulsework Soldiers",
    "name": "Pulsework Centurion",
    "hp": "39,780",
    "staggerPoint": "300.0%",
    "commonDrop": "Spark Plug",
    "rareDrop": "Active Detector",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-178",
    "slot": 178,
    "category": "Pulse Automata",
    "subcategory": "Pulsework Soldiers",
    "name": "Pulsework Champion",
    "hp": "187,500",
    "staggerPoint": "110.0%",
    "commonDrop": "Spark Plug",
    "rareDrop": "Thrust Bearing",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-179",
    "slot": 179,
    "category": "Pulse Automata",
    "subcategory": "Combat Engineers",
    "name": "Boxed Phalanx",
    "hp": "94,770",
    "staggerPoint": "300.0%",
    "commonDrop": "Analog Circuit",
    "rareDrop": "Needle Valve",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-180",
    "slot": 180,
    "category": "Pulse Automata",
    "subcategory": "Combat Engineers",
    "name": "Hoplite",
    "hp": "33,638",
    "staggerPoint": "270.0%",
    "commonDrop": "Analog Circuit",
    "rareDrop": "Solenoid",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-181",
    "slot": 181,
    "category": "Pulse Automata",
    "subcategory": "Combat Engineers",
    "name": "Ambling Bellows",
    "hp": "270,000",
    "staggerPoint": "400.0%",
    "commonDrop": "Analog Circuit",
    "rareDrop": "Butterfly Valve",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: Taejin's Tower",
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-182",
    "slot": 182,
    "category": "Pulse Automata",
    "subcategory": "Combat Engineers",
    "name": "Cryptos",
    "hp": "17,700",
    "staggerPoint": "300.0%",
    "commonDrop": "Analog Circuit",
    "rareDrop": "Solenoid",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower — Second Tier (M22)"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-183",
    "slot": 183,
    "category": "Pulse Automata",
    "subcategory": "Centaurions",
    "name": "Berserker",
    "hp": "142,800",
    "staggerPoint": "150.0%",
    "commonDrop": "Transformer",
    "rareDrop": "Amplifier",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-184",
    "slot": 184,
    "category": "Pulse Automata",
    "subcategory": "Centaurions",
    "name": "Centaurion Blade",
    "variantLabel": "Berserker (Ch. 10)",
    "hp": "20,008",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "PERMANENT MISSABLE: Let a Berserker cast Forge Blade in The Fifth Ark and scan the summoned Centaurion Blade BEFORE leaving Ch. 10. Ch. 13’s Immortal Blade is a SEPARATE entry."
  },
  {
    "id": "intel-185",
    "slot": 185,
    "category": "Pulse Automata",
    "subcategory": "Centaurions",
    "name": "Tyrant",
    "hp": "792,000",
    "staggerPoint": "150.0%",
    "commonDrop": "Transformer",
    "rareDrop": "Amplifier",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: Taejin's Tower",
      "Ch. 11: The Faultwarrens",
      "Ch. 12: Eden — Siren Park or Edenhall"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-186",
    "slot": 186,
    "category": "Pulse Automata",
    "subcategory": "Centaurions",
    "name": "Centaurion Blade",
    "variantLabel": "Tyrant (Ch. 11–12 / M49)",
    "hp": "202,400",
    "staggerPoint": "130.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: Mah'habara / Taejin's Tower / Faultwarrens (M49)",
      "Ch. 12: Eden — Siren Park or Edenhall"
    ],
    "missable": false,
    "cutoffNote": "Recoverable in postgame via repeatable Mission 49 (Tyrant) in Faultwarrens."
  },
  {
    "id": "intel-187",
    "slot": 187,
    "category": "Pulse Automata",
    "subcategory": "Centaurions",
    "name": "Immortal",
    "hp": "1,695,000",
    "staggerPoint": "200.0%",
    "commonDrop": "Transformer",
    "rareDrop": "Carburetor",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Complete in Chapter 13 Tesseracts Section 5 (and let it Forge Blade!) before the Wladislaus transfer."
  },
  {
    "id": "intel-188",
    "slot": 188,
    "category": "Pulse Automata",
    "subcategory": "Centaurions",
    "name": "Centaurion Blade",
    "variantLabel": "Immortal (Ch. 13)",
    "hp": "169,500",
    "staggerPoint": "300.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle — The Tesseracts"
    ],
    "missable": true,
    "cutoffNote": "Leave Immortal alive until it uses Forge Blade, then finish the Blade’s Intel before ending the battle. The opportunity ends before examining the Wladislaus statue in Tesseracts 5."
  },
  {
    "id": "intel-189",
    "slot": 189,
    "category": "Pulse Automata",
    "subcategory": "Bombs",
    "name": "Bomb",
    "hp": "1,248",
    "staggerPoint": "130.0%",
    "commonDrop": "Bomb Ashes",
    "rareDrop": "Bomb Fragment",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-190",
    "slot": 190,
    "category": "Pulse Automata",
    "subcategory": "Bombs",
    "name": "Circuitron",
    "hp": "5,040",
    "staggerPoint": "150.0%",
    "commonDrop": "Bomb Ashes",
    "rareDrop": "Bomb Shell",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-191",
    "slot": 191,
    "category": "Pulse Automata",
    "subcategory": "Bombs",
    "name": "Cryohedron",
    "hp": "35,100",
    "staggerPoint": "250.0%",
    "commonDrop": "Bomb Ashes",
    "rareDrop": "Bomb Core",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-192",
    "slot": 192,
    "category": "Pulse Automata",
    "subcategory": "Armaments",
    "name": "Dreadnought",
    "hp": "44,850",
    "staggerPoint": "200.0%",
    "commonDrop": "Omni-kit",
    "rareDrop": "None",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-193",
    "slot": 193,
    "category": "Pulse Automata",
    "subcategory": "Armaments",
    "name": "Juggernaut",
    "hp": "1,584,000",
    "staggerPoint": "200.0%",
    "commonDrop": "Tungsten Tube",
    "rareDrop": "Particle Accelerator",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: Oerba",
      "Ch. 11: Taejin's Tower",
      "Ch. 12: Eden"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-194",
    "slot": 194,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Ghoul",
    "hp": "330",
    "staggerPoint": "110.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Frustration",
    "firstChapter": 2,
    "chapters": [
      2,
      3
    ],
    "locations": [
      "Ch. 2: The Pulse Vestige",
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last chance in early Chapter 3 (Lake Bresha) — defeat packs until the white Bestiary checkmark appears before advancing."
  },
  {
    "id": "intel-195",
    "slot": 195,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Ghast",
    "hp": "900",
    "staggerPoint": "120.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Frustration",
    "firstChapter": 2,
    "chapters": [
      2,
      3
    ],
    "locations": [
      "Ch. 2: The Pulse Vestige",
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last chance in early Chapter 3 (Lake Bresha) — defeat packs until the white Bestiary checkmark appears before advancing."
  },
  {
    "id": "intel-196",
    "slot": 196,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Strigoi",
    "hp": "363,825",
    "staggerPoint": "350.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Frustration",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-197",
    "slot": 197,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Taxim",
    "hp": "237,600",
    "staggerPoint": "125.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Remorse",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Oerba",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-198",
    "slot": 198,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Vampire",
    "hp": "349,272",
    "staggerPoint": "255.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Woe",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: Yaschas Massif / Taejin's Tower / Oerba",
      "Ch. 12: Eden - Siren Park"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-199",
    "slot": 199,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Sacrifice",
    "hp": "452,000",
    "staggerPoint": "300.0%",
    "commonDrop": "Perfume",
    "rareDrop": "Scarletite",
    "firstChapter": 12,
    "chapters": [
      12,
      13
    ],
    "locations": [
      "Ch. 12: Eden",
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-200",
    "slot": 200,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Wight",
    "hp": "270",
    "staggerPoint": "110.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Frustration",
    "firstChapter": 2,
    "chapters": [
      2,
      3
    ],
    "locations": [
      "Ch. 2: The Pulse Vestige",
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last chance in early Chapter 3 (Lake Bresha) — defeat packs until the white Bestiary checkmark appears before advancing."
  },
  {
    "id": "intel-201",
    "slot": 201,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Pijavica",
    "hp": "236,250",
    "staggerPoint": "280.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Frustration",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe — Haerii Archaeopolis"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-202",
    "slot": 202,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Nelapsi",
    "hp": "86,400",
    "staggerPoint": "150.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Remorse",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-203",
    "slot": 203,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Varcolaci",
    "hp": "40,425",
    "staggerPoint": "180.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Woe",
    "firstChapter": 11,
    "chapters": [
      11,
      12
    ],
    "locations": [
      "Ch. 11: Yaschas Massif / Taejin's Tower / Oerba",
      "Ch. 12: Eden - Grand Prix Circuit and Ramuh Interchange"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-204",
    "slot": 204,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Edimmu",
    "hp": "116,640",
    "staggerPoint": "300.0%",
    "commonDrop": "Whistlewind Scarf",
    "rareDrop": "Nimbletoe Boots",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-205",
    "slot": 205,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Chonchon",
    "hp": "16,979",
    "staggerPoint": "350.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Woe",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Oerba",
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-206",
    "slot": 206,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Penanggalan",
    "hp": "252,252",
    "staggerPoint": "230.0%",
    "commonDrop": "Whistlewind Scarf",
    "rareDrop": "Nimbletoe Boots",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-207",
    "slot": 207,
    "category": "Cie'th",
    "subcategory": "Unusual Cie'th",
    "name": "Vetala",
    "hp": "480,249",
    "staggerPoint": "200.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Remorse",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: Oerba",
      "Ch. 11: Taejin's Tower",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-208",
    "slot": 208,
    "category": "Cie'th",
    "subcategory": "Unusual Cie'th",
    "name": "Raktavija",
    "hp": "2,062,500",
    "staggerPoint": "130.0%",
    "commonDrop": "Shaman's Mark",
    "rareDrop": "Rune Bracelet",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-209",
    "slot": 209,
    "category": "Cie'th",
    "subcategory": "Unusual Cie'th",
    "name": "Seeker",
    "hp": "34,175",
    "staggerPoint": "260.0%",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Remorse",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Oerba"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-210",
    "slot": 210,
    "category": "Cie'th",
    "subcategory": "The Undying",
    "name": "Mithridates",
    "hp": "1,587,600",
    "staggerPoint": "500.0%",
    "commonDrop": "Tetradic Crown",
    "rareDrop": "Tetradic Tiara",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-211",
    "slot": 211,
    "category": "Cie'th",
    "subcategory": "The Undying",
    "name": "Bituitus",
    "hp": "324,000",
    "staggerPoint": "380.0%",
    "commonDrop": "Tetradic Crown",
    "rareDrop": "Tetradic Tiara",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-212",
    "slot": 212,
    "category": "Cie'th",
    "subcategory": "The Undying",
    "name": "Geiseric",
    "hp": "702,000",
    "staggerPoint": "200.0%",
    "commonDrop": "Brawler's Wristband",
    "rareDrop": "Black Belt",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-213",
    "slot": 213,
    "category": "Cie'th",
    "subcategory": "The Undying",
    "name": "Syphax",
    "hp": "2,024,000",
    "staggerPoint": "200.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara",
      "Ch. 11: The Archylte Steppe"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-214",
    "slot": 214,
    "category": "Cie'th",
    "subcategory": "The Undying",
    "name": "Numidia",
    "hp": "17,600",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara — Abandoned Dig (M30)"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-215",
    "slot": 215,
    "category": "Cie'th",
    "subcategory": "The Undying",
    "name": "Attacus",
    "spoilerSafeName": "Mission 51 Secret Mark",
    "hp": "9,135,000",
    "staggerPoint": "—",
    "commonDrop": "Zealot's Amulet",
    "rareDrop": "Battle Talisman",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: The Faultwarrens"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-216",
    "slot": 216,
    "category": "Cie'th",
    "subcategory": "The Undying",
    "name": "Wladislaus",
    "spoilerSafeName": "Tesseract Knight Mini-Boss",
    "hp": "734,500",
    "staggerPoint": "—",
    "commonDrop": "Cie'th Tear",
    "rareDrop": "Tear of Woe",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle"
    ],
    "missable": true,
    "cutoffNote": "Multiple encounters in Chapter 13; the last opportunity is before examining the final Tesseracts statue, not the later Narthex portal."
  },
  {
    "id": "intel-217",
    "slot": 217,
    "category": "Cie'th",
    "subcategory": "The Undying",
    "name": "Vercingetorix",
    "spoilerSafeName": "Mission 64 Superboss",
    "hp": "15,840,000",
    "staggerPoint": "300.0%",
    "commonDrop": "Twenty-sided Die",
    "rareDrop": "Ribbon",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Oerba",
      "Ch. 11: Yaschas Massif"
    ],
    "missable": false,
    "cutoffNote": "Accessible in postgame (Gran Pulse, repeatable Cie’th Missions, or Chapter 13 return portals)."
  },
  {
    "id": "intel-218",
    "slot": 218,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Anima",
    "spoilerSafeName": "Chapter 2 Sanctum Boss",
    "hp": "3,300",
    "staggerPoint": "300.0%",
    "commonDrop": "Doctor's Code",
    "rareDrop": "None",
    "firstChapter": 2,
    "chapters": [
      2
    ],
    "locations": [
      "Ch. 2: The Pulse Vestige"
    ],
    "missable": true,
    "cutoffNote": "Chapter 2 boss cutoff — destroy both Manipulators before finishing the core so all three Bestiary entries fill in."
  },
  {
    "id": "intel-219",
    "slot": 219,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Right Manipulator",
    "spoilerSafeName": "Chapter 2 Boss — Right Part",
    "hp": "300",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 2,
    "chapters": [
      2
    ],
    "locations": [
      "Ch. 2: The Pulse Vestige"
    ],
    "missable": true,
    "cutoffNote": "Chapter 2 boss cutoff — destroy both Manipulators before finishing the core so all three Bestiary entries fill in."
  },
  {
    "id": "intel-220",
    "slot": 220,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Left Manipulator",
    "spoilerSafeName": "Chapter 2 Boss — Left Part",
    "hp": "300",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 2,
    "chapters": [
      2
    ],
    "locations": [
      "Ch. 2: The Pulse Vestige"
    ],
    "missable": true,
    "cutoffNote": "Chapter 2 boss cutoff — destroy both Manipulators before finishing the core so all three Bestiary entries fill in."
  },
  {
    "id": "intel-221",
    "slot": 221,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Dahaka",
    "spoilerSafeName": "Chapter 11 Tower Apex Boss",
    "hp": "2,314,800",
    "staggerPoint": "320.0%",
    "commonDrop": "Tetradic Tiara",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Taejin's Tower"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 11 (Taejin's Tower). Scan with Libra before advancing."
  },
  {
    "id": "intel-222",
    "slot": 222,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Barthandelus",
    "variantLabel": "1st Fight (Ch. 9)",
    "spoilerSafeName": "Chapter 9 Story Boss",
    "hp": "462,000",
    "staggerPoint": "—",
    "commonDrop": "Entite Ring",
    "rareDrop": "None",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia — Bridge Access"
    ],
    "missable": true,
    "cutoffNote": "Chapter 9 finale boss. Scan the main body AND all 4 Pauldron/Ailette parts with Libra/Librascope."
  },
  {
    "id": "intel-223",
    "slot": 223,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Right Pauldron",
    "spoilerSafeName": "Chapter 9 Boss — Right Pauldron",
    "hp": "50,400",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-224",
    "slot": 224,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Right Ailette",
    "spoilerSafeName": "Chapter 9 Boss — Right Ailette",
    "hp": "50,400",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-225",
    "slot": 225,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Left Pauldron",
    "spoilerSafeName": "Chapter 9 Boss — Left Pauldron",
    "hp": "50,400",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-226",
    "slot": 226,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Left Ailette",
    "spoilerSafeName": "Chapter 9 Boss — Left Ailette",
    "hp": "50,400",
    "staggerPoint": "150.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 9,
    "chapters": [
      9
    ],
    "locations": [
      "Ch. 9: The Palamecia"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 9 (The Palamecia). Scan with Libra before advancing."
  },
  {
    "id": "intel-227",
    "slot": 227,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Barthandelus",
    "variantLabel": "2nd Fight (Ch. 11)",
    "spoilerSafeName": "Chapter 11 Village Finale Boss",
    "hp": "3,307,500",
    "staggerPoint": "200.0%",
    "commonDrop": "Goddess's Favor",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Oerba — Rust-eaten Bridge"
    ],
    "missable": true,
    "cutoffNote": "Chapter 11 finale boss (drops Goddess’s Favor & unlocks Analect XII + Crystarium Stage 9). Scan with Libra."
  },
  {
    "id": "intel-228",
    "slot": 228,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Barthandelus",
    "variantLabel": "3rd Fight (Ch. 13)",
    "spoilerSafeName": "Chapter 13 Finale Boss (Phase 1)",
    "hp": "5,227,500",
    "staggerPoint": "250.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle — The Narthex"
    ],
    "missable": false,
    "cutoffNote": "Replayable from any post-clear save via The Narthex."
  },
  {
    "id": "intel-229",
    "slot": 229,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Orphan",
    "variantLabel": "Form 1 (Ch. 13)",
    "spoilerSafeName": "Final Boss — Form 1",
    "hp": "6,780,000",
    "staggerPoint": "400.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle — The Narthex"
    ],
    "missable": false,
    "cutoffNote": "Replayable from any post-clear save via The Narthex. Cast Libra/Librascope manually."
  },
  {
    "id": "intel-230",
    "slot": 230,
    "category": "Others",
    "subcategory": "Fal'Cie",
    "name": "Orphan",
    "variantLabel": "Form 2 (Ch. 13)",
    "spoilerSafeName": "Final Boss — Form 2",
    "hp": "3,390,000",
    "staggerPoint": "500.0%",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 13,
    "chapters": [
      13
    ],
    "locations": [
      "Ch. 13: Orphan's Cradle — The Narthex"
    ],
    "missable": false,
    "cutoffNote": "Replayable from any post-clear save via The Narthex. Scan manually rather than assuming victory auto-completes it."
  },
  {
    "id": "intel-231",
    "slot": 231,
    "category": "Others",
    "subcategory": "L'Cie",
    "name": "Cid Raines",
    "spoilerSafeName": "Chapter 10 Story Boss",
    "hp": "226,800",
    "staggerPoint": "300.0%",
    "commonDrop": "Tetradic Crown",
    "rareDrop": "None",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  },
  {
    "id": "intel-232",
    "slot": 232,
    "category": "Others",
    "subcategory": "Eidolons",
    "name": "Odin",
    "spoilerSafeName": "Chapter 4 Eidolon Boss",
    "hp": "—",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 4,
    "chapters": [
      4
    ],
    "locations": [
      "Ch. 4: The Vile Peaks"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 4 (The Vile Peaks). Scan with Libra before advancing."
  },
  {
    "id": "intel-233",
    "slot": 233,
    "category": "Others",
    "subcategory": "Eidolons",
    "name": "Stiria",
    "spoilerSafeName": "Chapter 3 Eidolon Boss (B)",
    "hp": "—",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last chance in Chapter 3 (Lake Bresha). Winning Snow’s trial fills in this Bestiary entry automatically."
  },
  {
    "id": "intel-234",
    "slot": 234,
    "category": "Others",
    "subcategory": "Eidolons",
    "name": "Nix",
    "spoilerSafeName": "Chapter 3 Eidolon Boss (A)",
    "hp": "—",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 3,
    "chapters": [
      3
    ],
    "locations": [
      "Ch. 3: Lake Bresha"
    ],
    "missable": true,
    "cutoffNote": "Last chance in Chapter 3 (Lake Bresha). Winning Snow’s trial fills in this Bestiary entry automatically."
  },
  {
    "id": "intel-235",
    "slot": 235,
    "category": "Others",
    "subcategory": "Eidolons",
    "name": "Brynhildr",
    "spoilerSafeName": "Chapter 8 Eidolon Boss",
    "hp": "—",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 8,
    "chapters": [
      8
    ],
    "locations": [
      "Ch. 8: Nautilus"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 8 (Nautilus). Scan with Libra before advancing."
  },
  {
    "id": "intel-236",
    "slot": 236,
    "category": "Others",
    "subcategory": "Eidolons",
    "name": "Alexander",
    "spoilerSafeName": "Chapter 11 Vallis Media Eidolon Boss",
    "hp": "—",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Vallis Media — Atzilut's Tears"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 11 (Vallis Media — Atzilut's Tears). Scan with Libra before advancing."
  },
  {
    "id": "intel-237",
    "slot": 237,
    "category": "Others",
    "subcategory": "Eidolons",
    "name": "Hecatoncheir",
    "spoilerSafeName": "Chapter 11 Subterra Eidolon Boss",
    "hp": "—",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 11,
    "chapters": [
      11
    ],
    "locations": [
      "Ch. 11: Mah'habara"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 11 (Mah'habara). Scan with Libra before advancing."
  },
  {
    "id": "intel-238",
    "slot": 238,
    "category": "Others",
    "subcategory": "Eidolons",
    "name": "Bahamut",
    "spoilerSafeName": "Chapter 10 Eidolon Boss",
    "hp": "—",
    "staggerPoint": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "firstChapter": 10,
    "chapters": [
      10
    ],
    "locations": [
      "Ch. 10: The Fifth Ark"
    ],
    "missable": true,
    "cutoffNote": "Last opportunity in Chapter 10 (The Fifth Ark). Scan with Libra before advancing."
  }
];

export const ENEMY_INTEL_CATEGORIES = [
  'Soldiers',
  'Militarized Units',
  'Feral Creatures',
  'Pulse Automata',
  "Cie'th",
  'Others',
] as const;

export const ANALECTS: AnalectEntry[] = [
  {
    "id": "analect-01",
    "numeral": "I",
    "title": "The Vanished Gods",
    "acquisition": "Mission 03 — Massif Contamination (First clear; repeatable)",
    "linkedMissionNumber": 3,
    "missable": false
  },
  {
    "id": "analect-02",
    "numeral": "II",
    "title": "Lindzei’s Nest",
    "acquisition": "Mission 10 — Hollow Hope (First clear; repeatable)",
    "linkedMissionNumber": 10,
    "missable": false
  },
  {
    "id": "analect-03",
    "numeral": "III",
    "title": "The Chosen",
    "acquisition": "Mission 33 — A Parent’s Pledge (First clear; repeatable)",
    "linkedMissionNumber": 33,
    "missable": false
  },
  {
    "id": "analect-04",
    "numeral": "IV",
    "title": "The Heavenly Deceit",
    "acquisition": "Mission 28 — Faded Glory (First clear; repeatable)",
    "linkedMissionNumber": 28,
    "missable": false
  },
  {
    "id": "analect-05",
    "numeral": "V",
    "title": "The Age of Fading Glory",
    "acquisition": "Mission 06 — No Place Like Home (First clear; repeatable)",
    "linkedMissionNumber": 6,
    "missable": false
  },
  {
    "id": "analect-06",
    "numeral": "VI",
    "title": "The Age of Ruin",
    "acquisition": "Mission 57 — What’s Yours Is Brine (First clear; repeatable)",
    "linkedMissionNumber": 57,
    "missable": false
  },
  {
    "id": "analect-07",
    "numeral": "VII",
    "title": "Hallowed Pulse",
    "acquisition": "Mission 18 — So Close, Yet So Far (First clear; repeatable)",
    "linkedMissionNumber": 18,
    "missable": false
  },
  {
    "id": "analect-08",
    "numeral": "VIII",
    "title": "Fell Lindzei",
    "acquisition": "Mission 55 — Can’t We All Just Get Along? (First clear; repeatable)",
    "linkedMissionNumber": 55,
    "missable": false
  },
  {
    "id": "analect-09",
    "numeral": "IX",
    "title": "Her Providence",
    "acquisition": "Mission 58 — The Culler of Many (First clear; repeatable)",
    "linkedMissionNumber": 58,
    "missable": false
  },
  {
    "id": "analect-10",
    "numeral": "X",
    "title": "The Menace Beyond",
    "acquisition": "Mission 56 — A Toothy Grin (First clear; repeatable)",
    "linkedMissionNumber": 56,
    "missable": false
  },
  {
    "id": "analect-11",
    "numeral": "XI",
    "title": "Hypothesis of the Hunt",
    "acquisition": "Mission 63 — Crushed by Doubt (First clear; repeatable)",
    "linkedMissionNumber": 63,
    "missable": false
  },
  {
    "id": "analect-12",
    "numeral": "XII",
    "title": "The Door of Souls",
    "acquisition": "Mandatory Story Victory: Defeat the Chapter 11 Terminus Village Finale Boss (NOT a Cie’th Mission reward)",
    "spoilerAcquisition": "Mandatory Story Victory: Defeat Barthandelus in Oerba (Chapter 11)",
    "missable": false
  },
  {
    "id": "analect-13",
    "numeral": "XIII",
    "title": "Fabula Nova Crystallis",
    "acquisition": "Mission 64 — The Doomherald (First clear; repeatable)",
    "linkedMissionNumber": 64,
    "missable": false
  }
];

export const ALL_ENEMY_INTEL_IDS: string[] = ENEMY_INTEL.map((e) => e.id);
export const ALL_ANALECT_IDS: string[] = ANALECTS.map((a) => a.id);
