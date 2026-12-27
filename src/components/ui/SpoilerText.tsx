import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface SpoilerTextProps {
  safe: string;
  real: string;
  spoilerSafe: boolean;
  isSpoiler?: boolean;
  className?: string;
}

export function SpoilerText({
  safe,
  real,
  spoilerSafe,
  isSpoiler = true,
  className = '',
}: SpoilerTextProps) {
  const [revealed, setRevealed] = useState(false);

  // Reset per-item reveal when switching chapters or toggling global Spoiler-Safe Mode
  useEffect(() => {
    setRevealed(false);
  }, [safe, real, spoilerSafe]);

  if (!isSpoiler || !spoilerSafe || safe === real) {
    return <span className={className}>{real}</span>;
  }

  return (
    <span className={`inline-flex max-w-full flex-wrap items-center gap-1.5 ${className}`}>
      {revealed && (
        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
          {real}
        </span>
      )}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setRevealed((value) => !value);
        }}
        className={
          revealed
            ? 'inline-flex min-h-8 min-w-8 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
            : 'inline-flex min-h-7 max-w-full items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 text-left text-slate-800 hover:bg-slate-200/70 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700/80'
        }
        aria-label={revealed ? 'Hide revealed spoiler' : `Show spoiler for ${safe}`}
      >
        {revealed ? (
          <EyeOff className="h-4 w-4" aria-hidden="true" />
        ) : (
          <>
            <Eye className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <span>{safe}</span>
            <span className="rounded-full bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-inset ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
              Show
            </span>
          </>
        )}
      </button>
    </span>
  );
}
