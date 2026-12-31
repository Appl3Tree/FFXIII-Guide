import { ACHIEVEMENTS } from '../data/achievements';
import { MECHANICS_HIGHLIGHTS } from '../data/crystarium';
import { ANALECTS, ENEMY_INTEL } from '../data/datalog';
import {
  FF13_ACCESSORIES_CATALOG,
  FF13_COMPONENTS_CATALOG,
  FF13_ITEMS_CATALOG,
  FF13_KEY_ITEMS_CATALOG,
  FF13_RETAIL_SHOPS,
  FF13_WEAPONS_CATALOG,
} from '../data/itemsCatalog';
import { CIETH_MISSIONS } from '../data/missions';
import { START_HERE_CARDS } from '../data/startHere';
import {
  ACCESSORY_CHAINS,
  BHAKTI_PARTS,
  CATALYSTS,
  ULTIMATE_WEAPON_KEYS,
  WEAPON_FAMILIES,
} from '../data/treasureHunter';
import { TREASURE_SPHERES } from '../data/treasureSpheres';
import { WALKTHROUGH_CHAPTERS } from '../data/walkthrough';
import { SECTIONS_CH01_TO_03 } from '../data/walkthroughSections/ch01to03';
import { SECTIONS_CH04_TO_06 } from '../data/walkthroughSections/ch04to06';
import { SECTIONS_CH07_TO_09 } from '../data/walkthroughSections/ch07to09';
import { SECTIONS_CH10_TO_11 } from '../data/walkthroughSections/ch10to11';
import {
  SECTIONS_CH12_TO_13,
  SECTIONS_POSTGAME,
} from '../data/walkthroughSections/ch12to13';
import type { SearchResultItem } from '../types/guide';
import { formatEnemyHp } from './routeContext';
import { redactSpoilers } from './spoiler';
import { routeBlockId } from './walkthroughRoute';

function makeItem(
  base: Omit<SearchResultItem, 'titleLower'>,
): SearchResultItem {
  return {
    ...base,
    titleLower: base.title.toLowerCase(),
  };
}

export function buildSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const items: SearchResultItem[] = [];
  const clean = (s: string) => redactSpoilers(s, spoilerSafe);

  for (const guide of START_HERE_CARDS) {
    const title = clean(guide.title);
    const subtitle = clean(guide.summary);
    items.push(makeItem({
      id: guide.id,
      kind: 'mechanic',
      title,
      subtitle,
      targetView: 'walkthrough',
      targetChapterId: 'start-here',
      targetAnchorId: guide.id,
      keywords: `${title} ${subtitle} ${guide.bullets.map(clean).join(' ')}`.toLowerCase(),
    }));
  }

  for (const ch of WALKTHROUGH_CHAPTERS) {
    const title = spoilerSafe && ch.isTitleSpoiler ? ch.safeTitle : ch.realTitle;
    const cap = ch.crystariumCap ? clean(ch.crystariumCap) : '';
    const revisit = clean(ch.revisitNote);
    items.push(
      makeItem({
        id: `ch-${ch.id}`,
        kind: 'chapter',
        title: `Chapter ${ch.chapterNumber}: ${title}`,
        subtitle: cap ? `${cap} · ${revisit}` : revisit,
        targetView: 'walkthrough',
        targetChapterId: ch.id,
        keywords: `chapter ${ch.chapterNumber} ${title} ${clean(ch.regionSummary)} ${cap}`.toLowerCase(),
      }),
    );

    for (const cp of ch.checkpoints) {
      const isMissable = cp.tags.includes('missable');
      const cpLabel = clean(cp.label);
      const cpDetail = clean(cp.detail);
      items.push(
        makeItem({
          id: `cp-${cp.id}`,
          kind: isMissable ? 'missable' : 'checkpoint',
          title: cpLabel,
          subtitle: `Ch.${ch.chapterNumber} (${title}) — ${cpDetail}`,
          isMissable,
          targetView: 'walkthrough',
          targetChapterId: ch.id,
          targetAnchorId: cp.id,
          keywords: `${cpLabel} ${cpDetail} ${clean(cp.cutoffWarning ?? '')} chapter ${ch.chapterNumber}`.toLowerCase(),
        }),
      );
    }

    for (const b of ch.bosses) {
      const bName = spoilerSafe && b.name.isSpoiler ? b.name.safe : b.name.real;
      const weak = clean(b.weaknesses);
      items.push(
        makeItem({
          id: `boss-${b.id}`,
          kind: 'boss',
          title: bName,
          subtitle: `Ch.${ch.chapterNumber} Boss · ${weak}`,
          targetView: 'walkthrough',
          targetChapterId: ch.id,
          targetAnchorId: b.id,
          keywords: `${bName} ${spoilerSafe ? '' : b.name.real} ${clean(b.location)} ${weak} ${clean(b.staggerNotes)}`.toLowerCase(),
        }),
      );
    }
  }

  for (const w of WEAPON_FAMILIES) {
    const src = clean(w.tier1Source);
    items.push(
      makeItem({
        id: `wpn-${w.id}`,
        kind: 'weapon',
        title: `${w.tier1Name} → ${w.tier2Name}`,
        subtitle: `${w.characterName} · ${w.shopName} · Catalyst: ${w.tier1Catalyst} · Ultimate: ${w.tier3Name}`,
        targetView: 'treasure-hunter',
        targetSubTab: 'weapons',
        targetAnchorId: w.id,
        keywords: `${w.tier1Name} ${w.tier2Name} ${w.tier3Name} ${w.characterName} ${w.tier1Catalyst} ${w.shopName} ${src} ${w.specialProperty}`.toLowerCase(),
      }),
    );
  }

  for (const u of ULTIMATE_WEAPON_KEYS) {
    items.push(
      makeItem({
        id: `ult-${u.id}`,
        kind: 'weapon',
        title: `${u.name} (Tier 3 Ultimate)`,
        subtitle: `${u.characterName} · Catalyst: ${u.catalyst} (1 needed per character)`,
        targetView: 'treasure-hunter',
        targetSubTab: 'weapons',
        targetAnchorId: u.id,
        keywords: `${u.name} ${u.characterName} ${u.catalyst} trapezohedron ultimate tier 3`.toLowerCase(),
      }),
    );
  }

  for (const chain of ACCESSORY_CHAINS) {
    for (const tier of chain.tiers) {
      const isMissable = chain.trapSeverity === 'fatal' || chain.trapSeverity === 'high-risk';
      const src = clean(tier.source);
      items.push(
        makeItem({
          id: `acc-${tier.id}`,
          kind: 'accessory',
          title: tier.name,
          subtitle: `${chain.category} · ${src}${tier.catalystToNext ? ` · → ${tier.catalystToNext}` : ''}`,
          isMissable,
          targetView: 'treasure-hunter',
          targetSubTab: 'accessories',
          targetAnchorId: tier.id,
          keywords: `${tier.name} ${chain.category} ${src} ${tier.catalystToNext ?? ''} ${chain.trapWarning ?? ''}`.toLowerCase(),
        }),
      );
    }
  }

  for (const cat of CATALYSTS) {
    const farm = clean(cat.bestFarmSource);
    items.push(
      makeItem({
        id: `cat-${cat.id}`,
        kind: 'accessory',
        title: `${cat.name} (Catalyst)`,
        subtitle: `${cat.shopPrice ?? ''} · ${farm}`,
        targetView: 'treasure-hunter',
        targetSubTab: 'catalysts',
        targetAnchorId: cat.id,
        keywords: `${cat.name} catalyst ${cat.shopPrice ?? ''} ${farm} ${clean(cat.usedFor)}`.toLowerCase(),
      }),
    );
  }

  for (const part of BHAKTI_PARTS) {
    const loc = clean(part.location);
    const note = clean(part.note);
    items.push(
      makeItem({
        id: `bhakti-${part.id}`,
        kind: 'checkpoint',
        title: spoilerSafe ? `Robot Repair: ${part.name}` : `Bhakti: ${part.name}`,
        subtitle: `${loc} — ${note}`,
        targetView: 'treasure-hunter',
        targetSubTab: 'catalysts',
        targetAnchorId: part.id,
        keywords: `${part.name} ${loc} ${note} ${spoilerSafe ? 'robot repair' : 'bhakti oerba'}`.toLowerCase(),
      }),
    );
  }

  for (const m of CIETH_MISSIONS) {
    const target = spoilerSafe && m.targetName.isSpoiler ? m.targetName.safe : m.targetName.real;
    const mTitle = clean(m.title);
    const stoneLoc = clean(m.stoneLocation);
    const targetLoc = clean(m.targetLocation);
    items.push(
      makeItem({
        id: `mis-${m.id}`,
        kind: 'mission',
        title: `Mission ${String(m.number).padStart(2, '0')}: ${mTitle}`,
        subtitle: `Rank ${m.rank} · Target: ${target} · Reward: ${m.firstReward}`,
        targetView: 'missions',
        targetAnchorId: String(m.number),
        keywords: `mission ${m.number} m${m.number} ${mTitle} ${target} ${spoilerSafe ? '' : m.targetName.real} ${stoneLoc} ${targetLoc} ${m.firstReward} ${m.isWaystone ? 'waystone teleport' : ''} ${m.isTitansTrial ? 'titan trial faultwarrens' : ''}`.toLowerCase(),
      }),
    );
  }

  for (const a of ACHIEVEMENTS) {
    const desc = spoilerSafe || !a.conditionReal ? a.conditionSafe : a.conditionReal;
    const tip = clean(a.guideTip);
    items.push(
      makeItem({
        id: `ach-${a.id}`,
        kind: 'achievement',
        title: a.name,
        subtitle: `${a.grade} · ${desc}`,
        isMissable: a.isMissable,
        targetView: 'achievements',
        targetAnchorId: a.id,
        keywords: `${a.name} ${desc} ${a.category} ${tip} achievement trophy`.toLowerCase(),
      }),
    );
  }

  for (const sp of TREASURE_SPHERES) {
    const loc = clean(sp.location);
    const map = clean(sp.map);
    const notes = clean(sp.notes);
    items.push(
      makeItem({
        id: `sphere-${sp.id}`,
        kind: 'sphere',
        title: `${sp.item} (Ch.${sp.chapterNumber} Sphere)`,
        subtitle: `${loc} — ${map} · ${notes}`,
        isMissable: sp.missable,
        targetView: 'walkthrough',
        targetChapterId: sp.chapterId,
        targetAnchorId: sp.id,
        keywords: `sphere treasure chest ch${sp.chapterNumber} chapter ${sp.chapterNumber} ${sp.item} ${loc} ${map} ${notes} ${clean(sp.cutoffTrigger)} ${sp.missable ? 'missable' : 'revisitable'}`.toLowerCase(),
      }),
    );
  }

  for (const e of ENEMY_INTEL) {
    const displayName = clean(
      spoilerSafe && e.spoilerSafeName ? e.spoilerSafeName : e.name,
    );
    const safeVariant = e.variantLabel ? clean(e.variantLabel) : '';
    const variant = safeVariant ? ` (${safeVariant})` : '';
    const locs = e.locations.map((l) => clean(l)).join(' · ');
    const cutoff = clean(e.cutoffNote);
    items.push(
      makeItem({
        id: `datalog-${e.id}`,
        kind: 'intel',
        title: `${displayName}${variant} — Intel #${String(e.slot).padStart(3, '0')}`,
        subtitle: [
          `${e.category} / ${e.subcategory}`,
          formatEnemyHp(e),
          locs,
        ].filter(Boolean).join(' · '),
        isMissable: e.missable,
        targetView: 'datalog',
        targetAnchorId: e.id,
        keywords: `datalog enemy intel bestiary loremaster #${e.slot} ${displayName} ${spoilerSafe ? '' : e.name} ${safeVariant} ${e.category} ${e.subcategory} ${locs} ${cutoff} ${e.commonDrop} ${e.rareDrop} ${e.missable ? 'missable' : ''}`.toLowerCase(),
      }),
    );
  }

  for (const an of ANALECTS) {
    const acq =
      !spoilerSafe && an.spoilerAcquisition ? an.spoilerAcquisition : clean(an.acquisition);
    items.push(
      makeItem({
        id: `datalog-${an.id}`,
        kind: 'analect',
        title: `Analect ${an.numeral}: ${an.title}`,
        subtitle: acq,
        targetView: 'datalog',
        targetAnchorId: an.id,
        keywords: `analect ${an.numeral} ${an.title} datalog ${acq} ${an.linkedMissionNumber ? `m${an.linkedMissionNumber} mission ${an.linkedMissionNumber}` : ''}`.toLowerCase(),
      }),
    );
  }

  const allAreaSections = [
    ...SECTIONS_CH01_TO_03,
    ...SECTIONS_CH04_TO_06,
    ...SECTIONS_CH07_TO_09,
    ...SECTIONS_CH10_TO_11,
    ...SECTIONS_CH12_TO_13,
    ...SECTIONS_POSTGAME,
  ];
  for (const sec of allAreaSections) {
    const title =
      spoilerSafe && sec.safeTitle ? sec.safeTitle : clean(sec.title);
    const chLabel =
      sec.chapterId === 'postgame'
        ? 'Postgame: The New Dawn'
        : `Ch.${Number(sec.chapterId.replace('ch-', ''))}`;
    const firstProse = sec.narrative.find((b) => b.kind === 'prose');
    const preview =
      firstProse && firstProse.kind === 'prose'
        ? clean(firstProse.text).slice(0, 140)
        : clean(sec.party);
    const fullSafeNarrative = sec.narrative
      .map((b, position) => {
        if (b.kind === 'prep' || b.kind === 'gate-check') {
          const title = clean(b.title);
          const subtitle = b.kind === 'gate-check' ? clean(b.trigger) : b.partyOrder.map(clean).join(' / ');
          const id = routeBlockId(sec.id, position);
          items.push(makeItem({
            id,
            kind: b.kind === 'gate-check' && !b.access ? 'missable' : 'mechanic',
            title,
            subtitle: `${chLabel} · ${subtitle}`,
            isMissable: b.kind === 'gate-check' && !b.access,
            targetView: 'walkthrough',
            targetChapterId: sec.chapterId,
            targetAnchorId: id,
            keywords: `${chLabel} ${title} ${subtitle}`.toLowerCase(),
          }));
        }
        if (b.kind === 'prose') {
          return clean(b.text) + (!spoilerSafe && b.spoilerText ? ` ${b.spoilerText}` : '');
        }
        if (b.kind === 'callout') {
          if (b.tone === 'spoiler' && spoilerSafe) return '';
          return `${clean(b.title)} ${clean(b.body)} ${(b.bullets ?? []).map(clean).join(' ')}`;
        }
        if (b.kind === 'prep') {
          return `${clean(b.title)} ${b.partyOrder.map(clean).join(' ')} ${(b.crystarium ?? []).map(clean).join(' ')} ${(b.equipment ?? []).map(clean).join(' ')} ${(b.shop ?? []).map(clean).join(' ')} ${(b.deck ?? []).map((d) => `${clean(d.name)} ${d.roles.join(' ')}`).join(' ')}`;
        }
        if (b.kind === 'pickup') {
          return clean(b.note ?? '');
        }
        if (b.kind === 'encounters') {
          return `${clean(b.zoneLabel)} ${clean(b.scanRule)} ${Object.values(b.notes ?? {}).map(clean).join(' ')}`;
        }
        if (b.kind === 'gate-check') {
          return `${clean(b.title)} ${clean(b.trigger)} ${clean(b.unequipReminder ?? '')}`;
        }
        if (b.kind === 'boss') {
          return (b.preFightCheck ?? []).map(clean).join(' ');
        }
        return '';
      })
      .join(' ');
    items.push(
      makeItem({
        id: `area-${sec.id}`,
        kind: 'chapter',
        title: `${chLabel} · ${title}`,
        subtitle: preview,
        isMissable: sec.narrative.some((block) => block.kind === 'gate-check' && !block.access || block.kind === 'callout' && block.tone === 'missable'),
        targetView: 'walkthrough',
        targetChapterId: sec.chapterId,
        targetAnchorId: sec.id,
        keywords: `walkthrough area section ${chLabel} ${title} ${spoilerSafe ? '' : sec.title} ${clean(sec.party)} ${clean(sec.cutoffWarning ?? '')} ${fullSafeNarrative}`.toLowerCase(),
      }),
    );
  }

  for (const mech of MECHANICS_HIGHLIGHTS) {
    items.push(
      makeItem({
        id: `mech-${mech.id}`,
        kind: 'mechanic',
        title: mech.title,
        subtitle: mech.summary,
        targetView: 'crystarium',
        targetAnchorId: mech.id,
        keywords: `${mech.title} ${mech.badge} ${mech.summary} ${mech.bulletPoints.join(' ')}`.toLowerCase(),
      }),
    );
  }

  for (const c of FF13_COMPONENTS_CATALOG) {
    const title = clean(c.name);
    const shops = (c.shops ?? []).map((s) => clean(`${s.shop} ${s.notes ?? ''}`.trim())).join(', ');
    const drops = (c.droppedBy ?? []).map((d) => clean(d.enemyName)).join(' ');
    const stats = [
      `${c.type} Component`,
      `Rank ${c.rank}`,
      c.baseExp !== '—' ? `Avg. EXP ${c.baseExp}` : null,
      c.multiplier !== '—' ? `Mult. Pts ${c.multiplier}` : null,
      c.price,
      shops ? `Shop: ${shops}` : null,
    ].filter(Boolean);
    items.push(
      makeItem({
        id: `item-${c.id}`,
        kind: 'item',
        title,
        subtitle: stats.join(' · '),
        targetView: 'items',
        targetItemsTab: 'components',
        targetAnchorId: c.id,
        keywords: clean(
          `${title} ${c.type} component upgrade rank ${c.rank} ${c.price} ${c.sellValue} ch ${c.firstChapter} ${shops} ${drops}`,
        ).toLowerCase(),
      }),
    );
  }

  for (const it of FF13_ITEMS_CATALOG) {
    const title = clean(it.name);
    const effect = clean(it.effect);
    const shops = (it.shops ?? []).map((s) => clean(`${s.shop} ${s.notes ?? ''}`.trim())).join(', ');
    const drops = (it.droppedBy ?? []).map((d) => clean(d.enemyName)).join(' ');
    const subtitleParts = [
      it.type,
      it.price,
      it.cureStatus ? `Cures ${it.cureStatus}` : null,
      effect,
    ].filter(Boolean);
    items.push(
      makeItem({
        id: `item-${it.id}`,
        kind: 'item',
        title,
        subtitle: subtitleParts.join(' · '),
        targetView: 'items',
        targetItemsTab: 'consumables',
        targetAnchorId: it.id,
        keywords: clean(
          `${title} ${it.type} item consumable shroud ${it.cureStatus} ${effect} ${it.price} ${it.sellValue} ${shops} ${drops}`,
        ).toLowerCase(),
      }),
    );
  }

  for (let idx = 0; idx < FF13_WEAPONS_CATALOG.length; idx += 1) {
    const w = FF13_WEAPONS_CATALOG[idx]!;
    const origin =
      idx % 3 === 2 && FF13_WEAPONS_CATALOG[idx - 2]
        ? FF13_WEAPONS_CATALOG[idx - 2]!.name
        : '';
    const baseName = clean(w.name);
    const title = origin
      ? `${baseName} (${w.character} · from ${clean(origin)})`
      : `${baseName} (${w.character})`;
    const shops = (w.shops ?? []).map((s) => clean(`${s.shop} ${s.notes ?? ''}`.trim())).join(', ');
    const subtitleParts = [
      `STR ${w.strength}`,
      `MAG ${w.magic}`,
      w.ability !== '—' ? w.ability : null,
      w.upgradesTo !== '—' ? `→ ${w.upgradesTo}` : 'Tier 3 Ultimate',
      shops ? `Shop: ${shops}` : w.price,
    ].filter(Boolean);
    items.push(
      makeItem({
        id: `item-${w.id}`,
        kind: 'item',
        title,
        subtitle: clean(subtitleParts.join(' · ')),
        targetView: 'items',
        targetItemsTab: 'weapons',
        targetAnchorId: w.id,
        keywords: clean(
          `${baseName} ${w.character} weapon ${w.ability} ${w.synthesisGroup} ${w.upgradesTo} ${w.catalyst} ${origin} ${w.price} ${shops}`,
        ).toLowerCase(),
      }),
    );
  }

  for (const a of FF13_ACCESSORIES_CATALOG) {
    const title = clean(a.name);
    const shops = (a.shops ?? []).map((s) => clean(`${s.shop} ${s.notes ?? ''}`.trim())).join(', ');
    const drops = (a.droppedBy ?? []).map((d) => clean(d.enemyName)).join(' ');
    const subtitleParts = [
      'Accessory',
      a.ability !== '—' ? `${a.ability}${a.bonus !== '—' ? ` (${a.bonus})` : ''}` : null,
      a.upgradesTo !== '—' ? `→ ${a.upgradesTo}` : null,
      shops ? `Shop: ${shops}` : a.price,
    ].filter(Boolean);
    items.push(
      makeItem({
        id: `item-${a.id}`,
        kind: 'item',
        title,
        subtitle: clean(subtitleParts.join(' · ')),
        targetView: 'items',
        targetItemsTab: 'accessories',
        targetAnchorId: a.id,
        keywords: clean(
          `${title} accessory ${a.ability} ${a.bonus} ${a.synthesisGroup} ${a.upgradesTo} ${a.catalyst} ${a.price} ${shops} ${drops}`,
        ).toLowerCase(),
      }),
    );
  }

  for (const ki of FF13_KEY_ITEMS_CATALOG) {
    const title = clean(ki.name);
    const how = clean(ki.howToObtain);
    const purpose = clean(ki.purpose);
    items.push(
      makeItem({
        id: `item-${ki.id}`,
        kind: 'item',
        title,
        subtitle: `Key Item (${ki.type}) · Ch. ${ki.chapter} · ${how}`,
        targetView: 'items',
        targetItemsTab: 'key-items',
        targetAnchorId: ki.id,
        keywords: clean(`${title} key item ${ki.type} ch ${ki.chapter} ${how} ${purpose}`).toLowerCase(),
      }),
    );
  }

  for (const shop of FF13_RETAIL_SHOPS) {
    const title = clean(shop.name);
    const unlock = clean(shop.unlockHow);
    const stockNames = shop.stock.map((row) => clean(`${row.item} ${row.notes ?? ''}`.trim())).join(' ');
    items.push(
      makeItem({
        id: `item-${shop.id}`,
        kind: 'item',
        title,
        subtitle: `Retail Network Shop (${shop.stock.length} items) · ${unlock}`,
        targetView: 'items',
        targetItemsTab: 'shops',
        targetAnchorId: shop.id,
        keywords: clean(
          `${title} shop store retail network terminal ${unlock} ${stockNames}`,
        ).toLowerCase(),
      }),
    );
  }

  return items;
}

export function runSearch(
  query: string,
  index: SearchResultItem[],
  limit = 24,
): SearchResultItem[] {
  const q = query.trim().slice(0, 120).toLowerCase();
  if (!q) {
    return index
      .filter((item) => item.isMissable || item.kind === 'chapter')
      .slice(0, limit);
  }

  const tokens = Array.from(new Set(q.split(/\s+/).filter(Boolean))).slice(0, 8);
  const scored: { item: SearchResultItem; score: number }[] = [];

  for (const item of index) {
    const titleLower = item.titleLower;
    let score = 0;

    if (titleLower === q) score += 120;
    else if (titleLower.startsWith(q)) score += 85;
    else if (titleLower.includes(q)) score += 55;
    else if (item.keywords.includes(q)) score += 30;

    let allTokensMatch = true;
    for (const tok of tokens) {
      if (titleLower.includes(tok)) {
        score += 18;
      } else if (item.keywords.includes(tok)) {
        score += 9;
      } else {
        allTokensMatch = false;
      }
    }

    if (allTokensMatch && tokens.length > 1) score += 25;
    if (score > 0 && item.isMissable) score += 4;
    if (score > 0 && item.kind === 'item') score = Math.max(1, score - 8);

    if (score > 0) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((s) => s.item);
}
