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
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={displayPct}
      aria-valuetext={`${displayPct}%`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-slate-800"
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
          strokeLinecap="round"
          className="text-sky-600 dark:text-sky-400"
        />
      </svg>
      <span
        className="absolute font-semibold tabular-nums text-slate-900 dark:text-slate-100"
        style={{ fontSize: size <= 42 ? '10px' : '12px' }}
      >
        {displayPct}%
      </span>
    </div>
  );
}
