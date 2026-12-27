interface TitansTrialsSvgProps {
  checked: Record<string, true>;
  onSelectMission: (missionNumber: number) => void;
  spoilerSafe: boolean;
}

interface TrialNode {
  tier: string;
  mission: number;
  mark: string;
  reward: string;
  x: number;
  y: number;
}

const TRIAL_NODES: TrialNode[] = [
  { tier: 'A1', mission: 35, mark: 'Gurangatch', reward: "Witch's Br.", x: 480, y: 48 },
  { tier: 'B1', mission: 36, mark: 'Amam ×2', reward: 'Uraninite', x: 300, y: 122 },
  { tier: 'B2', mission: 37, mark: 'Rafflesia', reward: 'Star Pend.', x: 660, y: 122 },
  { tier: 'C1', mission: 38, mark: 'Verdelet ×3 + Adroa', reward: 'Diamond B.', x: 190, y: 198 },
  { tier: 'C2', mission: 39, mark: 'Ochu', reward: 'Siltstone R.', x: 480, y: 198 },
  { tier: 'C3', mission: 40, mark: 'Verdelet ×2', reward: "Zealot's Am.", x: 770, y: 198 },
  { tier: 'D1', mission: 41, mark: 'Tonberry ×3', reward: "Doctor's C.", x: 135, y: 278 },
  { tier: 'D2', mission: 42, mark: 'Borgbear H.', reward: "Witch's Br.", x: 365, y: 278 },
  { tier: 'D3', mission: 43, mark: 'Borgbear H.', reward: 'Speed Sash', x: 595, y: 278 },
  { tier: 'D4', mission: 44, mark: 'Corrosive C.', reward: "General's B.", x: 825, y: 278 },
  { tier: 'E1', mission: 45, mark: 'Neochu', reward: "Hunter's Fr.", x: 100, y: 366 },
  { tier: 'E2', mission: 46, mark: 'Zirnitra', reward: 'Gilgamesh!', x: 252, y: 366 },
  { tier: 'E3', mission: 47, mark: 'Raktavija', reward: 'Mnar Stone', x: 404, y: 366 },
  { tier: 'E4', mission: 48, mark: 'Verdelet ×4', reward: '20-Sided Die', x: 556, y: 366 },
  { tier: 'E5', mission: 49, mark: 'Tyrant', reward: 'Part. Acc ×7', x: 708, y: 366 },
  { tier: 'E6', mission: 50, mark: 'Humbaba', reward: 'Scarletite', x: 860, y: 366 },
];

const TRIAL_EDGES: [string, string][] = [
  ['A1', 'B1'],
  ['A1', 'B2'],
  ['B1', 'C1'],
  ['B1', 'C2'],
  ['B2', 'C2'],
  ['B2', 'C3'],
  ['C1', 'D1'],
  ['C1', 'D2'],
  ['C2', 'D2'],
  ['C2', 'D3'],
  ['C3', 'D3'],
  ['C3', 'D4'],
  ['D1', 'E1'],
  ['D2', 'E2'],
  ['D2', 'E3'],
  ['D3', 'E4'],
  ['D3', 'E5'],
  ['D4', 'E6'],
];

const NODE_BY_TIER: Record<string, TrialNode> = Object.fromEntries(
  TRIAL_NODES.map((n) => [n.tier, n]),
);

export function TitansTrialsSvg({
  checked,
  onSelectMission,
  spoilerSafe,
}: TitansTrialsSvgProps) {
  const isTrialDone = (num: number) => {
    const pad = String(num).padStart(2, '0');
    return Boolean(checked[`mission-${pad}`] || checked[`mission-clear-${pad}`]);
  };
  const completedTrials = TRIAL_NODES.filter((n) => isTrialDone(n.mission)).length;
  const m51Done = isTrialDone(51);

  const m51Label = spoilerSafe
    ? 'SECRET E7 · M51: FINAL TRIAL (GENJI GLOVE)'
    : 'SECRET E7 · M51: ATTACUS (GENJI GLOVE)';
  const m51Aria = spoilerSafe
    ? `Jump to Mission 51 Secret Final Trial (${m51Done ? 'completed' : 'incomplete'})`
    : `Jump to Mission 51: Attacus, the Soulless (${m51Done ? 'completed' : 'incomplete'})`;

  return (
    <div className="crystal-panel rounded-2xl p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3
            id="titans-trials-svg-title"
            className="font-display text-lg font-bold tracking-wide text-slate-900 dark:text-cyan-100"
          >
            Titan&apos;s Trials (Faultwarrens) — Verified Missions 35–51 Tree
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Minimum 7 runs total: clear all 16 trials (M35–M50) to unlock secret{' '}
            <strong className="text-amber-800 dark:text-amber-300">
              {spoilerSafe
                ? 'M51 Secret Final Trial (Genji Glove #1)'
                : 'M51 Attacus (Genji Glove #1)'}
            </strong>{' '}
            at any Tier D node (D1–D4). Click any node to jump to its 5-Star strategy.
          </p>
        </div>
        <span className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-800 dark:text-emerald-200">
          Trials: {completedTrials + (m51Done ? 1 : 0)}/17
        </span>
      </div>

      <p className="mb-2 text-xs font-medium text-slate-700 dark:text-slate-300 md:hidden">Swipe across the diagram to see the right-hand branches.</p>
      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable Titan's Trials mission branching tree"
        className="overflow-x-auto pb-1"
      >
        <svg
          viewBox="0 0 960 478"
          role="group"
          aria-labelledby="titans-trials-svg-title"
          className="h-auto w-full min-w-[680px] rounded-xl border border-cyan-500/25 bg-slate-950/95"
        >
          <title>Titan&apos;s Trials Faultwarrens Branching Tree (Missions 35–51)</title>

          {/* Standard Tier Edges */}
          {TRIAL_EDGES.map(([from, to]) => {
            const a = NODE_BY_TIER[from]!;
            const b = NODE_BY_TIER[to]!;
            const bothDone = isTrialDone(a.mission) && isTrialDone(b.mission);
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y + 24}
                x2={b.x}
                y2={b.y - 24}
                stroke={bothDone ? '#34d399' : '#38bdf8'}
                strokeOpacity={bothDone ? 0.92 : 0.55}
                strokeWidth={bothDone ? 2.4 : 1.6}
              />
            );
          })}

          {/* P2-03: Clean outer-gutter unlock paths from Tier D (left & right rails, never cutting behind Tier E) */}
          <path
            d="M 69 278 L 16 278 L 16 440 L 320 440"
            fill="none"
            stroke="#fbbf24"
            strokeOpacity={completedTrials === 16 ? 0.92 : 0.58}
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <path
            d="M 891 278 L 944 278 L 944 440 L 640 440"
            fill="none"
            stroke="#fbbf24"
            strokeOpacity={completedTrials === 16 ? 0.92 : 0.58}
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />

          {/* Nodes A1..E6 */}
          {TRIAL_NODES.map((node) => {
            const done = isTrialDone(node.mission);
            const isKeyShop = node.mission === 46 || node.mission === 45;
            const isTierD = node.tier.startsWith('D');
            return (
              <g
                key={node.tier}
                transform={`translate(${node.x - 66}, ${node.y - 24})`}
                onClick={() => onSelectMission(node.mission)}
                className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-white [&:focus-visible>rect]:stroke-[3px]"
                role="button"
                tabIndex={0}
                aria-label={`Jump to Mission ${node.mission}: ${node.mark} (${done ? 'completed' : 'incomplete'})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectMission(node.mission);
                  }
                }}
              >
                <rect
                  width="132"
                  height="48"
                  rx="9"
                  fill={done ? '#064e3b' : isKeyShop ? '#2e1065' : '#0b1931'}
                  stroke={done ? '#34d399' : isKeyShop ? '#fbbf24' : '#38bdf8'}
                  strokeWidth={done ? '2.2' : '1.4'}
                />
                <text
                  x="8"
                  y="17"
                  fill={done ? '#6ee7b7' : '#7dd3fc'}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.tier} · M{node.mission}
                </text>
                {isTierD && (
                  <text
                    x="124"
                    y="16"
                    textAnchor="end"
                    fill="#fbbf24"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    →M51
                  </text>
                )}
                <text
                  x="8"
                  y="31"
                  fill="#f8fafc"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {node.mark}
                </text>
                <text
                  x="8"
                  y="42.5"
                  fill={isKeyShop ? '#fde68a' : '#94a3b8'}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.reward}
                </text>
              </g>
            );
          })}

          {/* Secret M51 Node */}
          <g
            transform="translate(320, 416)"
            onClick={() => onSelectMission(51)}
            className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-white [&:focus-visible>rect]:stroke-[3px]"
            role="button"
            tabIndex={0}
            aria-label={m51Aria}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectMission(51);
              }
            }}
          >
            <rect
              width="320"
              height="48"
              rx="10"
              fill={m51Done ? '#064e3b' : '#451a03'}
              stroke={m51Done ? '#34d399' : '#fbbf24'}
              strokeWidth="2.2"
            />
            <text
              x="160"
              y="20"
              textAnchor="middle"
              fill={m51Done ? '#a7f3d0' : '#fef3c7'}
              fontSize="12"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {m51Label}
            </text>
            <text
              x="160"
              y="37"
              textAnchor="middle"
              fill="#fde68a"
              fontSize="10"
              fontFamily="Inter, sans-serif"
            >
              Spawns at D1, D2, D3, or D4 after clearing all 16 trials (M35–M50)
            </text>
          </g>
        </svg>
      </div>
      <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400 sm:hidden">
        Swipe horizontally to inspect full Titan&apos;s Trials tree.
      </p>
    </div>
  );
}
