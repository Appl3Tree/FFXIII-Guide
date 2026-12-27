import { useEffect, useState } from 'react';
import { NotebookPen } from 'lucide-react';

interface ScratchpadBoxProps {
  noteKey: string;
  title: string;
  value: string;
  onChange: (key: string, value: string) => void;
  placeholder?: string;
}

export function ScratchpadBox({
  noteKey,
  title,
  value,
  onChange,
  placeholder = 'Track your current farm counts, missing catalysts, paradigm tweaks, or party build notes...',
}: ScratchpadBoxProps) {
  const [draft, setDraft] = useState(value);
  const inputId = `scratchpad-${noteKey}`;

  useEffect(() => {
    setDraft(value);
  }, [noteKey, value]);

  // P5-2: Buffer keystrokes locally and commit on 250ms debounce to avoid re-rendering whole app per character
  useEffect(() => {
    if (draft === value) return;
    const timer = window.setTimeout(() => {
      onChange(noteKey, draft);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [draft, noteKey, value, onChange]);

  return (
    <div className="crystal-panel rounded-xl p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="flex items-center gap-2 font-display text-base font-bold tracking-wide text-slate-900 dark:text-cyan-100"
        >
          <NotebookPen className="h-4 w-4 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
          {title}
        </label>
        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
          {draft.length}/4000
        </span>
      </div>
      <textarea
        id={inputId}
        rows={3}
        maxLength={4000}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          if (draft !== value) onChange(noteKey, draft);
        }}
        placeholder={placeholder}
        className="w-full rounded-lg border border-cyan-500/30 bg-white/85 px-3 py-2 text-base text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 dark:bg-slate-950/75 dark:text-slate-100 dark:placeholder:text-slate-400 sm:text-sm"
      />
    </div>
  );
}
