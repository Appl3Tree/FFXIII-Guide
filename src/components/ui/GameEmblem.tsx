import { useId } from 'react';

interface GameEmblemProps {
  variant?: 'hero' | 'crest';
  className?: string;
}

function CocoonCrest({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 32 32" fill="none" className={className}>
      <ellipse cx="14.5" cy="11.5" rx="13" ry="4.75" transform="rotate(-22 14.5 11.5)" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="14.5" cy="11.5" r="7.65" fill="currentColor" fillOpacity=".13" stroke="currentColor" strokeWidth="1.25" />
      <path d="m14.5 5.8 3.1 5.7-3.1 4.6-3.1-4.6zM14.5 5.8v10.3" stroke="currentColor" strokeWidth=".9" strokeLinejoin="round" />
      <path d="m6.7 28 8.3-2.1 4.5-3.3-2.2-2.3 5.2 1.3 2 4.2 5.2 2.3-9.5 1.7z" fill="currentColor" fillOpacity=".24" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="m19.5 22.6 3-1 2 4.2-4.3 4M15 25.9l5.2 3.9" stroke="currentColor" strokeWidth=".95" strokeLinejoin="round" />
    </svg>
  );
}

// Original title art: the hanging shell and its orbit above an ascending crystal arch.
function CocoonHero({ className }: { className?: string }) {
  const id = useId().replaceAll(':', '');
  const aura = `cocoon-aura-${id}`;
  const shell = `cocoon-shell-${id}`;
  const rim = `cocoon-rim-${id}`;
  const pillar = `pulse-pillar-${id}`;
  const facets = `cocoon-facets-${id}`;

  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 640 308" fill="none" className={className}>
      <defs>
        <radialGradient id={aura} gradientUnits="userSpaceOnUse" cx="303" cy="109" r="145">
          <stop stopColor="var(--emblem-azure)" stopOpacity=".34" />
          <stop offset="65%" stopColor="var(--emblem-azure)" stopOpacity=".12" />
          <stop offset="100%" stopColor="var(--emblem-azure)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={shell} gradientUnits="userSpaceOnUse" cx="267" cy="69" r="129">
          <stop stopColor="var(--emblem-pearl)" stopOpacity=".72" />
          <stop offset="55%" stopColor="var(--emblem-azure)" stopOpacity=".16" />
          <stop offset="100%" stopColor="var(--emblem-violet)" stopOpacity=".55" />
        </radialGradient>
        <linearGradient id={rim} gradientUnits="userSpaceOnUse" x1="220" y1="62" x2="376" y2="157">
          <stop stopColor="var(--emblem-violet)" />
          <stop offset="45%" stopColor="var(--emblem-line)" />
          <stop offset="71%" stopColor="var(--emblem-glint)" />
          <stop offset="100%" stopColor="var(--emblem-violet)" />
        </linearGradient>
        <linearGradient id={pillar} gradientUnits="userSpaceOnUse" x1="296" y1="287" x2="357" y2="196">
          <stop stopColor="var(--emblem-violet)" stopOpacity=".28" />
          <stop offset="62%" stopColor="var(--emblem-azure)" stopOpacity=".5" />
          <stop offset="100%" stopColor="var(--emblem-pearl)" stopOpacity=".9" />
        </linearGradient>
        <clipPath id={facets}>
          <circle cx="299" cy="109" r="81" />
        </clipPath>
      </defs>

      <circle cx="303" cy="109" r="145" fill={`url(#${aura})`} />
      <g stroke="var(--emblem-line)" strokeWidth=".85">
        <path d="M126 143c-12-38 76-86 171-113s182-25 200 4M137 169c36 30 167 9 238-16 79-28 121-58 133-88" opacity=".33" />
        <path d="M154 208c39 23 140 11 217-17s126-62 140-87M167 84c31-35 102-63 162-73" opacity=".33" strokeDasharray="2 4" />
        <ellipse cx="299" cy="109" rx="152" ry="52" transform="rotate(-21 299 109)" opacity=".6" />
        <ellipse cx="299" cy="109" rx="122" ry="62" transform="rotate(24 299 109)" opacity=".28" />
        <path d="M58 150h72l17-17m340-26 14-14h81M82 155h38m398-57h37M89 192h36l16-9m317 12 16 9h71" opacity=".33" />
        <path d="M188 55v14m-7-7h14m267 8v12m-6-6h12M169 184v10m-5-5h10m299-49v8m-4-4h8M243 216v10m-5-5h10" opacity=".75" />
      </g>
      <path d="m145 131 3 2-3 2-3-2zm341-26 3 2-3 2-3-2zM422 34l4 6-4 6-4-6zm-234 120 3 5-3 5-3-5z" fill="var(--emblem-glint)" opacity=".78" />
      <path d="M223 34h2m221 104h2m-327-27h3m389 42h2m-80 44h2m-227 40h2" stroke="var(--emblem-line)" strokeWidth="1.6" strokeLinecap="round" />

      {/* Translucent shell: refracting planes over a fine latitude lattice. */}
      <circle cx="299" cy="109" r="81" fill={`url(#${shell})`} stroke={`url(#${rim})`} strokeWidth="1.75" />
      <g clipPath={`url(#${facets})`}>
        <path d="m233 59 46 6 22-46-64 20zm46 6 52 9-30-55zm-46-6 4 56-36-20zm4 56 42-50-4 55-27 45zm94-41 51 12-13 51-37-21zm1 42 37 21-70 54 39-45z" fill="var(--emblem-azure)" fillOpacity=".23" />
        <path d="m301 19 30 55 36-29zM233 59l46 6-42 50zm42 61 24 71-51-26zm57-4 37 21-31 9z" fill="var(--emblem-pearl)" fillOpacity=".47" />
        <path d="m279 65 52 9 1 42-57 4zm90 72 19 33-89 21zm-121 28 51 26-66 15z" fill="var(--emblem-violet)" fillOpacity=".24" />
        <g stroke="var(--emblem-line)" strokeWidth=".8" opacity=".69">
          <path d="m233 59 46 6 22-46 30 55 36-29m-166 50 36 20 42-50 52 9 51 12m-149-27 4 56 38 5 4-55m52 9 1 42 37 21 13-51m-145 29 11 50 27-45 57-4 6 30 31-9-70 54-24-71m-27 45 51 26 39-45" />
          <path d="M222 84q77 49 158-12M217 133q84 48 172-20M252 39q69 32 102 130M326 30q24 72-52 161" opacity=".47" />
        </g>
        <path d="m299 78 17 30-17 31-17-31z" fill="var(--emblem-pearl)" fillOpacity=".33" stroke="var(--emblem-glint)" strokeWidth="1.25" />
        <path d="m299 78 6 30-6 31-6-31zM282 108h34m-17-40v6m0 69v7m-27-42h6m42 0h6" stroke="var(--emblem-glint)" strokeWidth="1" />
        <path d="M228 85a75 75 0 0 1 94-49m30 118a73 73 0 0 1-86 21" stroke="var(--emblem-pearl)" strokeWidth="2.3" opacity=".86" strokeLinecap="round" />
      </g>
      <path d="M147 109a152 52 0 0 0 304 0" transform="rotate(-21 299 109)" stroke={`url(#${rim})`} strokeWidth="1.35" />
      <path d="m388 127 4 5-4 5-4-5zM214 133l3 4-3 4-3-4z" fill="var(--emblem-glint)" />

      {/* Gran Pulse: the hooked pillar bends up toward the suspended shell. */}
      <ellipse cx="337" cy="272" rx="156" ry="19" stroke="var(--emblem-line)" opacity=".25" />
      <path d="m107 275 47-11 23 2 54-10 28 3m155 1 30-5 48 10 31-2 33 9" stroke="var(--emblem-line)" opacity=".31" />
      <path d="m276 280-31-23-16-26 31 21 35 20zm88 4 30-30 12-34 10 27-11 29 21 8zm-84 1-23-11-14-6-38 10 36 9z" fill={`url(#${pillar})`} stroke="var(--emblem-line)" strokeWidth="1" strokeLinejoin="round" opacity=".65" />
      <path d="m233 280 39-13 37-7 31-19 10-20-7-13-20-9 17-1 23 11 18 23-4 21 30 14 42 14-58 10-47 9-55-8z" fill={`url(#${pillar})`} stroke={`url(#${rim})`} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="m323 199 17-1 23 11-13 12-7-13zm27 22 13-12 18 23-25 8-16 1zm-10 20 16-1-20 27-27-7zm-68 26 37-7 27 7-47 25-56-12zm105-14 30 14 42 14-58 10-25-24z" fill="var(--emblem-pearl)" fillOpacity=".33" />
      <path d="m340 241 16-1 25-8-4 21-11 14-30 0zm-51 51 47-25 30 0-22 33zm55 8 22-33 25 24z" fill="var(--emblem-violet)" fillOpacity=".29" />
      <path d="m323 199 29 9 14 15-10 17-20 27-47 25m61-71 13-12m-54 51 27 7 30 0 15-35m-25 8-12 60m22-33 41 0m-16 24-25-24m-94 0 17 25m117-72-7 38" stroke="var(--emblem-line)" strokeWidth=".9" strokeLinejoin="round" opacity=".86" />
      <path d="m273 271 39-10 28-20 10-20-7-13-20-9m39 70 25 16 39-4" stroke="var(--emblem-pearl)" strokeWidth="1.7" strokeLinecap="round" opacity=".85" />
      <path d="m318 192 3 4-3 4-3-4zm78 24 3 4-3 4-3-4zm-155 7 2 3-2 3-2-3z" fill="var(--emblem-glint)" opacity=".82" />
    </svg>
  );
}

export function GameEmblem({ variant = 'hero', className }: GameEmblemProps) {
  return variant === 'crest' ? <CocoonCrest className={className} /> : <CocoonHero className={className} />;
}
