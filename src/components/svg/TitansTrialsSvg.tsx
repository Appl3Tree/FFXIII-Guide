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
  const isTrialFiveStar = (num: number) => {
    const pad = String(num).padStart(2, '0');
    return Boolean(checked[`mission-${pad}`]);
  };
  const isTrialCleared = (num: number) => {
    const pad = String(num).padStart(2, '0');
    return Boolean(checked[`mission-${pad}`] || checked[`mission-clear-${pad}`]);
  };

  const completedTrials = TRIAL_NODES.filter((n) => isTrialCleared(n.mission)).length;
  const m51Cleared = isTrialCleared(51);
  const m51FiveStar = isTrialFiveStar(51);

  const m51Label = spoilerSafe
    ? 'E7 · M51: Secret Final Trial (Genji Glove)'
    : 'E7 · M51: Attacus (Genji Glove)';
  const m51Aria = spoilerSafe
    ? `Jump to Mission 51 Secret Final Trial (${m51FiveStar ? '5-starred' : m51Cleared ? 'cleared' : 'not cleared'})`
    : `Jump to Mission 51: Attacus, the Soulless (${m51FiveStar ? '5-starred' : m51Cleared ? 'cleared' : 'not cleared'})`;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Choose one path through the Faultwarrens per run; repeat to clear all 17 trials.
            Clearing M35–M50 unlocks{' '}
            <strong className="text-slate-900 dark:text-slate-100">
              {spoilerSafe
                ? 'M51 Secret Final Trial (Genji Glove)'
                : 'M51 Attacus (Genji Glove)'}
            </strong>{' '}
            at any Tier D stone (D1–D4). Click any node to jump to its strategy.
          </p>
        </div>
        <span className="text-xs font-medium tabular-nums text-slate-600 dark:text-slate-300">
          {completedTrials + (m51Cleared ? 1 : 0)}/17 cleared
        </span>
      </div>

      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable Titan's Trials mission branching tree"
        className="overflow-x-auto pb-1"
      >
        <svg
          viewBox="0 0 960 478"
          role="group"
          aria-label="Titan's Trials Route Map (Missions 35–51)"
          className="h-auto w-full min-w-[680px] rounded-[2px] border border-slate-200/80 bg-slate-50 font-sans dark:border-slate-800 dark:bg-slate-950/80"
        >
          <title>Titan&apos;s Trials Route Map (Missions 35–51)</title>

          {/* Standard Tier Edges */}
          {TRIAL_EDGES.map(([from, to]) => {
            const a = NODE_BY_TIER[from]!;
            const b = NODE_BY_TIER[to]!;
            const bothFiveStar = isTrialFiveStar(a.mission) && isTrialFiveStar(b.mission);
            const bothCleared = isTrialCleared(a.mission) && isTrialCleared(b.mission);
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y + 24}
                x2={b.x}
                y2={b.y - 24}
                strokeWidth={bothCleared ? 2.2 : 1.5}
                className={
                  bothFiveStar
                    ? 'stroke-emerald-500 dark:stroke-emerald-400'
                    : bothCleared
                      ? 'stroke-sky-500 dark:stroke-sky-400'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                }
              />
            );
          })}

          {/* Outer-gutter unlock paths from Tier D (left & right rails) */}
          <path
            d="M 69 278 L 16 278 L 16 440 L 320 440"
            fill="none"
            strokeWidth="1.6"
            strokeDasharray="6 4"
            className={
              completedTrials === 16
                ? 'stroke-amber-500 dark:stroke-amber-400'
                : 'stroke-amber-400/70 dark:stroke-amber-500/60'
            }
          />
          <path
            d="M 891 278 L 944 278 L 944 440 L 640 440"
            fill="none"
            strokeWidth="1.6"
            strokeDasharray="6 4"
            className={
              completedTrials === 16
                ? 'stroke-amber-500 dark:stroke-amber-400'
                : 'stroke-amber-400/70 dark:stroke-amber-500/60'
            }
          />

          {/* Nodes A1..E6 */}
          {TRIAL_NODES.map((node) => {
            const fiveStar = isTrialFiveStar(node.mission);
            const cleared = isTrialCleared(node.mission);
            const isKeyReward = node.mission === 46 || node.mission === 45;
            const isTierD = node.tier.startsWith('D');
            const stateLabel = fiveStar ? '5-starred' : cleared ? 'cleared' : 'not cleared';

            return (
              <g
                key={node.tier}
                transform={`translate(${node.x - 66}, ${node.y - 24})`}
                onClick={() => onSelectMission(node.mission)}
                className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-sky-600 [&:focus-visible>rect]:stroke-[3px] dark:[&:focus-visible>rect]:stroke-sky-300"
                role="button"
                tabIndex={0}
                aria-label={`Jump to Mission ${node.mission}: ${node.mark} (${stateLabel})`}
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
                  rx="8"
                  strokeWidth={cleared ? '2' : '1.4'}
                  className={
                    fiveStar
                      ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/70 dark:stroke-emerald-400'
                      : cleared
                        ? 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/70 dark:stroke-sky-400'
                        : isKeyReward
                          ? 'fill-amber-50/80 stroke-amber-400 dark:fill-amber-950/45 dark:stroke-amber-400/80'
                          : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
                  }
                />
                <text
                  x="8"
                  y="16.5"
                  fontSize="10.5"
                  fontWeight="700"
                  className={`tabular-nums ${
                    fiveStar
                      ? 'fill-emerald-800 dark:fill-emerald-300'
                      : cleared
                        ? 'fill-sky-800 dark:fill-sky-300'
                        : 'fill-sky-700 dark:fill-sky-300'
                  }`}
                >
                  {node.tier} · M{node.mission}
                </text>
                {isTierD && (
                  <text
                    x="124"
                    y="16"
                    textAnchor="end"
                    fontSize="8.5"
                    fontWeight="600"
                    className="fill-amber-700 tabular-nums dark:fill-amber-300"
                  >
                    →M51
                  </text>
                )}
                <text
                  x="8"
                  y="30.5"
                  fontSize="10"
                  fontWeight="600"
                  className="fill-slate-900 dark:fill-slate-100"
                >
                  {node.mark}
                </text>
                <text
                  x="8"
                  y="42"
                  fontSize="9.2"
                  className={
                    isKeyReward && !cleared
                      ? 'fill-amber-800 font-medium dark:fill-amber-200'
                      : 'fill-slate-600 dark:fill-slate-400'
                  }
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
            className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-sky-600 [&:focus-visible>rect]:stroke-[3px] dark:[&:focus-visible>rect]:stroke-sky-300"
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
              rx="9"
              strokeWidth="2"
              className={
                m51FiveStar
                  ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/75 dark:stroke-emerald-400'
                  : m51Cleared
                    ? 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/75 dark:stroke-sky-400'
                    : 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/65 dark:stroke-amber-400'
              }
            />
            <text
              x="160"
              y="20"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              className={`tabular-nums ${
                m51FiveStar
                  ? 'fill-emerald-900 dark:fill-emerald-200'
                  : m51Cleared
                    ? 'fill-sky-900 dark:fill-sky-200'
                    : 'fill-amber-950 dark:fill-amber-100'
              }`}
            >
              {m51Label}
            </text>
            <text
              x="160"
              y="36.5"
              textAnchor="middle"
              fontSize="10"
              className={
                m51FiveStar
                  ? 'fill-emerald-700 dark:fill-emerald-300'
                  : m51Cleared
                    ? 'fill-sky-700 dark:fill-sky-300'
                    : 'fill-amber-800 dark:fill-amber-200'
              }
            >
              Spawns at D1, D2, D3, or D4 after clearing M35–M50
            </text>
          </g>
        </svg>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 md:hidden">
        Scroll sideways to view the full diagram
      </p>
    </div>
  );
}
