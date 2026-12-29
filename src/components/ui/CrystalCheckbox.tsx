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
  cyan: 'border-[#89b0d4] bg-white dark:border-sky-400/45 dark:bg-[#060b14] peer-checked:border-sky-700 peer-checked:bg-sky-700 dark:peer-checked:border-sky-300 dark:peer-checked:bg-sky-400 text-white dark:text-[#060b14]',
  amber:
    'border-amber-600/70 bg-amber-50/70 dark:border-amber-400/70 dark:bg-amber-500/10 peer-checked:border-amber-700 peer-checked:bg-amber-700 dark:peer-checked:border-amber-300 dark:peer-checked:bg-amber-400 text-white dark:text-[#060b14]',
  crimson:
    'border-rose-600/70 bg-rose-50/70 dark:border-rose-400/70 dark:bg-rose-500/10 peer-checked:border-rose-700 peer-checked:bg-rose-700 dark:peer-checked:border-rose-300 dark:peer-checked:bg-rose-400 text-white dark:text-[#060b14]',
  emerald:
    'border-[#89b0d4] bg-white dark:border-emerald-400/45 dark:bg-[#060b14] peer-checked:border-emerald-700 peer-checked:bg-emerald-700 dark:peer-checked:border-emerald-300 dark:peer-checked:bg-emerald-400 text-white dark:text-[#060b14]',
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
      className="relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[2px] hover:bg-sky-600/10 dark:hover:bg-sky-400/10"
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
        className={`flex h-5 w-5 items-center justify-center rounded-[2px] border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-sky-600 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-sky-300 dark:peer-focus-visible:ring-offset-[#060b14] ${ACCENT_STYLES[accent]}`}
      >
        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </span>
    </label>
  );
}
