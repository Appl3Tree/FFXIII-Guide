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
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200"
        >
          <NotebookPen className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
          <span>Personal notes</span>
          {showContext && (
            <span className="font-normal text-slate-500 dark:text-slate-400">
              · {contextLabel}
            </span>
          )}
        </label>
        {draft.length > 3500 && (
          <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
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
        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-900 sm:text-sm"
      />
    </div>
  );
}
