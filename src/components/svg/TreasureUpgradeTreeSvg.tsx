interface TreasureUpgradeTreeSvgProps {
  spoilerSafe: boolean;
}

export function TreasureUpgradeTreeSvg({ spoilerSafe }: TreasureUpgradeTreeSvgProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-0.5">
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Total needed: <strong className="tabular-nums text-slate-900 dark:text-slate-100">221 items</strong>{' '}
          (102 weapons and 119 accessories). Holding an item once counts permanently;{' '}
          {spoilerSafe
            ? 'check in with the repaired Chapter 11 village robot once you have held all 221.'
            : 'check in with Bhakti in Oerba once you have held all 221.'}
        </p>
      </div>

      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable Weapon Upgrades and Elemental Rings diagram"
        className="overflow-x-auto pb-1"
      >
        <svg
          viewBox="0 0 980 340"
          role="img"
          aria-label="Weapon 3-tier upgrade flow and elemental charm to ring recovery guide"
          className="h-auto w-full min-w-[680px] rounded-[2px] border border-slate-200/80 bg-slate-50 font-sans dark:border-slate-800 dark:bg-slate-950/80"
        >
          <title>Weapon Upgrades and Elemental Rings</title>

          {/* Left panel: Weapons */}
          <rect
            x="16"
            y="16"
            width="464"
            height="308"
            rx="10"
            strokeWidth="1.4"
            className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700/80"
          />
          <text
            x="32"
            y="42"
            fontSize="14"
            fontWeight="700"
            className="fill-slate-900 dark:fill-slate-100"
          >
            Weapon Upgrades (102 items)
          </text>
          <text
            x="32"
            y="60"
            fontSize="10.5"
            className="fill-slate-600 dark:fill-slate-400"
          >
            Per character: collect all 8 Tier-1 and 8 Tier-2 weapons, then only one Tier-3.
          </text>

          <rect
            x="32"
            y="80"
            width="122"
            height="58"
            rx="8"
            strokeWidth="1.4"
            className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/60 dark:stroke-sky-500/70"
          />
          <text
            x="93"
            y="102"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            className="fill-slate-900 dark:fill-sky-100"
          >
            8× Tier 1
          </text>
          <text
            x="93"
            y="118"
            textAnchor="middle"
            fontSize="9.5"
            className="fill-slate-600 dark:fill-slate-400"
          >
            All 48 buyable
          </text>
          <text
            x="93"
            y="131"
            textAnchor="middle"
            fontSize="9"
            className="fill-sky-700 font-medium dark:fill-sky-300"
          >
            Available in shops
          </text>

          <line
            x1="154"
            y1="109"
            x2="188"
            y2="109"
            strokeWidth="2"
            className="stroke-sky-500 dark:stroke-sky-400"
          />
          <polygon points="188,104 198,109 188,114" className="fill-sky-500 dark:fill-sky-400" />

          <rect
            x="200"
            y="80"
            width="122"
            height="58"
            rx="8"
            strokeWidth="1.4"
            className="fill-slate-50 stroke-sky-400 dark:fill-slate-800/90 dark:stroke-sky-400/75"
          />
          <text
            x="261"
            y="102"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            className="fill-slate-900 dark:fill-sky-100"
          >
            8× Tier 2
          </text>
          <text
            x="261"
            y="118"
            textAnchor="middle"
            fontSize="9.5"
            className="fill-slate-600 dark:fill-slate-400"
          >
            48 unique names
          </text>
          <text
            x="261"
            y="131"
            textAnchor="middle"
            fontSize="9"
            className="fill-sky-700 font-medium dark:fill-sky-300"
          >
            Via T1 Catalyst
          </text>

          <line
            x1="322"
            y1="109"
            x2="352"
            y2="109"
            strokeWidth="2"
            className="stroke-emerald-500 dark:stroke-emerald-400"
          />
          <polygon
            points="352,104 362,109 352,114"
            className="fill-emerald-500 dark:fill-emerald-400"
          />

          <rect
            x="364"
            y="76"
            width="100"
            height="66"
            rx="8"
            strokeWidth="1.8"
            className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/65 dark:stroke-emerald-400"
          />
          <text
            x="414"
            y="99"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            className="fill-emerald-900 dark:fill-emerald-100"
          >
            1× Tier 3
          </text>
          <text
            x="414"
            y="115"
            textAnchor="middle"
            fontSize="9.5"
            className="fill-emerald-700 dark:fill-emerald-300"
          >
            Shared name
          </text>
          <text
            x="414"
            y="130"
            textAnchor="middle"
            fontSize="9"
            className="fill-amber-700 font-medium dark:fill-amber-300"
          >
            Trapezohedron
          </text>

          {/* Upgrade loop box */}
          <rect
            x="32"
            y="164"
            width="432"
            height="140"
            rx="8"
            strokeWidth="1.2"
            className="fill-slate-50 stroke-slate-200 dark:fill-slate-950/70 dark:stroke-slate-800"
          />
          <text
            x="48"
            y="188"
            fontSize="12"
            fontWeight="700"
            className="fill-emerald-800 dark:fill-emerald-300"
          >
            3× EXP Upgrade Loop
          </text>
          <text
            x="48"
            y="211"
            fontSize="10.5"
            className="fill-slate-700 dark:fill-slate-200"
          >
            1. Use 36× Sturdy Bone / Barbed Tail / Vibrant Ooze for a 3× bonus
          </text>
          <text
            x="48"
            y="233"
            fontSize="10.5"
            className="fill-slate-700 dark:fill-slate-200"
          >
            2. Apply all mechanical EXP in one batch (Superconductors / Reactors)
          </text>
          <text
            x="48"
            y="255"
            fontSize="10.5"
            className="fill-slate-700 dark:fill-slate-200"
          >
            3. At ★ level, apply the catalyst (0 EXP, ignores multiplier)
          </text>
          <text
            x="48"
            y="284"
            fontSize="10"
            fontWeight="600"
            className="fill-slate-600 tabular-nums dark:fill-slate-400"
          >
            6 Trapezohedra minimum · 6 shared ultimate names = 102 weapons total
          </text>

          {/* Right panel: Elemental Rings & Charms */}
          <rect
            x="500"
            y="16"
            width="464"
            height="308"
            rx="10"
            strokeWidth="1.4"
            className="fill-white stroke-rose-200 dark:fill-slate-900 dark:stroke-rose-500/45"
          />
          <text
            x="516"
            y="42"
            fontSize="14"
            fontWeight="700"
            className="fill-rose-800 dark:fill-rose-300"
          >
            Elemental Rings &amp; Charms — Do Not Sell
          </text>
          <text
            x="516"
            y="60"
            fontSize="10.5"
            className="fill-slate-600 dark:fill-slate-400"
          >
            No Elemental Ring is sold in shops. Keep at least one Ring or Charm per element.
          </text>

          <rect
            x="516"
            y="80"
            width="122"
            height="54"
            rx="8"
            strokeWidth="1.4"
            className="fill-violet-50 stroke-violet-300 dark:fill-violet-950/60 dark:stroke-violet-400/75"
          />
          <text
            x="577"
            y="100"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            className="fill-violet-900 dark:fill-violet-100"
          >
            Charm★ or T3 Ring★
          </text>
          <text
            x="577"
            y="118"
            textAnchor="middle"
            fontSize="9.2"
            className="fill-violet-700 dark:fill-violet-300"
          >
            Either recovers T1
          </text>

          <line
            x1="638"
            y1="107"
            x2="670"
            y2="107"
            strokeWidth="2"
            className="stroke-emerald-500 dark:stroke-emerald-400"
          />
          <polygon
            points="670,102 680,107 670,112"
            className="fill-emerald-500 dark:fill-emerald-400"
          />

          <rect
            x="682"
            y="80"
            width="98"
            height="54"
            rx="8"
            strokeWidth="1.4"
            className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/65 dark:stroke-emerald-400/80"
          />
          <text
            x="731"
            y="101"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            className="fill-emerald-900 dark:fill-emerald-100"
          >
            Dismantle
          </text>
          <text
            x="731"
            y="118"
            textAnchor="middle"
            fontSize="9.5"
            className="fill-emerald-700 dark:fill-emerald-300"
          >
            → Tier 1 Ring
          </text>

          <line
            x1="780"
            y1="107"
            x2="808"
            y2="107"
            strokeWidth="2"
            className="stroke-sky-500 dark:stroke-sky-400"
          />
          <polygon points="808,102 818,107 808,112" className="fill-sky-500 dark:fill-sky-400" />

          <rect
            x="820"
            y="76"
            width="128"
            height="62"
            rx="8"
            strokeWidth="1.4"
            className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/60 dark:stroke-sky-500/70"
          />
          <text
            x="884"
            y="96"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            className="fill-slate-900 dark:fill-sky-100"
          >
            T1 → T2 → T3
          </text>
          <text
            x="884"
            y="112"
            textAnchor="middle"
            fontSize="9.5"
            className="fill-sky-700 dark:fill-sky-300"
          >
            Cobaltite → T2
          </text>
          <text
            x="884"
            y="126"
            textAnchor="middle"
            fontSize="9.5"
            className="fill-sky-700 dark:fill-sky-300"
          >
            Uraninite → T3
          </text>

          <line
            x1="577"
            y1="134"
            x2="577"
            y2="176"
            strokeWidth="2"
            strokeDasharray="4 3"
            className="stroke-rose-500 dark:stroke-rose-400"
          />
          <polygon points="572,176 577,186 582,176" className="fill-rose-500 dark:fill-rose-400" />

          <rect
            x="516"
            y="188"
            width="432"
            height="116"
            rx="8"
            strokeWidth="1.4"
            className="fill-rose-50 stroke-rose-300 dark:fill-rose-950/55 dark:stroke-rose-500/60"
          />
          <text
            x="532"
            y="212"
            fontSize="12"
            fontWeight="700"
            className="fill-rose-900 dark:fill-rose-200"
          >
            Wait before upgrading Twenty-Sided Die
          </text>
          <text
            x="532"
            y="235"
            fontSize="10.5"
            className="fill-rose-950 dark:fill-rose-100"
          >
            • Upgrading a Charm with Mnar Stone turns it into Twenty-Sided Die,
          </text>
          <text
            x="532"
            y="253"
            fontSize="10.5"
            className="fill-rose-950 dark:fill-rose-100"
          >
            removing your backup way to recover its Tier-1 Ring.
          </text>
          <text
            x="532"
            y="282"
            fontSize="10"
            fontWeight="600"
            className="fill-amber-800 dark:fill-amber-300"
          >
            Safe rule: Finish all 18 Rings first, or earn Twenty-Sided Die from M48 / M64.
          </text>
        </svg>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 md:hidden">
        Scroll sideways to view the full diagram
      </p>
    </div>
  );
}
