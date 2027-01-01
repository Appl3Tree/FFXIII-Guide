import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type {
  Ff13AccessoryCatalogEntry,
  Ff13WeaponCatalogEntry,
} from '../../data/itemsCatalog';
import type { CrystariumStageEntry, RoleBonusEntry } from '../../data/crystarium';
import {
  formatDrop,
  getCachedBestiaryData,
  getNotableAffinities,
  loadBestiaryData,
  type LoadedBestiaryData,
} from '../../lib/bestiaryData';
import {
  enemyAvailabilityCue,
  formatEnemyHp,
  getAccessoryUpgradeLine,
  getInlineGearInfo,
  isSummonOnlyEnemy,
  type AccessoryLookup,
} from '../../lib/routeContext';
import { redactSpoilers } from '../../lib/spoiler';
import type {
  AchievementEntry,
  AnalectEntry,
  BhaktiPartEntry,
  CatalystInfo,
  CharacterId,
  CiethMission,
  EnemyIntelEntry,
  ParadigmSetup,
  RoleCode,
  TrapSeverity,
  WeaponFamily,
} from '../../types/guide';
import { CombatProfileMatrix } from './CombatProfileMatrix';
import { CrystalCheckbox } from './CrystalCheckbox';
import { GameIcon } from './GameIcons';
import { RolePill } from './ParadigmDeck';
import { SpoilerText } from './SpoilerText';

const TOGGLE_BTN =
  'crystal-btn inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-left text-xs uppercase text-sky-900 dark:text-sky-200';

const DOSSIER_PANEL =
  'crystal-tile mt-2 space-y-3 p-2.5 text-xs leading-relaxed text-[#283d57] dark:text-slate-300 sm:p-3.5';

const PALING_MISSION_SET = new Set([12, 30, 34]);
const CIRCLE_MISSION_SET = new Set([56, 57, 58, 59, 60, 61, 62]);

const MAX_STAGE_FOR_CHAPTER: Readonly<Record<number, number>> = {
  1: 0,
  2: 0,
  3: 2,
  4: 3,
  5: 4,
  6: 5,
  7: 6,
  8: 6,
  9: 7,
  10: 8,
  11: 9,
  12: 9,
  13: 10,
};

function canonicalItemKey(name: string): string {
  return name.replaceAll('’', "'").trim().toLowerCase();
}

export interface LoadedGearStatsCatalog {
  weaponsByName: ReadonlyMap<string, Ff13WeaponCatalogEntry>;
  ultimateByTier1: ReadonlyMap<string, Ff13WeaponCatalogEntry>;
  accessoriesByName: ReadonlyMap<string, Ff13AccessoryCatalogEntry>;
}

let cachedGearStats: LoadedGearStatsCatalog | null = null;
let gearStatsPromise: Promise<LoadedGearStatsCatalog> | null = null;

function loadGearStatsCatalog(): Promise<LoadedGearStatsCatalog> {
  if (cachedGearStats) return Promise.resolve(cachedGearStats);
  if (!gearStatsPromise) {
    gearStatsPromise = import('../../data/itemsCatalog')
      .then((m) => {
        const weaponsByName = new Map<string, Ff13WeaponCatalogEntry>();
        const ultimateByTier1 = new Map<string, Ff13WeaponCatalogEntry>();
        for (let i = 0; i < m.FF13_WEAPONS_CATALOG.length; i += 1) {
          const w = m.FF13_WEAPONS_CATALOG[i]!;
          if (i % 3 === 2 && i >= 2) {
            const t1 = m.FF13_WEAPONS_CATALOG[i - 2]!;
            ultimateByTier1.set(
              `${t1.character.toLowerCase()}|${canonicalItemKey(t1.name)}`,
              w,
            );
          } else {
            weaponsByName.set(canonicalItemKey(w.name), w);
          }
        }
        cachedGearStats = {
          weaponsByName,
          ultimateByTier1,
          accessoriesByName: new Map(
            m.FF13_ACCESSORIES_CATALOG.map((a) => [canonicalItemKey(a.name), a]),
          ),
        };
        return cachedGearStats;
      })
      .catch((error) => {
        gearStatsPromise = null;
        throw error;
      });
  }
  return gearStatsPromise;
}

export interface LoadedPrepGuideData {
  buildsByName: ReadonlyMap<
    string,
    {
      id: CharacterId;
      name: string;
      primary: Partial<Record<RoleCode, number>>;
      use: string;
      abilities: readonly { stage: number; role: RoleCode; ability: string; why: string }[];
      weapons: readonly { weapon: string; treasureId: string; source: string; why: string }[];
    }
  >;
  stages: readonly CrystariumStageEntry[];
  roleBonusesByRole: ReadonlyMap<RoleCode, RoleBonusEntry>;
}

let cachedPrepGuide: LoadedPrepGuideData | null = null;
let prepGuidePromise: Promise<LoadedPrepGuideData> | null = null;

function loadPrepGuideData(): Promise<LoadedPrepGuideData> {
  if (cachedPrepGuide) return Promise.resolve(cachedPrepGuide);
  if (!prepGuidePromise) {
    prepGuidePromise = Promise.all([
      import('../../data/characterBuilds'),
      import('../../data/crystarium'),
    ])
      .then(([buildsMod, crystMod]) => {
        const buildsByName = new Map<
          string,
          {
            id: CharacterId;
            name: string;
            primary: Partial<Record<RoleCode, number>>;
            use: string;
            abilities: readonly { stage: number; role: RoleCode; ability: string; why: string }[];
            weapons: readonly { weapon: string; treasureId: string; source: string; why: string }[];
          }
        >();
        for (const id of buildsMod.ROSTER) {
          const profile = buildsMod.CHARACTER_BUILDS[id];
          buildsByName.set(profile.name.toLowerCase(), { id, ...profile });
        }
        cachedPrepGuide = {
          buildsByName,
          stages: crystMod.CRYSTARIUM_STAGES,
          roleBonusesByRole: new Map(
            crystMod.ROLE_BONUSES.map((entry) => [entry.role, entry]),
          ),
        };
        return cachedPrepGuide;
      })
      .catch((error) => {
        prepGuidePromise = null;
        throw error;
      });
  }
  return prepGuidePromise;
}

function TrapPill({ severity }: { severity: TrapSeverity }) {
  if (severity === 'fatal') {
    return (
      <span className="hud-badge border-rose-600/40 bg-rose-50 text-rose-900 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200">
        Do not sell
      </span>
    );
  }
  if (severity === 'high-risk' || severity === 'limited') {
    return (
      <span className="hud-badge border-amber-600/40 bg-amber-50 text-amber-900 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200">
        Limited — keep
      </span>
    );
  }
  return (
    <span className="hud-badge border-[#b6cbe2] bg-[#eef4fa] text-[#283d57] dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-slate-200">
      Shop / Farmable
    </span>
  );
}

/* =========================================================================
   1. Enemy Inline Dossier (lazy bestiaryProfiles + linked extra rounds/parts)
   ========================================================================= */

interface EnemyInlineDossierProps {
  enemy: EnemyIntelEntry;
  panelId: string;
  displayName: string;
  spoilerSafe: boolean;
  chapterNumber?: number;
  defaultOpen?: boolean;
  preloadedBestiary?: LoadedBestiaryData | null;
}

export function EnemyInlineDossier({
  enemy,
  panelId,
  displayName,
  spoilerSafe,
  chapterNumber,
  defaultOpen = false,
  preloadedBestiary,
}: EnemyInlineDossierProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [bestiary, setBestiary] = useState<LoadedBestiaryData | null>(
    () => preloadedBestiary ?? getCachedBestiaryData(),
  );
  const [loadFailed, setLoadFailed] = useState(false);
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);

  useEffect(() => {
    if (!open || bestiary) return;
    let cancelled = false;
    void loadBestiaryData()
      .then((data) => {
        if (!cancelled) {
          setBestiary(data);
          setLoadFailed(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, bestiary]);

  const profile = bestiary?.profiles[enemy.id];
  const linkedExtras = bestiary?.extrasByIntelId.get(enemy.id) ?? [];
  const summonOnly = isSummonOnlyEnemy(enemy.id);
  const notable = getNotableAffinities(profile);

  const statParts = [
    `${enemy.category} · ${enemy.subcategory}`,
    formatEnemyHp(enemy),
    enemy.staggerPoint && enemy.staggerPoint !== '—' && enemy.staggerPoint !== 'None'
      ? `Stagger ${enemy.staggerPoint}`
      : null,
    profile?.level ? `Lv. ${profile.level}` : null,
    profile?.strength ? `STR ${profile.strength}` : null,
    profile?.magic ? `MAG ${profile.magic}` : null,
    profile?.cp && (chapterNumber === undefined || chapterNumber >= 3) ? `CP ${profile.cp}` : null,
  ].filter(Boolean);

  const commonDropText = formatDrop(enemy.commonDrop, profile?.commonDropRate);
  const rareDropText = formatDrop(enemy.rareDrop, profile?.rareDropRate);

  const availabilityCue = enemyAvailabilityCue(enemy, chapterNumber);
  const showRawCutoff =
    chapterNumber === undefined ||
    chapterNumber >= 3 ||
    !/\bLibra\b/i.test(enemy.cutoffNote);
  const cutoffDisplay = showRawCutoff
    ? clean(enemy.cutoffNote)
    : availabilityCue ?? clean(enemy.cutoffNote);

  return (
    <div className="pt-1">
      <button
        type="button"
        className={TOGGLE_BTN}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${open ? 'Hide' : 'Show'} full enemy details for ${displayName}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
        <span>{open ? 'Hide enemy details' : 'Enemy details'}</span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`Enemy details: ${displayName}`}
        hidden={!open}
        className={open ? DOSSIER_PANEL : 'hidden'}
      >
        {open && (
          <>
            <div className="space-y-1.5">
              <p className="font-medium tabular-nums text-slate-800 dark:text-slate-100">
                #{String(enemy.slot).padStart(3, '0')} · {statParts.join(' · ')}
              </p>

              <p className="tabular-nums">
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Drops:
                </strong>{' '}
                {summonOnly
                  ? 'None (summoned target — drops no battle spoils)'
                  : commonDropText === 'None' && rareDropText === 'None'
                    ? 'None'
                    : `Common: ${commonDropText} · Rare: ${rareDropText}`}
              </p>

              {notable.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {notable.map((aff) => (
                    <span
                      key={aff.element}
                      className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${aff.className}`}
                    >
                      {aff.label}: {aff.element}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {profile ? (
              <div className="border-t border-slate-200/80 pt-1 dark:border-slate-800">
                <CombatProfileMatrix profile={profile} spoilerSafe={spoilerSafe} />
              </div>
            ) : loadFailed ? (
              <p role="status" className="text-xs text-rose-700 dark:text-rose-300">
                Could not load affinities and status details. Try collapsing and reopening this panel.
              </p>
            ) : (
              <p role="status" className="text-xs text-slate-500 dark:text-slate-400">
                Loading affinities and status details…
              </p>
            )}

            {linkedExtras.length > 0 && (
              <div className="space-y-2.5 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                {linkedExtras.map((extra) => {
                  const safeExtraName = redactSpoilers(extra.name, true);
                  const isSpoilerExtra = safeExtraName !== extra.name;
                  const extraStats = [
                    `HP ${extra.hp}`,
                    `Stagger ${extra.staggerPoint}`,
                    extra.level ? `Lv. ${extra.level}` : null,
                    extra.strength ? `STR ${extra.strength}` : null,
                    extra.magic ? `MAG ${extra.magic}` : null,
                    extra.cp && (chapterNumber === undefined || chapterNumber >= 3) ? `CP ${extra.cp}` : null,
                  ].filter(Boolean);
                  const extraDrops =
                    extra.commonDrop || extra.rareDrop
                      ? [
                          extra.commonDrop
                            ? formatDrop(extra.commonDrop, extra.commonDropRate)
                            : null,
                          extra.rareDrop
                            ? formatDrop(extra.rareDrop, extra.rareDropRate)
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' / ')
                      : null;

                  return (
                    <div
                      key={extra.id}
                      className="space-y-1.5 rounded-[2px] border border-sky-700/25 bg-white/85 p-3 dark:border-sky-400/25 dark:bg-[#0b1324]"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="hud-badge border-sky-600/35 bg-sky-50 text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-200">
                          {extra.roleKind ?? 'Additional Form'}
                        </span>
                        <strong className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {isSpoilerExtra ? (
                            <SpoilerText
                              safe={safeExtraName}
                              real={extra.name}
                              spoilerSafe={spoilerSafe}
                            />
                          ) : (
                            extra.name
                          )}
                        </strong>
                      </div>
                      <p className="tabular-nums text-slate-600 dark:text-slate-300">
                        {extraStats.join(' · ')}
                      </p>
                      {extraDrops && (
                        <p className="tabular-nums text-slate-600 dark:text-slate-400">
                          <strong className="font-semibold text-slate-800 dark:text-slate-200">
                            Drop:
                          </strong>{' '}
                          {extraDrops}
                        </p>
                      )}
                      <CombatProfileMatrix profile={extra} spoilerSafe={spoilerSafe} />
                    </div>
                  );
                })}
              </div>
            )}

            <div className="space-y-1 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
              <p>
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Locations:
                </strong>{' '}
                {enemy.locations.map((loc) => clean(loc)).join(' · ')}
              </p>
              {enemy.missable ? (
                <p className="flex items-start gap-1.5 font-medium text-amber-900 dark:text-amber-300">
                  <GameIcon name="missables" className="mt-0.5 h-3.5 w-3.5" />
                  <span>{cutoffDisplay}</span>
                </p>
              ) : (
                <p className="text-slate-600 dark:text-slate-400">{cutoffDisplay}</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   2. Gear / Treasure Hunter Inline Dossier (Weapons, Accessories, Bhakti, Catalysts)
   ========================================================================= */

interface GearInlineDossierProps {
  gearId: string;
  panelId: string;
  buttonLabel: string;
  contextName: string;
  spoilerSafe: boolean;
  weaponsById: ReadonlyMap<string, WeaponFamily>;
  accessoriesById: ReadonlyMap<string, AccessoryLookup>;
  catalystsByName: ReadonlyMap<string, CatalystInfo>;
  catalystsById: ReadonlyMap<string, CatalystInfo>;
  bhaktiPartsById: ReadonlyMap<string, BhaktiPartEntry>;
  allBhaktiParts: readonly BhaktiPartEntry[];
  isChecked: (id: string) => boolean;
  onToggleGear: (id: string) => void;
  defaultOpen?: boolean;
  preloadedCatalog?: LoadedGearStatsCatalog | null;
}

export function GearInlineDossier({
  gearId,
  panelId,
  buttonLabel,
  contextName,
  spoilerSafe,
  weaponsById,
  accessoriesById,
  catalystsByName,
  catalystsById,
  bhaktiPartsById,
  allBhaktiParts,
  isChecked,
  onToggleGear,
  defaultOpen = false,
  preloadedCatalog,
}: GearInlineDossierProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [catalog, setCatalog] = useState<LoadedGearStatsCatalog | null>(
    () => preloadedCatalog ?? cachedGearStats,
  );
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);

  const weapon =
    weaponsById.get(gearId) ??
    weaponsById.get(gearId.replace(/^wpn-t[12]-/, ''));
  const accLookup = accessoriesById.get(gearId);
  const bhaktiPart = bhaktiPartsById.get(gearId);
  const catalystEntry = catalystsById.get(gearId);

  const needsStatsCatalog = Boolean(weapon || accLookup);

  useEffect(() => {
    if (!open || !needsStatsCatalog || catalog) return;
    let cancelled = false;
    void loadGearStatsCatalog()
      .then((data) => {
        if (!cancelled) setCatalog(data);
      })
      .catch(() => {
        // Static Treasure Hunter data remains fully visible even if stats chunk fails
      });
    return () => {
      cancelled = true;
    };
  }, [open, needsStatsCatalog, catalog]);

  if (!weapon && !accLookup && !bhaktiPart && !catalystEntry) return null;

  function findCatalystInfo(catalystText: string | undefined): CatalystInfo | undefined {
    if (!catalystText) return undefined;
    const exact = catalystsByName.get(canonicalItemKey(catalystText));
    if (exact) return exact;
    const lower = canonicalItemKey(catalystText);
    for (const [key, entry] of catalystsByName) {
      if (lower.startsWith(key)) return entry;
    }
    return undefined;
  }

  return (
    <div className="pt-1">
      <button
        type="button"
        className={TOGGLE_BTN}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={
          buttonLabel.toLowerCase().includes(contextName.toLowerCase())
            ? `${open ? 'Hide' : 'Show'} ${buttonLabel}`
            : `${open ? 'Hide' : 'Show'} ${buttonLabel.toLowerCase()} for ${contextName}`
        }
        onClick={() => setOpen((prev) => !prev)}
      >
        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
        <span>{open ? `Hide ${buttonLabel.toLowerCase()}` : buttonLabel}</span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`${buttonLabel}: ${contextName}`}
        hidden={!open}
        className={open ? DOSSIER_PANEL : 'hidden'}
      >
        {open && weapon && (() => {
          const t1Id = `wpn-t1-${weapon.id}`;
          const t2Id = `wpn-t2-${weapon.id}`;
          const t3Id = `wpn-t3-${weapon.character}`;
          const cat1 = findCatalystInfo(weapon.tier1Catalyst);
          const cat2 = findCatalystInfo(weapon.tier2Catalyst);
          const statsT1 = catalog?.weaponsByName.get(canonicalItemKey(weapon.tier1Name));
          const statsT2 = catalog?.weaponsByName.get(canonicalItemKey(weapon.tier2Name));
          const statsT3 = catalog?.ultimateByTier1.get(
            `${weapon.character}|${canonicalItemKey(weapon.tier1Name)}`,
          );

          const tierRows = [
            {
              tierLabel: 'Tier 1',
              id: t1Id,
              name: weapon.tier1Name,
              stats: statsT1,
              levelLabel: `Lv. ${weapon.tier1PreStarLevel} → ★`,
              expSummary: `${weapon.tier1ExpToStar.toLocaleString()} EXP (est. ${weapon.tier1ComponentGil.toLocaleString()} Gil: ${weapon.tier1Recipe})`,
              nextCatalyst: weapon.tier1Catalyst,
              catInfo: cat1,
            },
            {
              tierLabel: 'Tier 2',
              id: t2Id,
              name: weapon.tier2Name,
              stats: statsT2,
              levelLabel: `${weapon.tier2StartLevel} → Lv. ${weapon.tier2PreStarLevel} → ★`,
              expSummary: `+${weapon.tier2ExpFromPromote.toLocaleString()} EXP from ★ (est. ${weapon.tier2ComponentGil.toLocaleString()} Gil: ${weapon.tier2Recipe})`,
              nextCatalyst: weapon.tier2Catalyst,
              catInfo: cat2,
            },
            {
              tierLabel: 'Tier 3 Ultimate',
              id: t3Id,
              name: weapon.tier3Name,
              stats: statsT3,
              levelLabel: `Lv. ${weapon.tier3PreStarLevel} → ★`,
              expSummary: `+${weapon.tier3ExpFromPromote.toLocaleString()} EXP to Lv. 99 → ★ (not needed for Treasure Hunter)`,
              sharedNote: `Shared across all 8 ${weapon.characterName} weapons — only one Trapezohedron is needed per character for Treasure Hunter.${
                weapon.dismantleTrapYield === 3
                  ? ' Dismantling this Lv. 99 → ★ ultimate returns 3× Trapezohedron.'
                  : weapon.dismantleTrapYield === 0
                    ? ' Warning: dismantling this Lv. 99 → ★ ultimate returns 0 Trapezohedrons.'
                    : ''
              }`,
            },
          ];

          return (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {weapon.tier1Name}
                </strong>
                <span className="hud-badge border-sky-600/35 bg-sky-50 text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-200">
                  {weapon.characterName}
                </span>
                <span className="hud-badge border-[#b6cbe2] bg-[#eef4fa] text-[#283d57] dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-slate-200">
                  Synthesis group: {weapon.synthesisGroup}
                </span>
                <TrapPill severity={weapon.trapSeverity} />
              </div>

              <div className="space-y-1">
                <p>
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    Property:
                  </strong>{' '}
                  {clean(weapon.specialProperty)}
                </p>
                <p>
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    Source &amp; Shop:
                  </strong>{' '}
                  {clean(weapon.tier1Source)} · {weapon.shopName}
                  {statsT1?.price ? ` (${statsT1.price})` : ''}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Treasure Hunter Upgrade Path
                </p>
                <ul className="divide-y divide-slate-200/75 rounded-[2px] border border-slate-200/80 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0e1526]">
                  {tierRows.map((row) => {
                    const held = isChecked(row.id);
                    const statLine = row.stats
                      ? [`STR ${row.stats.strength}`, `MAG ${row.stats.magic}`, row.levelLabel].join(' · ')
                      : row.levelLabel;
                    return (
                      <li key={row.id} className="flex items-start gap-2 px-2.5 py-2">
                        <CrystalCheckbox
                          id={`dossier-${panelId}-${row.id}`}
                          checked={held}
                          onChange={() => onToggleGear(row.id)}
                          ariaLabel={`Mark ${row.name} (${row.tierLabel}) held in Treasure Hunter`}
                          accent="cyan"
                        />
                        <div className="min-w-0 flex-1 space-y-0.5 py-1.5">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                              {row.tierLabel}
                            </span>
                            <strong
                              className={`text-xs font-semibold ${
                                held
                                  ? 'text-slate-500 line-through dark:text-slate-400'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {row.name}
                            </strong>
                            {held && (
                              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                Held
                              </span>
                            )}
                          </div>
                          <p className="tabular-nums text-slate-600 dark:text-slate-400">
                            {statLine} · {row.expSummary}
                          </p>
                          {row.nextCatalyst && (
                            <p className="text-sky-800 dark:text-sky-300">
                              Upgrade with <strong>{row.nextCatalyst}</strong>
                              {row.catInfo?.shopPrice
                                ? ` (${clean(row.catInfo.shopPrice)} · ${clean(row.catInfo.bestFarmSource)})`
                                : ''}
                            </p>
                          )}
                          {row.sharedNote && (
                            <p className="text-slate-500 dark:text-slate-400">{row.sharedNote}</p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="text-slate-600 dark:text-slate-400">{clean(weapon.notes)}</p>
            </>
          );
        })()}

        {open && accLookup && (() => {
          const { tier, chain } = accLookup;
          const inlineInfo = getInlineGearInfo(gearId, weaponsById, accessoriesById, spoilerSafe);
          const subChain = getAccessoryUpgradeLine(accLookup);
          const stats = catalog?.accessoriesByName.get(canonicalItemKey(tier.name));
          const trapClass =
            chain.trapSeverity === 'fatal' ? 'callout-danger' : 'callout-warn';
          const warningText =
            chain.trapSeverity === 'fatal' && chain.trapWarning
              ? clean(chain.trapWarning)
              : inlineInfo?.keepWarning ?? (chain.trapWarning ? clean(chain.trapWarning) : undefined);

          return (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {tier.name}
                </strong>
                <span className="hud-badge border-[#b6cbe2] bg-[#eef4fa] text-[#283d57] dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-slate-200">
                  {chain.category}
                </span>
                <TrapPill severity={chain.trapSeverity} />
              </div>

              {warningText && (
                <p className={`${trapClass} text-xs font-medium text-slate-900 dark:text-slate-100`}>
                  {warningText}
                </p>
              )}

              {chain.dismantleNote && (
                <p className="rounded-md border border-sky-200/80 bg-sky-50/70 px-2.5 py-1.5 text-xs text-slate-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-slate-200">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    Dismantle tip:
                  </strong>{' '}
                  {clean(chain.dismantleNote)}
                </p>
              )}

              {stats && (
                <div className="space-y-1 rounded-[2px] border border-slate-200/80 bg-white/80 p-2.5 dark:border-slate-800 dark:bg-[#0e1526]">
                  <p className="tabular-nums text-slate-800 dark:text-slate-100">
                    <strong>{clean(stats.ability)}</strong>
                    {stats.bonus && stats.bonus !== '—' ? ` (${stats.bonus})` : ''}
                    {stats.synthesisGroup && stats.synthesisGroup !== '—'
                      ? ` · Synthesis group: ${stats.synthesisGroup}`
                      : ''}
                  </p>
                  <p className="tabular-nums text-slate-600 dark:text-slate-400">
                    Lv. {accLookup.tier.preStarLevel} → ★ ·{' '}
                    {!accLookup.tier.canAcquireAtLv1 && accLookup.tier.expFromPromote !== undefined
                      ? `+${accLookup.tier.expFromPromote.toLocaleString()} EXP from ${accLookup.tier.promotedFromName}★ (est. ${accLookup.tier.componentGilFromPromote?.toLocaleString()} Gil: ${accLookup.tier.recipeFromPromote})`
                      : `${accLookup.tier.expFromLv1.toLocaleString()} EXP to ★ (est. ${accLookup.tier.componentGilFromLv1.toLocaleString()} Gil: ${accLookup.tier.recipeFromLv1})`}
                    {' · '}Buy: {stats.price} · Sell: {stats.sellValue}
                  </p>
                  {stats.shops && stats.shops.length > 0 && (
                    <p className="text-slate-600 dark:text-slate-400">
                      <strong className="font-semibold text-slate-800 dark:text-slate-200">
                        Shops:
                      </strong>{' '}
                      {stats.shops
                        .map((s) => `${s.shop} (${s.price}, Ch. ${s.chapter})`)
                        .join(' · ')}
                    </p>
                  )}
                  {stats.droppedBy && stats.droppedBy.length > 0 && (
                    <p className="text-slate-600 dark:text-slate-400">
                      <strong className="font-semibold text-slate-800 dark:text-slate-200">
                        Dropped by:
                      </strong>{' '}
                      {stats.droppedBy
                        .map(
                          (d) =>
                            `${clean(d.enemyName)} (${d.slot}${d.rate ? ` ${d.rate}` : ''})`,
                        )
                        .join(' · ')}
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Treasure Hunter Upgrade Line
                </p>
                <ul className="divide-y divide-slate-200/75 rounded-[2px] border border-slate-200/80 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0e1526]">
                  {subChain.map((entry) => {
                    const held = isChecked(entry.id);
                    const isCurrent = entry.id === tier.id;
                    const catInfo = findCatalystInfo(entry.catalystToNext);
                    return (
                      <li
                        key={entry.id}
                        className={`flex items-start gap-2 px-2.5 py-2 ${
                          isCurrent ? 'bg-sky-50/55 dark:bg-sky-500/[0.08]' : ''
                        }`}
                      >
                        <CrystalCheckbox
                          id={`dossier-${panelId}-${entry.id}`}
                          checked={held}
                          onChange={() => onToggleGear(entry.id)}
                          ariaLabel={`Mark ${entry.name} held in Treasure Hunter`}
                          accent={chain.trapSeverity === 'fatal' ? 'amber' : 'cyan'}
                        />
                        <div className="min-w-0 flex-1 space-y-0.5 py-1.5">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <strong
                              className={`text-xs font-semibold ${
                                held
                                  ? 'text-slate-500 line-through dark:text-slate-400'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {entry.name}
                            </strong>
                            {isCurrent && (
                              <span className="hud-badge border-sky-600/35 bg-sky-50 text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-200">
                                This item
                              </span>
                            )}
                            {held && (
                              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                Held
                              </span>
                            )}
                          </div>
                          <p className="text-slate-600 dark:text-slate-400">
                            {clean(entry.source)}
                          </p>
                          {entry.catalystToNext && (
                            <p className="text-sky-800 dark:text-sky-300">
                              Upgrade: <strong>{clean(entry.catalystToNext)}</strong>
                              {catInfo?.shopPrice
                                ? ` (${clean(catInfo.shopPrice)} · ${clean(catInfo.bestFarmSource)})`
                                : ''}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </>
          );
        })()}

        {open && bhaktiPart && (
          <>
            <div className="space-y-1">
              <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {clean(bhaktiPart.name)}
              </strong>
              <p>
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Location:
                </strong>{' '}
                {clean(bhaktiPart.location)}
              </p>
              <p>{clean(bhaktiPart.note)}</p>
            </div>
            <div className="space-y-1.5 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                All repair parts &amp; inspection
              </p>
              <ul className="divide-y divide-slate-200/75 rounded-[2px] border border-slate-200/80 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0e1526]">
                {allBhaktiParts.map((part) => {
                  const done = isChecked(part.id);
                  const isCurrent = part.id === bhaktiPart.id;
                  return (
                    <li
                      key={part.id}
                      className={`flex items-start gap-2 px-2.5 py-2 ${
                        isCurrent ? 'bg-sky-50/55 dark:bg-sky-500/[0.08]' : ''
                      }`}
                    >
                      <CrystalCheckbox
                        id={`dossier-${panelId}-${part.id}`}
                        checked={done}
                        onChange={() => onToggleGear(part.id)}
                        ariaLabel={`Mark ${clean(part.name)} completed`}
                        accent="cyan"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5 py-1.5">
                        <strong
                          className={`text-xs font-semibold ${
                            done
                              ? 'text-slate-500 line-through dark:text-slate-400'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {clean(part.name)}
                        </strong>
                        <p className="text-slate-600 dark:text-slate-400">
                          {clean(part.location)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}

        {open && catalystEntry && (
          <div className="space-y-1">
            <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {catalystEntry.name}
            </strong>
            {catalystEntry.shopPrice && (
              <p>
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Shop:
                </strong>{' '}
                {clean(catalystEntry.shopPrice)}
                {catalystEntry.shopUnlockedBy ? ` (${clean(catalystEntry.shopUnlockedBy)})` : ''}
              </p>
            )}
            <p>
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                Where to get it:
              </strong>{' '}
              {clean(catalystEntry.bestFarmSource)}
            </p>
            <p>
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                Used for:
              </strong>{' '}
              {clean(catalystEntry.usedFor)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   3. Cie'th Stone Mission Inline Dossier
   ========================================================================= */

interface MissionInlineDossierProps {
  mission: CiethMission;
  panelId: string;
  spoilerSafe: boolean;
  linkedAnalect?: AnalectEntry;
  analectCollected?: boolean;
  defaultOpen?: boolean;
}

export function MissionInlineDossier({
  mission,
  panelId,
  spoilerSafe,
  linkedAnalect,
  analectCollected,
  defaultOpen = false,
}: MissionInlineDossierProps) {
  const [open, setOpen] = useState(defaultOpen);
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);
  const displayTitle = clean(mission.title);
  const isPaling = PALING_MISSION_SET.has(mission.number);
  const isCircle = CIRCLE_MISSION_SET.has(mission.number);

  return (
    <div className="w-full pt-1">
      <button
        type="button"
        className={TOGGLE_BTN}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${open ? 'Hide' : 'Show'} mission details for Mission ${mission.number}: ${displayTitle}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
        <span>{open ? 'Hide mission details' : 'Mission details'}</span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`Mission ${mission.number} details`}
        hidden={!open}
        className={open ? DOSSIER_PANEL : 'hidden'}
      >
        {open && (
          <>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="hud-badge border-[#b6cbe2] bg-[#eef4fa] text-[#0f1c2e] dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-sky-100">
                Rank {mission.rank}
              </span>
              {mission.isWaystone && (
                <span className="hud-badge border-amber-600/40 bg-amber-50 text-amber-900 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200">
                  Waystone
                </span>
              )}
              {isPaling && (
                <span className="hud-badge border-rose-600/40 bg-rose-50 text-rose-900 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200">
                  Paling
                </span>
              )}
              {mission.titansTier && (
                <span className="hud-badge border-violet-600/40 bg-violet-50 text-violet-900 dark:border-violet-400/45 dark:bg-violet-500/15 dark:text-violet-200">
                  Trial {mission.titansTier}
                </span>
              )}
              {isCircle && (
                <span className="hud-badge border-emerald-600/40 bg-emerald-50 tabular-nums text-emerald-900 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-200">
                  Circle {mission.number - 55}/7
                </span>
              )}
            </div>

            <dl className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-[2px] border border-slate-200/80 bg-white/80 px-2.5 py-2 dark:border-slate-800 dark:bg-[#0e1526]">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Cie’th Stone
                </dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {clean(mission.stoneLocation)}
                </dd>
              </div>
              <div className="rounded-[2px] border border-slate-200/80 bg-white/80 px-2.5 py-2 dark:border-slate-800 dark:bg-[#0e1526]">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Target Mark &amp; Area
                </dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  <SpoilerText
                    safe={mission.targetName.safe}
                    real={mission.targetName.real}
                    isSpoiler={mission.targetName.isSpoiler}
                    spoilerSafe={spoilerSafe}
                  />{' '}
                  <span className="font-normal text-slate-600 dark:text-slate-400">
                    ({clean(mission.targetLocation)})
                  </span>
                </dd>
              </div>
              <div className="rounded-[2px] border border-slate-200/80 bg-white/80 px-2.5 py-2 dark:border-slate-800 dark:bg-[#0e1526]">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Unlock Requirement
                </dt>
                <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                  {clean(mission.unlockCondition)}
                </dd>
              </div>
              <div className="rounded-[2px] border border-slate-200/80 bg-white/80 px-2.5 py-2 dark:border-slate-800 dark:bg-[#0e1526]">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Rewards
                </dt>
                <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                  <strong>1st:</strong> {clean(mission.firstReward)} · <strong>Repeat:</strong>{' '}
                  {clean(mission.secondaryReward)}
                </dd>
              </div>
            </dl>

            {linkedAnalect && (
              <p className="rounded-md border border-violet-200/80 bg-violet-50/70 px-2.5 py-1.5 text-xs text-slate-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-slate-200">
                <strong className="font-semibold text-violet-900 dark:text-violet-200">
                  Bonus Lore Reward:
                </strong>{' '}
                Analect {linkedAnalect.numeral} — {clean(linkedAnalect.title)}
                {analectCollected ? ' (Collected)' : ''}
              </p>
            )}

            <p className="max-w-prose">
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                5★ Strategy:
              </strong>{' '}
              {clean(mission.fiveStarTips)}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   4. Analect Inline Dossier
   ========================================================================= */

interface AnalectInlineDossierProps {
  analect: AnalectEntry;
  panelId: string;
  spoilerSafe: boolean;
  linkedMission?: CiethMission;
  defaultOpen?: boolean;
}

export function AnalectInlineDossier({
  analect,
  panelId,
  spoilerSafe,
  linkedMission,
  defaultOpen = false,
}: AnalectInlineDossierProps) {
  const [open, setOpen] = useState(defaultOpen);
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);
  const title = `Analect ${analect.numeral} — ${clean(analect.title)}`;
  const acquisition =
    !spoilerSafe && analect.spoilerAcquisition
      ? analect.spoilerAcquisition
      : clean(analect.acquisition);

  return (
    <div className="pt-1">
      <button
        type="button"
        className={TOGGLE_BTN}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${open ? 'Hide' : 'Show'} Analect details for ${title}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
        <span>{open ? 'Hide Analect details' : 'Analect details'}</span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`Analect details: ${title}`}
        hidden={!open}
        className={open ? DOSSIER_PANEL : 'hidden'}
      >
        {open && (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <strong className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {title}
              </strong>
              <span className="hud-badge border-emerald-600/40 bg-emerald-50 text-emerald-900 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-200">
                Never missable
              </span>
            </div>
            <p>
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                How to unlock:
              </strong>{' '}
              {acquisition}
            </p>
            {linkedMission && (
              <div className="space-y-1.5 rounded-[2px] border border-slate-200/80 bg-white/80 p-3 dark:border-slate-800 dark:bg-[#0e1526]">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  Linked Mission {linkedMission.number}: {clean(linkedMission.title)} (Rank{' '}
                  {linkedMission.rank})
                </p>
                <p>
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    Stone:
                  </strong>{' '}
                  {clean(linkedMission.stoneLocation)} ·{' '}
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    Mark:
                  </strong>{' '}
                  <SpoilerText
                    safe={linkedMission.targetName.safe}
                    real={linkedMission.targetName.real}
                    isSpoiler={linkedMission.targetName.isSpoiler}
                    spoilerSafe={spoilerSafe}
                  />{' '}
                  ({clean(linkedMission.targetLocation)})
                </p>
                <p>
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    Unlock:
                  </strong>{' '}
                  {clean(linkedMission.unlockCondition)}
                </p>
                <p className="max-w-prose">
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    5★ Strategy:
                  </strong>{' '}
                  {clean(linkedMission.fiveStarTips)}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   5. Achievement / Trophy Inline Dossier
   ========================================================================= */

interface AchievementInlineDossierProps {
  achievement: AchievementEntry;
  panelId: string;
  spoilerSafe: boolean;
  defaultOpen?: boolean;
}

export function AchievementInlineDossier({
  achievement,
  panelId,
  spoilerSafe,
  defaultOpen = false,
}: AchievementInlineDossierProps) {
  const [open, setOpen] = useState(defaultOpen);
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);
  const displayName = clean(achievement.name);

  return (
    <div className="pt-1">
      <button
        type="button"
        className={TOGGLE_BTN}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${open ? 'Hide' : 'Show'} trophy details for ${displayName}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
        <span>{open ? 'Hide trophy details' : 'Trophy details'}</span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`Trophy details: ${displayName}`}
        hidden={!open}
        className={open ? DOSSIER_PANEL : 'hidden'}
      >
        {open && (
          <>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="hud-badge-plain border-[#b6cbe2] bg-[#eef4fa] font-mono tabular-nums text-[#0f1c2e] dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-sky-100">
                <GameIcon name="trophies" className="h-3 w-3 text-amber-700 dark:text-amber-400" />
                {achievement.grade}
                {achievement.xboxGamerscore ? ` · ${achievement.xboxGamerscore}G` : ''}
              </span>
              <span className="hud-badge border-[#b6cbe2] bg-[#eef4fa] text-[#283d57] dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-slate-200">
                {achievement.category}
              </span>
              <span className="hud-badge border-[#b6cbe2] bg-[#eef4fa] text-[#283d57] dark:border-sky-300/25 dark:bg-sky-950/60 dark:text-slate-200">
                {achievement.id === 'ach-ultimate-hero'
                  ? 'PS3 Platinum only'
                  : achievement.platforms.join(' · ')}
              </span>
              {achievement.isMissable && (
                <span className="hud-badge border-rose-600/40 bg-rose-50 text-rose-900 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200">
                  Missable
                </span>
              )}
            </div>

            <p className="max-w-prose">
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                Requirement:
              </strong>{' '}
              {achievement.conditionReal ? (
                <SpoilerText
                  safe={clean(achievement.conditionSafe)}
                  real={achievement.conditionReal}
                  spoilerSafe={spoilerSafe}
                />
              ) : (
                clean(achievement.conditionSafe)
              )}
            </p>

            {achievement.missableReason && (
              <p className="callout-danger text-xs text-slate-800 dark:text-slate-200">
                <strong className="font-semibold text-rose-800 dark:text-rose-300">
                  Watch out:
                </strong>{' '}
                {clean(achievement.missableReason)}
              </p>
            )}

            <p className="max-w-prose">
              <strong className="font-semibold text-slate-900 dark:text-slate-100">Tip:</strong>{' '}
              {clean(achievement.guideTip)}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   6. Crystarium & Role Prep Inline Dossier (lazy characterBuilds + crystarium)
   ========================================================================= */

interface PrepBuildInlineDossierProps {
  partyOrder: readonly string[];
  deck?: readonly ParadigmSetup[];
  chapterNumber?: number;
  panelId: string;
  title: string;
  spoilerSafe: boolean;
  defaultOpen?: boolean;
  preloadedPrepGuide?: LoadedPrepGuideData | null;
}

export function PrepBuildInlineDossier({
  partyOrder,
  deck,
  chapterNumber,
  panelId,
  title,
  spoilerSafe,
  defaultOpen = false,
  preloadedPrepGuide,
}: PrepBuildInlineDossierProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [guide, setGuide] = useState<LoadedPrepGuideData | null>(
    () => preloadedPrepGuide ?? cachedPrepGuide,
  );
  const [loadFailed, setLoadFailed] = useState(false);
  const clean = (text: string) => redactSpoilers(text, spoilerSafe);

  useEffect(() => {
    if (!open || guide) return;
    let cancelled = false;
    void loadPrepGuideData()
      .then((data) => {
        if (!cancelled) {
          setGuide(data);
          setLoadFailed(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, guide]);

  const maxStage =
    chapterNumber === undefined ? 10 : (MAX_STAGE_FOR_CHAPTER[chapterNumber] ?? 10);

  const deckRoles = deck
    ? [...new Set(deck.flatMap((row) => row.roles))]
    : [];

  return (
    <div className="border-t border-slate-200/80 pt-3 dark:border-slate-800">
      <button
        type="button"
        className={TOGGLE_BTN}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${open ? 'Hide' : 'Show'} Crystarium and role guide for ${clean(title)}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
        <span>{open ? 'Hide Crystarium & role guide' : 'Crystarium & role guide'}</span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`Crystarium and role guide: ${clean(title)}`}
        hidden={!open}
        className={open ? DOSSIER_PANEL : 'hidden'}
      >
        {open &&
          (guide ? (
            <>
              {/* Chapter Crystarium Stage Info */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Crystarium stages
                </p>
                {(() => {
                  const relevantStages =
                    chapterNumber !== undefined
                      ? guide.stages.filter((s) => s.chapterNumber === chapterNumber)
                      : guide.stages.filter((s) => s.stage === 10);
                  const stagesToShow =
                    relevantStages.length > 0
                      ? relevantStages
                      : guide.stages.filter((s) => s.stage === maxStage);
                  return (
                    <div className="space-y-1.5">
                      {stagesToShow.map((st) => (
                        <div
                          key={st.id}
                          className="rounded-[2px] border border-slate-200/80 bg-white/80 p-2.5 dark:border-slate-800 dark:bg-[#0e1526]"
                        >
                          <p className="font-semibold text-slate-900 dark:text-slate-100">
                            Stage {st.stage} — {clean(st.safeUnlockPoint)}
                          </p>
                          <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                            <strong className="font-medium text-slate-800 dark:text-slate-200">
                              Unlock:
                            </strong>{' '}
                            <SpoilerText
                              safe={st.trigger.safe}
                              real={st.trigger.real}
                              isSpoiler={st.trigger.isSpoiler}
                              spoilerSafe={spoilerSafe}
                            />
                          </p>
                          <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                            {clean(st.notes)}
                          </p>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>

              {/* Active Party Member Builds */}
              {partyOrder.length > 0 && (
                <div className="space-y-2 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Party Roles &amp; Key Abilities
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {partyOrder.map((rawName) => {
                      const member = guide.buildsByName.get(rawName.trim().toLowerCase());
                      if (!member) return null;
                      const primaryRoles = Object.entries(member.primary)
                        .filter(([, unlockStage]) => unlockStage !== undefined && unlockStage <= maxStage)
                        .sort(([, a], [, b]) => (a ?? 0) - (b ?? 0));
                      const stageAbilities = member.abilities.filter(
                        (ab) => ab.stage <= maxStage,
                      );
                      return (
                        <div
                          key={member.id}
                          className="space-y-1.5 rounded-[2px] border border-slate-200/80 bg-white/80 p-2.5 dark:border-slate-800 dark:bg-[#0e1526]"
                        >
                          <div className="flex flex-wrap items-center gap-1.5">
                            <strong className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                              {member.name}
                            </strong>
                            {primaryRoles.map(([role]) => (
                              <RolePill key={role} role={role as RoleCode} />
                            ))}
                          </div>
                          <p className="text-slate-600 dark:text-slate-400">
                            {clean(member.use)}
                          </p>
                          {stageAbilities.length > 0 && (
                            <ul className="space-y-1 pt-0.5 text-slate-700 dark:text-slate-300">
                              {stageAbilities.slice(-3).map((ab) => (
                                <li key={`${ab.role}-${ab.ability}`}>
                                  <strong className="text-slate-900 dark:text-slate-100">
                                    {ab.role} · {ab.ability}
                                  </strong>{' '}
                                  <span className="text-slate-500 dark:text-slate-400">
                                    (Stage {ab.stage}):
                                  </span>{' '}
                                  {clean(ab.why)}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Active Paradigm Role Bonuses */}
              {deckRoles.length > 0 && (
                <div className="space-y-1.5 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Role Bonuses in This Deck
                  </p>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {deckRoles.map((role) => {
                      const bonus = guide.roleBonusesByRole.get(role);
                      if (!bonus) return null;
                      return (
                        <div
                          key={role}
                          className="space-y-0.5 rounded-[2px] border border-slate-200/80 bg-white/80 p-2.5 dark:border-slate-800 dark:bg-[#0e1526]"
                        >
                          <div className="flex items-center gap-1.5">
                            <RolePill role={role} expanded />
                          </div>
                          <p className="text-slate-700 dark:text-slate-300">
                            {clean(bonus.identity)}
                          </p>
                          <p className="text-slate-500 dark:text-slate-400">
                            {clean(bonus.stackingRule)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          ) : loadFailed ? (
            <p role="status" className="text-xs text-rose-700 dark:text-rose-300">
              Could not load Crystarium and role data. Try collapsing and reopening this panel.
            </p>
          ) : (
            <p role="status" className="text-xs text-slate-500 dark:text-slate-400">
              Loading Crystarium and role guide…
            </p>
          ))}
      </div>
    </div>
  );
}
