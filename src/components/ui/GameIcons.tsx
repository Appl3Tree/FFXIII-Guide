import type { ReactNode } from 'react';
import type { RoleCode } from '../../types/guide';
import { GameEmblem } from './GameEmblem';

const MENU_GLYPHS = {
  walkthrough: <>
    <path d="M12 2 21.5 12 12 22 2.5 12Z" strokeOpacity=".55" />
    <path d="m16.8 6.5-2.5 7.8-7.1 3.2 2.5-7.8Z" fill="currentColor" fillOpacity=".19" />
    <path d="m16.8 6.5-4.8 5.5-4.8 5.5M12 2v3m0 14v3M2.5 12h3m13 0h3" />
  </>,
  missions: <>
    <path d="M8.2 3.8 14.8 2 17.7 7.6 16.8 17.8 13.8 21 5.9 18.6 6.7 9.1Z" fill="currentColor" fillOpacity=".16" />
    <path d="m14.8 2-2.7 6.3 1.7 12.7m-4.6-11 3.1-2.4 2 2-3.4 4.9-1.9-1.7m-5.8 7.8 3.9 1.4h10.8l2.9-1.4" />
  </>,
  treasure: <>
    <path d="M14 11a5.25 5.25 0 1 1-3 3" strokeOpacity=".75" />
    <path d="m4 15 2.3 2.3m-1.4-1.4-2.7 2.7 1.2 1.2 2.7-2.7m.4-2.4L15 4l5.6-1.1L19.3 8 7.6 16.3z" fill="currentColor" fillOpacity=".14" />
    <path d="m11.7 10.8 5.2-4.6M16 13.7l1.6 1.6-1.6 1.6-1.6-1.6z" />
  </>,
  crystarium: <>
    <path d="M12 2.5 15 8.7 21.5 12 15 15.3 12 21.5 9 15.3 2.5 12 9 8.7Z" fill="currentColor" fillOpacity=".15" />
    <path d="m12 7 2.7 5-2.7 5-2.7-5zm-6-2-1 1m14-1 1 1M5 18l1 1m14-1-1 1" />
  </>,
  bestiary: <>
    <path d="M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4M2 12h4m12 0h4M12 2v4m0 12v4" />
    <circle cx="12" cy="12" r="6" strokeOpacity=".6" />
    <path d="m12 8 4 4-4 4-4-4z" fill="currentColor" fillOpacity=".18" />
  </>,
  missables: <>
    <path d="M12 2.25 21 11 12 21.75 3 11Z" fill="currentColor" fillOpacity=".14" />
    <path d="m3 11 4.2 1.9L12 21.75l4.8-8.85L21 11" strokeOpacity=".58" />
    <path d="M12 6.6v5.8m0 3v.75" strokeWidth="1.9" />
  </>,
  trophies: <>
    <path d="m3 9 4.7 2.9L12 5l4.3 6.9L21 9l-2.3 9.4H5.3Z" fill="currentColor" fillOpacity=".18" />
    <path d="M5.3 18.4 6 21h12l.7-2.6M12 2v1.1m0 9.3 1.5 1.6-1.5 1.6-1.5-1.6z" />
  </>,
  reference: <>
    <path d="M3 5 9.8 4l2.2 2 2.2-2L21 5v14l-6.8-1-2.2 2-2.2-2L3 19Z" fill="currentColor" fillOpacity=".13" />
    <path d="M12 6v14m-6-9 3-.6m6 0 3 .6m-12 3 3-.6m6 0 3 .6" />
  </>,
  items: <>
    <path d="M3 8.1 12 3l9 5.1v8.5L12 22l-9-5.4z" fill="currentColor" fillOpacity=".14" />
    <path d="m3 8.1 9 5.3 9-5.3M12 13.4V22M7.4 5.6l9.2 5.2v3.6" />
  </>,
  farming: <>
    <path d="M3 5h18v14H3z" fill="currentColor" fillOpacity=".13" />
    <path d="M7 2.5v2.25m5-2.25v2.25m5-2.25v2.25M7 19v2.5m5-2.5v2.5m5-2.5v2.5M5.7 12h3l2-3.5 2.8 6.9 1.9-3.4h2.9" />
  </>,
  accessory: <>
    <path d="m8 5 4-3 4 3-4 4z" fill="currentColor" fillOpacity=".2" />
    <path d="M15.1 6.3a7.8 7.8 0 1 1-6.2 0m6.2 3a5.1 5.1 0 1 1-6.2 0M8 5h8" />
  </>,
  catalyst: <>
    <path d="m12 2 5 8-5 12-5-12z" fill="currentColor" fillOpacity=".14" />
    <path d="M12 2v20M7 10h10M5.5 8 2 12l3.5 4M18.5 8l3.5 4-3.5 4" />
  </>,
  shroud: <>
    <path d="M8.5 3h7v4.6l3 3v7.9l-3 2.5h-7l-3-2.5v-7.9l3-3z" fill="currentColor" fillOpacity=".13" />
    <path d="M8.5 7.6h7m-10 5.4h4l2.5-2.1 2.5 2.1h4m-10.5 3h8" />
  </>,
  key: <>
    <path d="m14.6 2 6.4 4v5l-6.4 3.7-2-1.3-4 4H6.5v2.1H3.1v-3.2l7.6-7.6V6z" fill="currentColor" fillOpacity=".13" />
    <path d="m15.8 5.8 2.7 2.7-2.7 2.7-2.7-2.7z" />
  </>,
  shop: <>
    <path d="M4 3h16v13l-3 3H7l-3-3Z" fill="currentColor" fillOpacity=".13" />
    <path d="M7 6h10v7H7zM9 21h6m-3-2v2M9.4 15.8h5.2m-4.7-5.9 2.1-1.8 2.1 1.8" />
  </>,
} satisfies Record<string, ReactNode>;

export type GameIconName = 'journey' | keyof typeof MENU_GLYPHS;

export function GameIcon({ name, className = '' }: { name: GameIconName; className?: string }) {
  const classes = `ff13-game-icon ${className}`;
  return name === 'journey' ? <GameEmblem variant="crest" className={classes} /> : (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={classes}>
      {MENU_GLYPHS[name]}
    </svg>
  );
}

export function MenuCursor() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 12" className="ff13-menu-cursor">
      <path d="M.5 6 5 1 9.65 6 5 11zm9.7-4.25L15.8 6l-5.6 4.25z" fill="currentColor" />
      <path d="M.5 6 5 1v5zM10.2 1.75 15.8 6h-5.6z" className="ff13-cursor-facet" />
    </svg>
  );
}

const ROLE_GLYPHS: Record<RoleCode, ReactNode> = {
  COM: <>
    <path d="m12 2 2.7 4.5v8.1H9.3V6.5z" fill="currentColor" fillOpacity=".22" />
    <path d="M12 2v19.5m-6.1-7.2h12.2m-9.4 4.3L4.3 15V8.6l3-1.9m8 11.9 4.4-3.6V8.6l-3-1.9M10.5 21.5h3" />
  </>,
  RAV: <>
    <path d="m12 3 4.1 8.7-4.1 9.3-4.1-9.3z" fill="currentColor" fillOpacity=".24" />
    <path d="M12 3v18m-4.1-9.3h8.2M3 12l2.5-2.4m0 4.8L3 12m18 0-2.5-2.4m0 4.8L21 12M5 4.5l2 2m12-2-2 2" />
  </>,
  SEN: <>
    <path d="M12 2 20.6 7v9.3L12 22l-8.6-5.7V7Z" fill="currentColor" fillOpacity=".19" />
    <path d="M12 6.2 17.3 9v5.6L12 18l-5.3-3.4V9zM12 6.2V18m-5.3-3.4 10.6-5.6" />
  </>,
  SAB: <>
    <path d="M12 2.4 20.3 7v9.8L12 21.6l-8.3-4.8V7Z" fill="currentColor" fillOpacity=".16" />
    <path d="m5.4 9 6.6-3.8 5.3 3.1v6.3L12 17.8l-4.2-2.5v-4.6l4.2-2.3 2.8 1.7v3.3L12 15l-1.5-.9v-1.8l1.5-.9" />
  </>,
  SYN: <>
    <path d="m12 3 3.8 8.8L12 21l-3.8-9.2zM8.2 11.8 2 6.1l1.35 7.35 7.3 4.16m5.15-5.81L22 6.1l-1.35 7.35-7.3 4.16" fill="currentColor" fillOpacity=".2" />
    <path d="M12 3v18M2 6.1l6 8.3m14-8.3-6 8.3M8.2 11.8h7.6" />
  </>,
  MED: <>
    <path d="M10 6h4v4h4v4h-4v4h-4v-4H6v-4h4Z" fill="currentColor" fillOpacity=".22" />
    <path d="M3 9.5a9.4 9.4 0 0 1 6-6.3m6 0a9.4 9.4 0 0 1 6 6.3m0 5a9.4 9.4 0 0 1-6 6.3m-6 0a9.4 9.4 0 0 1-6-6.3" />
  </>,
};

export function RoleIcon({ role }: { role: RoleCode }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 shrink-0">
      {ROLE_GLYPHS[role]}
    </svg>
  );
}
