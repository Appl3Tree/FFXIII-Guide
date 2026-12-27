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
  checkpoint: 'Step',
  sphere: 'Sphere',
  missable: 'Missable',
  weapon: 'Weapon',
  accessory: 'Accessory',
  mission: 'Mission',
  intel: 'Intel',
  analect: 'Analect',
  boss: 'Boss',
  achievement: 'Trophy',
  mechanic: 'Mechanic',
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

  // P5-3: Only build search index after CommandPalette is opened
  const index = useMemo(
    () => (open || hasOpened ? buildSearchIndex(spoilerSafe) : []),
    [open, hasOpened, spoilerSafe],
  );
  const results = useMemo(() => (open ? runSearch(query, index, 24) : []), [open, query, index]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // P6-5 / P2-09: Keep keyboard-highlighted option scrolled into view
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
      title="Global Search"
      subtitle="Search walkthrough steps, missables, all 221 weapons/accessories, 64 missions, bosses & achievements."
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-700 dark:text-cyan-400"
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
            placeholder="Try: Growth Egg, Ember Ring, Mission 64, Belladonna Wand, Trapezohedron, Genji Glove..."
            aria-label="Search FFXIII guide"
            aria-controls="command-palette-results"
            aria-activedescendant={
              results[activeIndex] ? `cmd-res-${results[activeIndex]!.id}` : undefined
            }
            className="h-12 w-full rounded-xl border border-cyan-500/35 bg-white/95 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-500 dark:bg-slate-950/85 dark:text-slate-100 dark:placeholder:text-slate-400 sm:text-sm"
          />
        </div>

        {results.length === 0 ? (
          <p className="rounded-xl border border-dashed border-cyan-500/25 p-6 text-center text-sm text-slate-600 dark:text-slate-400">
            No matching entries for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul
            id="command-palette-results"
            role="listbox"
            aria-label="Search results"
            className="max-h-80 space-y-1.5 overflow-y-auto pr-1"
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
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                    selected
                      ? 'border-cyan-400 bg-cyan-500/15 text-slate-950 dark:text-cyan-50'
                      : 'border-cyan-500/15 bg-white/55 text-slate-800 hover:bg-cyan-500/10 dark:bg-slate-950/45 dark:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={
                          item.kind === 'missable'
                            ? 'inline-flex items-center gap-1 rounded border border-rose-500/45 bg-rose-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-800 dark:text-rose-200'
                            : 'rounded border border-cyan-500/35 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-800 dark:text-cyan-200'
                        }
                      >
                        {item.kind === 'missable' && (
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        )}
                        {KIND_LABELS[item.kind]}
                      </span>
                      {item.isMissable && item.kind !== 'missable' && (
                        <span className="inline-flex items-center gap-1 rounded border border-rose-500/45 bg-rose-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-800 dark:text-rose-200">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          Missable
                        </span>
                      )}
                      <span className="truncate text-sm font-semibold">{item.title}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                  {selected && (
                    <CornerDownLeft
                      className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-cyan-500/20 pt-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
          <span>↑↓ Navigate · ↵ Jump · Esc Close</span>
          <span role="status" aria-live="polite">
            {results.length} results shown
          </span>
        </div>
      </div>
    </ModalShell>
  );
}
