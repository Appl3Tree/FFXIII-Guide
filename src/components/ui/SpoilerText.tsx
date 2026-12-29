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
            ? 'inline-flex min-h-8 min-w-8 items-center justify-center rounded-[2px] text-[#4a627d] hover:bg-sky-600/10 hover:text-[#0f1c2e] dark:text-slate-300 dark:hover:bg-sky-400/15 dark:hover:text-sky-100'
            : 'inline-flex min-h-7 max-w-full items-center gap-1.5 rounded-[2px] border border-[#b6cbe2] bg-[#eef4fa] px-2 py-0.5 text-left text-[#0f1c2e] hover:border-sky-600/60 hover:bg-sky-50 dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:bg-sky-900/50'
        }
        aria-label={revealed ? 'Hide revealed spoiler' : `Show spoiler for ${safe}`}
      >
        {revealed ? (
          <EyeOff className="h-4 w-4" aria-hidden="true" />
        ) : (
          <>
            <Eye className="h-3.5 w-3.5 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
            <span>{safe}</span>
            <span className="rounded-[2px] border border-sky-700/25 bg-white px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-sky-900 dark:border-sky-400/30 dark:bg-[#060b14] dark:text-sky-200">
              Show
            </span>
          </>
        )}
      </button>
    </span>
  );
}
