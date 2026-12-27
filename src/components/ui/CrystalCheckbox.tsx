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
  cyan: 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900 peer-checked:border-sky-600 peer-checked:bg-sky-600 dark:peer-checked:border-sky-400 dark:peer-checked:bg-sky-400 text-white dark:text-slate-950',
  amber:
    'border-amber-400 bg-amber-50/70 dark:border-amber-500/70 dark:bg-amber-500/10 peer-checked:border-amber-600 peer-checked:bg-amber-600 dark:peer-checked:border-amber-400 dark:peer-checked:bg-amber-400 text-white dark:text-slate-950',
  crimson:
    'border-amber-400 bg-amber-50/70 dark:border-amber-500/70 dark:bg-amber-500/10 peer-checked:border-amber-600 peer-checked:bg-amber-600 dark:peer-checked:border-amber-400 dark:peer-checked:bg-amber-400 text-white dark:text-slate-950',
  emerald:
    'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900 peer-checked:border-emerald-600 peer-checked:bg-emerald-600 dark:peer-checked:border-emerald-400 dark:peer-checked:bg-emerald-400 text-white dark:text-slate-950',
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
      className="relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/70"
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
        className={`flex h-5 w-5 items-center justify-center rounded border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-sky-600 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-sky-400 dark:peer-focus-visible:ring-offset-[#111827] ${ACCENT_STYLES[accent]}`}
      >
        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </span>
    </label>
  );
}
