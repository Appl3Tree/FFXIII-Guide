# FFXIII-Guide — Automated & Real Browser QA Report

**Date:** 2026-12-26 (Reopened Wave 1 Final Verification)  
**Final Verification:** Executed strictly AFTER all Round-2 6-persona remediation edits and the WebKit dark-mode `<select>` contrast fix.

---

## 1. Automated Verification Pipeline (All Green)
| Check | Command | Result | Key Metrics |
| --- | --- | --- | --- |
| TypeScript Strict Check (incl. `tests/`) | `npm run typecheck` | **PASS** | 0 errors (`tsc -b`) |
| ESLint 9 Flat Config | `npm run lint` | **PASS** | 0 errors, 0 warnings |
| Unit Tests (Vitest) | `npm test` | **PASS** | 3 files, **17/17 tests passing** (storage, proportional surrogate-safe note merge, 3-way merge, conflict-safe `GuideSyncEngine` retry/concurrent-write/StrictMode/preference reconciliation, search, spoiler-safe labels) |
| Data Integrity Audit | `npm run audit:data` | **PASS** | 13 chapters, **315 verified physical Treasure Spheres**, **221 Treasure Hunter items**, **64 missions (10 Waystones)**, **238 live Enemy Intel + 13 Analects**, 36 achievements, **938 unique trackable IDs** |
| Missables & Trap Audit | `npm run audit:missables` | **PASS** | All one-way chapters carry PONR banners, all missable checkpoints carry cutoff warnings, Ch. 4 & Ch. 12 Targeting Beacons / 3 Centaurion Blades / dual Elemental Ring recovery verified |
| Search Relevance & Spoiler Audit | `npm run audit:search` | **PASS** | **16/16 queries hit in top 5** across 937 indexed entries; **0 leaks** across all 14 protected spoiler terms |
| Production Build + SPA Fallback | `npm run build` | **PASS** | `dist/404.html` generated; initial entry `index.js` **148.54 kB (41.10 kB gzip)** (down 64% via `progressIds.ts` + lazy modals/datasets); `datalog.js` (11.72 kB gz), `treasureSpheres.js` (11.12 kB gz), `firebase.js` (72.62 kB gz) all code-split |
| Production Dependency Audit | `npm audit --omit=dev` | **PASS** | **0 vulnerabilities** (`firebase@13.5.1`) |

---

## 2. Real Headless Browser QA (`vite preview` @ `http://127.0.0.1:4173/FFXIII-Guide/`)
Tested against the production build across all 3 required viewports and all 7 workspace views:

| Viewport | Views Checked | Overflow Check (`scrollWidth / clientWidth`) | Result |
| --- | --- | --- | --- |
| **Desktop (`1440×900`)** | All 7/7 views (`Story`, `Treasure`, `Missions`, `Datalog`, `Combat`, `Trophies`, `Farming`) | `1440 / 1440` on all 7 views (0px overflow) | **PASS** |
| **Tablet (`768×1024`)** | All 7/7 views | `768 / 768` on all 7 views (0px overflow) | **PASS** |
| **Mobile (`390×844`)** | All 7/7 views | `390 / 390` on all 7 views (0px overflow) | **PASS** |

### Interactive Flows & Runtime Assertions Verified
- **Zero-Overhead Initial Load:** Initial network trace fetched only `index.js`, `vendor.js`, `index.css`, and latin fonts — **`firebase: false`, `datalog: false`, `treasureSpheres: false`**.
- **Per-Chapter Sphere Expand + Checkbox Toggle + Reload Persistence:** Expanded Chapter 1 `Show All 8 Spheres`, checked `#chk-ch01-cp-01` and `#chk-sph-ch01-01`, reloaded page, confirmed both remained checked and header read `Spheres 1/315`.
- **Spoiler-Safe Mode (default ON) & Zero Leak Audit:** Automated DOM scan across all 7 views confirmed **0 leaks** across all 14 terms (`Barthandelus`, `Orphan`, `Cid Raines`, `Long Gui`, `Shaolong Gui`, `Oerba`, `Bhakti`, `Tiamat`, `Wladislaus`, `Attacus`, `Vercingetorix`, `Proudclad`, `Anima`, `Brynhildr`). Toggling global Spoiler Mode OFF revealed them and toggling back ON re-hid cleanly.
- **Cross-View Global Search (`Ctrl+K`):**
  - `4 Silicone Oils` → switched to Chapter 9 Walkthrough and auto-expanded lazy Chapter 9 Treasure Spheres.
  - `Targeting Beacon` → switched to `DatalogView` with both `#intel-006` (Ch. 4, 975 HP) and `#intel-007` (Ch. 12, 15,840 HP) visible.
- **JSON Export → Reset → JSON Import Round-Trip:** Exported backup JSON via `BackupModal`, confirmed two-step Reset cleared `localStorage` checked keys to `[]`, uploaded the exported JSON via `<input type="file">`, and verified exact restoration of checked state.
- **Auth Modal Local-Only Fallback:** Opened `Cloud Sync & Account`, verified `Local-Only Mode` messaging, dismissed via `Escape`.
- **WebKit Dark-Mode `<select>` Defect Caught & Fixed:** Visual inspection of Mobile `DatalogView` caught a white native `<select>` background masking white dark-mode text; fixed via `color-scheme: dark` + `appearance-none` custom chevron and re-verified visually in a clean screenshot (`0` console errors, `0` failed requests, `390/390`).
- **Runtime Hygiene:** **0** app console errors, **0** uncaught page errors, **0** failed requests, **0 KB** Firebase SDK downloaded in Local-Only Mode.

### Visual SVG Verification (Headless Browser Screenshots)
1. **`TreasureUpgradeTreeSvg` (Desktop & Mobile):** Verified updated `Charm★ OR T3 Ring★ / Either recovers T1!` box, crisp padding, zero text clipping, spoiler-safe subtitle.
2. **`GranPulseSchematicSvg` (Desktop & Mobile):** All 8 regions, `M30 → Haerii`, `M34 → Trials`, `M12`/`M14`, all 10 Waystone chips, and spoiler-safe `Ch. 11 Terminus Village` verified.
3. **`TitansTrialsSvg` (Desktop & Mobile):** All 17 nodes (`A1–E6` + `SECRET E7 · M51: FINAL TRIAL`), symmetrical outer-gutter gold unlock rails, and `→M51` badges verified.

---

## 3. Full Playable Walkthrough Overhaul Verification (v2 — 79 Area Sections + Postgame Roadmap)
- **Automated Checks (post-overhaul):** `typecheck` PASS, `lint` PASS, `vitest` 17/17 PASS (including full-text walkthrough section search & spoiler-redaction regression test), `audit:data` PASS (**79 area sections** across Chapters 1–13 + Postgame, all 315 physical spheres mapped once, all checkpoints/bosses/missable Intel/achievement IDs validated with contiguous section ordering), `audit:missables` PASS, `audit:search` PASS (16/16 queries in top 5 across 1,016 indexed entries), `build` PASS with lazy-loaded chapter bundles (`ch01to03.js` 11.69 kB gz, `ch04to06.js` 12.18 kB gz, `ch07to09.js` 15.37 kB gz, `ch10to11.js` 11.27 kB gz, `ch12to13.js` 16.45 kB gz) and `dist/404.html`.
- **Independent 3-Slice Factual Route Audits:** Chapters 1–6, 7–10, and 11–13 + Postgame independently verified against Jegged, bover_87 (GameFAQs #78046), Gamer Corner extracted tables, Battle Mechanics (#59246), Lost_Nemo10 (#80345), Piggyback official pages, and Akizakki JP missables verification; all P0/P1/P2 findings remediated and re-audited.
- **Headless Chromium QA (`1440×900`, `768×1024`, `390×844`):**
  - **0** console errors, **0** uncaught page errors, **0** failed requests, **0px** horizontal overflow across Desktop (`1440/1440`), Tablet (`768/768`), and Mobile (`390/390`).
  - Verified inline sphere checkbox persistence across reload, `Ctrl+K` full-text walkthrough search (`Growth Egg` → Postgame Phase 1), working `ach-` linked achievement focus jumps (`#ach-treasure-hunter`), interleaved 7-section Chapter 2 Pulse Vestige order, accurate `Missables only` empty states, and visual inspection of Desktop, Tablet, and Mobile layouts (catching and fixing a 390px flex-row header squeeze on the chapter card).

---

## 4. Player-POV Inline Walkthrough & Equipment-Link Verification
- **Automated gates on the shipped bundle:** `npm run typecheck`, `npm run lint`, `npm test` (`4` files, `23/23` passing), `npm run audit:data` (`84` route sections, `315` inline spheres with `123` equipment links, `45` milestones, `27` bosses, `238` inline Enemy Intel entries, `64` inline missions, `13` inline Analects, `5` repair parts + final inspection, `938` unique IDs), `npm run audit:missables`, `npm run audit:search` (`16/16` top-5 hits across `1,173` entries, zero protected names in spoiler-safe titles/subtitles/keywords), `npm run build` (`dist/index.html` and `dist/404.html` byte-identical; entry `170.48 kB` / `51.37 kB` gzip; `firebase.js` `72.62 kB` gzip not requested in local mode), and `npm audit --omit=dev` (`0` advisories).
- **Real Chromium walkthrough & workspace QA (`1440×900`, `768×1024`, `390×844` against `vite preview`):**
  - Zero console errors, zero uncaught page errors, zero failed local asset requests, and `0px` document overflow across all `7` views at all `3` viewports.
  - Verified play-order placement across Chapters 1–13 and Postgame: Ch. 1 opening fight before the eight trussway pickups, live `11-E` cutoff (`5 → 4 → 1 → complete` only after both the spheres and the `12-E` Recon milestone), `Back to cutoff check` return, saved-area resume across reload, Ch. 2 seven-section party switches, Ch. 4 conditional Walker Spark Ring kept separate from automatic Vault registration, Ch. 7–9 progressive cutoffs and TV-raid Aerial Sniper, Ch. 11 three-person setup before the story/Yaschas split plus five ordered Bhakti parts shared with Treasure Hunter, Ch. 12 Plaza glass warning before both spheres without requiring glass collection for the bypass, and Ch. 13 final-ramp pickups before the statue and Narthex sweep after `sph-ch13-24`.
  - Verified keyboard focus retention on per-item spoiler reveal/hide, filtered-item Space completion, `Escape` closing the mobile chapter rail, combat-plan preservation across weapon reference detours, JSON backup export → reset → malformed-import rejection → restore, Local-Only account dialog, offline checklist toggling (`page.setOfflineMode(true)`), and `Missables only` keeping finite-item directions visible while hiding non-missable checkboxes.
  - Visually inspected all three schematics (`TreasureUpgradeTreeSvg`, `GranPulseSchematicSvg`, `TitansTrialsSvg`) on desktop and mobile (left and scrolled right edges), confirming zero clipped `<text>` bounding boxes, mobile scroll cues, and direct Waystone-to-mission card jumps.
  - **Verification boundary:** Chromium and automated scripts verify the web application, state transitions, and internal source cross-checks; live Firebase Auth/Firestore network transactions require configured project credentials, and gameplay mechanics are verified against published primary/veteran sources rather than an attached game binary.

---

## 5. Interactive Control & Stacking-Context QA Remediation Pass
- **Root Cause Caught & Fixed (`.crystal-panel` `<select>` occlusion):** Clicking native `<select>` dropdowns inside `.crystal-panel` (`backdrop-filter: blur(12px)`) painted the opened popup list behind subsequent `.crystal-panel` cards in WebKit / compositor-layered browsers — broken on all 4 selectors in `CrystariumView` (`Story point`, party character/role slots, `Character`) and the `All Chapters (1–13)` filter in `DatalogView`. Removed `backdrop-filter` from `.crystal-panel` (and sticky `<header>`), raised surface opacity for contrast, and standardized `CrystariumView` `<select>` controls with `appearance-none`, dark-safe `<option>` surfaces, custom `ChevronDown`, and preserved `:focus-visible` outlines.
- **Additional Live-Inspection Defects Fixed:**
  - Collapsed redundant spoiler-redacted chapter prefixes in `src/lib/spoiler.ts` (`Ch. 11 Ch. 11 Terminus Village` → `Ch. 11 Terminus Village`, `Ch. 13: Chapter 13 Final Area` → `Ch. 13: Final Area`) with a unit test across the full Spoiler-Safe search index.
  - Eliminated duplicate `[MISSABLE] [⚠ MISSABLE]` badges in `CommandPalette.tsx`.
  - Reset scroll position (`behavior: 'instant'`) on top-level tab switches after React commits the new view, and scrolled the active nav tab horizontally into view on narrow viewports without affecting vertical scroll.
- **Verification (after final edit):** `npm run typecheck`, `npm run lint`, `npm test` (`24/24` passing), `npm run audit:data`, `npm run audit:missables`, `npm run audit:search`, `npm run build` (`dist/index.html` === `dist/404.html`), plus real browser visual inspection of clicked/opened `<select>` popups in `CrystariumView` (Dark + Light, Desktop + Mobile) and `DatalogView`, clean `CommandPalette` badges, clean `Taming Pole` source text, and verified tab scroll reset (`1200 → 0`).

---

## 6. Inline Player-POV Telemetry, Gear Traps, Mission Briefings & Story-Order Pass
- **Self-contained play-along walkthrough enrichment:**
  - Added Chapter Briefing card (`WalkthroughView.tsx`) with chapter overview, party lead, Crystarium cap, revisit rule, live progress bar, and collapsible `Chapter N cutoffs at a glance` checklist.
  - Added inline Enemy Intel telemetry (`#slot`, round-accurate `HP`, `Stagger`, obtainable `Drops`, and progression-safe chapter availability cues that never leak early `Libra`) via `src/lib/routeContext.ts`.
  - Added inline Weapon/Accessory context (`character`, `specialProperty`, `synthesisGroup`, full catalyst upgrade chain, and item-specific `Keep` warnings on Elemental Rings, Elemental Charms, `Doctor's Code`, `Gold Watch`, `Hunter's Friend`, `Growth Egg`, and `Genji Glove` without falsely warning on buyable items).
  - Replaced regex-derived encounter inference with explicit authored `{ kind: 'hunt-plan', missionNumbers }` blocks across all 64 Chapter 11 routes and all 23 Postgame branches (`ch10to11.ts`, `ch12to13.ts`), enforced in `scripts/audit-data.mjs` (every mission result milestone MUST have a prior `hunt-plan` in the same section, with zero duplicates or orphans). Single-mission plans render open before the stone/fight; multi-mission postgame branches render compact expandable `<details>` plans before branch instructions. Separated **Cleared (unlocks reward/travel/story)** (`mission-clear-XX`) from **5★ (`L'Cie Paragon`)** (`mission-XX`) across `WalkthroughSectionCard.tsx`, `MissionsView.tsx`, `GranPulseSchematicSvg.tsx`, `TitansTrialsSvg.tsx`, and `labels.ts` while preserving 100% backwards compatibility with existing saves.
  - Added Analect titles/acquisitions and achievement conditions directly on route milestone beats, keeping hunt plans, enemy telemetry, and finite-gear warnings visible even under `Missable checkboxes only`.
- **Multi-source factual & play-order fixes:** Fixed Ch. 3 pre-`Alpha Behemoth` Libra instructions and non-returning enemy warnings + Executioner Ranger escorts (`ch01to03.ts`), Ch. 7 `Paladin` landmark (`Pedestrian Terraces`), Ch. 9 Rygdea trigger ordering before the forced landing battle (`ch07to09.ts`), Ch. 12 `Proudclad` #1 location (`Expressway`), Ch. 13 Form 1 all-elements-halved & Form 2 launch-attack guidance (`ch12to13.ts`), M01/M04–09/M11–12/M14/M18/M20–26/M58–63 strategy, repeat reward, and prerequisite accuracy (`missions.ts`, `MissionsView.tsx`, `platforms.ts`, `ch10to11.ts`, `ch12to13.ts`), and removed premature milestone links.
- **Verification (after final edit):** `npm run typecheck`, `npm run lint`, `npm test` (`4` files, `32/32` passing, including atomic legacy-5★ demotion, backup 3-way merge of `mission-clear-XX`, 64-mission spoiler-safe label audit, Mission 53 stone-guard vs. post-M30 hunt-plan placement, grouped postgame `<details>` hunt-plan ordering, and SSR play-order verification of Hunt Plan → Enemies → Cleared/5★ controls), `npm run audit:data`, `npm run audit:missables`, `npm run audit:search`, `npm run build` (`dist/index.html` === `dist/404.html`), and 3-viewport browser inspection (`1440×900`, `768×1024`, `390×844` in Dark + Light modes across Chromium & WebKit, verifying open `<select>` popups, immediate Dark→Light heading repaint, single + grouped `<details>` hunt-plan interaction, `0` console/page errors, `0px` overflow).

---

## 7. Client-Facing UX Redesign & Natural Player Vocabulary Overhaul
- **Visual & Layout Redesign (Zero AI-Slop Chrome):**
  - Replaced neon ambient glow blobs, `.crystal-grid-bg` graph paper, `.crystal-cut` sci-fi polygons, heavy glowing borders, and 3-font (`Rajdhani` + `JetBrains Mono`) dashboard styling with a calm Cocoon alabaster Light Mode (`#f8fafc` / `#ffffff`) and Obsidian-Slate Dark Mode (`#0b111c` / `#111827`) using `Inter` + `tabular-nums` (`index.css`, `tailwind.config.js`).
  - Converted the top brand/progress strip to scroll away naturally, leaving a single slim `44px` sticky underline tab bar (`Walkthrough`, `Treasure`, `Missions`, `Bestiary`, `Combat`, `Trophies`, `Farming`), and removed the permanent global crimson missables banner (`App.tsx`).
  - Flattened nested 4-deep card boxes across Walkthrough and all 6 reference views into clean outer containers with hairline dividers (`divide-y`) and borderless left-accent callouts (`.callout-info`, `.callout-warn`, `.callout-danger`), keeping `CrystalCheckbox`'s `40×40px` touch target intact.
  - Moved interactive SVG diagrams (`GranPulseSchematicSvg`, `TitansTrialsSvg`, `TreasureUpgradeTreeSvg`) into collapsible `<details>` disclosures so checklists & filters appear immediately on load, adapted all 3 SVGs cleanly to both Light and Dark modes, removed duplicate headings inside disclosures, and eliminated duplicate mobile swipe hints.
- **Natural Player-Facing Copy Rewrite (Zero Developer / QA Jargon):**
  - Removed all backend/engineering leaks (`VITE_FIREBASE_*`, `LocalStorage`, `Firestore security rules`, `UID`, `Path: /users/...`, raw `syncStatus` enums, raw `differingNoteKeys` IDs, `"validated JSON"`, `"queued for Cloud Sync"`, `"unions all"`, `"Local-Only Mode"`) from `AuthSyncModal`, `BackupModal`, `SyncConflictModal`, `useGuideProgress`, and `syncEngine`.
  - Removed all internal QA-bragging and schema phrasing (`"Multi-Source Verified"`, `"Verified counts"`, `"Vault"`, `"Codex"`, `"Verification Trigger"`, `"Irreversible World-State Notice"`, `"dummied rows"`, `"route checks"`, `"Missable checkboxes only"`, `"Confirm Enemy Intel tick"`, `"Datalog row"`, `"Postgame Phase 1..6"`, leaked Ch. 13 `"4 PROGRESSIVE TESSERACTS LOCKS"` author note, and scream-caps banners), rewrote `startHere.ts` in a warm human voice, and suppressed repeated generic `scanRule` boilerplate in `WalkthroughSectionCard.tsx`.
- **Verification (after final edit):** `npm run typecheck`, `npm run lint`, `npm test` (`4` files, `32/32` passing), `npm run audit:data`, `npm run audit:missables`, `npm run audit:search`, `npm run build` (`dist/index.html` === `dist/404.html`), and 3-viewport browser visual inspection (`1440×900` Dark + Light across Walkthrough, Missions + Light-Mode Gran Pulse SVG, Treasure Hunter, Bestiary, Combat, Farming, Save & Sync modal; `768×1024`; `390×844` WebKit Dark + Light; `0` console/page errors, `0px` horizontal overflow).

---

## 8. Bespoke Final Fantasy XIII Crystarium Starfield UX & GameFAQs-Grade Depth Pass
- **Bespoke FFXIII Atmosphere & Product Architecture:**
  - Established **Crystarium Starfield (Dark-first)** (`#070b15` subtle constellation starfield, frosted midnight-indigo cards with platinum top sheen, iridescent ice-blue & amethyst accents) paired with **Cocoon Porcelain (Light toggle)** (`#f3f6fb` / `#ffffff`) and self-hosted `Cinzel` display typography + `Inter` body copy (`tailwind.config.js`, `src/index.css`).
  - Crafted bespoke FFXIII vector art: `LcieCrest.tsx` (`XIII` crystal brand mark), `ChapterSceneBanner.tsx` (9 spoiler-safe atmospheric FFXIII horizon banners from Hanging Edge & Lake Bresha through Gran Pulse & Cradle), and interactive `CrystariumChapterTrail.tsx` (`01` → `13` → `★` node progression).
  - Built 3 new focused views wired under 7 top-level sections (`Journey`, `Walkthrough`, `Missables`, `Treasure Hunter`, `Hunts`, `Paradigms`, `Reference`) plus floating `↑ Top`:
    - `JourneyView.tsx`: Interactive Crystarium Chapter Node Trail, active chapter scene banner & 4-card progress summary, `Next Cutoff Ahead` spotlight with persisted review status, and Playthrough Version selector (`PS3 · 36 Trophies`, `PC · 35 Achievements + Easy Mode`, `Xbox · 35 Achievements`).
    - `MissablesView.tsx`: Dedicated consequence-driven cutoff tracker (`When to act` | `Later availability` | `How to stay safe`) with persisted `"I reviewed this warning"` status and category/status/search filters.
    - `ReferenceView.tsx`: Consolidated `Bestiary & Analects`, platform-aware `Trophies & Achievements`, and `Versions & Farming` hub preserving all deep-link search/reference jumps.
  - Elevated `WalkthroughView` & `WalkthroughSectionCard` into a Crystarium-node vertical timeline (`.crystarium-spine` + `.crystal-diamond`), responsive 2-column Treasure Sphere cards, `.ff13-boss-plate` encounters with authentic FFXIII 6-role jewel chips (`COM`/`RAV`/`SEN`/`SAB`/`SYN`/`MED`), and `Jump to area:` pill ribbon.
- **Multi-Source GameFAQs Veteran Depth & Boss Corrections (`ch01to03.ts`..`ch12to13.ts`, `walkthrough.ts`, `walkthroughBosses07to09.ts`, `docs/CONTENT_VERIFICATION.md`):**
  - Added exact Save Station shop unlocks & buy/skip verdicts (Ch. 2–13), exact Crystarium ability/CP milestones & Ch. 10 cheap secondary roles, enemy weaknesses/stagger tricks (e.g., Bomb 50%-HP Self-Destruct, Velocycle pre-stagger nullification, Sunleth Dry vs. Wet spawn guide), Ch. 7/9/11 CP & Gil loops (Palamecia Incentive Chips, Behemoth King vs. Megistotherian 6,600 CP, M24 repeat), Bhakti exact step-count reward table (`0/5k/7k/9k/10k`), and named boss attack telegraphs & paradigm-shift cues across all 13 chapters.
  - Fixed verified boss/location discrepancies: `Enki & Enlil` location (`Hemmed in Stone`), `Hecatoncheir` `Looming Wrath` (20s idle ATB-charge window vs. end-of-combo `Counter`), and `Proudclad 2` `<60% HP` `Limiters Deactivated` + ground-mode `Oneiric Maelstrom`.
- **Follow-up Hardening (Sync Merge & Journey Bookmark Gating):**
  - Updated `src/lib/storage.ts` so `hasMeaningfulProgress` and `isSameProgress` account for `preferences.reviewedCutoffs`, and `mergeStates` performs a 3-way merge of `reviewedCutoffs` (honoring deliberate un-reviews when a common `base` exists, unioning on guest→cloud sign-in) while falling back `local.preferences.platform ?? cloud.preferences.platform`. Updated `SyncConflictModal.tsx` to display reviewed-warning counts and differences when saves diverge on cutoff reviews.
  - Updated `src/components/views/JourneyView.tsx` to gate `activeBookmarkId` and the `Resume Walkthrough` label on `bookmarkChapterId(bookmarkedSectionId) === normalizedChapterId`, preventing cross-chapter bookmark anchors from suppressing scroll-to-top or targeting a missing section; added a separate `Resume bookmark (Ch. N)` button whenever the saved bookmark lives in another chapter.
  - Reset All Progress clears reviewed warnings alongside checked items and notes. It keeps the bookmark, chapter selection, game version, and display settings.
- **Regression coverage:** Backup round-trip for warning reviews and game version, guest-to-account merge, and concurrent saves that add a review on one device and undo a review on another. Browser scenarios: continuing a different chapter without a stale bookmark, resuming within the selected chapter, and opening a bookmark in another chapter.

## Shared Firestore Compatibility
- The Cloud Firestore Emulator (v1.19.8) passed 13 checks against the standalone XIII rules: authenticated owner operations, signed-out and cross-user denial, malformed writes, and access outside the XIII document path.
- A representative shared ruleset with the XIII validator added only to the `ff13` create/update path passed 11 checks. It accepted the FFVIII v2 `state` payload, FFIX revisioned writes, and FFTA/FFTA2 writes; dashboard owner access remained intact; an unexpected `state` field was rejected for XIII.
- This was a local emulator check, not a test of the currently deployed Firebase rules. No live rules were changed.
