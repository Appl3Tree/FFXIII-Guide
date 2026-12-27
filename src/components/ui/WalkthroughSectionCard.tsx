import { Fragment, useState } from 'react';
import {
  AlertOctagon,
  ChevronDown,
  ChevronUp,
  Cpu,
  Database,
  Eye,
  Lightbulb,
  MapPin,
  Package,
  ShieldAlert,
  ShoppingBag,
  Swords,
  Trophy,
} from 'lucide-react';
import { redactSpoilers } from '../../lib/spoiler';
import type {
  BossEncounter,
  EnemyIntelEntry,
  TreasureSphereEntry,
  WalkthroughAreaSection,
  WalkthroughCalloutTone,
  WalkthroughCheckpoint,
} from '../../types/guide';
import { CrystalCheckbox } from './CrystalCheckbox';
import { ScopeBadge } from './ScopeBadge';
import { SpoilerText } from './SpoilerText';

interface WalkthroughSectionCardProps {
  section: WalkthroughAreaSection;
  spoilerSafe: boolean;
  hideCompleted: boolean;
  missablesOnly?: boolean;
  spheresById: Map<string, TreasureSphereEntry>;
  intelById: Map<string, EnemyIntelEntry>;
  checkpointsById: Map<string, WalkthroughCheckpoint>;
  bossesById: Map<string, BossEncounter>;
  isChecked: (id: string) => boolean;
  toggleChecked: (id: string) => void;
  onJumpToMission?: (missionNum: number) => void;
  onJumpToTreasure?: (treasureId: string) => void;
  onJumpToAchievement?: (achievementId: string) => void;
}

const CALLOUT_STYLES: Record<
  WalkthroughCalloutTone,
  { border: string; bg: string; title: string; icon: typeof Lightbulb }
> = {
  missable: {
    border: 'border-l-rose-500 border-rose-500/30',
    bg: 'bg-rose-500/8',
    title: 'text-rose-900 dark:text-rose-200',
    icon: AlertOctagon,
  },
  intel: {
    border: 'border-l-amber-500 border-amber-500/30',
    bg: 'bg-amber-500/8',
    title: 'text-amber-950 dark:text-amber-200',
    icon: Database,
  },
  tactics: {
    border: 'border-l-cyan-500 border-cyan-500/30',
    bg: 'bg-cyan-500/8',
    title: 'text-cyan-950 dark:text-cyan-200',
    icon: Lightbulb,
  },
  crystarium: {
    border: 'border-l-violet-500 border-violet-500/30',
    bg: 'bg-violet-500/8',
    title: 'text-violet-950 dark:text-violet-200',
    icon: Cpu,
  },
  shop: {
    border: 'border-l-emerald-500 border-emerald-500/30',
    bg: 'bg-emerald-500/8',
    title: 'text-emerald-950 dark:text-emerald-200',
    icon: ShoppingBag,
  },
  achievement: {
    border: 'border-l-amber-400 border-amber-400/35',
    bg: 'bg-amber-500/10',
    title: 'text-amber-950 dark:text-amber-200',
    icon: Trophy,
  },
  spoiler: {
    border: 'border-l-violet-400 border-violet-500/30',
    bg: 'bg-violet-500/10',
    title: 'text-violet-950 dark:text-violet-200',
    icon: Eye,
  },
};

/** Safe React inline **bold** formatter (zero innerHTML / dangerouslySetInnerHTML). */
function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={idx} className="font-semibold text-slate-950 dark:text-cyan-50">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    ),
  );
}

export function WalkthroughSectionCard({
  section,
  spoilerSafe,
  hideCompleted,
  missablesOnly = false,
  spheresById,
  intelById,
  checkpointsById,
  bossesById,
  isChecked,
  toggleChecked,
  onJumpToMission,
  onJumpToTreasure,
  onJumpToAchievement,
}: WalkthroughSectionCardProps) {
  const spheres = section.sphereIds
    .map((id) => spheresById.get(id))
    .filter((s): s is TreasureSphereEntry => Boolean(s));
  const intel = section.intelIds
    .map((id) => intelById.get(id))
    .filter((e): e is EnemyIntelEntry => Boolean(e));
  const checkpoints = (section.checkpointIds ?? [])
    .map((id) => checkpointsById.get(id))
    .filter((cp): cp is WalkthroughCheckpoint => Boolean(cp));
  const bosses = (section.bossIds ?? [])
    .map((id) => bossesById.get(id))
    .filter((b): b is BossEncounter => Boolean(b));

  const spheresDone = spheres.filter((s) => isChecked(s.id)).length;
  const intelDone = intel.filter((e) => isChecked(e.id)).length;
  const hasUncheckedMissableIntel = intel.some((e) => e.missable && !isChecked(e.id));

  const [intelOpen, setIntelOpen] = useState(
    () => intel.length > 0 && (intel.length <= 6 || hasUncheckedMissableIntel),
  );

  const visibleSpheres = spheres.filter((s) => {
    if (hideCompleted && isChecked(s.id)) return false;
    if (missablesOnly && !s.missable) return false;
    return true;
  });
  const visibleIntel = intel.filter((e) => {
    if (hideCompleted && isChecked(e.id)) return false;
    if (missablesOnly && !e.missable) return false;
    return true;
  });
  const visibleCheckpoints = checkpoints.filter((cp) => {
    if (hideCompleted && isChecked(cp.id)) return false;
    if (missablesOnly && !cp.tags.includes('missable')) return false;
    return true;
  });

  const displayTitle =
    spoilerSafe && section.safeTitle
      ? section.safeTitle
      : redactSpoilers(section.title, spoilerSafe);

  return (
    <article
      id={section.id}
      className="crystal-panel scroll-mt-52 rounded-2xl p-5 sm:scroll-mt-40 sm:p-6 lg:scroll-mt-32"
    >
      {/* Editorial Area Header */}
      <header className="border-b border-cyan-500/20 pb-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Section {String(section.order).padStart(2, '0')}</span>
              <span className="text-slate-400 dark:text-slate-600">·</span>
              <span className="normal-case tracking-normal text-slate-700 dark:text-slate-300">
                Party:{' '}
                {section.partyReal ? (
                  <SpoilerText
                    safe={section.party}
                    real={section.partyReal}
                    spoilerSafe={spoilerSafe}
                  />
                ) : (
                  redactSpoilers(section.party, spoilerSafe)
                )}
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold tracking-wide text-slate-950 dark:text-cyan-50">
              {section.safeTitle && section.safeTitle !== section.title ? (
                <SpoilerText
                  safe={section.safeTitle}
                  real={section.title}
                  spoilerSafe={spoilerSafe}
                />
              ) : (
                displayTitle
              )}
            </h3>
          </div>

          {(spheres.length > 0 || intel.length > 0) && (
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              {spheres.length > 0 && (
                <span
                  className={`rounded-lg border px-2.5 py-1 font-semibold ${
                    spheresDone === spheres.length
                      ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-800 dark:text-emerald-300'
                      : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-900 dark:text-cyan-200'
                  }`}
                >
                  Spheres {spheresDone}/{spheres.length}
                </span>
              )}
              {intel.length > 0 && (
                <span
                  className={`rounded-lg border px-2.5 py-1 font-semibold ${
                    intelDone === intel.length
                      ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-800 dark:text-emerald-300'
                      : hasUncheckedMissableIntel
                        ? 'border-rose-500/40 bg-rose-500/12 text-rose-900 dark:text-rose-200'
                        : 'border-violet-500/30 bg-violet-500/10 text-violet-900 dark:text-violet-200'
                  }`}
                >
                  Intel {intelDone}/{intel.length}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Always-Visible Segment Cutoff Warning */}
        {section.cutoffWarning && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-500/40 border-l-4 border-l-rose-500 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-950 dark:text-rose-100">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <p>
              <strong>Segment Cutoff:</strong> {redactSpoilers(section.cutoffWarning, spoilerSafe)}
            </p>
          </div>
        )}
      </header>

      {/* Chronological Walkthrough Prose, Callouts & Paradigm Decks */}
      <div className="mt-4 space-y-4">
        {section.narrative.map((block, idx) => {
          if (block.kind === 'prose') {
            return (
              <div key={idx} className="max-w-[74ch] space-y-1.5">
                <p className="text-sm leading-7 text-slate-800 dark:text-slate-200">
                  {renderInlineBold(redactSpoilers(block.text, spoilerSafe))}
                </p>
                {block.spoilerText && (
                  <div>
                    <SpoilerText
                      safe="Story / Boss Context (Click to Reveal)"
                      real={block.spoilerText}
                      spoilerSafe={spoilerSafe}
                      className="text-xs"
                    />
                  </div>
                )}
              </div>
            );
          }

          if (block.kind === 'callout') {
            if (block.tone === 'spoiler') {
              return (
                <div
                  key={idx}
                  className="max-w-[74ch] rounded-xl border border-violet-500/30 border-l-4 border-l-violet-400 bg-violet-500/8 px-4 py-3 text-xs"
                >
                  <SpoilerText
                    safe={`Spoiler Note: ${redactSpoilers(block.title, true)}`}
                    real={`${block.title} — ${block.body}`}
                    spoilerSafe={spoilerSafe}
                  />
                </div>
              );
            }
            const style = CALLOUT_STYLES[block.tone];
            const Icon = style.icon;
            return (
              <aside
                key={idx}
                className={`max-w-[74ch] rounded-xl border border-l-4 px-4 py-3 text-xs leading-relaxed ${style.border} ${style.bg}`}
              >
                <p className={`flex items-center gap-1.5 font-display text-sm font-bold tracking-wide ${style.title}`}>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {redactSpoilers(block.title, spoilerSafe)}
                </p>
                <p className="mt-1 text-slate-800 dark:text-slate-200">
                  {renderInlineBold(redactSpoilers(block.body, spoilerSafe))}
                </p>
                {block.bullets && block.bullets.length > 0 && (
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-800 dark:text-slate-200">
                    {block.bullets.map((b) => (
                      <li key={b}>{renderInlineBold(redactSpoilers(b, spoilerSafe))}</li>
                    ))}
                  </ul>
                )}
              </aside>
            );
          }

          return (
            <div
              key={idx}
              className="rounded-xl border border-cyan-500/25 bg-white/60 p-3.5 dark:bg-slate-950/60"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                  {redactSpoilers(block.title, spoilerSafe)}
                </p>
                {block.note && (
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    {redactSpoilers(block.note, spoilerSafe)}
                  </span>
                )}
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {block.deck.map((p) => (
                  <div
                    key={`${p.name}-${p.roles.join('-')}`}
                    className="rounded-lg border border-cyan-500/20 bg-white/80 p-2.5 text-xs dark:bg-slate-900/75"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 dark:text-cyan-100">
                        {p.name}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                        {p.roles.join(' / ')}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                      {redactSpoilers(p.usage, spoilerSafe)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Inline Area Treasure Spheres */}
        {spheres.length > 0 && (
          <div className="rounded-xl border border-cyan-500/25 bg-white/55 p-3.5 dark:bg-slate-950/50">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h4 className="flex items-center gap-1.5 font-display text-base font-bold text-slate-900 dark:text-cyan-100">
                <Package className="h-4 w-4 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                Treasure Spheres in This Area ({spheresDone}/{spheres.length})
              </h4>
            </div>
            {visibleSpheres.length === 0 ? (
              spheresDone === spheres.length ? (
                <p className="text-xs italic text-emerald-800 dark:text-emerald-300">
                  All Treasure Spheres in this area collected!
                </p>
              ) : (
                <p className="text-xs italic text-slate-600 dark:text-slate-400">
                  No uncollected missable spheres in this area (clear the Missables filter to show remaining spheres).
                </p>
              )
            ) : (
              <ul className="space-y-1.5">
                {visibleSpheres.map((sp) => {
                  const done = isChecked(sp.id);
                  return (
                    <li
                      key={sp.id}
                      id={sp.id}
                      className={`flex scroll-mt-52 items-start gap-2.5 rounded-lg border px-2.5 py-2 transition sm:scroll-mt-40 lg:scroll-mt-32 ${
                        done
                          ? 'border-emerald-500/30 bg-emerald-500/8'
                          : sp.missable
                            ? 'border-rose-500/30 bg-rose-500/6'
                            : 'border-cyan-500/15 bg-white/70 dark:bg-slate-900/55'
                      }`}
                    >
                      <CrystalCheckbox
                        id={`chk-${sp.id}`}
                        checked={done}
                        onChange={() => toggleChecked(sp.id)}
                        ariaLabel={`Mark sphere ${sp.item} in ${redactSpoilers(sp.map, spoilerSafe)} collected`}
                        accent={sp.missable ? 'crimson' : 'cyan'}
                      />
                      <div className="min-w-0 flex-1 pt-0.5 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`font-semibold ${
                              done
                                ? 'line-through text-slate-600 dark:text-slate-300'
                                : 'text-slate-950 dark:text-slate-100'
                            }`}
                          >
                            {sp.item}
                          </span>
                          <span className="rounded bg-cyan-500/12 px-1.5 py-0.5 font-mono text-[10px] text-cyan-900 dark:text-cyan-200">
                            {redactSpoilers(sp.map, spoilerSafe)}
                          </span>
                          {sp.missable && (
                            <span className="rounded border border-rose-500/40 bg-rose-500/12 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-800 dark:text-rose-200">
                              Missable
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-slate-700 dark:text-slate-300">
                          {redactSpoilers(sp.notes, spoilerSafe)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {/* Inline Area Encounters & Enemy Intel */}
        {intel.length > 0 && (
          <div className="rounded-xl border border-violet-500/25 bg-white/55 p-3.5 dark:bg-slate-950/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="flex items-center gap-1.5 font-display text-base font-bold text-slate-900 dark:text-violet-100">
                <Database className="h-4 w-4 text-violet-700 dark:text-violet-300" aria-hidden="true" />
                Area Encounters &amp; Enemy Intel ({intelDone}/{intel.length})
              </h4>
              <button
                type="button"
                aria-expanded={intelOpen}
                onClick={() => setIntelOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-950 transition hover:bg-violet-500/20 dark:text-violet-200"
              >
                {intelOpen ? (
                  <>
                    Hide Enemies
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Show {intel.length} Enemies
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            {intelOpen && (
              <div className="mt-2.5">
                {visibleIntel.length === 0 ? (
                  intelDone === intel.length ? (
                    <p className="text-xs italic text-emerald-800 dark:text-emerald-300">
                      All Enemy Intel in this area logged!
                    </p>
                  ) : (
                    <p className="text-xs italic text-slate-600 dark:text-slate-400">
                      No unlogged missable enemies in this area (clear the Missables filter to show remaining enemies).
                    </p>
                  )
                ) : (
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {visibleIntel.map((entry) => {
                      const done = isChecked(entry.id);
                      const safeDisplay = redactSpoilers(
                        entry.spoilerSafeName ?? entry.name,
                        true,
                      );
                      const isSpoiler = safeDisplay !== entry.name;
                      const safeVariant = entry.variantLabel
                        ? redactSpoilers(entry.variantLabel, spoilerSafe)
                        : undefined;
                      const ariaName = spoilerSafe ? safeDisplay : entry.name;
                      return (
                        <li
                          key={entry.id}
                          className={`flex items-start gap-2 rounded-lg border px-2.5 py-2 text-xs ${
                            done
                              ? 'border-emerald-500/30 bg-emerald-500/8'
                              : entry.missable
                                ? 'border-rose-500/30 bg-rose-500/6'
                                : 'border-violet-500/15 bg-white/70 dark:bg-slate-900/55'
                          }`}
                        >
                          <CrystalCheckbox
                            id={`chk-sec-${section.id}-${entry.id}`}
                            checked={done}
                            onChange={() => toggleChecked(entry.id)}
                            ariaLabel={`Mark Enemy Intel #${entry.slot} ${ariaName} complete`}
                            accent={entry.missable ? 'crimson' : 'cyan'}
                          />
                          <div className="min-w-0 flex-1 pt-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-[10px] font-bold text-cyan-800 dark:text-cyan-300">
                                #{String(entry.slot).padStart(3, '0')}
                              </span>
                              <span
                                className={`font-semibold ${
                                  done
                                    ? 'line-through text-slate-600 dark:text-slate-300'
                                    : 'text-slate-950 dark:text-slate-100'
                                }`}
                              >
                                {isSpoiler ? (
                                  <SpoilerText
                                    safe={safeDisplay}
                                    real={entry.name}
                                    spoilerSafe={spoilerSafe}
                                  />
                                ) : (
                                  entry.name
                                )}
                              </span>
                              {safeVariant && (
                                <span className="rounded bg-violet-500/15 px-1 py-0.5 font-mono text-[10px] text-violet-900 dark:text-violet-200">
                                  {safeVariant}
                                </span>
                              )}
                              {entry.missable && (
                                <span className="rounded border border-rose-500/40 bg-rose-500/12 px-1 py-0.5 font-mono text-[9px] font-bold uppercase text-rose-800 dark:text-rose-200">
                                  Missable
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                              HP {entry.hp} · Stagger {entry.staggerPoint} · {entry.commonDrop} /{' '}
                              {entry.rareDrop}
                            </p>
                            {entry.missable && (
                              <p className="mt-0.5 text-[11px] font-medium text-rose-800 dark:text-rose-300">
                                {redactSpoilers(entry.cutoffNote, spoilerSafe)}
                              </p>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}

        {/* Inline Boss / Eidolon Tactics Cards (right where the fight happens!) */}
        {bosses.map((boss) => (
          <section
            key={boss.id}
            id={boss.id}
            className="scroll-mt-52 rounded-xl border border-amber-500/40 border-l-4 border-l-amber-500 bg-amber-500/8 p-4 sm:scroll-mt-40 lg:scroll-mt-32"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                  Boss / Trial Encounter
                </p>
                <h4 className="font-display text-xl font-bold text-slate-950 dark:text-amber-100">
                  <SpoilerText
                    safe={boss.name.safe}
                    real={boss.name.real}
                    isSpoiler={boss.name.isSpoiler}
                    spoilerSafe={spoilerSafe}
                  />
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {redactSpoilers(boss.location, spoilerSafe)} · Party: {boss.recommendedParty}
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-2.5 text-xs">
              <div className="grid gap-2 sm:grid-cols-2">
                <p className="rounded-lg bg-white/75 p-2.5 text-slate-800 dark:bg-slate-950/65 dark:text-slate-200">
                  <strong>Elemental / Status Profile:</strong>{' '}
                  {redactSpoilers(boss.weaknesses, spoilerSafe)}
                </p>
                <p className="rounded-lg bg-white/75 p-2.5 text-slate-800 dark:bg-slate-950/65 dark:text-slate-200">
                  <strong>Stagger / Gestalt Note:</strong>{' '}
                  {redactSpoilers(boss.staggerNotes, spoilerSafe)}
                </p>
              </div>

              {boss.paradigms.length > 0 && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {boss.paradigms.map((p) => (
                    <div
                      key={`${boss.id}-${p.name}-${p.roles.join('-')}`}
                      className="rounded-lg border border-cyan-500/25 bg-white/80 p-2 dark:bg-slate-950/70"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-cyan-100">
                          {p.name}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                          {p.roles.join(' / ')}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                        {p.usage}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <ul className="list-disc space-y-1 pl-5 leading-relaxed text-slate-800 dark:text-slate-200">
                {boss.strategy.map((line) => (
                  <li key={line}>{redactSpoilers(line, spoilerSafe)}</li>
                ))}
              </ul>

              {boss.dropsAndRewards && (
                <p className="font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                  Reward / Drop: {redactSpoilers(boss.dropsAndRewards, spoilerSafe)}
                </p>
              )}
            </div>
          </section>
        ))}

        {/* Inline Story Milestones (backwards-compatible chNN-cp-NN checkboxes!) */}
        {visibleCheckpoints.length > 0 && (
          <div className="space-y-2 pt-1">
            {visibleCheckpoints.map((cp) => {
              const done = isChecked(cp.id);
              const isMissable = cp.tags.includes('missable');
              return (
                <div
                  key={cp.id}
                  id={cp.id}
                  className={`flex scroll-mt-52 items-start gap-2.5 rounded-xl border p-3 sm:scroll-mt-40 lg:scroll-mt-32 ${
                    done
                      ? 'border-emerald-500/35 bg-emerald-500/8'
                      : isMissable
                        ? 'border-rose-500/35 bg-rose-500/8'
                        : 'border-cyan-500/25 bg-cyan-500/6'
                  }`}
                >
                  <CrystalCheckbox
                    id={`chk-${cp.id}`}
                    checked={done}
                    onChange={() => toggleChecked(cp.id)}
                    ariaLabel={`Mark milestone complete: ${redactSpoilers(cp.label, spoilerSafe)}`}
                    accent={isMissable ? 'crimson' : 'cyan'}
                  />
                  <div className="min-w-0 flex-1 space-y-1 pt-0.5 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                        Milestone
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          done
                            ? 'line-through text-slate-600 dark:text-slate-300'
                            : 'text-slate-950 dark:text-slate-100'
                        }`}
                      >
                        {redactSpoilers(cp.label, spoilerSafe)}
                      </span>
                      {cp.tags.map((t) => (
                        <ScopeBadge key={t} tag={t} />
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {cp.linkedTreasureId && onJumpToTreasure && (
                        <button
                          type="button"
                          onClick={() => onJumpToTreasure(cp.linkedTreasureId!)}
                          className="font-semibold text-cyan-800 underline hover:text-cyan-950 dark:text-cyan-300 dark:hover:text-cyan-100"
                        >
                          Open Treasure Hunter Vault →
                        </button>
                      )}
                      {cp.linkedMissionNumber && onJumpToMission && (
                        <button
                          type="button"
                          onClick={() => onJumpToMission(cp.linkedMissionNumber!)}
                          className="font-semibold text-emerald-800 underline hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-100"
                        >
                          View Mission {cp.linkedMissionNumber} →
                        </button>
                      )}
                      {cp.linkedAchievementId && onJumpToAchievement && (
                        <button
                          type="button"
                          onClick={() => onJumpToAchievement(cp.linkedAchievementId!)}
                          className="font-semibold text-amber-800 underline hover:text-amber-950 dark:text-amber-300 dark:hover:text-amber-100"
                        >
                          View Achievement →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Quick Mission / Achievement Links for Postgame & Gran Pulse */}
        {((section.linkedMissionNumbers && section.linkedMissionNumbers.length > 0) ||
          (section.linkedAchievementIds && section.linkedAchievementIds.length > 0)) && (
          <div className="flex flex-wrap items-center gap-2 border-t border-cyan-500/15 pt-3 text-xs">
            {section.linkedMissionNumbers?.map((num) =>
              onJumpToMission ? (
                <button
                  key={num}
                  type="button"
                  onClick={() => onJumpToMission(num)}
                  className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono font-semibold text-emerald-900 transition hover:bg-emerald-500/20 dark:text-emerald-200"
                >
                  Mission {String(num).padStart(2, '0')} →
                </button>
              ) : null,
            )}
            {section.linkedAchievementIds?.map((achId) =>
              onJumpToAchievement ? (
                <button
                  key={achId}
                  type="button"
                  onClick={() => onJumpToAchievement(achId)}
                  className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 font-semibold text-amber-950 transition hover:bg-amber-500/20 dark:text-amber-200"
                >
                  View Achievement →
                </button>
              ) : null,
            )}
          </div>
        )}
      </div>
    </article>
  );
}
