import { useId } from 'react';

interface AtbProgressBarProps {
  percent: number;
  secondaryPercent?: number;
  tone?: 'cyan' | 'emerald';
  size?: 'sm' | 'md';
  className?: string;
  label?: string;
}

function floorPercent(value: number): number {
  const clamped = Math.max(0, Math.min(100, value));
  return clamped >= 100 ? 100 : Math.floor(clamped);
}

export function AtbProgressBar({
  percent,
  secondaryPercent,
  tone = 'cyan',
  size = 'md',
  className = '',
  label,
}: AtbProgressBarProps) {
  const uid = useId().replace(/:/g, '');
  const primary = floorPercent(percent);
  const secondary =
    secondaryPercent !== undefined ? floorPercent(secondaryPercent) : undefined;

  const primaryGradId = `atb-fill-${uid}`;
  const secondaryGradId = `atb-sec-${uid}`;
  const heightCls = size === 'sm' ? 'h-2' : 'h-2.5';

  return (
    <div
      className={`atb-gauge ${heightCls} w-full ${className}`}
      role={label ? 'progressbar' : undefined}
      aria-label={label}
      aria-valuemin={label ? 0 : undefined}
      aria-valuemax={label ? 100 : undefined}
      aria-valuenow={label ? primary : undefined}
      aria-hidden={label ? undefined : true}
    >
      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-full w-full"
      >
        <defs>
          {tone === 'emerald' ? (
            <linearGradient id={primaryGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="68%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#d1fae5" />
            </linearGradient>
          ) : (
            <linearGradient id={primaryGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0369a1" />
              <stop offset="58%" stopColor="#38bdf8" />
              <stop offset="92%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#f0f9ff" />
            </linearGradient>
          )}
          {secondary !== undefined && (
            <linearGradient id={secondaryGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.65" />
              <stop offset="75%" stopColor="#38bdf8" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.85" />
            </linearGradient>
          )}
        </defs>
        {secondary !== undefined && secondary > 0 && (
          <rect
            x="0"
            y="0"
            width={secondary}
            height="10"
            fill={`url(#${secondaryGradId})`}
          />
        )}
        {primary > 0 && (
          <rect
            x="0"
            y="0"
            width={primary}
            height="10"
            fill={`url(#${primaryGradId})`}
          />
        )}
      </svg>
    </div>
  );
}
