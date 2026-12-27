# FFXIII-Guide — Bespoke Technical & Visual Design Specification

**Title:** Final Fantasy XIII — 100% Perfect Game Companion  
**Slug:** `ff13`  
**Base URL:** `/FFXIII-Guide/`  
**Target Platforms:** PC (Steam / Microsoft Store), PS3, Xbox 360, Xbox One / Series X|S Backward Compatibility

---

## 1. Bespoke Visual Identity — "Cocoon Crystalline Telemetry"
Inspired directly by Final Fantasy XIII's iconic white-on-obsidian crystalline menu architecture, beveled glass panels, luminous cyan/ice telemetry readouts, and Gran Pulse emerald accents:
- **Typography:**
  - Display / Headings / Chapter Numerals: `Rajdhani` (sharp geometric sci-fi elegance echoing Cocoon HUD labels)
  - Body / Guide Prose: `Inter` (high-legibility reading comfort)
  - Telemetry / Stats / Formulas / Mission Codes: `JetBrains Mono`
- **Palette (Dark Default + Crisp Accessible Light Mode):**
  - Dark mode ("Cocoon Nocturne"): Deep midnight-sapphire canvas (`#040914`), frosted crystalline glass surfaces (`#081224/85` with `1px` cyan-ice hairline borders), luminous crystal cyan (`#22d3ee`), Gran Pulse emerald (`#34d399`), Point-of-No-Return amber (`#fbbf24`), fatal-trap crimson (`#fb7185`), Crystarium violet (`#a78bfa`).
  - Light mode ("Cocoon Daylight"): Clean alabaster-ice canvas (`#f3f8fc`), frosted white crystal cards with high-contrast slate ink (`#0f172a`), deep cerulean/emerald/amber/crimson accents passing WCAG AA contrast.
- **Bespoke Navigation Paradigm:**
  - Top **Crystalline Telemetry Header** displaying overall 100% completion ring, **Treasure Hunter safety counter** (221 tracked items: 102 weapons + 119 accessories), **64 Cie'th Stone Missions** counter, **35/36 Achievements** counter, `Ctrl/Cmd+K` Global Search trigger, **Spoiler-Safe Mode Toggle** (default ON), Theme Toggle, Backup (JSON Export/Import), and Firebase Auth/Cloud Sync control.
  - Primary 6-Tab Workspace Navigation:
    1. **Walkthrough (Ch. 1–13)** — Chronological chapter rail + active chapter briefing, mandatory red/amber **Point-of-No-Return** banners, missable Treasure Sphere & Enemy Intel checklists, boss/Eidolon paradigm strategies, and per-chapter personal scratchpad notes.
    2. **Treasure Hunter Vault (221)** — Complete 102-weapon matrix (6 characters × 8 Tier-1 → 8 Tier-2 → 1 shared Tier-3) + all 119 accessories grouped by family, explicit **Zero-Safe-Sell / Elemental Ring & Charm Recovery** alerts, Bhakti Oerba repair checklist, Upgrade Multiplier & Catalyst reference, and an interactive **Verified Weapon & Ring Upgrade Tree SVG Schematic**.
    3. **64 Cie'th Stone Missions** — Complete filterable/searchable Missions 01–64 tracker (Rank D/C/B/A, Waystone, Paling, Circle, Titan's Trials, Key Rewards, 5-Star strategies), irreversible Mission 56–62 Circle warning, plus two interactive verified SVG diagrams: **Gran Pulse 8-Region & 10-Waystone Teleport Schematic** and **Titan's Trials (Faultwarrens) Missions 35–51 Branching Tree**.
    4. **Crystarium & Paradigms** — Stages 1–10 unlock timeline (boss names spoiler-gated), 6 Roles & Role Level 1–5 Self/Party Bonus tables, Stagger Gauge vs Chain Bonus breakdown, 5-Star Target Time formula + Gold Watch / low-tier weapon tips, and curated Paradigm Deck templates.
    5. **Achievements & Trophies (35/36)** — Complete PS3 (36 incl. Platinum *Ultimate Hero*) and Xbox/Steam (35) tracker with spoiler-safe descriptions and direct Treasure Hunter link.
    6. **Platforms & Farming** — PC Steam vs Microsoft Store vs PS3 vs Xbox 360/BC comparison matrix, Easy Mode common-vs-rare drop rules, FF13NovaFix Steam note, postgame Gil/Scarletite/Dark Matter/Trapezohedron farming route, and zero-DLC clarification.

## 2. Spoiler-Safe UX Rules
- **Default:** `spoilerSafe: true`.
- Chapter headers display neutral non-spoiler names (`Ch. 1: The Rail Escape` … `Ch. 13: The Final Approach`) until toggled or individually revealed.
- Plot boss identities, Eidolon names, Oerba/Bhakti/Orphan/Long Gui terminology, and late Story achievement flavor text render inside click-to-reveal `<SpoilerText>` pills.
- **Never Hidden:** Point-of-No-Return banners, "never sell/dismantle elemental rings or charms" Treasure Hunter warnings, and area-missable sphere/Enemy Intel checklists remain 100% visible at all times.

## 3. Custom Hand-Crafted Inline SVG Diagrams (3 Verified Schematics)
1. **`GranPulseSchematicSvg`** — Explicitly labeled *Verified Schematic Diagram* of all 8 Gran Pulse regions, 3 Paling barriers (M12, M30, M34), Chocobo jump (M14), and all 10 verified Waystone teleport nodes (M04, M06, M08, M09, M17, M18, M19, M20, M28, M31). Interactive click filters the mission list by region/waystone!
2. **`TitansTrialsSvg`** — Exact verified Faultwarrens branching DAG for Missions 35–51 (`A1` → `B1/B2` → `C1/C2/C3` → `D1–D4` → `E1–E6` + secret `M51 Attacus` from any D node), live-colored by the player's completed checkboxes! Clicking any node highlights/opens that mission.
3. **`TreasureUpgradeTreeSvg`** — Verified schematic of the 3-tier Weapon promotion flow (`8× Tier 1 → Catalyst → 8× Tier 2 → Trapezohedron → 1 Shared Tier 3`) and the critical Elemental Ring + Charm recovery flow (`Charm → ★ → Dismantle → Tier 1 Ring → Cobaltite → Tier 2 → Uraninite → Tier 3`, warning against premature `Mnar Stone → Twenty-Sided Die`).

## 4. Data & Sync Contract
- LocalStorage key: `ff13Guide.state.v2`
- Firestore path: `/users/{uid}/guides/ff13` (`schemaVersion: 2`, `{ checked, notes, preferences, guideSlug: 'ff13', schemaVersion: 2, updatedAt }`)
- Hardened `firestore.rules`, strict CSP in `index.html`, validated 1 MB JSON backup export/import, race-free Firebase Auth/Sync conflict resolution (`Keep Local`, `Keep Cloud`, `Merge`).
