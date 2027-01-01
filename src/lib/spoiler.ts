const SPOILER_REPLACEMENTS: Readonly<Record<string, string>> = {
  bhakti: 'the Ch. 11 village robot', oerba: 'Ch. 11 Terminus Village',
  vercingetorix: 'Mission 64 Superboss', 'attacus, the soulless': 'Secret Final Trial (Mission 51)', attacus: 'Mission 51 Secret Mark',
  'shaolong gui': 'Post-Circle Rare Oretoise', 'long gui': 'Post-Circle Super-Oretoise',
  'tiamat eliminator': 'Ch. 13 Tesseract Gatekeeper', tiamat: 'Ch. 13 Tesseract Gatekeeper', wladislaus: 'Tesseract Knight Mini-Boss',
  anima: 'Ch. 2 Sanctum Core', brynhildr: 'Sazh’s Eidolon',
  "orphan's cradle": 'Chapter 13 Final Area', 'orphan’s cradle': 'Chapter 13 Final Area', orphan: 'Final Story Boss',
  barthandelus: 'Major Story Commander', bahamut: 'Fang’s Eidolon', proudclad: 'Ch. 12 Armored Frame',
  'cid raines': 'Ch. 10 Mid-Boss', dahaka: 'Tower Apex Guardian',
  'shiva sisters': 'Snow’s Eidolon', shiva: 'Snow’s Eidolon', nix: 'Snow’s trial attacker', stiria: 'Snow’s trial healer',
  odin: 'Lightning’s Eidolon', alexander: 'Hope’s Eidolon', hecatoncheir: 'Vanille’s Eidolon',
  'garuda interceptor': 'Ch. 3 Winged Mech', 'march of the dreadnought': 'Pulse Armament sequence', dreadnought: 'Ch. 4 Heavy Walker',
  'aster protoflorian': 'Ch. 5 Bio-Specimen', enki: 'the water twin', enlil: 'the lightning twin',
  'ushumgal subjugator': 'Pursuit Armature', 'havoc skytank': 'Ch. 7 Assault Airship',
  'kalavinka striker': 'Ch. 9 Weather Deck Striker', kalavinka: 'Ch. 9 Weather Deck Striker',
  'anavatapta warmech': 'Chapter 12 opening Warmech', jabberwocky: 'the larger Woodwraith', bandersnatch: 'the smaller Woodwraith',
  edenhall: 'the capital hall',
};
const PROTECTED_NAMES = new RegExp(`\\b(?:${Object.keys(SPOILER_REPLACEMENTS).join('|')})\\b`, 'gi');
const replacementFor = (name: string) => SPOILER_REPLACEMENTS[name.toLowerCase()]!;

const DUPLICATE_CHAPTER_PREFIX = /\b(Ch\.?\s*(\d+))(:\s*|\s+)(?:Ch\.?|Chapter)\s*\2\b\s*/gi;

export function redactSpoilers(text: string, spoilerSafe: boolean): string {
  if (!spoilerSafe) return text;
  return text
    .replace(PROTECTED_NAMES, replacementFor)
    .replace(DUPLICATE_CHAPTER_PREFIX, (_, prefix: string, _num: string, sep: string) =>
      sep.includes(':') ? `${prefix}: ` : `${prefix} `,
    );
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollElementIntoView(el: HTMLElement | null): void {
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  if (!el.hasAttribute('tabindex')) {
    el.setAttribute('tabindex', '-1');
  }
  el.focus({ preventScroll: true });
}
