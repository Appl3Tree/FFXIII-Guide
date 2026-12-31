// Complete FFXIII Weapons, Accessories, Upgrade Components, Consumables/Shrouds, Key Items & Retail Network Shops Encyclopedia
// Verified against Gamer Corner FFXIII tables (weapons, accessories, components, items, key-items, shops), GameFAQs (#78046, #80345, #59246), Jegged.com, Piggyback Official Guide, and Final Fantasy Wiki.

import { MISSION_64_DROP_RATES } from './missions';

export interface Ff13ShopListing {
  shop: string;
  price: string;
  chapter: string;
  notes?: string;
}

export interface Ff13EnemyDropLink {
  enemyId: string;
  enemyName: string;
  slot: 'Common' | 'Rare';
  rate?: string;
}

export interface Ff13WeaponCatalogEntry {
  id: string;
  name: string;
  character: string;
  ability: string;
  strength: string;
  magic: string;
  synthesisGroup: string;
  price: string;
  sellValue: string;
  rank: string;
  upgradeCost: string;
  maxLevel: string;
  masterExp: string;
  upgradesTo: string;
  catalyst: string;
  firstChapter: string;
  shops?: Ff13ShopListing[];
}

export interface Ff13AccessoryCatalogEntry {
  id: string;
  name: string;
  ability: string;
  bonus: string;
  synthesisGroup: string;
  price: string;
  sellValue: string;
  rank: string;
  upgradeCost: string;
  maxLevel: string;
  masterExp: string;
  upgradesTo: string;
  catalyst: string;
  firstChapter: string;
  shops?: Ff13ShopListing[];
  droppedBy?: Ff13EnemyDropLink[];
}

export interface Ff13ComponentCatalogEntry {
  id: string;
  name: string;
  type: string;
  baseExp: string;
  rank: string;
  multiplier: string;
  price: string;
  sellValue: string;
  expPerGil: string;
  multPerGil: string;
  firstChapter: string;
  sellForGil?: boolean;
  shops?: Ff13ShopListing[];
  droppedBy?: Ff13EnemyDropLink[];
}

export interface Ff13ItemCatalogEntry {
  id: string;
  name: string;
  type: string;
  price: string;
  sellValue: string;
  cureStatus: string;
  firstChapter: string;
  effect: string;
  shops?: Ff13ShopListing[];
  droppedBy?: Ff13EnemyDropLink[];
}

export interface Ff13KeyItemCatalogEntry {
  id: string;
  name: string;
  type: 'Story' | 'Upgrade' | 'Eidolith' | 'Retail Network' | 'Exploration' | 'Sidequest';
  chapter: string;
  howToObtain: string;
  purpose: string;
}

export interface Ff13RetailShopEntry {
  id: string;
  name: string;
  unlockHow: string;
  stock: { item: string; price: string; chapter: string; notes?: string }[];
}

export const FF13_WEAPONS_CATALOG: Ff13WeaponCatalogEntry[] = [
  {
    "id": "ff13-wpn-blazefire-saber-001",
    "name": "Blazefire Saber",
    "character": "Lightning",
    "ability": "—",
    "strength": "15-115",
    "magic": "15-115",
    "synthesisGroup": "Physical Wall",
    "price": "2,000 gil",
    "sellValue": "1,000 gil",
    "rank": "3",
    "upgradeCost": "300+57/lv",
    "maxLevel": "25",
    "masterExp": "24,600",
    "upgradesTo": "Flamberge Lv.10",
    "catalyst": "Perovskite",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "2,000 gil",
        "chapter": "4"
      }
    ]
  },
  {
    "id": "ff13-wpn-flamberge-002",
    "name": "Flamberge",
    "character": "Lightning",
    "ability": "—",
    "strength": "68-323",
    "magic": "68-323",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "6,196 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Omega Weapon Lv.47",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-omega-weapon-003",
    "name": "Omega Weapon",
    "character": "Lightning",
    "ability": "ATB Gauge +1",
    "strength": "302-620",
    "magic": "302-620",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "84,100 gil",
    "rank": "11",
    "upgradeCost": "3,300+297/lv",
    "maxLevel": "99",
    "masterExp": "1,767,447",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-axis-blade-004",
    "name": "Axis Blade",
    "character": "Lightning",
    "ability": "Attack: ATB Charge",
    "strength": "8-48",
    "magic": "8-48",
    "synthesisGroup": "ATB Rate",
    "price": "15,000 gil",
    "sellValue": "7,500 gil",
    "rank": "5",
    "upgradeCost": "1,200+225/lv",
    "maxLevel": "20",
    "masterExp": "66,750",
    "upgradesTo": "Enkindler Lv.13",
    "catalyst": "Adamantite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "15,000 gil",
        "chapter": "8"
      }
    ]
  },
  {
    "id": "ff13-wpn-enkindler-005",
    "name": "Enkindler",
    "character": "Lightning",
    "ability": "Attack: ATB Charge II",
    "strength": "49-133",
    "magic": "49-133",
    "synthesisGroup": "ATB Rate",
    "price": "Not sold",
    "sellValue": "27,468 gil",
    "rank": "9",
    "upgradeCost": "3,600+261/lv",
    "maxLevel": "40",
    "masterExp": "347,580",
    "upgradesTo": "Omega Weapon Lv.39",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-omega-weapon-006",
    "name": "Omega Weapon",
    "character": "Lightning",
    "ability": "ATB Gauge +1 · Attack: ATB Charge II",
    "strength": "132-315",
    "magic": "132-315",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "93,025 gil",
    "rank": "11",
    "upgradeCost": "3,300+297/lv",
    "maxLevel": "99",
    "masterExp": "1,767,447",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-edged-carbine-007",
    "name": "Edged Carbine",
    "character": "Lightning",
    "ability": "—",
    "strength": "8-83",
    "magic": "20-170",
    "synthesisGroup": "Magic Wall",
    "price": "4,600 gil",
    "sellValue": "2,300 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Razor Carbine Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "4,600 gil",
        "chapter": "6"
      }
    ]
  },
  {
    "id": "ff13-wpn-razor-carbine-008",
    "name": "Razor Carbine",
    "character": "Lightning",
    "ability": "—",
    "strength": "46-190",
    "magic": "112-448",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "12,128 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Omega Weapon Lv.47",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-omega-weapon-009",
    "name": "Omega Weapon",
    "character": "Lightning",
    "ability": "ATB Gauge +1",
    "strength": "104-210",
    "magic": "352-723",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "100,700 gil",
    "rank": "11",
    "upgradeCost": "3,300+297/lv",
    "maxLevel": "99",
    "masterExp": "1,767,447",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-lifesaber-010",
    "name": "Lifesaber",
    "character": "Lightning",
    "ability": "Improved Raise",
    "strength": "8-88",
    "magic": "8-88",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "20,000 gil",
    "sellValue": "10,000 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "20",
    "masterExp": "70,850",
    "upgradesTo": "Peacemaker Lv.16",
    "catalyst": "Scarletite",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "20,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-wpn-peacemaker-011",
    "name": "Peacemaker",
    "character": "Lightning",
    "ability": "Improved Raise II",
    "strength": "100-225",
    "magic": "100-225",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "Not sold",
    "sellValue": "33,875 gil",
    "rank": "8",
    "upgradeCost": "3,000+240/lv",
    "maxLevel": "40",
    "masterExp": "307,200",
    "upgradesTo": "Omega Weapon Lv.37",
    "catalyst": "Trapezohedron",
    "firstChapter": "9"
  },
  {
    "id": "ff13-wpn-omega-weapon-012",
    "name": "Omega Weapon",
    "character": "Lightning",
    "ability": "ATB Gauge +1 · Improved Raise II",
    "strength": "205-520",
    "magic": "205-520",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "101,300 gil",
    "rank": "11",
    "upgradeCost": "3,300+297/lv",
    "maxLevel": "99",
    "masterExp": "1,767,447",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-gladius-013",
    "name": "Gladius",
    "character": "Lightning",
    "ability": "—",
    "strength": "25-175",
    "magic": "13-88",
    "synthesisGroup": "Physical Wall",
    "price": "7,100 gil",
    "sellValue": "3,550 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "25",
    "masterExp": "54,800",
    "upgradesTo": "Helter-skelter Lv.19",
    "catalyst": "Uraninite",
    "firstChapter": "2",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "7,100 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-wpn-helter-skelter-014",
    "name": "Helter-skelter",
    "character": "Lightning",
    "ability": "—",
    "strength": "154-448",
    "magic": "64-190",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "20,518 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "60",
    "masterExp": "387,360",
    "upgradesTo": "Omega Weapon Lv.42",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-omega-weapon-015",
    "name": "Omega Weapon",
    "character": "Lightning",
    "ability": "ATB Gauge +1",
    "strength": "317-723",
    "magic": "94-210",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "108,990 gil",
    "rank": "11",
    "upgradeCost": "3,300+297/lv",
    "maxLevel": "99",
    "masterExp": "1,767,447",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-organyx-016",
    "name": "Organyx",
    "character": "Lightning",
    "ability": "Leadenstrike",
    "strength": "37-187",
    "magic": "37-187",
    "synthesisGroup": "Vampiric Strike",
    "price": "280,000 gil",
    "sellValue": "14,000 gil",
    "rank": "2",
    "upgradeCost": "300+42/lv",
    "maxLevel": "25",
    "masterExp": "20,100",
    "upgradesTo": "Apocalypse Lv.14",
    "catalyst": "Cobaltite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "280,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-apocalypse-017",
    "name": "Apocalypse",
    "character": "Lightning",
    "ability": "Ironstrike",
    "strength": "128-410",
    "magic": "128-410",
    "synthesisGroup": "Vampiric Strike",
    "price": "Not sold",
    "sellValue": "38,428 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "60",
    "masterExp": "253,320",
    "upgradesTo": "Omega Weapon Lv.33",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-omega-weapon-018",
    "name": "Omega Weapon",
    "character": "Lightning",
    "ability": "ATB Gauge +1 · Ironstrike",
    "strength": "281-750",
    "magic": "281-750",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "113,300 gil",
    "rank": "11",
    "upgradeCost": "3,300+297/lv",
    "maxLevel": "99",
    "masterExp": "1,767,447",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-hauteclaire-019",
    "name": "Hauteclaire",
    "character": "Lightning",
    "ability": "Stagger Lock",
    "strength": "13-138",
    "magic": "13-138",
    "synthesisGroup": "Random: Instant Chain",
    "price": "20,000 gil",
    "sellValue": "10,000 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "25",
    "masterExp": "54,800",
    "upgradesTo": "Durandal Lv.19",
    "catalyst": "Uraninite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "20,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-durandal-020",
    "name": "Durandal",
    "character": "Lightning",
    "ability": "Stagger Lock",
    "strength": "126-378",
    "magic": "126-378",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "32,318 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "60",
    "masterExp": "387,360",
    "upgradesTo": "Omega Weapon Lv.42",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-omega-weapon-021",
    "name": "Omega Weapon",
    "character": "Lightning",
    "ability": "ATB Gauge +1 · Stagger Lock",
    "strength": "305-711",
    "magic": "305-711",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "109,050 gil",
    "rank": "11",
    "upgradeCost": "3,300+297/lv",
    "maxLevel": "99",
    "masterExp": "1,767,447",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-lionheart-022",
    "name": "Lionheart",
    "character": "Lightning",
    "ability": "Quick Stagger",
    "strength": "8-68",
    "magic": "8-68",
    "synthesisGroup": "Random: Instant Chain",
    "price": "28,000 gil",
    "sellValue": "14,000 gil",
    "rank": "6",
    "upgradeCost": "1,500+174/lv",
    "maxLevel": "20",
    "masterExp": "63,060",
    "upgradesTo": "Ultima Weapon Lv.15",
    "catalyst": "Scarletite",
    "firstChapter": "12",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "28,000 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-wpn-ultima-weapon-023",
    "name": "Ultima Weapon",
    "character": "Lightning",
    "ability": "Quick Stagger",
    "strength": "83-213",
    "magic": "83-213",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "43,750 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "40",
    "masterExp": "284,960",
    "upgradesTo": "Omega Weapon Lv.35",
    "catalyst": "Trapezohedron",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-omega-weapon-024",
    "name": "Omega Weapon",
    "character": "Lightning",
    "ability": "ATB Gauge +1 · Quick Stagger",
    "strength": "183-508",
    "magic": "183-508",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "116,400 gil",
    "rank": "11",
    "upgradeCost": "3,300+297/lv",
    "maxLevel": "99",
    "masterExp": "1,767,447",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-vega-42s-025",
    "name": "Vega 42s",
    "character": "Sazh",
    "ability": "—",
    "strength": "12-137",
    "magic": "14-139",
    "synthesisGroup": "Magic Wall",
    "price": "2,000 gil",
    "sellValue": "1,000 gil",
    "rank": "3",
    "upgradeCost": "300+57/lv",
    "maxLevel": "25",
    "masterExp": "24,600",
    "upgradesTo": "Altairs Lv.10",
    "catalyst": "Perovskite",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "2,000 gil",
        "chapter": "4"
      }
    ]
  },
  {
    "id": "ff13-wpn-altairs-026",
    "name": "Altairs",
    "character": "Sazh",
    "ability": "—",
    "strength": "74-380",
    "magic": "84-390",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "6,196 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Total Eclipses Lv.45",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-total-eclipses-027",
    "name": "Total Eclipses",
    "character": "Sazh",
    "ability": "ATB Gauge +1",
    "strength": "372-812",
    "magic": "382-822",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "81,000 gil",
    "rank": "11",
    "upgradeCost": "2,640+363/lv",
    "maxLevel": "99",
    "masterExp": "2,022,273",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-spica-defenders-028",
    "name": "Spica Defenders",
    "character": "Sazh",
    "ability": "Augment Maintenance",
    "strength": "6-46",
    "magic": "15-95",
    "synthesisGroup": "Buff Duration",
    "price": "14,500 gil",
    "sellValue": "7,250 gil",
    "rank": "5",
    "upgradeCost": "1,200+225/lv",
    "maxLevel": "20",
    "masterExp": "66,750",
    "upgradesTo": "Sirius Sidearms Lv.16",
    "catalyst": "Scarletite",
    "firstChapter": "8",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "14,500 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-wpn-sirius-sidearms-029",
    "name": "Sirius Sidearms",
    "character": "Sazh",
    "ability": "Augment Maintenance II",
    "strength": "65-140",
    "magic": "95-220",
    "synthesisGroup": "Buff Duration",
    "price": "Not sold",
    "sellValue": "26,725 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "40",
    "masterExp": "284,960",
    "upgradesTo": "Total Eclipses Lv.34",
    "catalyst": "Trapezohedron",
    "firstChapter": "9"
  },
  {
    "id": "ff13-wpn-total-eclipses-030",
    "name": "Total Eclipses",
    "character": "Sazh",
    "ability": "ATB Gauge +1 · Augment Maintenance II",
    "strength": "251-713",
    "magic": "317-911",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "84,137 gil",
    "rank": "11",
    "upgradeCost": "2,640+363/lv",
    "maxLevel": "99",
    "masterExp": "2,022,273",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-deneb-duellers-031",
    "name": "Deneb Duellers",
    "character": "Sazh",
    "ability": "—",
    "strength": "8-108",
    "magic": "24-249",
    "synthesisGroup": "Magic Wall",
    "price": "3,900 gil",
    "sellValue": "1,950 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Canopus AMPs Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "3,900 gil",
        "chapter": "6"
      }
    ]
  },
  {
    "id": "ff13-wpn-canopus-amps-032",
    "name": "Canopus AMPs",
    "character": "Sazh",
    "ability": "—",
    "strength": "86-374",
    "magic": "156-636",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "10,728 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Total Eclipses Lv.45",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-total-eclipses-033",
    "name": "Total Eclipses",
    "character": "Sazh",
    "ability": "ATB Gauge +1",
    "strength": "278-608",
    "magic": "520-1125",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "93,160 gil",
    "rank": "11",
    "upgradeCost": "2,640+363/lv",
    "maxLevel": "99",
    "masterExp": "2,022,273",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-rigels-034",
    "name": "Rigels",
    "character": "Sazh",
    "ability": "Stagger Lock",
    "strength": "10-160",
    "magic": "15-165",
    "synthesisGroup": "Random: Instant Chain",
    "price": "19,000 gil",
    "sellValue": "9,500 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "25",
    "masterExp": "54,800",
    "upgradesTo": "Polaris Specials Lv.19",
    "catalyst": "Uraninite",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "19,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-polaris-specials-035",
    "name": "Polaris Specials",
    "character": "Sazh",
    "ability": "Stagger Lock",
    "strength": "160-496",
    "magic": "168-504",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "31,018 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "60",
    "masterExp": "387,360",
    "upgradesTo": "Total Eclipses Lv.40",
    "catalyst": "Trapezohedron",
    "firstChapter": "10"
  },
  {
    "id": "ff13-wpn-total-eclipses-036",
    "name": "Total Eclipses",
    "character": "Sazh",
    "ability": "ATB Gauge +1 · Stagger Lock",
    "strength": "406-1006",
    "magic": "414-1014",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "103,675 gil",
    "rank": "11",
    "upgradeCost": "2,640+363/lv",
    "maxLevel": "99",
    "masterExp": "2,022,273",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-aldebarans-037",
    "name": "Aldebarans",
    "character": "Sazh",
    "ability": "Leadenstrike",
    "strength": "—",
    "magic": "40-265",
    "synthesisGroup": "Vampiric Strike",
    "price": "263,000 gil",
    "sellValue": "13,150 gil",
    "rank": "2",
    "upgradeCost": "300+42/lv",
    "maxLevel": "25",
    "masterExp": "20,100",
    "upgradesTo": "Sadalmeliks Lv.14",
    "catalyst": "Cobaltite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "263,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-sadalmeliks-038",
    "name": "Sadalmeliks",
    "character": "Sazh",
    "ability": "Ironstrike",
    "strength": "—",
    "magic": "190-660",
    "synthesisGroup": "Vampiric Strike",
    "price": "Not sold",
    "sellValue": "36,218 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "60",
    "masterExp": "253,320",
    "upgradesTo": "Total Eclipses Lv.32",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-total-eclipses-039",
    "name": "Total Eclipses",
    "character": "Sazh",
    "ability": "ATB Gauge +1 · Ironstrike",
    "strength": "—",
    "magic": "402-1150",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "107,882 gil",
    "rank": "11",
    "upgradeCost": "2,640+363/lv",
    "maxLevel": "99",
    "masterExp": "2,022,273",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-pleiades-hi-powers-040",
    "name": "Pleiades Hi-Powers",
    "character": "Sazh",
    "ability": "Paper Tiger",
    "strength": "40-340",
    "magic": "—",
    "synthesisGroup": "Damage Wall",
    "price": "22,000 gil",
    "sellValue": "11,000 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Hyades Magnums Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "22,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-hyades-magnums-041",
    "name": "Hyades Magnums",
    "character": "Sazh",
    "ability": "Silk Tiger",
    "strength": "276-1140",
    "magic": "—",
    "synthesisGroup": "Damage Wall",
    "price": "Not sold",
    "sellValue": "31,528 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Total Eclipses Lv.45",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-total-eclipses-042",
    "name": "Total Eclipses",
    "character": "Sazh",
    "ability": "ATB Gauge +1 · Silk Tiger",
    "strength": "545-1150",
    "magic": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "118,250 gil",
    "rank": "11",
    "upgradeCost": "2,640+363/lv",
    "maxLevel": "99",
    "masterExp": "2,022,273",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-antares-deluxes-043",
    "name": "Antares Deluxes",
    "character": "Sazh",
    "ability": "Chain Bonus Boost",
    "strength": "12-92",
    "magic": "18-98",
    "synthesisGroup": "ATB Rate",
    "price": "22,000 gil",
    "sellValue": "11,000 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "20",
    "masterExp": "38,040",
    "upgradesTo": "Fomalhaut Elites Lv.15",
    "catalyst": "Uraninite",
    "firstChapter": "12",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "22,000 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-wpn-fomalhaut-elites-044",
    "name": "Fomalhaut Elites",
    "character": "Sazh",
    "ability": "Chain Bonus Boost II",
    "strength": "86-216",
    "magic": "92-222",
    "synthesisGroup": "ATB Rate",
    "price": "Not sold",
    "sellValue": "32,730 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "40",
    "masterExp": "191,040",
    "upgradesTo": "Total Eclipses Lv.27",
    "catalyst": "Trapezohedron",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-total-eclipses-045",
    "name": "Total Eclipses",
    "character": "Sazh",
    "ability": "ATB Gauge +1 · Chain Bonus Boost II",
    "strength": "172-610",
    "magic": "178-616",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "90,350 gil",
    "rank": "11",
    "upgradeCost": "2,640+363/lv",
    "maxLevel": "99",
    "masterExp": "2,022,273",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-procyons-046",
    "name": "Procyons",
    "character": "Sazh",
    "ability": "Stagger Maintenance",
    "strength": "14-94",
    "magic": "9-49",
    "synthesisGroup": "Random: Instant Chain",
    "price": "30,000 gil",
    "sellValue": "15,000 gil",
    "rank": "6",
    "upgradeCost": "1,500+174/lv",
    "maxLevel": "20",
    "masterExp": "63,060",
    "upgradesTo": "Betelgeuse Customs Lv.15",
    "catalyst": "Dark Matter",
    "firstChapter": "6",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "30,000 gil",
        "chapter": "8"
      }
    ]
  },
  {
    "id": "ff13-wpn-betelgeuse-customs-047",
    "name": "Betelgeuse Customs",
    "character": "Sazh",
    "ability": "Stagger Maintenance II",
    "strength": "104-260",
    "magic": "60-138",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "50,480 gil",
    "rank": "10",
    "upgradeCost": "2,600+260/lv",
    "maxLevel": "40",
    "masterExp": "306,800",
    "upgradesTo": "Total Eclipses Lv.35",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-total-eclipses-048",
    "name": "Total Eclipses",
    "character": "Sazh",
    "ability": "ATB Gauge +1 · Stagger Maintenance II",
    "strength": "230-620",
    "magic": "154-414",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "120,950 gil",
    "rank": "11",
    "upgradeCost": "2,640+363/lv",
    "maxLevel": "99",
    "masterExp": "2,022,273",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-wild-bear-049",
    "name": "Wild Bear",
    "character": "Snow",
    "ability": "—",
    "strength": "15-140",
    "magic": "15-140",
    "synthesisGroup": "Physical Wall",
    "price": "1,800 gil",
    "sellValue": "900 gil",
    "rank": "3",
    "upgradeCost": "300+57/lv",
    "maxLevel": "25",
    "masterExp": "24,600",
    "upgradesTo": "Feral Pride Lv.10",
    "catalyst": "Perovskite",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "1,800 gil",
        "chapter": "4"
      }
    ]
  },
  {
    "id": "ff13-wpn-feral-pride-050",
    "name": "Feral Pride",
    "character": "Snow",
    "ability": "—",
    "strength": "77-383",
    "magic": "77-383",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "5,796 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Save the Queen Lv.48",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-save-the-queen-051",
    "name": "Save the Queen",
    "character": "Snow",
    "ability": "ATB Gauge +1",
    "strength": "353-717",
    "magic": "353-717",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "84,370 gil",
    "rank": "11",
    "upgradeCost": "3,333+286/lv",
    "maxLevel": "99",
    "masterExp": "1,717,353",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-paladin-052",
    "name": "Paladin",
    "character": "Snow",
    "ability": "Improved Guard",
    "strength": "8-88",
    "magic": "8-88",
    "synthesisGroup": "High HP: Power Surge",
    "price": "20,000 gil",
    "sellValue": "10,000 gil",
    "rank": "5",
    "upgradeCost": "1,200+225/lv",
    "maxLevel": "20",
    "masterExp": "66,750",
    "upgradesTo": "Winged Saint Lv.16",
    "catalyst": "Scarletite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "20,000 gil",
        "chapter": "8"
      }
    ]
  },
  {
    "id": "ff13-wpn-winged-saint-053",
    "name": "Winged Saint",
    "character": "Snow",
    "ability": "Improved Guard II",
    "strength": "88-213",
    "magic": "88-213",
    "synthesisGroup": "High HP: Power Surge",
    "price": "Not sold",
    "sellValue": "33,875 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "40",
    "masterExp": "284,960",
    "upgradesTo": "Save the Queen Lv.35",
    "catalyst": "Trapezohedron",
    "firstChapter": "9"
  },
  {
    "id": "ff13-wpn-save-the-queen-054",
    "name": "Save the Queen",
    "character": "Snow",
    "ability": "ATB Gauge +1 · Improved Guard II",
    "strength": "185-510",
    "magic": "185-510",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "98,200 gil",
    "rank": "11",
    "upgradeCost": "3,333+286/lv",
    "maxLevel": "99",
    "masterExp": "1,717,353",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-rebel-heart-055",
    "name": "Rebel Heart",
    "character": "Snow",
    "ability": "Critical: Power Surge",
    "strength": "5-65",
    "magic": "10-70",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "11,000 gil",
    "sellValue": "5,500 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "20",
    "masterExp": "38,040",
    "upgradesTo": "Warrior's Emblem Lv.15",
    "catalyst": "Uraninite",
    "firstChapter": "12",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "11,000 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-wpn-warrior-s-emblem-056",
    "name": "Warrior's Emblem",
    "character": "Snow",
    "ability": "Critical: Power Surge II",
    "strength": "92-248",
    "magic": "101-257",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "Not sold",
    "sellValue": "18,430 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "40",
    "masterExp": "191,040",
    "upgradesTo": "Save the Queen Lv.28",
    "catalyst": "Trapezohedron",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-save-the-queen-057",
    "name": "Save the Queen",
    "character": "Snow",
    "ability": "ATB Gauge +1 · Critical: Power Surge II",
    "strength": "170-602",
    "magic": "179-611",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "66,875 gil",
    "rank": "11",
    "upgradeCost": "3,333+286/lv",
    "maxLevel": "99",
    "masterExp": "1,717,353",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-power-circle-058",
    "name": "Power Circle",
    "character": "Snow",
    "ability": "—",
    "strength": "23-198",
    "magic": "13-38",
    "synthesisGroup": "Physical Wall",
    "price": "4,500 gil",
    "sellValue": "2,250 gil",
    "rank": "6",
    "upgradeCost": "1,500+174/lv",
    "maxLevel": "25",
    "masterExp": "89,700",
    "upgradesTo": "Battle Standard Lv.20",
    "catalyst": "Scarletite",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "4,500 gil",
        "chapter": "6"
      }
    ]
  },
  {
    "id": "ff13-wpn-battle-standard-059",
    "name": "Battle Standard",
    "character": "Snow",
    "ability": "—",
    "strength": "185-513",
    "magic": "43-125",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "20,875 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "60",
    "masterExp": "566,640",
    "upgradesTo": "Save the Queen Lv.53",
    "catalyst": "Trapezohedron",
    "firstChapter": "9"
  },
  {
    "id": "ff13-wpn-save-the-queen-060",
    "name": "Save the Queen",
    "character": "Snow",
    "ability": "ATB Gauge +1",
    "strength": "502-925",
    "magic": "108-202",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "109,400 gil",
    "rank": "11",
    "upgradeCost": "3,333+286/lv",
    "maxLevel": "99",
    "masterExp": "1,717,353",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-feymark-061",
    "name": "Feymark",
    "character": "Snow",
    "ability": "Enfeeblement",
    "strength": "—",
    "magic": "30-130",
    "synthesisGroup": "Magic Damper",
    "price": "25,000 gil",
    "sellValue": "12,500 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "20",
    "masterExp": "38,040",
    "upgradesTo": "Soul Blazer Lv.15",
    "catalyst": "Uraninite",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "25,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-soul-blazer-062",
    "name": "Soul Blazer",
    "character": "Snow",
    "ability": "Hindrance",
    "strength": "—",
    "magic": "144-300",
    "synthesisGroup": "Magic Damper",
    "price": "Not sold",
    "sellValue": "36,630 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "40",
    "masterExp": "191,040",
    "upgradesTo": "Save the Queen Lv.28",
    "catalyst": "Trapezohedron",
    "firstChapter": "10"
  },
  {
    "id": "ff13-wpn-save-the-queen-063",
    "name": "Save the Queen",
    "character": "Snow",
    "ability": "ATB Gauge +1 · Hindrance",
    "strength": "—",
    "magic": "330-1050",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "98,725 gil",
    "rank": "11",
    "upgradeCost": "3,333+286/lv",
    "maxLevel": "99",
    "masterExp": "1,717,353",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-sacrificial-circle-064",
    "name": "Sacrificial Circle",
    "character": "Snow",
    "ability": "Paper Tiger",
    "strength": "41-266",
    "magic": "41-266",
    "synthesisGroup": "Damage Wall",
    "price": "210,000 gil",
    "sellValue": "10,500 gil",
    "rank": "6",
    "upgradeCost": "1,500+174/lv",
    "maxLevel": "25",
    "masterExp": "89,700",
    "upgradesTo": "Indomitus Lv.20",
    "catalyst": "Scarletite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "210,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-indomitus-065",
    "name": "Indomitus",
    "character": "Snow",
    "ability": "Silk Tiger",
    "strength": "196-565",
    "magic": "196-565",
    "synthesisGroup": "Damage Wall",
    "price": "Not sold",
    "sellValue": "39,175 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "60",
    "masterExp": "566,640",
    "upgradesTo": "Save the Queen Lv.53",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-save-the-queen-066",
    "name": "Save the Queen",
    "character": "Snow",
    "ability": "ATB Gauge +1 · Silk Tiger",
    "strength": "550-1020",
    "magic": "550-1020",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "128,375 gil",
    "rank": "11",
    "upgradeCost": "3,333+286/lv",
    "maxLevel": "99",
    "masterExp": "1,717,353",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-unsetting-sun-067",
    "name": "Unsetting Sun",
    "character": "Snow",
    "ability": "Stagger Lock",
    "strength": "18-168",
    "magic": "3-53",
    "synthesisGroup": "Random: Instant Chain",
    "price": "21,000 gil",
    "sellValue": "10,500 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Midnight Sun Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "21,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-midnight-sun-068",
    "name": "Midnight Sun",
    "character": "Snow",
    "ability": "Stagger Lock",
    "strength": "119-503",
    "magic": "30-126",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "30,228 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Save the Queen Lv.48",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-save-the-queen-069",
    "name": "Save the Queen",
    "character": "Snow",
    "ability": "ATB Gauge +1 · Stagger Lock",
    "strength": "399-815",
    "magic": "101-205",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "120,625 gil",
    "rank": "11",
    "upgradeCost": "3,333+286/lv",
    "maxLevel": "99",
    "masterExp": "1,717,353",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-umbra-070",
    "name": "Umbra",
    "character": "Snow",
    "ability": "Improved Ward",
    "strength": "13-73",
    "magic": "20-120",
    "synthesisGroup": "Magic Wall",
    "price": "32,600 gil",
    "sellValue": "16,300 gil",
    "rank": "5",
    "upgradeCost": "1,200+225/lv",
    "maxLevel": "20",
    "masterExp": "66,750",
    "upgradesTo": "Solaris Lv.13",
    "catalyst": "Adamantite",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "32,600 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-wpn-solaris-071",
    "name": "Solaris",
    "character": "Snow",
    "ability": "Improved Ward II",
    "strength": "63-175",
    "magic": "97-265",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "50,348 gil",
    "rank": "9",
    "upgradeCost": "3,600+261/lv",
    "maxLevel": "40",
    "masterExp": "347,580",
    "upgradesTo": "Save the Queen Lv.40",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-save-the-queen-072",
    "name": "Save the Queen",
    "character": "Snow",
    "ability": "ATB Gauge +1 · Improved Ward II",
    "strength": "170-410",
    "magic": "260-620",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "134,615 gil",
    "rank": "11",
    "upgradeCost": "3,333+286/lv",
    "maxLevel": "99",
    "masterExp": "1,717,353",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-airwing-073",
    "name": "Airwing",
    "character": "Hope",
    "ability": "Critical: Shield",
    "strength": "18-98",
    "magic": "12-72",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "10,000 gil",
    "sellValue": "5,000 gil",
    "rank": "4",
    "upgradeCost": "400+76/lv",
    "maxLevel": "20",
    "masterExp": "22,440",
    "upgradesTo": "Skycutter Lv.10",
    "catalyst": "Uraninite",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "10,000 gil",
        "chapter": "8"
      }
    ]
  },
  {
    "id": "ff13-wpn-skycutter-074",
    "name": "Skycutter",
    "character": "Hope",
    "ability": "Critical: Shield II",
    "strength": "76-231",
    "magic": "81-205",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "Not sold",
    "sellValue": "15,655 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "40",
    "masterExp": "191,040",
    "upgradesTo": "Nue Lv.28",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-nue-075",
    "name": "Nue",
    "character": "Hope",
    "ability": "ATB Gauge +1 · Critical: Shield II",
    "strength": "166-526",
    "magic": "153-441",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "70,010 gil",
    "rank": "11",
    "upgradeCost": "3,850+242/lv",
    "maxLevel": "99",
    "masterExp": "1,555,092",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-hawkeye-076",
    "name": "Hawkeye",
    "character": "Hope",
    "ability": "—",
    "strength": "2-27",
    "magic": "18-193",
    "synthesisGroup": "Magic Wall",
    "price": "4,400 gil",
    "sellValue": "2,200 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Eagletalon Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "4,400 gil",
        "chapter": "6"
      }
    ]
  },
  {
    "id": "ff13-wpn-eagletalon-077",
    "name": "Eagletalon",
    "character": "Hope",
    "ability": "—",
    "strength": "28-124",
    "magic": "122-506",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "11,728 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Nue Lv.49",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-nue-078",
    "name": "Nue",
    "character": "Hope",
    "ability": "ATB Gauge +1",
    "strength": "100-202",
    "magic": "458-917",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "97,150 gil",
    "rank": "11",
    "upgradeCost": "3,850+242/lv",
    "maxLevel": "99",
    "masterExp": "1,555,092",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-otshirvani-079",
    "name": "Otshirvani",
    "character": "Hope",
    "ability": "Siphon Boost",
    "strength": "6-66",
    "magic": "14-114",
    "synthesisGroup": "ATB Rate",
    "price": "28,200 gil",
    "sellValue": "14,100 gil",
    "rank": "5",
    "upgradeCost": "1,200+225/lv",
    "maxLevel": "20",
    "masterExp": "66,750",
    "upgradesTo": "Urubutsin Lv.16",
    "catalyst": "Scarletite",
    "firstChapter": "12",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "28,200 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-wpn-urubutsin-080",
    "name": "Urubutsin",
    "character": "Hope",
    "ability": "Siphon Boost II",
    "strength": "78-178",
    "magic": "110-260",
    "synthesisGroup": "ATB Rate",
    "price": "Not sold",
    "sellValue": "44,535 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "40",
    "masterExp": "284,960",
    "upgradesTo": "Nue Lv.36",
    "catalyst": "Trapezohedron",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-nue-081",
    "name": "Nue",
    "character": "Hope",
    "ability": "ATB Gauge +1 · Siphon Boost II",
    "strength": "193-513",
    "magic": "265-713",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "118,405 gil",
    "rank": "11",
    "upgradeCost": "3,850+242/lv",
    "maxLevel": "99",
    "masterExp": "1,555,092",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-ninurta-082",
    "name": "Ninurta",
    "character": "Hope",
    "ability": "—",
    "strength": "12-137",
    "magic": "12-137",
    "synthesisGroup": "Physical Wall",
    "price": "2,800 gil",
    "sellValue": "1,400 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Jatayu Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "2,800 gil",
        "chapter": "4"
      }
    ]
  },
  {
    "id": "ff13-wpn-jatayu-083",
    "name": "Jatayu",
    "character": "Hope",
    "ability": "—",
    "strength": "90-378",
    "magic": "90-378",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "8,528 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Nue Lv.49",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-nue-084",
    "name": "Nue",
    "character": "Hope",
    "ability": "ATB Gauge +1",
    "strength": "306-612",
    "magic": "306-612",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "92,320 gil",
    "rank": "11",
    "upgradeCost": "3,850+242/lv",
    "maxLevel": "99",
    "masterExp": "1,555,092",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-vidofnir-085",
    "name": "Vidofnir",
    "character": "Hope",
    "ability": "Defense Maintenance",
    "strength": "6-46",
    "magic": "14-134",
    "synthesisGroup": "Buff Duration",
    "price": "16,900 gil",
    "sellValue": "8,450 gil",
    "rank": "5",
    "upgradeCost": "1,200+225/lv",
    "maxLevel": "20",
    "masterExp": "66,750",
    "upgradesTo": "Hresvelgr Lv.16",
    "catalyst": "Scarletite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "16,900 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-wpn-hresvelgr-086",
    "name": "Hresvelgr",
    "character": "Hope",
    "ability": "Defense Maintenance II",
    "strength": "53-128",
    "magic": "125-300",
    "synthesisGroup": "Buff Duration",
    "price": "Not sold",
    "sellValue": "29,845 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "40",
    "masterExp": "284,960",
    "upgradesTo": "Nue Lv.36",
    "catalyst": "Trapezohedron",
    "firstChapter": "9"
  },
  {
    "id": "ff13-wpn-nue-087",
    "name": "Nue",
    "character": "Hope",
    "ability": "ATB Gauge +1 · Defense Maintenance II",
    "strength": "113-305",
    "magic": "265-713",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "92,697 gil",
    "rank": "11",
    "upgradeCost": "3,850+242/lv",
    "maxLevel": "99",
    "masterExp": "1,555,092",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-simurgh-088",
    "name": "Simurgh",
    "character": "Hope",
    "ability": "Stifled Magic",
    "strength": "28-168",
    "magic": "—",
    "synthesisGroup": "Ethereal Mantle",
    "price": "21,200 gil",
    "sellValue": "10,600 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "20",
    "masterExp": "38,040",
    "upgradesTo": "Tezcatlipoca Lv.15",
    "catalyst": "Uraninite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "21,200 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-tezcatlipoca-089",
    "name": "Tezcatlipoca",
    "character": "Hope",
    "ability": "Fettered Magic",
    "strength": "161-395",
    "magic": "—",
    "synthesisGroup": "Ethereal Mantle",
    "price": "Not sold",
    "sellValue": "31,690 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "40",
    "masterExp": "191,040",
    "upgradesTo": "Nue Lv.28",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-nue-090",
    "name": "Nue",
    "character": "Hope",
    "ability": "ATB Gauge +1 · Fettered Magic",
    "strength": "278-926",
    "magic": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "90,080 gil",
    "rank": "11",
    "upgradeCost": "3,850+242/lv",
    "maxLevel": "99",
    "masterExp": "1,555,092",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-malphas-091",
    "name": "Malphas",
    "character": "Hope",
    "ability": "Paper Tiger",
    "strength": "30-205",
    "magic": "30-205",
    "synthesisGroup": "Damage Wall",
    "price": "198,000 gil",
    "sellValue": "9,900 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Naberius Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "198,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-naberius-092",
    "name": "Naberius",
    "character": "Hope",
    "ability": "Silk Tiger",
    "strength": "136-520",
    "magic": "136-520",
    "synthesisGroup": "Damage Wall",
    "price": "Not sold",
    "sellValue": "28,668 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Nue Lv.49",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-nue-093",
    "name": "Nue",
    "character": "Hope",
    "ability": "ATB Gauge +1 · Silk Tiger",
    "strength": "472-931",
    "magic": "424-832",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "119,445 gil",
    "rank": "11",
    "upgradeCost": "3,850+242/lv",
    "maxLevel": "99",
    "masterExp": "1,555,092",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-alicanto-094",
    "name": "Alicanto",
    "character": "Hope",
    "ability": "Stagger Lock",
    "strength": "10-110",
    "magic": "10-110",
    "synthesisGroup": "Random: Instant Chain",
    "price": "18,000 gil",
    "sellValue": "9,000 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "25",
    "masterExp": "54,800",
    "upgradesTo": "Caladrius Lv.19",
    "catalyst": "Uraninite",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "18,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-caladrius-095",
    "name": "Caladrius",
    "character": "Hope",
    "ability": "Stagger Lock",
    "strength": "122-374",
    "magic": "122-374",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "29,718 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "60",
    "masterExp": "387,360",
    "upgradesTo": "Nue Lv.44",
    "catalyst": "Trapezohedron",
    "firstChapter": "10"
  },
  {
    "id": "ff13-wpn-nue-096",
    "name": "Nue",
    "character": "Hope",
    "ability": "ATB Gauge +1 · Stagger Lock",
    "strength": "272-608",
    "magic": "272-608",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "107,600 gil",
    "rank": "11",
    "upgradeCost": "3,850+242/lv",
    "maxLevel": "99",
    "masterExp": "1,555,092",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-binding-rod-097",
    "name": "Binding Rod",
    "character": "Vanille",
    "ability": "—",
    "strength": "18-168",
    "magic": "12-37",
    "synthesisGroup": "Physical Wall",
    "price": "2,500 gil",
    "sellValue": "1,250 gil",
    "rank": "3",
    "upgradeCost": "300+57/lv",
    "maxLevel": "25",
    "masterExp": "24,600",
    "upgradesTo": "Hunter's Rod Lv.10",
    "catalyst": "Perovskite",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "2,500 gil",
        "chapter": "4"
      }
    ]
  },
  {
    "id": "ff13-wpn-hunter-s-rod-098",
    "name": "Hunter's Rod",
    "character": "Vanille",
    "ability": "—",
    "strength": "85-442",
    "magic": "36-138",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "7,196 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Nirvana Lv.45",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-nirvana-099",
    "name": "Nirvana",
    "character": "Vanille",
    "ability": "ATB Gauge +1",
    "strength": "330-715",
    "magic": "106-216",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "84,200 gil",
    "rank": "11",
    "upgradeCost": "3,740+308/lv",
    "maxLevel": "99",
    "masterExp": "1,864,368",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-tigerclaw-100",
    "name": "Tigerclaw",
    "character": "Vanille",
    "ability": "Leadenstrike",
    "strength": "23-198",
    "magic": "23-198",
    "synthesisGroup": "Vampiric Strike",
    "price": "300,000 gil",
    "sellValue": "15,000 gil",
    "rank": "2",
    "upgradeCost": "300+42/lv",
    "maxLevel": "25",
    "masterExp": "20,100",
    "upgradesTo": "Wyrmfang Lv.14",
    "catalyst": "Cobaltite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "300,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-wyrmfang-101",
    "name": "Wyrmfang",
    "character": "Vanille",
    "ability": "Ironstrike",
    "strength": "140-516",
    "magic": "140-516",
    "synthesisGroup": "Vampiric Strike",
    "price": "Not sold",
    "sellValue": "41,028 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "60",
    "masterExp": "253,320",
    "upgradesTo": "Nirvana Lv.31",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-nirvana-102",
    "name": "Nirvana",
    "character": "Vanille",
    "ability": "ATB Gauge +1 · Ironstrike",
    "strength": "276-828",
    "magic": "276-828",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "114,750 gil",
    "rank": "11",
    "upgradeCost": "3,740+308/lv",
    "maxLevel": "99",
    "masterExp": "1,864,368",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-healer-s-staff-103",
    "name": "Healer's Staff",
    "character": "Vanille",
    "ability": "Improved Cure",
    "strength": "8-48",
    "magic": "8-48",
    "synthesisGroup": "High HP: Power Surge",
    "price": "19,800 gil",
    "sellValue": "9,900 gil",
    "rank": "5",
    "upgradeCost": "2,000+125/lv",
    "maxLevel": "20",
    "masterExp": "63,750",
    "upgradesTo": "Physician's Staff Lv.16",
    "catalyst": "Adamantite",
    "firstChapter": "8",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "19,800 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-wpn-physician-s-staff-104",
    "name": "Physician's Staff",
    "character": "Vanille",
    "ability": "Improved Cure II",
    "strength": "80-180",
    "magic": "80-180",
    "synthesisGroup": "High HP: Power Surge",
    "price": "Not sold",
    "sellValue": "35,700 gil",
    "rank": "9",
    "upgradeCost": "2,115+252/lv",
    "maxLevel": "40",
    "masterExp": "281,160",
    "upgradesTo": "Nirvana Lv.33",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-nirvana-105",
    "name": "Nirvana",
    "character": "Vanille",
    "ability": "ATB Gauge +1 · Improved Cure II",
    "strength": "156-424",
    "magic": "156-424",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "94,645 gil",
    "rank": "11",
    "upgradeCost": "3,740+308/lv",
    "maxLevel": "99",
    "masterExp": "1,864,368",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-pearlwing-staff-106",
    "name": "Pearlwing Staff",
    "character": "Vanille",
    "ability": "—",
    "strength": "2-27",
    "magic": "15-140",
    "synthesisGroup": "Magic Wall",
    "price": "2,300 gil",
    "sellValue": "1,150 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Brightwing Staff Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "2,300 gil",
        "chapter": "6"
      }
    ]
  },
  {
    "id": "ff13-wpn-brightwing-staff-107",
    "name": "Brightwing Staff",
    "character": "Vanille",
    "ability": "—",
    "strength": "27-123",
    "magic": "93-381",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "7,528 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Nirvana Lv.45",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-nirvana-108",
    "name": "Nirvana",
    "character": "Vanille",
    "ability": "ATB Gauge +1",
    "strength": "91-201",
    "magic": "417-912",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "82,920 gil",
    "rank": "11",
    "upgradeCost": "3,740+308/lv",
    "maxLevel": "99",
    "masterExp": "1,864,368",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-rod-of-thorns-109",
    "name": "Rod of Thorns",
    "character": "Vanille",
    "ability": "—",
    "strength": "6-131",
    "magic": "6-131",
    "synthesisGroup": "Magic Wall",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Orochi Rod Lv.13",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "3,000 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-wpn-orochi-rod-110",
    "name": "Orochi Rod",
    "character": "Vanille",
    "ability": "—",
    "strength": "100-436",
    "magic": "100-436",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "8,928 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Nirvana Lv.45",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-nirvana-111",
    "name": "Nirvana",
    "character": "Vanille",
    "ability": "ATB Gauge +1",
    "strength": "324-709",
    "magic": "324-709",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "87,400 gil",
    "rank": "11",
    "upgradeCost": "3,740+308/lv",
    "maxLevel": "99",
    "masterExp": "1,864,368",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-mistilteinn-112",
    "name": "Mistilteinn",
    "character": "Vanille",
    "ability": "Ally KO: Power Surge",
    "strength": "5-65",
    "magic": "11-131",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "11,000 gil",
    "sellValue": "5,500 gil",
    "rank": "5",
    "upgradeCost": "1,200+225/lv",
    "maxLevel": "20",
    "masterExp": "66,750",
    "upgradesTo": "Erinye's Cane Lv.16",
    "catalyst": "Scarletite",
    "firstChapter": "12",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "11,000 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-wpn-erinye-s-cane-113",
    "name": "Erinye's Cane",
    "character": "Vanille",
    "ability": "Ally KO: Power Surge II",
    "strength": "67-167",
    "magic": "135-335",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "Not sold",
    "sellValue": "22,175 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "40",
    "masterExp": "284,960",
    "upgradesTo": "Nirvana Lv.33",
    "catalyst": "Trapezohedron",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-nirvana-114",
    "name": "Nirvana",
    "character": "Vanille",
    "ability": "ATB Gauge +1 · Ally KO: Power Surge II",
    "strength": "135-403",
    "magic": "271-807",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "74,625 gil",
    "rank": "11",
    "upgradeCost": "3,740+308/lv",
    "maxLevel": "99",
    "masterExp": "1,864,368",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-belladonna-wand-115",
    "name": "Belladonna Wand",
    "character": "Vanille",
    "ability": "Improved Debuffing",
    "strength": "5-65",
    "magic": "11-131",
    "synthesisGroup": "Buff Duration",
    "price": "31,200 gil",
    "sellValue": "15,600 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "20",
    "masterExp": "38,040",
    "upgradesTo": "Malboro Wand Lv.15",
    "catalyst": "Uraninite",
    "firstChapter": "6",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "31,200 gil",
        "chapter": "8"
      }
    ]
  },
  {
    "id": "ff13-wpn-malboro-wand-116",
    "name": "Malboro Wand",
    "character": "Vanille",
    "ability": "Improved Debuffing II",
    "strength": "63-167",
    "magic": "127-335",
    "synthesisGroup": "Buff Duration",
    "price": "Not sold",
    "sellValue": "44,690 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "40",
    "masterExp": "191,040",
    "upgradesTo": "Nirvana Lv.26",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-nirvana-117",
    "name": "Nirvana",
    "character": "Vanille",
    "ability": "ATB Gauge +1 · Improved Debuffing II",
    "strength": "107-403",
    "magic": "215-807",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "109,730 gil",
    "rank": "11",
    "upgradeCost": "3,740+308/lv",
    "maxLevel": "99",
    "masterExp": "1,864,368",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-heavenly-axis-118",
    "name": "Heavenly Axis",
    "character": "Vanille",
    "ability": "Stagger Lock",
    "strength": "5-80",
    "magic": "11-161",
    "synthesisGroup": "Random: Instant Chain",
    "price": "24,000 gil",
    "sellValue": "12,000 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "25",
    "masterExp": "54,800",
    "upgradesTo": "Abraxas Lv.19",
    "catalyst": "Uraninite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "24,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-abraxas-119",
    "name": "Abraxas",
    "character": "Vanille",
    "ability": "Stagger Lock",
    "strength": "79-247",
    "magic": "159-495",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "37,518 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "60",
    "masterExp": "387,360",
    "upgradesTo": "Nirvana Lv.40",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-nirvana-120",
    "name": "Nirvana",
    "character": "Vanille",
    "ability": "ATB Gauge +1 · Stagger Lock",
    "strength": "163-403",
    "magic": "327-807",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "115,050 gil",
    "rank": "11",
    "upgradeCost": "3,740+308/lv",
    "maxLevel": "99",
    "masterExp": "1,864,368",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-bladed-lance-121",
    "name": "Bladed Lance",
    "character": "Fang",
    "ability": "—",
    "strength": "55-130",
    "magic": "35-85",
    "synthesisGroup": "Physical Wall",
    "price": "4,500 gil",
    "sellValue": "2,250 gil",
    "rank": "3",
    "upgradeCost": "300+57/lv",
    "maxLevel": "25",
    "masterExp": "24,600",
    "upgradesTo": "Glaive Lv.10",
    "catalyst": "Perovskite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "4,500 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-wpn-glaive-122",
    "name": "Glaive",
    "character": "Fang",
    "ability": "—",
    "strength": "96-300",
    "magic": "35-137",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "11,196 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "60",
    "masterExp": "470,550",
    "upgradesTo": "Kain's Lance Lv.46",
    "catalyst": "Trapezohedron",
    "firstChapter": "7"
  },
  {
    "id": "ff13-wpn-kain-s-lance-123",
    "name": "Kain's Lance",
    "character": "Fang",
    "ability": "ATB Gauge +1",
    "strength": "375-753",
    "magic": "152-314",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "98,550 gil",
    "rank": "11",
    "upgradeCost": "4,400+275/lv",
    "maxLevel": "99",
    "masterExp": "1,769,625",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-dragoon-lance-124",
    "name": "Dragoon Lance",
    "character": "Fang",
    "ability": "Stifled Magic",
    "strength": "39-179",
    "magic": "—",
    "synthesisGroup": "Ethereal Mantle",
    "price": "230,000 gil",
    "sellValue": "11,500 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "20",
    "masterExp": "38,040",
    "upgradesTo": "Dragonhorn Lv.14",
    "catalyst": "Uraninite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "230,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-dragonhorn-125",
    "name": "Dragonhorn",
    "character": "Fang",
    "ability": "Fettered Magic",
    "strength": "169-385",
    "magic": "—",
    "synthesisGroup": "Ethereal Mantle",
    "price": "Not sold",
    "sellValue": "33,735 gil",
    "rank": "6",
    "upgradeCost": "2,076+138/lv",
    "maxLevel": "40",
    "masterExp": "190,680",
    "upgradesTo": "Kain's Lance Lv.25",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-kain-s-lance-126",
    "name": "Kain's Lance",
    "character": "Fang",
    "ability": "ATB Gauge +1 · Fettered Magic",
    "strength": "287-962",
    "magic": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "89,525 gil",
    "rank": "11",
    "upgradeCost": "4,400+275/lv",
    "maxLevel": "99",
    "masterExp": "1,769,625",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-partisan-127",
    "name": "Partisan",
    "character": "Fang",
    "ability": "—",
    "strength": "6-31",
    "magic": "39-189",
    "synthesisGroup": "Magic Wall",
    "price": "6,600 gil",
    "sellValue": "3,300 gil",
    "rank": "3",
    "upgradeCost": "420+75/lv",
    "maxLevel": "25",
    "masterExp": "33,000",
    "upgradesTo": "Rhomphaia Lv.14",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Up in Arms",
        "price": "6,600 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-wpn-rhomphaia-128",
    "name": "Rhomphaia",
    "character": "Fang",
    "ability": "—",
    "strength": "36-130",
    "magic": "138-467",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "16,372 gil",
    "rank": "5",
    "upgradeCost": "1,730+115/lv",
    "maxLevel": "60",
    "masterExp": "307,350",
    "upgradesTo": "Kain's Lance Lv.35",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-kain-s-lance-129",
    "name": "Kain's Lance",
    "character": "Fang",
    "ability": "ATB Gauge +1",
    "strength": "112-307",
    "magic": "319-839",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "94,940 gil",
    "rank": "11",
    "upgradeCost": "4,400+275/lv",
    "maxLevel": "99",
    "masterExp": "1,769,625",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-shamanic-spear-130",
    "name": "Shamanic Spear",
    "character": "Fang",
    "ability": "Enfeeblement",
    "strength": "—",
    "magic": "47-187",
    "synthesisGroup": "Magic Damper",
    "price": "23,000 gil",
    "sellValue": "11,500 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "20",
    "masterExp": "38,040",
    "upgradesTo": "Heretic's Halberd Lv.15",
    "catalyst": "Uraninite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "23,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-heretic-s-halberd-131",
    "name": "Heretic's Halberd",
    "character": "Fang",
    "ability": "Hindrance",
    "strength": "—",
    "magic": "162-370",
    "synthesisGroup": "Magic Damper",
    "price": "Not sold",
    "sellValue": "34,030 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "40",
    "masterExp": "191,040",
    "upgradesTo": "Kain's Lance Lv.25",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-kain-s-lance-132",
    "name": "Kain's Lance",
    "character": "Fang",
    "ability": "ATB Gauge +1 · Hindrance",
    "strength": "—",
    "magic": "266-941",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "89,525 gil",
    "rank": "11",
    "upgradeCost": "4,400+275/lv",
    "maxLevel": "99",
    "masterExp": "1,769,625",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-punisher-133",
    "name": "Punisher",
    "character": "Fang",
    "ability": "Stagger: TP Charge",
    "strength": "20-100",
    "magic": "31-151",
    "synthesisGroup": "Magic Wall",
    "price": "31,000 gil",
    "sellValue": "15,500 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "20",
    "masterExp": "70,850",
    "upgradesTo": "Banescissor Spear Lv.17",
    "catalyst": "Scarletite",
    "firstChapter": "12",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "31,000 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-wpn-banescissor-spear-134",
    "name": "Banescissor Spear",
    "character": "Fang",
    "ability": "Stagger: TP Charge II",
    "strength": "102-222",
    "magic": "150-318",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "48,700 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "40",
    "masterExp": "284,960",
    "upgradesTo": "Kain's Lance Lv.33",
    "catalyst": "Trapezohedron",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-kain-s-lance-135",
    "name": "Kain's Lance",
    "character": "Fang",
    "ability": "ATB Gauge +1 · Stagger: TP Charge II",
    "strength": "182-517",
    "magic": "262-731",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "120,125 gil",
    "rank": "11",
    "upgradeCost": "4,400+275/lv",
    "maxLevel": "99",
    "masterExp": "1,769,625",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "12"
  },
  {
    "id": "ff13-wpn-pandoran-spear-136",
    "name": "Pandoran Spear",
    "character": "Fang",
    "ability": "Improved Debilitation",
    "strength": "20-100",
    "magic": "31-151",
    "synthesisGroup": "Buff Duration",
    "price": "16,200 gil",
    "sellValue": "8,100 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "20",
    "masterExp": "70,850",
    "upgradesTo": "Calamity Spear Lv.16",
    "catalyst": "Scarletite",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "16,200 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-wpn-calamity-spear-137",
    "name": "Calamity Spear",
    "character": "Fang",
    "ability": "Improved Debilitation II",
    "strength": "97-222",
    "magic": "143-318",
    "synthesisGroup": "Buff Duration",
    "price": "Not sold",
    "sellValue": "28,935 gil",
    "rank": "8",
    "upgradeCost": "3,000+240/lv",
    "maxLevel": "40",
    "masterExp": "307,200",
    "upgradesTo": "Kain's Lance Lv.35",
    "catalyst": "Trapezohedron",
    "firstChapter": "9"
  },
  {
    "id": "ff13-wpn-kain-s-lance-138",
    "name": "Kain's Lance",
    "character": "Fang",
    "ability": "ATB Gauge +1 · Improved Debilitation II",
    "strength": "226-616",
    "magic": "310-830",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "89,555 gil",
    "rank": "11",
    "upgradeCost": "4,400+275/lv",
    "maxLevel": "99",
    "masterExp": "1,769,625",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-taming-pole-139",
    "name": "Taming Pole",
    "character": "Fang",
    "ability": "Stagger Lock",
    "strength": "23-148",
    "magic": "23-148",
    "synthesisGroup": "Random: Instant Chain",
    "price": "27,000 gil",
    "sellValue": "13,500 gil",
    "rank": "4",
    "upgradeCost": "800+116/lv",
    "maxLevel": "25",
    "masterExp": "54,800",
    "upgradesTo": "Venus Gospel Lv.19",
    "catalyst": "Uraninite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Gilgamesh, Inc.",
        "price": "27,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-wpn-venus-gospel-140",
    "name": "Venus Gospel",
    "character": "Fang",
    "ability": "Stagger Lock",
    "strength": "138-390",
    "magic": "138-390",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "41,418 gil",
    "rank": "6",
    "upgradeCost": "1,500+168/lv",
    "maxLevel": "60",
    "masterExp": "387,360",
    "upgradesTo": "Kain's Lance Lv.40",
    "catalyst": "Trapezohedron",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-kain-s-lance-141",
    "name": "Kain's Lance",
    "character": "Fang",
    "ability": "ATB Gauge +1 · Stagger Lock",
    "strength": "381-921",
    "magic": "381-921",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "121,875 gil",
    "rank": "11",
    "upgradeCost": "4,400+275/lv",
    "maxLevel": "99",
    "masterExp": "1,769,625",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-wpn-gae-bolg-142",
    "name": "Gae Bolg",
    "character": "Fang",
    "ability": "Improved Counter",
    "strength": "23-103",
    "magic": "12-92",
    "synthesisGroup": "Buff Duration",
    "price": "13,100 gil",
    "sellValue": "6,550 gil",
    "rank": "5",
    "upgradeCost": "1,500+215/lv",
    "maxLevel": "20",
    "masterExp": "70,850",
    "upgradesTo": "Gungnir Lv.17",
    "catalyst": "Scarletite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Plautus's Workshop",
        "price": "13,100 gil",
        "chapter": "8"
      }
    ]
  },
  {
    "id": "ff13-wpn-gungnir-143",
    "name": "Gungnir",
    "character": "Fang",
    "ability": "Improved Counter II",
    "strength": "110-230",
    "magic": "100-220",
    "synthesisGroup": "Buff Duration",
    "price": "Not sold",
    "sellValue": "25,430 gil",
    "rank": "8",
    "upgradeCost": "2,600+232/lv",
    "maxLevel": "40",
    "masterExp": "284,960",
    "upgradesTo": "Kain's Lance Lv.33",
    "catalyst": "Trapezohedron",
    "firstChapter": "9"
  },
  {
    "id": "ff13-wpn-kain-s-lance-144",
    "name": "Kain's Lance",
    "character": "Fang",
    "ability": "ATB Gauge +1 · Improved Counter II",
    "strength": "240-642",
    "magic": "240-642",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "79,402 gil",
    "rank": "11",
    "upgradeCost": "4,400+275/lv",
    "maxLevel": "99",
    "masterExp": "1,769,625",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  }
];

export const FF13_ACCESSORIES_CATALOG: Ff13AccessoryCatalogEntry[] = [
  {
    "id": "ff13-acc-iron-bangle-001",
    "name": "Iron Bangle",
    "ability": "HP: +X",
    "bonus": "50-120",
    "synthesisGroup": "High HP: Power Surge",
    "price": "500 gil",
    "sellValue": "250 gil",
    "rank": "1",
    "upgradeCost": "100+28/lv",
    "maxLevel": "5",
    "masterExp": "780",
    "upgradesTo": "Silver Bangle Lv.4",
    "catalyst": "Millerite",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "500 gil",
        "chapter": "2"
      }
    ]
  },
  {
    "id": "ff13-acc-silver-bangle-002",
    "name": "Silver Bangle",
    "ability": "HP: +X",
    "bonus": "100-180",
    "synthesisGroup": "Physical Wall",
    "price": "800 gil",
    "sellValue": "400 gil",
    "rank": "2",
    "upgradeCost": "200+56/lv",
    "maxLevel": "5",
    "masterExp": "1,560",
    "upgradesTo": "Tungsten Bangle Lv.4",
    "catalyst": "Rhodochrosite",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "800 gil",
        "chapter": "4"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-072",
        "enemyName": "Garuda Interceptor",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-tungsten-bangle-003",
    "name": "Tungsten Bangle",
    "ability": "HP: +X",
    "bonus": "150-230",
    "synthesisGroup": "Low HP: Power Surge",
    "price": "1,500 gil",
    "sellValue": "750 gil",
    "rank": "3",
    "upgradeCost": "330+99/lv",
    "maxLevel": "10",
    "masterExp": "7,755",
    "upgradesTo": "Titanium Bangle Lv.9",
    "catalyst": "Cobaltite",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "1,500 gil",
        "chapter": "5"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-074",
        "enemyName": "Aster Protoflorian",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-titanium-bangle-004",
    "name": "Titanium Bangle",
    "ability": "HP: +X",
    "bonus": "200-280",
    "synthesisGroup": "Damage Wall",
    "price": "3,600 gil",
    "sellValue": "1,800 gil",
    "rank": "4",
    "upgradeCost": "440+132/lv",
    "maxLevel": "10",
    "masterExp": "10,340",
    "upgradesTo": "Gold Bangle Lv.9",
    "catalyst": "Perovskite",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,600 gil",
        "chapter": "9"
      }
    ]
  },
  {
    "id": "ff13-acc-gold-bangle-005",
    "name": "Gold Bangle",
    "ability": "HP: +X",
    "bonus": "250-350",
    "synthesisGroup": "Magic Wall",
    "price": "9,000 gil",
    "sellValue": "4,500 gil",
    "rank": "5",
    "upgradeCost": "550+165/lv",
    "maxLevel": "10",
    "masterExp": "12,925",
    "upgradesTo": "Mythril Bangle Lv.9",
    "catalyst": "Uraninite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "9,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-acc-mythril-bangle-006",
    "name": "Mythril Bangle",
    "ability": "HP: +X",
    "bonus": "300-450",
    "synthesisGroup": "High HP: Power Surge",
    "price": "15,000 gil",
    "sellValue": "7,500 gil",
    "rank": "6",
    "upgradeCost": "720+228/lv",
    "maxLevel": "15",
    "masterExp": "34,740",
    "upgradesTo": "Platinum Bangle Lv.13",
    "catalyst": "Mnar Stone",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "15,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-platinum-bangle-007",
    "name": "Platinum Bangle",
    "ability": "HP: +X",
    "bonus": "400-600",
    "synthesisGroup": "Physical Wall",
    "price": "48,000 gil",
    "sellValue": "24,000 gil",
    "rank": "7",
    "upgradeCost": "910+301/lv",
    "maxLevel": "20",
    "masterExp": "75,390",
    "upgradesTo": "Diamond Bangle Lv.18",
    "catalyst": "Scarletite",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "Sanctum Labs",
        "price": "48,000 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-acc-diamond-bangle-008",
    "name": "Diamond Bangle",
    "ability": "HP: +X",
    "bonus": "500-1000",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "36,000 gil",
    "rank": "8",
    "upgradeCost": "1,120+384/lv",
    "maxLevel": "25",
    "masterExp": "143,200",
    "upgradesTo": "Adamant Bangle Lv.23",
    "catalyst": "Adamantite",
    "firstChapter": "10"
  },
  {
    "id": "ff13-acc-adamant-bangle-009",
    "name": "Adamant Bangle",
    "ability": "HP: +X",
    "bonus": "800-1500",
    "synthesisGroup": "Damage Wall",
    "price": "Not sold",
    "sellValue": "50,000 gil",
    "rank": "9",
    "upgradeCost": "1,350+477/lv",
    "maxLevel": "35",
    "masterExp": "331,065",
    "upgradesTo": "Wurtzite Bangle Lv.32",
    "catalyst": "Dark Matter",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-wurtzite-bangle-010",
    "name": "Wurtzite Bangle",
    "ability": "HP: +X",
    "bonus": "2430-3000",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "177,838 gil",
    "rank": "10",
    "upgradeCost": "1,600+580/lv",
    "maxLevel": "50",
    "masterExp": "790,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-power-wristband-011",
    "name": "Power Wristband",
    "ability": "Strength: +X",
    "bonus": "20-60",
    "synthesisGroup": "Physical Wall",
    "price": "1,000 gil",
    "sellValue": "500 gil",
    "rank": "2",
    "upgradeCost": "520+212/lv",
    "maxLevel": "5",
    "masterExp": "4,720",
    "upgradesTo": "Brawler's Wristband Lv.4",
    "catalyst": "Cobaltite",
    "firstChapter": "2",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "1,000 gil",
        "chapter": "3"
      }
    ]
  },
  {
    "id": "ff13-acc-brawler-s-wristband-012",
    "name": "Brawler's Wristband",
    "ability": "Strength: +X",
    "bonus": "50-120",
    "synthesisGroup": "Physical Wall",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "4",
    "upgradeCost": "1,040+424/lv",
    "maxLevel": "10",
    "masterExp": "29,480",
    "upgradesTo": "Warrior's Wristband Lv.8",
    "catalyst": "Uraninite",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "9"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-212",
        "enemyName": "Geiseric",
        "slot": "Common",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-acc-warrior-s-wristband-013",
    "name": "Warrior's Wristband",
    "ability": "Strength: +X",
    "bonus": "100-180",
    "synthesisGroup": "Physical Wall",
    "price": "10,000 gil",
    "sellValue": "5,000 gil",
    "rank": "6",
    "upgradeCost": "1,560+636/lv",
    "maxLevel": "10",
    "masterExp": "44,220",
    "upgradesTo": "Power Glove Lv.9",
    "catalyst": "Scarletite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "10,000 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-acc-power-glove-014",
    "name": "Power Glove",
    "ability": "Strength: +X",
    "bonus": "150-250",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "13,500 gil",
    "rank": "8",
    "upgradeCost": "2,080+848/lv",
    "maxLevel": "10",
    "masterExp": "58,960",
    "upgradesTo": "Kaiser Knuckles Lv.9",
    "catalyst": "Dark Matter",
    "firstChapter": "9"
  },
  {
    "id": "ff13-acc-kaiser-knuckles-015",
    "name": "Kaiser Knuckles",
    "ability": "Strength: +X",
    "bonus": "280-300",
    "synthesisGroup": "Ethereal Mantle",
    "price": "Not sold",
    "sellValue": "36,180 gil",
    "rank": "10",
    "upgradeCost": "2,600+1060/lv",
    "maxLevel": "10",
    "masterExp": "73,700",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-magician-s-mark-016",
    "name": "Magician's Mark",
    "ability": "Magic: +X",
    "bonus": "20-60",
    "synthesisGroup": "Magic Wall",
    "price": "1,000 gil",
    "sellValue": "500 gil",
    "rank": "2",
    "upgradeCost": "520+212/lv",
    "maxLevel": "5",
    "masterExp": "4,720",
    "upgradesTo": "Shaman's Mark Lv.4",
    "catalyst": "Cobaltite",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "1,000 gil",
        "chapter": "3"
      }
    ]
  },
  {
    "id": "ff13-acc-shaman-s-mark-017",
    "name": "Shaman's Mark",
    "ability": "Magic: +X",
    "bonus": "50-120",
    "synthesisGroup": "Magic Wall",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "4",
    "upgradeCost": "1,040+424/lv",
    "maxLevel": "10",
    "masterExp": "29,480",
    "upgradesTo": "Sorcerer's Mark Lv.8",
    "catalyst": "Uraninite",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "9"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-208",
        "enemyName": "Raktavija",
        "slot": "Common",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-acc-sorcerer-s-mark-018",
    "name": "Sorcerer's Mark",
    "ability": "Magic: +X",
    "bonus": "100-180",
    "synthesisGroup": "Magic Wall",
    "price": "10,000 gil",
    "sellValue": "5,000 gil",
    "rank": "6",
    "upgradeCost": "1,560+636/lv",
    "maxLevel": "10",
    "masterExp": "44,220",
    "upgradesTo": "Weirding Glyph Lv.9",
    "catalyst": "Scarletite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "10,000 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-acc-weirding-glyph-019",
    "name": "Weirding Glyph",
    "ability": "Magic: +X",
    "bonus": "150-250",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "13,500 gil",
    "rank": "8",
    "upgradeCost": "2,080+848/lv",
    "maxLevel": "10",
    "masterExp": "58,960",
    "upgradesTo": "Magistral Crest Lv.9",
    "catalyst": "Dark Matter",
    "firstChapter": "9"
  },
  {
    "id": "ff13-acc-magistral-crest-020",
    "name": "Magistral Crest",
    "ability": "Magic: +X",
    "bonus": "280-300",
    "synthesisGroup": "Magic Damper",
    "price": "Not sold",
    "sellValue": "36,180 gil",
    "rank": "10",
    "upgradeCost": "2,600+1060/lv",
    "maxLevel": "10",
    "masterExp": "73,700",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-black-belt-021",
    "name": "Black Belt",
    "ability": "Resist Physical: +X%",
    "bonus": "10-20",
    "synthesisGroup": "Physical Wall",
    "price": "4,500 gil",
    "sellValue": "2,250 gil",
    "rank": "3",
    "upgradeCost": "480+198/lv",
    "maxLevel": "5",
    "masterExp": "4,380",
    "upgradesTo": "General's Belt Lv.4",
    "catalyst": "Uraninite",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "4,500 gil",
        "chapter": "4"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-212",
        "enemyName": "Geiseric",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "ff13-acc-general-s-belt-022",
    "name": "General's Belt",
    "ability": "Resist Physical: +X%",
    "bonus": "15-25",
    "synthesisGroup": "Physical Wall",
    "price": "12,000 gil",
    "sellValue": "6,000 gil",
    "rank": "6",
    "upgradeCost": "960+396/lv",
    "maxLevel": "10",
    "masterExp": "27,420",
    "upgradesTo": "Champion's Belt Lv.8",
    "catalyst": "Adamantite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "12,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-acc-champion-s-belt-023",
    "name": "Champion's Belt",
    "ability": "Resist Physical: +X%",
    "bonus": "27-30",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "21,468 gil",
    "rank": "9",
    "upgradeCost": "1,440+594/lv",
    "maxLevel": "10",
    "masterExp": "41,130",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-rune-bracelet-024",
    "name": "Rune Bracelet",
    "ability": "Resist Magic: +X%",
    "bonus": "10-20",
    "synthesisGroup": "Magic Wall",
    "price": "4,500 gil",
    "sellValue": "2,250 gil",
    "rank": "3",
    "upgradeCost": "480+198/lv",
    "maxLevel": "5",
    "masterExp": "4,380",
    "upgradesTo": "Witch's Bracelet Lv.4",
    "catalyst": "Uraninite",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "4,500 gil",
        "chapter": "4"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-208",
        "enemyName": "Raktavija",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "ff13-acc-witch-s-bracelet-025",
    "name": "Witch's Bracelet",
    "ability": "Resist Magic: +X%",
    "bonus": "15-25",
    "synthesisGroup": "Magic Wall",
    "price": "12,000 gil",
    "sellValue": "6,000 gil",
    "rank": "6",
    "upgradeCost": "960+396/lv",
    "maxLevel": "10",
    "masterExp": "27,420",
    "upgradesTo": "Magus's Bracelet Lv.8",
    "catalyst": "Adamantite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "12,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-acc-magus-s-bracelet-026",
    "name": "Magus's Bracelet",
    "ability": "Resist Magic: +X%",
    "bonus": "27-30",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "21,468 gil",
    "rank": "9",
    "upgradeCost": "1,440+594/lv",
    "maxLevel": "10",
    "masterExp": "41,130",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-royal-armlet-027",
    "name": "Royal Armlet",
    "ability": "Resist Damage: +X%",
    "bonus": "5-15",
    "synthesisGroup": "—",
    "price": "200,000 gil",
    "sellValue": "20,000 gil",
    "rank": "8",
    "upgradeCost": "1,000+264/lv",
    "maxLevel": "10",
    "masterExp": "21,880",
    "upgradesTo": "Imperial Armlet Lv.✩",
    "catalyst": "Dark Matter",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "Sanctum Labs",
        "price": "200,000 gil",
        "chapter": "12"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-080",
        "enemyName": "The Proudclad (2nd Fight (Edenhall))",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-imperial-armlet-028",
    "name": "Imperial Armlet",
    "ability": "Resist Damage: +X%",
    "bonus": "10-20",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "50,000 gil",
    "rank": "10",
    "upgradeCost": "1,500+330/lv",
    "maxLevel": "5",
    "masterExp": "10,800",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-078",
        "enemyName": "Tiamat Eliminator",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-ember-ring-029",
    "name": "Ember Ring",
    "ability": "Resist Fire: +X%",
    "bonus": "20-30",
    "synthesisGroup": "Fire Damage",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "rank": "2",
    "upgradeCost": "200+26/lv",
    "maxLevel": "5",
    "masterExp": "1,260",
    "upgradesTo": "Blaze Ring Lv.3",
    "catalyst": "Cobaltite",
    "firstChapter": "4"
  },
  {
    "id": "ff13-acc-blaze-ring-030",
    "name": "Blaze Ring",
    "ability": "Resist Fire: +X%",
    "bonus": "25-35",
    "synthesisGroup": "Fire Damage",
    "price": "Not sold",
    "sellValue": "3,000 gil",
    "rank": "4",
    "upgradeCost": "500+112/lv",
    "maxLevel": "5",
    "masterExp": "3,620",
    "upgradesTo": "Salamandrine Ring Lv.4",
    "catalyst": "Uraninite",
    "firstChapter": "4"
  },
  {
    "id": "ff13-acc-salamandrine-ring-031",
    "name": "Salamandrine Ring",
    "ability": "Resist Fire: +X%",
    "bonus": "36-40",
    "synthesisGroup": "Fire Damage",
    "price": "Not sold",
    "sellValue": "5,588 gil",
    "rank": "6",
    "upgradeCost": "900+198/lv",
    "maxLevel": "5",
    "masterExp": "6,480",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-frost-ring-032",
    "name": "Frost Ring",
    "ability": "Resist Ice: +X%",
    "bonus": "20-30",
    "synthesisGroup": "Ice Damage",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "rank": "2",
    "upgradeCost": "200+26/lv",
    "maxLevel": "5",
    "masterExp": "1,260",
    "upgradesTo": "Icicle Ring Lv.3",
    "catalyst": "Cobaltite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-icicle-ring-033",
    "name": "Icicle Ring",
    "ability": "Resist Ice: +X%",
    "bonus": "29-35",
    "synthesisGroup": "Ice Damage",
    "price": "Not sold",
    "sellValue": "3,174 gil",
    "rank": "4",
    "upgradeCost": "500+112/lv",
    "maxLevel": "5",
    "masterExp": "3,620",
    "upgradesTo": "Boreal Ring Lv.4",
    "catalyst": "Uraninite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-boreal-ring-034",
    "name": "Boreal Ring",
    "ability": "Resist Ice: +X%",
    "bonus": "36-40",
    "synthesisGroup": "Ice Damage",
    "price": "Not sold",
    "sellValue": "5,588 gil",
    "rank": "6",
    "upgradeCost": "900+198/lv",
    "maxLevel": "5",
    "masterExp": "6,480",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-spark-ring-035",
    "name": "Spark Ring",
    "ability": "Resist Lightning: +X%",
    "bonus": "20-30",
    "synthesisGroup": "Lightning Damage",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "rank": "2",
    "upgradeCost": "200+26/lv",
    "maxLevel": "5",
    "masterExp": "1,260",
    "upgradesTo": "Fulmen Ring Lv.3",
    "catalyst": "Cobaltite",
    "firstChapter": "3"
  },
  {
    "id": "ff13-acc-fulmen-ring-036",
    "name": "Fulmen Ring",
    "ability": "Resist Lightning: +X%",
    "bonus": "25-35",
    "synthesisGroup": "Lightning Damage",
    "price": "Not sold",
    "sellValue": "3,000 gil",
    "rank": "4",
    "upgradeCost": "500+112/lv",
    "maxLevel": "5",
    "masterExp": "3,620",
    "upgradesTo": "Raijin Ring Lv.4",
    "catalyst": "Uraninite",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-124",
        "enemyName": "Enlil",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-raijin-ring-037",
    "name": "Raijin Ring",
    "ability": "Resist Lightning: +X%",
    "bonus": "36-40",
    "synthesisGroup": "Lightning Damage",
    "price": "Not sold",
    "sellValue": "5,588 gil",
    "rank": "6",
    "upgradeCost": "900+198/lv",
    "maxLevel": "5",
    "masterExp": "6,480",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-aqua-ring-038",
    "name": "Aqua Ring",
    "ability": "Resist Water: +X%",
    "bonus": "20-30",
    "synthesisGroup": "Water Damage",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "rank": "2",
    "upgradeCost": "200+26/lv",
    "maxLevel": "5",
    "masterExp": "1,260",
    "upgradesTo": "Riptide Ring Lv.3",
    "catalyst": "Cobaltite",
    "firstChapter": "6"
  },
  {
    "id": "ff13-acc-riptide-ring-039",
    "name": "Riptide Ring",
    "ability": "Resist Water: +X%",
    "bonus": "25-35",
    "synthesisGroup": "Water Damage",
    "price": "Not sold",
    "sellValue": "3,000 gil",
    "rank": "4",
    "upgradeCost": "500+112/lv",
    "maxLevel": "5",
    "masterExp": "3,620",
    "upgradesTo": "Nereid Ring Lv.4",
    "catalyst": "Uraninite",
    "firstChapter": "6",
    "droppedBy": [
      {
        "enemyId": "intel-123",
        "enemyName": "Enki",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-nereid-ring-040",
    "name": "Nereid Ring",
    "ability": "Resist Water: +X%",
    "bonus": "36-40",
    "synthesisGroup": "Water Damage",
    "price": "Not sold",
    "sellValue": "5,588 gil",
    "rank": "6",
    "upgradeCost": "900+198/lv",
    "maxLevel": "5",
    "masterExp": "6,480",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-zephyr-ring-041",
    "name": "Zephyr Ring",
    "ability": "Resist Wind: +X%",
    "bonus": "20-30",
    "synthesisGroup": "Wind Damage",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "rank": "2",
    "upgradeCost": "200+26/lv",
    "maxLevel": "5",
    "masterExp": "1,260",
    "upgradesTo": "Gale Ring Lv.3",
    "catalyst": "Cobaltite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-gale-ring-042",
    "name": "Gale Ring",
    "ability": "Resist Wind: +X%",
    "bonus": "25-35",
    "synthesisGroup": "Wind Damage",
    "price": "Not sold",
    "sellValue": "3,000 gil",
    "rank": "4",
    "upgradeCost": "500+112/lv",
    "maxLevel": "5",
    "masterExp": "3,620",
    "upgradesTo": "Sylphid Ring Lv.4",
    "catalyst": "Uraninite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-sylphid-ring-043",
    "name": "Sylphid Ring",
    "ability": "Resist Wind: +X%",
    "bonus": "36-40",
    "synthesisGroup": "Wind Damage",
    "price": "Not sold",
    "sellValue": "5,588 gil",
    "rank": "6",
    "upgradeCost": "900+198/lv",
    "maxLevel": "5",
    "masterExp": "6,480",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-clay-ring-044",
    "name": "Clay Ring",
    "ability": "Resist Earth: +X%",
    "bonus": "20-30",
    "synthesisGroup": "Earth Damage",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "rank": "2",
    "upgradeCost": "200+26/lv",
    "maxLevel": "5",
    "masterExp": "1,260",
    "upgradesTo": "Siltstone Ring Lv.3",
    "catalyst": "Cobaltite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-siltstone-ring-045",
    "name": "Siltstone Ring",
    "ability": "Resist Earth: +X%",
    "bonus": "25-35",
    "synthesisGroup": "Earth Damage",
    "price": "Not sold",
    "sellValue": "3,000 gil",
    "rank": "4",
    "upgradeCost": "500+112/lv",
    "maxLevel": "5",
    "masterExp": "3,620",
    "upgradesTo": "Gaian Ring Lv.4",
    "catalyst": "Uraninite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-gaian-ring-046",
    "name": "Gaian Ring",
    "ability": "Resist Earth: +X%",
    "bonus": "36-40",
    "synthesisGroup": "Earth Damage",
    "price": "Not sold",
    "sellValue": "5,588 gil",
    "rank": "6",
    "upgradeCost": "900+198/lv",
    "maxLevel": "5",
    "masterExp": "6,480",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-giant-s-glove-047",
    "name": "Giant's Glove",
    "ability": "Resist Debrave: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Debrave Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Warlord's Glove Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-warlord-s-glove-048",
    "name": "Warlord's Glove",
    "ability": "Resist Debrave: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Debrave Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-glass-buckle-049",
    "name": "Glass Buckle",
    "ability": "Resist Defaith: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Defaith Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Tektite Buckle Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-acc-tektite-buckle-050",
    "name": "Tektite Buckle",
    "ability": "Resist Defaith: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Defaith Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-metal-armband-051",
    "name": "Metal Armband",
    "ability": "Resist Deprotect: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Deprotect Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Ceramic Armband Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "5"
      }
    ]
  },
  {
    "id": "ff13-acc-ceramic-armband-052",
    "name": "Ceramic Armband",
    "ability": "Resist Deprotect: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Deprotect Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-serenity-sachet-053",
    "name": "Serenity Sachet",
    "ability": "Resist Deshell: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Deshell Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Safeguard Sachet Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "5"
      }
    ]
  },
  {
    "id": "ff13-acc-safeguard-sachet-054",
    "name": "Safeguard Sachet",
    "ability": "Resist Deshell: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Deshell Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-glass-orb-055",
    "name": "Glass Orb",
    "ability": "Resist Slow: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Slow Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Dragonfly Orb Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "9"
      }
    ]
  },
  {
    "id": "ff13-acc-dragonfly-orb-056",
    "name": "Dragonfly Orb",
    "ability": "Resist Slow: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Slow Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "9"
  },
  {
    "id": "ff13-acc-star-pendant-057",
    "name": "Star Pendant",
    "ability": "Resist Poison: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Poison Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Starfall Pendant Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "7"
      }
    ]
  },
  {
    "id": "ff13-acc-starfall-pendant-058",
    "name": "Starfall Pendant",
    "ability": "Resist Poison: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Poison Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-pearl-necklace-059",
    "name": "Pearl Necklace",
    "ability": "Resist Imperil: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Imperil Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Gemstone Necklace Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-gemstone-necklace-060",
    "name": "Gemstone Necklace",
    "ability": "Resist Imperil: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Imperil Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-warding-talisman-061",
    "name": "Warding Talisman",
    "ability": "Resist Curse: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Curse Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Hexbane Talisman Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-hexbane-talisman-062",
    "name": "Hexbane Talisman",
    "ability": "Resist Curse: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Curse Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-pain-dampener-063",
    "name": "Pain Dampener",
    "ability": "Resist Pain: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Pain Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Pain Deflector Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-acc-pain-deflector-064",
    "name": "Pain Deflector",
    "ability": "Resist Pain: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Pain Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "9"
  },
  {
    "id": "ff13-acc-white-cape-065",
    "name": "White Cape",
    "ability": "Resist Fog: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Fog Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Effulgent Cape Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-acc-effulgent-cape-066",
    "name": "Effulgent Cape",
    "ability": "Resist Fog: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Fog Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "9"
  },
  {
    "id": "ff13-acc-rainbow-anklet-067",
    "name": "Rainbow Anklet",
    "ability": "Resist Daze: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Daze Duration",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Moonbow Anklet Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-moonbow-anklet-068",
    "name": "Moonbow Anklet",
    "ability": "Resist Daze: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Daze Duration",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "10"
  },
  {
    "id": "ff13-acc-cherub-s-crown-069",
    "name": "Cherub's Crown",
    "ability": "Resist Death: +X%",
    "bonus": "30-45",
    "synthesisGroup": "Vampiric Strike",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "450+114/lv",
    "maxLevel": "5",
    "masterExp": "3,390",
    "upgradesTo": "Seraph's Crown Lv.4",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "B&W Outfitters",
        "price": "3,000 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-acc-seraph-s-crown-070",
    "name": "Seraph's Crown",
    "ability": "Resist Death: +X%",
    "bonus": "46-60",
    "synthesisGroup": "Vampiric Strike",
    "price": "Not sold",
    "sellValue": "4,438 gil",
    "rank": "5",
    "upgradeCost": "760+195/lv",
    "maxLevel": "10",
    "masterExp": "16,375",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-guardian-amulet-071",
    "name": "Guardian Amulet",
    "ability": "Critical: Protect",
    "bonus": "—",
    "synthesisGroup": "Physical Wall",
    "price": "5,000 gil",
    "sellValue": "2,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Shield Talisman Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "5,000 gil",
        "chapter": "8"
      }
    ]
  },
  {
    "id": "ff13-acc-shield-talisman-072",
    "name": "Shield Talisman",
    "ability": "Auto-Protect",
    "bonus": "—",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-auric-amulet-073",
    "name": "Auric Amulet",
    "ability": "Critical: Shell",
    "bonus": "—",
    "synthesisGroup": "Magic Wall",
    "price": "5,000 gil",
    "sellValue": "2,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Soulfont Talisman Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "5,000 gil",
        "chapter": "5",
        "notes": "Available after Field Trial Range N"
      }
    ]
  },
  {
    "id": "ff13-acc-soulfont-talisman-074",
    "name": "Soulfont Talisman",
    "ability": "Auto-Shell",
    "bonus": "—",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-watchman-s-amulet-075",
    "name": "Watchman's Amulet",
    "ability": "Critical: Veil",
    "bonus": "—",
    "synthesisGroup": "Buff Duration",
    "price": "5,000 gil",
    "sellValue": "2,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Shrouding Talisman Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "5,000 gil",
        "chapter": "6"
      }
    ]
  },
  {
    "id": "ff13-acc-shrouding-talisman-076",
    "name": "Shrouding Talisman",
    "ability": "Auto-Veil",
    "bonus": "—",
    "synthesisGroup": "Buff Duration",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-acc-hero-s-amulet-077",
    "name": "Hero's Amulet",
    "ability": "Critical: Bravery",
    "bonus": "—",
    "synthesisGroup": "Physical Wall",
    "price": "5,000 gil",
    "sellValue": "2,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Morale Talisman Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "5,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-acc-morale-talisman-078",
    "name": "Morale Talisman",
    "ability": "Auto-Bravery",
    "bonus": "—",
    "synthesisGroup": "Physical Wall",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "10"
  },
  {
    "id": "ff13-acc-saint-s-amulet-079",
    "name": "Saint's Amulet",
    "ability": "Critical: Faith",
    "bonus": "—",
    "synthesisGroup": "Magic Wall",
    "price": "5,000 gil",
    "sellValue": "2,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Blessed Talisman Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "5,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-acc-blessed-talisman-080",
    "name": "Blessed Talisman",
    "ability": "Auto-Faith",
    "bonus": "—",
    "synthesisGroup": "Magic Wall",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "9",
    "droppedBy": [
      {
        "enemyId": "intel-073",
        "enemyName": "Kalavinka Striker",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-zealot-s-amulet-081",
    "name": "Zealot's Amulet",
    "ability": "Critical: Vigilance",
    "bonus": "—",
    "synthesisGroup": "Vampiric Strike",
    "price": "5,000 gil",
    "sellValue": "2,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Battle Talisman Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "5,000 gil",
        "chapter": "11"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-215",
        "enemyName": "Attacus",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-acc-battle-talisman-082",
    "name": "Battle Talisman",
    "ability": "Auto-Vigilance",
    "bonus": "—",
    "synthesisGroup": "Vampiric Strike",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-215",
        "enemyName": "Attacus",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "ff13-acc-flamebane-brooch-083",
    "name": "Flamebane Brooch",
    "ability": "Critical: Barfire",
    "bonus": "—",
    "synthesisGroup": "Fire Damage",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Flameshield Earring Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-flameshield-earring-084",
    "name": "Flameshield Earring",
    "ability": "Auto-Barfire",
    "bonus": "—",
    "synthesisGroup": "Fire Damage",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-frostbane-brooch-085",
    "name": "Frostbane Brooch",
    "ability": "Critical: Barfrost",
    "bonus": "—",
    "synthesisGroup": "Ice Damage",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Frostshield Earring Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-frostshield-earring-086",
    "name": "Frostshield Earring",
    "ability": "Auto-Barfrost",
    "bonus": "—",
    "synthesisGroup": "Ice Damage",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-sparkbane-brooch-087",
    "name": "Sparkbane Brooch",
    "ability": "Critical: Barthunder",
    "bonus": "—",
    "synthesisGroup": "Lightning Damage",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Sparkshield Earring Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-sparkshield-earring-088",
    "name": "Sparkshield Earring",
    "ability": "Auto-Barthunder",
    "bonus": "—",
    "synthesisGroup": "Lightning Damage",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-aquabane-brooch-089",
    "name": "Aquabane Brooch",
    "ability": "Critical: Barwater",
    "bonus": "—",
    "synthesisGroup": "Water Damage",
    "price": "3,000 gil",
    "sellValue": "1,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Aquashield Earring Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Magical Moments",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-aquashield-earring-090",
    "name": "Aquashield Earring",
    "ability": "Auto-Barwater",
    "bonus": "—",
    "synthesisGroup": "Water Damage",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-hermes-sandals-091",
    "name": "Hermes Sandals",
    "ability": "Critical: Haste",
    "bonus": "—",
    "synthesisGroup": "ATB Rate",
    "price": "Not sold",
    "sellValue": "2,500 gil",
    "rank": "2",
    "upgradeCost": "600",
    "maxLevel": "1",
    "masterExp": "600",
    "upgradesTo": "Sprint Shoes Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "10"
  },
  {
    "id": "ff13-acc-sprint-shoes-092",
    "name": "Sprint Shoes",
    "ability": "Auto-Haste",
    "bonus": "—",
    "synthesisGroup": "ATB Rate",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "rank": "5",
    "upgradeCost": "1,500",
    "maxLevel": "1",
    "masterExp": "1,500",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "10"
  },
  {
    "id": "ff13-acc-tetradic-crown-093",
    "name": "Tetradic Crown",
    "ability": "Critical: Tetradefense",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "15,000 gil",
    "rank": "4",
    "upgradeCost": "1,000",
    "maxLevel": "1",
    "masterExp": "1,000",
    "upgradesTo": "Tetradic Tiara Lv.1",
    "catalyst": "Scarletite",
    "firstChapter": "10",
    "droppedBy": [
      {
        "enemyId": "intel-210",
        "enemyName": "Mithridates",
        "slot": "Common",
        "rate": "5%"
      },
      {
        "enemyId": "intel-211",
        "enemyName": "Bituitus",
        "slot": "Common",
        "rate": "5%"
      },
      {
        "enemyId": "intel-231",
        "enemyName": "Cid Raines",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-tetradic-tiara-094",
    "name": "Tetradic Tiara",
    "ability": "Auto-Tetradefense",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "40,000 gil",
    "rank": "8",
    "upgradeCost": "2,000",
    "maxLevel": "1",
    "masterExp": "2,000",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "10",
    "droppedBy": [
      {
        "enemyId": "intel-210",
        "enemyName": "Mithridates",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-211",
        "enemyName": "Bituitus",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-221",
        "enemyName": "Dahaka",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-whistlewind-scarf-095",
    "name": "Whistlewind Scarf",
    "ability": "ATB Advantage",
    "bonus": "—",
    "synthesisGroup": "ATB Rate",
    "price": "1,000 gil",
    "sellValue": "500 gil",
    "rank": "2",
    "upgradeCost": "350",
    "maxLevel": "1",
    "masterExp": "350",
    "upgradesTo": "Aurora Scarf Lv.1",
    "catalyst": "Rhodochrosite",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "Moogleworks",
        "price": "1,000 gil",
        "chapter": "10",
        "notes": "Available after Cid Raines fight"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-204",
        "enemyName": "Edimmu",
        "slot": "Common",
        "rate": "5%"
      },
      {
        "enemyId": "intel-206",
        "enemyName": "Penanggalan",
        "slot": "Common",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-acc-aurora-scarf-096",
    "name": "Aurora Scarf",
    "ability": "First Strike",
    "bonus": "—",
    "synthesisGroup": "ATB Rate",
    "price": "Not sold",
    "sellValue": "1,500 gil",
    "rank": "3",
    "upgradeCost": "525",
    "maxLevel": "1",
    "masterExp": "525",
    "upgradesTo": "Nimbletoe Boots Lv.1",
    "catalyst": "Cobaltite",
    "firstChapter": "9"
  },
  {
    "id": "ff13-acc-nimbletoe-boots-097",
    "name": "Nimbletoe Boots",
    "ability": "Improved Evasion",
    "bonus": "—",
    "synthesisGroup": "ATB Rate",
    "price": "6,000 gil",
    "sellValue": "3,000 gil",
    "rank": "4",
    "upgradeCost": "700",
    "maxLevel": "1",
    "masterExp": "700",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "Moogleworks",
        "price": "6,000 gil",
        "chapter": "11"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-204",
        "enemyName": "Edimmu",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-206",
        "enemyName": "Penanggalan",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "ff13-acc-survivalist-catalog-098",
    "name": "Survivalist Catalog",
    "ability": "Shroud Scavenger",
    "bonus": "—",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "3,500 gil",
    "rank": "5",
    "upgradeCost": "875",
    "maxLevel": "1",
    "masterExp": "875",
    "upgradesTo": "Collector Catalog Lv.1",
    "catalyst": "Uraninite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-collector-catalog-099",
    "name": "Collector Catalog",
    "ability": "Item Scavenger",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "100,000 gil",
    "sellValue": "50,000 gil",
    "rank": "6",
    "upgradeCost": "1,050",
    "maxLevel": "1",
    "masterExp": "1,050",
    "upgradesTo": "Connoisseur Catalog Lv.1",
    "catalyst": "Mnar Stone",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "Moogleworks",
        "price": "100,000 gil",
        "chapter": "10",
        "notes": "Available after Cid Raines fight"
      }
    ]
  },
  {
    "id": "ff13-acc-connoisseur-catalog-100",
    "name": "Connoisseur Catalog",
    "ability": "Item Collector",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "125,000 gil",
    "rank": "7",
    "upgradeCost": "1,225",
    "maxLevel": "1",
    "masterExp": "1,225",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "10"
  },
  {
    "id": "ff13-acc-hunter-s-friend-101",
    "name": "Hunter's Friend",
    "ability": "Kill: Libra",
    "bonus": "—",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "2,500 gil",
    "rank": "5",
    "upgradeCost": "875",
    "maxLevel": "1",
    "masterExp": "875",
    "upgradesTo": "Speed Sash Lv.1",
    "catalyst": "Uraninite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-speed-sash-102",
    "name": "Speed Sash",
    "ability": "Kill: ATB Charge",
    "bonus": "—",
    "synthesisGroup": "Random: Instant Chain",
    "price": "10,000 gil",
    "sellValue": "5,000 gil",
    "rank": "6",
    "upgradeCost": "1,050",
    "maxLevel": "1",
    "masterExp": "1,050",
    "upgradesTo": "Energy Sash Lv.1",
    "catalyst": "Mnar Stone",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Moogleworks",
        "price": "10,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-acc-energy-sash-103",
    "name": "Energy Sash",
    "ability": "Kill: TP Charge",
    "bonus": "—",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "7,500 gil",
    "rank": "7",
    "upgradeCost": "1,225",
    "maxLevel": "1",
    "masterExp": "1,225",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-doctor-s-code-104",
    "name": "Doctor's Code",
    "ability": "Improved Potions",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "2,500 gil",
    "rank": "2",
    "upgradeCost": "200",
    "maxLevel": "1",
    "masterExp": "200",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "2",
    "droppedBy": [
      {
        "enemyId": "intel-218",
        "enemyName": "Anima",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-gold-watch-105",
    "name": "Gold Watch",
    "ability": "Time Extension",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "10,000 gil",
    "rank": "3",
    "upgradeCost": "525",
    "maxLevel": "1",
    "masterExp": "525",
    "upgradesTo": "Champion's Badge Lv.1",
    "catalyst": "Cobaltite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-champion-s-badge-106",
    "name": "Champion's Badge",
    "ability": "Victory: TP Charge",
    "bonus": "—",
    "synthesisGroup": "Random: Instant Chain",
    "price": "Not sold",
    "sellValue": "5,000 gil",
    "rank": "4",
    "upgradeCost": "700",
    "maxLevel": "1",
    "masterExp": "700",
    "upgradesTo": "Survivalist Catalog Lv.1",
    "catalyst": "Perovskite",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-fire-charm-107",
    "name": "Fire Charm",
    "ability": "Random: Fire Eater",
    "bonus": "—",
    "synthesisGroup": "Fire Damage",
    "price": "Not sold",
    "sellValue": "7,500 gil",
    "rank": "5",
    "upgradeCost": "750",
    "maxLevel": "1",
    "masterExp": "750",
    "upgradesTo": "Twenty-sided Die Lv.1",
    "catalyst": "Mnar Stone",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-ice-charm-108",
    "name": "Ice Charm",
    "ability": "Random: Ice Eater",
    "bonus": "—",
    "synthesisGroup": "Ice Damage",
    "price": "Not sold",
    "sellValue": "7,500 gil",
    "rank": "5",
    "upgradeCost": "750",
    "maxLevel": "1",
    "masterExp": "750",
    "upgradesTo": "Twenty-sided Die Lv.1",
    "catalyst": "Mnar Stone",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-lightning-charm-109",
    "name": "Lightning Charm",
    "ability": "Random: Lightning Eater",
    "bonus": "—",
    "synthesisGroup": "Lightning Damage",
    "price": "Not sold",
    "sellValue": "7,500 gil",
    "rank": "5",
    "upgradeCost": "750",
    "maxLevel": "1",
    "masterExp": "750",
    "upgradesTo": "Twenty-sided Die Lv.1",
    "catalyst": "Mnar Stone",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-water-charm-110",
    "name": "Water Charm",
    "ability": "Random: Water Eater",
    "bonus": "—",
    "synthesisGroup": "Water Damage",
    "price": "Not sold",
    "sellValue": "7,500 gil",
    "rank": "5",
    "upgradeCost": "750",
    "maxLevel": "1",
    "masterExp": "750",
    "upgradesTo": "Twenty-sided Die Lv.1",
    "catalyst": "Mnar Stone",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-wind-charm-111",
    "name": "Wind Charm",
    "ability": "Random: Wind Eater",
    "bonus": "—",
    "synthesisGroup": "Wind Damage",
    "price": "Not sold",
    "sellValue": "7,500 gil",
    "rank": "5",
    "upgradeCost": "750",
    "maxLevel": "1",
    "masterExp": "750",
    "upgradesTo": "Twenty-sided Die Lv.1",
    "catalyst": "Mnar Stone",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-earth-charm-112",
    "name": "Earth Charm",
    "ability": "Random: Earth Eater",
    "bonus": "—",
    "synthesisGroup": "Earth Damage",
    "price": "Not sold",
    "sellValue": "7,500 gil",
    "rank": "5",
    "upgradeCost": "750",
    "maxLevel": "1",
    "masterExp": "750",
    "upgradesTo": "Twenty-sided Die Lv.1",
    "catalyst": "Mnar Stone",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-twenty-sided-die-113",
    "name": "Twenty-sided Die",
    "ability": "Random: Nullify Damage",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "22,500 gil",
    "rank": "7",
    "upgradeCost": "1,050",
    "maxLevel": "1",
    "masterExp": "1,050",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-217",
        "enemyName": "Vercingetorix",
        "slot": "Common",
        "rate": MISSION_64_DROP_RATES.common
      }
    ]
  },
  {
    "id": "ff13-acc-growth-egg-114",
    "name": "Growth Egg",
    "ability": "CP: x2",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "250,000 gil",
    "rank": "8",
    "upgradeCost": "7,000",
    "maxLevel": "1",
    "masterExp": "7,000",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-entite-ring-115",
    "name": "Entite Ring",
    "ability": "Resist Elements: +X%",
    "bonus": "10-25",
    "synthesisGroup": "—",
    "price": "120,000 gil",
    "sellValue": "60,000 gil",
    "rank": "5",
    "upgradeCost": "800+185/lv",
    "maxLevel": "15",
    "masterExp": "31,425",
    "upgradesTo": "Goddess's Favor Lv.✩",
    "catalyst": "Uraninite",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "Sanctum Labs",
        "price": "120,000 gil",
        "chapter": "12"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-222",
        "enemyName": "Barthandelus (1st Fight (Ch. 9))",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-goddess-s-favor-116",
    "name": "Goddess's Favor",
    "ability": "Rapid Recovery",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "10 gil",
    "rank": "6",
    "upgradeCost": "1,800",
    "maxLevel": "1",
    "masterExp": "1,800",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "9",
    "droppedBy": [
      {
        "enemyId": "intel-227",
        "enemyName": "Barthandelus (2nd Fight (Ch. 11))",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-acc-ribbon-117",
    "name": "Ribbon",
    "ability": "Resilience: +X%",
    "bonus": "20-25",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "10 gil",
    "rank": "9",
    "upgradeCost": "2,520+783/lv",
    "maxLevel": "5",
    "masterExp": "20,430",
    "upgradesTo": "Super Ribbon Lv.4",
    "catalyst": "Dark Matter",
    "firstChapter": "9",
    "droppedBy": [
      {
        "enemyId": "intel-171",
        "enemyName": "Flowering Cactuar",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-217",
        "enemyName": "Vercingetorix",
        "slot": "Rare",
        "rate": MISSION_64_DROP_RATES.rare
      }
    ]
  },
  {
    "id": "ff13-acc-super-ribbon-118",
    "name": "Super Ribbon",
    "ability": "Resilience: +X%",
    "bonus": "28-30",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "1,648 gil",
    "rank": "10",
    "upgradeCost": "5,000+1530/lv",
    "maxLevel": "5",
    "masterExp": "40,300",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-acc-genji-glove-119",
    "name": "Genji Glove",
    "ability": "Uncapped Damage",
    "bonus": "—",
    "synthesisGroup": "—",
    "price": "Not sold",
    "sellValue": "10 gil",
    "rank": "9",
    "upgradeCost": "11,250",
    "maxLevel": "1",
    "masterExp": "11,250",
    "upgradesTo": "—",
    "catalyst": "—",
    "firstChapter": "11"
  }
];

export const FF13_COMPONENTS_CATALOG: Ff13ComponentCatalogEntry[] = [
  {
    "id": "ff13-cmp-begrimed-claw-001",
    "name": "Begrimed Claw",
    "type": "Organic",
    "baseExp": "4",
    "rank": "1",
    "multiplier": "+4",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.133",
    "multPerGil": "0.133",
    "firstChapter": "3",
    "droppedBy": [
      {
        "enemyId": "intel-066",
        "enemyName": "Alpha Behemoth",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-067",
        "enemyName": "Lodestar Behemoth",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-068",
        "enemyName": "Proto-behemoth",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-150",
        "enemyName": "Feral Behemoth",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-151",
        "enemyName": "Greater Behemoth",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-152",
        "enemyName": "Kaiser Behemoth",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-153",
        "enemyName": "Behemoth King",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-154",
        "enemyName": "Humbaba",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-bestial-claw-002",
    "name": "Bestial Claw",
    "type": "Organic",
    "baseExp": "12",
    "rank": "3",
    "multiplier": "+10",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.150",
    "multPerGil": "0.125",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "8"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-066",
        "enemyName": "Alpha Behemoth",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-067",
        "enemyName": "Lodestar Behemoth",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-151",
        "enemyName": "Greater Behemoth",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-gargantuan-claw-003",
    "name": "Gargantuan Claw",
    "type": "Organic",
    "baseExp": "26",
    "rank": "5",
    "multiplier": "+15",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.173",
    "multPerGil": "0.100",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "11"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-153",
        "enemyName": "Behemoth King",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-hellish-talon-004",
    "name": "Hellish Talon",
    "type": "Organic",
    "baseExp": "45",
    "rank": "7",
    "multiplier": "+24",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.204",
    "multPerGil": "0.109",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-068",
        "enemyName": "Proto-behemoth",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-152",
        "enemyName": "Kaiser Behemoth",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-154",
        "enemyName": "Humbaba",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-shattered-bone-005",
    "name": "Shattered Bone",
    "type": "Organic",
    "baseExp": "4",
    "rank": "2",
    "multiplier": "+8",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.133",
    "multPerGil": "0.267",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-102",
        "enemyName": "Incubus",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-103",
        "enemyName": "Succubus",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-104",
        "enemyName": "Skata'ne",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-105",
        "enemyName": "Stikini",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-106",
        "enemyName": "Yaksha",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-107",
        "enemyName": "Yakshini",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-108",
        "enemyName": "Rakshasa",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-sturdy-bone-006",
    "name": "Sturdy Bone",
    "type": "Organic",
    "baseExp": "13",
    "rank": "4",
    "multiplier": "+14",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.163",
    "multPerGil": "0.175",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "6"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-102",
        "enemyName": "Incubus",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-103",
        "enemyName": "Succubus",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-104",
        "enemyName": "Skata'ne",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-105",
        "enemyName": "Stikini",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-otherworldly-bone-007",
    "name": "Otherworldly Bone",
    "type": "Organic",
    "baseExp": "27",
    "rank": "6",
    "multiplier": "+21",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.180",
    "multPerGil": "0.140",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-cmp-ancient-bone-008",
    "name": "Ancient Bone",
    "type": "Organic",
    "baseExp": "45",
    "rank": "8",
    "multiplier": "+31",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.204",
    "multPerGil": "0.141",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-106",
        "enemyName": "Yaksha",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-107",
        "enemyName": "Yakshini",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-108",
        "enemyName": "Rakshasa",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-moistened-scale-009",
    "name": "Moistened Scale",
    "type": "Organic",
    "baseExp": "3",
    "rank": "1",
    "multiplier": "+5",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.100",
    "multPerGil": "0.167",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-161",
        "enemyName": "Sahagin",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-162",
        "enemyName": "Dagonite",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-163",
        "enemyName": "Orobon",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-seapetal-scale-010",
    "name": "Seapetal Scale",
    "type": "Organic",
    "baseExp": "11",
    "rank": "3",
    "multiplier": "+11",
    "price": "Not sold",
    "sellValue": "40 gil",
    "expPerGil": "0.138",
    "multPerGil": "0.138",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-161",
        "enemyName": "Sahagin",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-abyssal-scale-011",
    "name": "Abyssal Scale",
    "type": "Organic",
    "baseExp": "25",
    "rank": "5",
    "multiplier": "+16",
    "price": "Not sold",
    "sellValue": "75 gil",
    "expPerGil": "0.167",
    "multPerGil": "0.107",
    "firstChapter": "9",
    "droppedBy": [
      {
        "enemyId": "intel-163",
        "enemyName": "Orobon",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-seaking-s-beard-012",
    "name": "Seaking's Beard",
    "type": "Organic",
    "baseExp": "43",
    "rank": "7",
    "multiplier": "+25",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.196",
    "multPerGil": "0.114",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-162",
        "enemyName": "Dagonite",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-segmented-carapace-013",
    "name": "Segmented Carapace",
    "type": "Organic",
    "baseExp": "5",
    "rank": "2",
    "multiplier": "+7",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.167",
    "multPerGil": "0.233",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-061",
        "enemyName": "Lucidon",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-062",
        "enemyName": "Thermadon",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-112",
        "enemyName": "Scalebeast",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-113",
        "enemyName": "Gurangatch",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-114",
        "enemyName": "Navidon",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-iron-shell-014",
    "name": "Iron Shell",
    "type": "Organic",
    "baseExp": "14",
    "rank": "4",
    "multiplier": "+13",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.175",
    "multPerGil": "0.163",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "8"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-061",
        "enemyName": "Lucidon",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-062",
        "enemyName": "Thermadon",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-112",
        "enemyName": "Scalebeast",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-armored-shell-015",
    "name": "Armored Shell",
    "type": "Organic",
    "baseExp": "29",
    "rank": "6",
    "multiplier": "+20",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.193",
    "multPerGil": "0.133",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-cmp-regenerating-carapace-016",
    "name": "Regenerating Carapace",
    "type": "Organic",
    "baseExp": "49",
    "rank": "8",
    "multiplier": "+30",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.223",
    "multPerGil": "0.136",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-113",
        "enemyName": "Gurangatch",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-114",
        "enemyName": "Navidon",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-chipped-fang-017",
    "name": "Chipped Fang",
    "type": "Organic",
    "baseExp": "5",
    "rank": "2",
    "multiplier": "+7",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.167",
    "multPerGil": "0.233",
    "firstChapter": "1",
    "droppedBy": [
      {
        "enemyId": "intel-053",
        "enemyName": "Pantheron",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-054",
        "enemyName": "Thexteron",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-055",
        "enemyName": "Adamantheron",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-081",
        "enemyName": "Silver Lobo",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-082",
        "enemyName": "Gorgonopsid",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-083",
        "enemyName": "Uridimmu",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-084",
        "enemyName": "Amam",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-085",
        "enemyName": "Mánagarmr",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-086",
        "enemyName": "Ugallu",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-087",
        "enemyName": "Megistotherian",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-wicked-fang-018",
    "name": "Wicked Fang",
    "type": "Organic",
    "baseExp": "14",
    "rank": "4",
    "multiplier": "+13",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.175",
    "multPerGil": "0.163",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "6"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-053",
        "enemyName": "Pantheron",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-054",
        "enemyName": "Thexteron",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-081",
        "enemyName": "Silver Lobo",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-monstrous-fang-019",
    "name": "Monstrous Fang",
    "type": "Organic",
    "baseExp": "29",
    "rank": "6",
    "multiplier": "+20",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.193",
    "multPerGil": "0.133",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "10"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-082",
        "enemyName": "Gorgonopsid",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-087",
        "enemyName": "Megistotherian",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-sinister-fang-020",
    "name": "Sinister Fang",
    "type": "Organic",
    "baseExp": "49",
    "rank": "8",
    "multiplier": "+30",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.223",
    "multPerGil": "0.136",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-055",
        "enemyName": "Adamantheron",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-083",
        "enemyName": "Uridimmu",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-084",
        "enemyName": "Amam",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-085",
        "enemyName": "Mánagarmr",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-086",
        "enemyName": "Ugallu",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-severed-wing-021",
    "name": "Severed Wing",
    "type": "Organic",
    "baseExp": "3",
    "rank": "1",
    "multiplier": "+6",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.100",
    "multPerGil": "0.200",
    "firstChapter": "6",
    "droppedBy": [
      {
        "enemyId": "intel-119",
        "enemyName": "Wyvern",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-120",
        "enemyName": "Svarog",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-121",
        "enemyName": "Amphisbaena",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-122",
        "enemyName": "Zirnitra",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-scaled-wing-022",
    "name": "Scaled Wing",
    "type": "Organic",
    "baseExp": "11",
    "rank": "3",
    "multiplier": "+12",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.138",
    "multPerGil": "0.150",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "6"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-119",
        "enemyName": "Wyvern",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-120",
        "enemyName": "Svarog",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-abominable-wing-023",
    "name": "Abominable Wing",
    "type": "Organic",
    "baseExp": "23",
    "rank": "5",
    "multiplier": "+17",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.153",
    "multPerGil": "0.113",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "10"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-076",
        "enemyName": "Ushumgal Subjugator (1st Fight (Rivera Towers))",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "intel-121",
        "enemyName": "Amphisbaena",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-menacing-wings-024",
    "name": "Menacing Wings",
    "type": "Organic",
    "baseExp": "40",
    "rank": "7",
    "multiplier": "+26",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.182",
    "multPerGil": "0.118",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-122",
        "enemyName": "Zirnitra",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-molted-tail-025",
    "name": "Molted Tail",
    "type": "Organic",
    "baseExp": "4",
    "rank": "2",
    "multiplier": "+8",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.133",
    "multPerGil": "0.267",
    "firstChapter": "5",
    "droppedBy": [
      {
        "enemyId": "intel-058",
        "enemyName": "Vespid",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-059",
        "enemyName": "Vespid Soldier",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-109",
        "enemyName": "Barbed Specter",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-110",
        "enemyName": "Triffid",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-111",
        "enemyName": "Mushussu",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-barbed-tail-026",
    "name": "Barbed Tail",
    "type": "Organic",
    "baseExp": "13",
    "rank": "4",
    "multiplier": "+14",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.163",
    "multPerGil": "0.175",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "8"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-058",
        "enemyName": "Vespid",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-059",
        "enemyName": "Vespid Soldier",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-109",
        "enemyName": "Barbed Specter",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-diabolic-tail-027",
    "name": "Diabolic Tail",
    "type": "Organic",
    "baseExp": "27",
    "rank": "6",
    "multiplier": "+21",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.180",
    "multPerGil": "0.140",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "11"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-110",
        "enemyName": "Triffid",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-entrancing-tail-028",
    "name": "Entrancing Tail",
    "type": "Organic",
    "baseExp": "45",
    "rank": "8",
    "multiplier": "+31",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.204",
    "multPerGil": "0.141",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-111",
        "enemyName": "Mushussu",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-torn-leather-029",
    "name": "Torn Leather",
    "type": "Organic",
    "baseExp": "3",
    "rank": "1",
    "multiplier": "+5",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.100",
    "multPerGil": "0.167",
    "firstChapter": "2",
    "droppedBy": [
      {
        "enemyId": "intel-056",
        "enemyName": "Zwerg Scandroid",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-057",
        "enemyName": "Zwerg Metrodroid",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-094",
        "enemyName": "Gremlin",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-095",
        "enemyName": "Garchimacera",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-096",
        "enemyName": "Imp",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-098",
        "enemyName": "Leyak",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-099",
        "enemyName": "Rangda",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-100",
        "enemyName": "Adroa",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-101",
        "enemyName": "Verdelet",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-thickened-hide-030",
    "name": "Thickened Hide",
    "type": "Organic",
    "baseExp": "11",
    "rank": "3",
    "multiplier": "+11",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.138",
    "multPerGil": "0.138",
    "firstChapter": "2",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "6"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-056",
        "enemyName": "Zwerg Scandroid",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-094",
        "enemyName": "Gremlin",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-095",
        "enemyName": "Garchimacera",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-smooth-hide-031",
    "name": "Smooth Hide",
    "type": "Organic",
    "baseExp": "25",
    "rank": "5",
    "multiplier": "+16",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.167",
    "multPerGil": "0.107",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "10"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-057",
        "enemyName": "Zwerg Metrodroid",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-096",
        "enemyName": "Imp",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-098",
        "enemyName": "Leyak",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-099",
        "enemyName": "Rangda",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-supple-leather-032",
    "name": "Supple Leather",
    "type": "Organic",
    "baseExp": "43",
    "rank": "7",
    "multiplier": "+25",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.196",
    "multPerGil": "0.114",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-100",
        "enemyName": "Adroa",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-101",
        "enemyName": "Verdelet",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-gummy-oil-033",
    "name": "Gummy Oil",
    "type": "Organic",
    "baseExp": "5",
    "rank": "2",
    "multiplier": "+6",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.167",
    "multPerGil": "0.200",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-060",
        "enemyName": "Frag Leech",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-115",
        "enemyName": "Crawler",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-116",
        "enemyName": "Noctilucale",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-117",
        "enemyName": "Alraune",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-118",
        "enemyName": "Rafflesia",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-fragrant-oil-034",
    "name": "Fragrant Oil",
    "type": "Organic",
    "baseExp": "15",
    "rank": "4",
    "multiplier": "+12",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.188",
    "multPerGil": "0.150",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "8"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-060",
        "enemyName": "Frag Leech",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-115",
        "enemyName": "Crawler",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-116",
        "enemyName": "Noctilucale",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-medicinal-oil-035",
    "name": "Medicinal Oil",
    "type": "Organic",
    "baseExp": "33",
    "rank": "6",
    "multiplier": "+19",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.220",
    "multPerGil": "0.127",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-cmp-esoteric-oil-036",
    "name": "Esoteric Oil",
    "type": "Organic",
    "baseExp": "49",
    "rank": "8",
    "multiplier": "+29",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.223",
    "multPerGil": "0.132",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-117",
        "enemyName": "Alraune",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-118",
        "enemyName": "Rafflesia",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-scraggly-wool-037",
    "name": "Scraggly Wool",
    "type": "Organic",
    "baseExp": "2",
    "rank": "1",
    "multiplier": "+7",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.067",
    "multPerGil": "0.233",
    "firstChapter": "7"
  },
  {
    "id": "ff13-cmp-rough-wool-038",
    "name": "Rough Wool",
    "type": "Organic",
    "baseExp": "10",
    "rank": "3",
    "multiplier": "+13",
    "price": "Not sold",
    "sellValue": "40 gil",
    "expPerGil": "0.125",
    "multPerGil": "0.163",
    "firstChapter": "4"
  },
  {
    "id": "ff13-cmp-thick-wool-039",
    "name": "Thick Wool",
    "type": "Organic",
    "baseExp": "21",
    "rank": "5",
    "multiplier": "+18",
    "price": "Not sold",
    "sellValue": "75 gil",
    "expPerGil": "0.140",
    "multPerGil": "0.120",
    "firstChapter": "11"
  },
  {
    "id": "ff13-cmp-fluffy-wool-040",
    "name": "Fluffy Wool",
    "type": "Organic",
    "baseExp": "36",
    "rank": "7",
    "multiplier": "+27",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.164",
    "multPerGil": "0.123",
    "firstChapter": "11"
  },
  {
    "id": "ff13-cmp-murky-ooze-041",
    "name": "Murky Ooze",
    "type": "Organic",
    "baseExp": "4",
    "rank": "2",
    "multiplier": "+8",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.133",
    "multPerGil": "0.267",
    "firstChapter": "6",
    "droppedBy": [
      {
        "enemyId": "intel-063",
        "enemyName": "Flanitor",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-064",
        "enemyName": "Flanborg",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-138",
        "enemyName": "Flan",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-139",
        "enemyName": "Dire Flan",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-140",
        "enemyName": "Monstrous Flan",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-141",
        "enemyName": "Rust Pudding",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-142",
        "enemyName": "Ferruginous Pudding",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-143",
        "enemyName": "Corrosive Custard",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-144",
        "enemyName": "Flandragora",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-145",
        "enemyName": "Hybrid Flora",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-146",
        "enemyName": "Phosphoric Ooze",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-147",
        "enemyName": "Alchemic Ooze",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-148",
        "enemyName": "Gelatitan",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-149",
        "enemyName": "Ectopudding",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-vibrant-ooze-042",
    "name": "Vibrant Ooze",
    "type": "Organic",
    "baseExp": "13",
    "rank": "4",
    "multiplier": "+14",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.163",
    "multPerGil": "0.175",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "8"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-063",
        "enemyName": "Flanitor",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-064",
        "enemyName": "Flanborg",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-144",
        "enemyName": "Flandragora",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-145",
        "enemyName": "Hybrid Flora",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-146",
        "enemyName": "Phosphoric Ooze",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-147",
        "enemyName": "Alchemic Ooze",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-transparent-ooze-043",
    "name": "Transparent Ooze",
    "type": "Organic",
    "baseExp": "27",
    "rank": "6",
    "multiplier": "+21",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.180",
    "multPerGil": "0.140",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "11"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-138",
        "enemyName": "Flan",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-139",
        "enemyName": "Dire Flan",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-140",
        "enemyName": "Monstrous Flan",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-wonder-gel-044",
    "name": "Wonder Gel",
    "type": "Organic",
    "baseExp": "51",
    "rank": "8",
    "multiplier": "+31",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.232",
    "multPerGil": "0.141",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-141",
        "enemyName": "Rust Pudding",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-142",
        "enemyName": "Ferruginous Pudding",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-143",
        "enemyName": "Corrosive Custard",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-148",
        "enemyName": "Gelatitan",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-149",
        "enemyName": "Ectopudding",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-fractured-horn-045",
    "name": "Fractured Horn",
    "type": "Organic",
    "baseExp": "3",
    "rank": "1",
    "multiplier": "+6",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.100",
    "multPerGil": "0.200",
    "firstChapter": "6",
    "droppedBy": [
      {
        "enemyId": "intel-155",
        "enemyName": "Goblin",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-156",
        "enemyName": "Goblin Chieftain",
        "slot": "Common"
      },
      {
        "enemyId": "intel-157",
        "enemyName": "Munchkin",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-158",
        "enemyName": "Munchkin Maestro",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-159",
        "enemyName": "Borgbear",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-160",
        "enemyName": "Borgbear Hero",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-spined-horn-046",
    "name": "Spined Horn",
    "type": "Organic",
    "baseExp": "11",
    "rank": "3",
    "multiplier": "+12",
    "price": "Not sold",
    "sellValue": "40 gil",
    "expPerGil": "0.138",
    "multPerGil": "0.150",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-157",
        "enemyName": "Munchkin",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-158",
        "enemyName": "Munchkin Maestro",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-fiendish-horn-047",
    "name": "Fiendish Horn",
    "type": "Organic",
    "baseExp": "23",
    "rank": "5",
    "multiplier": "+17",
    "price": "Not sold",
    "sellValue": "75 gil",
    "expPerGil": "0.153",
    "multPerGil": "0.113",
    "firstChapter": "9",
    "droppedBy": [
      {
        "enemyId": "intel-155",
        "enemyName": "Goblin",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-156",
        "enemyName": "Goblin Chieftain",
        "slot": "Rare"
      }
    ]
  },
  {
    "id": "ff13-cmp-infernal-horn-048",
    "name": "Infernal Horn",
    "type": "Organic",
    "baseExp": "40",
    "rank": "7",
    "multiplier": "+26",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.182",
    "multPerGil": "0.118",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-159",
        "enemyName": "Borgbear",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-160",
        "enemyName": "Borgbear Hero",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-strange-fluid-049",
    "name": "Strange Fluid",
    "type": "Organic",
    "baseExp": "5",
    "rank": "2",
    "multiplier": "+6",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.167",
    "multPerGil": "0.200",
    "firstChapter": "3",
    "droppedBy": [
      {
        "enemyId": "intel-088",
        "enemyName": "Bloodfang Bass",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-089",
        "enemyName": "Breshan Bass",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-090",
        "enemyName": "Hedge Frog",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-091",
        "enemyName": "Mud Frog",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-092",
        "enemyName": "Ceratosaur",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-093",
        "enemyName": "Ceratoraptor",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-enigmatic-fluid-050",
    "name": "Enigmatic Fluid",
    "type": "Organic",
    "baseExp": "15",
    "rank": "4",
    "multiplier": "+12",
    "price": "80 gil",
    "sellValue": "40 gil",
    "expPerGil": "0.188",
    "multPerGil": "0.150",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "80 gil",
        "chapter": "6"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-088",
        "enemyName": "Bloodfang Bass",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-089",
        "enemyName": "Breshan Bass",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-mysterious-fluid-051",
    "name": "Mysterious Fluid",
    "type": "Organic",
    "baseExp": "33",
    "rank": "6",
    "multiplier": "+19",
    "price": "150 gil",
    "sellValue": "75 gil",
    "expPerGil": "0.220",
    "multPerGil": "0.127",
    "firstChapter": "6",
    "shops": [
      {
        "shop": "Creature Comforts",
        "price": "150 gil",
        "chapter": "10"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-090",
        "enemyName": "Hedge Frog",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-091",
        "enemyName": "Mud Frog",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-ineffable-fluid-052",
    "name": "Ineffable Fluid",
    "type": "Organic",
    "baseExp": "45",
    "rank": "8",
    "multiplier": "+29",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.204",
    "multPerGil": "0.132",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-092",
        "enemyName": "Ceratosaur",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-093",
        "enemyName": "Ceratoraptor",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-cie-th-tear-053",
    "name": "Cie'th Tear",
    "type": "Organic",
    "baseExp": "6",
    "rank": "2",
    "multiplier": "+10",
    "price": "Not sold",
    "sellValue": "15 gil",
    "expPerGil": "0.200",
    "multPerGil": "0.333",
    "firstChapter": "2",
    "droppedBy": [
      {
        "enemyId": "intel-194",
        "enemyName": "Ghoul",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-195",
        "enemyName": "Ghast",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-196",
        "enemyName": "Strigoi",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-197",
        "enemyName": "Taxim",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-198",
        "enemyName": "Vampire",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-200",
        "enemyName": "Wight",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-201",
        "enemyName": "Pijavica",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-202",
        "enemyName": "Nelapsi",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-203",
        "enemyName": "Varcolaci",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-205",
        "enemyName": "Chonchon",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-207",
        "enemyName": "Vetala",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-209",
        "enemyName": "Seeker",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-216",
        "enemyName": "Wladislaus",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-tear-of-frustration-054",
    "name": "Tear of Frustration",
    "type": "Organic",
    "baseExp": "13",
    "rank": "4",
    "multiplier": "+14",
    "price": "Not sold",
    "sellValue": "40 gil",
    "expPerGil": "0.163",
    "multPerGil": "0.175",
    "firstChapter": "2",
    "droppedBy": [
      {
        "enemyId": "intel-194",
        "enemyName": "Ghoul",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-195",
        "enemyName": "Ghast",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-196",
        "enemyName": "Strigoi",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-200",
        "enemyName": "Wight",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-201",
        "enemyName": "Pijavica",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-tear-of-remorse-055",
    "name": "Tear of Remorse",
    "type": "Organic",
    "baseExp": "27",
    "rank": "6",
    "multiplier": "+24",
    "price": "Not sold",
    "sellValue": "75 gil",
    "expPerGil": "0.180",
    "multPerGil": "0.160",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-197",
        "enemyName": "Taxim",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-202",
        "enemyName": "Nelapsi",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-207",
        "enemyName": "Vetala",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-209",
        "enemyName": "Seeker",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-tear-of-woe-056",
    "name": "Tear of Woe",
    "type": "Organic",
    "baseExp": "51",
    "rank": "8",
    "multiplier": "+40",
    "price": "Not sold",
    "sellValue": "110 gil",
    "expPerGil": "0.232",
    "multPerGil": "0.182",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-198",
        "enemyName": "Vampire",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-203",
        "enemyName": "Varcolaci",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-205",
        "enemyName": "Chonchon",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-216",
        "enemyName": "Wladislaus",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-red-mycelium-057",
    "name": "Red Mycelium",
    "type": "Organic",
    "baseExp": "6",
    "rank": "2",
    "multiplier": "+10",
    "price": "Not sold",
    "sellValue": "85 gil",
    "expPerGil": "0.035",
    "multPerGil": "0.059",
    "firstChapter": "7"
  },
  {
    "id": "ff13-cmp-blue-mycelium-058",
    "name": "Blue Mycelium",
    "type": "Organic",
    "baseExp": "25",
    "rank": "5",
    "multiplier": "+21",
    "price": "Not sold",
    "sellValue": "190 gil",
    "expPerGil": "0.066",
    "multPerGil": "0.055",
    "firstChapter": "4"
  },
  {
    "id": "ff13-cmp-white-mycelium-059",
    "name": "White Mycelium",
    "type": "Organic",
    "baseExp": "52",
    "rank": "7",
    "multiplier": "+34",
    "price": "Not sold",
    "sellValue": "360 gil",
    "expPerGil": "0.072",
    "multPerGil": "0.047",
    "firstChapter": "11"
  },
  {
    "id": "ff13-cmp-black-mycelium-060",
    "name": "Black Mycelium",
    "type": "Organic",
    "baseExp": "87",
    "rank": "8",
    "multiplier": "+51",
    "price": "Not sold",
    "sellValue": "675 gil",
    "expPerGil": "0.064",
    "multPerGil": "0.038",
    "firstChapter": "11"
  },
  {
    "id": "ff13-cmp-dawnlight-dew-061",
    "name": "Dawnlight Dew",
    "type": "Organic",
    "baseExp": "12",
    "rank": "2",
    "multiplier": "+31",
    "price": "Not sold",
    "sellValue": "500 gil",
    "expPerGil": "0.012",
    "multPerGil": "0.031",
    "firstChapter": "4"
  },
  {
    "id": "ff13-cmp-dusklight-dew-062",
    "name": "Dusklight Dew",
    "type": "Organic",
    "baseExp": "29",
    "rank": "3",
    "multiplier": "+42",
    "price": "Not sold",
    "sellValue": "850 gil",
    "expPerGil": "0.017",
    "multPerGil": "0.025",
    "firstChapter": "9"
  },
  {
    "id": "ff13-cmp-gloomstalk-063",
    "name": "Gloomstalk",
    "type": "Organic",
    "baseExp": "34",
    "rank": "4",
    "multiplier": "+46",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "expPerGil": "0.017",
    "multPerGil": "0.023",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-165",
        "enemyName": "Microchu",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-167",
        "enemyName": "Picochu",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-sunpetal-064",
    "name": "Sunpetal",
    "type": "Organic",
    "baseExp": "106",
    "rank": "8",
    "multiplier": "+21",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "expPerGil": "0.053",
    "multPerGil": "0.011",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-164",
        "enemyName": "Ochu",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-166",
        "enemyName": "Neochu",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-moonblossom-seed-065",
    "name": "Moonblossom Seed",
    "type": "Organic",
    "baseExp": "76",
    "rank": "3",
    "multiplier": "+55",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "expPerGil": "0.006",
    "multPerGil": "0.005",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-125",
        "enemyName": "Bandersnatch",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-126",
        "enemyName": "Jabberwocky",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-starblossom-seed-066",
    "name": "Starblossom Seed",
    "type": "Organic",
    "baseExp": "261",
    "rank": "6",
    "multiplier": "+91",
    "price": "Not sold",
    "sellValue": "13,000 gil",
    "expPerGil": "0.010",
    "multPerGil": "0.004",
    "firstChapter": "9",
    "droppedBy": [
      {
        "enemyId": "intel-125",
        "enemyName": "Bandersnatch",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-126",
        "enemyName": "Jabberwocky",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-chocobo-plume-067",
    "name": "Chocobo Plume",
    "type": "Organic",
    "baseExp": "7",
    "rank": "3",
    "multiplier": "+34",
    "price": "Not sold",
    "sellValue": "20 gil",
    "expPerGil": "0.175",
    "multPerGil": "0.850",
    "firstChapter": "9",
    "droppedBy": [
      {
        "enemyId": "intel-165",
        "enemyName": "Microchu",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-167",
        "enemyName": "Picochu",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-168",
        "enemyName": "Cactuar",
        "slot": "Common",
        "rate": "5%"
      },
      {
        "enemyId": "intel-169",
        "enemyName": "Giant Cactuar",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-170",
        "enemyName": "Cactuar Prime",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-173",
        "enemyName": "Tonberry",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-chocobo-tail-feather-068",
    "name": "Chocobo Tail Feather",
    "type": "Organic",
    "baseExp": "32",
    "rank": "5",
    "multiplier": "+58",
    "price": "Not sold",
    "sellValue": "50 gil",
    "expPerGil": "0.320",
    "multPerGil": "0.580",
    "firstChapter": "9",
    "droppedBy": [
      {
        "enemyId": "intel-164",
        "enemyName": "Ochu",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-166",
        "enemyName": "Neochu",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-171",
        "enemyName": "Flowering Cactuar",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-172",
        "enemyName": "Gigantuar",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-succulent-fruit-069",
    "name": "Succulent Fruit",
    "type": "Organic",
    "baseExp": "11",
    "rank": "6",
    "multiplier": "+55",
    "price": "Not sold",
    "sellValue": "1,750 gil",
    "expPerGil": "0.003",
    "multPerGil": "0.016",
    "firstChapter": "10",
    "sellForGil": true
  },
  {
    "id": "ff13-cmp-malodorous-fruit-070",
    "name": "Malodorous Fruit",
    "type": "Organic",
    "baseExp": "7",
    "rank": "3",
    "multiplier": "+21",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "expPerGil": "0.001",
    "multPerGil": "0.003",
    "firstChapter": "9"
  },
  {
    "id": "ff13-cmp-green-needle-071",
    "name": "Green Needle",
    "type": "Organic",
    "baseExp": "65",
    "rank": "7",
    "multiplier": "+100",
    "price": "7,000 gil",
    "sellValue": "3,500 gil",
    "expPerGil": "0.009",
    "multPerGil": "0.014",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "R&D Depot",
        "price": "7,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      }
    ]
  },
  {
    "id": "ff13-cmp-perfume-072",
    "name": "Perfume",
    "type": "Organic",
    "baseExp": "181",
    "rank": "10",
    "multiplier": "+120",
    "price": "Not sold",
    "sellValue": "12,500 gil",
    "expPerGil": "0.007",
    "multPerGil": "0.005",
    "firstChapter": "9",
    "sellForGil": true,
    "droppedBy": [
      {
        "enemyId": "intel-020",
        "enemyName": "Sanctum Inquisitrix",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-199",
        "enemyName": "Sacrifice",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-insulated-cabling-073",
    "name": "Insulated Cabling",
    "type": "Mechanical",
    "baseExp": "68",
    "rank": "3",
    "multiplier": "-18",
    "price": "280 gil",
    "sellValue": "140 gil",
    "expPerGil": "0.243",
    "multPerGil": "—",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "280 gil",
        "chapter": "4",
        "notes": "Available after Dreadnought fight"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-042",
        "enemyName": "Ciconia Velocycle",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-fiber-optic-cable-074",
    "name": "Fiber-optic Cable",
    "type": "Mechanical",
    "baseExp": "245",
    "rank": "6",
    "multiplier": "-49",
    "price": "840 gil",
    "sellValue": "420 gil",
    "expPerGil": "0.292",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "840 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-043",
        "enemyName": "Falco Velocycle",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-liquid-crystal-lens-075",
    "name": "Liquid Crystal Lens",
    "type": "Mechanical",
    "baseExp": "72",
    "rank": "3",
    "multiplier": "-19",
    "price": "320 gil",
    "sellValue": "160 gil",
    "expPerGil": "0.225",
    "multPerGil": "—",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "320 gil",
        "chapter": "9"
      }
    ]
  },
  {
    "id": "ff13-cmp-ring-joint-076",
    "name": "Ring Joint",
    "type": "Mechanical",
    "baseExp": "236",
    "rank": "6",
    "multiplier": "-50",
    "price": "840 gil",
    "sellValue": "420 gil",
    "expPerGil": "0.281",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "840 gil",
        "chapter": "9"
      }
    ]
  },
  {
    "id": "ff13-cmp-epicyclic-gear-077",
    "name": "Epicyclic Gear",
    "type": "Mechanical",
    "baseExp": "69",
    "rank": "3",
    "multiplier": "-20",
    "price": "320 gil",
    "sellValue": "160 gil",
    "expPerGil": "0.216",
    "multPerGil": "—",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "320 gil",
        "chapter": "9"
      }
    ]
  },
  {
    "id": "ff13-cmp-crankshaft-078",
    "name": "Crankshaft",
    "type": "Mechanical",
    "baseExp": "244",
    "rank": "6",
    "multiplier": "-47",
    "price": "840 gil",
    "sellValue": "420 gil",
    "expPerGil": "0.290",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "840 gil",
        "chapter": "9"
      }
    ]
  },
  {
    "id": "ff13-cmp-electrolytic-capacitor-079",
    "name": "Electrolytic Capacitor",
    "type": "Mechanical",
    "baseExp": "71",
    "rank": "3",
    "multiplier": "-20",
    "price": "Not sold",
    "sellValue": "160 gil",
    "expPerGil": "0.222",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-040",
        "enemyName": "Uhlan",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-041",
        "enemyName": "Bulwarker",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-flywheel-080",
    "name": "Flywheel",
    "type": "Mechanical",
    "baseExp": "231",
    "rank": "6",
    "multiplier": "-48",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.275",
    "multPerGil": "—",
    "firstChapter": "4"
  },
  {
    "id": "ff13-cmp-sprocket-081",
    "name": "Sprocket",
    "type": "Mechanical",
    "baseExp": "74",
    "rank": "3",
    "multiplier": "-21",
    "price": "Not sold",
    "sellValue": "160 gil",
    "expPerGil": "0.231",
    "multPerGil": "—",
    "firstChapter": "11"
  },
  {
    "id": "ff13-cmp-actuator-082",
    "name": "Actuator",
    "type": "Mechanical",
    "baseExp": "250",
    "rank": "6",
    "multiplier": "-46",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.298",
    "multPerGil": "—",
    "firstChapter": "5"
  },
  {
    "id": "ff13-cmp-spark-plug-083",
    "name": "Spark Plug",
    "type": "Mechanical",
    "baseExp": "64",
    "rank": "3",
    "multiplier": "-18",
    "price": "Not sold",
    "sellValue": "140 gil",
    "expPerGil": "0.229",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-174",
        "enemyName": "Pulsework Soldier",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-175",
        "enemyName": "Pulsework Knight",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-176",
        "enemyName": "Pulsework Gladiator",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-177",
        "enemyName": "Pulsework Centurion",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-178",
        "enemyName": "Pulsework Champion",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-iridium-plug-084",
    "name": "Iridium Plug",
    "type": "Mechanical",
    "baseExp": "116",
    "rank": "6",
    "multiplier": "-48",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.138",
    "multPerGil": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-cmp-needle-valve-085",
    "name": "Needle Valve",
    "type": "Mechanical",
    "baseExp": "72",
    "rank": "3",
    "multiplier": "-21",
    "price": "Not sold",
    "sellValue": "160 gil",
    "expPerGil": "0.225",
    "multPerGil": "—",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-179",
        "enemyName": "Boxed Phalanx",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-butterfly-valve-086",
    "name": "Butterfly Valve",
    "type": "Mechanical",
    "baseExp": "263",
    "rank": "6",
    "multiplier": "-50",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.313",
    "multPerGil": "—",
    "firstChapter": "5",
    "droppedBy": [
      {
        "enemyId": "intel-181",
        "enemyName": "Ambling Bellows",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-bomb-ashes-087",
    "name": "Bomb Ashes",
    "type": "Mechanical",
    "baseExp": "37",
    "rank": "2",
    "multiplier": "-8",
    "price": "Not sold",
    "sellValue": "90 gil",
    "expPerGil": "0.206",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-189",
        "enemyName": "Bomb",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-190",
        "enemyName": "Circuitron",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-191",
        "enemyName": "Cryohedron",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-bomb-fragment-088",
    "name": "Bomb Fragment",
    "type": "Mechanical",
    "baseExp": "88",
    "rank": "4",
    "multiplier": "-27",
    "price": "430 gil",
    "sellValue": "215 gil",
    "expPerGil": "0.205",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "430 gil",
        "chapter": "7"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-189",
        "enemyName": "Bomb",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-bomb-shell-089",
    "name": "Bomb Shell",
    "type": "Mechanical",
    "baseExp": "234",
    "rank": "6",
    "multiplier": "-53",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.279",
    "multPerGil": "—",
    "firstChapter": "10",
    "droppedBy": [
      {
        "enemyId": "intel-190",
        "enemyName": "Circuitron",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-bomb-core-090",
    "name": "Bomb Core",
    "type": "Mechanical",
    "baseExp": "573",
    "rank": "8",
    "multiplier": "-78",
    "price": "Not sold",
    "sellValue": "600 gil",
    "expPerGil": "0.477",
    "multPerGil": "—",
    "firstChapter": "6",
    "droppedBy": [
      {
        "enemyId": "intel-191",
        "enemyName": "Cryohedron",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-analog-circuit-091",
    "name": "Analog Circuit",
    "type": "Mechanical",
    "baseExp": "41",
    "rank": "2",
    "multiplier": "-9",
    "price": "Not sold",
    "sellValue": "90 gil",
    "expPerGil": "0.228",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-179",
        "enemyName": "Boxed Phalanx",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-180",
        "enemyName": "Hoplite",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-181",
        "enemyName": "Ambling Bellows",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-182",
        "enemyName": "Cryptos",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-digital-circuit-092",
    "name": "Digital Circuit",
    "type": "Mechanical",
    "baseExp": "95",
    "rank": "4",
    "multiplier": "-21",
    "price": "Not sold",
    "sellValue": "230 gil",
    "expPerGil": "0.206",
    "multPerGil": "—",
    "firstChapter": "1",
    "droppedBy": [
      {
        "enemyId": "intel-034",
        "enemyName": "Watchdrone",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-035",
        "enemyName": "Deckdrone",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-036",
        "enemyName": "Myrmidon",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-037",
        "enemyName": "Crusader",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-038",
        "enemyName": "Orion",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-039",
        "enemyName": "Viking",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-042",
        "enemyName": "Ciconia Velocycle",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-043",
        "enemyName": "Falco Velocycle",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-044",
        "enemyName": "Milvus Velocycle",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-045",
        "enemyName": "Aquila Velocycle",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-070",
        "enemyName": "Manasvin Warmech (Ch. 3 (Lake Bresha))",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-cmp-gyroscope-093",
    "name": "Gyroscope",
    "type": "Mechanical",
    "baseExp": "164",
    "rank": "5",
    "multiplier": "-34",
    "price": "Not sold",
    "sellValue": "330 gil",
    "expPerGil": "0.248",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-046",
        "enemyName": "Midlight Reaper",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-047",
        "enemyName": "Megrim Thresher",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-electrode-094",
    "name": "Electrode",
    "type": "Mechanical",
    "baseExp": "467",
    "rank": "7",
    "multiplier": "-56",
    "price": "Not sold",
    "sellValue": "500 gil",
    "expPerGil": "0.467",
    "multPerGil": "—",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-075",
        "enemyName": "Vernal Harvester",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "ff13-cmp-ceramic-armor-095",
    "name": "Ceramic Armor",
    "type": "Mechanical",
    "baseExp": "162",
    "rank": "5",
    "multiplier": "-35",
    "price": "660 gil",
    "sellValue": "330 gil",
    "expPerGil": "0.245",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "660 gil",
        "chapter": "7"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-040",
        "enemyName": "Uhlan",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-chobham-armor-096",
    "name": "Chobham Armor",
    "type": "Mechanical",
    "baseExp": "495",
    "rank": "7",
    "multiplier": "-54",
    "price": "Not sold",
    "sellValue": "500 gil",
    "expPerGil": "0.495",
    "multPerGil": "—",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-041",
        "enemyName": "Bulwarker",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-radial-bearing-097",
    "name": "Radial Bearing",
    "type": "Mechanical",
    "baseExp": "66",
    "rank": "3",
    "multiplier": "-20",
    "price": "320 gil",
    "sellValue": "160 gil",
    "expPerGil": "0.206",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "320 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-175",
        "enemyName": "Pulsework Knight",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-thrust-bearing-098",
    "name": "Thrust Bearing",
    "type": "Mechanical",
    "baseExp": "227",
    "rank": "6",
    "multiplier": "-48",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.270",
    "multPerGil": "—",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-176",
        "enemyName": "Pulsework Gladiator",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-178",
        "enemyName": "Pulsework Champion",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-solenoid-099",
    "name": "Solenoid",
    "type": "Mechanical",
    "baseExp": "250",
    "rank": "6",
    "multiplier": "-47",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.298",
    "multPerGil": "—",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-180",
        "enemyName": "Hoplite",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-182",
        "enemyName": "Cryptos",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-mobius-coil-100",
    "name": "Mobius Coil",
    "type": "Mechanical",
    "baseExp": "651",
    "rank": "8",
    "multiplier": "-81",
    "price": "Not sold",
    "sellValue": "800 gil",
    "expPerGil": "0.407",
    "multPerGil": "—",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-075",
        "enemyName": "Vernal Harvester",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-tungsten-tube-101",
    "name": "Tungsten Tube",
    "type": "Mechanical",
    "baseExp": "218",
    "rank": "6",
    "multiplier": "-53",
    "price": "Not sold",
    "sellValue": "480 gil",
    "expPerGil": "0.227",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-193",
        "enemyName": "Juggernaut",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-titanium-tube-102",
    "name": "Titanium Tube",
    "type": "Mechanical",
    "baseExp": "587",
    "rank": "8",
    "multiplier": "-84",
    "price": "Not sold",
    "sellValue": "750 gil",
    "expPerGil": "0.391",
    "multPerGil": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-cmp-passive-detector-103",
    "name": "Passive Detector",
    "type": "Mechanical",
    "baseExp": "213",
    "rank": "6",
    "multiplier": "-54",
    "price": "840 gil",
    "sellValue": "420 gil",
    "expPerGil": "0.254",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "840 gil",
        "chapter": "7"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-174",
        "enemyName": "Pulsework Soldier",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-active-detector-104",
    "name": "Active Detector",
    "type": "Mechanical",
    "baseExp": "605",
    "rank": "8",
    "multiplier": "-82",
    "price": "Not sold",
    "sellValue": "750 gil",
    "expPerGil": "0.403",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-177",
        "enemyName": "Pulsework Centurion",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-transformer-105",
    "name": "Transformer",
    "type": "Mechanical",
    "baseExp": "42",
    "rank": "2",
    "multiplier": "-9",
    "price": "Not sold",
    "sellValue": "90 gil",
    "expPerGil": "0.233",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-183",
        "enemyName": "Berserker",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-185",
        "enemyName": "Tyrant",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-187",
        "enemyName": "Immortal",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-amplifier-106",
    "name": "Amplifier",
    "type": "Mechanical",
    "baseExp": "116",
    "rank": "4",
    "multiplier": "-28",
    "price": "520 gil",
    "sellValue": "260 gil",
    "expPerGil": "0.223",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "520 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-183",
        "enemyName": "Berserker",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-185",
        "enemyName": "Tyrant",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-carburetor-107",
    "name": "Carburetor",
    "type": "Mechanical",
    "baseExp": "311",
    "rank": "6",
    "multiplier": "-55",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.370",
    "multPerGil": "—",
    "firstChapter": "4",
    "droppedBy": [
      {
        "enemyId": "intel-187",
        "enemyName": "Immortal",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-supercharger-108",
    "name": "Supercharger",
    "type": "Mechanical",
    "baseExp": "804",
    "rank": "8",
    "multiplier": "-82",
    "price": "Not sold",
    "sellValue": "800 gil",
    "expPerGil": "0.502",
    "multPerGil": "—",
    "firstChapter": "9"
  },
  {
    "id": "ff13-cmp-piezoelectric-element-109",
    "name": "Piezoelectric Element",
    "type": "Mechanical",
    "baseExp": "352",
    "rank": "6",
    "multiplier": "-50",
    "price": "840 gil",
    "sellValue": "420 gil",
    "expPerGil": "0.419",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "840 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-046",
        "enemyName": "Midlight Reaper",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-crystal-oscillator-110",
    "name": "Crystal Oscillator",
    "type": "Mechanical",
    "baseExp": "878",
    "rank": "8",
    "multiplier": "-79",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "expPerGil": "0.439",
    "multPerGil": "—",
    "firstChapter": "7",
    "droppedBy": [
      {
        "enemyId": "intel-047",
        "enemyName": "Megrim Thresher",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-paraffin-oil-111",
    "name": "Paraffin Oil",
    "type": "Mechanical",
    "baseExp": "69",
    "rank": "3",
    "multiplier": "-20",
    "price": "320 gil",
    "sellValue": "160 gil",
    "expPerGil": "0.216",
    "multPerGil": "—",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "320 gil",
        "chapter": "4",
        "notes": "Available after Dreadnought fight"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-034",
        "enemyName": "Watchdrone",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-silicone-oil-112",
    "name": "Silicone Oil",
    "type": "Mechanical",
    "baseExp": "167",
    "rank": "5",
    "multiplier": "-32",
    "price": "660 gil",
    "sellValue": "330 gil",
    "expPerGil": "0.253",
    "multPerGil": "—",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "660 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-035",
        "enemyName": "Deckdrone",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-synthetic-muscle-113",
    "name": "Synthetic Muscle",
    "type": "Mechanical",
    "baseExp": "252",
    "rank": "6",
    "multiplier": "-49",
    "price": "Not sold",
    "sellValue": "420 gil",
    "expPerGil": "0.300",
    "multPerGil": "—",
    "firstChapter": "7"
  },
  {
    "id": "ff13-cmp-turboprop-114",
    "name": "Turboprop",
    "type": "Mechanical",
    "baseExp": "798",
    "rank": "8",
    "multiplier": "-85",
    "price": "Not sold",
    "sellValue": "800 gil",
    "expPerGil": "0.499",
    "multPerGil": "—",
    "firstChapter": "9"
  },
  {
    "id": "ff13-cmp-turbojet-115",
    "name": "Turbojet",
    "type": "Mechanical",
    "baseExp": "241",
    "rank": "6",
    "multiplier": "-46",
    "price": "840 gil",
    "sellValue": "420 gil",
    "expPerGil": "0.287",
    "multPerGil": "—",
    "firstChapter": "5",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "840 gil",
        "chapter": "7"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-044",
        "enemyName": "Milvus Velocycle",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-150",
        "enemyName": "Feral Behemoth",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-tesla-turbine-116",
    "name": "Tesla Turbine",
    "type": "Mechanical",
    "baseExp": "855",
    "rank": "8",
    "multiplier": "-79",
    "price": "Not sold",
    "sellValue": "900 gil",
    "expPerGil": "0.475",
    "multPerGil": "—",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-045",
        "enemyName": "Aquila Velocycle",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-071",
        "enemyName": "Anavatapta Warmech",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-cmp-polymer-emulsion-117",
    "name": "Polymer Emulsion",
    "type": "Mechanical",
    "baseExp": "48",
    "rank": "2",
    "multiplier": "-18",
    "price": "200 gil",
    "sellValue": "100 gil",
    "expPerGil": "0.240",
    "multPerGil": "—",
    "firstChapter": "1",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "200 gil",
        "chapter": "4",
        "notes": "Available after Dreadnought fight"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-036",
        "enemyName": "Myrmidon",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-ferroelectric-film-118",
    "name": "Ferroelectric Film",
    "type": "Mechanical",
    "baseExp": "109",
    "rank": "4",
    "multiplier": "-37",
    "price": "460 gil",
    "sellValue": "230 gil",
    "expPerGil": "0.237",
    "multPerGil": "—",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "460 gil",
        "chapter": "4",
        "notes": "Available after Dreadnought fight"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-037",
        "enemyName": "Crusader",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-superconductor-119",
    "name": "Superconductor",
    "type": "Mechanical",
    "baseExp": "455",
    "rank": "6",
    "multiplier": "-59",
    "price": "840 gil",
    "sellValue": "420 gil",
    "expPerGil": "0.542",
    "multPerGil": "—",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "840 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-038",
        "enemyName": "Orion",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-perfect-conductor-120",
    "name": "Perfect Conductor",
    "type": "Mechanical",
    "baseExp": "781",
    "rank": "8",
    "multiplier": "-83",
    "price": "1,600 gil",
    "sellValue": "800 gil",
    "expPerGil": "0.488",
    "multPerGil": "—",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "Lenora's Garage",
        "price": "1,600 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-039",
        "enemyName": "Viking",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-particle-accelerator-121",
    "name": "Particle Accelerator",
    "type": "Mechanical",
    "baseExp": "5,164",
    "rank": "7",
    "multiplier": "-87",
    "price": "10,000 gil",
    "sellValue": "5,000 gil",
    "expPerGil": "0.516",
    "multPerGil": "—",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "R&D Depot",
        "price": "10,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-079",
        "enemyName": "The Proudclad (1st Fight (Ramuh Interchange))",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "intel-193",
        "enemyName": "Juggernaut",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-ultracompact-reactor-122",
    "name": "Ultracompact Reactor",
    "type": "Mechanical",
    "baseExp": "40,000",
    "rank": "11",
    "multiplier": "-100",
    "price": "50,000 gil",
    "sellValue": "25,000 gil",
    "expPerGil": "0.800",
    "multPerGil": "—",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "R&D Depot",
        "price": "50,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      }
    ]
  },
  {
    "id": "ff13-cmp-credit-chip-123",
    "name": "Credit Chip",
    "type": "Mechanical",
    "baseExp": "1",
    "rank": "2",
    "multiplier": "-1",
    "price": "Not sold",
    "sellValue": "500 gil",
    "expPerGil": "0.001",
    "multPerGil": "—",
    "firstChapter": "1",
    "sellForGil": true,
    "droppedBy": [
      {
        "enemyId": "intel-004",
        "enemyName": "PSICOM Raider",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-005",
        "enemyName": "Sanctum Seraph",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-011",
        "enemyName": "PSICOM Infiltrator",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-012",
        "enemyName": "Sanctum Archangel",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-014",
        "enemyName": "PSICOM Destroyer",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-015",
        "enemyName": "Sanctum Celebrant",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-018",
        "enemyName": "PSICOM Dragoon",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-019",
        "enemyName": "PSICOM Huntress",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-020",
        "enemyName": "Sanctum Inquisitrix",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-021",
        "enemyName": "PSICOM Marauder",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "intel-022",
        "enemyName": "PSICOM Executioner",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-023",
        "enemyName": "PSICOM Warlord",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-024",
        "enemyName": "PSICOM Reaver",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-025",
        "enemyName": "Sanctum Templar",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-028",
        "enemyName": "Corps Pacifex",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-029",
        "enemyName": "Corps Steward",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-032",
        "enemyName": "Corps Tranquifex",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-033",
        "enemyName": "Corps Defender",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-incentive-chip-124",
    "name": "Incentive Chip",
    "type": "Mechanical",
    "baseExp": "1",
    "rank": "5",
    "multiplier": "-1",
    "price": "Not sold",
    "sellValue": "2,500 gil",
    "expPerGil": "0.000",
    "multPerGil": "—",
    "firstChapter": "7",
    "sellForGil": true,
    "droppedBy": [
      {
        "enemyId": "intel-003",
        "enemyName": "PSICOM Scavenger",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-004",
        "enemyName": "PSICOM Raider",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-005",
        "enemyName": "Sanctum Seraph",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-010",
        "enemyName": "PSICOM Predator",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-011",
        "enemyName": "PSICOM Infiltrator",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-012",
        "enemyName": "Sanctum Archangel",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-013",
        "enemyName": "PSICOM Bombardier",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-014",
        "enemyName": "PSICOM Destroyer",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-015",
        "enemyName": "Sanctum Celebrant",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-017",
        "enemyName": "PSICOM Aerial Sniper",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-018",
        "enemyName": "PSICOM Dragoon",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-019",
        "enemyName": "PSICOM Huntress",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-029",
        "enemyName": "Corps Steward",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "intel-033",
        "enemyName": "Corps Defender",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-cactuar-doll-125",
    "name": "Cactuar Doll",
    "type": "Mechanical",
    "baseExp": "1",
    "rank": "10",
    "multiplier": "-1",
    "price": "Not sold",
    "sellValue": "12,000 gil",
    "expPerGil": "0.000",
    "multPerGil": "—",
    "firstChapter": "11",
    "sellForGil": true,
    "droppedBy": [
      {
        "enemyId": "intel-168",
        "enemyName": "Cactuar",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-169",
        "enemyName": "Giant Cactuar",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-170",
        "enemyName": "Cactuar Prime",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-172",
        "enemyName": "Gigantuar",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "ff13-cmp-moogle-puppet-126",
    "name": "Moogle Puppet",
    "type": "Mechanical",
    "baseExp": "1",
    "rank": "10",
    "multiplier": "-1",
    "price": "Not sold",
    "sellValue": "18,000 gil",
    "expPerGil": "0.000",
    "multPerGil": "—",
    "firstChapter": "11",
    "sellForGil": true
  },
  {
    "id": "ff13-cmp-tonberry-figurine-127",
    "name": "Tonberry Figurine",
    "type": "Mechanical",
    "baseExp": "1",
    "rank": "10",
    "multiplier": "-1",
    "price": "Not sold",
    "sellValue": "28,500 gil",
    "expPerGil": "0.000",
    "multPerGil": "—",
    "firstChapter": "11",
    "droppedBy": [
      {
        "enemyId": "intel-173",
        "enemyName": "Tonberry",
        "slot": "Rare",
        "rate": "5%"
      }
    ],
    "sellForGil": true
  },
  {
    "id": "ff13-cmp-plush-chocobo-128",
    "name": "Plush Chocobo",
    "type": "Mechanical",
    "baseExp": "1",
    "rank": "10",
    "multiplier": "-1",
    "price": "Not sold",
    "sellValue": "35,000 gil",
    "expPerGil": "0.000",
    "multPerGil": "—",
    "firstChapter": "11",
    "sellForGil": true
  },
  {
    "id": "ff13-cmp-millerite-129",
    "name": "Millerite",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "2",
    "multiplier": "—",
    "price": "3,000 gil",
    "sellValue": "1,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "3",
    "shops": [
      {
        "shop": "The Motherlode",
        "price": "3,000 gil",
        "chapter": "9"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-022",
        "enemyName": "PSICOM Executioner",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "ff13-cmp-rhodochrosite-130",
    "name": "Rhodochrosite",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "3",
    "multiplier": "—",
    "price": "8,000 gil",
    "sellValue": "2,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "The Motherlode",
        "price": "8,000 gil",
        "chapter": "9"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-023",
        "enemyName": "PSICOM Warlord",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-cobaltite-131",
    "name": "Cobaltite",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "4",
    "multiplier": "—",
    "price": "17,000 gil",
    "sellValue": "3,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "4",
    "shops": [
      {
        "shop": "The Motherlode",
        "price": "17,000 gil",
        "chapter": "9"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-024",
        "enemyName": "PSICOM Reaver",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-perovskite-132",
    "name": "Perovskite",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "5",
    "multiplier": "—",
    "price": "30,000 gil",
    "sellValue": "4,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "The Motherlode",
        "price": "30,000 gil",
        "chapter": "9"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-025",
        "enemyName": "Sanctum Templar",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-uraninite-133",
    "name": "Uraninite",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "6",
    "multiplier": "—",
    "price": "45,000 gil",
    "sellValue": "5,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "7",
    "shops": [
      {
        "shop": "The Motherlode",
        "price": "45,000 gil",
        "chapter": "9"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-048",
        "enemyName": "Havoc Skytank",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-cmp-mnar-stone-134",
    "name": "Mnar Stone",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "7",
    "multiplier": "—",
    "price": "60,000 gil",
    "sellValue": "6,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "10",
    "shops": [
      {
        "shop": "The Motherlode",
        "price": "60,000 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-cmp-scarletite-135",
    "name": "Scarletite",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "8",
    "multiplier": "—",
    "price": "100,000 gil",
    "sellValue": "7,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "9",
    "shops": [
      {
        "shop": "The Motherlode",
        "price": "100,000 gil",
        "chapter": "11"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-133",
        "enemyName": "Adamanchelid",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-199",
        "enemyName": "Sacrifice",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-adamantite-136",
    "name": "Adamantite",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "9",
    "multiplier": "—",
    "price": "220,000 gil",
    "sellValue": "8,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "R&D Depot",
        "price": "220,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      }
    ]
  },
  {
    "id": "ff13-cmp-dark-matter-137",
    "name": "Dark Matter",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "10",
    "multiplier": "—",
    "price": "840,000 gil",
    "sellValue": "9,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "R&D Depot",
        "price": "840,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-137",
        "enemyName": "Shaolong Gui",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-trapezohedron-138",
    "name": "Trapezohedron",
    "type": "Catalyst",
    "baseExp": "—",
    "rank": "11",
    "multiplier": "—",
    "price": "2,000,000 gil",
    "sellValue": "10,000 gil",
    "expPerGil": "—",
    "multPerGil": "—",
    "firstChapter": "11",
    "shops": [
      {
        "shop": "R&D Depot",
        "price": "2,000,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-127",
        "enemyName": "Adamantoise",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-130",
        "enemyName": "Adamantortoise",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "intel-134",
        "enemyName": "Long Gui",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "ff13-cmp-gold-dust-139",
    "name": "Gold Dust",
    "type": "Gil / Sell",
    "baseExp": "1",
    "rank": "2",
    "multiplier": "—",
    "price": "Not sold",
    "sellValue": "15,000 gil",
    "expPerGil": "0.000",
    "multPerGil": "—",
    "firstChapter": "11",
    "sellForGil": true,
    "droppedBy": [
      {
        "enemyId": "intel-133",
        "enemyName": "Adamanchelid",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-gold-nugget-140",
    "name": "Gold Nugget",
    "type": "Gil / Sell",
    "baseExp": "1",
    "rank": "4",
    "multiplier": "—",
    "price": "Not sold",
    "sellValue": "60,000 gil",
    "expPerGil": "0.000",
    "multPerGil": "—",
    "firstChapter": "11",
    "sellForGil": true,
    "droppedBy": [
      {
        "enemyId": "intel-137",
        "enemyName": "Shaolong Gui",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "ff13-cmp-platinum-ingot-141",
    "name": "Platinum Ingot",
    "type": "Gil / Sell",
    "baseExp": "1",
    "rank": "7",
    "multiplier": "—",
    "price": "Not sold",
    "sellValue": "150,000 gil",
    "expPerGil": "0.000",
    "multPerGil": "—",
    "firstChapter": "11",
    "sellForGil": true,
    "droppedBy": [
      {
        "enemyId": "intel-127",
        "enemyName": "Adamantoise",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-130",
        "enemyName": "Adamantortoise",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "intel-134",
        "enemyName": "Long Gui",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  }
];

export const FF13_ITEMS_CATALOG: Ff13ItemCatalogEntry[] = [
  {
    "id": "ff13-itm-potion-001",
    "name": "Potion",
    "type": "Consumable",
    "price": "50 gil",
    "sellValue": "25 gil",
    "cureStatus": "",
    "firstChapter": "1",
    "effect": "Heals all party members for the greater of 150 HP or 5% of max HP (boosted by Doctor’s Code).",
    "shops": [
      {
        "shop": "Unicorn Mart",
        "price": "50 gil",
        "chapter": "1"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-001",
        "enemyName": "PSICOM Enforcer",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-002",
        "enemyName": "PSICOM Tracker",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-008",
        "enemyName": "PSICOM Warden",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-009",
        "enemyName": "PSICOM Ranger",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-016",
        "enemyName": "PSICOM Aerial Recon",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-026",
        "enemyName": "Corps Regular",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-027",
        "enemyName": "Corps Watchman",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-030",
        "enemyName": "Corps Gunner",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-031",
        "enemyName": "Corps Marksman",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-065",
        "enemyName": "Beta Behemoth",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "intel-069",
        "enemyName": "Manasvin Warmech (Ch. 1 (Hanging Edge))",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "ff13-itm-phoenix-down-002",
    "name": "Phoenix Down",
    "type": "Consumable",
    "price": "1,000 gil",
    "sellValue": "500 gil",
    "cureStatus": "Death",
    "firstChapter": "1",
    "effect": "Revives one KO’d ally with 70% max HP (cannot save a KO’d party leader).",
    "shops": [
      {
        "shop": "Unicorn Mart",
        "price": "1,000 gil",
        "chapter": "1"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "intel-001",
        "enemyName": "PSICOM Enforcer",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-002",
        "enemyName": "PSICOM Tracker",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-003",
        "enemyName": "PSICOM Scavenger",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-008",
        "enemyName": "PSICOM Warden",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-009",
        "enemyName": "PSICOM Ranger",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-010",
        "enemyName": "PSICOM Predator",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-013",
        "enemyName": "PSICOM Bombardier",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-016",
        "enemyName": "PSICOM Aerial Recon",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-017",
        "enemyName": "PSICOM Aerial Sniper",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-026",
        "enemyName": "Corps Regular",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-027",
        "enemyName": "Corps Watchman",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-028",
        "enemyName": "Corps Pacifex",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "intel-030",
        "enemyName": "Corps Gunner",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-031",
        "enemyName": "Corps Marksman",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "intel-032",
        "enemyName": "Corps Tranquifex",
        "slot": "Common",
        "rate": "10%"
      }
    ]
  },
  {
    "id": "ff13-itm-elixir-003",
    "name": "Elixir",
    "type": "Consumable",
    "price": "Not sold",
    "sellValue": "10 gil",
    "cureStatus": "",
    "firstChapter": "4",
    "effect": "Fully restores party HP and Technical Points (TP)."
  },
  {
    "id": "ff13-itm-librascope-004",
    "name": "Librascope",
    "type": "Consumable",
    "price": "10,000 gil",
    "sellValue": "500 gil",
    "cureStatus": "",
    "firstChapter": "3",
    "effect": "Reveals full Datalog enemy intel for every foe currently in battle.",
    "shops": [
      {
        "shop": "Eden Pharmaceuticals",
        "price": "10,000 gil",
        "chapter": "12/13",
        "notes": "Available after second Proudclad encounter (late Ch. 12 / Ch. 13)"
      }
    ]
  },
  {
    "id": "ff13-itm-antidote-005",
    "name": "Antidote",
    "type": "Consumable",
    "price": "100 gil",
    "sellValue": "50 gil",
    "cureStatus": "Poison",
    "firstChapter": "5",
    "effect": "Cures Poison on one ally.",
    "shops": [
      {
        "shop": "Unicorn Mart",
        "price": "100 gil",
        "chapter": "5"
      }
    ]
  },
  {
    "id": "ff13-itm-holy-water-006",
    "name": "Holy Water",
    "type": "Consumable",
    "price": "100 gil",
    "sellValue": "50 gil",
    "cureStatus": "Curse",
    "firstChapter": "7",
    "effect": "Cures Curse on one ally.",
    "shops": [
      {
        "shop": "Unicorn Mart",
        "price": "100 gil",
        "chapter": "7"
      }
    ]
  },
  {
    "id": "ff13-itm-painkiller-007",
    "name": "Painkiller",
    "type": "Consumable",
    "price": "100 gil",
    "sellValue": "50 gil",
    "cureStatus": "Pain",
    "firstChapter": "9",
    "effect": "Cures Pain on one ally.",
    "shops": [
      {
        "shop": "Unicorn Mart",
        "price": "100 gil",
        "chapter": "9"
      }
    ]
  },
  {
    "id": "ff13-itm-mallet-008",
    "name": "Mallet",
    "type": "Consumable",
    "price": "100 gil",
    "sellValue": "50 gil",
    "cureStatus": "Fog",
    "firstChapter": "9",
    "effect": "Cures Fog on one ally.",
    "shops": [
      {
        "shop": "Unicorn Mart",
        "price": "100 gil",
        "chapter": "9"
      }
    ]
  },
  {
    "id": "ff13-itm-foul-liquid-009",
    "name": "Foul Liquid",
    "type": "Consumable",
    "price": "100 gil",
    "sellValue": "50 gil",
    "cureStatus": "Daze",
    "firstChapter": "10",
    "effect": "Cures Daze on one ally.",
    "shops": [
      {
        "shop": "Unicorn Mart",
        "price": "100 gil",
        "chapter": "10"
      }
    ]
  },
  {
    "id": "ff13-itm-wax-010",
    "name": "Wax",
    "type": "Consumable",
    "price": "100 gil",
    "sellValue": "50 gil",
    "cureStatus": "Imperil",
    "firstChapter": "11",
    "effect": "Cures Imperil on one ally.",
    "shops": [
      {
        "shop": "Unicorn Mart",
        "price": "100 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-itm-fortisol-011",
    "name": "Fortisol",
    "type": "Shroud",
    "price": "12,000 gil",
    "sellValue": "500 gil",
    "cureStatus": "",
    "firstChapter": "2",
    "effect": "Field shroud: begins the next battle with Bravery, Faith, and Haste on the whole party.",
    "shops": [
      {
        "shop": "Eden Pharmaceuticals",
        "price": "12,000 gil",
        "chapter": "12/13",
        "notes": "Available after second Proudclad encounter (late Ch. 12 / Ch. 13)"
      }
    ]
  },
  {
    "id": "ff13-itm-aegisol-012",
    "name": "Aegisol",
    "type": "Shroud",
    "price": "12,000 gil",
    "sellValue": "500 gil",
    "cureStatus": "",
    "firstChapter": "4",
    "effect": "Field shroud: begins the next battle with Protect, Shell, Veil, and Vigilance on the whole party.",
    "shops": [
      {
        "shop": "Eden Pharmaceuticals",
        "price": "12,000 gil",
        "chapter": "12/13",
        "notes": "Available after second Proudclad encounter (late Ch. 12 / Ch. 13)"
      }
    ]
  },
  {
    "id": "ff13-itm-deceptisol-013",
    "name": "Deceptisol",
    "type": "Shroud",
    "price": "30,000 gil",
    "sellValue": "500 gil",
    "cureStatus": "",
    "firstChapter": "2",
    "effect": "Field shroud: grants stealth while exploring so you can trigger Preemptive Strikes easily.",
    "shops": [
      {
        "shop": "Eden Pharmaceuticals",
        "price": "30,000 gil",
        "chapter": "12/13",
        "notes": "Available after second Proudclad encounter (late Ch. 12 / Ch. 13)"
      }
    ]
  },
  {
    "id": "ff13-itm-ethersol-014",
    "name": "Ethersol",
    "type": "Shroud",
    "price": "Not sold",
    "sellValue": "500 gil",
    "cureStatus": "",
    "firstChapter": "4",
    "effect": "Field shroud: fully restores Technical Points (TP) outside battle (not sold in shops)."
  }
];

export const FF13_KEY_ITEMS_CATALOG: Ff13KeyItemCatalogEntry[] = [
  {
    "id": "ff13-key-001",
    "name": "Grav-con Unit",
    "type": "Story",
    "chapter": "1",
    "howToObtain": "Starting inventory (Lightning, Ch. 1); disappears in Ch. 3 and returns for Ch. 12.",
    "purpose": "Allows safe high-altitude drops during Ch. 1–2 and Ch. 12."
  },
  {
    "id": "ff13-key-002",
    "name": "Datalog",
    "type": "Story",
    "chapter": "1",
    "howToObtain": "Starting inventory from Chapter 1.",
    "purpose": "Records story primers, Enemy Intel (238 entries), and Gran Pulse Analects."
  },
  {
    "id": "ff13-key-003",
    "name": "Survival Knife",
    "type": "Story",
    "chapter": "1",
    "howToObtain": "Starting inventory (Lightning, Ch. 1).",
    "purpose": "Key story memento referenced across Chapters 5 and 7."
  },
  {
    "id": "ff13-key-004",
    "name": "Serah’s Tear",
    "type": "Story",
    "chapter": "3",
    "howToObtain": "Chapter 3 (Lake Bresha), carried by Snow as a story key item (not permanently in shared inventory).",
    "purpose": "Key story item kept in inventory."
  },
  {
    "id": "ff13-key-005",
    "name": "Omni-kit",
    "type": "Upgrade",
    "chapter": "4",
    "howToObtain": "Guaranteed drop from Dreadnought in Chapter 4 (The Vile Peaks).",
    "purpose": "Unlocks Weapon & Accessory Upgrading and Dismantling at Save Stations."
  },
  {
    "id": "ff13-key-006",
    "name": "Com Unit",
    "type": "Story",
    "chapter": "7",
    "howToObtain": "Added when Snow rejoins in Chapter 7 (Palumpolum — The Agora).",
    "purpose": "Guardian Corps communication handset kept in key items after Snow rejoins."
  },
  {
    "id": "ff13-key-007",
    "name": "Shiva Eidolith",
    "type": "Eidolith",
    "chapter": "3",
    "howToObtain": "Defeat Stiria & Nix in Chapter 3 (Lake Bresha — A Silent Maelstrom).",
    "purpose": "Allows Snow to summon Shiva (3 TP)."
  },
  {
    "id": "ff13-key-008",
    "name": "Odin Eidolith",
    "type": "Eidolith",
    "chapter": "4",
    "howToObtain": "Defeat Odin in Chapter 4 (The Vile Peaks — Scavenger’s Trail).",
    "purpose": "Allows Lightning to summon Odin (3 TP)."
  },
  {
    "id": "ff13-key-009",
    "name": "Brynhildr Eidolith",
    "type": "Eidolith",
    "chapter": "8",
    "howToObtain": "Defeat Brynhildr in Chapter 8 (Nautilus — The Fiendlord’s Keep).",
    "purpose": "Allows Sazh to summon Brynhildr (3 TP)."
  },
  {
    "id": "ff13-key-010",
    "name": "Bahamut Eidolith",
    "type": "Eidolith",
    "chapter": "10",
    "howToObtain": "Defeat Bahamut in Chapter 10 (The Fifth Ark — The Apse).",
    "purpose": "Allows Fang to summon Bahamut (3 TP)."
  },
  {
    "id": "ff13-key-011",
    "name": "Alexander Eidolith",
    "type": "Eidolith",
    "chapter": "11",
    "howToObtain": "Defeat Alexander in Chapter 11 (Vallis Media — opening story sequence).",
    "purpose": "Allows Hope to summon Alexander (3 TP)."
  },
  {
    "id": "ff13-key-012",
    "name": "Hecatoncheir Eidolith",
    "type": "Eidolith",
    "chapter": "11",
    "howToObtain": "Defeat Hecatoncheir in Chapter 11 (Mah’habara — Flower-filled Fissure).",
    "purpose": "Allows Vanille to summon Hecatoncheir (3 TP)."
  },
  {
    "id": "ff13-key-013",
    "name": "Unicorn Mart",
    "type": "Retail Network",
    "chapter": "1",
    "howToObtain": "In inventory automatically from the start of Chapter 1 (The Hanging Edge).",
    "purpose": "Unicorn Mart consumables & status-cure shop pass."
  },
  {
    "id": "ff13-key-014",
    "name": "B&W Outfitters",
    "type": "Retail Network",
    "chapter": "2",
    "howToObtain": "Chapter 2 (The Pulse Vestige — Sacrarium), guaranteed drop from the opening Pantheron fight.",
    "purpose": "B&W Outfitters accessories shop pass."
  },
  {
    "id": "ff13-key-015",
    "name": "Up in Arms",
    "type": "Retail Network",
    "chapter": "3",
    "howToObtain": "Chapter 3 (Lake Bresha — Echoes of the Past), guaranteed drop from Garuda Interceptor.",
    "purpose": "Up in Arms early weapons shop pass."
  },
  {
    "id": "ff13-key-016",
    "name": "Lenora’s Garage",
    "type": "Retail Network",
    "chapter": "4",
    "howToObtain": "Chapter 4 (The Vile Peaks — Devastated Dreams), guaranteed drop from Dreadnought.",
    "purpose": "Lenora’s Garage mechanical XP components shop pass."
  },
  {
    "id": "ff13-key-017",
    "name": "Magical Moments",
    "type": "Retail Network",
    "chapter": "5",
    "howToObtain": "Chapter 5 (The Gapra Whitewood — Field Trial Range N), guaranteed drop from Feral Behemoth.",
    "purpose": "Magical Moments amulets & brooches shop pass."
  },
  {
    "id": "ff13-key-018",
    "name": "Creature Comforts",
    "type": "Retail Network",
    "chapter": "5",
    "howToObtain": "Chapter 5 (The Gapra Whitewood — Bioweapons Maintenance), guaranteed drop from Aster Protoflorian.",
    "purpose": "Creature Comforts organic multiplier components shop pass."
  },
  {
    "id": "ff13-key-019",
    "name": "Plautus’s Workshop",
    "type": "Retail Network",
    "chapter": "7",
    "howToObtain": "Chapter 7 (Palumpolum — The Estheim Residence), guaranteed drop from Havoc Skytank.",
    "purpose": "Plautus’s Workshop specialized weapons shop pass."
  },
  {
    "id": "ff13-key-020",
    "name": "The Motherlode",
    "type": "Retail Network",
    "chapter": "8",
    "howToObtain": "Chapter 8 (Nautilus — The Clock Tower), guaranteed drop from Midlight Reaper.",
    "purpose": "The Motherlode upgrade catalysts shop pass."
  },
  {
    "id": "ff13-key-021",
    "name": "Moogleworks",
    "type": "Retail Network",
    "chapter": "10",
    "howToObtain": "Chapter 10 (The Fifth Ark — Mezzanine), guaranteed drop from Cid Raines.",
    "purpose": "Moogleworks utility accessories shop pass."
  },
  {
    "id": "ff13-key-022",
    "name": "R&D Depot",
    "type": "Retail Network",
    "chapter": "11",
    "howToObtain": "Chapter 11 (Yaschas Massif — The Paddraean Archaeopolis), first-clear reward for Mission 07 (Bituitus; Mission 03 unlocks the stone).",
    "purpose": "R&D Depot high-tier catalysts & Ultracompact Reactors shop pass."
  },
  {
    "id": "ff13-key-023",
    "name": "Gilgamesh, Inc.",
    "type": "Retail Network",
    "chapter": "11",
    "howToObtain": "Chapter 11 (The Faultwarrens — Titan’s Throne), first-clear reward for Mission 46 (Zirnitra; stone on Salamandrine Path after Mission 42).",
    "purpose": "Gilgamesh, Inc. endgame exclusive weapons shop pass."
  },
  {
    "id": "ff13-key-024",
    "name": "Sanctum Labs",
    "type": "Retail Network",
    "chapter": "12",
    "howToObtain": "Chapter 12 (Eden — Grand Prix Circuit), guaranteed drop from Anavatapta Warmech.",
    "purpose": "Sanctum Labs high-tier defensive accessories shop pass."
  },
  {
    "id": "ff13-key-025",
    "name": "Eden Pharmaceuticals",
    "type": "Retail Network",
    "chapter": "12",
    "howToObtain": "Chapter 12 (Eden — Edenhall), guaranteed drop from the second Proudclad encounter.",
    "purpose": "Eden Pharmaceuticals Librascopes & field Shrouds shop pass."
  },
  {
    "id": "ff13-key-026",
    "name": "Gysahl Reins",
    "type": "Exploration",
    "chapter": "11",
    "howToObtain": "First-clear reward for Mission 14 (Defender of the Flock — Sahagin, Archylte Steppe).",
    "purpose": "Unlocks Chocobo riding and Chocobo Treasure Digging across the Archylte Steppe."
  },
  {
    "id": "ff13-key-027",
    "name": "Power Cable",
    "type": "Sidequest",
    "chapter": "11",
    "howToObtain": "Oerba — Village Proper (examine marked spot in village square after meeting Bhakti).",
    "purpose": "1 of 5 repair parts for Bhakti in Oerba."
  },
  {
    "id": "ff13-key-028",
    "name": "Trochoid Gear",
    "type": "Sidequest",
    "chapter": "11",
    "howToObtain": "Oerba — Village Proper (defeat the Vampire near the roots after meeting Bhakti).",
    "purpose": "1 of 5 repair parts for Bhakti in Oerba."
  },
  {
    "id": "ff13-key-029",
    "name": "Metal Plate",
    "type": "Sidequest",
    "chapter": "11",
    "howToObtain": "Oerba — Rust-eaten Bridge (examine marked spot at start of bridge after meeting Bhakti).",
    "purpose": "1 of 5 repair parts for Bhakti in Oerba."
  },
  {
    "id": "ff13-key-030",
    "name": "Battery Pack",
    "type": "Sidequest",
    "chapter": "11",
    "howToObtain": "Oerba — Desolate Mill (examine marked spot guarded by a Vetala after meeting Bhakti).",
    "purpose": "1 of 5 repair parts for Bhakti in Oerba."
  },
  {
    "id": "ff13-key-031",
    "name": "Aspheric Lens",
    "type": "Sidequest",
    "chapter": "11",
    "howToObtain": "Oerba — Deserted Schoolhouse (examine marked spot guarded by Chonchons & a Vetala after meeting Bhakti).",
    "purpose": "1 of 5 repair parts for Bhakti in Oerba."
  }
];

export const FF13_RETAIL_SHOPS: Ff13RetailShopEntry[] = [
  {
    "id": "ff13-shop-unicorn-mart-001",
    "name": "Unicorn Mart",
    "unlockHow": "In inventory automatically from the start of Chapter 1 (The Hanging Edge).",
    "stock": [
      {
        "item": "Potion",
        "price": "50 gil",
        "chapter": "1"
      },
      {
        "item": "Antidote",
        "price": "100 gil",
        "chapter": "5"
      },
      {
        "item": "Holy Water",
        "price": "100 gil",
        "chapter": "7"
      },
      {
        "item": "Painkiller",
        "price": "100 gil",
        "chapter": "9"
      },
      {
        "item": "Foul Liquid",
        "price": "100 gil",
        "chapter": "10"
      },
      {
        "item": "Mallet",
        "price": "100 gil",
        "chapter": "9"
      },
      {
        "item": "Wax",
        "price": "100 gil",
        "chapter": "11"
      },
      {
        "item": "Phoenix Down",
        "price": "1,000 gil",
        "chapter": "1"
      }
    ]
  },
  {
    "id": "ff13-shop-eden-pharmaceuticals-002",
    "name": "Eden Pharmaceuticals",
    "unlockHow": "End of Chapter 12 (Eden — Edenhall), guaranteed drop from the second Proudclad encounter (stocked from late Ch. 12 Save Station / Ch. 13).",
    "stock": [
      {
        "item": "Librascope",
        "price": "10,000 gil",
        "chapter": "12/13",
        "notes": "Available after second Proudclad encounter (late Ch. 12 / Ch. 13)"
      },
      {
        "item": "Fortisol",
        "price": "12,000 gil",
        "chapter": "12/13",
        "notes": "Available after second Proudclad encounter (late Ch. 12 / Ch. 13)"
      },
      {
        "item": "Aegisol",
        "price": "12,000 gil",
        "chapter": "12/13",
        "notes": "Available after second Proudclad encounter (late Ch. 12 / Ch. 13)"
      },
      {
        "item": "Deceptisol",
        "price": "30,000 gil",
        "chapter": "12/13",
        "notes": "Available after second Proudclad encounter (late Ch. 12 / Ch. 13)"
      }
    ]
  },
  {
    "id": "ff13-shop-up-in-arms-003",
    "name": "Up in Arms",
    "unlockHow": "Chapter 3 (Lake Bresha — Echoes of the Past), guaranteed drop from Garuda Interceptor.",
    "stock": [
      {
        "item": "Blazefire Saber",
        "price": "2,000 gil",
        "chapter": "4"
      },
      {
        "item": "Edged Carbine",
        "price": "4,600 gil",
        "chapter": "6"
      },
      {
        "item": "Gladius",
        "price": "7,100 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Vega 42s",
        "price": "2,000 gil",
        "chapter": "4"
      },
      {
        "item": "Deneb Duellers",
        "price": "3,900 gil",
        "chapter": "6"
      },
      {
        "item": "Wild Bear",
        "price": "1,800 gil",
        "chapter": "4"
      },
      {
        "item": "Power Circle",
        "price": "4,500 gil",
        "chapter": "6"
      },
      {
        "item": "Hawkeye",
        "price": "4,400 gil",
        "chapter": "6"
      },
      {
        "item": "Ninurta",
        "price": "2,800 gil",
        "chapter": "4"
      },
      {
        "item": "Binding Rod",
        "price": "2,500 gil",
        "chapter": "4"
      },
      {
        "item": "Pearlwing Staff",
        "price": "2,300 gil",
        "chapter": "6"
      },
      {
        "item": "Rod of Thorns",
        "price": "3,000 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Bladed Lance",
        "price": "4,500 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Partisan",
        "price": "6,600 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-shop-plautus-s-workshop-004",
    "name": "Plautus's Workshop",
    "unlockHow": "Chapter 7 (Palumpolum — The Estheim Residence), guaranteed drop from Havoc Skytank.",
    "stock": [
      {
        "item": "Axis Blade",
        "price": "15,000 gil",
        "chapter": "8"
      },
      {
        "item": "Lifesaber",
        "price": "20,000 gil",
        "chapter": "10"
      },
      {
        "item": "Lionheart",
        "price": "28,000 gil",
        "chapter": "12"
      },
      {
        "item": "Spica Defenders",
        "price": "14,500 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Antares Deluxes",
        "price": "22,000 gil",
        "chapter": "12"
      },
      {
        "item": "Procyons",
        "price": "30,000 gil",
        "chapter": "8"
      },
      {
        "item": "Paladin",
        "price": "20,000 gil",
        "chapter": "8"
      },
      {
        "item": "Rebel Heart",
        "price": "11,000 gil",
        "chapter": "12"
      },
      {
        "item": "Umbra",
        "price": "32,600 gil",
        "chapter": "10"
      },
      {
        "item": "Airwing",
        "price": "10,000 gil",
        "chapter": "8"
      },
      {
        "item": "Otshirvani",
        "price": "28,200 gil",
        "chapter": "12"
      },
      {
        "item": "Vidofnir",
        "price": "16,900 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Healer's Staff",
        "price": "19,800 gil",
        "chapter": "10"
      },
      {
        "item": "Mistilteinn",
        "price": "11,000 gil",
        "chapter": "12"
      },
      {
        "item": "Belladonna Wand",
        "price": "31,200 gil",
        "chapter": "8"
      },
      {
        "item": "Punisher",
        "price": "31,000 gil",
        "chapter": "12"
      },
      {
        "item": "Pandoran Spear",
        "price": "16,200 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Gae Bolg",
        "price": "13,100 gil",
        "chapter": "8"
      }
    ]
  },
  {
    "id": "ff13-shop-gilgamesh-inc-005",
    "name": "Gilgamesh, Inc.",
    "unlockHow": "Chapter 11 (The Faultwarrens — Titan’s Throne), first-clear reward for Mission 46 (Zirnitra; stone on Salamandrine Path after Mission 42).",
    "stock": [
      {
        "item": "Organyx",
        "price": "280,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Hauteclaire",
        "price": "20,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Pleiades Hi-Powers",
        "price": "22,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Aldebarans",
        "price": "263,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Rigels",
        "price": "19,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Sacrificial Circle",
        "price": "210,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Feymark",
        "price": "25,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Unsetting Sun",
        "price": "21,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Malphas",
        "price": "198,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Simurgh",
        "price": "21,200 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Alicanto",
        "price": "18,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Tigerclaw",
        "price": "300,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Heavenly Axis",
        "price": "24,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Shamanic Spear",
        "price": "23,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Dragoon Lance",
        "price": "230,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      },
      {
        "item": "Taming Pole",
        "price": "27,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 46"
      }
    ]
  },
  {
    "id": "ff13-shop-b-w-outfitters-006",
    "name": "B&W Outfitters",
    "unlockHow": "Chapter 2 (The Pulse Vestige — Sacrarium), guaranteed drop from the opening Pantheron fight.",
    "stock": [
      {
        "item": "Iron Bangle",
        "price": "500 gil",
        "chapter": "2"
      },
      {
        "item": "Silver Bangle",
        "price": "800 gil",
        "chapter": "4"
      },
      {
        "item": "Tungsten Bangle",
        "price": "1,500 gil",
        "chapter": "5"
      },
      {
        "item": "Titanium Bangle",
        "price": "3,600 gil",
        "chapter": "9"
      },
      {
        "item": "Gold Bangle",
        "price": "9,000 gil",
        "chapter": "10"
      },
      {
        "item": "Mythril Bangle",
        "price": "15,000 gil",
        "chapter": "11"
      },
      {
        "item": "Power Wristband",
        "price": "1,000 gil",
        "chapter": "3"
      },
      {
        "item": "Brawler's Wristband",
        "price": "3,000 gil",
        "chapter": "9"
      },
      {
        "item": "Warrior's Wristband",
        "price": "10,000 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Magician's Mark",
        "price": "1,000 gil",
        "chapter": "3"
      },
      {
        "item": "Shaman's Mark",
        "price": "3,000 gil",
        "chapter": "9"
      },
      {
        "item": "Sorcerer's Mark",
        "price": "10,000 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Black Belt",
        "price": "4,500 gil",
        "chapter": "4"
      },
      {
        "item": "General's Belt",
        "price": "12,000 gil",
        "chapter": "10"
      },
      {
        "item": "Rune Bracelet",
        "price": "4,500 gil",
        "chapter": "4"
      },
      {
        "item": "Witch's Bracelet",
        "price": "12,000 gil",
        "chapter": "10"
      },
      {
        "item": "Giant's Glove",
        "price": "3,000 gil",
        "chapter": "11"
      },
      {
        "item": "Glass Buckle",
        "price": "3,000 gil",
        "chapter": "12"
      },
      {
        "item": "Metal Armband",
        "price": "3,000 gil",
        "chapter": "5"
      },
      {
        "item": "Serenity Sachet",
        "price": "3,000 gil",
        "chapter": "5"
      },
      {
        "item": "Glass Orb",
        "price": "3,000 gil",
        "chapter": "9"
      },
      {
        "item": "Star Pendant",
        "price": "3,000 gil",
        "chapter": "7"
      },
      {
        "item": "Pearl Necklace",
        "price": "3,000 gil",
        "chapter": "11"
      },
      {
        "item": "Warding Talisman",
        "price": "3,000 gil",
        "chapter": "11"
      },
      {
        "item": "Pain Dampener",
        "price": "3,000 gil",
        "chapter": "10"
      },
      {
        "item": "White Cape",
        "price": "3,000 gil",
        "chapter": "10"
      },
      {
        "item": "Rainbow Anklet",
        "price": "3,000 gil",
        "chapter": "11"
      },
      {
        "item": "Cherub's Crown",
        "price": "3,000 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-shop-magical-moments-007",
    "name": "Magical Moments",
    "unlockHow": "Chapter 5 (The Gapra Whitewood — Field Trial Range N), guaranteed drop from Feral Behemoth.",
    "stock": [
      {
        "item": "Guardian Amulet",
        "price": "5,000 gil",
        "chapter": "8"
      },
      {
        "item": "Auric Amulet",
        "price": "5,000 gil",
        "chapter": "5",
        "notes": "Available after Field Trial Range N"
      },
      {
        "item": "Watchman's Amulet",
        "price": "5,000 gil",
        "chapter": "6"
      },
      {
        "item": "Hero's Amulet",
        "price": "5,000 gil",
        "chapter": "10"
      },
      {
        "item": "Saint's Amulet",
        "price": "5,000 gil",
        "chapter": "10"
      },
      {
        "item": "Zealot's Amulet",
        "price": "5,000 gil",
        "chapter": "11"
      },
      {
        "item": "Flamebane Brooch",
        "price": "3,000 gil",
        "chapter": "11"
      },
      {
        "item": "Frostbane Brooch",
        "price": "3,000 gil",
        "chapter": "11"
      },
      {
        "item": "Sparkbane Brooch",
        "price": "3,000 gil",
        "chapter": "11"
      },
      {
        "item": "Aquabane Brooch",
        "price": "3,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-shop-moogleworks-008",
    "name": "Moogleworks",
    "unlockHow": "Chapter 10 (The Fifth Ark — Mezzanine), guaranteed drop from Cid Raines.",
    "stock": [
      {
        "item": "Whistlewind Scarf",
        "price": "1,000 gil",
        "chapter": "10",
        "notes": "Available after Cid Raines fight"
      },
      {
        "item": "Nimbletoe Boots",
        "price": "6,000 gil",
        "chapter": "11"
      },
      {
        "item": "Collector Catalog",
        "price": "100,000 gil",
        "chapter": "10",
        "notes": "Available after Cid Raines fight"
      },
      {
        "item": "Speed Sash",
        "price": "10,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-shop-sanctum-labs-009",
    "name": "Sanctum Labs",
    "unlockHow": "Chapter 12 (Eden — Grand Prix Circuit), guaranteed drop from Anavatapta Warmech.",
    "stock": [
      {
        "item": "Platinum Bangle",
        "price": "48,000 gil",
        "chapter": "12"
      },
      {
        "item": "Royal Armlet",
        "price": "200,000 gil",
        "chapter": "12"
      },
      {
        "item": "Entite Ring",
        "price": "120,000 gil",
        "chapter": "12"
      }
    ]
  },
  {
    "id": "ff13-shop-creature-comforts-010",
    "name": "Creature Comforts",
    "unlockHow": "Chapter 5 (The Gapra Whitewood — Bioweapons Maintenance), guaranteed drop from Aster Protoflorian (Wave 1 opens in Chapter 6).",
    "stock": [
      {
        "item": "Wicked Fang",
        "price": "80 gil",
        "chapter": "6"
      },
      {
        "item": "Thickened Hide",
        "price": "80 gil",
        "chapter": "6"
      },
      {
        "item": "Enigmatic Fluid",
        "price": "80 gil",
        "chapter": "6"
      },
      {
        "item": "Sturdy Bone",
        "price": "80 gil",
        "chapter": "6"
      },
      {
        "item": "Scaled Wing",
        "price": "80 gil",
        "chapter": "6"
      },
      {
        "item": "Fragrant Oil",
        "price": "80 gil",
        "chapter": "8"
      },
      {
        "item": "Barbed Tail",
        "price": "80 gil",
        "chapter": "8"
      },
      {
        "item": "Bestial Claw",
        "price": "80 gil",
        "chapter": "8"
      },
      {
        "item": "Vibrant Ooze",
        "price": "80 gil",
        "chapter": "8"
      },
      {
        "item": "Iron Shell",
        "price": "80 gil",
        "chapter": "8"
      },
      {
        "item": "Monstrous Fang",
        "price": "150 gil",
        "chapter": "10"
      },
      {
        "item": "Smooth Hide",
        "price": "150 gil",
        "chapter": "10"
      },
      {
        "item": "Mysterious Fluid",
        "price": "150 gil",
        "chapter": "10"
      },
      {
        "item": "Otherworldly Bone",
        "price": "150 gil",
        "chapter": "10"
      },
      {
        "item": "Abominable Wing",
        "price": "150 gil",
        "chapter": "10"
      },
      {
        "item": "Medicinal Oil",
        "price": "150 gil",
        "chapter": "11"
      },
      {
        "item": "Diabolic Tail",
        "price": "150 gil",
        "chapter": "11"
      },
      {
        "item": "Gargantuan Claw",
        "price": "150 gil",
        "chapter": "11"
      },
      {
        "item": "Transparent Ooze",
        "price": "150 gil",
        "chapter": "11"
      },
      {
        "item": "Armored Shell",
        "price": "150 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-shop-the-motherlode-011",
    "name": "The Motherlode",
    "unlockHow": "Chapter 8 (Nautilus — The Clock Tower), guaranteed drop from Midlight Reaper.",
    "stock": [
      {
        "item": "Millerite",
        "price": "3,000 gil",
        "chapter": "9"
      },
      {
        "item": "Rhodochrosite",
        "price": "8,000 gil",
        "chapter": "9"
      },
      {
        "item": "Cobaltite",
        "price": "17,000 gil",
        "chapter": "9"
      },
      {
        "item": "Perovskite",
        "price": "30,000 gil",
        "chapter": "9"
      },
      {
        "item": "Uraninite",
        "price": "45,000 gil",
        "chapter": "9"
      },
      {
        "item": "Mnar Stone",
        "price": "60,000 gil",
        "chapter": "10"
      },
      {
        "item": "Scarletite",
        "price": "100,000 gil",
        "chapter": "11"
      }
    ]
  },
  {
    "id": "ff13-shop-lenora-s-garage-012",
    "name": "Lenora's Garage",
    "unlockHow": "Chapter 4 (The Vile Peaks — Devastated Dreams), guaranteed drop from Dreadnought.",
    "stock": [
      {
        "item": "Polymer Emulsion",
        "price": "200 gil",
        "chapter": "4",
        "notes": "Available after Dreadnought fight"
      },
      {
        "item": "Ferroelectric Film",
        "price": "460 gil",
        "chapter": "4",
        "notes": "Available after Dreadnought fight"
      },
      {
        "item": "Insulated Cabling",
        "price": "280 gil",
        "chapter": "4",
        "notes": "Available after Dreadnought fight"
      },
      {
        "item": "Ceramic Armor",
        "price": "660 gil",
        "chapter": "7"
      },
      {
        "item": "Passive Detector",
        "price": "840 gil",
        "chapter": "7"
      },
      {
        "item": "Liquid Crystal Lens",
        "price": "320 gil",
        "chapter": "9"
      },
      {
        "item": "Epicyclic Gear",
        "price": "320 gil",
        "chapter": "9"
      },
      {
        "item": "Radial Bearing",
        "price": "320 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Superconductor",
        "price": "840 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Bomb Fragment",
        "price": "430 gil",
        "chapter": "7"
      },
      {
        "item": "Fiber-optic Cable",
        "price": "840 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Ring Joint",
        "price": "840 gil",
        "chapter": "9"
      },
      {
        "item": "Crankshaft",
        "price": "840 gil",
        "chapter": "9"
      },
      {
        "item": "Perfect Conductor",
        "price": "1,600 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Piezoelectric Element",
        "price": "840 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Turbojet",
        "price": "840 gil",
        "chapter": "7"
      },
      {
        "item": "Paraffin Oil",
        "price": "320 gil",
        "chapter": "4",
        "notes": "Available after Dreadnought fight"
      },
      {
        "item": "Amplifier",
        "price": "520 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      },
      {
        "item": "Silicone Oil",
        "price": "660 gil",
        "chapter": "11",
        "notes": "Available after reaching The Earthworks"
      }
    ]
  },
  {
    "id": "ff13-shop-r-d-depot-013",
    "name": "R&D Depot",
    "unlockHow": "Chapter 11 (Yaschas Massif — The Paddraean Archaeopolis), first-clear reward for Mission 07 (Bituitus; complete Mission 03 to unlock the stone).",
    "stock": [
      {
        "item": "Green Needle",
        "price": "7,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      },
      {
        "item": "Particle Accelerator",
        "price": "10,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      },
      {
        "item": "Ultracompact Reactor",
        "price": "50,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      },
      {
        "item": "Adamantite",
        "price": "220,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      },
      {
        "item": "Dark Matter",
        "price": "840,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      },
      {
        "item": "Trapezohedron",
        "price": "2,000,000 gil",
        "chapter": "11",
        "notes": "Available after completing Mission 07"
      }
    ]
  }
];
