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
    summary: 'Follow the chapter you’re in and match the area name to Menu → Map whenever you need your bearings. Skim ahead before major fights or one-way cutoffs, and check things off as you pick them up in-game.',
    bullets: [
      'Rotate through a few Save Station slots as you go, especially before one-way lifts, party splits, and one-shot challenges. Having a safety save takes all the stress out of missables.',
      'Tap Bookmark on any area to save your spot between sessions, and open any enemy, gear, mission, Analect, trophy, or role panel right inside the walkthrough without leaving your place.',
      'Spoilers: Hidden stays on by default so late-game names stay tucked away, and you can still peek at any individual title without turning off spoiler protection for the rest of the guide.',
    ],
  },
  {
    id: 'sh-treasure-hunter',
    badge: 'Treasure Hunter',
    title: 'Hold onto finite gear and your last path into each upgrade line',
    summary: 'Treasure Hunter tracks every weapon and accessory that has ever touched your inventory. You never need to hold every form at the same time — you just need to keep a way into every form you haven’t owned yet.',
    bullets: [
      'Never sell or dismantle your last elemental Ring or Charm, and double-check unique accessories before parting with them so you don’t accidentally cut off an upgrade or dismantle chain.',
      'When you need Gil early, stick to components the game labels “can be sold for a premium” — like Credit Chips — instead of selling your only copy of a weapon or accessory.',
      'Checking off a gear sphere along the walkthrough automatically logs that item in Treasure Hunter too, so you won’t have to hunt it down twice.',
    ],
  },
  {
    id: 'sh-intel-math',
    badge: 'Bestiary',
    title: 'Seeing an enemy isn’t the same as completing its Bestiary entry',
    summary: 'Look for the white checkmark next to a foe in Datalog → Enemy Intel to be sure it’s finished — early fights can add an enemy’s name without giving you the full entry.',
    bullets: [
      'You won’t have Libra in Chapters 1–2, so just defeat the enemies the route points out. Waiting around for extra turns won’t finish an entry, and a few early foes need kills across more than one visit.',
      'Starting in Chapter 3, use Techniques → Libra on a living target to uncover its weaknesses and fill out the Bestiary. A single cast doesn’t always finish an entry, so toss a Librascope whenever you want a guaranteed full scan of everyone on the field.',
      'If an enemy summons reinforcements, hold your Librascope until the summoned target actually spawns, and confirm the white checkmark before ending a one-time fight.',
    ],
  },
  {
    id: 'sh-combat-roles',
    badge: 'Combat',
    title: 'Build your deck for the party in front of you',
    summary: 'Through Chapters 1–2, standard Attacks and party-wide Potions handle almost everything. Once Paradigms open in Chapter 3, keep both a chain-building setup and a quick recovery setup ready before trouble starts.',
    bullets: [
      'If your party leader falls, the battle ends immediately. Pass your best spare HP gear to whoever is fragile in the lead, and unequip shared pieces when the route flags an upcoming party handoff.',
      'Commandos slow down Chain Gauge drain while Ravagers push the percentage up. Shift to a Medic or Sentinel before a heavy attack lands instead of scrambling once your leader is already in the red.',
      'Check the party order and CP notes beside upcoming battles. Opening a new Crystarium stage raises your cap, but you still have to spend CP to buy the nodes — and each split party brings its own mix of roles.',
    ],
  },
  {
    id: 'sh-upgrades',
    badge: 'Upgrading & pacing',
    title: 'Upgrade for the hurdle right in front of you',
    summary: 'If a story boss stops you cold, check your Paradigms, unspent CP, and HP or elemental-resistance gear before grinding or upgrading everything. Free weapons carry you comfortably through the early chapters.',
    bullets: [
      'When you do upgrade, feed organic components first to build your EXP multiplier, then spend your mechanical components in one batch while that bonus is active. Glance at the next catalyst before committing rare materials.',
      'Always save before testing a dismantle recipe — a maxed ultimate Tier 3 weapon can yield a rare catalyst that its maxed Tier 2 version won’t.',
      'If a five-star mission run comes up short, pay attention to the target time alongside your damage. You earn the Gold Watch on any first clear of Mission 64, so save your five-star mission sweep until you have it.',
    ],
  },
];
