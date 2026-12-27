import type { RoleCode } from '../types/guide';

// English in-game names depend on the roles present, not their ordering in the party.
const PARADIGM_NAMES: Readonly<Record<string, string>> = {
  COM: 'Commando', RAV: 'Ravager', SEN: 'Sentinel', SAB: 'Saboteur', SYN: 'Synergist', MED: 'Medic',
  'COM/COM': 'Double Trouble', 'COM/RAV': 'Slash & Burn', 'COM/SEN': 'Misdirection', 'COM/SAB': 'Divide & Conquer',
  'COM/SYN': 'Supersoldier', 'COM/MED': 'War & Peace',
  'RAV/RAV': 'Dualcasting', 'RAV/SEN': 'Arcane Defense', 'RAV/SAB': 'Undermine', 'RAV/SYN': 'Archmage', 'MED/RAV': 'Yin & Yang',
  'SEN/SEN': 'Twin Shields', 'SAB/SEN': 'Stumbling Block', 'SEN/SYN': 'Building Block', 'MED/SEN': 'Lifeguard',
  'SAB/SAB': 'Havoc', 'SAB/SYN': 'Tide Turner', 'MED/SAB': 'Sap & Salve', 'SYN/SYN': 'Rally', 'MED/SYN': 'Symbiosis', 'MED/MED': 'Double Dose',
  'COM/COM/COM': 'Cerberus', 'COM/COM/RAV': 'Aggression', 'COM/COM/SEN': 'Offensive Screen', 'COM/COM/SAB': 'Devastation',
  'COM/COM/SYN': 'Strike Team', 'COM/COM/MED': 'Tireless Charge',
  'COM/RAV/RAV': 'Relentless Assault', 'COM/RAV/SEN': 'Delta Attack', 'COM/RAV/SAB': 'Ruthless', 'COM/RAV/SYN': 'Decimation', 'COM/MED/RAV': 'Diversity',
  'COM/SEN/SEN': 'Guarded Assault', 'COM/SAB/SEN': 'Dirty Fighting', 'COM/SEN/SYN': 'Strategic Warfare', 'COM/MED/SEN': 'Solidarity',
  'COM/SAB/SAB': 'Exploitation', 'COM/SAB/SYN': 'Bully', 'COM/MED/SAB': 'Scouting Party',
  'COM/SYN/SYN': 'All for One', 'COM/MED/SYN': 'Hero’s Charge', 'COM/MED/MED': 'Discretion',
  'RAV/RAV/RAV': 'Tri-disaster', 'RAV/RAV/SEN': 'Mystic Tower', 'RAV/RAV/SAB': 'Smart Bomb', 'RAV/RAV/SYN': 'Malevolence', 'MED/RAV/RAV': 'Thaumaturgy',
  'RAV/SEN/SEN': 'Patient Probing', 'RAV/SAB/SEN': 'Matador', 'RAV/SEN/SYN': 'Riot Shield', 'MED/RAV/SEN': 'Entourage',
  'RAV/SAB/SAB': 'Assassination', 'RAV/SAB/SYN': 'Guerilla', 'MED/RAV/SAB': 'Variety',
  'RAV/SYN/SYN': 'Supernatural', 'MED/RAV/SYN': 'Coordination', 'MED/MED/RAV': 'Perpetual Magic',
  'SEN/SEN/SEN': 'Tortoise', 'SAB/SEN/SEN': 'Overcaution', 'SEN/SEN/SYN': 'Conservation', 'MED/SEN/SEN': 'Consolidation',
  'SAB/SAB/SEN': 'Countermeasure', 'SAB/SEN/SYN': 'Premeditation', 'MED/SAB/SEN': 'Attrition',
  'SEN/SYN/SYN': 'Prudent Planning', 'MED/SEN/SYN': 'Protection', 'MED/MED/SEN': 'Combat Clinic',
  'SAB/SAB/SAB': 'Infiltration', 'SAB/SAB/SYN': 'Espionage', 'MED/SAB/SAB': 'Safe Subversion',
  'SAB/SYN/SYN': 'Superiority', 'MED/SAB/SYN': 'Evened Odds', 'MED/MED/SAB': 'Perseverance',
  'SYN/SYN/SYN': 'Rapid Growth', 'MED/SYN/SYN': 'Recuperation', 'MED/MED/SYN': 'Convalescence', 'MED/MED/MED': 'Salvation',
};

export function paradigmName(roles: readonly RoleCode[]): string | undefined {
  return PARADIGM_NAMES[[...roles].sort().join('/')];
}
