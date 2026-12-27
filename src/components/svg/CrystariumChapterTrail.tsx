export interface CrystariumTrailNode {
  id: string;
  shortLabel: string;
  title: string;
  percent: number;
  done: number;
  total: number;
}

interface CrystariumChapterTrailProps {
  nodes: readonly CrystariumTrailNode[];
  activeId: string;
  onSelect: (chapterId: string) => void;
}

/**
 * Interactive horizontal Crystarium Chapter Node Trail (Ch. 01 -> 13 -> Postgame).
 * Renders connected crystal diamond nodes that light up with player progress.
 */
export function CrystariumChapterTrail({
  nodes,
  activeId,
  onSelect,
}: CrystariumChapterTrailProps) {
  return (
    <div
      role="region"
      aria-label="Chapter progress trail"
      className="crystal-panel rounded-xl px-4 py-4 sm:px-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="ff13-eyebrow">Crystarium Story Path</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Select any crystal node to open that chapter
        </span>
      </div>

      <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ol className="relative flex min-w-[660px] items-center justify-between gap-1 px-2 py-2">
          {/* Connecting constellation line */}
          <li
            aria-hidden="true"
            className="pointer-events-none absolute left-5 right-5 top-[22px] h-px bg-gradient-to-r from-sky-500/30 via-violet-400/35 to-emerald-400/35 dark:from-sky-400/35 dark:via-violet-400/40 dark:to-emerald-400/40"
          />

          {nodes.map((node) => {
            const isActive = node.id === activeId;
            const isComplete = node.total > 0 && node.done >= node.total;
            const isStarted = node.done > 0 && !isComplete;

            return (
              <li key={node.id} className="relative z-10 flex flex-1 flex-col items-center">
                <button
                  type="button"
                  onClick={() => onSelect(node.id)}
                  aria-current={isActive ? 'step' : undefined}
                  title={`${node.title} — ${node.percent}% (${node.done}/${node.total})`}
                  className="group flex flex-col items-center gap-1.5 rounded-lg px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span
                    className={`relative flex h-7 w-7 items-center justify-center transition-transform group-hover:scale-110 ${
                      isActive ? 'scale-110' : ''
                    }`}
                  >
                    {/* Outer active crystal halo */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute h-6 w-6 rotate-45 rounded-[3px] border border-sky-500/60 bg-sky-400/15 dark:border-sky-300/75 dark:bg-sky-400/20"
                      />
                    )}
                    {/* Faceted crystal diamond */}
                    <span
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 rotate-45 rounded-[2px] border transition-colors ${
                        isComplete
                          ? 'border-emerald-500 bg-emerald-500 dark:border-emerald-400 dark:bg-emerald-400'
                          : isActive
                            ? 'border-sky-600 bg-sky-500 dark:border-sky-300 dark:bg-sky-400'
                            : isStarted
                              ? 'border-sky-500 bg-sky-500/40 dark:border-sky-400 dark:bg-sky-400/45'
                              : 'border-slate-300 bg-white group-hover:border-sky-400 dark:border-slate-600 dark:bg-[#0b1224] dark:group-hover:border-sky-300'
                      }`}
                    />
                  </span>

                  <span
                    className={`text-[11px] font-semibold tabular-nums ${
                      isActive
                        ? 'text-sky-700 dark:text-sky-300'
                        : isComplete
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-600 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-100'
                    }`}
                  >
                    {node.shortLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
