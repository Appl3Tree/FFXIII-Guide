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

  // P3-01: Reset per-item reveal when switching chapters or toggling global Spoiler-Safe Mode
  useEffect(() => {
    setRevealed(false);
  }, [safe, real, spoilerSafe]);

  if (!isSpoiler || !spoilerSafe || safe === real) {
    return <span className={className}>{real}</span>;
  }

  return (
    <span className={`inline-flex max-w-full flex-wrap items-center gap-1.5 ${className}`}>
      {revealed && <span className="rounded border border-violet-400/35 bg-violet-500/15 px-1.5 py-0.5 text-violet-900 dark:text-violet-200">{real}</span>}
      <button
        type="button"
        onClick={(event) => { event.stopPropagation(); setRevealed((value) => !value); }}
        className={revealed
          ? 'inline-flex min-h-8 min-w-8 items-center justify-center rounded text-slate-700 hover:bg-violet-500/15 dark:text-slate-200'
          : 'inline-flex min-h-7 max-w-full items-center gap-1.5 rounded-lg border border-violet-500/45 bg-violet-500/10 px-2.5 py-0.5 text-left text-violet-950 transition hover:bg-violet-500/20 dark:text-violet-100'}
        aria-label={revealed ? 'Hide revealed spoiler' : `Reveal spoiler for ${safe}`}
      >
        {revealed ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <>
          <Eye className="h-4 w-4 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
          <span>{safe}</span>
          <span className="rounded bg-violet-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-900 dark:text-violet-200">Reveal</span>
        </>}
      </button>
    </span>
  );
}
