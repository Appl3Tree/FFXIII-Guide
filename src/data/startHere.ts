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
    title: 'Play along at your own pace',
    summary: 'Open the chapter you’re playing. If you get lost, open Map in the game menu and match the area name to the walkthrough. Read ahead before a big fight or a point of no return, and check off each item as you collect it.',
    bullets: [
      'Rotate through a few Save Station slots as you go, especially before one-way lifts, party splits, and one-shot challenges. Having a safety save takes all the stress out of missables.',
      'Tap Bookmark on any area to save your place. You can open the details beside an enemy or reward without leaving the walkthrough.',
      'Spoilers: Hidden stays on by default so late-game names stay tucked away, and you can still peek at any individual title without turning off spoiler protection for the rest of the guide.',
    ],
  },
  {
    id: 'sh-treasure-hunter',
    badge: 'Treasure Hunter',
    title: 'Keep the weapons and accessories you find',
    summary: 'For Treasure Hunter, you need to have owned every weapon and accessory at least once. You don’t have to carry them all at the same time.',
    bullets: [
      'Don’t sell any weapon or accessory you find, even if you don’t plan to equip it. The walkthrough will tell you which pieces are especially hard to replace.',
      'If you need Gil, sell items the game says “can be sold for a premium,” such as Credit Chips.',
      'When you check off a weapon or accessory in the walkthrough, the guide also checks it off in Treasure Hunter.',
    ],
  },
  {
    id: 'sh-intel-math',
    badge: 'Bestiary',
    title: 'Seeing an enemy isn’t the same as completing its Bestiary entry',
    summary: 'Look for the white checkmark next to a foe in Datalog → Enemy Intel to be sure it’s finished — early fights can add an enemy’s name without giving you the full entry.',
    bullets: [
      'In the opening chapters, defeat the enemies the route points out. Waiting for more turns doesn’t fill the entry, and some entries need wins in more than one encounter.',
      'If a battle can’t be replayed, the route tells you when to act. Check your Datalog before you leave an area for good.',
    ],
  },
  {
    id: 'sh-combat-roles',
    badge: 'Combat',
    title: 'Keep your leader on their feet',
    summary: 'Your party loses if the character you control is knocked out. Use a Potion to heal the whole party before anyone is in danger.',
    bullets: [
      'Give your leader an HP-boosting Bangle when you find one.',
      'The walkthrough calls out party changes. Take off any shared accessories you need for the next group before you move on.',
    ],
  },
  {
    id: 'sh-upgrades',
    badge: 'If you get stuck',
    title: 'Try a different approach before spending Gil',
    summary: 'The free weapons you find are enough for the early chapters. If a boss keeps beating you, check the walkthrough for when to attack and when to heal.',
    bullets: [
      'If you’re losing to one big hit, use an HP-boosting accessory. If you’re running out of healing, try using a Potion sooner rather than waiting until your HP is almost gone.',
      'If you missed a pickup or a one-time fight, go back while you can. Reload a separate save only if the area has already closed.',
    ],
  },
];
