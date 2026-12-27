import { Check } from 'lucide-react';

interface CrystalCheckboxProps {
  id: string;
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
  describedBy?: string;
  accent?: 'cyan' | 'amber' | 'crimson' | 'emerald';
}

const ACCENT_STYLES: Record<'cyan' | 'amber' | 'crimson' | 'emerald', string> = {
  cyan: 'border-cyan-500/60 peer-checked:border-cyan-400 peer-checked:bg-cyan-500 text-slate-950',
  amber: 'border-amber-500/60 peer-checked:border-amber-400 peer-checked:bg-amber-500 text-slate-950',
  crimson:
    'border-rose-500/60 peer-checked:border-rose-400 peer-checked:bg-rose-500 text-white',
  emerald:
    'border-emerald-500/60 peer-checked:border-emerald-400 peer-checked:bg-emerald-500 text-slate-950',
};

export function CrystalCheckbox({
  id,
  checked,
  onChange,
  ariaLabel,
  describedBy,
  accent = 'cyan',
}: CrystalCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-cyan-500/10"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 items-center justify-center rounded border-2 bg-white/80 transition dark:bg-slate-950/75 peer-focus-visible:ring-2 peer-focus-visible:ring-cyan-700 dark:peer-focus-visible:ring-cyan-400 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-offset-slate-950 ${ACCENT_STYLES[accent]}`}
      >
        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </span>
    </label>
  );
}
