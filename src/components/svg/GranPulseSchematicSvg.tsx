interface GranPulseSchematicSvgProps {
  checked: Record<string, true>;
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
  onSelectMission: (missionNumber: number) => void;
  spoilerSafe: boolean;
}

interface RegionNode {
  id: string;
  label: string;
  sublabel: string;
  waystones: number[];
  x: number;
  y: number;
  w: number;
  h: number;
  accent: string;
}

export function GranPulseSchematicSvg({
  checked,
  selectedRegion,
  onSelectRegion,
  onSelectMission,
  spoilerSafe,
}: GranPulseSchematicSvgProps) {
  const regions: RegionNode[] = [
    {
      id: 'Faultwarrens',
      label: 'Faultwarrens',
      sublabel: 'Trials M35–M51',
      waystones: [],
      x: 20,
      y: 74,
      w: 162,
      h: 102,
      accent: '#a78bfa',
    },
    {
      id: 'Archylte Steppe',
      label: 'Archylte Steppe',
      sublabel: 'Central Hub · Circle M56–62',
      waystones: [9, 17, 31],
      x: 280,
      y: 68,
      w: 244,
      h: 136,
      accent: '#34d399',
    },
    {
      id: "Mah'habara",
      label: "Mah'habara Subterra",
      sublabel: 'Atomos Tunnel · M18/29/53',
      waystones: [18],
      x: 568,
      y: 66,
      w: 174,
      h: 98,
      accent: '#38bdf8',
    },
    {
      id: 'Sulyya Springs',
      label: 'Sulyya Springs',
      sublabel: 'Lake · M19 / M63',
      waystones: [19],
      x: 760,
      y: 122,
      w: 146,
      h: 94,
      accent: '#22d3ee',
    },
    {
      id: "Taejin's Tower",
      label: "Taejin's Tower",
      sublabel: 'Menhirrim M21–M27',
      waystones: [20],
      x: 760,
      y: 268,
      w: 146,
      h: 98,
      accent: '#fbbf24',
    },
    {
      id: 'Oerba',
      label: spoilerSafe ? 'Ch. 11 Terminus Village' : 'Oerba',
      sublabel: spoilerSafe ? 'Late Ch. 11 · M28/55/64' : 'Bhakti · M28/55/64',
      waystones: [28],
      x: 534,
      y: 280,
      w: 184,
      h: 98,
      accent: '#fb7185',
    },
    {
      id: 'Vallis Media',
      label: 'Vallis Media',
      sublabel: 'Base Camp · Ch.13 Return',
      waystones: [8],
      x: 296,
      y: 280,
      w: 184,
      h: 98,
      accent: '#38bdf8',
    },
    {
      id: 'Yaschas Massif',
      label: 'Yaschas Massif',
      sublabel: 'Ruins · M03–M07 (R&D)',
      waystones: [4, 6],
      x: 20,
      y: 274,
      w: 196,
      h: 104,
      accent: '#22d3ee',
    },
  ];

  const isWaystoneDone = (num: number) => {
    const pad = String(num).padStart(2, '0');
    return Boolean(checked[`mission-${pad}`] || checked[`mission-clear-${pad}`]);
  };

  const unlockedWaystoneCount = [4, 6, 8, 9, 17, 18, 19, 20, 28, 31].filter(
    isWaystoneDone,
  ).length;

  return (
    <div className="crystal-panel rounded-2xl p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3
            id="gran-pulse-svg-title"
            className="font-display text-lg font-bold tracking-wide text-slate-900 dark:text-cyan-100"
          >
            Gran Pulse — Verified Region &amp; 10-Waystone Schematic
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Verified node-connection schematic (not geographic terrain). Click a region to filter missions or click any Waystone chip to jump directly. Waystones unlocked:{' '}
            <strong className="font-mono text-cyan-700 dark:text-cyan-300">
              {unlockedWaystoneCount}/10
            </strong>{' '}
            (M30 is a Paling barrier, not a Waystone).
          </p>
        </div>
        {selectedRegion !== 'ALL' && (
          <button
            type="button"
            onClick={() => onSelectRegion('ALL')}
            className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-900 dark:text-cyan-100"
          >
            Show All Regions
          </button>
        )}
      </div>

      <p className="mb-2 text-xs font-medium text-slate-700 dark:text-slate-300 md:hidden">Swipe across the diagram to see the remaining regions and Waystones.</p>
      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable Gran Pulse region schematic"
        className="overflow-x-auto pb-1"
      >
        <svg
          viewBox="0 0 924 410"
          role="group"
          aria-labelledby="gran-pulse-svg-title"
          className="h-auto w-full min-w-[680px] rounded-xl border border-cyan-500/25 bg-slate-950/95"
        >
          <title>Gran Pulse Verified Region and 10-Waystone Schematic</title>
          <defs>
            <pattern id="pulseGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(56,189,248,0.08)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="924" height="410" fill="url(#pulseGrid)" />

          {/* Legend bar */}
          <g transform="translate(20, 18)">
            <circle cx="8" cy="10" r="6" fill="#f59e0b" />
            <text x="20" y="14" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Waystone (10 total: M04/06/08/09/17/18/19/20/28/31)
            </text>
            <rect x="405" y="4" width="12" height="12" rx="2" fill="#fb7185" />
            <text x="424" y="14" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Paling Barrier (M12, M30, M34)
            </text>
            <circle cx="676" cy="10" r="6" fill="#34d399" />
            <text x="688" y="14" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Activated in Tracker
            </text>
          </g>

          {/* Physical Connections */}
          <line x1="216" y1="326" x2="296" y2="326" stroke="#38bdf8" strokeWidth="2.5" />
          <line x1="388" y1="280" x2="388" y2="204" stroke="#34d399" strokeWidth="2.5" />

          {/* Archylte -> M30 (Haerii) -> M34 -> Faultwarrens (P2-05 clear sequence) */}
          <line
            x1="280"
            y1="126"
            x2="182"
            y2="126"
            stroke="#fb7185"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <rect x="190" y="96" width="82" height="20" rx="4" fill="#4c0519" stroke="#fb7185" />
          <text
            x="231"
            y="110"
            textAnchor="middle"
            fill="#fecdd3"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            M30 → Haerii
          </text>
          <rect x="190" y="134" width="82" height="20" rx="4" fill="#4c0519" stroke="#fb7185" />
          <text
            x="231"
            y="148"
            textAnchor="middle"
            fill="#fecdd3"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            M34 → Trials
          </text>

          <line x1="524" y1="118" x2="568" y2="118" stroke="#38bdf8" strokeWidth="2.5" />
          <line x1="742" y1="126" x2="760" y2="146" stroke="#22d3ee" strokeWidth="2.5" />
          <line x1="833" y1="216" x2="833" y2="268" stroke="#fbbf24" strokeWidth="2.5" />
          <line x1="760" y1="326" x2="718" y2="326" stroke="#fb7185" strokeWidth="2.5" />

          {/* Internal Archylte Steppe gates spaced cleanly around Vallis line at x=388 */}
          <g transform="translate(248, 226)">
            <rect width="124" height="22" rx="5" fill="#4c0519" stroke="#fb7185" strokeWidth="1" />
            <text
              x="62"
              y="14.5"
              textAnchor="middle"
              fill="#fecdd3"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              M12 → W.Benchland
            </text>
          </g>
          <g transform="translate(404, 226)">
            <rect width="124" height="22" rx="5" fill="#172554" stroke="#38bdf8" strokeWidth="1" />
            <text
              x="62"
              y="14.5"
              textAnchor="middle"
              fill="#bae6fd"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              M14 → Chocobos
            </text>
          </g>

          {/* Region Nodes */}
          {regions.map((reg) => {
            const isSelected = selectedRegion === reg.id;
            return (
              <g
                key={reg.id}
                onClick={() => onSelectRegion(isSelected ? 'ALL' : reg.id)}
                className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-white [&:focus-visible>rect]:stroke-[3px]"
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`Filter missions by ${reg.label}${isSelected ? ' (active)' : ''}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectRegion(isSelected ? 'ALL' : reg.id);
                  }
                }}
              >
                <rect
                  x={reg.x}
                  y={reg.y}
                  width={reg.w}
                  height={reg.h}
                  rx="12"
                  fill={isSelected ? 'rgba(34, 211, 238, 0.22)' : 'rgba(12, 25, 48, 0.92)'}
                  stroke={isSelected ? '#22d3ee' : reg.accent}
                  strokeWidth={isSelected ? '2.8' : '1.6'}
                />
                <text
                  x={reg.x + 12}
                  y={reg.y + 24}
                  fill="#f8fafc"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="Rajdhani, Inter, sans-serif"
                >
                  {reg.label}
                </text>
                <text
                  x={reg.x + 12}
                  y={reg.y + 42}
                  fill="#94a3b8"
                  fontSize="10.5"
                  fontFamily="Inter, sans-serif"
                >
                  {reg.sublabel}
                </text>

                {reg.waystones.length > 0 ? (
                  reg.waystones.map((ws, idx) => {
                    const done = isWaystoneDone(ws);
                    const chipX = reg.x + 12 + idx * 54;
                    const chipY = reg.y + reg.h - 32;
                    return (
                      <g
                        key={ws}
                        role="button"
                        tabIndex={0}
                        aria-label={`Jump to Waystone Mission ${ws} (${done ? 'completed' : 'incomplete'})`}
                        className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-white [&:focus-visible>rect]:stroke-[2.5px]"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectMission(ws);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            onSelectMission(ws);
                          }
                        }}
                      >
                        <rect
                          x={chipX}
                          y={chipY}
                          width="48"
                          height="22"
                          rx="6"
                          fill={done ? '#064e3b' : '#451a03'}
                          stroke={done ? '#34d399' : '#f59e0b'}
                          strokeWidth="1.2"
                        />
                        <text
                          x={chipX + 24}
                          y={chipY + 14.5}
                          textAnchor="middle"
                          fill={done ? '#a7f3d0' : '#fde68a'}
                          fontSize="10.5"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          M{String(ws).padStart(2, '0')}
                        </text>
                      </g>
                    );
                  })
                ) : (
                  <text
                    x={reg.x + 12}
                    y={reg.y + reg.h - 14}
                    fill="#94a3b8"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Nearest Waystone: M31
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400 sm:hidden">
        Swipe horizontally to inspect full Gran Pulse schematic.
      </p>
    </div>
  );
}
