interface TreasureUpgradeTreeSvgProps {
  spoilerSafe: boolean;
}

export function TreasureUpgradeTreeSvg({ spoilerSafe }: TreasureUpgradeTreeSvgProps) {
  return (
    <div className="crystal-panel rounded-2xl p-4">
      <div className="mb-3">
        <h3 className="font-display text-lg font-bold tracking-wide text-slate-900 dark:text-cyan-100">
          Treasure Hunter — Verified Weapon Convergence &amp; Elemental Ring Safety Schematic
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Total required: <strong className="font-mono">221 items</strong> (102 Weapons + 119 Accessories). Owned-once history counts;{' '}
          {spoilerSafe
            ? 'inspect the repaired Ch. 11 village robot after collecting all 221.'
            : 'inspect Bhakti in Oerba after collecting all 221.'}
        </p>
      </div>

      <p className="mb-2 text-xs font-medium text-slate-700 dark:text-slate-300 md:hidden">Swipe across the diagram to see both upgrade paths.</p>
      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable Treasure Hunter upgrade and ring safety schematic"
        className="overflow-x-auto pb-1"
      >
        <svg
          viewBox="0 0 980 340"
          role="img"
          aria-label="Verified Treasure Hunter weapon 3-tier convergence schematic and elemental charm to ring recovery flow"
          className="h-auto w-full min-w-[680px] rounded-xl border border-cyan-500/25 bg-slate-950/95"
        >
          <title>Treasure Hunter Weapon Promotion and Elemental Ring Safety Schematic</title>

          {/* Left panel: Weapons */}
          <rect
            x="16"
            y="16"
            width="464"
            height="308"
            rx="12"
            fill="rgba(15, 31, 58, 0.72)"
            stroke="rgba(56, 189, 248, 0.45)"
            strokeWidth="1.5"
          />
          <text
            x="32"
            y="42"
            fill="#7dd3fc"
            fontSize="14"
            fontWeight="700"
            fontFamily="Rajdhani, Inter, sans-serif"
          >
            1. WEAPON PROMOTION RULE (102 ENTRIES)
          </text>
          <text x="32" y="59" fill="#94a3b8" fontSize="10.5" fontFamily="Inter, sans-serif">
            Per character: collect all 8 Tier-1 &amp; 8 Tier-2, then ONLY ONE Tier-3!
          </text>

          <rect x="32" y="80" width="122" height="58" rx="8" fill="#082f49" stroke="#38bdf8" />
          <text x="93" y="102" textAnchor="middle" fill="#e0f2fe" fontSize="11.5" fontWeight="700">
            8× Tier 1
          </text>
          <text x="93" y="118" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
            All 48 buyable
          </text>
          <text x="93" y="131" textAnchor="middle" fill="#7dd3fc" fontSize="9">
            (Retail Network)
          </text>

          <line x1="154" y1="109" x2="188" y2="109" stroke="#38bdf8" strokeWidth="2" />
          <polygon points="188,104 198,109 188,114" fill="#38bdf8" />

          <rect x="200" y="80" width="122" height="58" rx="8" fill="#0f172a" stroke="#22d3ee" />
          <text x="261" y="102" textAnchor="middle" fill="#cffafe" fontSize="11.5" fontWeight="700">
            8× Tier 2
          </text>
          <text x="261" y="118" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
            48 unique names
          </text>
          <text x="261" y="131" textAnchor="middle" fill="#67e8f9" fontSize="9">
            Via T1 Catalyst
          </text>

          <line x1="322" y1="109" x2="352" y2="109" stroke="#34d399" strokeWidth="2" />
          <polygon points="352,104 362,109 352,114" fill="#34d399" />

          <rect
            x="364"
            y="76"
            width="100"
            height="66"
            rx="8"
            fill="#064e3b"
            stroke="#34d399"
            strokeWidth="2"
          />
          <text x="414" y="99" textAnchor="middle" fill="#d1fae5" fontSize="11.5" fontWeight="700">
            1× Tier 3
          </text>
          <text x="414" y="115" textAnchor="middle" fill="#a7f3d0" fontSize="9.5">
            Shared Name
          </text>
          <text x="414" y="130" textAnchor="middle" fill="#fde68a" fontSize="9">
            Trapezohedron
          </text>

          {/* Upgrade loop box */}
          <rect x="32" y="164" width="432" height="140" rx="10" fill="#091529" stroke="#1e3a5f" />
          <text
            x="48"
            y="188"
            fill="#34d399"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            OPTIMAL 3× EXP UPGRADE LOOP
          </text>
          <text x="48" y="211" fill="#e2e8f0" fontSize="10.5">
            1. Feed 36× Sturdy Bone / Barbed Tail / Vibrant Ooze → 3× Bonus
          </text>
          <text x="48" y="233" fill="#e2e8f0" fontSize="10.5">
            2. Dump ALL Mechanical XP in ONE batch (Superconductors / Reactors)
          </text>
          <text x="48" y="255" fill="#e2e8f0" fontSize="10.5">
            3. At ★ level, apply Catalyst (0 XP &amp; ignores multiplier)
          </text>
          <text
            x="48"
            y="284"
            fill="#fde68a"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            6 Min Trapezohedra · 6 shared Ultimate names = 102 weapons
          </text>

          {/* Right panel: Elemental Rings & Charms */}
          <rect
            x="500"
            y="16"
            width="464"
            height="308"
            rx="12"
            fill="rgba(48, 12, 26, 0.45)"
            stroke="rgba(251, 113, 133, 0.55)"
            strokeWidth="1.5"
          />
          <text
            x="516"
            y="42"
            fill="#fda4af"
            fontSize="14"
            fontWeight="700"
            fontFamily="Rajdhani, Inter, sans-serif"
          >
            2. ELEMENTAL RING &amp; CHARM FATAL TRAP GUARD
          </text>
          <text x="516" y="59" fill="#fecdd3" fontSize="10.5" fontFamily="Inter, sans-serif">
            No Elemental Ring is sold in shops! Keep ≥1 Ring/Charm path per element.
          </text>

          <rect x="516" y="80" width="122" height="54" rx="8" fill="#1e1b4b" stroke="#a78bfa" />
          <text x="577" y="100" textAnchor="middle" fill="#ede9fe" fontSize="10.5" fontWeight="700">
            Charm★ OR T3 Ring★
          </text>
          <text x="577" y="118" textAnchor="middle" fill="#c4b5fd" fontSize="9.2">
            Either recovers T1!
          </text>

          <line x1="638" y1="107" x2="670" y2="107" stroke="#34d399" strokeWidth="2" />
          <polygon points="670,102 680,107 670,112" fill="#34d399" />

          <rect x="682" y="80" width="98" height="54" rx="8" fill="#064e3b" stroke="#34d399" />
          <text x="731" y="101" textAnchor="middle" fill="#d1fae5" fontSize="10.5" fontWeight="700">
            DISMANTLE
          </text>
          <text x="731" y="118" textAnchor="middle" fill="#a7f3d0" fontSize="9.5">
            → Tier 1 Ring
          </text>

          <line x1="780" y1="107" x2="808" y2="107" stroke="#38bdf8" strokeWidth="2" />
          <polygon points="808,102 818,107 808,112" fill="#38bdf8" />

          <rect x="820" y="76" width="128" height="62" rx="8" fill="#082f49" stroke="#38bdf8" />
          <text x="884" y="96" textAnchor="middle" fill="#e0f2fe" fontSize="10.5" fontWeight="700">
            T1 → T2 → T3
          </text>
          <text x="884" y="112" textAnchor="middle" fill="#7dd3fc" fontSize="9.5">
            Cobaltite → T2
          </text>
          <text x="884" y="126" textAnchor="middle" fill="#7dd3fc" fontSize="9.5">
            Uraninite → T3
          </text>

          <line
            x1="577"
            y1="134"
            x2="577"
            y2="176"
            stroke="#fb7185"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <polygon points="572,176 577,186 582,176" fill="#fb7185" />

          <rect
            x="516"
            y="188"
            width="432"
            height="116"
            rx="10"
            fill="#4c0519"
            stroke="#fb7185"
            strokeWidth="1.5"
          />
          <text
            x="532"
            y="212"
            fill="#fecdd3"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            TRAP: PREMATURE TWENTY-SIDED DIE UPGRADE
          </text>
          <text x="532" y="235" fill="#ffe4e6" fontSize="10.5">
            • Upgrading a Charm with Mnar Stone turns it into Twenty-Sided Die —
          </text>
          <text x="532" y="253" fill="#ffe4e6" fontSize="10.5">
            destroying its backup Ring dismantle route!
          </text>
          <text
            x="532"
            y="282"
            fill="#fde68a"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            Safe rule: Secure all 18 Rings first, OR get Die from M48/M64.
          </text>
        </svg>
      </div>
      <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400 sm:hidden">
        Swipe horizontally to inspect full Upgrade &amp; Ring Safety schematic.
      </p>
    </div>
  );
}
