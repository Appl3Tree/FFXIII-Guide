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
  strokeCls: string;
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
      strokeCls: 'stroke-violet-400 dark:stroke-violet-400/75',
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
      strokeCls: 'stroke-emerald-500 dark:stroke-emerald-400/75',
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
      strokeCls: 'stroke-sky-500 dark:stroke-sky-400/75',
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
      strokeCls: 'stroke-sky-500 dark:stroke-sky-400/75',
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
      strokeCls: 'stroke-amber-500 dark:stroke-amber-400/75',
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
      strokeCls: 'stroke-rose-400 dark:stroke-rose-400/75',
    },
    {
      id: 'Vallis Media',
      label: 'Vallis Media',
      sublabel: 'Base Camp · Ch. 13 Return',
      waystones: [8],
      x: 296,
      y: 280,
      w: 184,
      h: 98,
      strokeCls: 'stroke-sky-500 dark:stroke-sky-400/75',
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
      strokeCls: 'stroke-sky-500 dark:stroke-sky-400/75',
    },
  ];

  const isWaystoneFiveStar = (num: number) => {
    const pad = String(num).padStart(2, '0');
    return Boolean(checked[`mission-${pad}`]);
  };

  const isWaystoneCleared = (num: number) => {
    const pad = String(num).padStart(2, '0');
    return Boolean(checked[`mission-${pad}`] || checked[`mission-clear-${pad}`]);
  };

  const unlockedWaystoneCount = [4, 6, 8, 9, 17, 18, 19, 20, 28, 31].filter(
    isWaystoneCleared,
  ).length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Connection map showing how Gran Pulse areas and teleport stones connect. Click a region
            to filter missions or click any Waystone to jump directly. Waystones unlocked:{' '}
            <strong className="tabular-nums text-slate-900 dark:text-slate-100">
              {unlockedWaystoneCount}/10
            </strong>{' '}
            (M30 clears a Paling barrier rather than unlocking a Waystone).
          </p>
        </div>
        {selectedRegion !== 'ALL' && (
          <button
            type="button"
            onClick={() => onSelectRegion('ALL')}
            className="inline-flex min-h-8 items-center rounded-[2px] border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Show all regions
          </button>
        )}
      </div>

      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable Gran Pulse region map"
        className="overflow-x-auto pb-1"
      >
        <svg
          viewBox="0 0 924 406"
          role="group"
          aria-label="Gran Pulse Map and Waystones"
          className="h-auto w-full min-w-[680px] rounded-[2px] border border-slate-200/80 bg-slate-50 font-sans dark:border-slate-800 dark:bg-slate-950/80"
        >
          <title>Gran Pulse Map and Waystones</title>

          {/* Legend bar */}
          <g transform="translate(20, 18)">
            <circle cx="8" cy="10" r="5.5" className="fill-amber-500 dark:fill-amber-400" />
            <text
              x="20"
              y="14"
              fontSize="11.5"
              className="fill-slate-700 font-medium dark:fill-slate-300"
            >
              Waystone (10)
            </text>

            <rect
              x="136"
              y="4.5"
              width="11"
              height="11"
              rx="2.5"
              className="fill-rose-500 dark:fill-rose-400"
            />
            <text
              x="154"
              y="14"
              fontSize="11.5"
              className="fill-slate-700 font-medium dark:fill-slate-300"
            >
              Paling barrier (M12, M30, M34)
            </text>

            <circle cx="364" cy="10" r="5.5" className="fill-sky-500 dark:fill-sky-400" />
            <text
              x="376"
              y="14"
              fontSize="11.5"
              className="fill-slate-700 font-medium dark:fill-slate-300"
            >
              Cleared
            </text>

            <circle cx="448" cy="10" r="5.5" className="fill-emerald-500 dark:fill-emerald-400" />
            <text
              x="460"
              y="14"
              fontSize="11.5"
              className="fill-slate-700 font-medium dark:fill-slate-300"
            >
              5★
            </text>
          </g>

          {/* Physical Connections */}
          <line
            x1="216"
            y1="326"
            x2="296"
            y2="326"
            strokeWidth="2.2"
            className="stroke-sky-500 dark:stroke-sky-400"
          />
          <line
            x1="388"
            y1="280"
            x2="388"
            y2="204"
            strokeWidth="2.2"
            className="stroke-emerald-500 dark:stroke-emerald-400"
          />

          {/* Archylte -> M30 (Haerii) -> M34 -> Faultwarrens */}
          <line
            x1="280"
            y1="126"
            x2="182"
            y2="126"
            strokeWidth="2.2"
            strokeDasharray="6 4"
            className="stroke-rose-500 dark:stroke-rose-400"
          />
          <rect
            x="189"
            y="95"
            width="84"
            height="21"
            rx="5"
            strokeWidth="1.2"
            className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/80 dark:stroke-rose-400/80"
          />
          <text
            x="231"
            y="109.5"
            textAnchor="middle"
            fontSize="10"
            className="fill-rose-800 font-medium tabular-nums dark:fill-rose-200"
          >
            M30 → Haerii
          </text>
          <rect
            x="189"
            y="134"
            width="84"
            height="21"
            rx="5"
            strokeWidth="1.2"
            className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/80 dark:stroke-rose-400/80"
          />
          <text
            x="231"
            y="148.5"
            textAnchor="middle"
            fontSize="10"
            className="fill-rose-800 font-medium tabular-nums dark:fill-rose-200"
          >
            M34 → Trials
          </text>

          <line
            x1="524"
            y1="118"
            x2="568"
            y2="118"
            strokeWidth="2.2"
            className="stroke-sky-500 dark:stroke-sky-400"
          />
          <line
            x1="742"
            y1="126"
            x2="760"
            y2="146"
            strokeWidth="2.2"
            className="stroke-sky-500 dark:stroke-sky-400"
          />
          <line
            x1="833"
            y1="216"
            x2="833"
            y2="268"
            strokeWidth="2.2"
            className="stroke-amber-500 dark:stroke-amber-400"
          />
          <line
            x1="760"
            y1="326"
            x2="718"
            y2="326"
            strokeWidth="2.2"
            className="stroke-rose-400 dark:stroke-rose-400"
          />

          {/* Internal Archylte Steppe gates spaced cleanly around Vallis line at x=388 */}
          <g transform="translate(244, 226)">
            <rect
              width="128"
              height="22"
              rx="5"
              strokeWidth="1.2"
              className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/80 dark:stroke-rose-400/80"
            />
            <text
              x="64"
              y="14.5"
              textAnchor="middle"
              fontSize="10"
              className="fill-rose-800 font-medium tabular-nums dark:fill-rose-200"
            >
              M12 → W. Benchland
            </text>
          </g>
          <g transform="translate(404, 226)">
            <rect
              width="124"
              height="22"
              rx="5"
              strokeWidth="1.2"
              className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/80 dark:stroke-sky-400/80"
            />
            <text
              x="62"
              y="14.5"
              textAnchor="middle"
              fontSize="10"
              className="fill-sky-800 font-medium tabular-nums dark:fill-sky-200"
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
                className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-sky-600 [&:focus-visible>rect]:stroke-[3px] dark:[&:focus-visible>rect]:stroke-sky-300"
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
                  rx="10"
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                  className={
                    isSelected
                      ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400'
                      : `fill-white dark:fill-slate-900 ${reg.strokeCls}`
                  }
                />
                <text
                  x={reg.x + 12}
                  y={reg.y + 24}
                  fontSize="13.5"
                  fontWeight="700"
                  className="fill-slate-900 dark:fill-slate-100"
                >
                  {reg.label}
                </text>
                <text
                  x={reg.x + 12}
                  y={reg.y + 42}
                  fontSize="10.5"
                  className="fill-slate-600 dark:fill-slate-400"
                >
                  {reg.sublabel}
                </text>

                {reg.waystones.length > 0 ? (
                  reg.waystones.map((ws, idx) => {
                    const fiveStar = isWaystoneFiveStar(ws);
                    const cleared = isWaystoneCleared(ws);
                    const stateLabel = fiveStar
                      ? '5-starred'
                      : cleared
                        ? 'cleared'
                        : 'not cleared';
                    const chipX = reg.x + 12 + idx * 54;
                    const chipY = reg.y + reg.h - 32;
                    return (
                      <g
                        key={ws}
                        role="button"
                        tabIndex={0}
                        aria-label={`Jump to Waystone Mission ${ws} (${stateLabel})`}
                        className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-sky-600 [&:focus-visible>rect]:stroke-[2.5px] dark:[&:focus-visible>rect]:stroke-sky-300"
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
                          strokeWidth="1.3"
                          className={
                            fiveStar
                              ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/75 dark:stroke-emerald-400'
                              : cleared
                                ? 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/75 dark:stroke-sky-400'
                                : 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/75 dark:stroke-amber-500'
                          }
                        />
                        <text
                          x={chipX + 24}
                          y={chipY + 14.5}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="600"
                          className={`tabular-nums ${
                            fiveStar
                              ? 'fill-emerald-800 dark:fill-emerald-200'
                              : cleared
                                ? 'fill-sky-800 dark:fill-sky-200'
                                : 'fill-amber-900 dark:fill-amber-200'
                          }`}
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
                    fontSize="10.5"
                    className="fill-slate-500 tabular-nums dark:fill-slate-400"
                  >
                    Nearest Waystone: M31
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 md:hidden">
        Scroll sideways to view the full diagram
      </p>
    </div>
  );
}
