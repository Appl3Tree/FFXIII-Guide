interface ChapterSceneBannerProps {
  chapterId: string;
  eyebrow: string;
  caption: string;
  compact?: boolean;
}

type SceneTheme =
  | 'hanging-edge'
  | 'lake-bresha'
  | 'vile-peaks'
  | 'sunleth'
  | 'cocoon-city'
  | 'flagship'
  | 'fifth-ark'
  | 'gran-pulse'
  | 'final-approach';

function resolveScene(chapterId: string): SceneTheme {
  switch (chapterId) {
    case 'ch-01':
    case 'ch-02':
    case 'start-here':
      return 'hanging-edge';
    case 'ch-03':
      return 'lake-bresha';
    case 'ch-04':
      return 'vile-peaks';
    case 'ch-05':
    case 'ch-06':
      return 'sunleth';
    case 'ch-07':
    case 'ch-08':
      return 'cocoon-city';
    case 'ch-09':
      return 'flagship';
    case 'ch-10':
      return 'fifth-ark';
    case 'ch-11':
      return 'gran-pulse';
    default:
      return 'final-approach';
  }
}

function SceneArt({ scene }: { scene: SceneTheme }) {
  switch (scene) {
    case 'hanging-edge':
      return (
        <>
          <defs>
            <linearGradient id="sc-he-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0c1931" />
              <stop offset="55%" stopColor="#172b4d" />
              <stop offset="100%" stopColor="#262447" />
            </linearGradient>
            <radialGradient id="sc-he-sun" cx="76%" cy="28%" r="36%">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.9" />
              <stop offset="35%" stopColor="#5ec8f2" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0c1931" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-he-sky)" />
          <rect width="760" height="220" fill="url(#sc-he-sun)" />
          {/* Cocoon curved shell horizon */}
          <path d="M 0 185 Q 380 120 760 185 L 760 220 L 0 220 Z" fill="#091120" opacity="0.72" />
          {/* Inner Cocoon sun halo */}
          <circle cx="578" cy="62" r="24" fill="#eef8ff" opacity="0.92" />
          <circle cx="578" cy="62" r="42" stroke="#9be0fb" strokeWidth="0.9" opacity="0.35" fill="none" />
          {/* Suspended aerorail towers & cables */}
          <g stroke="#9be0fb" strokeOpacity="0.38" fill="none">
            <line x1="0" y1="142" x2="760" y2="122" strokeWidth="2.4" stroke="#cbd5e1" strokeOpacity="0.55" />
            <line x1="0" y1="149" x2="760" y2="129" strokeWidth="1" />
            <path d="M 145 220 L 165 60 L 185 220" strokeWidth="1.4" />
            <path d="M 410 220 L 426 78 L 442 220" strokeWidth="1.2" />
            <path d="M 165 64 Q 295 130 426 82" strokeWidth="0.9" opacity="0.5" />
            <path d="M 426 82 Q 590 122 760 94" strokeWidth="0.9" opacity="0.4" />
          </g>
          {/* Purge train silhouette */}
          <rect x="245" y="128" width="120" height="8" rx="2" fill="#e2e8f0" opacity="0.78" />
          <rect x="255" y="130" width="22" height="3" fill="#5ec8f2" />
          <rect x="285" y="130" width="22" height="3" fill="#5ec8f2" />
          <rect x="315" y="130" width="22" height="3" fill="#5ec8f2" />
          {/* Stars */}
          <g fill="#e0f2fe" opacity="0.65">
            <circle cx="88" cy="36" r="1.3" />
            <circle cx="212" cy="48" r="1" />
            <circle cx="328" cy="28" r="1.4" />
            <circle cx="484" cy="40" r="1.1" />
            <circle cx="668" cy="44" r="1.3" />
          </g>
        </>
      );

    case 'lake-bresha':
      return (
        <>
          <defs>
            <linearGradient id="sc-lb-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#081a2c" />
              <stop offset="55%" stopColor="#0e304c" />
              <stop offset="100%" stopColor="#1c2748" />
            </linearGradient>
            <linearGradient id="sc-lb-ice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#082036" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-lb-sky)" />
          {/* Distant crystal mist */}
          <ellipse cx="380" cy="170" rx="420" ry="60" fill="#7dd3fc" opacity="0.12" />
          {/* Frozen crystal wave crests */}
          <polygon points="0,220 95,126 170,152 248,74 332,148 410,118 492,62 586,144 676,98 760,156 760,220" fill="url(#sc-lb-ice)" />
          <polygon points="248,74 282,160 198,176" fill="#e0f2fe" opacity="0.22" />
          <polygon points="492,62 528,158 446,168" fill="#e0f2fe" opacity="0.26" />
          {/* Faceted crystal glint lines */}
          <g stroke="#e0f2fe" strokeOpacity="0.45" strokeWidth="1">
            <line x1="248" y1="74" x2="225" y2="195" />
            <line x1="492" y1="62" x2="478" y2="198" />
            <line x1="676" y1="98" x2="660" y2="205" />
          </g>
          {/* Floating ice motes */}
          <g fill="#bae6fd" opacity="0.7">
            <polygon points="145,52 148,57 145,62 142,57" />
            <polygon points="366,42 370,48 366,54 362,48" />
            <polygon points="612,56 615,61 612,66 609,61" />
          </g>
        </>
      );

    case 'vile-peaks':
      return (
        <>
          <defs>
            <linearGradient id="sc-vp-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b1523" />
              <stop offset="55%" stopColor="#2c1f2c" />
              <stop offset="100%" stopColor="#121826" />
            </linearGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-vp-sky)" />
          <circle cx="620" cy="68" r="56" fill="#f59e0b" opacity="0.14" />
          {/* Jagged salvage peaks & crane struts */}
          <polygon points="0,220 110,132 195,162 310,98 415,158 545,108 655,148 760,118 760,220" fill="#11131e" opacity="0.9" />
          <g stroke="#fbbf24" strokeOpacity="0.4" strokeWidth="1.4" fill="none">
            <line x1="215" y1="164" x2="262" y2="68" />
            <line x1="262" y1="68" x2="352" y2="86" />
            <line x1="510" y1="126" x2="548" y2="54" />
            <line x1="548" y1="54" x2="625" y2="74" />
          </g>
          <g fill="#fbbf24" opacity="0.65">
            <circle cx="178" cy="76" r="1.4" />
            <circle cx="388" cy="62" r="1.2" />
            <circle cx="468" cy="84" r="1.5" />
            <circle cx="680" cy="54" r="1.2" />
          </g>
        </>
      );

    case 'sunleth':
      return (
        <>
          <defs>
            <linearGradient id="sc-sl-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0a2426" />
              <stop offset="55%" stopColor="#113d3a" />
              <stop offset="100%" stopColor="#162840" />
            </linearGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-sl-sky)" />
          <radialGradient id="sc-sl-sun" cx="28%" cy="24%" r="44%">
            <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0a2426" stopOpacity="0" />
          </radialGradient>
          <rect width="760" height="220" fill="url(#sc-sl-sun)" />
          {/* Biodome glass ribs */}
          <g stroke="#6ee7b7" strokeOpacity="0.22" fill="none" strokeWidth="1.2">
            <path d="M 0 110 Q 380 -10 760 110" />
            <path d="M 110 220 Q 260 60 410 220" />
            <path d="M 350 220 Q 520 50 690 220" />
          </g>
          {/* Canopy hills & mist river */}
          <path d="M 0 164 Q 190 120 380 156 T 760 144 L 760 220 L 0 220 Z" fill="#071a1c" opacity="0.82" />
          <rect x="448" y="102" width="18" height="118" fill="#6ee7b7" opacity="0.24" />
          {/* Floating bioluminescent spores */}
          <g fill="#a7f3d0" opacity="0.75">
            <circle cx="152" cy="84" r="2" />
            <circle cx="290" cy="64" r="1.5" />
            <circle cx="520" cy="72" r="2.2" />
            <circle cx="640" cy="92" r="1.6" />
          </g>
        </>
      );

    case 'cocoon-city':
      return (
        <>
          <defs>
            <linearGradient id="sc-cc-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0e1630" />
              <stop offset="55%" stopColor="#1b264d" />
              <stop offset="100%" stopColor="#2c1d45" />
            </linearGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-cc-sky)" />
          {/* Illuminated Cocoon city towers */}
          <g fill="#0a1024" opacity="0.92">
            <rect x="46" y="116" width="38" height="104" />
            <rect x="94" y="88" width="52" height="132" />
            <rect x="166" y="128" width="44" height="92" />
            <rect x="242" y="74" width="58" height="146" />
            <rect x="318" y="108" width="48" height="112" />
            <rect x="424" y="64" width="64" height="156" />
            <rect x="506" y="96" width="52" height="124" />
            <rect x="588" y="118" width="44" height="102" />
            <rect x="652" y="82" width="58" height="138" />
          </g>
          {/* Transit light arcs & spire accents */}
          <path d="M 0 158 Q 380 104 760 152" stroke="#5ec8f2" strokeWidth="1.4" strokeOpacity="0.55" fill="none" />
          <path d="M 0 166 Q 380 116 760 160" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.45" fill="none" />
          <g fill="#9be0fb" opacity="0.6">
            <rect x="112" y="102" width="16" height="2" />
            <rect x="260" y="92" width="22" height="2" />
            <rect x="444" y="84" width="26" height="2" />
            <rect x="670" y="100" width="20" height="2" />
          </g>
        </>
      );

    case 'flagship':
      return (
        <>
          <defs>
            <linearGradient id="sc-fl-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0a1124" />
              <stop offset="55%" stopColor="#1d2444" />
              <stop offset="100%" stopColor="#35253f" />
            </linearGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-fl-sky)" />
          {/* Flagship hull silhouette */}
          <polygon points="150,126 520,86 640,118 490,148 180,142" fill="#0d1428" stroke="#fcd34d" strokeOpacity="0.48" strokeWidth="1.2" />
          <line x1="220" y1="126" x2="540" y2="104" stroke="#5ec8f2" strokeWidth="1.8" strokeOpacity="0.65" />
          <path d="M 0 180 Q 380 144 760 186 L 760 220 L 0 220 Z" fill="#070c19" opacity="0.82" />
          <g fill="#e2e8f0" opacity="0.65">
            <circle cx="96" cy="48" r="1.2" />
            <circle cx="290" cy="36" r="1.4" />
            <circle cx="670" cy="52" r="1.5" />
          </g>
        </>
      );

    case 'fifth-ark':
      return (
        <>
          <defs>
            <linearGradient id="sc-fa-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0d1026" />
              <stop offset="55%" stopColor="#1e1b44" />
              <stop offset="100%" stopColor="#0f233b" />
            </linearGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-fa-sky)" />
          {/* Geometric crystal arches */}
          <g stroke="#a78bfa" strokeOpacity="0.42" fill="none" strokeWidth="1.3">
            <polygon points="380,26 480,110 380,194 280,110" />
            <polygon points="380,50 452,110 380,170 308,110" stroke="#5ec8f2" strokeOpacity="0.55" />
            <line x1="0" y1="110" x2="280" y2="110" strokeOpacity="0.25" />
            <line x1="480" y1="110" x2="760" y2="110" strokeOpacity="0.25" />
          </g>
          <polygon points="380,82 400,110 380,138 360,110" fill="#9be0fb" opacity="0.45" />
        </>
      );

    case 'gran-pulse':
      return (
        <>
          <defs>
            <linearGradient id="sc-gp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b2235" />
              <stop offset="58%" stopColor="#1b434b" />
              <stop offset="100%" stopColor="#2c3e33" />
            </linearGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-gp-sky)" />
          {/* Distant towering crystal pillar touching Cocoon */}
          <path d="M 556 0 L 584 0 L 604 166 L 538 166 Z" fill="#bae6fd" opacity="0.18" />
          <line x1="570" y1="0" x2="570" y2="164" stroke="#e0f2fe" strokeOpacity="0.42" strokeWidth="1.5" />
          {/* Wide Archylte Steppe ridges */}
          <path d="M 0 156 Q 210 124 410 150 T 760 140 L 760 220 L 0 220 Z" fill="#132622" opacity="0.86" />
          <path d="M 0 178 Q 260 152 520 174 T 760 164 L 760 220 L 0 220 Z" fill="#0b1718" />
          {/* Weathered stone arch & Cie'th Stone monoliths */}
          <path d="M 118 192 Q 176 92 246 192" stroke="#cbd5e1" strokeOpacity="0.42" strokeWidth="6" fill="none" />
          <g fill="#5ec8f2" opacity="0.7">
            <polygon points="340,152 346,166 334,166" />
            <polygon points="366,146 373,164 359,164" />
            <polygon points="392,154 398,168 386,168" />
          </g>
        </>
      );

    case 'final-approach':
    default:
      return (
        <>
          <defs>
            <linearGradient id="sc-fa2-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#090d1b" />
              <stop offset="50%" stopColor="#181b35" />
              <stop offset="100%" stopColor="#261f3b" />
            </linearGradient>
            <radialGradient id="sc-fa2-glow" cx="50%" cy="50%" r="42%">
              <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#a78bfa" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#090d1b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="760" height="220" fill="url(#sc-fa2-sky)" />
          <rect width="760" height="220" fill="url(#sc-fa2-glow)" />
          {/* Luminous interlocking Cradle rings */}
          <g fill="none">
            <circle cx="380" cy="110" r="78" stroke="#e2e8f0" strokeOpacity="0.34" strokeWidth="1.2" />
            <ellipse cx="380" cy="110" rx="132" ry="42" stroke="#9be0fb" strokeOpacity="0.48" strokeWidth="1.2" />
            <ellipse cx="380" cy="110" rx="132" ry="42" transform="rotate(28 380 110)" stroke="#c4b5fd" strokeOpacity="0.38" strokeWidth="1" />
            <ellipse cx="380" cy="110" rx="132" ry="42" transform="rotate(-28 380 110)" stroke="#fde68a" strokeOpacity="0.35" strokeWidth="1" />
          </g>
          <polygon points="380,82 396,110 380,138 364,110" fill="#f8fafc" opacity="0.88" />
          <g fill="#e0f2fe" opacity="0.7">
            <circle cx="110" cy="44" r="1.4" />
            <circle cx="218" cy="166" r="1.1" />
            <circle cx="564" cy="48" r="1.3" />
            <circle cx="654" cy="158" r="1.5" />
          </g>
        </>
      );
  }
}

export function ChapterSceneBanner({
  chapterId,
  eyebrow,
  caption,
  compact = false,
}: ChapterSceneBannerProps) {
  const scene = resolveScene(chapterId);
  return (
    <div
      className={`relative overflow-hidden rounded-[2px] border border-[#7cb1dc]/70 dark:border-sky-300/30 ${
        compact ? 'h-24 sm:h-28' : 'h-40 sm:h-48'
      }`}
    >
      <svg
        viewBox="0 0 760 220"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="h-full w-full"
      >
        <SceneArt scene={scene} />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b14]/90 via-[#060b14]/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 py-3">
        <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
          {eyebrow}
        </span>
        <span className="font-display text-base font-bold uppercase tracking-[0.08em] text-slate-50 sm:text-lg">
          {caption}
        </span>
      </div>
    </div>
  );
}
