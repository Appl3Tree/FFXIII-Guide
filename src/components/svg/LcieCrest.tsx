interface LcieCrestProps {
  className?: string;
}

/**
 * Bespoke geometric Cocoon & Crystal emblem inspired by Final Fantasy XIII's
 * suspended shell, Crystarium starfield rings, and faceted L'Cie crystal motif.
 */
export function LcieCrest({ className = 'h-8 w-8' }: LcieCrestProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="ff13-crest-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9be0fb" />
          <stop offset="52%" stopColor="#5ec8f2" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      {/* Outer Cocoon celestial arc */}
      <circle
        cx="20"
        cy="20"
        r="17"
        stroke="url(#ff13-crest-grad)"
        strokeWidth="1.2"
        strokeDasharray="68 14 14 14"
        opacity="0.85"
      />
      {/* Inner faceted diamond */}
      <polygon
        points="20,5 32,20 20,35 8,20"
        stroke="url(#ff13-crest-grad)"
        strokeWidth="1.25"
        fill="currentColor"
        fillOpacity="0.06"
      />
      {/* Crystal cardinal rays */}
      <line x1="20" y1="2" x2="20" y2="9" stroke="url(#ff13-crest-grad)" strokeWidth="1.2" />
      <line x1="20" y1="31" x2="20" y2="38" stroke="url(#ff13-crest-grad)" strokeWidth="1.2" />
      <line x1="3" y1="20" x2="9" y2="20" stroke="url(#ff13-crest-grad)" strokeWidth="1.1" opacity="0.65" />
      <line x1="31" y1="20" x2="37" y2="20" stroke="url(#ff13-crest-grad)" strokeWidth="1.1" opacity="0.65" />
      {/* XIII serif numeral */}
      <text
        x="20"
        y="23.5"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.8"
        fill="currentColor"
        fontFamily="Rajdhani, system-ui, sans-serif"
      >
        XIII
      </text>
    </svg>
  );
}
