import { updateCompanion } from '../../hooks/useCompanion';
import type { PlaystyleMode } from '../../types/guide';

export const PLAYSTYLE_LABELS: Record<PlaystyleMode, string> = {
  story: 'Story / Casual · Zero Missables',
  platinum: 'Platinum / Trophies',
  '100%': 'True 100%',
};

export function PlaystyleSelect({ playstyle }: { playstyle: PlaystyleMode }) {
  return (
    <label className="grid min-w-0 gap-1 text-xs">
      <span className="ff13-eyebrow">Playstyle mode</span>
      <select
        value={playstyle}
        onChange={(event) => updateCompanion({ playstyle: event.target.value as PlaystyleMode })}
        className="min-h-11 min-w-0 max-w-full rounded-[2px] border border-[#b6cbe2] bg-white px-3 font-medium text-[#0f1c2e] dark:border-sky-300/25 dark:bg-[#060b14] dark:text-sky-50"
      >
        <option value="story">{PLAYSTYLE_LABELS.story}</option>
        <option value="platinum">{PLAYSTYLE_LABELS.platinum}</option>
        <option value="100%">{PLAYSTYLE_LABELS['100%']}</option>
      </select>
    </label>
  );
}
