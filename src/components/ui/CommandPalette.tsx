import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CornerDownLeft, Search } from 'lucide-react';
import { buildSearchIndex, runSearch } from '../../lib/search';
import type { SearchResultItem } from '../../types/guide';
import { ModalShell } from './ModalShell';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  spoilerSafe: boolean;
  onSelectResult: (item: SearchResultItem) => void;
}

const KIND_LABELS: Record<SearchResultItem['kind'], string> = {
  chapter: 'Chapter',
  checkpoint: 'Area',
  sphere: 'Treasure',
  missable: 'Missable',
  weapon: 'Weapon',
  accessory: 'Accessory',
  item: 'Item & Gear',
  mission: 'Mission',
  intel: 'Bestiary',
  analect: 'Analect',
  boss: 'Boss',
  achievement: 'Trophy',
  mechanic: 'Guide',
};

export function CommandPalette({
  open,
  onClose,
  spoilerSafe,
  onSelectResult,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasOpened, setHasOpened] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setHasOpened(true);
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  // Only build search index after CommandPalette is opened
  const index = useMemo(
    () => (open || hasOpened ? buildSearchIndex(spoilerSafe) : []),
    [open, hasOpened, spoilerSafe],
  );
  const results = useMemo(() => (open ? runSearch(query, index, 24) : []), [open, query, index]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keep keyboard-highlighted option scrolled into view
  useEffect(() => {
    if (!open || results.length === 0) return;
    const active = results[activeIndex];
    if (active) {
      document.getElementById(`cmd-res-${active.id}`)?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, open, results]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const picked = results[activeIndex];
      if (picked) {
        onSelectResult(picked);
        onClose();
      }
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="command-palette-title"
      title="Search Guide"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            maxLength={120}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search chapters, treasures, items, shops, enemies, missions, bosses, trophies…"
            aria-label="Search guide"
            aria-controls="command-palette-results"
            aria-activedescendant={
              results[activeIndex] ? `cmd-res-${results[activeIndex]!.id}` : undefined
            }
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950 sm:text-sm"
          />
        </div>

        {results.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
            No matching entries for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul
            id="command-palette-results"
            role="listbox"
            aria-label="Search results"
            className="max-h-80 space-y-1 overflow-y-auto pr-1"
          >
            {results.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <li
                  key={item.id}
                  id={`cmd-res-${item.id}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onSelectResult(item);
                    onClose();
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left ${
                    selected
                      ? 'bg-sky-50 text-slate-900 dark:bg-sky-500/15 dark:text-slate-100'
                      : 'text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={
                          item.kind === 'missable'
                            ? 'inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                            : 'rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }
                      >
                        {item.kind === 'missable' && (
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        )}
                        {KIND_LABELS[item.kind]}
                      </span>
                      {item.isMissable && item.kind !== 'missable' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          Missable
                        </span>
                      )}
                      <span className="truncate text-sm font-medium">{item.title}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                  {selected && (
                    <CornerDownLeft
                      className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span>↑↓ Move · Enter Open · Esc Close</span>
          <span role="status" aria-live="polite" className="tabular-nums">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>
    </ModalShell>
  );
}
