interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  label: string;
}

export function ProgressRing({
  percent,
  size = 52,
  strokeWidth = 5,
  label,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const displayPct = clamped >= 100 ? 100 : Math.floor(clamped);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-grid shrink-0 place-items-center"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={displayPct}
      aria-valuetext={`${displayPct}%`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="col-start-1 row-start-1 -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-sky-900/15 dark:text-sky-300/15"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="butt"
          className="text-sky-700 dark:text-sky-400"
        />
      </svg>
      <span
        className={`col-start-1 row-start-1 font-mono font-normal tabular-nums leading-none text-[#0f1c2e] dark:text-sky-50 ${
          size <= 42 ? 'text-[10px]' : 'text-xs'
        }`}
      >
        {displayPct}%
      </span>
    </div>
  );
}
