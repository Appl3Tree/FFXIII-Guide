const SPOILER_REPLACEMENTS: readonly [RegExp, string][] = [
  [/\bBhakti\b/g, 'the Ch. 11 village robot'],
  [/\bOerba\b/g, 'Ch. 11 Terminus Village'],
  [/\bVercingetorix\b/g, 'Mission 64 Superboss'],
  [/\bAttacus, the Soulless\b/g, "Secret Final Trial (Mission 51)"],
  [/\bAttacus\b/g, 'Mission 51 Secret Mark'],
  [/\bShaolong Gui\b/g, 'Post-Circle Rare Oretoise'],
  [/\bLong Gui\b/g, 'Post-Circle Super-Oretoise'],
  [/\bTiamat Eliminator\b/g, 'Ch. 13 Tesseract Gatekeeper'],
  [/\bTiamat\b/g, 'Ch. 13 Tesseract Gatekeeper'],
  [/\bWladislaus\b/g, 'Tesseract Knight Mini-Boss'],
  [/\bAnima\b/g, 'Ch. 2 Sanctum Core'],
  [/\bBrynhildr\b/g, "Sazh's Eidolon"],
  [/\bOrphan[’']s Cradle\b/g, 'Chapter 13 Final Area'],
  [/\bOrphan\b/g, 'Final Story Boss'],
  [/\bBarthandelus\b/g, 'Major Story Commander'],
  [/\bBahamut\b/g, "Fang's Eidolon"],
  [/\bProudclad\b/g, 'Ch. 12 Armored Frame'],
  [/\bCid Raines\b/g, 'Ch. 10 Mid-Boss'],
  [/\bDahaka\b/g, 'Tower Apex Guardian'],
];

export function redactSpoilers(text: string, spoilerSafe: boolean): string {
  if (!spoilerSafe) return text;
  let out = text;
  for (const [pattern, replacement] of SPOILER_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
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
