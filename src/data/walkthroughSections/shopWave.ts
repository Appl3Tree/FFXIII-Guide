import type { WalkthroughBlock } from '../../types/guide';

export function shopWave(body: string, ...bullets: string[]): WalkthroughBlock {
  return { kind: 'callout', tone: 'shop', title: 'Retail Network Shop Wave Unlocks & Recommended Buys', body, bullets, fold: true };
}

export const GILGAMESH_WAVE = shopWave(
  'The first clear of Mission 46 (Zirnitra) opens Gilgamesh, Inc. at Save Stations, during Chapter 11 or on a return trip.',
  'Lightning: Organyx (280,000 Gil), Hauteclaire (20,000). Sazh: Rigels (19,000), Aldebarans (263,000), Pleiades Hi-Powers (22,000).',
  'Snow: Feymark (25,000), Sacrificial Circle (210,000), Unsetting Sun (21,000). Hope: Simurgh (21,200), Malphas (198,000), Alicanto (18,000).',
  'Vanille: Tigerclaw (300,000), Heavenly Axis (24,000). Fang: Dragoon Lance (230,000), Shamanic Spear (23,000), Taming Pole (27,000).',
  'Buy only missing base weapons for Treasure Hunter. Organyx, Aldebarans, Sacrificial Circle, Malphas, Tigerclaw and Dragoon Lance are shop-exclusive. Shamanic Spear is free in Chapter 13; buy an extra copy only if you want to dismantle its maxed ultimate without losing your equipped weapon.',
);

export const EDEN_PHARMACEUTICALS_WAVE = shopWave(
  'The second Chapter 12 armored-frame victory awards the Eden Pharmaceuticals pass. The stock is available from the end of Chapter 12 into Chapter 13.',
  'Librascope (10,000 Gil), Fortisol (12,000), Aegisol (12,000), Deceptisol (30,000). Neither Ethersol nor Elixir is sold here.',
  'Keep two Librascopes handy for the final gauntlet if you want manual Intel without spending TP. Save Gil on shrouds unless you need them for Mission 64, 5★ hunts, or a tough fight.',
);
