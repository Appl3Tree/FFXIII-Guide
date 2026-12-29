import { useEffect, useState } from 'react';
import { NotebookPen } from 'lucide-react';

interface ScratchpadBoxProps {
  noteKey: string;
  title?: string;
  value: string;
  onChange: (key: string, value: string) => void;
  placeholder?: string;
}

export function ScratchpadBox({
  noteKey,
  title,
  value,
  onChange,
  placeholder = 'Jot down farming targets, upgrade plans, or reminders for this section…',
}: ScratchpadBoxProps) {
  const [draft, setDraft] = useState(value);
  const inputId = `scratchpad-${noteKey}`;

  useEffect(() => {
    setDraft(value);
  }, [noteKey, value]);

  // Buffer keystrokes locally and commit on 250ms debounce to avoid re-rendering whole app per character
  useEffect(() => {
    if (draft === value) return;
    const timer = window.setTimeout(() => {
      onChange(noteKey, draft);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [draft, noteKey, value, onChange]);

  const contextLabel = title
    ? title.replace(/\s*notes$/i, '').trim()
    : '';
  const showContext =
    contextLabel.length > 0 && contextLabel.toLowerCase() !== 'personal';

  return (
    <div className="crystal-tile p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#0f1c2e] dark:text-sky-100"
        >
          <NotebookPen className="h-4 w-4 text-sky-700 dark:text-sky-300" aria-hidden="true" />
          <span>Personal notes</span>
          {showContext && (
            <span className="font-sans text-xs font-medium normal-case tracking-normal text-[#4a627d] dark:text-slate-400">
              · {contextLabel}
            </span>
          )}
        </label>
        {draft.length > 3500 && (
          <span className="font-mono text-xs tabular-nums text-[#4a627d] dark:text-slate-400">
            {draft.length} / 4000
          </span>
        )}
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
        className="w-full rounded-[2px] border border-[#b6cbe2] bg-white px-3 py-2 text-base text-[#0f1c2e] placeholder:text-[#4a627d] focus:border-sky-700 dark:border-sky-300/25 dark:bg-[#060b14] dark:text-sky-50 dark:placeholder:text-slate-400 dark:focus:border-sky-400 sm:text-sm"
      />
    </div>
  );
}
