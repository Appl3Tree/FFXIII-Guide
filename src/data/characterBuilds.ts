import type { CharacterId, RoleCode } from '../types/guide';

interface AbilityChoice {
  stage: number;
  role: RoleCode;
  ability: string;
  why: string;
}

interface WeaponChoice {
  weapon: string;
  treasureId: string;
  source: string;
  why: string;
}

interface CharacterBuildProfile {
  name: string;
  primary: Partial<Record<RoleCode, number>>;
  use: string;
  abilities: readonly AbilityChoice[];
  weapons: readonly WeaponChoice[];
}

export interface PartyPlanningPoint {
  id: string;
  label: string;
  stage: number;
  party: readonly CharacterId[];
  selection: 'fixed' | 'members' | 'free';
  secondary: boolean;
}

export const ROLES: readonly RoleCode[] = ['COM', 'RAV', 'SEN', 'SAB', 'SYN', 'MED'];
export const ROSTER: readonly CharacterId[] = ['lightning', 'sazh', 'snow', 'hope', 'vanille', 'fang'];

// Stage is the tree cap, not role level. A point records party/Role Development locks separately.
export const PARTY_PLANNING_POINTS: readonly PartyPlanningPoint[] = [
  { id: 'rail', label: 'Ch. 1 · Opening rail', stage: 0, party: ['lightning', 'sazh'], selection: 'fixed', secondary: false },
  { id: 'lake', label: 'Ch. 3 · Lake Bresha opening', stage: 1, party: ['lightning', 'snow', 'vanille'], selection: 'fixed', secondary: false },
  { id: 'lake-return', label: 'Ch. 3 · After the Warmech', stage: 1, party: ['lightning', 'vanille', 'sazh'], selection: 'fixed', secondary: false },
  { id: 'scrap-pair', label: 'Ch. 4 · Another Man’s Treasure', stage: 2, party: ['sazh', 'vanille'], selection: 'fixed', secondary: false },
  { id: 'walker', label: 'Ch. 4 · Before the heavy walker', stage: 2, party: ['sazh', 'lightning', 'vanille'], selection: 'fixed', secondary: false },
  { id: 'lightning-trial', label: 'Ch. 4 · Lightning’s trial', stage: 3, party: ['lightning', 'hope'], selection: 'fixed', secondary: false },
  { id: 'whitewood', label: 'Ch. 5 · Hope leads in the Whitewood', stage: 3, party: ['hope', 'lightning'], selection: 'fixed', secondary: false },
  { id: 'sunleth', label: 'Ch. 6 · Sunleth waterscape', stage: 4, party: ['vanille', 'sazh'], selection: 'fixed', secondary: false },
  { id: 'city-entry', label: 'Ch. 7 · City outskirts', stage: 5, party: ['lightning', 'hope'], selection: 'fixed', secondary: false },
  { id: 'city', label: 'Ch. 7 · Estheim Residence', stage: 5, party: ['lightning', 'fang', 'hope'], selection: 'fixed', secondary: false },
  { id: 'nautilus', label: 'Ch. 8 · Nautilus', stage: 6, party: ['sazh', 'vanille'], selection: 'fixed', secondary: false },
  { id: 'flagship-entry', label: 'Ch. 9 · Landing Deck', stage: 6, party: ['lightning', 'hope', 'fang'], selection: 'fixed', secondary: false },
  { id: 'bridge', label: 'Ch. 9 · Bridge Access', stage: 6, party: ['lightning', 'fang', 'hope'], selection: 'members', secondary: false },
  { id: 'ark-entry', label: 'Ch. 10 · Before the first two Knights', stage: 7, party: ['lightning', 'fang', 'hope'], selection: 'members', secondary: false },
  { id: 'ark', label: 'Ch. 10 · After Role Development opens', stage: 7, party: ['fang', 'lightning', 'hope'], selection: 'free', secondary: true },
  { id: 'ark-after-mezzanine', label: 'Ch. 10 · After the Mezzanine fight', stage: 8, party: ['fang', 'lightning', 'hope'], selection: 'free', secondary: true },
  { id: 'pulse', label: 'Ch. 11 · Open exploration', stage: 8, party: ['fang', 'lightning', 'hope'], selection: 'free', secondary: true },
  { id: 'hope-trial', label: 'Ch. 11 · Hope’s trial', stage: 8, party: ['hope', 'lightning', 'fang'], selection: 'fixed', secondary: true },
  { id: 'vanille-trial', label: 'Ch. 11 · Vanille’s trial', stage: 8, party: ['vanille', 'fang'], selection: 'fixed', secondary: true },
  { id: 'capital', label: 'Ch. 12–13 · Free party', stage: 9, party: ['fang', 'lightning', 'hope'], selection: 'free', secondary: true },
  { id: 'clear', label: 'Postgame · Clear save', stage: 10, party: ['fang', 'lightning', 'hope'], selection: 'free', secondary: true },
];

export const CHARACTER_BUILDS: Record<CharacterId, CharacterBuildProfile> = {
  lightning: {
    name: 'Lightning',
    primary: { COM: 1, RAV: 1, MED: 3 },
    use: 'Start as Commando to hold chain or Ravager to build it. Her Medic is for recovery during shifts; it is not available for the Chapter 4 walker itself.',
    abilities: [
      { stage: 2, role: 'RAV', ability: 'Sparkstrike / Aquastrike', why: 'Physical elemental choices when you know the weakness.' },
      { stage: 3, role: 'COM', ability: 'Launch', why: 'Juggle susceptible enemies after Stagger; buy it before counting on it in the Whitewood.' },
      { stage: 3, role: 'MED', ability: 'Cure', why: 'After the walker’s second round, Lightning can take over healing in the split party.' },
      { stage: 4, role: 'MED', ability: 'Esuna', why: 'Cleanse removable ailments instead of trying to heal through them.' },
      { stage: 6, role: 'MED', ability: 'Raise', why: 'Revive allies if the leader is still standing.' },
      { stage: 5, role: 'SAB', ability: 'Poison', why: 'Secondary role: the node is reachable after Role Development, not during the Chapter 6 route.' },
      { stage: 9, role: 'RAV', ability: 'Army of One', why: 'Queue manually as leader to boost chain on a staggered target; it is not an instant stagger.' },
      { stage: 10, role: 'SYN', ability: 'Haste', why: 'Secondary option on a developed clear save. Use another buffer earlier.' },
    ],
    weapons: [
      { weapon: 'Gladius', treasureId: 'lightning-gladius', source: 'Ch. 2 · Ambulatory', why: 'Higher Strength for Attack and Commando damage.' },
      { weapon: 'Edged Carbine', treasureId: 'lightning-edged-carbine', source: 'Ch. 5 · Trial Range N', why: 'Prefer it if Lightning spends more time casting as Ravager or Medic.' },
      { weapon: 'Axis Blade', treasureId: 'lightning-axis-blade', source: 'Ch. 7 · Central Arcade', why: 'Trades raw stats for Attack: ATB Charge. Useful when attacking frequently.' },
      { weapon: 'Lionheart', treasureId: 'lightning-lionheart', source: 'Ch. 12 · Grand Prix Circuit', why: 'Quick Stagger helps finish a near-full chain. Leave with it before the Circuit closes.' },
    ],
  },
  sazh: {
    name: 'Sazh',
    primary: { COM: 3, RAV: 1, SYN: 2 },
    use: 'Use early offensive buffs and elemental weapon buffs to support the party. When you need Protect and Shell earlier, bring Hope instead of waiting for Sazh to learn them.',
    abilities: [
      { stage: 1, role: 'RAV', ability: 'Aero', why: 'Learn it before the Lake Bresha winged mech, which is weak to Wind.' },
      { stage: 2, role: 'SYN', ability: 'Bravery / Faith / Vigilance', why: 'Useful in the early two-person pair without a Commando.' },
      { stage: 3, role: 'COM', ability: 'Blitz', why: 'Buy after Dreadnought. Use it against grouped targets or large targets that occupy several hit positions.' },
      { stage: 4, role: 'SYN', ability: 'Enthunder / Enwater', why: 'Pick the correct element for the current Sunleth twin.' },
      { stage: 5, role: 'SYN', ability: 'Enfrost', why: 'Adds Ice to suitable attacks, useful in the Nautilus trial.' },
      { stage: 6, role: 'SYN', ability: 'Haste / Enfire', why: 'Stage 6 Haste is available in Nautilus, not Sunleth.' },
      { stage: 9, role: 'SYN', ability: 'Protect / Shell', why: 'Later option for defense as well as speed. Barfire and Barfrost arrive earlier at Stage 7.' },
      { stage: 9, role: 'RAV', ability: 'Cold Blood', why: 'Manually use it as leader to raise chain on a staggered enemy.' },
    ],
    weapons: [
      { weapon: 'Deneb Duellers', treasureId: 'sazh-deneb-duellers', source: 'Ch. 3 · Encased in Crystal', why: 'The early Magic option for a Sazh who can only use Ravager.' },
      { weapon: 'Spica Defenders', treasureId: 'sazh-spica-defenders', source: 'Ch. 8 · The Mall', why: 'Augment Maintenance lengthens offensive buffs such as Haste and En-spells.' },
      { weapon: 'Procyons', treasureId: 'sazh-procyons', source: 'Ch. 6 · Sun-dappled Trail', why: 'Stagger Maintenance helps if Sazh lands the stagger. Its promotion costs Dark Matter; do not buy it just to clear the story.' },
    ],
  },
  snow: {
    name: 'Snow',
    primary: { COM: 1, RAV: 1, SEN: 1 },
    use: 'A high-HP Sentinel for absorbing the next big hit. Shift back to offense in a safe window instead of staying in guard against weak enemies.',
    abilities: [
      { stage: 1, role: 'SEN', ability: 'Provoke / Steelguard', why: 'Provoke draws attention in a party. Manually queue Steelguard in Snow’s solo trial; there is nobody else to protect.' },
      { stage: 5, role: 'COM', ability: 'Launch', why: 'Turns Stagger into a window where a susceptible target cannot retaliate.' },
      { stage: 6, role: 'SEN', ability: 'Mediguard / Challenge', why: 'Options for recovery and threat control once these nodes are bought.' },
      { stage: 5, role: 'SAB', ability: 'Daze', why: 'Secondary role: only after the Chapter 10 gate. Use when you need time to heal or buff.' },
      { stage: 9, role: 'COM', ability: 'Sovereign Fist', why: 'Ends Stagger. Save it for the end of the damage window instead of using it as soon as the target breaks.' },
    ],
    weapons: [
      { weapon: 'Power Circle', treasureId: 'snow-power-circle', source: 'Ch. 1 · 3-N', why: 'Take it before the party switch. Better physical damage while you have no spells.' },
      { weapon: 'Paladin', treasureId: 'snow-paladin', source: 'Ch. 7 · Pedestrian Terraces', why: 'Improved Guard for tanking. Promotion to Winged Saint improves that passive.' },
      { weapon: 'Feymark', treasureId: 'snow-feymark', source: 'Ch. 10 · The Synthrona', why: 'Magic specialization at the cost of physical damage. Not a default choice for Commando.' },
    ],
  },
  hope: {
    name: 'Hope',
    primary: { RAV: 1, SYN: 1, MED: 1 },
    use: 'Protect and Shell cover dangerous phases; Magic helps both damage and healing. When Hope leads in the Whitewood, give him spare HP gear before buffing everyone else.',
    abilities: [
      { stage: 1, role: 'SYN', ability: 'Protect', why: 'Start with this for physical threats once Hope’s first role-based party is playable.' },
      { stage: 2, role: 'SYN', ability: 'Shell', why: 'Open the Synergist tree before Lightning’s trial to learn the magical defense buff.' },
      { stage: 3, role: 'RAV', ability: 'Fira', why: 'Use against clustered Crawlers in Site K.' },
      { stage: 5, role: 'MED', ability: 'Cura / Esuna', why: 'Recover from group damage and remove ailments from key allies.' },
      { stage: 6, role: 'SYN', ability: 'Veil', why: 'Helps resist harmful statuses; not available in the Whitewood.' },
      { stage: 8, role: 'MED', ability: 'Raise / Curasa', why: 'Recovery options for longer fights, including Gran Pulse.' },
      { stage: 8, role: 'SYN', ability: 'ATB Level', why: 'Buy the +1 ATB node. His trial’s Eidolith supplies a separate segment.' },
      { stage: 9, role: 'SYN', ability: 'Haste', why: 'Learn after the Chapter 11 bridge boss, not before it.' },
    ],
    weapons: [
      { weapon: 'Ninurta', treasureId: 'hope-ninurta', source: 'Ch. 4 · The Vile Peaks', why: 'An early balanced option while his party is fixed.' },
      { weapon: 'Hawkeye', treasureId: 'hope-hawkeye', source: 'Ch. 5 · Research Corridor', why: 'Magic for Ravager and Medic. Eagletalon retains the Magic focus.' },
      { weapon: 'Otshirvani', treasureId: 'hope-otshirvani', source: 'Ch. 12 · Expressway', why: 'Siphon Boost helps ATB recovery from Siphon abilities, not from casting buffs.' },
    ],
  },
  vanille: {
    name: 'Vanille',
    primary: { RAV: 1, SAB: 2, MED: 1 },
    use: 'The early heal-and-debuff option. Open with the debuffs the target permits, then let the party attack; retreat to Medic before incoming damage overwhelms the lead.',
    abilities: [
      { stage: 2, role: 'SAB', ability: 'Deprotect / Deshell', why: 'Apply before attacking the Chapter 4 walker and reapply after Steam Clean. Deprotect helps physical damage; Deshell helps magic.' },
      { stage: 4, role: 'MED', ability: 'Cura / Esuna', why: 'Sustains the Sunleth pair after the Whitewood victory.' },
      { stage: 4, role: 'SAB', ability: 'Poison', why: 'Buy before the Sunleth twins. It wears down vulnerable high-HP targets while you defend or heal.' },
      { stage: 5, role: 'SAB', ability: 'Imperil', why: 'Learn after the Sunleth fight. Weakens elemental defenses for an elemental team.' },
      { stage: 6, role: 'SAB', ability: 'Dispel', why: 'Remove eligible buffs before building the next chain.' },
      { stage: 6, role: 'MED', ability: 'Raise', why: 'Revive a fallen teammate. A leader KO still ends the fight.' },
      { stage: 9, role: 'SAB', ability: 'Death', why: 'Chance-based KO on susceptible targets only. Optional approach to Mission 55 and Adamantoise; it is not an unlock requirement.' },
    ],
    weapons: [
      { weapon: 'Pearlwing Staff', treasureId: 'vanille-pearlwing-staff', source: 'Ch. 3 · The Waters Stilled', why: 'Early Magic for healing and spell damage.' },
      { weapon: 'Belladonna Wand', treasureId: 'vanille-belladonna-wand', source: 'Ch. 6 · Sun-dappled Trail', why: 'Improved Debuffing for applicable ailments. Upgrade with Uraninite at ★ for Malboro Wand; neither passive directly boosts Death’s KO.' },
      { weapon: 'Mistilteinn', treasureId: 'vanille-mistilteinn', source: 'Ch. 12 · Grand Foyer', why: 'An alternate line for the optional Tier 3 catalyst recycle. Keep the Malboro Wand you still use.' },
    ],
  },
  fang: {
    name: 'Fang',
    primary: { COM: 5, SEN: 5, SAB: 5 },
    use: 'Use physical damage in offensive shifts, guard the party through bursts, and open with Slow when it works. Her Saboteur does not learn Poison.',
    abilities: [
      { stage: 5, role: 'COM', ability: 'Launch', why: 'Spend CP on the Chapter 7 debut for stagger control if you need it.' },
      { stage: 5, role: 'SEN', ability: 'Provoke / Mediguard', why: 'Guard the two-person party; do not look for Steelguard yet.' },
      { stage: 5, role: 'SAB', ability: 'Slow / Slowga', why: 'Control dangerous foes when they are susceptible.' },
      { stage: 6, role: 'SEN', ability: 'Steelguard', why: 'Available after Palumpolum for stronger incoming hits.' },
      { stage: 6, role: 'SAB', ability: 'Dispel / Curse', why: 'Available in the flagship setup. Defense debuffs are not in Fang’s tree yet.' },
      { stage: 8, role: 'SAB', ability: 'Deprotect / Deshell', why: 'Buy after the Ark mid-boss for physical or magic-focused teams.' },
      { stage: 8, role: 'SYN', ability: 'Haste', why: 'Secondary role. Bravera and Faithra are earlier reachable nodes after Role Development.' },
      { stage: 9, role: 'SAB', ability: 'Imperil', why: 'Use with an elemental team or before attacking a toppled turtle.' },
      { stage: 9, role: 'COM', ability: 'Highwind', why: 'Manual finisher that spends Stagger. Use when the hit can finish the target or the damage window is about to end.' },
    ],
    weapons: [
      { weapon: 'Bladed Lance', treasureId: 'fang-bladed-lance', source: 'Ch. 7 · Starting weapon', why: 'Balanced for the fixed pair. You do not need to upgrade it to finish Palumpolum.' },
      { weapon: 'Pandoran Spear', treasureId: 'fang-pandoran-spear', source: 'Ch. 9 · Crew Corridors', why: 'Improved Debilitation for effects like Slow and Curse, not Deprotect, Deshell, or Imperil.' },
      { weapon: 'Taming Pole', treasureId: 'fang-taming-pole', source: 'Ch. 11 · Rust-eaten Bridge', why: 'Strong overall stats. Stagger Lock means another character must land the hit that triggers Stagger.' },
      { weapon: 'Dragoon Lance', treasureId: 'fang-dragoon-lance', source: 'Gilgamesh, Inc. · Mission 46', why: 'Physical specialization with reduced magic damage. Its maxed Tier 3 can be recycled; the Taming Pole line cannot be used for that catalyst return.' },
    ],
  },
};

export function canPlanRole(character: CharacterId, role: RoleCode, point: PartyPlanningPoint): boolean {
  const stage = CHARACTER_BUILDS[character].primary[role];
  return stage === undefined ? point.secondary : point.stage >= stage;
}
