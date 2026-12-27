interface StartHereCard {
  id: string;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
}

export const START_HERE_CARDS: readonly StartHereCard[] = [
  {
    id: 'sh-how-to-use',
    badge: 'Getting started',
    title: 'Read alongside the game',
    summary: 'Open the chapter you are playing. Match the area name to Menu → Map if you lose your place. Read a fight or a cutoff before crossing its trigger, and check items only after doing them in the game.',
    bullets: [
      'At the first Save Station, use a new slot. Keep separate saves before one-way lifts, party changes, and one-run challenges. The browser’s progress does not change your game save.',
      'Save place marks the current area without changing its checkboxes. If you open a gear or mission reference from a step, Back to your route takes you to the same spot.',
      'Spoiler-Safe is on by default. You can reveal a story title without turning off protection for the rest of the guide.',
    ],
  },
  {
    id: 'sh-treasure-hunter',
    badge: 'Equipment collection',
    title: 'Keep your equipment and the last route into each upgrade family',
    summary: 'Treasure Hunter records weapons and accessories that have passed through your inventory. You do not need to carry every form at once. You do need a route into every form you have not held.',
    bullets: [
      'Do not sell or dismantle your last elemental Ring or Charm. Keep unique accessories unless you have checked what their upgrades or dismantling yield. Do not treat a loot checklist as permission to sell.',
      'If you need money early, sell components the game marks “can be sold for a premium,” such as Credit Chips, not your only copy of a piece of gear.',
      'A sphere check records that specific pickup. When the row says it also records the gear, it marks the same form as held in Treasure Hunter. Unchecking the sphere does not erase your separate gear history.',
    ],
  },
  {
    id: 'sh-intel-math',
    badge: 'Enemy Intel',
    title: 'A Datalog entry is not the same as a completed entry',
    summary: 'The white checkmark in Datalog → Enemy Intel is the confirmation. Early fights can show a name without giving you a complete entry.',
    bullets: [
      'Chapters 1–2 have no Libra. Defeat the enemies the route calls out; waiting for a foe to take turns does not complete its row. Some checks need encounters from more than one visit.',
      'From Chapter 3, use Techniques → Libra on a living target to reveal weaknesses and add Intel. Do not assume one cast fills the entry. Use a Librascope when you need a guaranteed full scan of every enemy currently on the field.',
      'For an enemy that summons another target, wait for the new target before using the Librascope. Check the result before ending a one-time fight.',
    ],
  },
  {
    id: 'sh-combat-roles',
    badge: 'Combat',
    title: 'Set up for the party you have now',
    summary: 'Until Chapter 3, normal Attacks and party-wide Potions cover most fights. After Paradigms open, put a chain-building setup and a recovery setup in the deck before you need them.',
    bullets: [
      'The leader’s KO ends the fight. On early routes, move your best free HP gear to a fragile leader; do not leave an essential accessory on a character about to leave when the route gives you a handoff window.',
      'A Commando keeps a target’s chain from draining quickly; Ravagers build the percentage. Shift to a Medic or Sentinel before a dangerous attack lands, not when the leader is already nearly down.',
      'Use the party order and CP priorities beside the next fight. A stage cap does not buy a node for you, and the roles on one team’s deck do not always exist on the next team.',
    ],
  },
  {
    id: 'sh-upgrades',
    badge: 'Spending',
    title: 'Spend for the problem in front of you',
    summary: 'If you are stuck in the story, check role setup, CP spending, and HP or resistance gear before grinding or upgrading everything. Free weapons usually cover the early route.',
    bullets: [
      'When upgrading, build the EXP bonus with organic components; put the mechanical EXP into one batch while the bonus is active. Read the weapon’s next catalyst before committing materials.',
      'Save before testing a dismantling recipe. An item that yields a catalyst at max ultimate tier need not yield it at max Tier 2.',
      'For a failed five-star run, look at the target time as well as damage. Gold Watch can be earned on any first clear of Mission 64; save the all-missions five-star sweep for after you have it.',
    ],
  },
];
