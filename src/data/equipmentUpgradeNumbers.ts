// Compact upgrade numbers extracted from itemsCatalog.ts so treasureHunter.ts stays
// lightweight and keeps the 175 KB itemsCatalog chunk strictly lazy-loaded.
// Verified 1-to-1 against itemsCatalog.ts by scripts/audit-data.mjs.

/** [t1Rank, t1PreStarLv, t1MasterExp, t2Rank, t2PreStarLv, t2MasterExp, t2StartLv, t3MasterExp] */
export type WeaponUpgradeTuple = readonly [
  number,
  number,
  number,
  number,
  number,
  number,
  string,
  number,
];

/** [rank, preStarLv, masterExp] */
export type AccessoryUpgradeTuple = readonly [number, number, number];

export const WEAPON_UPGRADE_NUMBERS: Readonly<Record<string, WeaponUpgradeTuple>> = {
  "lightning|blazefire saber": [
    3,
    25,
    24600,
    5,
    60,
    470550,
    "Lv.10",
    1767447
  ],
  "lightning|axis blade": [
    5,
    20,
    66750,
    9,
    40,
    347580,
    "Lv.13",
    1767447
  ],
  "lightning|edged carbine": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    1767447
  ],
  "lightning|lifesaber": [
    5,
    20,
    70850,
    8,
    40,
    307200,
    "Lv.16",
    1767447
  ],
  "lightning|gladius": [
    4,
    25,
    54800,
    6,
    60,
    387360,
    "Lv.19",
    1767447
  ],
  "lightning|organyx": [
    2,
    25,
    20100,
    4,
    60,
    253320,
    "Lv.14",
    1767447
  ],
  "lightning|hauteclaire": [
    4,
    25,
    54800,
    6,
    60,
    387360,
    "Lv.19",
    1767447
  ],
  "lightning|lionheart": [
    6,
    20,
    63060,
    8,
    40,
    284960,
    "Lv.15",
    1767447
  ],
  "sazh|vega 42s": [
    3,
    25,
    24600,
    5,
    60,
    470550,
    "Lv.10",
    2022273
  ],
  "sazh|spica defenders": [
    5,
    20,
    66750,
    8,
    40,
    284960,
    "Lv.16",
    2022273
  ],
  "sazh|deneb duellers": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    2022273
  ],
  "sazh|rigels": [
    4,
    25,
    54800,
    6,
    60,
    387360,
    "Lv.19",
    2022273
  ],
  "sazh|aldebarans": [
    2,
    25,
    20100,
    4,
    60,
    253320,
    "Lv.14",
    2022273
  ],
  "sazh|pleiades hi-powers": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    2022273
  ],
  "sazh|antares deluxes": [
    4,
    20,
    38040,
    6,
    40,
    191040,
    "Lv.15",
    2022273
  ],
  "sazh|procyons": [
    6,
    20,
    63060,
    10,
    40,
    306800,
    "Lv.15",
    2022273
  ],
  "snow|wild bear": [
    3,
    25,
    24600,
    5,
    60,
    470550,
    "Lv.10",
    1717353
  ],
  "snow|paladin": [
    5,
    20,
    66750,
    8,
    40,
    284960,
    "Lv.16",
    1717353
  ],
  "snow|rebel heart": [
    4,
    20,
    38040,
    6,
    40,
    191040,
    "Lv.15",
    1717353
  ],
  "snow|power circle": [
    6,
    25,
    89700,
    8,
    60,
    566640,
    "Lv.20",
    1717353
  ],
  "snow|feymark": [
    4,
    20,
    38040,
    6,
    40,
    191040,
    "Lv.15",
    1717353
  ],
  "snow|sacrificial circle": [
    6,
    25,
    89700,
    8,
    60,
    566640,
    "Lv.20",
    1717353
  ],
  "snow|unsetting sun": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    1717353
  ],
  "snow|umbra": [
    5,
    20,
    66750,
    9,
    40,
    347580,
    "Lv.13",
    1717353
  ],
  "hope|airwing": [
    4,
    20,
    22440,
    6,
    40,
    191040,
    "Lv.10",
    1555092
  ],
  "hope|hawkeye": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    1555092
  ],
  "hope|otshirvani": [
    5,
    20,
    66750,
    8,
    40,
    284960,
    "Lv.16",
    1555092
  ],
  "hope|ninurta": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    1555092
  ],
  "hope|vidofnir": [
    5,
    20,
    66750,
    8,
    40,
    284960,
    "Lv.16",
    1555092
  ],
  "hope|simurgh": [
    4,
    20,
    38040,
    6,
    40,
    191040,
    "Lv.15",
    1555092
  ],
  "hope|malphas": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    1555092
  ],
  "hope|alicanto": [
    4,
    25,
    54800,
    6,
    60,
    387360,
    "Lv.19",
    1555092
  ],
  "vanille|binding rod": [
    3,
    25,
    24600,
    5,
    60,
    470550,
    "Lv.10",
    1864368
  ],
  "vanille|tigerclaw": [
    2,
    25,
    20100,
    4,
    60,
    253320,
    "Lv.14",
    1864368
  ],
  "vanille|healer's staff": [
    5,
    20,
    63750,
    9,
    40,
    281160,
    "Lv.16",
    1864368
  ],
  "vanille|pearlwing staff": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    1864368
  ],
  "vanille|rod of thorns": [
    3,
    25,
    33000,
    5,
    60,
    470550,
    "Lv.13",
    1864368
  ],
  "vanille|mistilteinn": [
    5,
    20,
    66750,
    8,
    40,
    284960,
    "Lv.16",
    1864368
  ],
  "vanille|belladonna wand": [
    4,
    20,
    38040,
    6,
    40,
    191040,
    "Lv.15",
    1864368
  ],
  "vanille|heavenly axis": [
    4,
    25,
    54800,
    6,
    60,
    387360,
    "Lv.19",
    1864368
  ],
  "fang|bladed lance": [
    3,
    25,
    24600,
    5,
    60,
    470550,
    "Lv.10",
    1769625
  ],
  "fang|dragoon lance": [
    4,
    20,
    38040,
    6,
    40,
    190680,
    "Lv.14",
    1769625
  ],
  "fang|partisan": [
    3,
    25,
    33000,
    5,
    60,
    307350,
    "Lv.14",
    1769625
  ],
  "fang|shamanic spear": [
    4,
    20,
    38040,
    6,
    40,
    191040,
    "Lv.15",
    1769625
  ],
  "fang|punisher": [
    5,
    20,
    70850,
    8,
    40,
    284960,
    "Lv.17",
    1769625
  ],
  "fang|pandoran spear": [
    5,
    20,
    70850,
    8,
    40,
    307200,
    "Lv.16",
    1769625
  ],
  "fang|taming pole": [
    4,
    25,
    54800,
    6,
    60,
    387360,
    "Lv.19",
    1769625
  ],
  "fang|gae bolg": [
    5,
    20,
    70850,
    8,
    40,
    284960,
    "Lv.17",
    1769625
  ]
};

export const ACCESSORY_UPGRADE_NUMBERS: Readonly<Record<string, AccessoryUpgradeTuple>> = {
  "iron bangle": [
    1,
    5,
    780
  ],
  "silver bangle": [
    2,
    5,
    1560
  ],
  "tungsten bangle": [
    3,
    10,
    7755
  ],
  "titanium bangle": [
    4,
    10,
    10340
  ],
  "gold bangle": [
    5,
    10,
    12925
  ],
  "mythril bangle": [
    6,
    15,
    34740
  ],
  "platinum bangle": [
    7,
    20,
    75390
  ],
  "diamond bangle": [
    8,
    25,
    143200
  ],
  "adamant bangle": [
    9,
    35,
    331065
  ],
  "wurtzite bangle": [
    10,
    50,
    790500
  ],
  "power wristband": [
    2,
    5,
    4720
  ],
  "brawler's wristband": [
    4,
    10,
    29480
  ],
  "warrior's wristband": [
    6,
    10,
    44220
  ],
  "power glove": [
    8,
    10,
    58960
  ],
  "kaiser knuckles": [
    10,
    10,
    73700
  ],
  "magician's mark": [
    2,
    5,
    4720
  ],
  "shaman's mark": [
    4,
    10,
    29480
  ],
  "sorcerer's mark": [
    6,
    10,
    44220
  ],
  "weirding glyph": [
    8,
    10,
    58960
  ],
  "magistral crest": [
    10,
    10,
    73700
  ],
  "black belt": [
    3,
    5,
    4380
  ],
  "general's belt": [
    6,
    10,
    27420
  ],
  "champion's belt": [
    9,
    10,
    41130
  ],
  "rune bracelet": [
    3,
    5,
    4380
  ],
  "witch's bracelet": [
    6,
    10,
    27420
  ],
  "magus's bracelet": [
    9,
    10,
    41130
  ],
  "royal armlet": [
    8,
    10,
    21880
  ],
  "imperial armlet": [
    10,
    5,
    10800
  ],
  "ember ring": [
    2,
    5,
    1260
  ],
  "blaze ring": [
    4,
    5,
    3620
  ],
  "salamandrine ring": [
    6,
    5,
    6480
  ],
  "frost ring": [
    2,
    5,
    1260
  ],
  "icicle ring": [
    4,
    5,
    3620
  ],
  "boreal ring": [
    6,
    5,
    6480
  ],
  "spark ring": [
    2,
    5,
    1260
  ],
  "fulmen ring": [
    4,
    5,
    3620
  ],
  "raijin ring": [
    6,
    5,
    6480
  ],
  "aqua ring": [
    2,
    5,
    1260
  ],
  "riptide ring": [
    4,
    5,
    3620
  ],
  "nereid ring": [
    6,
    5,
    6480
  ],
  "zephyr ring": [
    2,
    5,
    1260
  ],
  "gale ring": [
    4,
    5,
    3620
  ],
  "sylphid ring": [
    6,
    5,
    6480
  ],
  "clay ring": [
    2,
    5,
    1260
  ],
  "siltstone ring": [
    4,
    5,
    3620
  ],
  "gaian ring": [
    6,
    5,
    6480
  ],
  "giant's glove": [
    3,
    5,
    3390
  ],
  "warlord's glove": [
    5,
    10,
    16375
  ],
  "glass buckle": [
    3,
    5,
    3390
  ],
  "tektite buckle": [
    5,
    10,
    16375
  ],
  "metal armband": [
    3,
    5,
    3390
  ],
  "ceramic armband": [
    5,
    10,
    16375
  ],
  "serenity sachet": [
    3,
    5,
    3390
  ],
  "safeguard sachet": [
    5,
    10,
    16375
  ],
  "glass orb": [
    3,
    5,
    3390
  ],
  "dragonfly orb": [
    5,
    10,
    16375
  ],
  "star pendant": [
    3,
    5,
    3390
  ],
  "starfall pendant": [
    5,
    10,
    16375
  ],
  "pearl necklace": [
    3,
    5,
    3390
  ],
  "gemstone necklace": [
    5,
    10,
    16375
  ],
  "warding talisman": [
    3,
    5,
    3390
  ],
  "hexbane talisman": [
    5,
    10,
    16375
  ],
  "pain dampener": [
    3,
    5,
    3390
  ],
  "pain deflector": [
    5,
    10,
    16375
  ],
  "white cape": [
    3,
    5,
    3390
  ],
  "effulgent cape": [
    5,
    10,
    16375
  ],
  "rainbow anklet": [
    3,
    5,
    3390
  ],
  "moonbow anklet": [
    5,
    10,
    16375
  ],
  "cherub's crown": [
    3,
    5,
    3390
  ],
  "seraph's crown": [
    5,
    10,
    16375
  ],
  "guardian amulet": [
    2,
    1,
    600
  ],
  "shield talisman": [
    5,
    1,
    1500
  ],
  "auric amulet": [
    2,
    1,
    600
  ],
  "soulfont talisman": [
    5,
    1,
    1500
  ],
  "watchman's amulet": [
    2,
    1,
    600
  ],
  "shrouding talisman": [
    5,
    1,
    1500
  ],
  "hero's amulet": [
    2,
    1,
    600
  ],
  "morale talisman": [
    5,
    1,
    1500
  ],
  "saint's amulet": [
    2,
    1,
    600
  ],
  "blessed talisman": [
    5,
    1,
    1500
  ],
  "zealot's amulet": [
    2,
    1,
    600
  ],
  "battle talisman": [
    5,
    1,
    1500
  ],
  "flamebane brooch": [
    2,
    1,
    600
  ],
  "flameshield earring": [
    5,
    1,
    1500
  ],
  "frostbane brooch": [
    2,
    1,
    600
  ],
  "frostshield earring": [
    5,
    1,
    1500
  ],
  "sparkbane brooch": [
    2,
    1,
    600
  ],
  "sparkshield earring": [
    5,
    1,
    1500
  ],
  "aquabane brooch": [
    2,
    1,
    600
  ],
  "aquashield earring": [
    5,
    1,
    1500
  ],
  "hermes sandals": [
    2,
    1,
    600
  ],
  "sprint shoes": [
    5,
    1,
    1500
  ],
  "tetradic crown": [
    4,
    1,
    1000
  ],
  "tetradic tiara": [
    8,
    1,
    2000
  ],
  "whistlewind scarf": [
    2,
    1,
    350
  ],
  "aurora scarf": [
    3,
    1,
    525
  ],
  "nimbletoe boots": [
    4,
    1,
    700
  ],
  "survivalist catalog": [
    5,
    1,
    875
  ],
  "collector catalog": [
    6,
    1,
    1050
  ],
  "connoisseur catalog": [
    7,
    1,
    1225
  ],
  "hunter's friend": [
    5,
    1,
    875
  ],
  "speed sash": [
    6,
    1,
    1050
  ],
  "energy sash": [
    7,
    1,
    1225
  ],
  "doctor's code": [
    2,
    1,
    200
  ],
  "gold watch": [
    3,
    1,
    525
  ],
  "champion's badge": [
    4,
    1,
    700
  ],
  "fire charm": [
    5,
    1,
    750
  ],
  "ice charm": [
    5,
    1,
    750
  ],
  "lightning charm": [
    5,
    1,
    750
  ],
  "water charm": [
    5,
    1,
    750
  ],
  "wind charm": [
    5,
    1,
    750
  ],
  "earth charm": [
    5,
    1,
    750
  ],
  "twenty-sided die": [
    7,
    1,
    1050
  ],
  "growth egg": [
    8,
    1,
    7000
  ],
  "entite ring": [
    5,
    15,
    31425
  ],
  "goddess's favor": [
    6,
    1,
    1800
  ],
  "ribbon": [
    9,
    5,
    20430
  ],
  "super ribbon": [
    10,
    5,
    40300
  ],
  "genji glove": [
    9,
    1,
    11250
  ]
};

/** Derived from itemsCatalog upgradesTo (all 68 promoted accessories, incl. single-upgrade & instant-★). */
export const ACCESSORY_PROMOTION_PRECURSORS: Readonly<Record<string, string>> = {
  "silver bangle": "Iron Bangle",
  "tungsten bangle": "Silver Bangle",
  "titanium bangle": "Tungsten Bangle",
  "gold bangle": "Titanium Bangle",
  "mythril bangle": "Gold Bangle",
  "platinum bangle": "Mythril Bangle",
  "diamond bangle": "Platinum Bangle",
  "adamant bangle": "Diamond Bangle",
  "wurtzite bangle": "Adamant Bangle",
  "brawler's wristband": "Power Wristband",
  "warrior's wristband": "Brawler's Wristband",
  "power glove": "Warrior's Wristband",
  "kaiser knuckles": "Power Glove",
  "shaman's mark": "Magician's Mark",
  "sorcerer's mark": "Shaman's Mark",
  "weirding glyph": "Sorcerer's Mark",
  "magistral crest": "Weirding Glyph",
  "general's belt": "Black Belt",
  "champion's belt": "General's Belt",
  "witch's bracelet": "Rune Bracelet",
  "magus's bracelet": "Witch's Bracelet",
  "imperial armlet": "Royal Armlet",
  "blaze ring": "Ember Ring",
  "salamandrine ring": "Blaze Ring",
  "icicle ring": "Frost Ring",
  "boreal ring": "Icicle Ring",
  "fulmen ring": "Spark Ring",
  "raijin ring": "Fulmen Ring",
  "riptide ring": "Aqua Ring",
  "nereid ring": "Riptide Ring",
  "gale ring": "Zephyr Ring",
  "sylphid ring": "Gale Ring",
  "siltstone ring": "Clay Ring",
  "gaian ring": "Siltstone Ring",
  "warlord's glove": "Giant's Glove",
  "tektite buckle": "Glass Buckle",
  "ceramic armband": "Metal Armband",
  "safeguard sachet": "Serenity Sachet",
  "dragonfly orb": "Glass Orb",
  "starfall pendant": "Star Pendant",
  "gemstone necklace": "Pearl Necklace",
  "hexbane talisman": "Warding Talisman",
  "pain deflector": "Pain Dampener",
  "effulgent cape": "White Cape",
  "moonbow anklet": "Rainbow Anklet",
  "seraph's crown": "Cherub's Crown",
  "shield talisman": "Guardian Amulet",
  "soulfont talisman": "Auric Amulet",
  "shrouding talisman": "Watchman's Amulet",
  "morale talisman": "Hero's Amulet",
  "blessed talisman": "Saint's Amulet",
  "battle talisman": "Zealot's Amulet",
  "flameshield earring": "Flamebane Brooch",
  "frostshield earring": "Frostbane Brooch",
  "sparkshield earring": "Sparkbane Brooch",
  "aquashield earring": "Aquabane Brooch",
  "sprint shoes": "Hermes Sandals",
  "tetradic tiara": "Tetradic Crown",
  "aurora scarf": "Whistlewind Scarf",
  "nimbletoe boots": "Aurora Scarf",
  "collector catalog": "Survivalist Catalog",
  "connoisseur catalog": "Collector Catalog",
  "speed sash": "Hunter's Friend",
  "energy sash": "Speed Sash",
  "champion's badge": "Gold Watch",
  "survivalist catalog": "Champion's Badge",
  "twenty-sided die": "Elemental Charm",
  "goddess's favor": "Entite Ring",
  "super ribbon": "Ribbon"
};
