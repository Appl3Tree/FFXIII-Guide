import type { CiethMission, MissionRoutePhase, ScopeTag } from '../types/guide';

export const WAYSTONE_MISSION_NUMBERS = [4, 6, 8, 9, 17, 18, 19, 20, 28, 31] as const;
export const PALING_MISSION_NUMBERS = [12, 30, 34] as const;
export const CIRCLE_MISSION_NUMBERS = [56, 57, 58, 59, 60, 61, 62] as const;

const WAYSTONE_MAP: Record<number, true> = {
  4: true,
  6: true,
  8: true,
  9: true,
  17: true,
  18: true,
  19: true,
  20: true,
  28: true,
  31: true,
};

const TITANS_TIER_MAP: Record<number, string> = {
  35: 'A1',
  36: 'B1',
  37: 'B2',
  38: 'C1',
  39: 'C2',
  40: 'C3',
  41: 'D1',
  42: 'D2',
  43: 'D3',
  44: 'D4',
  45: 'E1',
  46: 'E2',
  47: 'E3',
  48: 'E4',
  49: 'E5',
  50: 'E6',
  51: 'E7',
};

type RawMissionRow = [
  number,
  string,
  'D' | 'C' | 'B' | 'A',
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string?,
  boolean?,
];

const RAW_MISSIONS: RawMissionRow[] = [
  [1, 'Pond Scum', 'D', 'Archylte Steppe – Central Expanse', 'Ectopudding', 'Archylte Steppe – Central Expanse', 'Reach Archylte Steppe (Ch. 11)', 'Energy Sash', 'Bomb Shell ×3', 'Immune to Physical, absorbs Water, halves Fire/Ice, and is weak to Lightning with very low Chain Resistance — use Thunder/Thundara Ravager chains and keep a Medic handy.'],
  [2, 'Goodwill Hunting', 'D', 'Archylte Steppe – Central Expanse', 'Uridimmu (+ 4 Gorgonopsids)', 'Archylte Steppe – Central Expanse', 'Complete M01', 'Cobaltite', 'Bomb Shell ×3', 'Clear the four Gorgonopsids with Blitz/Ruinga, then stagger Uridimmu.'],
  [3, 'Massif Contamination', 'D', 'Archylte Steppe – Central Expanse', 'Ugallu', 'Yaschas Massif – Tsubaddran Highlands', 'Complete M02', 'Platinum Bangle', 'Bomb Core ×3', 'Debuff with Deprotect/Deshell and stagger in Relentless Assault.'],
  [4, "A Hero's Charge", 'D', 'Yaschas Massif – Tsubaddran Highlands', 'Adroa (+ 3 Adroa, 2 Verdelet)', 'Yaschas Massif – Ascendant Scarp', 'Complete M02', 'Pearl Necklace', 'Bomb Shell ×3', 'Prioritize the two Verdelets immediately before they summon. Adroas absorb Wind and resist all other 5 elements — use non-elemental Ruinga/Blitz (Pain also lands reliably).'],
  [5, 'Joyless Reunion', 'D', 'Yaschas Massif – Ascendant Scarp', 'Edimmu', 'Yaschas Massif – Tsumitran Basin', 'Complete M03', "Sorcerer's Mark", 'Bomb Core ×5', 'Evades physical hits, halves 5 elements/Physical, and is immune to Earth — use magic chains and bring Esuna (not Dispel) to cleanse Miasma ailments.'],
  [6, 'No Place Like Home', 'C', 'Yaschas Massif – Paddraean Archaeopolis', 'Munchkin Maestro (+ 4 Munchkin)', 'Yaschas Massif – Pass of Paddra', 'Complete M03', 'Fulmen Ring (+ Analect V)', 'Bomb Shell ×3', 'Kill the 4 Munchkins first — killing the Maestro first causes a surviving Munchkin to transform and replace it. Activates Paddraean Archaeopolis Waystone.'],
  [7, 'Bituitus, the Pillager', 'C', 'Yaschas Massif – Paddraean Archaeopolis', 'Bituitus', 'Yaschas Massif – Paddraean Archaeopolis', 'Complete M03', 'R&D Depot (Shop Unlock)', 'Bomb Core ×5', 'Unlocks R&D Depot! Weak to Magic, immune to Earth, evades physical blows, and inflicts Daze/Lightning — bring Shell/Esuna/Barthunder, land Slow/Imperil (far more reliable than Deprotect), and burn with magic.'],
  [8, 'The Eleventh Hour', 'C', 'Vallis Media – Base Camp', 'Rakshasa (+ 3 Flan)', 'Vallis Media – Atzilut’s Tears', 'Complete M05', 'Collector Catalog', 'Bomb Shell ×3', 'Unlocks Collector Catalog & Vallis Media Waystone! Clear the 3 Flans first before they Merge into a Dire Flan, then stagger Rakshasa.'],
  [9, 'Heave-ho', 'C', 'Archylte Steppe – Central Expanse', 'Kaiser Behemoth', 'Archylte Steppe – Central Expanse', 'Complete M04', 'Rhodochrosite', 'Bomb Core ×3', 'Absorbs Lightning, immune to Wind and Deprotect/Deshell, weak to Earth, and casts Fogga (bring Esuna/Mallets). Preempt, land Slow, and stagger/launch-lock before it stands and fully heals.'],
  [10, 'Hollow Hope', 'C', 'Archylte Steppe – Central Expanse', 'Ambling Bellows', 'Archylte Steppe – Northern Highplain', 'Complete M05', 'Superconductor ×4', 'Thrust Bearing ×3', 'Weak to Lightning/Water; sneak behind for an easy Preemptive Strike.'],
  [11, 'Pride Before a Fall', 'C', 'Archylte Steppe – Northern Highplain', 'Adroa (+ 5 Adroa)', 'Archylte Steppe – Central Expanse', 'Complete M05', 'Frost Ring ×2', 'Bomb Shell ×3', 'Adroas absorb Wind and resist the other 5 elements — preempt and wipe the cluster with non-elemental AoE (Ruinga/Blitz) before they summon.'],
  [12, 'Geiseric, the Profane', 'C', 'Archylte Steppe – Arid Strath', 'Geiseric', 'Archylte Steppe – Western Benchland', 'Complete M05 & M07', 'Royal Armlet', 'Bomb Core ×5', 'Paling #1 — removes the Arid Strath red barrier into Font of Namva! (Mark waits in Western Benchland.) Use Protect/Slow, guard Dominating Fist with Sentinel, and break its elemental weaknesses.'],
  [13, 'Eternity Unpromised', 'C', 'Archylte Steppe – Central Expanse', 'Goblin Chieftain (+ 3 Goblin)', 'Archylte Steppe – Northern Highplain', 'Complete M12', 'Cobaltite', 'Bomb Shell ×4', 'Preemptive Strike + AoE spells clear the goblins in seconds.'],
  [14, 'Defender of the Flock', 'C', 'Archylte Steppe – Western Benchland', 'Sahagin (+ 1 Sahagin, 2 Ceratosaur)', 'Archylte Steppe – Font of Namva', 'Complete M13', 'Gysahl Reins (Unlocks Chocobos!)', 'Bomb Shell ×3', 'Unlocks Chocobo riding & buried treasure digging (20th dig guarantees Ribbon!). Clear the 2 Ceratosaurs first to cut incoming damage fast, then stagger the Sahagins with Fire or Lightning.'],
  [15, 'Tribal Warfare', 'C', 'Archylte Steppe – Central Expanse (Chocobo Cliff)', 'Goblin Chieftain (+ 6 Goblin)', 'Archylte Steppe – Northern Highplain', 'Complete M12 + Chocobo jump', 'Survivalist Catalog', 'Bomb Shell ×4', 'Requires Chocobo to reach stone. Wipe the 6 goblins fast with AoE Ravagers, then stagger Chieftain.'],
  [16, 'Surrogate Slayer', 'B', 'Archylte Steppe – Eastern Tors', 'Sahagin (+ 1 Sahagin, 4 Ceratoraptor)', 'Archylte Steppe – Font of Namva', 'Complete M12', 'Rhodochrosite', 'Bomb Shell ×4', 'Sneak up for a Preemptive Strike, clear the Ceratoraptors before they call reinforcements, and burst the Sahagins with Fire or Lightning.'],
  [17, "A Widow's Wrath", 'B', 'Archylte Steppe – Northern Highplain', 'Pulsework Champion', 'Archylte Steppe – Northern Highplain', 'Complete M12', 'Perfect Conductor ×3', 'Piezoelectric Element ×4', 'Unlocks Northern Highplain Waystone. Immune to all 6 elements and Imperil until staggered — preempt or push to 110% Stagger with non-elemental attacks, then land Deprotect and finish with physical hits or Ruin.'],
  [18, 'So Close, Yet So Far', 'C', "Mah'habara – Twilit Cavern", 'Ambling Bellows (+ 4 Hoplite)', "Mah'habara – Twilit Cavern", 'Complete M12 & reach Mah’habara', "Sorcerer's Mark", 'Piezoelectric Element ×4', 'Unlocks Mah’habara Waystone. Focus Ambling Bellows first rather than wiping all 4 Hoplites — clearing every escort triggers Deployment, summoning 5 replacement Hoplites (which drop no spoils). Pair Deshell with Lightning/Water/Earth (Pain can also block Deployment).'],
  [19, 'Triangle of Tragedy', 'C', 'Sulyya Springs – Ceiling of Sky', 'Uridimmu (+ 3 Uridimmu)', 'Sulyya Springs – Subterranean Lake', 'Complete M18', 'Cobaltite', 'Bomb Shell ×5', 'Unlocks Sulyya Springs Waystone. Preemptive Strike + Ruinga/COM sweeps all four rapidly.'],
  [20, 'Words Unspoken', 'C', "Taejin's Tower – The Palisades", 'Goblin Chieftain (+ 2 Goblin, 1 Maestro, 1 Munchkin)', "Taejin's Tower – The Palisades", 'Check the stone when you reach the Palisades. Try it before backtracking for Mission 18; you can accept it without that clear on PC.', 'Rhodochrosite', 'Bomb Shell ×5', 'Unlocks Taejin’s Tower Waystone. Thin the smaller Goblins and Munchkin first so the Munchkin cannot transform into a replacement Maestro.'],
  [21, 'A Tremulous Terror', 'C', "Taejin's Tower – Second Tier", 'Gelatitan', "Taejin's Tower – Second Tier", 'Mandatory Story (Taejin’s Tower)', 'Speed Sash', 'Bomb Shell ×4', 'Menhirrim #1. Weak to Lightning (absorbs Water, halves Fire/Ice/Physical, immune to Deshell); pair Imperil with Lightning magic/Strikes.'],
  [22, 'Infernal Machine', 'C', "Taejin's Tower – Second Tier", 'Ambling Bellows (+ 2 Cryptos)', "Taejin's Tower – Second Tier", 'Mandatory Story (Taejin’s Tower)', 'Particle Accelerator ×3', 'Electrode ×3', 'Menhirrim #2. Focus Ambling Bellows first (Lightning/Water/Earth weak, 100% Deshell) to stop it from deploying replacement Cryptos.'],
  [23, 'Natural Defenses', 'B', "Taejin's Tower – Second Tier", 'Gurangatch', "Taejin's Tower – Second Tier", 'Mandatory Story (Taejin’s Tower)', "Warrior's Wristband", 'Bomb Shell ×4', 'Menhirrim #3. Immune to Fire, Lightning, Physical, and most debuffs while shelled — chain with Ice/Water/Wind spells until Stagger breaks its carapace (opening 100% Deprotect, Deshell, and Slow), then burst.'],
  [24, 'A Potent Sting', 'B', "Taejin's Tower – Fifth Tier", 'Mushussu (+ 2 Yakshini)', "Taejin's Tower – Fifth Tier", 'Complete M21, M22, M23', 'Moonblossom Seed ×6', 'Moonblossom Seed ×1', 'Menhirrim #4. Kill both buffing Yakshini first and cast Libra early on Mushussu — it absorbs Fire/Ice/Lightning/Water, is immune to Earth, and resists Wind; finish with physical/Ruin plus Deprotect/Slow.'],
  [25, 'Spectral Haunt', 'B', "Taejin's Tower – Sixth Tier", 'Vetala', "Taejin's Tower – Fifth Tier", 'Complete M21, M22, M23', 'Cobaltite', 'Bomb Core ×6', 'Menhirrim #5. Immune to Deshell/Slow and 100% Physical-immune until Stagger drops Inertial Barrier — build chain with magic (e.g. Relentless Assault / Diversity), then switch to physical Commando hits once staggered.'],
  [26, 'So Shrill, the Cry', 'B', "Taejin's Tower – Fifth Tier", 'Penanggalan (+ 4 Chonchon)', "Taejin's Tower – Sixth Tier", 'Complete M21, M22, M23', 'Diamond Bangle', 'Bomb Core ×6', 'Menhirrim #6. Clear the 4 Chonchons with AoE first. Penanggalan is immune to ALL status ailments and Earth, but takes 200% damage from Magic — skip Saboteur and burn with Ravager spells.'],
  [27, 'Mithridates, the Lone', 'B', "Taejin's Tower – The Cloven Spire (Apex)", 'Mithridates', "Taejin's Tower – Ground Tier (via Apex lift)", 'Defeat Taejin’s Tower boss, link Seventh Tier lift & ride nonstop Apex → Ground Tier', 'Blaze Ring', 'Bomb Core ×6', 'Undying #3 & M64 prerequisite! Immune to ALL debuffs (skip Saboteur!), Lightning, and Earth, and resists Physical by 90% — equip Lightning resistance and burn it down with Fire, Ice, Water, or Wind magic.'],
  [28, 'Faded Glory', 'C', 'Oerba – Village Proper', 'Ceratosaur (+ 9 Ceratosaur)', 'Oerba – Village Proper', 'Reach Chapter 11 Terminus Village', "Giant's Glove (+ Analect IV)", 'Bomb Shell ×5', 'Unlocks Oerba Waystone! Open with Quake or Ruinga/Firaga AoE to obliterate all 10 Ceratosaurs in seconds.'],
  [29, 'Faltering Faith', 'B', "Mah'habara – Maw of the Abyss", 'Juggernaut', "Taejin's Tower – The Palisades", 'Complete M20', 'Uraninite', 'Mobius Coil ×3', 'Preemptive Strike (or Deceptisol) lets you stagger before it casts Steam Clean / Wrecking Ball.'],
  [30, 'Syphax, the Insidious', 'B', 'Archylte Steppe – Haerii Oldroad', 'Syphax (+ 26 Numidia)', "Mah'habara – Abandoned Dig (ride Atomos)", 'Reach Sulyya Springs + Mission 14 Chocobo access to Haerii Oldroad', 'Uraninite', 'Bomb Core ×6', 'Paling #2 (NOT a Waystone!) — accept Stone 30 on Haerii Oldroad BEFORE riding Atomos back from Sulyya Springs so the Abandoned Dig door opens. Wipe Numidia swarms with Ruinga/Firaga before Syphax enters.'],
  [31, 'Newfound Purpose', 'B', 'Archylte Steppe – Haerii Archaeopolis', 'Pulsework Champion (+ 2–3 Seekers)', 'Archylte Steppe – Haerii Archaeopolis', 'Complete M30', 'Perfect Conductor ×3', 'Crystal Oscillator ×2', 'Waystone #10 (nearest Waystone to Faultwarrens!). Clear the Seekers fast, then push the elemental-immune Champion to 110% Stagger with non-elemental hits and finish with Deprotect + physical/Ruin.'],
  [32, 'And Then There Was One', 'B', 'Vallis Media – Earthen Bosom', 'Amam', 'Archylte Steppe – Western Benchland', 'Reach Mah’habara Subterra', 'Glass Buckle', 'Bomb Shell ×5', 'Absorbs Lightning — avoid Sparkstrike! Use Water/Earth/physical COM + Slow/Deprotect.'],
  [33, "A Parent's Pledge", 'B', 'Archylte Steppe – Haerii Archaeopolis', 'Adamanchelid', 'Archylte Steppe – Eastern Tors', 'Complete M30', 'White Cape', 'Bomb Shell ×5', 'Equip Gaian Ring or Protectra against Quake/Stomp; debuff Slow/Imperil/Deprotect and stagger cleanly.'],
  [34, 'Zenobia, the Butcher', 'B', 'Archylte Steppe – Way of the Ancients', 'Zenobia (Cutscene → Tonberry)', 'Archylte Steppe – Haerii Archaeopolis', 'Complete M30', 'Hermes Sandals', 'Bomb Core ×7', 'Paling #3 — opens Faultwarrens (Titan’s Trials)! Tonberry takes over; stagger and launch-lock fast before Grudge / Deep-Seated Grudge stacks up.'],
  [35, 'The Road Less Traveled', 'C', 'Faultwarrens – Truthseeker’s Rise', 'Gurangatch', 'Faultwarrens – Primeval Crossroads (A1)', 'Complete M34 (unlocks Faultwarrens)', "Witch's Bracelet", 'Bomb Shell ×5', 'Trial A1 entry. Preemptive Strike + COM/RAV/RAV clears it effortlessly on every run.'],
  [36, 'Dark Deliverance', 'C', 'Faultwarrens – Primeval Crossroads (A1)', 'Amam (+ 1 Amam)', 'Faultwarrens – A Dance of Shadow (B1)', 'Complete M35', 'Uraninite', 'Bomb Shell ×6', 'Trial B1. Avoid Lightning (absorbed); debuff Deprotect/Slow and focus one Amam down first.'],
  [37, 'Dying of the Light', 'C', 'Faultwarrens – Primeval Crossroads (A1)', 'Rafflesia (+ 3–4 Rafflesia)', 'Faultwarrens – A Dance of Light (B2)', 'Complete M35', 'Star Pendant', 'Bomb Shell ×5', 'Trial B2. 100% Immune to Magic (Ruinga deals 0!) and absorbs Ice/Lightning/Water/Wind — use physical Commandos with Flamestrike or Enfire + Blitz for an instant 5★.'],
  [38, 'Moonlit Madness', 'B', 'Faultwarrens – A Dance of Shadow (B1)', 'Verdelet (+ 2 Verdelet, 1 Adroa)', 'Faultwarrens – Via Lunae (C1)', 'Complete M36', 'Diamond Bangle', 'Bomb Shell ×5', 'Trial C1. Interrupt Summon ASAP on all 3 Verdelets (plus 1 Adroa) with Blitz/Ruinga/Tri-disaster so they do not call Juggernauts/Tonberries!'],
  [39, 'Seeing Stars', 'C', 'Faultwarrens – B1 or B2', 'Ochu (+ 2 Microchu)', 'Faultwarrens – Via Stellarum (C2)', 'Complete M36 or M37', 'Siltstone Ring', 'Moonblossom Seed ×2', 'Trial C2 (shared middle node). Use Fire + Imperil/Deprotect to burn Ochu quickly while a Sentinel tanks Screech.'],
  [40, 'Solar Power', 'B', 'Faultwarrens – A Dance of Light (B2)', 'Verdelet (+ 1 Verdelet)', 'Faultwarrens – Via Solis (C3)', 'Complete M37', "Zealot's Amulet", 'Bomb Shell ×5', 'Trial C3. Kill both Verdelets before Summon completes — use Deceptisol or immediate Tri-disaster.'],
  [41, 'Gaian Grudge', 'A', 'Faultwarrens – Via Lunae (C1)', 'Tonberry (+ 2 Tonberry)', 'Faultwarrens – The Gaian Path (D1)', 'Complete M38', "Doctor's Code", 'Tonberry Figurine ×1', 'Trial D1. Preemptive Strike is massive here! Stagger and launch-lock one Tonberry at a time before Knife and Grudge stack up.'],
  [42, 'Antihero', 'B', 'Faultwarrens – C1 or C2', 'Borgbear Hero (+ 4 Borgbear)', 'Faultwarrens – The Salamandrine Path (D2)', 'Complete M38 or M39', "Witch's Bracelet", 'Bomb Core ×7', 'Trial D2. Focus Borgbear Hero down first or wipe the four small Borgbears with AoE before Hero buffs them.'],
  [43, 'The Hero Never Dies', 'B', 'Faultwarrens – C2 or C3', 'Borgbear Hero (+ Goblin/Munchkin squad)', 'Faultwarrens – The Sylphid Path (D3)', 'Complete M39 or M40', 'Speed Sash', 'Bomb Core ×7', 'Trial D3. Valid paths: B1→C2, B2→C2, or B2→C3. Eliminate Munchkin Maestro & Goblin Chieftain first.'],
  [44, 'The Old Ones Go to Rust', 'A', 'Faultwarrens – Via Solis (C3)', 'Corrosive Custard (+ Monstrous Flan, Hybrid Flora)', 'Faultwarrens – The Nereid Path (D4)', 'Complete M40', "General's Belt", 'Bomb Shell ×7', 'Trial D4. Clear Fire-weak Hybrid Flora and Monstrous Flan first, then hit Corrosive Custard with Deshell/Imperil + Lightning physical/strike chains (it resists Magic by 90% and casts Quake).'],
  [45, 'Emergent Evolution', 'A', 'Faultwarrens – The Gaian Path (D1)', 'Neochu', 'Faultwarrens – Titan’s Throne (E1)', 'Complete M41', "Hunter's Friend (Unique!)", 'Moonblossom Seed ×3', 'Trial E1 — unique Hunter’s Friend reward (keep for Speed/Energy Sash!). Use Vanille Death spam (Malboro Wand helps stick Imperil for +1% KO chance, and Saboteur role levels on Vanille and allies DO boost Death’s KO rate) OR Stage 10 physical/Earth stagger burn (Neochu halves Fire).'],
  [46, 'On Silent Wings', 'A', 'Faultwarrens – The Salamandrine Path (D2)', 'Zirnitra', 'Faultwarrens – Titan’s Throne (E2)', 'Complete M42', 'Gilgamesh, Inc. (Shop Unlock!)', 'Bomb Core ×10', 'Trial E2 — unlocks Gilgamesh, Inc. weapon shop! Immune to Slow (absorbs Ice/Lightning/Water) — equip physical/Deprotect defense, cast Deprotect + Deshell + Imperil, and burn with Fire/Wind before Feeding Stoop lands.'],
  [47, 'Unfocused Rage', 'B', 'Faultwarrens – The Salamandrine Path (D2)', 'Raktavija', 'Faultwarrens – Titan’s Throne (E3)', 'Complete M42', 'Mnar Stone', 'Bomb Core ×10', 'Trial E3. Single Raktavija: cast Shellra + Slow + Imperil, stagger with magic (drops physical immunity), then Cerberus burn.'],
  [48, 'The Abyss Stares Back', 'A', 'Faultwarrens – The Sylphid Path (D3)', 'Verdelet (+ 3 Verdelet)', 'Faultwarrens – Titan’s Throne (E4)', 'Complete M43', 'Twenty-Sided Die', 'Bomb Shell ×10', 'Trial E4 — free Twenty-Sided Die (saves your Elemental Charms!). Pop Deceptisol or immediate AoE Ruinga/Blitz (Verdelets are immune to Earth, so skip Quake) before Summon goes off.'],
  [49, 'Tyrannicide', 'A', 'Faultwarrens – The Sylphid Path (D3)', 'Tyrant', 'Faultwarrens – Titan’s Throne (E5)', 'Complete M43', 'Particle Accelerator ×7', 'Crystal Oscillator ×2', 'Trial E5. Immune to Slow and Ice, weak to Lightning and Water — land Imperil + Deprotect/Deshell, tank heavy slashes with Sentinel, then launch-lock in Stagger.'],
  [50, 'Road to Predation', 'B', 'Faultwarrens – The Nereid Path (D4)', 'Humbaba', 'Faultwarrens – Titan’s Throne (E6)', 'Complete M44', 'Scarletite', 'Bomb Core ×7', 'Trial E6. Weak to Fire (immune to Water, halves Ice; Lightning hits normally) — debuff Slow, Imperil, Deprotect, and Deshell, then stagger-burn before it stands at 50% HP and heals to full.'],
  [51, 'Attacus, the Soulless', 'A', 'Faultwarrens – Any Tier D node (D1–D4)', 'Attacus', 'Faultwarrens – Titan’s Throne (E7)', 'Complete ALL 16 Trials (M35–M50)', 'Genji Glove (#1 of 3!)', 'Bomb Core ×10', '9.13M HP, 999% Stagger (effectively unstaggerable) — NEVER let the Chain Gauge drop! Pop Aegisol/Fortisol, guard Concentrate and Meditate (and his <50% Peerless Blade stance) in SEN/MED/MED, reapply Slow/Deprotect/Deshell after each cleanse, push chain in Relentless Assault, and burn in Cerberus.'],
  [52, 'Head in the Clouds', 'A', 'Archylte Steppe – Western Benchland', 'Zirnitra', 'Archylte Steppe – Eastern Tors', 'Reach Sulyya Springs', 'Gale Ring', 'Bomb Core ×7', 'Sneak up for a Preemptive Strike (or Deceptisol), debuff Imperil + Deprotect + Deshell (immune to Slow), and burst with Fire/Wind during Stagger.'],
  [53, 'Freedom from Fear', 'A', "Mah'habara – An Asylum from Light", 'Zirnitra (+ 4 Alraune)', 'Yaschas Massif – Pass of Paddra', 'Reach Mah’habara optional zone (Atomos)', 'Blaze Ring', 'Bomb Core ×10', 'Wipe the 4 Alraunes fast with Fire/Ice AoE, then debuff Imperil + Deprotect + Deshell (immune to Slow) and stagger-burn Zirnitra with Fire/Wind.'],
  [54, 'The Bigger They Are...', 'B', 'Archylte Steppe – Northern Highplain', 'Gigantuar', 'Archylte Steppe – Eastern Tors (Plateau)', 'Trigger Cactuar cutscene in Eastern Tors', 'Cactuar Doll', 'Chocobo Plume ×2', 'Class B mission (counts toward Dorgann’s Trophy)! Equip Pain and Fog immunity. Method A: have Fang manually cast Daze in Saboteur (cancel remaining actions once it lands) → buff Protectra, Bravera, and Enfire → burst in Cerberus. Method B: equip a Random: Instant Chain setup (Survivalist Catalog + Speed/Energy Sash or Lionheart) to break its 777% Stagger in seconds!'],
  [55, "Can't We All Just Get Along?", 'A', 'Oerba – Deserted Schoolhouse (Roof)', 'Neochu (+ 5 Picochu)', 'Archylte Steppe – Aggra’s Pasture (Chocobo)', 'Complete M14 + Ch. 11 Finale Boss (Stage 9)', 'Growth Egg (2× CP! + Analect VIII)', 'Moonblossom Seed ×2', 'TOP PRIORITY POST-CH.11! Early Death Trick: Lead Vanille in Attrition (SAB/SEN/MED) — Belladonna/Malboro Wand sticks Imperil faster (+1% to Death’s 1% base KO chance; the wand does not multiply Death directly, though Saboteur role levels on Vanille and allies DO boost Death’s KO rate) — then spam Death until Neochu drops and AoE the 5 Picochus. Endgame 5★: >10k HP + Aegisol/Fortisol + Gaian Ring; ignore Picochus, debuff & stagger Neochu with physical/Earth first (halves Fire).'],
  [56, 'A Toothy Grin', 'C', 'Archylte Steppe – Eastern Tors (Circle)', 'Ugallu (+ 4 Munchkin)', 'Yaschas Massif – Ascendant Scarp', 'Reach Taejin’s Tower', 'Rhodochrosite', 'Bomb Shell ×5', 'Circle 1/7. Clear Munchkins fast, then stagger Ugallu. (Whichever Circle hunt is your 7th distinct clear converts Steppe oretoises — farm normal Adamantoise gil first.)'],
  [57, "What's Yours is Brine", 'C', 'Archylte Steppe – Eastern Tors (Circle)', 'Sahagin (+ 2 Sahagin, 2 Alraune)', 'Vallis Media – Atzilut’s Tears', 'Reach Taejin’s Tower', 'Uraninite', 'Bomb Shell ×5', 'Circle 2/7. Fire and Lightning AoE wipe both Sahagins and Alraunes swiftly (Alraunes are immune to Wind). Any 7th distinct Circle clear converts the Steppe.'],
  [58, 'The Culler of Many', 'B', 'Archylte Steppe – Eastern Tors (Circle)', 'Humbaba (+ 1 Pulsework Centurion)', 'Mah’habara – The Earthworks', 'Reach Taejin’s Tower', 'Speed Sash', 'Bomb Shell ×5', 'Circle 3/7. Preempt or burn Fire-weak Humbaba down with Deprotect/Imperil before it stands at 50% HP and full-heals, then stagger the Centurion. Any 7th distinct Circle clear converts the Steppe.'],
  [59, 'Two-faced Fiend', 'A', 'Archylte Steppe – Eastern Tors (Circle)', 'Zirnitra (+ 3 Ceratoraptor)', 'Sulyya Springs – Subterranean Lake', 'Reach Taejin’s Tower', 'Energy Sash', 'Bomb Core ×6', 'Circle 4/7. Preemptive Strike + AoE clears Ceratoraptors before they summon, then Imperil/Deprotect/Deshell Zirnitra (immune to Slow) and burn with Fire/Wind. Any 7th distinct Circle clear converts the Steppe.'],
  [60, 'Dégelà Vu', 'A', 'Archylte Steppe – Eastern Tors (Circle)', 'Gelatitan (+ 2 Gelatitan)', "Taejin's Tower – The Cloven Spire", 'Reach Chapter 11 Terminus Village', 'Mnar Stone', 'Bomb Core ×7', 'Circle 5/7. Weak to Lightning (200%), absorbs Water, halves Fire/Ice/Physical, and is immune to Deshell/Slow — pair Imperil with Thundaga/Lightning strikes rather than Fire or Ice. While at Cloven Spire, accept M27 right after!'],
  [61, 'I, Juggernaut', 'A', 'Archylte Steppe – Eastern Tors (Circle)', 'Juggernaut', 'Oerba – Village Proper', 'Reach Chapter 11 Terminus Village', 'Royal Armlet', 'Crystal Oscillator ×2', 'Circle 6/7. Preemptive Strike lets you stagger and launch-lock before it cleanses debuffs. Leave one Circle hunt uncleared if you still want normal Steppe Oretoise farming.'],
  [62, 'Indomitable Will', 'A', 'Archylte Steppe – Eastern Tors (Circle)', 'Raktavija (+ 1 Raktavija)', 'Archylte Steppe – Central Expanse (Chocobo Cliff)', 'Reach Taejin’s Tower, then check Stone 62 in Eastern Tors before detouring to the Faultwarrens. If it’s dark, try again after Mission 44. Clear Mission 14 for Chocobo access to the mark’s cliff.', 'Genji Glove (#3 of 3!)', 'Bomb Core ×10', 'Circle mission — WARNING: completing your 7th distinct Circle mission (56–62 in any order) permanently converts Steppe oretoises to Gui! Equip Witch’s Bracelets or Royal/Imperial Armlets, pop Aegisol/Fortisol, cast Shellra, land Slow on BOTH + Imperil on #1, stagger one with magic to drop physical immunity (expect Dispelga if buffed), then finish #2.'],
  [63, 'Crushed by Doubt', 'A', 'Sulyya Springs – Subterranean Lake', 'Adamantortoise', 'Archylte Steppe – Eastern Tors', 'Reach Faultwarrens', 'Genji Glove (#2 of 3! + Analect XI)', 'Gold Nugget ×1', 'Repeatable Adamantortoise even after the Circle Steppe evolution! Its standing body is immune to Deprotect, Deshell, Imperil, and Slow until it collapses (only Curse 30%, Provoke 30%, and Death can land), and its legs cut Physical and Magic damage by 90% and elements by 50% with only a 10% chance to land Deprotect, Deshell, or Imperil — skip Saboteur turns while it stands and break each leg with Tri-disaster (RAV/RAV/RAV) into Highwind (or a Summon) while wearing Gaian/Siltstone Rings + Genji Glove. Once collapsed (60s window): immediately land Imperil, Deprotect, and Deshell → Tri-disaster to 500–900% → Cerberus and Highwind for a 1-stagger kill.'],
  [64, 'The Doomherald', 'A', 'Oerba – Rust-eaten Bridge', 'Vercingetorix', 'Yaschas Massif – Paddraean Archaeopolis', 'Complete M27 & M51 + Unlock Crystarium Stage 9', 'Gold Watch (+10% Target Time! + Analect XIII)', 'Bomb Core ×10', '15.84M HP Superboss (30-minute Doom timer)! Sprouts wings at 90% (4 wings, +Putrescence), 60% (6 wings, +Wicked Whirl), and 30% HP (8 wings). Pop Aegisol and Fortisol + Librascope, keep Poison (~1% max HP every 3s) and Slow active, and Dispel its self-buffs after each Impenetrable Aura (heals 8× 1% missing HP and cleanses ailments). Critical 6-wing rule: at ≤60% HP (6+ wings), pushing Chain ≥200% triggers immediate Impenetrable Aura cleanses — stop Ravager chaining and use raw Cerberus + Poison or defensive Tortoise + Poison! Shift to Tortoise (SEN/SEN/SEN) the instant Wicked Whirl appears (it ignores Physical and Magic resistance accessories). 30% HP trick: right after Impenetrable Aura ends, land Poison, summon Hecatoncheir, fill Gestalt without hitting 200% Chain, enter Gestalt, and wait idle (tap a 1-point move right before the timer empties — Gestalt pauses Poison’s duration while its 3s HP ticks keep draining). For an easy 5★ Poison replay, equip Gold Watch (keep its wearer alive!) + Lv. 1 Tier-1 weapons to boost Target Time.'],
];

/**
 * Optional geographical & difficulty-balanced 64-mission route (cross-checked against Auron402 #60472).
 * Minimizes Gran Pulse backtracking, unlocks Waystones & Growth Egg early, and saves the toughest
 * Steppe / Circle / Superboss marks until after Titan's Trials and Genji Gloves.
 */
export const RECOMMENDED_MISSION_ROUTE_PHASES: readonly MissionRoutePhase[] = [
  {
    id: 'phase-1-opener',
    phaseNumber: 1,
    title: 'Phase 1 — Steppe, Yaschas Massif & Vallis Media Opener',
    summary:
      'Opens your first 4 Waystones, unlocks R&D Depot (M07) and Collector Catalog (M08), and breaks the first red barrier into Font of Namva (M12).',
    missionNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'phase-2-pulse-path',
    phaseNumber: 2,
    title: 'Phase 2 — Chocobos, Northern Waystone & Path to Oerba',
    summary:
      'Do M17 right before M13 to activate the Northern Highplain Waystone early, unlock Chocobos (M14), sweep the cavern and Taejin’s Tower missions (skip M27 for now), and open the Oerba Waystone (M28).',
    missionNumbers: [17, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 28],
  },
  {
    id: 'phase-3-growth-egg',
    phaseNumber: 3,
    title: 'Phase 3 — Growth Egg (Post-Ch. 11 Boss), Palings & Faultwarrens',
    summary:
      'After M28, defeat the Chapter 11 story boss first (unlocks Stage 9, Vanille’s Death, and Stone 55), then backtrack to the Deserted Schoolhouse roof in Oerba (or return on Clear Save) for the 2× CP Growth Egg (M55). Next accept M30 on Haerii Oldroad before riding Atomos for M29 & M30, open Waystone #10 (M31), and unlock the Faultwarrens (M34).',
    missionNumbers: [55, 30, 29, 31, 32, 33, 34],
  },
  {
    id: 'phase-4-titans-trials',
    phaseNumber: 4,
    title: 'Phase 4 — Titan’s Trials (7 Playable Faultwarrens Runs)',
    summary:
      'Recommended on Clear Save (Stage 10 + 4th accessory slot): each Faultwarrens pass runs one-way A1→E then warps back to Truthseeker’s Rise. Take 6 branch runs in this order — Run 1: 35→37→40→44→50 · Run 2: 35→36→39→42→47 · Run 3: 35→37→40→43→48 · Run 4: 35→36→39→43→49 · Run 5: 35→36→38→42→46 (Gilgamesh, Inc.) · Run 6: 35→36→38→41→45 (Hunter’s Friend) — then a 7th pass to any Tier D stone for Attacus (Genji Glove #1).',
    missionNumbers: [35, 37, 40, 44, 50, 36, 39, 42, 47, 43, 48, 49, 38, 46, 41, 45, 51],
  },
  {
    id: 'phase-5-circle-endgame',
    phaseNumber: 5,
    title: 'Phase 5 — Genji Gloves, Gigantuar & Cie’th Stone Circle',
    summary:
      'Claim Genji Glove #2 from repeatable M63 (already open once you reach Faultwarrens), clear M52–M54 (Gigantuar), then clear your first 6 Circle hunts (M56–M61) — while at Cloven Spire for M60, accept M27 and ride the linked central lift nonstop to Ground Tier to unlock M64. Pause before your 7th Circle hunt (M62, Genji Glove #3) if you still want normal Steppe Oretoise farming!',
    missionNumbers: [63, 52, 53, 54, 56, 57, 58, 59, 60, 27, 61, 62],
  },
  {
    id: 'phase-6-superboss',
    phaseNumber: 6,
    title: 'Phase 6 — Final Superboss & Gold Watch',
    summary:
      'Defeat Mission 64 for the Gold Watch (+10% Target Time as long as its wearer does not die in battle), then use it to clean up any earlier marks that still need 5 stars.',
    missionNumbers: [64],
  },
];

export const RECOMMENDED_MISSION_ORDER: readonly number[] =
  RECOMMENDED_MISSION_ROUTE_PHASES.flatMap((phase) => phase.missionNumbers);

export const RECOMMENDED_MISSION_INDEX: Readonly<Record<number, { step: number; phase: MissionRoutePhase }>> =
  Object.fromEntries(
    RECOMMENDED_MISSION_ROUTE_PHASES.flatMap((phase) => phase.missionNumbers.map((num) => [num, phase])).map(
      ([num, phase], idx) => [num as number, { step: idx + 1, phase: phase as MissionRoutePhase }],
    ),
  );

export const CIETH_MISSIONS: CiethMission[] = RAW_MISSIONS.map((row) => {
  const [
    number,
    title,
    rank,
    stoneLocation,
    targetReal,
    targetLocation,
    unlockCondition,
    firstReward,
    secondaryReward,
    fiveStarTips,
  ] = row;
  const isWaystone = Boolean(WAYSTONE_MAP[number]);
  const titansTier = TITANS_TIER_MAP[number];
  const isTitansTrial = Boolean(titansTier);
  const tags: ScopeTag[] = number >= 51 || rank === 'A' ? ['postgame'] : ['base', 'postgame'];

  const isTargetSpoiler = number === 64 || number === 51;
  const targetSafe =
    number === 64
      ? 'Superboss Mark (Mission 64)'
      : number === 51
        ? "Secret Titan's Trial Mark (Mission 51)"
        : targetReal;

  return {
    number,
    id: `mission-${String(number).padStart(2, '0')}`,
    title,
    rank,
    stoneLocation,
    targetName: {
      safe: targetSafe,
      real: targetReal,
      isSpoiler: isTargetSpoiler,
    },
    targetLocation,
    unlockCondition,
    firstReward,
    secondaryReward,
    isWaystone,
    isTitansTrial,
    titansTier,
    tags,
    fiveStarTips,
  };
});
