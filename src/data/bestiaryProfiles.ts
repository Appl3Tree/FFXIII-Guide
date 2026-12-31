// Combat profiles for all 238 Enemy Intel entries and five extra battle forms.

export interface Ff13BestiaryProfile {
  sourceSlug: string;
  strength?: string;
  magic?: string;
  level?: string;
  chainResistance?: string;
  cp?: string;
  commonDropRate?: string;
  rareDropRate?: string;
  affinities: Record<string, string>;
  statusImmune: string[];
  statusVulnerable: string[];
  note?: string;
}

export interface Ff13ExtraEncounter extends Ff13BestiaryProfile {
  id: string;
  name: string;
  roleKind?: 'First Round' | 'Battle Part';
  linkedIntelId?: string;
  category: string;
  subcategory: string;
  hp: string;
  staggerPoint: string;
  commonDrop?: string;
  rareDrop?: string;
  chapter?: string;
}

export const FF13_BESTIARY_PROFILES: Record<string, Ff13BestiaryProfile> = {
  "intel-001": {
    "sourceSlug": "psicom-enforcer",
    "strength": "13",
    "level": "24",
    "chainResistance": "20",
    "cp": "3",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-002": {
    "sourceSlug": "psicom-tracker",
    "strength": "64",
    "magic": "210",
    "level": "16",
    "chainResistance": "50",
    "cp": "8",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-003": {
    "sourceSlug": "psicom-scavenger",
    "strength": "67",
    "magic": "60",
    "level": "13",
    "chainResistance": "50",
    "cp": "51",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-004": {
    "sourceSlug": "psicom-raider",
    "strength": "57",
    "magic": "95",
    "level": "9",
    "chainResistance": "10",
    "cp": "128",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-005": {
    "sourceSlug": "sanctum-seraph",
    "strength": "355",
    "magic": "355",
    "level": "14",
    "chainResistance": "80",
    "cp": "910",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-006": {
    "sourceSlug": "targeting-beacon/1",
    "chainResistance": "100",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Provoke"
    ],
    "statusVulnerable": []
  },
  "intel-007": {
    "sourceSlug": "targeting-beacon/2",
    "chainResistance": "100",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Weakness",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Provoke"
    ],
    "statusVulnerable": []
  },
  "intel-008": {
    "sourceSlug": "psicom-warden",
    "strength": "17",
    "level": "21",
    "chainResistance": "0",
    "cp": "3",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-009": {
    "sourceSlug": "psicom-ranger",
    "strength": "45",
    "magic": "1",
    "level": "16",
    "chainResistance": "50",
    "cp": "7",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-010": {
    "sourceSlug": "psicom-predator",
    "strength": "92",
    "magic": "75",
    "level": "13",
    "chainResistance": "70",
    "cp": "51",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-011": {
    "sourceSlug": "psicom-infiltrator",
    "strength": "153",
    "magic": "210",
    "level": "10",
    "chainResistance": "10",
    "cp": "128",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-012": {
    "sourceSlug": "sanctum-archangel",
    "strength": "1,121",
    "magic": "1,121",
    "level": "13",
    "chainResistance": "80",
    "cp": "845",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-013": {
    "sourceSlug": "psicom-bombardier",
    "strength": "353",
    "level": "13",
    "chainResistance": "50",
    "cp": "58",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-014": {
    "sourceSlug": "psicom-destroyer",
    "strength": "400",
    "level": "12",
    "chainResistance": "20",
    "cp": "218",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-015": {
    "sourceSlug": "sanctum-celebrant",
    "strength": "947",
    "magic": "947",
    "level": "16",
    "chainResistance": "80",
    "cp": "1,430",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-016": {
    "sourceSlug": "psicom-aerial-recon",
    "strength": "20",
    "level": "44",
    "chainResistance": "80",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-017": {
    "sourceSlug": "psicom-aerial-sniper",
    "strength": "78",
    "level": "17",
    "chainResistance": "90",
    "cp": "58",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-018": {
    "sourceSlug": "psicom-dragoon",
    "strength": "121",
    "level": "10",
    "chainResistance": "90",
    "cp": "163",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Halved",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-019": {
    "sourceSlug": "psicom-huntress",
    "strength": "59",
    "magic": "20",
    "level": "22",
    "chainResistance": "45",
    "cp": "192",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-020": {
    "sourceSlug": "sanctum-inquisitrix",
    "strength": "355",
    "magic": "355",
    "level": "19",
    "chainResistance": "80",
    "cp": "1,300",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-021": {
    "sourceSlug": "psicom-marauder",
    "strength": "20",
    "magic": "19",
    "level": "25",
    "chainResistance": "0",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (40%)",
      "Deshell (40%)",
      "Slow (1%)",
      "Imperil (40%)",
      "Poison (40%)",
      "Pain (40%)",
      "Fog (1%)",
      "Daze (40%)",
      "Curse (40%)",
      "Provoke (40%)"
    ]
  },
  "intel-022": {
    "sourceSlug": "psicom-executioner",
    "strength": "70",
    "magic": "1,167",
    "level": "30",
    "chainResistance": "90",
    "cp": "20",
    "commonDropRate": "25%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-023": {
    "sourceSlug": "psicom-warlord",
    "strength": "120",
    "magic": "150",
    "level": "17",
    "chainResistance": "85",
    "cp": "128",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-024": {
    "sourceSlug": "psicom-reaver",
    "strength": "135",
    "magic": "135",
    "level": "13",
    "chainResistance": "30",
    "cp": "384",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (5%)",
      "Deshell (5%)",
      "Slow (5%)",
      "Imperil (5%)",
      "Poison (5%)",
      "Pain (5%)",
      "Fog (5%)",
      "Daze (5%)",
      "Curse (5%)",
      "Provoke (5%)"
    ]
  },
  "intel-025": {
    "sourceSlug": "sanctum-templar",
    "strength": "842",
    "magic": "912",
    "level": "10",
    "chainResistance": "50",
    "cp": "3,520",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (30%)",
      "Poison (70%)",
      "Pain (30%)",
      "Fog (30%)",
      "Daze (30%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-026": {
    "sourceSlug": "corps-regular",
    "strength": "64",
    "magic": "107",
    "level": "11",
    "chainResistance": "20",
    "cp": "16",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-027": {
    "sourceSlug": "corps-watchman",
    "strength": "67",
    "magic": "116",
    "level": "10",
    "chainResistance": "30",
    "cp": "32",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-028": {
    "sourceSlug": "corps-pacifex",
    "strength": "55",
    "magic": "67",
    "level": "10",
    "chainResistance": "10",
    "cp": "32",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-029": {
    "sourceSlug": "corps-steward",
    "strength": "328",
    "magic": "213",
    "level": "9",
    "chainResistance": "70",
    "cp": "780",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (100%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-030": {
    "sourceSlug": "corps-gunner",
    "strength": "40",
    "magic": "64",
    "level": "10",
    "chainResistance": "20",
    "cp": "14",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-031": {
    "sourceSlug": "corps-marksman",
    "strength": "84",
    "magic": "58",
    "level": "9",
    "chainResistance": "30",
    "cp": "29",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-032": {
    "sourceSlug": "corps-tranquifex",
    "strength": "86",
    "magic": "86",
    "level": "9",
    "chainResistance": "0",
    "cp": "32",
    "commonDropRate": "10%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-033": {
    "sourceSlug": "corps-defender",
    "strength": "710",
    "magic": "710",
    "level": "8",
    "chainResistance": "70",
    "cp": "650",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (100%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-034": {
    "sourceSlug": "watchdrone",
    "strength": "29",
    "level": "18",
    "chainResistance": "90",
    "cp": "10",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-035": {
    "sourceSlug": "deckdrone",
    "strength": "35",
    "level": "10",
    "chainResistance": "90",
    "cp": "141",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Immune",
      "Water": "Normal",
      "Wind": "Halved",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Fog (70%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-036": {
    "sourceSlug": "myrmidon",
    "strength": "36",
    "level": "18",
    "chainResistance": "0",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-037": {
    "sourceSlug": "crusader",
    "strength": "70",
    "level": "11",
    "chainResistance": "0",
    "cp": "16",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-038": {
    "sourceSlug": "orion",
    "strength": "100",
    "level": "12",
    "chainResistance": "60",
    "cp": "77",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-039": {
    "sourceSlug": "viking",
    "strength": "117",
    "level": "5",
    "chainResistance": "83",
    "cp": "320",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Fog (30%)",
      "Curse (30%)",
      "Provoke (70%)"
    ]
  },
  "intel-040": {
    "sourceSlug": "uhlan",
    "strength": "120",
    "magic": "120",
    "level": "10",
    "chainResistance": "80",
    "cp": "20",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-041": {
    "sourceSlug": "bulwarker",
    "strength": "852",
    "magic": "852",
    "level": "5",
    "chainResistance": "90",
    "cp": "2,080",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Fog (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-042": {
    "sourceSlug": "ciconia-velocycle",
    "strength": "167",
    "level": "14",
    "chainResistance": "50",
    "cp": "24",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-043": {
    "sourceSlug": "falco-velocycle",
    "strength": "140",
    "level": "25",
    "chainResistance": "85",
    "cp": "90",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-044": {
    "sourceSlug": "milvus-velocycle",
    "strength": "116",
    "level": "6",
    "chainResistance": "50",
    "cp": "48",
    "commonDropRate": "25%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-045": {
    "sourceSlug": "aquila-velocycle",
    "strength": "1,032",
    "magic": "1,032",
    "level": "18",
    "chainResistance": "100",
    "cp": "2,400",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (100%)",
      "Imperil (100%)",
      "Poison (70%)",
      "Pain (10%)",
      "Fog (70%)",
      "Daze (10%)",
      "Provoke (100%)"
    ]
  },
  "intel-046": {
    "sourceSlug": "midlight-reaper",
    "strength": "200",
    "magic": "119",
    "level": "56",
    "chainResistance": "50",
    "cp": "1,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Immune",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Imperil (70%)",
      "Poison (1%)",
      "Daze (10%)",
      "Curse (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-047": {
    "sourceSlug": "megrim-thresher",
    "strength": "1,216",
    "magic": "1,216",
    "level": "10",
    "chainResistance": "80",
    "cp": "3,200",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (30%)",
      "Imperil (100%)",
      "Poison (70%)",
      "Daze (10%)",
      "Curse (30%)",
      "Provoke (70%)"
    ]
  },
  "intel-048": {
    "sourceSlug": "havoc-skytank",
    "strength": "218",
    "level": "56",
    "chainResistance": "95",
    "cp": "1,800",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (100%)"
    ]
  },
  "intel-049": {
    "sourceSlug": "starboard-hull",
    "strength": "218",
    "level": "51",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (100%)"
    ]
  },
  "intel-050": {
    "sourceSlug": "starboard-turret",
    "strength": "218",
    "level": "51",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (100%)"
    ]
  },
  "intel-051": {
    "sourceSlug": "portside-hull",
    "strength": "218",
    "level": "51",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (100%)"
    ]
  },
  "intel-052": {
    "sourceSlug": "portside-turret",
    "strength": "218",
    "level": "51",
    "chainResistance": "90",
    "note": "Destroy this turret to take 88,200 HP (20%) off Havoc Skytank.",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (100%)"
    ]
  },
  "intel-053": {
    "sourceSlug": "pantheron",
    "strength": "15",
    "level": "22",
    "chainResistance": "0",
    "cp": "3",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-054": {
    "sourceSlug": "thexteron",
    "strength": "74",
    "level": "10",
    "chainResistance": "70",
    "cp": "16",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-055": {
    "sourceSlug": "adamantheron",
    "strength": "418",
    "magic": "418",
    "level": "9",
    "chainResistance": "90",
    "cp": "780",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (100%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-056": {
    "sourceSlug": "zwerg-scandroid",
    "strength": "13",
    "magic": "31",
    "level": "12",
    "chainResistance": "0",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (100%)",
      "Imperil (100%)",
      "Poison (100%)",
      "Pain (100%)",
      "Fog (100%)",
      "Daze (100%)",
      "Curse (100%)",
      "Death (100%)",
      "Provoke (100%)"
    ]
  },
  "intel-057": {
    "sourceSlug": "zwerg-metrodroid",
    "strength": "145",
    "magic": "84",
    "level": "10",
    "chainResistance": "20",
    "cp": "128",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Immune",
      "Water": "Immune",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-058": {
    "sourceSlug": "vespid",
    "strength": "58",
    "magic": "125",
    "level": "13",
    "chainResistance": "25",
    "cp": "38",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-059": {
    "sourceSlug": "vespid-soldier",
    "strength": "42",
    "magic": "88",
    "level": "9",
    "chainResistance": "20",
    "cp": "116",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-060": {
    "sourceSlug": "frag-leech",
    "strength": "52",
    "level": "8",
    "chainResistance": "0",
    "cp": "26",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-061": {
    "sourceSlug": "lucidon",
    "strength": "133",
    "level": "23",
    "chainResistance": "90",
    "cp": "96",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (100%)"
    ]
  },
  "intel-062": {
    "sourceSlug": "thermadon",
    "strength": "176",
    "level": "11",
    "chainResistance": "80",
    "cp": "269",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (50%)",
      "Deshell (50%)",
      "Slow (70%)",
      "Imperil (50%)",
      "Poison (1%)",
      "Pain (50%)",
      "Fog (50%)",
      "Daze (50%)",
      "Curse (30%)",
      "Provoke (50%)"
    ]
  },
  "intel-063": {
    "sourceSlug": "flanitor",
    "strength": "100",
    "magic": "750",
    "level": "20",
    "chainResistance": "85",
    "cp": "64",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-064": {
    "sourceSlug": "flanborg",
    "strength": "147",
    "magic": "391",
    "level": "10",
    "chainResistance": "0",
    "cp": "102",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Immune",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (1%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-065": {
    "sourceSlug": "beta-behemoth",
    "strength": "95",
    "level": "20",
    "chainResistance": "70",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (40%)",
      "Deshell (40%)",
      "Slow (1%)",
      "Imperil (40%)",
      "Poison (40%)",
      "Fog (1%)",
      "Daze (40%)",
      "Provoke (40%)"
    ]
  },
  "intel-066": {
    "sourceSlug": "alpha-behemoth",
    "strength": "125",
    "level": "6",
    "chainResistance": "0",
    "cp": "36",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-067": {
    "sourceSlug": "lodestar-behemoth",
    "strength": "200",
    "magic": "100",
    "level": "18",
    "chainResistance": "40",
    "cp": "128",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-068": {
    "sourceSlug": "proto-behemoth",
    "strength": "710",
    "magic": "710",
    "level": "8",
    "chainResistance": "90",
    "cp": "3,250",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Imperil (10%)",
      "Poison (70%)",
      "Fog (10%)",
      "Daze (10%)",
      "Provoke (70%)"
    ]
  },
  "intel-069": {
    "sourceSlug": "manasvin-warmech/2",
    "strength": "15",
    "magic": "15",
    "level": "75",
    "chainResistance": "0",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (1%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (1%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-070": {
    "sourceSlug": "manasvin-warmech/3",
    "strength": "44",
    "level": "60",
    "chainResistance": "50",
    "cp": "64",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-071": {
    "sourceSlug": "anavatapta-warmech",
    "strength": "168",
    "magic": "168",
    "level": "54",
    "chainResistance": "20",
    "cp": "26,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-072": {
    "sourceSlug": "garuda-interceptor/2",
    "strength": "58",
    "level": "62",
    "chainResistance": "80",
    "cp": "240",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ],
    "note": "Round 2 profile under Barrier (Physical and Magic damage reduced to 10%, Chain Resistance 80, Stagger 200%; before Barrier is Chain Resistance 50, Stagger 300%)."
  },
  "intel-073": {
    "sourceSlug": "kalavinka-striker/2",
    "strength": "185",
    "level": "58",
    "chainResistance": "70",
    "cp": "1,280",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbs",
      "Water": "Normal",
      "Wind": "Halved",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (5%)",
      "Deshell (5%)",
      "Slow (70%)",
      "Imperil (5%)",
      "Poison (5%)",
      "Pain (5%)",
      "Fog (5%)",
      "Daze (5%)",
      "Curse (70%)",
      "Provoke (100%)"
    ],
    "note": "Second battle profile (awards Blessed Talisman; first battle awards Soulfont Talisman)."
  },
  "intel-074": {
    "sourceSlug": "aster-protoflorian",
    "strength": "253",
    "magic": "253",
    "level": "59",
    "chainResistance": "80",
    "cp": "1,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)"
    ]
  },
  "intel-075": {
    "sourceSlug": "vernal-harvester",
    "strength": "2,130",
    "magic": "2,506",
    "level": "5",
    "chainResistance": "80",
    "cp": "3,380",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Dispel"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (10%)",
      "Poison (30%)",
      "Pain (10%)",
      "Fog (30%)",
      "Daze (10%)",
      "Curse (30%)",
      "Provoke (70%)"
    ]
  },
  "intel-076": {
    "sourceSlug": "ushumgal-subjugator/1",
    "strength": "171",
    "level": "57",
    "chainResistance": "95",
    "cp": "960",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-077": {
    "sourceSlug": "ushumgal-subjugator/2",
    "strength": "171",
    "level": "55",
    "chainResistance": "70",
    "cp": "960",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ],
    "note": "No ordinary drop rolls; defeating this encounter awards Shield Talisman and 8× Abominable Wing."
  },
  "intel-078": {
    "sourceSlug": "tiamat-eliminator",
    "strength": "700",
    "level": "52",
    "chainResistance": "75",
    "cp": "48,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (70%)"
    ],
    "note": "Airborne phase shown (status-immune). Grounded phase has Chain Resistance 80 and 30% susceptibility to Deprotect, Deshell, Slow, Poison, Imperil, and Daze."
  },
  "intel-079": {
    "sourceSlug": "the-proudclad/1",
    "strength": "420",
    "level": "54",
    "chainResistance": "90",
    "cp": "10,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (70%)"
    ]
  },
  "intel-080": {
    "sourceSlug": "the-proudclad/2",
    "strength": "477",
    "level": "51",
    "chainResistance": "70",
    "cp": "100,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel"
    ],
    "statusVulnerable": [
      "Provoke (70%)"
    ]
  },
  "intel-081": {
    "sourceSlug": "silver-lobo",
    "strength": "89",
    "magic": "35",
    "level": "11",
    "chainResistance": "80",
    "cp": "48",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-082": {
    "sourceSlug": "gorgonopsid",
    "strength": "225",
    "magic": "93",
    "level": "5",
    "chainResistance": "10",
    "cp": "440",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-083": {
    "sourceSlug": "uridimmu",
    "strength": "275",
    "magic": "114",
    "level": "9",
    "chainResistance": "50",
    "cp": "1,225",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Immune",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Resistant",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (80%)"
    ]
  },
  "intel-084": {
    "sourceSlug": "amam",
    "strength": "764",
    "magic": "1,680",
    "level": "12",
    "chainResistance": "80",
    "cp": "6,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Absorbed",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (70%)",
      "Imperil (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (10%)",
      "Provoke (100%)"
    ]
  },
  "intel-085": {
    "sourceSlug": "managarmr",
    "strength": "421",
    "magic": "522",
    "level": "8",
    "chainResistance": "70",
    "cp": "1,900",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deshell",
      "Pain"
    ],
    "statusVulnerable": [
      "Deprotect (50%)",
      "Slow (70%)",
      "Imperil (50%)",
      "Poison (50%)",
      "Fog (10%)",
      "Daze (50%)",
      "Curse (50%)",
      "Death (50%)",
      "Provoke (30%)"
    ]
  },
  "intel-086": {
    "sourceSlug": "ugallu",
    "strength": "395",
    "magic": "718",
    "level": "3",
    "chainResistance": "60",
    "cp": "1,330",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Immune",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (50%)"
    ]
  },
  "intel-087": {
    "sourceSlug": "megistotherian",
    "strength": "904",
    "magic": "550",
    "level": "7",
    "chainResistance": "10",
    "cp": "2,600",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Immune",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Resistant",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Deshell",
      "Slow",
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Imperil (30%)",
      "Pain (30%)",
      "Fog (30%)",
      "Daze (30%)",
      "Curse (30%)",
      "Provoke (100%)"
    ]
  },
  "intel-088": {
    "sourceSlug": "bloodfang-bass",
    "strength": "18",
    "level": "10",
    "chainResistance": "0",
    "cp": "3",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (100%)",
      "Imperil (100%)",
      "Poison (100%)",
      "Pain (100%)",
      "Fog (100%)",
      "Daze (100%)",
      "Curse (100%)",
      "Death (100%)",
      "Provoke (100%)"
    ]
  },
  "intel-089": {
    "sourceSlug": "breshan-bass",
    "strength": "100",
    "level": "12",
    "chainResistance": "50",
    "cp": "8",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-090": {
    "sourceSlug": "hedge-frog",
    "strength": "56",
    "magic": "55",
    "level": "13",
    "chainResistance": "10",
    "cp": "8",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Immune",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-091": {
    "sourceSlug": "mud-frog",
    "strength": "121",
    "magic": "126",
    "level": "8",
    "chainResistance": "40",
    "cp": "48",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Immune",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-092": {
    "sourceSlug": "ceratosaur",
    "strength": "598",
    "magic": "152",
    "level": "4",
    "chainResistance": "10",
    "cp": "630",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (100%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (10%)"
    ]
  },
  "intel-093": {
    "sourceSlug": "ceratoraptor",
    "strength": "402",
    "magic": "344",
    "level": "18",
    "chainResistance": "10",
    "cp": "1,400",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (100%)",
      "Curse (70%)",
      "Provoke (10%)"
    ]
  },
  "intel-094": {
    "sourceSlug": "gremlin",
    "strength": "48",
    "magic": "86",
    "level": "14",
    "chainResistance": "90",
    "cp": "16",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-095": {
    "sourceSlug": "garchimacera",
    "strength": "71",
    "magic": "132",
    "level": "12",
    "chainResistance": "45",
    "cp": "46",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-096": {
    "sourceSlug": "imp",
    "strength": "129",
    "magic": "184",
    "level": "5",
    "chainResistance": "20",
    "cp": "128",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (30%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-097": {
    "sourceSlug": "ahriman",
    "strength": "215",
    "magic": "258",
    "level": "9",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (10%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ],
    "note": "Summon-only enemy — cannot drop its Datalog-listed Torn Leather or Smooth Hide."
  },
  "intel-098": {
    "sourceSlug": "leyak",
    "strength": "108",
    "magic": "154",
    "level": "1",
    "chainResistance": "10",
    "cp": "440",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Weakness",
      "Wind": "Absorbed",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (50%)",
      "Slow (50%)",
      "Imperil (50%)",
      "Poison (50%)",
      "Pain (100%)",
      "Fog (50%)",
      "Daze (50%)",
      "Curse (50%)",
      "Provoke (100%)"
    ]
  },
  "intel-099": {
    "sourceSlug": "rangda",
    "strength": "116",
    "magic": "191",
    "level": "1",
    "chainResistance": "30",
    "cp": "740",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Weakness",
      "Wind": "Absorbed",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Pain (100%)",
      "Fog (30%)",
      "Daze (30%)",
      "Curse (30%)",
      "Provoke (100%)"
    ]
  },
  "intel-100": {
    "sourceSlug": "adroa",
    "strength": "116",
    "magic": "127",
    "level": "7",
    "chainResistance": "75",
    "cp": "700",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Water": "Resistant",
      "Wind": "Absorbed",
      "Earth": "Resistant",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Pain (100%)",
      "Fog (30%)",
      "Daze (30%)",
      "Curse (30%)",
      "Provoke (100%)"
    ]
  },
  "intel-101": {
    "sourceSlug": "verdelet",
    "strength": "152",
    "magic": "208",
    "level": "9",
    "chainResistance": "99",
    "cp": "1,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Immune",
      "Lightning": "Immune",
      "Water": "Immune",
      "Wind": "Absorbed",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (10%)",
      "Slow (30%)",
      "Imperil (10%)",
      "Poison (10%)",
      "Pain (100%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (10%)",
      "Provoke (100%)"
    ]
  },
  "intel-102": {
    "sourceSlug": "incubus",
    "strength": "46",
    "level": "17",
    "chainResistance": "80",
    "cp": "16",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Daze (70%)",
      "Curse (10%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-103": {
    "sourceSlug": "succubus",
    "strength": "96",
    "magic": "120",
    "level": "16",
    "chainResistance": "80",
    "cp": "15",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-104": {
    "sourceSlug": "skatane",
    "strength": "198",
    "magic": "198",
    "level": "14",
    "chainResistance": "80",
    "cp": "218",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-105": {
    "sourceSlug": "stikini",
    "strength": "198",
    "magic": "198",
    "level": "12",
    "chainResistance": "50",
    "cp": "192",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-106": {
    "sourceSlug": "yaksha",
    "strength": "615",
    "magic": "44",
    "level": "8",
    "chainResistance": "60",
    "cp": "1,700",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deshell",
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Slow (100%)",
      "Imperil (50%)",
      "Curse (100%)",
      "Death (50%)",
      "Provoke (30%)"
    ]
  },
  "intel-107": {
    "sourceSlug": "yakshini",
    "strength": "402",
    "magic": "348",
    "level": "10",
    "chainResistance": "80",
    "cp": "1,750",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Weakness",
      "Wind": "Halved",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deshell",
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Slow (100%)",
      "Imperil (50%)",
      "Curse (100%)",
      "Death (50%)",
      "Provoke (30%)"
    ]
  },
  "intel-108": {
    "sourceSlug": "rakshasa",
    "strength": "162",
    "magic": "231",
    "level": "8",
    "chainResistance": "90",
    "cp": "1,470",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Halved",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (70%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Daze (30%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-109": {
    "sourceSlug": "barbed-specter",
    "strength": "61",
    "level": "9",
    "chainResistance": "50",
    "cp": "38",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-110": {
    "sourceSlug": "triffid",
    "strength": "203",
    "magic": "100",
    "level": "6",
    "chainResistance": "75",
    "cp": "540",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Weakness",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-111": {
    "sourceSlug": "mushussu",
    "strength": "475",
    "magic": "163",
    "level": "10",
    "chainResistance": "20",
    "cp": "2,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Absorbed",
      "Lightning": "Absorbed",
      "Water": "Absorbed",
      "Wind": "Resistant",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deshell",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Slow (50%)",
      "Imperil (50%)",
      "Death (50%)",
      "Provoke (30%)"
    ]
  },
  "intel-112": {
    "sourceSlug": "scalebeast",
    "strength": "200",
    "magic": "245",
    "level": "11",
    "chainResistance": "95",
    "cp": "160",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Immune",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Immune",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (1%)",
      "Deshell (1%)",
      "Slow (1%)",
      "Imperil (1%)",
      "Poison (1%)",
      "Pain (1%)",
      "Fog (1%)",
      "Daze (1%)",
      "Curse (1%)",
      "Provoke (1%)"
    ]
  },
  "intel-113": {
    "sourceSlug": "gurangatch",
    "strength": "872",
    "magic": "1,491",
    "level": "7",
    "chainResistance": "85",
    "cp": "1,900",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Halved",
      "Lightning": "Immune",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Immune",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Imperil (10%)",
      "Death (10%)",
      "Provoke (30%)"
    ]
  },
  "intel-114": {
    "sourceSlug": "navidon",
    "strength": "872",
    "magic": "1,491",
    "level": "7",
    "chainResistance": "85",
    "cp": "1,900",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Halved",
      "Lightning": "Immune",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Immune",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Imperil (10%)",
      "Death (10%)",
      "Provoke (30%)"
    ]
  },
  "intel-115": {
    "sourceSlug": "crawler",
    "strength": "65",
    "level": "4",
    "chainResistance": "50",
    "cp": "26",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-116": {
    "sourceSlug": "noctilucale",
    "strength": "155",
    "magic": "155",
    "level": "8",
    "chainResistance": "50",
    "cp": "64",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (100%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-117": {
    "sourceSlug": "alraune",
    "strength": "540",
    "magic": "540",
    "level": "6",
    "chainResistance": "80",
    "cp": "240",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Immune",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-118": {
    "sourceSlug": "rafflesia",
    "magic": "1,077",
    "level": "4",
    "chainResistance": "75",
    "cp": "1,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Absorbed",
      "Water": "Absorbed",
      "Wind": "Absorbed",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Immune"
    },
    "statusImmune": [
      "Deshell",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Slow (100%)",
      "Imperil (100%)",
      "Poison (100%)",
      "Pain (100%)",
      "Fog (70%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-119": {
    "sourceSlug": "wyvern",
    "strength": "171",
    "magic": "88",
    "level": "9",
    "chainResistance": "30",
    "cp": "128",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-120": {
    "sourceSlug": "svarog",
    "strength": "376",
    "magic": "245",
    "level": "5",
    "chainResistance": "75",
    "cp": "920",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Immune",
      "Physical": "Resistant",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Slow (10%)",
      "Imperil (10%)",
      "Poison (10%)",
      "Pain (10%)",
      "Fog (10%)",
      "Provoke (70%)"
    ]
  },
  "intel-121": {
    "sourceSlug": "amphisbaena",
    "strength": "569",
    "magic": "366",
    "level": "6",
    "chainResistance": "20",
    "cp": "3,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Pain",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Imperil (30%)",
      "Poison (10%)",
      "Fog (10%)",
      "Provoke (100%)"
    ]
  },
  "intel-122": {
    "sourceSlug": "zirnitra",
    "strength": "3,600",
    "magic": "3,600",
    "level": "5",
    "chainResistance": "97",
    "cp": "20,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Absorbed",
      "Water": "Absorbed",
      "Wind": "Weakness",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (30%)",
      "Daze (1%)",
      "Curse (10%)",
      "Provoke (70%)"
    ]
  },
  "intel-123": {
    "sourceSlug": "enki",
    "strength": "133",
    "magic": "171",
    "level": "56",
    "chainResistance": "65",
    "cp": "500",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Immune",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (100%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-124": {
    "sourceSlug": "enlil",
    "strength": "120",
    "magic": "185",
    "level": "56",
    "chainResistance": "65",
    "cp": "500",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Immune",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (100%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-125": {
    "sourceSlug": "bandersnatch",
    "strength": "781",
    "magic": "781",
    "level": "9",
    "chainResistance": "50",
    "cp": "16,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Immune",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Pain",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deshell (70%)",
      "Slow (50%)",
      "Imperil (50%)",
      "Poison (50%)",
      "Fog (10%)",
      "Curse (50%)",
      "Provoke (70%)"
    ]
  },
  "intel-126": {
    "sourceSlug": "jabberwocky",
    "strength": "1,765",
    "magic": "1,765",
    "level": "14",
    "chainResistance": "70",
    "cp": "16,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Immune"
    },
    "statusImmune": [
      "Deshell",
      "Pain",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Slow (50%)",
      "Imperil (50%)",
      "Poison (50%)",
      "Fog (10%)",
      "Curse (50%)",
      "Provoke (70%)"
    ]
  },
  "intel-127": {
    "sourceSlug": "adamantoise",
    "strength": "11,537",
    "magic": "5,916",
    "level": "13",
    "chainResistance": "100",
    "cp": "40,000",
    "commonDropRate": "25%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Water": "Resistant",
      "Wind": "Resistant",
      "Earth": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-128": {
    "sourceSlug": "left-foreleg/1",
    "strength": "11,537",
    "magic": "5,916",
    "level": "6",
    "chainResistance": "20",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (30%)",
      "Curse (30%)"
    ]
  },
  "intel-129": {
    "sourceSlug": "right-foreleg/1",
    "strength": "11,537",
    "magic": "5,916",
    "level": "6",
    "chainResistance": "20",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (30%)",
      "Curse (30%)"
    ]
  },
  "intel-130": {
    "sourceSlug": "adamantortoise",
    "strength": "9,964",
    "magic": "8,303",
    "level": "10",
    "chainResistance": "100",
    "cp": "40,000",
    "commonDropRate": "25%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Water": "Resistant",
      "Wind": "Resistant",
      "Earth": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-131": {
    "sourceSlug": "left-foreleg/2",
    "strength": "9,964",
    "magic": "8,303",
    "level": "6",
    "chainResistance": "60",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Imperil (10%)",
      "Curse (30%)"
    ]
  },
  "intel-132": {
    "sourceSlug": "right-foreleg/2",
    "strength": "9,964",
    "magic": "8,303",
    "level": "6",
    "chainResistance": "60",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Imperil (10%)",
      "Curse (30%)"
    ]
  },
  "intel-133": {
    "sourceSlug": "adamanchelid",
    "strength": "1,292",
    "magic": "861",
    "level": "5",
    "chainResistance": "25",
    "cp": "4,550",
    "commonDropRate": "25%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Daze (50%)",
      "Curse (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-134": {
    "sourceSlug": "long-gui",
    "strength": "13,043",
    "magic": "12,724",
    "level": "7",
    "chainResistance": "100",
    "cp": "100,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Slow (30%)",
      "Provoke (10%)"
    ]
  },
  "intel-135": {
    "sourceSlug": "left-foreleg/3",
    "strength": "13,043",
    "magic": "12,724",
    "level": "6",
    "chainResistance": "20",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Slow",
      "Pain",
      "Fog",
      "Daze",
      "Death",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Poison (10%)",
      "Curse (70%)"
    ]
  },
  "intel-136": {
    "sourceSlug": "right-foreleg/3",
    "strength": "13,043",
    "magic": "12,724",
    "level": "6",
    "chainResistance": "20",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Slow",
      "Pain",
      "Fog",
      "Daze",
      "Death",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Poison (10%)",
      "Curse (70%)"
    ]
  },
  "intel-137": {
    "sourceSlug": "shaolong-gui",
    "strength": "11,628",
    "magic": "7,273",
    "level": "5",
    "chainResistance": "40",
    "cp": "60,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Imperil (50%)",
      "Daze (10%)",
      "Curse (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-138": {
    "sourceSlug": "flan",
    "strength": "166",
    "magic": "105",
    "level": "7",
    "chainResistance": "40",
    "cp": "440",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Water": "Immune",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (10%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-139": {
    "sourceSlug": "dire-flan",
    "strength": "463",
    "magic": "171",
    "level": "4",
    "chainResistance": "60",
    "cp": "960",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Water": "Immune",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (10%)",
      "Slow (100%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Pain (30%)",
      "Fog (30%)",
      "Daze (30%)",
      "Curse (100%)",
      "Provoke (30%)"
    ]
  },
  "intel-140": {
    "sourceSlug": "monstrous-flan",
    "strength": "762",
    "magic": "295",
    "level": "6",
    "chainResistance": "90",
    "cp": "2,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Water": "Immune",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (100%)",
      "Imperil (10%)",
      "Poison (10%)",
      "Pain (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (100%)",
      "Provoke (10%)"
    ]
  },
  "intel-141": {
    "sourceSlug": "rust-pudding",
    "strength": "820",
    "level": "9",
    "chainResistance": "85",
    "cp": "1,470",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect"
    ],
    "statusVulnerable": [
      "Deshell (100%)",
      "Slow (100%)",
      "Imperil (100%)",
      "Poison (10%)",
      "Pain (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (70%)",
      "Provoke (10%)"
    ]
  },
  "intel-142": {
    "sourceSlug": "ferruginous-pudding",
    "strength": "1,262",
    "level": "15",
    "chainResistance": "95",
    "cp": "3,900",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect"
    ],
    "statusVulnerable": [
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (10%)",
      "Pain (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (30%)",
      "Provoke (10%)"
    ]
  },
  "intel-143": {
    "sourceSlug": "corrosive-custard",
    "strength": "2,050",
    "magic": "2,278",
    "level": "20",
    "chainResistance": "99",
    "cp": "7,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Poison"
    ],
    "statusVulnerable": [
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Pain (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-144": {
    "sourceSlug": "flandragora",
    "strength": "107",
    "magic": "53",
    "level": "8",
    "chainResistance": "0",
    "cp": "32",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Immune",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Immune",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect"
    ],
    "statusVulnerable": [
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-145": {
    "sourceSlug": "hybrid-flora",
    "strength": "454",
    "magic": "304",
    "level": "7",
    "chainResistance": "80",
    "cp": "1,080",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Immune",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Immune",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deshell (70%)",
      "Slow (10%)",
      "Imperil (70%)",
      "Curse (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-146": {
    "sourceSlug": "phosphoric-ooze",
    "strength": "72",
    "magic": "108",
    "level": "15",
    "chainResistance": "20",
    "cp": "102",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-147": {
    "sourceSlug": "alchemic-ooze",
    "strength": "258",
    "magic": "258",
    "level": "15",
    "chainResistance": "70",
    "cp": "102",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (70%)",
      "Poison (30%)",
      "Pain (30%)",
      "Fog (30%)",
      "Daze (10%)",
      "Curse (30%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-148": {
    "sourceSlug": "gelatitan",
    "strength": "634",
    "magic": "597",
    "level": "4",
    "chainResistance": "80",
    "cp": "2,900",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deshell",
      "Slow",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Imperil (70%)",
      "Poison (50%)",
      "Pain (10%)",
      "Fog (10%)",
      "Death (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-149": {
    "sourceSlug": "ectopudding",
    "strength": "518",
    "magic": "259",
    "level": "4",
    "chainResistance": "10",
    "cp": "980",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Immune",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Daze"
    ],
    "statusVulnerable": [
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Pain (30%)",
      "Fog (30%)",
      "Curse (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-150": {
    "sourceSlug": "feral-behemoth",
    "strength": "158",
    "level": "10",
    "chainResistance": "90",
    "cp": "64",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-151": {
    "sourceSlug": "greater-behemoth",
    "strength": "323",
    "magic": "248",
    "level": "10",
    "chainResistance": "70",
    "cp": "384",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (10%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Daze (10%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-152": {
    "sourceSlug": "kaiser-behemoth",
    "strength": "527",
    "magic": "790",
    "level": "16",
    "chainResistance": "80",
    "cp": "3,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Slow (70%)",
      "Imperil (10%)",
      "Daze (30%)",
      "Curse (30%)",
      "Provoke (100%)"
    ]
  },
  "intel-153": {
    "sourceSlug": "behemoth-king",
    "strength": "943",
    "magic": "825",
    "level": "12",
    "chainResistance": "60",
    "cp": "4,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Water": "Normal",
      "Wind": "Immune",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Imperil (10%)",
      "Daze (10%)",
      "Curse (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-154": {
    "sourceSlug": "humbaba",
    "strength": "1,217",
    "magic": "1,217",
    "level": "3",
    "chainResistance": "50",
    "cp": "3,250",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Water": "Immune",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (30%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Daze (10%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-155": {
    "sourceSlug": "goblin",
    "strength": "650",
    "magic": "49",
    "level": "7",
    "chainResistance": "30",
    "cp": "910",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Water": "Normal",
      "Wind": "Halved",
      "Earth": "Immune",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (70%)",
      "Pain (30%)",
      "Fog (30%)",
      "Daze (30%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-156": {
    "sourceSlug": "goblin-chieftan",
    "strength": "1,230",
    "magic": "98",
    "level": "7",
    "chainResistance": "60",
    "cp": "1,400",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Resistant",
      "Water": "Normal",
      "Wind": "Resistant",
      "Earth": "Immune",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (10%)",
      "Imperil (10%)",
      "Poison (70%)",
      "Pain (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-157": {
    "sourceSlug": "munchkin",
    "strength": "183",
    "level": "6",
    "chainResistance": "40",
    "cp": "400",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Immune",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (10%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-158": {
    "sourceSlug": "munchkin-maestro",
    "strength": "429",
    "magic": "286",
    "level": "6",
    "chainResistance": "50",
    "cp": "920",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Immune",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (10%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-159": {
    "sourceSlug": "borgbear",
    "strength": "1,836",
    "level": "4",
    "chainResistance": "20",
    "cp": "3,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Immune",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (30%)",
      "Pain (70%)",
      "Fog (100%)",
      "Daze (30%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-160": {
    "sourceSlug": "borgbear-hero",
    "strength": "4,050",
    "magic": "4,253",
    "level": "7",
    "chainResistance": "20",
    "cp": "5,600",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Immune",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (1%)",
      "Pain (70%)",
      "Fog (100%)",
      "Daze (1%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-161": {
    "sourceSlug": "sahagin",
    "strength": "510",
    "magic": "95",
    "level": "7",
    "chainResistance": "25",
    "cp": "910",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Water": "Immune",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (30%)",
      "Daze (70%)",
      "Curse (100%)",
      "Provoke (100%)"
    ]
  },
  "intel-162": {
    "sourceSlug": "dagonite",
    "strength": "684",
    "magic": "684",
    "level": "14",
    "chainResistance": "70",
    "cp": "1,600",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (30%)",
      "Fog (100%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-163": {
    "sourceSlug": "orobon",
    "strength": "382",
    "magic": "127",
    "level": "4",
    "chainResistance": "90",
    "cp": "1,855",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Weakness",
      "Water": "Immune",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (30%)",
      "Poison (100%)",
      "Pain (30%)",
      "Fog (30%)",
      "Daze (70%)",
      "Curse (100%)",
      "Provoke (100%)"
    ]
  },
  "intel-164": {
    "sourceSlug": "ochu",
    "strength": "2,585",
    "magic": "100",
    "level": "8",
    "chainResistance": "95",
    "cp": "6,800",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Imperil (10%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (10%)"
    ]
  },
  "intel-165": {
    "sourceSlug": "microchu",
    "strength": "300",
    "level": "6",
    "chainResistance": "4",
    "cp": "1,300",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-166": {
    "sourceSlug": "neochu",
    "strength": "7,000",
    "magic": "1,000",
    "level": "16",
    "chainResistance": "95",
    "cp": "50,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Absorbed",
      "Wind": "Halved",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Imperil (70%)",
      "Provoke (50%)"
    ]
  },
  "intel-167": {
    "sourceSlug": "picochu",
    "strength": "1,250",
    "level": "10",
    "chainResistance": "4",
    "cp": "2,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Slow (70%)",
      "Imperil (70%)",
      "Curse (70%)",
      "Provoke (50%)"
    ]
  },
  "intel-168": {
    "sourceSlug": "cactuar",
    "strength": "777",
    "level": "7",
    "chainResistance": "77",
    "cp": "5,000",
    "commonDropRate": "5%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Daze (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-169": {
    "sourceSlug": "giant-cactuar",
    "strength": "777",
    "level": "7",
    "chainResistance": "87",
    "cp": "10,000",
    "commonDropRate": "10%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Daze (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-170": {
    "sourceSlug": "cactuar-prime",
    "strength": "777",
    "level": "7",
    "chainResistance": "100",
    "cp": "15,000",
    "commonDropRate": "25%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Daze (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-171": {
    "sourceSlug": "flowering-cactuar",
    "magic": "1,800",
    "level": "2",
    "chainResistance": "11",
    "cp": "7,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Provoke (10%)"
    ]
  },
  "intel-172": {
    "sourceSlug": "gigantuar",
    "strength": "10,000",
    "level": "6",
    "chainResistance": "100",
    "cp": "20,000",
    "commonDropRate": "25%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Absorbed",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Daze (10%)",
      "Provoke (1%)"
    ]
  },
  "intel-173": {
    "sourceSlug": "tonberry",
    "strength": "1,543",
    "magic": "2,700",
    "level": "49",
    "chainResistance": "66",
    "cp": "7,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Daze (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-174": {
    "sourceSlug": "pulsework-soldier",
    "strength": "77",
    "level": "13",
    "chainResistance": "70",
    "cp": "29",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-175": {
    "sourceSlug": "pulsework-knight",
    "strength": "287",
    "magic": "148",
    "level": "16",
    "chainResistance": "90",
    "cp": "256",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-176": {
    "sourceSlug": "pulsework-gladiator",
    "strength": "482",
    "magic": "261",
    "level": "12",
    "chainResistance": "40",
    "cp": "1,600",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Water": "Normal",
      "Wind": "Resistant",
      "Earth": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Death (50%)",
      "Provoke (30%)"
    ]
  },
  "intel-177": {
    "sourceSlug": "pulsework-centurion",
    "strength": "651",
    "magic": "651",
    "level": "16",
    "chainResistance": "30",
    "cp": "1,750",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Absorbed",
      "Lightning": "Normal",
      "Water": "Resistant",
      "Wind": "Resistant",
      "Earth": "Weakness",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Slow (30%)",
      "Provoke (70%)"
    ]
  },
  "intel-178": {
    "sourceSlug": "pulsework-champion",
    "strength": "1,652",
    "magic": "1,707",
    "level": "10",
    "chainResistance": "95",
    "cp": "2,860",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Immune",
      "Lightning": "Immune",
      "Water": "Immune",
      "Wind": "Immune",
      "Earth": "Immune",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Imperil",
      "Poison",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Pain (10%)",
      "Provoke (100%)"
    ]
  },
  "intel-179": {
    "sourceSlug": "boxed-phalanx",
    "strength": "586",
    "magic": "482",
    "level": "15",
    "chainResistance": "60",
    "cp": "2,450",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Daze (100%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-180": {
    "sourceSlug": "hoplite",
    "strength": "494",
    "magic": "315",
    "level": "5",
    "chainResistance": "80",
    "cp": "770",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (50%)",
      "Deshell (50%)",
      "Slow (100%)",
      "Imperil (10%)",
      "Pain (10%)",
      "Fog (10%)",
      "Daze (100%)",
      "Curse (10%)",
      "Provoke (10%)"
    ]
  },
  "intel-181": {
    "sourceSlug": "ambling-bellows",
    "strength": "898",
    "magic": "465",
    "level": "7",
    "chainResistance": "60",
    "cp": "1,850",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (100%)",
      "Slow (10%)",
      "Imperil (10%)",
      "Pain (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (70%)",
      "Provoke (10%)"
    ]
  },
  "intel-182": {
    "sourceSlug": "cryptos",
    "strength": "731",
    "magic": "731",
    "level": "12",
    "chainResistance": "50",
    "cp": "1,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (100%)",
      "Curse (70%)",
      "Provoke (10%)"
    ]
  },
  "intel-183": {
    "sourceSlug": "berserker",
    "strength": "287",
    "magic": "235",
    "level": "6",
    "chainResistance": "80",
    "cp": "512",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (10%)",
      "Fog (30%)",
      "Daze (10%)",
      "Curse (30%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-184": {
    "sourceSlug": "centaurion-blade/1",
    "strength": "235",
    "magic": "235",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Immune",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Curse (70%)",
      "Death (70%)"
    ]
  },
  "intel-185": {
    "sourceSlug": "tyrant",
    "strength": "1,065",
    "magic": "1,065",
    "level": "5",
    "chainResistance": "95",
    "cp": "3,510",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Immune",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (70%)",
      "Poison (60%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-186": {
    "sourceSlug": "centaurion-blade/2",
    "strength": "852",
    "magic": "852",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Curse (70%)"
    ]
  },
  "intel-187": {
    "sourceSlug": "immortal",
    "strength": "1,094",
    "magic": "1,094",
    "level": "4",
    "chainResistance": "90",
    "cp": "5,600",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (70%)",
      "Poison (10%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-188": {
    "sourceSlug": "centaurion-blade/3",
    "strength": "1,563",
    "magic": "10,940",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Poison (10%)",
      "Curse (70%)"
    ]
  },
  "intel-189": {
    "sourceSlug": "bomb",
    "strength": "69",
    "magic": "80",
    "level": "18",
    "chainResistance": "90",
    "cp": "12",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-190": {
    "sourceSlug": "circuitron",
    "strength": "198",
    "magic": "198",
    "level": "20",
    "chainResistance": "30",
    "cp": "128",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Absorbed",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Poison (10%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-191": {
    "sourceSlug": "cryohedron",
    "strength": "136",
    "magic": "200",
    "level": "14",
    "chainResistance": "10",
    "cp": "1,190",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Normal",
      "Water": "Halved",
      "Wind": "Normal",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Poison (10%)",
      "Fog (100%)",
      "Curse (10%)",
      "Provoke (100%)"
    ]
  },
  "intel-192": {
    "sourceSlug": "dreadnought/2",
    "strength": "120",
    "magic": "73 (reported; some guides list 74)",
    "level": "62",
    "chainResistance": "80",
    "cp": "360",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ],
    "note": "Round 2 profile (Physical and Magic damage halved in both rounds; drops Omni-kit and unlocks Lenora’s Garage)."
  },
  "intel-193": {
    "sourceSlug": "juggernaut",
    "strength": "1,151",
    "magic": "2,130",
    "level": "3",
    "chainResistance": "95",
    "cp": "3,900",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (100%)",
      "Imperil (100%)",
      "Poison (100%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-194": {
    "sourceSlug": "ghoul",
    "strength": "65",
    "magic": "38",
    "level": "26",
    "chainResistance": "0",
    "cp": "3",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-195": {
    "sourceSlug": "ghast",
    "strength": "48",
    "magic": "80",
    "level": "19",
    "chainResistance": "0",
    "cp": "2",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-196": {
    "sourceSlug": "strigoi",
    "strength": "795",
    "magic": "550",
    "level": "5",
    "chainResistance": "25",
    "cp": "1,300",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Pain (30%)",
      "Fog (30%)",
      "Curse (70%)",
      "Provoke (30%)"
    ]
  },
  "intel-197": {
    "sourceSlug": "taxim",
    "strength": "439",
    "magic": "284",
    "level": "3",
    "chainResistance": "75",
    "cp": "960",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Slow (100%)",
      "Imperil (10%)",
      "Poison (40%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (10%)",
      "Provoke (70%)"
    ]
  },
  "intel-198": {
    "sourceSlug": "vampire",
    "strength": "1,021",
    "magic": "470",
    "level": "9",
    "chainResistance": "90",
    "cp": "2,350",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Curse (70%)",
      "Provoke (10%)"
    ]
  },
  "intel-199": {
    "sourceSlug": "sacrifice",
    "strength": "1,368",
    "magic": "456",
    "level": "7",
    "chainResistance": "50",
    "cp": "1,440",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-200": {
    "sourceSlug": "wight",
    "strength": "41",
    "magic": "75",
    "level": "24",
    "chainResistance": "0",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-201": {
    "sourceSlug": "pijavica",
    "strength": "550",
    "magic": "220",
    "level": "5",
    "chainResistance": "25",
    "cp": "1,150",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Immune",
      "Physical": "Halved",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Pain (30%)",
      "Fog (30%)",
      "Curse (70%)",
      "Provoke (30%)"
    ]
  },
  "intel-202": {
    "sourceSlug": "nelapsi",
    "strength": "293",
    "magic": "263",
    "level": "4",
    "chainResistance": "25",
    "cp": "940",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Deprotect",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (40%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (10%)",
      "Provoke (70%)"
    ]
  },
  "intel-203": {
    "sourceSlug": "varcolaci",
    "strength": "418",
    "magic": "602",
    "level": "6",
    "chainResistance": "60",
    "cp": "1,500",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Deprotect",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deshell (70%)",
      "Slow (70%)",
      "Curse (50%)",
      "Provoke (30%)"
    ]
  },
  "intel-204": {
    "sourceSlug": "edimmu",
    "strength": "304",
    "magic": "127",
    "level": "15",
    "chainResistance": "70",
    "cp": "1,050",
    "commonDropRate": "5%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Immune",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Imperil (70%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (10%)",
      "Provoke (100%)"
    ]
  },
  "intel-205": {
    "sourceSlug": "chonchon",
    "strength": "131",
    "magic": "261",
    "level": "7",
    "chainResistance": "80",
    "cp": "750",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Deprotect",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deshell (70%)",
      "Death (70%)"
    ]
  },
  "intel-206": {
    "sourceSlug": "penanggalan",
    "strength": "339",
    "magic": "385",
    "level": "8",
    "chainResistance": "90",
    "cp": "3,100",
    "commonDropRate": "5%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Provoke (30%)"
    ]
  },
  "intel-207": {
    "sourceSlug": "vetala",
    "strength": "313",
    "magic": "365",
    "level": "9",
    "chainResistance": "50",
    "cp": "3,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deshell",
      "Slow",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Imperil (50%)",
      "Poison (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-208": {
    "sourceSlug": "raktavija",
    "strength": "54",
    "magic": "1,800",
    "level": "12",
    "chainResistance": "100",
    "cp": "25,000",
    "commonDropRate": "5%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Deshell",
      "Poison",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Pain (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-209": {
    "sourceSlug": "seeker",
    "strength": "100",
    "magic": "1,367",
    "level": "2",
    "chainResistance": "10",
    "cp": "630",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Pain (30%)",
      "Fog (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-210": {
    "sourceSlug": "mithridates",
    "strength": "1,049",
    "magic": "1,420",
    "level": "6",
    "chainResistance": "55",
    "cp": "7,500",
    "commonDropRate": "5%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Immune",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Immune",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Provoke (70%)"
    ]
  },
  "intel-211": {
    "sourceSlug": "bituitus",
    "strength": "329",
    "magic": "263",
    "level": "9",
    "chainResistance": "80",
    "cp": "2,250",
    "commonDropRate": "5%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Immune",
      "Physical": "Halved",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-212": {
    "sourceSlug": "geiseric",
    "strength": "1,025",
    "level": "58",
    "chainResistance": "50",
    "cp": "10,000",
    "commonDropRate": "5%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Weakness",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (70%)",
      "Slow (30%)",
      "Curse (30%)",
      "Provoke (70%)"
    ]
  },
  "intel-213": {
    "sourceSlug": "syphax",
    "strength": "328",
    "magic": "1,065",
    "level": "60",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (10%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-214": {
    "sourceSlug": "numidia",
    "strength": "328",
    "magic": "200",
    "level": "51",
    "chainResistance": "50",
    "cp": "6,000",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (30%)",
      "Fog (30%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-215": {
    "sourceSlug": "attacus",
    "strength": "3,125",
    "magic": "3,125",
    "level": "57",
    "chainResistance": "100",
    "cp": "75,000",
    "commonDropRate": "25%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Curse (10%)",
      "Provoke (30%)"
    ]
  },
  "intel-216": {
    "sourceSlug": "wladislaus",
    "strength": "2,735",
    "magic": "2,735",
    "level": "15",
    "chainResistance": "95",
    "cp": "32,000",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Weakness",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Imperil",
      "Poison",
      "Pain",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (50%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Fog (10%)",
      "Daze (10%)",
      "Curse (100%)",
      "Provoke (70%)"
    ]
  },
  "intel-217": {
    "sourceSlug": "vercingetorix",
    "strength": "4,154",
    "magic": "4,154",
    "level": "54",
    "chainResistance": "70",
    "commonDropRate": "5%",
    "rareDropRate": "1%",
    "note": "The reported base rates are 5% for Twenty-Sided Die (one guide lists 25%) and 1% for Ribbon. Five stars multiply only the rare drop rate by 5, raising Ribbon’s chance to 5%. The game only rolls for the Die if Ribbon doesn’t drop. For guaranteed copies, clear Mission 48 for the Die and complete 20 successful Chocobo digs for Ribbon.",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Provoke (70%)"
    ]
  },
  "intel-218": {
    "sourceSlug": "anima",
    "strength": "57",
    "magic": "31",
    "level": "88",
    "chainResistance": "100",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (1%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (1%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-219": {
    "sourceSlug": "right-manipulator",
    "strength": "69",
    "magic": "63",
    "level": "66",
    "chainResistance": "100",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (1%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (1%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-220": {
    "sourceSlug": "left-manipulator",
    "strength": "69",
    "magic": "63",
    "level": "66",
    "chainResistance": "100",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (1%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (1%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-221": {
    "sourceSlug": "dahaka",
    "strength": "743",
    "magic": "761",
    "level": "53",
    "chainResistance": "70",
    "cp": "33,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deshell",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (1%)",
      "Slow (1%)",
      "Imperil (50%)",
      "Provoke (30%)"
    ]
  },
  "intel-222": {
    "sourceSlug": "barthandelus/1",
    "strength": "73",
    "magic": "100",
    "level": "57",
    "chainResistance": "100",
    "cp": "6,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Water": "Resistant",
      "Wind": "Resistant",
      "Earth": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Deprotect",
      "Deshell",
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death",
      "Dispel",
      "Provoke"
    ],
    "statusVulnerable": []
  },
  "intel-223": {
    "sourceSlug": "right-pauldron",
    "magic": "100",
    "level": "51",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Daze (30%)",
      "Curse (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-224": {
    "sourceSlug": "right-ailette",
    "magic": "100",
    "level": "51",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Absorbed",
      "Water": "Weakness",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Daze (30%)",
      "Curse (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-225": {
    "sourceSlug": "left-pauldron",
    "magic": "100",
    "level": "51",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Water": "Absorbed",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Daze (30%)",
      "Curse (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-226": {
    "sourceSlug": "left-ailette",
    "magic": "100",
    "level": "51",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (70%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Daze (30%)",
      "Curse (30%)",
      "Provoke (30%)"
    ]
  },
  "intel-227": {
    "sourceSlug": "barthandelus/2",
    "strength": "413",
    "magic": "660",
    "level": "55",
    "chainResistance": "60",
    "cp": "100,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Provoke (30%)"
    ]
  },
  "intel-228": {
    "sourceSlug": "barthandelus/3",
    "strength": "840",
    "magic": "840",
    "level": "54",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Water": "Halved",
      "Wind": "Halved",
      "Earth": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Provoke (70%)"
    ]
  },
  "intel-229": {
    "sourceSlug": "orphan/1",
    "strength": "1,368",
    "magic": "1,368",
    "level": "54",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (5%)",
      "Deshell (5%)",
      "Slow (5%)",
      "Imperil (5%)",
      "Poison (1%)",
      "Curse (5%)",
      "Provoke (70%)"
    ]
  },
  "intel-230": {
    "sourceSlug": "orphan/2",
    "strength": "1,216",
    "magic": "1,216",
    "level": "51",
    "chainResistance": "50",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Immune",
      "Magic": "Immune"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (10%)",
      "Deshell (10%)",
      "Slow (10%)",
      "Imperil (10%)",
      "Curse (10%)",
      "Provoke (70%)"
    ]
  },
  "intel-231": {
    "sourceSlug": "cid-raines",
    "strength": "136",
    "magic": "172",
    "level": "68",
    "chainResistance": "90",
    "cp": "6,000",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Slow (30%)",
      "Imperil (30%)",
      "Poison (30%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-232": {
    "sourceSlug": "odin",
    "strength": "150",
    "magic": "113",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Curse (70%)",
      "Provoke (70%)"
    ]
  },
  "intel-233": {
    "sourceSlug": "stiria",
    "strength": "50",
    "magic": "1,000",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Curse (70%)"
    ]
  },
  "intel-234": {
    "sourceSlug": "nix",
    "strength": "55",
    "magic": "60",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Curse (70%)"
    ]
  },
  "intel-235": {
    "sourceSlug": "brynhildr",
    "strength": "116",
    "magic": "128",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (100%)",
      "Provoke (100%)"
    ]
  },
  "intel-236": {
    "sourceSlug": "alexander",
    "strength": "850",
    "magic": "850",
    "chainResistance": "85",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  },
  "intel-237": {
    "sourceSlug": "hecatoncheir",
    "strength": "586",
    "magic": "373",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Slow",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Curse"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (100%)",
      "Provoke (100%)"
    ]
  },
  "intel-238": {
    "sourceSlug": "bahamut",
    "strength": "310",
    "magic": "310",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (100%)",
      "Imperil (70%)",
      "Curse (70%)",
      "Provoke (100%)"
    ]
  }
};

export const FF13_EXTRA_ENCOUNTERS: Ff13ExtraEncounter[] = [
  {
    "id": "extra13-manasvin-warmech-1",
    "sourceSlug": "manasvin-warmech/1",
    "name": "Manasvin Warmech",
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "hp": "360",
    "staggerPoint": "300.0%",
    "strength": "15",
    "magic": "15",
    "level": "75",
    "chainResistance": "0",
    "chapter": "1",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Daze",
      "Death"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (1%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (1%)",
      "Curse (70%)",
      "Provoke (70%)"
    ],
    "roleKind": "First Round",
    "linkedIntelId": "intel-069",
    "note": "Chapter 1 Round 1 combat profile (360 HP; shares Intel #069 with 990-HP Round 2)."
  },
  {
    "id": "extra13-garuda-interceptor-1",
    "sourceSlug": "garuda-interceptor/1",
    "name": "Garuda Interceptor",
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "hp": "8,000",
    "staggerPoint": "170.0%",
    "strength": "58",
    "level": "58",
    "chainResistance": "50",
    "chapter": "3",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Weakness",
      "Earth": "Immune",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (100%)"
    ],
    "roleKind": "First Round",
    "linkedIntelId": "intel-072",
    "note": "Chapter 3 Round 1 combat profile (8,000 HP; shares Intel #072 with 16,200-HP Round 2)."
  },
  {
    "id": "extra13-kalavinka-striker-1",
    "sourceSlug": "kalavinka-striker/1",
    "name": "Kalavinka Striker",
    "category": "Militarized Units",
    "subcategory": "Annihilators",
    "hp": "108,000",
    "staggerPoint": "300.0%",
    "strength": "185",
    "level": "56",
    "chainResistance": "25",
    "cp": "1,280",
    "commonDrop": "Soulfont Talisman",
    "commonDropRate": "100%",
    "chapter": "9",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Water": "Normal",
      "Wind": "Halved",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Deprotect (5%)",
      "Deshell (5%)",
      "Slow (100%)",
      "Imperil (5%)",
      "Poison (5%)",
      "Pain (5%)",
      "Fog (5%)",
      "Daze (5%)",
      "Curse (100%)",
      "Provoke (100%)"
    ],
    "roleKind": "First Round",
    "linkedIntelId": "intel-073",
    "note": "Chapter 9 First Battle profile (108,000 HP, awards Soulfont Talisman; shares Intel #073 with 122,400-HP Second Battle)."
  },
  {
    "id": "extra13-dreadnought-1",
    "sourceSlug": "dreadnought/1",
    "name": "Dreadnought",
    "category": "Pulse Automata",
    "subcategory": "Armaments",
    "hp": "17,940",
    "staggerPoint": "200.0%",
    "strength": "120",
    "magic": "74",
    "level": "62",
    "chainResistance": "80",
    "chapter": "4",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Water": "Normal",
      "Wind": "Normal",
      "Earth": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Deprotect (100%)",
      "Deshell (100%)",
      "Slow (70%)",
      "Imperil (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Daze (70%)",
      "Curse (70%)",
      "Death (70%)",
      "Provoke (70%)"
    ],
    "roleKind": "First Round",
    "linkedIntelId": "intel-192",
    "note": "Chapter 4 Round 1 combat profile (17,940 HP; Physical & Magic halved; shares Intel #192 with 44,850-HP Round 2)."
  },
  {
    "id": "extra13-geiserics-fist",
    "sourceSlug": "geiserics-fist",
    "name": "Geiseric's Fist",
    "category": "Cie'th",
    "subcategory": "The Undying",
    "hp": "26,000",
    "staggerPoint": "150.0%",
    "strength": "1,025",
    "chainResistance": "50",
    "chapter": "11",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Water": "Weakness",
      "Wind": "Weakness",
      "Earth": "Weakness",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Slow",
      "Imperil",
      "Poison",
      "Pain",
      "Fog",
      "Daze",
      "Death",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (70%)",
      "Curse (30%)"
    ],
    "roleKind": "Battle Part",
    "linkedIntelId": "intel-212",
    "note": "Targetable Mission 12 arm part (100% immune to Provoke; shares encounter with Intel #212 Geiseric)."
  }
];
