import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  FlaskConical,
  Gem,
  KeyRound,
  Search,
  ShoppingBag,
  Store,
  Sword,
  Wrench,
  X,
} from 'lucide-react';
import {
  FF13_ACCESSORIES_CATALOG,
  FF13_COMPONENTS_CATALOG,
  FF13_ITEMS_CATALOG,
  FF13_KEY_ITEMS_CATALOG,
  FF13_RETAIL_SHOPS,
  FF13_WEAPONS_CATALOG,
  type Ff13EnemyDropLink,
  type Ff13RetailShopEntry,
  type Ff13ShopListing,
} from '../../data/itemsCatalog';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';

export type ItemsCatalogTab =
  | 'components'
  | 'consumables'
  | 'weapons'
  | 'accessories'
  | 'key-items'
  | 'shops';

export interface ItemsCatalogJump {
  anchorId: string;
  tab?: ItemsCatalogTab;
  nonce: number;
}

interface ItemsCatalogViewProps {
  jumpRequest?: ItemsCatalogJump | null;
  onJumpHandled?: (nonce: number) => void;
  onJumpToIntel?: (enemyId: string) => void;
}

type SourceFilter = 'all' | 'shop' | 'drop';
type ComponentTypeFilter = 'All' | 'Organic' | 'Mechanical' | 'Catalyst' | 'Sell for Gil';
type WeaponCharacterFilter =
  | 'All'
  | 'Lightning'
  | 'Sazh'
  | 'Snow'
  | 'Hope'
  | 'Vanille'
  | 'Fang';

const PAGE_SIZE = 60;
const INITIAL_DROP_CHIPS = 6;

const FILTER_ACTIVE =
  'rounded-[2px] border-sky-700/75 bg-sky-600/12 font-display font-bold uppercase tracking-wider text-sky-950 dark:border-sky-400/65 dark:bg-sky-400/18 dark:text-sky-100';
const FILTER_IDLE =
  'rounded-[2px] border-[#b6cbe2] bg-white font-display font-semibold uppercase tracking-wider text-[#283d57] hover:border-sky-600/60 hover:bg-sky-50 hover:text-[#0f1c2e] dark:border-sky-300/20 dark:bg-[#060b14]/70 dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:bg-sky-950/70 dark:hover:text-sky-100';

const CATEGORY_TABS: {
  id: ItemsCatalogTab;
  label: string;
  count: number;
  icon: typeof Wrench;
}[] = [
  {
    id: 'components',
    label: 'Components',
    count: FF13_COMPONENTS_CATALOG.length,
    icon: Wrench,
  },
  {
    id: 'consumables',
    label: 'Consumables & Shrouds',
    count: FF13_ITEMS_CATALOG.length,
    icon: FlaskConical,
  },
  {
    id: 'weapons',
    label: 'Weapons',
    count: FF13_WEAPONS_CATALOG.length,
    icon: Sword,
  },
  {
    id: 'accessories',
    label: 'Accessories',
    count: FF13_ACCESSORIES_CATALOG.length,
    icon: Gem,
  },
  {
    id: 'key-items',
    label: 'Key Items',
    count: FF13_KEY_ITEMS_CATALOG.length,
    icon: KeyRound,
  },
  {
    id: 'shops',
    label: 'Retail Shops',
    count: FF13_RETAIL_SHOPS.length,
    icon: Store,
  },
];

const COMPONENT_TYPE_OPTIONS: ComponentTypeFilter[] = [
  'All',
  'Organic',
  'Mechanical',
  'Catalyst',
  'Sell for Gil',
];

const COMPONENT_TYPE_COUNTS: Record<ComponentTypeFilter, number> = {
  All: FF13_COMPONENTS_CATALOG.length,
  Organic: FF13_COMPONENTS_CATALOG.filter((c) => c.type === 'Organic').length,
  Mechanical: FF13_COMPONENTS_CATALOG.filter((c) => c.type === 'Mechanical').length,
  Catalyst: FF13_COMPONENTS_CATALOG.filter((c) => c.type === 'Catalyst').length,
  'Sell for Gil': FF13_COMPONENTS_CATALOG.filter((c) => Boolean(c.sellForGil)).length,
};

const WEAPON_CHAR_OPTIONS: WeaponCharacterFilter[] = [
  'All',
  'Lightning',
  'Sazh',
  'Snow',
  'Hope',
  'Vanille',
  'Fang',
];

const WEAPON_CHAR_COUNTS: Record<WeaponCharacterFilter, number> = {
  All: FF13_WEAPONS_CATALOG.length,
  Lightning: FF13_WEAPONS_CATALOG.filter((w) => w.character === 'Lightning').length,
  Sazh: FF13_WEAPONS_CATALOG.filter((w) => w.character === 'Sazh').length,
  Snow: FF13_WEAPONS_CATALOG.filter((w) => w.character === 'Snow').length,
  Hope: FF13_WEAPONS_CATALOG.filter((w) => w.character === 'Hope').length,
  Vanille: FF13_WEAPONS_CATALOG.filter((w) => w.character === 'Vanille').length,
  Fang: FF13_WEAPONS_CATALOG.filter((w) => w.character === 'Fang').length,
};

const SHOP_ID_BY_NAME = new Map<string, string>(
  FF13_RETAIL_SHOPS.map((shop) => [shop.name.toLowerCase(), shop.id]),
);

const WEAPON_ORIGIN_BY_ID = new Map<string, string>(
  FF13_WEAPONS_CATALOG.flatMap((w, idx) => {
    if (idx % 3 === 2) {
      const t1 = FF13_WEAPONS_CATALOG[idx - 2];
      const t2 = FF13_WEAPONS_CATALOG[idx - 1];
      if (t1 && t2) {
        return [[w.id, `${t1.name} → ${t2.name}`] as const];
      }
    }
    return [];
  }),
);

function inferTabFromAnchorId(anchorId: string): ItemsCatalogTab {
  if (anchorId.startsWith('ff13-itm-')) return 'consumables';
  if (anchorId.startsWith('ff13-wpn-')) return 'weapons';
  if (anchorId.startsWith('ff13-acc-')) return 'accessories';
  if (anchorId.startsWith('ff13-key-')) return 'key-items';
  if (anchorId.startsWith('ff13-shop-')) return 'shops';
  return 'components';
}

function hasValue(val: string | undefined): val is string {
  return Boolean(val && val !== '—' && val !== '-');
}

function DroppedByChips({
  drops,
  spoilerSafe,
  onJumpToIntel,
}: {
  drops?: Ff13EnemyDropLink[];
  spoilerSafe: boolean;
  onJumpToIntel?: (enemyId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!drops || drops.length === 0) return null;

  const visible = expanded ? drops : drops.slice(0, INITIAL_DROP_CHIPS);
  const hiddenCount = drops.length - INITIAL_DROP_CHIPS;

  return (
    <div className="space-y-1">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Dropped By ({drops.length})
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        {visible.map((drop) => {
          const enemyLabel = redactSpoilers(drop.enemyName, spoilerSafe);
          const isRare = drop.slot === 'Rare';
          const chipClass = isRare
            ? 'border-violet-200/90 bg-violet-50/70 text-violet-900 hover:border-violet-400 hover:bg-violet-100/70 dark:border-violet-500/35 dark:bg-violet-500/12 dark:text-violet-200 dark:hover:border-violet-400/60 dark:hover:bg-violet-500/20'
            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:bg-sky-500/15 dark:hover:text-sky-100';

          return (
            <button
              key={`${drop.enemyId}-${drop.slot}`}
              type="button"
              onClick={() => onJumpToIntel?.(drop.enemyId)}
              disabled={!onJumpToIntel}
              className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-xs font-medium transition disabled:cursor-default ${chipClass}`}
              title={`Open ${enemyLabel} in Bestiary`}
            >
              <span>{enemyLabel}</span>
              <span className="text-[11px] opacity-80 tabular-nums">
                {drop.slot}
                {drop.rate ? ` ${drop.rate}` : ''}
              </span>
            </button>
          );
        })}

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center rounded-[2px] border border-sky-300/80 bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-800 transition hover:bg-sky-100 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200 dark:hover:bg-sky-500/25"
          >
            {expanded ? 'Show fewer' : `+${hiddenCount} more`}
          </button>
        )}
      </div>
    </div>
  );
}

function ShopListingChips({
  shops,
  spoilerSafe,
  onSelectShop,
}: {
  shops?: Ff13ShopListing[];
  spoilerSafe: boolean;
  onSelectShop: (shopName: string) => void;
}) {
  if (!shops || shops.length === 0) return null;

  return (
    <div className="space-y-1">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Retail Network
      </p>
      <div className="flex flex-wrap gap-1.5">
        {shops.map((listing, idx) => {
          const shopName = redactSpoilers(listing.shop, spoilerSafe);
          const noteText = listing.notes
            ? redactSpoilers(listing.notes, spoilerSafe)
            : '';
          return (
            <button
              key={`${listing.shop}-${listing.chapter}-${idx}`}
              type="button"
              onClick={() => onSelectShop(listing.shop)}
              className="inline-flex flex-wrap items-center gap-1.5 rounded-[2px] border border-emerald-300/80 bg-emerald-50/75 px-2 py-0.5 text-left text-xs font-medium text-emerald-900 transition hover:border-emerald-500/70 hover:bg-emerald-100/70 dark:border-emerald-500/35 dark:bg-emerald-500/12 dark:text-emerald-200 dark:hover:border-emerald-400/60 dark:hover:bg-emerald-500/20"
            >
              <ShoppingBag className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{shopName}</span>
              <span className="tabular-nums opacity-85">
                · {listing.price} · Ch. {listing.chapter}
              </span>
              {noteText && <span className="text-[11px] opacity-80">({noteText})</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RetailShopCard({
  shop,
  spoilerSafe,
  forceOpen,
  highlightQuery,
}: {
  shop: Ff13RetailShopEntry;
  spoilerSafe: boolean;
  forceOpen: boolean;
  highlightQuery: string;
}) {
  const [open, setOpen] = useState(forceOpen);

  useEffect(() => {
    if (forceOpen) setOpen(true);
  }, [forceOpen]);

  const panelId = `shop-stock-${shop.id}`;
  const cleanUnlock = redactSpoilers(shop.unlockHow, spoilerSafe);
  const q = highlightQuery.trim().toLowerCase();

  return (
    <li
      id={shop.id}
      className="route-anchor crystal-panel overflow-hidden"
    >
      <div className="space-y-2 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-semibold tracking-wide text-slate-900 dark:text-slate-100">
                {redactSpoilers(shop.name, spoilerSafe)}
              </h3>
              <span className="hud-badge border-sky-600/35 bg-sky-50 font-mono tabular-nums text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-200">
                {shop.stock.length} {shop.stock.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">{cleanUnlock}</p>
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((prev) => !prev)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-[2px] border px-3 text-xs font-medium transition ${
              open ? FILTER_ACTIVE : FILTER_IDLE
            }`}
          >
            <span>{open ? 'Hide stock' : `View stock (${shop.stock.length})`}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {open && (
        <div
          id={panelId}
          className="overflow-x-auto border-t border-slate-200/80 dark:border-slate-800"
        >
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                <th scope="col" className="px-4 py-2">
                  Item
                </th>
                <th scope="col" className="px-4 py-2">
                  Price
                </th>
                <th scope="col" className="px-4 py-2">
                  Chapter
                </th>
                <th scope="col" className="px-4 py-2">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
              {shop.stock.map((row, idx) => {
                const cleanItem = redactSpoilers(row.item, spoilerSafe);
                const cleanNote = row.notes
                  ? redactSpoilers(row.notes, spoilerSafe)
                  : '—';
                const matchesQuery =
                  q.length > 0 &&
                  `${cleanItem} ${row.price} ${cleanNote}`.toLowerCase().includes(q);
                return (
                  <tr
                    key={`${row.item}-${idx}`}
                    className={
                      matchesQuery
                        ? 'bg-sky-50/75 dark:bg-sky-500/10'
                        : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                    }
                  >
                    <td className="px-4 py-2 font-medium text-slate-900 dark:text-slate-100">
                      {cleanItem}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 tabular-nums text-slate-700 dark:text-slate-300">
                      {row.price}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 tabular-nums text-slate-600 dark:text-slate-400">
                      Ch. {row.chapter}
                    </td>
                    <td className="px-4 py-2 text-slate-600 dark:text-slate-400">
                      {cleanNote}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </li>
  );
}

export function ItemsCatalogView({
  jumpRequest,
  onJumpHandled,
  onJumpToIntel,
}: ItemsCatalogViewProps) {
  const { state } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  const [tab, setTab] = useState<ItemsCatalogTab>('components');
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [componentType, setComponentType] = useState<ComponentTypeFilter>('All');
  const [weaponChar, setWeaponChar] = useState<WeaponCharacterFilter>('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [focusedShopId, setFocusedShopId] = useState<string | null>(null);

  useEffect(() => {
    if (!jumpRequest) return;
    const targetTab = jumpRequest.tab ?? inferTabFromAnchorId(jumpRequest.anchorId);
    setTab(targetTab);
    setQuery('');
    setSourceFilter('all');
    setComponentType('All');
    setWeaponChar('All');
    setVisibleCount(500);
    setFocusedShopId(targetTab === 'shops' ? jumpRequest.anchorId : null);

    const { anchorId, nonce } = jumpRequest;
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(anchorId));
      onJumpHandled?.(nonce);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  const switchCategory = (next: ItemsCatalogTab) => {
    setTab(next);
    setVisibleCount(PAGE_SIZE);
    setFocusedShopId(null);
  };

  const jumpToShopByName = (shopName: string) => {
    const shopId = SHOP_ID_BY_NAME.get(shopName.toLowerCase());
    if (!shopId) return;
    setTab('shops');
    setQuery('');
    setSourceFilter('all');
    setFocusedShopId(shopId);
    window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(shopId));
    }, 70);
  };

  const q = query.trim().toLowerCase();

  const filteredComponents = useMemo(() => {
    return FF13_COMPONENTS_CATALOG.filter((c) => {
      if (componentType === 'Sell for Gil') {
        if (!c.sellForGil) return false;
      } else if (componentType !== 'All' && c.type !== componentType) {
        return false;
      }
      if (sourceFilter === 'shop' && (!c.shops || c.shops.length === 0)) return false;
      if (sourceFilter === 'drop' && (!c.droppedBy || c.droppedBy.length === 0)) {
        return false;
      }
      if (!q) return true;
      const shopsText = (c.shops ?? [])
        .map((s) => `${s.shop} ${s.notes ?? ''}`)
        .join(' ');
      const dropsText = (c.droppedBy ?? []).map((d) => d.enemyName).join(' ');
      const hay = redactSpoilers(
        `${c.name} ${c.type} rank ${c.rank} ${c.price} ${c.sellValue} ${shopsText} ${dropsText}`,
        spoilerSafe,
      ).toLowerCase();
      return hay.includes(q);
    });
  }, [componentType, sourceFilter, q, spoilerSafe]);

  const filteredConsumables = useMemo(() => {
    return FF13_ITEMS_CATALOG.filter((item) => {
      if (sourceFilter === 'shop' && (!item.shops || item.shops.length === 0)) {
        return false;
      }
      if (sourceFilter === 'drop' && (!item.droppedBy || item.droppedBy.length === 0)) {
        return false;
      }
      if (!q) return true;
      const shopsText = (item.shops ?? [])
        .map((s) => `${s.shop} ${s.notes ?? ''}`)
        .join(' ');
      const dropsText = (item.droppedBy ?? []).map((d) => d.enemyName).join(' ');
      const hay = redactSpoilers(
        `${item.name} ${item.type} ${item.cureStatus} ${item.effect} ${item.price} ${shopsText} ${dropsText}`,
        spoilerSafe,
      ).toLowerCase();
      return hay.includes(q);
    });
  }, [sourceFilter, q, spoilerSafe]);

  const filteredWeapons = useMemo(() => {
    return FF13_WEAPONS_CATALOG.filter((w) => {
      if (weaponChar !== 'All' && w.character !== weaponChar) return false;
      if (sourceFilter === 'shop' && (!w.shops || w.shops.length === 0)) return false;
      if (sourceFilter === 'drop') return false;
      if (!q) return true;
      const origin = WEAPON_ORIGIN_BY_ID.get(w.id) ?? '';
      const shopsText = (w.shops ?? [])
        .map((s) => `${s.shop} ${s.notes ?? ''}`)
        .join(' ');
      const hay = redactSpoilers(
        `${w.name} ${w.character} ${w.ability} ${w.synthesisGroup} ${w.upgradesTo} ${w.catalyst} ${origin} ${shopsText}`,
        spoilerSafe,
      ).toLowerCase();
      return hay.includes(q);
    });
  }, [weaponChar, sourceFilter, q, spoilerSafe]);

  const filteredAccessories = useMemo(() => {
    return FF13_ACCESSORIES_CATALOG.filter((a) => {
      if (sourceFilter === 'shop' && (!a.shops || a.shops.length === 0)) return false;
      if (sourceFilter === 'drop' && (!a.droppedBy || a.droppedBy.length === 0)) {
        return false;
      }
      if (!q) return true;
      const shopsText = (a.shops ?? [])
        .map((s) => `${s.shop} ${s.notes ?? ''}`)
        .join(' ');
      const dropsText = (a.droppedBy ?? []).map((d) => d.enemyName).join(' ');
      const hay = redactSpoilers(
        `${a.name} ${a.ability} ${a.bonus} ${a.synthesisGroup} ${a.upgradesTo} ${a.catalyst} ${shopsText} ${dropsText}`,
        spoilerSafe,
      ).toLowerCase();
      return hay.includes(q);
    });
  }, [sourceFilter, q, spoilerSafe]);

  const filteredShops = useMemo(() => {
    if (!q) return FF13_RETAIL_SHOPS;
    return FF13_RETAIL_SHOPS.filter((shop) => {
      const stockText = shop.stock
        .map((row) => `${row.item} ${row.price} ${row.notes ?? ''}`)
        .join(' ');
      const hay = redactSpoilers(
        `${shop.name} ${shop.unlockHow} ${stockText}`,
        spoilerSafe,
      ).toLowerCase();
      return hay.includes(q);
    });
  }, [q, spoilerSafe]);

  const filteredKeyItems = useMemo(() => {
    if (!q) return FF13_KEY_ITEMS_CATALOG;
    return FF13_KEY_ITEMS_CATALOG.filter((ki) => {
      const hay = redactSpoilers(
        `${ki.name} ${ki.type} ch ${ki.chapter} ${ki.howToObtain} ${ki.purpose}`,
        spoilerSafe,
      ).toLowerCase();
      return hay.includes(q);
    });
  }, [q, spoilerSafe]);

  const totalCatalogEntries =
    FF13_COMPONENTS_CATALOG.length +
    FF13_ITEMS_CATALOG.length +
    FF13_WEAPONS_CATALOG.length +
    FF13_ACCESSORIES_CATALOG.length +
    FF13_KEY_ITEMS_CATALOG.length;

  const activeTotal =
    tab === 'components'
      ? filteredComponents.length
      : tab === 'consumables'
        ? filteredConsumables.length
        : tab === 'weapons'
          ? filteredWeapons.length
          : tab === 'accessories'
            ? filteredAccessories.length
            : tab === 'key-items'
              ? filteredKeyItems.length
              : filteredShops.length;

  const activeUnfilteredTotal =
    tab === 'components'
      ? FF13_COMPONENTS_CATALOG.length
      : tab === 'consumables'
        ? FF13_ITEMS_CATALOG.length
        : tab === 'weapons'
          ? FF13_WEAPONS_CATALOG.length
          : tab === 'accessories'
            ? FF13_ACCESSORIES_CATALOG.length
            : tab === 'key-items'
              ? FF13_KEY_ITEMS_CATALOG.length
              : FF13_RETAIL_SHOPS.length;

  const shownCount =
    tab === 'shops' ? filteredShops.length : Math.min(visibleCount, activeTotal);

  return (
    <div className="space-y-4">
      {/* Header & Category Tabs */}
      <section className="crystal-panel space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl space-y-1">
            <span className="ff13-eyebrow">
              Encyclopedia · {totalCatalogEntries} Entries &amp; {FF13_RETAIL_SHOPS.length} Retail
              Terminals
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-slate-950 dark:text-slate-50">
              Items, Gear, Components &amp; Shops
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Complete upgrade values, weapon and accessory promotion stats, consumable effects,
              enemy drop links, and Retail Network stock tables.
            </p>
          </div>
        </div>

        {/* 5 Category Tabs */}
        <div
          role="group"
          aria-label="Encyclopedia categories"
          className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {CATEGORY_TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => switchCategory(item.id)}
                className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-[2px] border px-3 text-sm font-medium tabular-nums transition ${
                  active ? FILTER_ACTIVE : FILTER_IDLE
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>
                  {item.label} · {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Filters */}
      <section className="crystal-panel space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <search className="relative min-w-[220px] flex-1">
            <label htmlFor="items-catalog-search" className="sr-only">
              Filter items, gear, components, and Retail Network shops
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="items-catalog-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder={
                tab === 'shops'
                  ? 'Filter shops by terminal name, unlock, or stocked item...'
                  : 'Filter by name, ability, catalyst, shop, or enemy drop...'
              }
              className="h-10 w-full rounded-[2px] border border-slate-200 bg-white pl-9 pr-9 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[2px] text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </search>

          {tab !== 'shops' && tab !== 'key-items' && (
            <div
              role="group"
              aria-label="Filter by source"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  { id: 'all', label: 'All sources' },
                  { id: 'shop', label: 'Sold in Shops' },
                  { id: 'drop', label: 'Enemy Drops' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={sourceFilter === opt.id}
                  onClick={() => {
                    setSourceFilter(opt.id);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`h-10 rounded-[2px] border px-3 text-xs font-medium transition ${
                    sourceFilter === opt.id ? FILTER_ACTIVE : FILTER_IDLE
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Component Type Pills */}
        {tab === 'components' && (
          <div
            role="group"
            aria-label="Filter by component type"
            className="flex flex-wrap gap-1.5"
          >
            {COMPONENT_TYPE_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                aria-pressed={componentType === opt}
                onClick={() => {
                  setComponentType(opt);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`rounded-[2px] border px-2.5 py-1 text-xs font-medium tabular-nums transition ${
                  componentType === opt ? FILTER_ACTIVE : FILTER_IDLE
                }`}
              >
                {opt} ({COMPONENT_TYPE_COUNTS[opt]})
              </button>
            ))}
          </div>
        )}

        {/* Weapon Character Pills */}
        {tab === 'weapons' && (
          <div
            role="group"
            aria-label="Filter weapons by character"
            className="flex flex-wrap gap-1.5"
          >
            {WEAPON_CHAR_OPTIONS.map((char) => (
              <button
                key={char}
                type="button"
                aria-pressed={weaponChar === char}
                onClick={() => {
                  setWeaponChar(char);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`rounded-[2px] border px-2.5 py-1 text-xs font-medium tabular-nums transition ${
                  weaponChar === char ? FILTER_ACTIVE : FILTER_IDLE
                }`}
              >
                {char} ({WEAPON_CHAR_COUNTS[char]})
              </button>
            ))}
          </div>
        )}

        <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
          Showing {shownCount} of {activeTotal} matching
          {activeTotal !== activeUnfilteredTotal ? ` (${activeUnfilteredTotal} total)` : ''}
        </p>
      </section>

      {/* Active Category Content */}
      {tab === 'shops' ? (
        filteredShops.length === 0 ? (
          <p
            role="status"
            className="crystal-panel p-6 text-center text-sm text-[#4a627d] dark:text-slate-400"
          >
            No Retail Network shops match your current filter.
          </p>
        ) : (
          <ul className="space-y-3">
            {filteredShops.map((shop) => (
              <RetailShopCard
                key={shop.id}
                shop={shop}
                spoilerSafe={spoilerSafe}
                forceOpen={q.length > 0 || focusedShopId === shop.id}
                highlightQuery={query}
              />
            ))}
          </ul>
        )
      ) : activeTotal === 0 ? (
        <p
          role="status"
          className="crystal-panel p-6 text-center text-sm text-[#4a627d] dark:text-slate-400"
        >
          No entries match your current filters.
        </p>
      ) : (
        <section className="crystal-panel overflow-hidden">
          <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
            {tab === 'components' &&
              filteredComponents.slice(0, visibleCount).map((c) => {
                const typeBadgeClass =
                  c.type === 'Organic'
                    ? 'border-emerald-300/80 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200'
                    : c.type === 'Catalyst'
                      ? 'border-violet-300/80 bg-violet-50 text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200'
                      : c.type === 'Gil / Sell'
                        ? 'border-amber-300/80 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                        : 'border-sky-300/80 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200';

                return (
                  <li
                    key={c.id}
                    id={c.id}
                    className="route-anchor space-y-2 px-4 py-3.5 sm:px-5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {redactSpoilers(c.name, spoilerSafe)}
                      </h3>
                      <span
                        className={`rounded-[2px] border px-1.5 py-0.5 text-[11px] font-medium ${typeBadgeClass}`}
                      >
                        {c.type}
                      </span>
                      <span className="rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        Rank {c.rank}
                      </span>
                      <span className="rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        Ch. {c.firstChapter}
                      </span>
                      {c.sellForGil && c.type !== 'Gil / Sell' && (
                        <span className="rounded-[2px] border border-amber-300/80 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200">
                          Sell for Gil
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-300">
                      {hasValue(c.baseExp) && (
                        <span>
                          <strong className="font-semibold text-slate-800 dark:text-slate-100">
                            Avg. EXP:
                          </strong>{' '}
                          {c.baseExp}
                        </span>
                      )}
                      {hasValue(c.multiplier) && (
                        <span>
                          <strong className="font-semibold text-slate-800 dark:text-slate-100">
                            Mult. Points:
                          </strong>{' '}
                          {c.multiplier}
                        </span>
                      )}
                      <span>
                        <strong className="font-semibold text-slate-800 dark:text-slate-100">
                          Buy:
                        </strong>{' '}
                        {c.price}
                      </span>
                      <span>
                        <strong className="font-semibold text-slate-800 dark:text-slate-100">
                          Sell:
                        </strong>{' '}
                        {c.sellValue}
                      </span>
                      {hasValue(c.expPerGil) && (
                        <span>
                          <strong className="font-semibold text-slate-800 dark:text-slate-100">
                            EXP/Gil:
                          </strong>{' '}
                          {c.expPerGil}
                        </span>
                      )}
                      {hasValue(c.multPerGil) && (
                        <span>
                          <strong className="font-semibold text-slate-800 dark:text-slate-100">
                            Mult./Gil:
                          </strong>{' '}
                          {c.multPerGil}
                        </span>
                      )}
                    </div>

                    <ShopListingChips
                      shops={c.shops}
                      spoilerSafe={spoilerSafe}
                      onSelectShop={jumpToShopByName}
                    />
                    <DroppedByChips
                      drops={c.droppedBy}
                      spoilerSafe={spoilerSafe}
                      onJumpToIntel={onJumpToIntel}
                    />
                  </li>
                );
              })}

            {tab === 'consumables' &&
              filteredConsumables.slice(0, visibleCount).map((item) => {
                const isShroud = item.type === 'Shroud';
                const badgeClass = isShroud
                  ? 'border-amber-300/80 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                  : 'border-sky-300/80 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200';

                return (
                  <li
                    key={item.id}
                    id={item.id}
                    className="route-anchor space-y-2 px-4 py-3.5 sm:px-5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {redactSpoilers(item.name, spoilerSafe)}
                      </h3>
                      <span
                        className={`rounded-[2px] border px-1.5 py-0.5 text-[11px] font-medium ${badgeClass}`}
                      >
                        {item.type}
                      </span>
                      {item.cureStatus && (
                        <span className="rounded-[2px] border border-teal-300/80 bg-teal-50 px-1.5 py-0.5 text-[11px] font-medium text-teal-900 dark:border-teal-500/35 dark:bg-teal-500/15 dark:text-teal-200">
                          Cures: {item.cureStatus}
                        </span>
                      )}
                      <span className="rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        Ch. {item.firstChapter}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {redactSpoilers(item.effect, spoilerSafe)}
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-300">
                      <span>
                        <strong className="font-semibold text-slate-800 dark:text-slate-100">
                          Buy:
                        </strong>{' '}
                        {item.price}
                      </span>
                      <span>
                        <strong className="font-semibold text-slate-800 dark:text-slate-100">
                          Sell:
                        </strong>{' '}
                        {item.sellValue}
                      </span>
                    </div>

                    <ShopListingChips
                      shops={item.shops}
                      spoilerSafe={spoilerSafe}
                      onSelectShop={jumpToShopByName}
                    />
                    <DroppedByChips
                      drops={item.droppedBy}
                      spoilerSafe={spoilerSafe}
                      onJumpToIntel={onJumpToIntel}
                    />
                  </li>
                );
              })}

            {tab === 'weapons' &&
              filteredWeapons.slice(0, visibleCount).map((w) => {
                const origin = WEAPON_ORIGIN_BY_ID.get(w.id);

                return (
                  <li
                    key={w.id}
                    id={w.id}
                    className="route-anchor space-y-2 px-4 py-3.5 sm:px-5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {redactSpoilers(w.name, spoilerSafe)}
                      </h3>
                      <span className="rounded-[2px] border border-sky-300/80 bg-sky-50 px-1.5 py-0.5 text-[11px] font-medium text-sky-900 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200">
                        {w.character}
                      </span>
                      <span className="rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        Rank {w.rank}
                      </span>
                      <span className="rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        Ch. {w.firstChapter}
                      </span>
                      {origin && (
                        <span className="rounded-[2px] border border-amber-300/80 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200">
                          Tier 3 · from {origin}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-slate-700 dark:text-slate-300">
                      <span>
                        <strong className="font-semibold text-slate-900 dark:text-slate-100">
                          STR:
                        </strong>{' '}
                        {w.strength}
                      </span>
                      <span>
                        <strong className="font-semibold text-slate-900 dark:text-slate-100">
                          MAG:
                        </strong>{' '}
                        {w.magic}
                      </span>
                      {hasValue(w.ability) && (
                        <span>
                          <strong className="font-semibold text-slate-900 dark:text-slate-100">
                            Ability:
                          </strong>{' '}
                          {w.ability}
                        </span>
                      )}
                      {hasValue(w.synthesisGroup) && (
                        <span>
                          <strong className="font-semibold text-slate-900 dark:text-slate-100">
                            Synthesis:
                          </strong>{' '}
                          {w.synthesisGroup}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-400">
                      <span>
                        <strong className="font-semibold text-slate-700 dark:text-slate-300">
                          Buy:
                        </strong>{' '}
                        {w.price}
                      </span>
                      <span>
                        <strong className="font-semibold text-slate-700 dark:text-slate-300">
                          Lv.1 Sell:
                        </strong>{' '}
                        {w.sellValue}
                      </span>
                      <span>
                        <strong className="font-semibold text-slate-700 dark:text-slate-300">
                          EXP/Lv.:
                        </strong>{' '}
                        {w.upgradeCost}
                      </span>
                      <span>
                        <strong className="font-semibold text-slate-700 dark:text-slate-300">
                          Pre-★ Lv.:
                        </strong>{' '}
                        {w.maxLevel} (→ ★)
                      </span>
                      <span>
                        <strong className="font-semibold text-slate-700 dark:text-slate-300">
                          Cumul. EXP (Lv.1→★):
                        </strong>{' '}
                        {w.masterExp}
                      </span>
                    </div>

                    {hasValue(w.upgradesTo) && (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        <strong className="font-semibold text-slate-800 dark:text-slate-100">
                          Upgrades To:
                        </strong>{' '}
                        {w.upgradesTo}
                        {hasValue(w.catalyst) && (
                          <>
                            {' '}
                            ·{' '}
                            <strong className="font-semibold text-slate-800 dark:text-slate-100">
                              Catalyst:
                            </strong>{' '}
                            {w.catalyst}
                          </>
                        )}
                      </p>
                    )}

                    <ShopListingChips
                      shops={w.shops}
                      spoilerSafe={spoilerSafe}
                      onSelectShop={jumpToShopByName}
                    />
                  </li>
                );
              })}

            {tab === 'accessories' &&
              filteredAccessories.slice(0, visibleCount).map((a) => (
                <li
                  key={a.id}
                  id={a.id}
                  className="route-anchor space-y-2 px-4 py-3.5 sm:px-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {redactSpoilers(a.name, spoilerSafe)}
                    </h3>
                    <span className="rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      Rank {a.rank}
                    </span>
                    <span className="rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      Ch. {a.firstChapter}
                    </span>
                    {hasValue(a.synthesisGroup) && (
                      <span className="rounded-[2px] border border-violet-300/80 bg-violet-50 px-1.5 py-0.5 text-[11px] font-medium text-violet-800 dark:border-violet-500/35 dark:bg-violet-500/15 dark:text-violet-200">
                        {a.synthesisGroup}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-slate-700 dark:text-slate-300">
                    {hasValue(a.ability) && (
                      <span>
                        <strong className="font-semibold text-slate-900 dark:text-slate-100">
                          Ability:
                        </strong>{' '}
                        {a.ability}
                      </span>
                    )}
                    {hasValue(a.bonus) && (
                      <span>
                        <strong className="font-semibold text-slate-900 dark:text-slate-100">
                          Bonus:
                        </strong>{' '}
                        {a.bonus}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-400">
                    <span>
                      <strong className="font-semibold text-slate-700 dark:text-slate-300">
                        Buy:
                      </strong>{' '}
                      {a.price}
                    </span>
                    <span>
                      <strong className="font-semibold text-slate-700 dark:text-slate-300">
                        Lv.1 Sell:
                      </strong>{' '}
                      {a.sellValue}
                    </span>
                    <span>
                      <strong className="font-semibold text-slate-700 dark:text-slate-300">
                        EXP/Lv.:
                      </strong>{' '}
                      {a.upgradeCost}
                    </span>
                    <span>
                      <strong className="font-semibold text-slate-700 dark:text-slate-300">
                        Pre-★ Lv.:
                      </strong>{' '}
                      {a.maxLevel} (→ ★)
                    </span>
                    <span>
                      <strong className="font-semibold text-slate-700 dark:text-slate-300">
                        Cumul. EXP (Lv.1→★):
                      </strong>{' '}
                      {a.masterExp}
                    </span>
                  </div>

                  {hasValue(a.upgradesTo) && (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <strong className="font-semibold text-slate-800 dark:text-slate-100">
                        Upgrades To:
                      </strong>{' '}
                      {a.upgradesTo}
                      {hasValue(a.catalyst) && (
                        <>
                          {' '}
                          ·{' '}
                          <strong className="font-semibold text-slate-800 dark:text-slate-100">
                            Catalyst:
                          </strong>{' '}
                          {a.catalyst}
                        </>
                      )}
                    </p>
                  )}

                  <ShopListingChips
                    shops={a.shops}
                    spoilerSafe={spoilerSafe}
                    onSelectShop={jumpToShopByName}
                  />
                  <DroppedByChips
                    drops={a.droppedBy}
                    spoilerSafe={spoilerSafe}
                    onJumpToIntel={onJumpToIntel}
                  />
                </li>
              ))}

            {tab === 'key-items' &&
              filteredKeyItems.slice(0, visibleCount).map((ki) => (
                <li
                  key={ki.id}
                  id={ki.id}
                  className="route-anchor space-y-1.5 px-4 py-3.5 sm:px-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {redactSpoilers(ki.name, spoilerSafe)}
                    </h3>
                    <span className="rounded-[2px] border border-violet-300/80 bg-violet-50 px-1.5 py-0.5 text-[11px] font-medium text-violet-800 dark:border-violet-500/35 dark:bg-violet-500/15 dark:text-violet-200">
                      {ki.type}
                    </span>
                    <span className="rounded-[2px] border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      Ch. {ki.chapter}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">
                      How to obtain:
                    </strong>{' '}
                    {redactSpoilers(ki.howToObtain, spoilerSafe)}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong className="font-semibold text-slate-800 dark:text-slate-200">
                      Purpose:
                    </strong>{' '}
                    {redactSpoilers(ki.purpose, spoilerSafe)}
                  </p>
                </li>
              ))}
          </ul>

          {activeTotal > visibleCount && (
            <div className="border-t border-slate-200/70 p-4 text-center dark:border-slate-800/80">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex h-10 items-center justify-center rounded-[2px] border border-sky-600/60 bg-sky-50 px-5 text-sm font-medium tabular-nums text-sky-900 transition hover:bg-sky-100 dark:border-sky-400/45 dark:bg-sky-500/15 dark:text-sky-100 dark:hover:bg-sky-500/25"
              >
                Show more ({activeTotal - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
