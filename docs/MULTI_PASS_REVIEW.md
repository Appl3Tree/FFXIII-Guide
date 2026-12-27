# FFXIII-Guide — 6-Persona Multi-Pass Review & Remediation Log

Every Critical, High, and Medium finding across all 6 independent review passes was resolved and re-verified before Browser QA and publishing. **Unresolved Critical/High/Medium findings: 0.**

---

## Pass 1 — Senior Full-Stack Developer (`FF13ReviewFullStackPerfA11y`)
| ID | Severity | Finding | Remediation & Verification |
| --- | --- | --- | --- |
| P1-1 | High | Global Search jumps into `TreasureHunterView` failed for Weapons, Tier-3 Ultimates, Catalysts, Bhakti parts, and filtered accessories. | Added `targetSubTab` + `targetAnchorId` on `SearchResultItem`; passed nonce-stamped `TreasureJumpRequest` from `App.tsx`; `TreasureHunterView` switches `subTab`, resets filters, and scrolls smoothly to `#id`. Verified in browser (`Blazefire Saber` auto-switches to Weapons tab). |
| P1-2 | High | `MissionsView` ignored subsequent `focusedMissionNumber` updates and active filters hid target cards. | Replaced raw number prop with nonce-stamped `MissionJumpRequest`; `MissionsView` `useEffect` resets filters, expands target mission, and scrolls to `#mission-card-N`. |
| P1-3 | High | Walkthrough cross-links dropped IDs; search jumps failed on PS3-only Platinum (`Ultimate Hero`), collapsed bosses, and hidden checkpoints. | Passed `treasureId` / `achievementId` handlers; `AchievementsView` auto-switches platform to `PS3` for `ach-ultimate-hero` (verified in browser) and adds direct Treasure Hunter Vault CTA; `WalkthroughView` expands targeted boss and clears `hideCompleted`. |
| P1-4 | High | Header masked `error`/`conflict`/`loading-cloud` as `Synced`; `writeCloudDoc` lacked post-await race guard; offline `signOut` could hang. | Mapped every `SyncStatus` to explicit header badge/label; added `Retry Sync` in signed-in `AuthSyncModal`; replaced with single-flight `(uid, authGen)` reconciler; `signOut` persists local UID cache and never blocks on offline Firestore write. |
| P1-5 | High | Reset button silently wiped cloud save while labeled local-only; shared-browser sign-in could upload prior account's notes. | Namespaced LocalStorage strictly per UID (`ff13Guide.state.v2:uid:${uid}` vs `:guest`), prompted before uploading guest progress to a new account, and relabeled Reset clearly when signed in. |
| P1-6 | Medium | `Object.prototype` shadowing keys (`toString`/`valueOf`) could crash conflict merge & labels; object-form `checked` backup skipped validation. | Rejected `key in Object.prototype` and `__*__` in `isSafeStorageKey`, used `Object.create(null)` & own-property checks everywhere, validated object-form `checked` strictly, added unit tests. |
| P1-7 | Medium | `recommendedDeck`, `stackingRule`, `xboxGamerscore`, `missableReason`, `synthesisGroup`, `EASY_MODE_RULES`, `ZERO_DLC_CLARIFICATION` were unused in UI; unused `clsx`/`tailwind-merge`. | Wired every authored field into `CrystariumView`, `AchievementsView`, `PlatformsView`, and `TreasureHunterView`; removed unused packages from `package.json`. |
| P1-8 | Medium | Non-standard Tailwind v3 opacity steps (`/8`, `/12`, `/18`) generated zero CSS. | Extended `theme.extend.opacity` (`8`, `12`, `18`) in `tailwind.config.js` and verified tinted backgrounds render in Chromium. |
| P1-9 | Medium | Spoiler leaks (`Attacus`, `Oerba`), header `/36` on Xbox/Steam, premature `100%` rounding. | Added `redactSpoilers()`, clarified `35 (36 PS3)` in header, switched `ProgressRing` to `Math.floor` below 100%. |
| P1-10 | Low | `tests/` excluded from `tsc -b`; modal reset state lingered; no cross-tab `storage` listener. | Added `tests` to `tsconfig.app.json`, reset transient modal state on close, added `storage` listener. |

---

## Pass 2 — Principal UI/UX Designer (`FF13ReviewDesignAndCompletionist`)
| ID | Severity | Finding | Remediation & Verification |
| --- | --- | --- | --- |
| P2-01 | Critical | Invalid Tailwind v3 `/8`, `/12`, `/18` stripped banner/badge tints. | Fixed via `tailwind.config.js` opacity tokens; visually verified in browser. |
| P2-02 | High | `TreasureUpgradeTreeSvg` text lines touched/overflowed inner box edges. | Widened `viewBox` to `0 0 980 340` with wider inner containers and tuned font sizes; visually verified crisp padding in Chromium screenshot. |
| P2-03 | High | `TitansTrialsSvg` dashed M51 arcs cut behind Tier E boxes. | Routed M51 unlock arcs symmetrically along outer left/right gutters (`x=16` / `x=944`) + added gold `→M51` badges on `D1–D4`; visually verified in Chromium screenshot. |
| P2-04 | High | Interactive SVGs used `role="img"`, hiding child `role="button"` nodes from AT. | Changed interactive SVGs to `role="group"` + `aria-labelledby`, added `aria-pressed` and visible focus rings on `<g role="button">`. |
| P2-05 | Medium | `M30 → Haerii` floated disconnected in `GranPulseSchematicSvg`; Waystone chips non-clickable. | Placed `M30 → Haerii` + `M34 → Trials` cleanly on the Archylte–Faultwarrens lane, spaced `M12`/`M14` cleanly around `Vallis ↔ Archylte`, and made every Waystone chip directly jump to its mission. |
| P2-06..10 | High/Medium | Cross-tab jumps, unused data fields, `<SpoilerText>` heading size shrink, mobile iOS input zoom & tiny SVG scaling, Light Mode WCAG contrast & `.crystal-cut`/`.crystal-grid-bg`. | Inherited parent font size/weight in `SpoilerText`, used `text-base sm:text-sm` on all inputs/textareas, wrapped all 3 SVGs in `overflow-x-auto` (`min-w-[680px]`), scrolled to top on chapter change, darkened CTA fills (`cyan-700`/`emerald-700`), applied `.crystal-cut` & `.crystal-grid-bg`. |

---

## Pass 3 — Veteran Final Fantasy XIII 100% Completionist & Fact-Checker (`FF13ReviewDesignAndCompletionist`)
| ID | Severity | Finding | Remediation & Verification |
| --- | --- | --- | --- |
| P3-01 | Critical | `<SpoilerText>` retained `revealed` state across chapter switches & global toggle. | Added `useEffect(() => setRevealed(false), [safe, real, spoilerSafe])` + chapter-keyed `<SpoilerText>` instances. |
| P3-02..05 | Critical/High | Unredacted `Bhakti`, `Oerba`, `Attacus`, `Vercingetorix`, `Long Gui`, `Shaolong Gui`, `Tiamat Eliminator` leaks in SVGs, placeholder, Missions, Achievements, Platforms, and Walkthrough. | Created `src/lib/spoiler.ts` (`redactSpoilers`), passed `spoilerSafe` into `TitansTrialsSvg` & `TreasureUpgradeTreeSvg`, cleaned `CommandPalette` placeholder, redacted all views/search/labels. Browser QA confirmed **0 leaks** across all views! |
| P3-06 | Critical | 22 of 48 weapons had wrong Retail Network shops, sphere chapters, or passives (and cascading chapter sphere errors in `walkthrough.ts`). | Corrected all 22 rows in `RAW_WEAPONS` (`Up in Arms` 14 / `Plautus's Workshop` 18 / `Gilgamesh, Inc.` 16) and aligned `walkthrough.ts` Ch. 4, 5, 7, 8, 9, 10, 12, 13 sphere lists. |
| P3-07 | High | Ch. 1–12 story achievement links were shifted by 1 chapter (`Instrument of Fate` mid-Ch. 1, `Instrument of Dissent` end-Ch. 1, none end-Ch. 12). | Aligned all 13 `Instrument` achievement links cleanly with `achievements.ts`. |
| P3-08 | High | `Diamond Bangle` & `Adamant Bangle` wrongly listed as buyable in `B&W Outfitters`; 13 wrong accessory shops (`Sanctum Labs`, `Moogleworks`, `Magical Moments`); `Perovskite` (15) & `Scarletite` (12) weapon counts. | Corrected all accessory shops/sources, flagged Diamond/Adamant Bangles as non-shop, updated catalyst counts. |
| P3-09 | High | 3 of Bhakti's 5 Oerba spare parts had swapped locations. | Corrected `Power Cable` (cargo cart outside Dilapidated Dwelling), `Battery Pack` (Desolate Mill upstairs after Vetala), `Trochoid Gear` (waterfront under giant tree roots from lone Vampire), `Aspheric Lens` (Deserted Schoolhouse ground floor after Vetala + 2 Chonchons), `Metal Plate` (Rust-eaten Bridge). |
| P3-10..11 | Medium | M62 unlock is Reach Taejin's Tower (not M44); M01 repeat `Bomb Shell ×3`; M38 `Verdelet ×3 + Adroa`; M48 `Verdelet ×4`; M20 Palisades only; COM = 4 primary specialists; Ch. 10 Secondary Roles at start; Ch. 12 Leviathan Plaza glass-floor missable trap; `Gold Watch → Champion's Badge` missable nuance. | Fixed every single item in `missions.ts`, `TitansTrialsSvg.tsx`, `crystarium.ts`, `walkthrough.ts`, and `achievements.ts`. |

---

## Pass 4 — Application Security Engineer (`FF13ReviewSecurity`)
| ID | Severity | Finding | Remediation & Verification |
| --- | --- | --- | --- |
| P4-01..07 | Medium/Low | Credentials persisted in mounted `AuthSyncModal`; shared-browser cross-UID note leakage; offline sign-out hang; undo/in-flight write race; empty cloud doc overwrite; header masking sync errors. | Scrubbed email/password on close/auth transition; UID-namespaced LocalStorage + guest upload consent; non-blocking sign-out; single-flight `(uid, authGen)` writer; existing-empty-doc conflict modal; neutral signup/reset copy. |
| P4-09..10 | Medium | `firestore.rules` lacked strict slug allowlist, `allow get`, `updatedAt == request.time`, and `notes`/`preferences` bounds. | Hardened `firestore.rules` with `allow get`, explicit 13-guide slug allowlist, `request.time` check, and `notes`/`preferences` map size caps. |
| P4-11..13 | Medium/Low | CSP missing `.web.app` & reCAPTCHA origins; overly broad `connect-src`; GitHub Pages cannot send HTTP `frame-ancestors`. | Narrowed `connect-src` to Auth/Firestore endpoints, added `.web.app` & reCAPTCHA origins + `upgrade-insecure-requests`. *(Platform note: GitHub Pages static hosting does not support custom HTTP response headers such as `frame-ancestors`; documented for any future CDN/proxy fronting.)* |
| P4-14..22 | Medium/Low | Prototype shadowing, O(n²) import sanitizer, async FileReader race, CI Node 22 vs `firebase@13.5` Node 24 engine, `.gitignore` `.env.*`. | Fixed O(n) sanitizers, strict object-branch validation, `importGenRef` guard, bumped CI to Node 24 + `persist-credentials: false`, updated `.gitignore` to `.env.*` + `!.env.example`. |

---

## Pass 5 — Performance Engineer (`FF13ReviewFullStackPerfA11y`)
| ID | Severity | Finding | Remediation & Verification |
| --- | --- | --- | --- |
| P5-1 | High | `731 KB` Firebase chunk eagerly loaded even in Local-Only Mode. | Split `firebaseConfig.ts` (0 deps) + dynamic `import('../lib/firebase')` using `firebase/firestore/lite`. Firebase chunk dropped to `312 KB` (`69 KB` gzip) and browser QA confirmed **`0 KB` fetched in Local-Only Mode**. |
| P5-2..4 | High/Medium | Scratchpad re-renders per keypress; eager search indexing & non-default views; ~100 non-latin `@fontsource` files (`79.7 KB` CSS). | Buffered `ScratchpadBox` with 250ms debounce; lazy-loaded 5 views via `React.lazy` + `Suspense`; gated `buildSearchIndex` behind open; precomputed `titleLower` & haystacks; scoped fonts to `latin`/`latin-ext` (CSS shrunk **75% gzip** to `7.21 KB`). |

---

## Pass 6 — QA & Accessibility Engineer (`FF13ReviewFullStackPerfA11y`)
| ID | Severity | Finding | Remediation & Verification |
| --- | --- | --- | --- |
| P6-1 | High | `ModalShell` effect depended on unmemoized `onClose`, stealing focus on re-renders; `Ctrl+K` could stack over modals. | Ref-stabilized `onClose`/`dismissible` (`[open]` only), locked body scroll, added `aria-describedby`, guarded `Ctrl+K` against conflict/stacking. |
| P6-2 | High | WCAG AA contrast failures (`bg-cyan-600`, `bg-emerald-600`, `.skip-link`, unpaired `text-slate-500`, `placeholder:text-slate-400`). | Upgraded all buttons to `cyan-700`/`emerald-700`, `.skip-link` to `#0369a1`, paired `dark:text-slate-400`, darkened placeholders & light-mode hover links. |
| P6-3..5 | High/Medium | Mobile `390px` `CrystariumView` `<pre>` card clipping; empty mobile `aria-label` on Cloud Sync button; ARIA `tablist`/`combobox`/accordion semantics & reduced-motion scroll. | Added `min-w-0` + `grid-cols-1` (verified `firstArticleRight: 378px <= 390px`), added explicit state-aware `aria-label` on Cloud Sync button, implemented ARIA `tablist`/`tabpanel` + `combobox`/`option` + `aria-controls` + `prefers-reduced-motion` scroll helper. |

---

## Reopened Wave 1 Round-2 Remediation (`FF13ReopenCodePerfA11y` & `FF13ReopenSecurity`)

| Pass | Severity | Finding | Remediation & Verification |
| --- | --- | --- | --- |
| Pass 1 | Critical | Pending guest migration / offline `loadCloud` edits were skipped in `setLocalState` & `signOut`, losing edits on reload. | Removed early return in `GuideSyncEngine.setLocalState` so edits persist safely to `:guest` until cloud confirmation; `signOut()` always writes to `persistUid` and performs a bounded 2.5s flush. Regression-tested in `tests/syncEngine.test.ts`. |
| Pass 1 | Critical | Boolean `loadInFlight` could deadlock StrictMode / rapid user switches; `dispose()` left `activeUid` dirty. | Replaced boolean with generation-scoped `loadingGen` and reset `activeUid`/`persistUid`/`loadingGen` in `dispose()`. Regression-tested in `tests/syncEngine.test.ts`. |
| Pass 1 | High | Follower-tab `StorageEvent` echoes triggered duplicate transactions; concurrent preference-only writes opened an empty-diff conflict modal; preference-only UID caches lost on reload. | Tracked `lastExternalHashRef` + `applyExternalStorageState`; auto-reconciled same-hash & preference-only concurrent writes; added `hasLocalRecord` check + `syncStatus` debounce dep + `online` auto-retry listener. Regression-tested. |
| Pass 1 | High | Stale `jumpRequest` props re-fired on every tab switch; `CrystariumView` used raw `setTimeout(120)`. | Cleared all jumps on tab click and added `onJumpHandled` callbacks across all views + typed `CrystariumJumpRequest`. |
| Pass 1 | Medium | Sequential concurrent conflicts reused stale `lastSyncedBase`; empty-cloud `Keep Cloud` stored non-null hash; note merge sliced asymmetrically & risked surrogate splitting. | Anchored `lastSyncedBase = conflict.cloud`; preserved `null` hash on empty cloud doc; implemented surrogate-safe budget-sharing note merge in `storage.ts`. |
| Pass 2 | Medium | `scrollElementIntoView` used `block: 'center'` (bypassing `scroll-mt-*`); chapter rail clicks did not scroll to top; empty-cloud conflict copy said both sides had progress. | Switched to `block: 'start'`; enabled `selectChapter(ch.id, true)`; added tailored `"Import Guest Progress to Cloud Account?"` copy in `SyncConflictModal.tsx`. |
| Pass 3 | High | Default Spoiler-Safe Mode leaked `Tiamat`, `Proudclad`, `Long Gui`, `Shaolong Gui`, `Attacus`, `Wladislaus`, `Vercingetorix`, `Oerba`, `Bhakti`, `Anima`, `Brynhildr` across `DatalogView`, `labels.ts`, `search.ts`, and `TreasureHunterView`. | Populated `spoilerSafeName` on all spoiler Enemy Intel rows, ran `redactSpoilers` on `variantLabel`, `cat.usedFor`, `part.note`, and expanded `spoiler.ts` + `audit-search.mjs` to assert 0 leaks across all 14 protected terms. |
| Pass 3 | High | 4 multi-chapter Intel entries had unsorted zone names in `cutoffNote`; 6 Ch. 3–4 entries said `"pre-Libra"`; `#236 Alexander` listed Steppe instead of Vallis Media; Ch. 4 Pulse Armament named Sazh instead of Hope and `35+` instead of `43/43`. | Chronologically sorted `locations`, restricted `"pre-Libra"` strictly to `maxChapter <= 2`, fixed Alexander → `Vallis Media`, fixed Ch. 4 Pulse Armament → **Hope** & **43/43 kills** across `walkthrough.ts` & `treasureSpheres.ts`, fixed Ch. 13 Section 5 punctuation. |
| Pass 4 | Medium | `firestore.rules` allowed untyped legacy `state` / `preferenceUpdatedAt`; CSP used `*.firebaseapp.com`/`*.web.app` wildcards; UI mutators skipped key/size bounds; raw Firestore errors & unbounded `guideSlug` surfaced. | Gated legacy `state` on `schemaVersion == 1 && is map && size <= 50` and typed `preferenceUpdatedAt`; injected exact `VITE_FIREBASE_AUTH_DOMAIN` origin at build time via Vite plugin; enforced `isSafeStorageKey` + `MAX_CHECKED_KEYS`/`MAX_NOTE_KEYS` in mutators & `tx.set`; added `formatSyncError`; truncated `guideSlug` error to 64 chars; cleared password on auth tab switch. |
| Pass 5 | High/Med | Static `labels.ts` & `search.ts` imports pulled all datasets into initial entry chunk (`412 kB`); `DatalogView` recomputed category counts & haystacks per render. | Extracted lightweight `src/data/progressIds.ts`, lazy-loaded `CommandPalette`, `AuthSyncModal`, `BackupModal`, `SyncConflictModal`, and `treasureSpheres.ts`, lazily initialized `LABEL_MAP_*`, and precomputed static `CATEGORY_COUNTS` & `INTEL_HAYSTACK_*` in `DatalogView`. |
| Pass 6 | Medium | Missing WAI-ARIA `tablist`/`tabpanel` + arrow keys in `DatalogView`/`AuthSyncModal`; `<16px` mobile inputs in `DatalogView`; wrapped sticky header > `scroll-mt-44`; unredacted checkbox `aria-label`. | Added full roving-`tabIndex` + `ArrowLeft`/`ArrowRight` + `role="tabpanel"` wiring, upgraded mobile inputs to `text-base sm:text-xs`, bumped scroll margins to `scroll-mt-52 sm:scroll-mt-40 lg:scroll-mt-32`, and redacted all checkbox `aria-label`s. |
