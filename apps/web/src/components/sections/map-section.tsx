import { useAtomValue } from '@effect/atom-react';
import { useHydrated } from '@tanstack/react-router';
import {
  Array as Arr,
  Option,
  Order,
  Record as Rec,
  String as Str,
} from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
/**
 * Map section — the SSR boundary for the tiled, interactive map.
 *
 * TanStack Start renders server-side, but Leaflet touches `window` at import. So
 * the real map (`leaflet-map.tsx`) is loaded only on the client: a mounted guard
 * gates a `React.lazy` dynamic import, so the leaflet module never executes during
 * SSR. The manifest (tile geometry + map list) comes from `mapManifestAtom` (lib/map-tiles.ts).
 *
 * This component owns the non-map UI — the floating control overlays (map
 * switcher, search, layer toggles, quick-select presets, locate button, legend) —
 * and computes the selected markers from the shared data-table selection
 * (effect-atom). The overlays are absolutely-positioned SIBLINGS of the Leaflet
 * container, not children, so their pointer/wheel events never reach Leaflet's
 * drag/zoom handlers.
 */
import {
  ChevronDownIcon,
  EyeIcon,
  LayersIcon,
  LocateFixedIcon,
  Maximize2Icon,
  PackageSearchIcon,
  SearchIcon,
  Trash2Icon,
  XIcon,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';

import {
  BossPinGlyph,
  DungeonPinGlyph,
  LandmarkPinGlyph,
  ItemPinGlyph,
  MapPinGlyph,
  NpcPinGlyph,
} from '@/components/icons/map-pin-glyph';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  BADGE_LABEL,
  bossBadges,
  bossMapName,
  bossReward,
} from '@/lib/boss-meta';
import { type DlcScope, inDlcScope } from '@/lib/dlc';
import { useDlcScope } from '@/lib/dlc-scope';
import { gameName } from '@/lib/i18n/game-text';
import { useT } from '@/lib/i18n/locale';
import {
  type InventoryTableType,
  TABLE_PLACEMENT_TYPE,
  useInventoryTables,
} from '@/lib/inventory-catalog';
import { playerToMasterPixel, REALM_LABEL } from '@/lib/map-affine';
import { mapManifestAtom, mapTileIndexAtom } from '@/lib/map-tiles';
import { useQuestCompass } from '@/lib/quests/use-quest-progress';
import { npcName } from '@/lib/quests/view-model';
import { cn } from '@/lib/utils';
import { DUNGEONS } from '@/lib/vm/dungeons';
import { eventsDbView } from '@/lib/vm/events';
import { LANDMARKS_PROJECTED } from '@/lib/vm/landmarks';
import {
  ALL_ITEM_PINS,
  type BossPin,
  bossMapIdByFlag,
  bossPinByFlag,
  itemPins,
  ITEM_SEARCH_INDEX,
  type ItemSearchEntry,
} from '@/lib/vm/map-pins';
import { ALL_NPC_SPAWNS, npcSpawnNear } from '@/lib/vm/npc-pins';
import { PICKUP_GROUP_COLOR, type PickupGroup } from '@/lib/vm/pickup-groups';
import { wikiNameForItem } from '@/lib/wiki';
import { useSelectedSlot } from '@/stores/slot-selection-store';

import {
  type TableId,
  useRowSelectionControls,
  useTableStateMap,
} from '../data-table/data-table-store';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group';
import type { MapPin } from './leaflet-map';
import { PanelLabel } from './map-overlay-chrome';
import { OVERLAY_BUTTON, OVERLAY_PANEL } from './map-overlay-styles';
import { NearbyItemsPanel } from './nearby-items-panel';

// dynamic-import -- Leaflet touches `window` at import time, so the map is code-split and loaded client-only.
const LeafletMap = lazy(() => import('./leaflet-map'));

/**
 * Maps hidden from the switcher. `M11` (DLC / Land of Shadow underground) is cut
 * content: the Realm of Shadow has no in-game underground map — its few
 * underground graces show on the normal map — so these tiles are unimplemented
 * assets. We still extract them (for a possible future "cut content" tab) but
 * don't surface them on the main map.
 */
const HIDDEN_MAP_IDS = new Set(['M11']);

/**
 * Compact labels for the floating map switcher — the manifest names
 * ("Lands Between (Overworld)", …) are too wide for an on-map control,
 * especially on phones. Unknown ids fall back to the manifest name.
 */
const SHORT_MAP_NAME: Record<string, string> = REALM_LABEL;

/** The toggleable content layers a pin can belong to. */
type LayerKey =
  | 'graces'
  | 'bosses'
  | 'items'
  | 'npcs'
  | 'dungeons'
  | 'landmarks';
function pinLayer(category: string): LayerKey {
  const c = Str.toLowerCase(category);
  if (Str.includes('grace')(c)) return 'graces';
  if (Str.includes('boss')(c)) return 'bosses';
  if (Str.includes('npc')(c)) return 'npcs';
  if (Str.includes('dungeon')(c)) return 'dungeons';
  if (Str.includes('landmark')(c)) return 'landmarks';
  return 'items';
}

/** Legend / control colours — same values as the Leaflet marker discs. */
const KIND_COLOR = {
  grace: '#c2912f',
  boss: '#a02e2e',
  item: '#1c6f7d',
  npc: '#54418a',
  dungeon: '#2f5d46',
  landmark: '#6a5630',
} as const;

/** Search-result type tag (singular layer name per pin kind). */
const KIND_LABEL: Record<string, string> = {
  grace: 'Graces',
  boss: 'Bosses',
  item: 'Items',
  npc: 'NPCs',
  dungeon: 'Dungeons',
};

const LAYER_META = [
  { key: 'graces', label: 'Graces', kind: 'grace', color: KIND_COLOR.grace },
  { key: 'bosses', label: 'Bosses', kind: 'boss', color: KIND_COLOR.boss },
  { key: 'items', label: 'Items', kind: 'item', color: KIND_COLOR.item },
  { key: 'npcs', label: 'NPCs', kind: 'npc', color: KIND_COLOR.npc },
  {
    key: 'dungeons',
    label: 'Dungeon entrances',
    kind: 'dungeon',
    color: KIND_COLOR.dungeon,
  },
  {
    key: 'landmarks',
    label: 'Landmarks',
    kind: 'landmark',
    color: KIND_COLOR.landmark,
  },
] as const;

/**
 * Pickup buckets shown under the "all pickups" switch, in the order a player
 * looks for them. The game's own taxonomy is much finer (14 goods categories +
 * 39 weapon types); these are the buckets the dense dot layer can colour apart.
 */
const PICKUP_GROUP_META: readonly { key: PickupGroup; label: string }[] = [
  { key: 'weapon', label: 'Weapons' },
  { key: 'armor', label: 'Armor' },
  { key: 'talisman', label: 'Talismans' },
  { key: 'ash', label: 'Ashes of War' },
  { key: 'consumable', label: 'Consumables' },
  { key: 'material', label: 'Materials' },
  { key: 'magic', label: 'Sorceries & Incantations' },
  { key: 'spirit', label: 'Spirit Ashes' },
  { key: 'key', label: 'Key Items' },
  { key: 'info', label: 'Info' },
  { key: 'other', label: 'Other' },
];

const ALL_PICKUP_GROUPS: Record<PickupGroup, boolean> = {
  weapon: true,
  armor: true,
  talisman: true,
  ash: true,
  consumable: true,
  material: true,
  key: true,
  info: true,
  magic: true,
  spirit: true,
  // 1.7k nameless lot ids (rune placeholders, internal stubs) — kept off by
  // default so they don't bury the layer's real signal.
  other: false,
};

/**
 * One shape per pin kind, matching the markers drawn on the map itself
 * (`pinIcon` in `leaflet-map.tsx`). Graces are teardrops, bosses skulls, items
 * diamonds — so the three layers stay distinguishable without relying on colour.
 */
function PinShape({
  kind,
  filled,
  className,
  color,
}: {
  kind: string;
  filled?: boolean;
  className?: string;
  color?: string;
}) {
  const style = color === undefined ? undefined : { color };
  if (kind === 'boss')
    return <BossPinGlyph filled={filled} className={className} style={style} />;
  if (kind === 'item')
    return <ItemPinGlyph filled={filled} className={className} style={style} />;
  if (kind === 'npc')
    return <NpcPinGlyph filled={filled} className={className} style={style} />;
  if (kind === 'dungeon')
    return (
      <DungeonPinGlyph filled={filled} className={className} style={style} />
    );
  if (kind === 'landmark')
    return (
      <LandmarkPinGlyph filled={filled} className={className} style={style} />
    );
  return <MapPinGlyph filled={filled} className={className} style={style} />;
}

/** Search hit: the pin plus where it came from, so picking it can pin it too. */
type SearchEntry = {
  pin: MapPin;
  /** The table whose row must be (or already is) pinned; `''` for pins already on the map. */
  tableId: TableId | '';
  rowId: string;
};

const entryKey = (e: SearchEntry) =>
  `${e.tableId}:${e.rowId}:${e.pin.master}:${e.pin.px.toString()}:${e.pin.py.toString()}`;

/**
 * Floating search box over the map. Local (in-memory) matching over every grace
 * and boss — plus whatever item pins are already selected — by English name,
 * Chinese name or map area. Picking a hit switches realm if needed, pins it and
 * flies the map to that exact spot (see `jumpToPin` in `MapSection`).
 *
 * Item names are matched separately against the whole extracted pickup
 * catalogue, so typing "Golden Rune" or "黄金卢恩" lists the item itself and
 * picking it pins every one of its spots (see `jumpToItem`).
 */
function MapSearch({
  entries,
  items,
  onPick,
  onPickItem,
}: {
  entries: readonly SearchEntry[];
  items: readonly ItemSearchEntry[];
  onPick: (entry: SearchEntry) => void;
  onPickItem: (item: ItemSearchEntry) => void;
}) {
  const t = useT();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const q = Str.toLowerCase(Str.trim(query));

  const matches = useMemo(() => {
    if (q === '') return [];
    const hits = Arr.filter(entries, (e) => {
      const name = Str.toLowerCase(e.pin.name);
      const zh = Str.toLowerCase(gameName(e.pin.name));
      const area = Str.toLowerCase(e.pin.area ?? '');
      return (
        Str.includes(q)(name) || Str.includes(q)(zh) || Str.includes(q)(area)
      );
    });
    // One row per pin spot — the events table and a selected item pin can
    // describe the same point.
    return Arr.take(
      [...new Map(Arr.map(hits, (h) => [entryKey(h), h])).values()],
      8,
    );
  }, [entries, q]);

  const itemMatches = useMemo(() => {
    if (q === '') return [];
    return Arr.take(
      Arr.filter(items, (it) => {
        const name = Str.toLowerCase(it.name);
        const zh = Str.toLowerCase(gameName(it.name));
        return Str.includes(q)(name) || Str.includes(q)(zh);
      }),
      6,
    );
  }, [items, q]);

  const pick = (entry: SearchEntry) => {
    onPick(entry);
    setOpen(false);
  };

  const pickItem = (item: ItemSearchEntry) => {
    onPickItem(item);
    setOpen(false);
  };

  return (
    <div className='pointer-events-auto w-64 max-w-full'>
      <div
        className={cn(OVERLAY_PANEL, 'flex items-center gap-1.5 px-2 py-0.5')}
      >
        <SearchIcon className='size-4 shrink-0 text-muted-foreground' />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              const firstItem = itemMatches[0];
              if (firstItem !== undefined) pickItem(firstItem);
              else {
                const first = matches[0];
                if (first !== undefined) pick(first);
              }
            } else if (e.key === 'Escape') {
              setOpen(false);
              e.currentTarget.blur();
            }
          }}
          placeholder={t('Search a grace, boss or item…')}
          aria-label={t('Search the map')}
          className='h-7 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground'
        />
        {query !== '' && (
          <button
            type='button'
            aria-label={t('Clear search')}
            className='shrink-0 text-muted-foreground hover:text-foreground'
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
          >
            <XIcon className='size-3.5' />
          </button>
        )}
      </div>
      {open && q !== '' && (
        <div className={cn(OVERLAY_PANEL, 'mt-1 max-h-64 overflow-y-auto p-1')}>
          {matches.length === 0 && itemMatches.length === 0 ? (
            <p className='px-2 py-1.5 text-xs text-muted-foreground'>
              {t('No matching pins')}
            </p>
          ) : (
            <>
              {itemMatches.length > 0 && (
                <>
                  <p
                    className='px-2 pt-1.5 pb-0.5 text-[10px] tracking-wide text-muted-foreground uppercase'
                    title={t(
                      'Item matches in the map search (click to pin every spot of that item)',
                    )}
                  >
                    {t('Items')}
                  </p>
                  {Arr.map(itemMatches, (item) => (
                    <button
                      key={`${item.itemType}:${item.itemId.toString()}`}
                      type='button'
                      className='flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-accent'
                      onClick={() => pickItem(item)}
                    >
                      <span
                        className='size-2 shrink-0 rounded-full'
                        style={{ background: PICKUP_GROUP_COLOR[item.group] }}
                      />
                      <span className='min-w-0 flex-1 truncate'>
                        {gameName(item.name)}
                      </span>
                      <span className='shrink-0 text-[10px] text-muted-foreground tabular-nums'>
                        {item.count} {t('spots')}
                      </span>
                    </button>
                  ))}
                </>
              )}
              {matches.length > 0 && (
                <>
                  <p className='px-2 pt-1.5 pb-0.5 text-[10px] tracking-wide text-muted-foreground uppercase'>
                    {t('Pins')}
                  </p>
                  {Arr.map(matches, (entry) => (
                    <button
                      key={entryKey(entry)}
                      type='button'
                      className='flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-accent'
                      onClick={() => pick(entry)}
                    >
                      <PinShape
                        kind={entry.pin.kind}
                        filled
                        className='size-3.5 shrink-0'
                        color={
                          KIND_COLOR[
                            entry.pin.kind as keyof typeof KIND_COLOR
                          ] ?? '#a89a87'
                        }
                      />
                      <span className='min-w-0 flex-1 truncate'>
                        {gameName(entry.pin.name)}
                      </span>
                      <span className='shrink-0 text-[10px] text-muted-foreground'>
                        {t(KIND_LABEL[entry.pin.kind] ?? 'Items')}
                      </span>
                    </button>
                  ))}
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

/** How many rows of one quick-select bucket are pinned, out of how many exist. */
type PresetStat = { selected: number; total: number };
type PresetStats = {
  graceOn: PresetStat;
  graceOff: PresetStat;
  bossOn: PresetStat;
  bossOff: PresetStat;
};

/**
 * "3 / 120" trailing a quick-select row: pinned / available. Lets the toggle
 * explain itself — a full count means clicking again clears the batch, which is
 * also why the row lights up when everything is pinned.
 */
function PresetCount({ stats }: { stats: PresetStat }) {
  return (
    <span className='ml-auto text-[10px] text-muted-foreground tabular-nums'>
      {stats.selected}/{stats.total}
    </span>
  );
}

/**
 * Top-right floating rail: a button row toggling the two right-side panels —
 * "Nearby items" (closed by default; opt-in glance tool) and the map controls
 * (layer visibility + counts + solo, quick-select presets, fit/clear).
 * `defaultControlsOpen` is read once at mount — the rail only mounts after the
 * manifest loads (client-side), by which point `useIsMobile` has settled, so
 * desktop starts with controls open / phones start collapsed without a flash.
 */
function MapRightRail({
  defaultControlsOpen,
  layers,
  onLayerChange,
  onSoloLayer,
  onShowAllLayers,
  onlyUnfinished,
  onOnlyUnfinishedChange,
  showAllNpcs,
  onShowAllNpcsChange,
  allNpcCount,
  showPickups,
  onShowPickupsChange,
  pickupCount,
  pickupGroups,
  pickupCounts,
  onPickupGroupChange,
  onQuickSelect,
  onClearPins,
  onFitAll,
  pinCount,
  layerCount,
  presetStats,
  playerPin,
  slotConnected,
}: {
  defaultControlsOpen: boolean;
  layers: Record<LayerKey, boolean>;
  onLayerChange: (key: LayerKey, visible: boolean) => void;
  onSoloLayer: (key: LayerKey) => void;
  onShowAllLayers: () => void;
  onlyUnfinished: boolean;
  onOnlyUnfinishedChange: (on: boolean) => void;
  /** Every named NPC in the data, not just the tracked questlines. */
  showAllNpcs: boolean;
  onShowAllNpcsChange: (on: boolean) => void;
  /** How many extra NPC markers that switch adds (all realm-visible spawns). */
  allNpcCount: number;
  /** Dense "every pickup" dot backdrop on the active realm. */
  showPickups: boolean;
  onShowPickupsChange: (on: boolean) => void;
  /** How many pickups that backdrop would draw (the active realm's total). */
  pickupCount: number;
  /** Which pickup buckets the backdrop draws. */
  pickupGroups: Record<PickupGroup, boolean>;
  /** Pickups per bucket on the active realm (shown next to each bucket). */
  pickupCounts: Partial<Record<PickupGroup, number>>;
  onPickupGroupChange: (group: PickupGroup, on: boolean) => void;
  onQuickSelect: (type: 'grace' | 'boss', on: boolean) => void;
  onClearPins: () => void;
  onFitAll: () => void;
  pinCount: number;
  /** Pins available per layer, regardless of the layer switch (shown as a count). */
  layerCount: Record<LayerKey, number>;
  /** Pinned/available counts for the four quick-select buckets. */
  presetStats: PresetStats;
  playerPin: MapPin | null;
  slotConnected: boolean;
}) {
  const t = useT();
  const [controlsOpen, setControlsOpen] = useState(defaultControlsOpen);
  const [nearbyOpen, setNearbyOpen] = useState(false);
  // A layer is "soloed" when it's the only one left switched on — the eye
  // button then reads as active, and pressing another layer's eye re-solos.
  const soloKey = ((): LayerKey | null => {
    const on = Arr.filter(
      ['graces', 'bosses', 'items'] as const,
      (k) => layers[k],
    );
    return on.length === 1 ? (on[0] ?? null) : null;
  })();
  // How many of the four pin layers are switched on — shown in the "Layers 3/4"
  // pill so the panel's state is readable without opening it.
  const layersOnCount = Arr.filter(LAYER_META, ({ key }) => layers[key]).length;

  return (
    // Full-height column so the panels can scroll instead of spilling past the
    // map on short viewports; pointer-events pass through everywhere but the
    // actual buttons/panels.
    <div className='pointer-events-none absolute inset-y-3 right-3 z-[1000] flex flex-col items-end gap-2'>
      <div className='flex gap-2'>
        <Button
          variant='outline'
          size='icon'
          aria-label={
            nearbyOpen ? t('Hide nearby items') : t('Show nearby items')
          }
          aria-expanded={nearbyOpen}
          title={t('Nearby items')}
          className={cn('pointer-events-auto', OVERLAY_BUTTON)}
          onClick={() => setNearbyOpen((o) => !o)}
        >
          <PackageSearchIcon />
        </Button>
        {/* "Layers 4/6" pill — the same always-visible readout the reference
            tracker puts along its top edge, and it doubles as the panel toggle. */}
        <button
          type='button'
          aria-label={
            controlsOpen ? t('Hide map controls') : t('Show map controls')
          }
          aria-expanded={controlsOpen}
          title={t('Map controls')}
          className={cn(
            'pointer-events-auto flex h-8 items-center gap-1.5 rounded-lg border border-border/80 bg-background px-2.5 text-[11.5px] shadow-sm transition-colors hover:bg-accent',
            controlsOpen && 'bg-accent',
          )}
          onClick={() => setControlsOpen((o) => !o)}
        >
          <LayersIcon className='size-3.5' />
          <span>{t('Layers')}</span>
          <span className='text-muted-foreground tabular-nums'>
            {layersOnCount}/{LAYER_META.length}
          </span>
          <ChevronDownIcon
            className={cn(
              'size-3 text-muted-foreground transition-transform',
              controlsOpen && 'rotate-180',
            )}
          />
        </button>
      </div>
      {nearbyOpen && (
        <NearbyItemsPanel playerPin={playerPin} slotConnected={slotConnected} />
      )}
      {controlsOpen && (
        <div
          className={cn(
            OVERLAY_PANEL,
            'pointer-events-auto flex min-h-0 w-64 flex-col gap-3 overflow-y-auto p-3',
          )}
        >
          <div>
            <PanelLabel>{t('Layers')}</PanelLabel>
            <div className='flex flex-col gap-1.5'>
              {Arr.map(LAYER_META, ({ key, label, kind, color }) => (
                <div
                  key={key}
                  className='flex items-center gap-2 text-sm select-none'
                >
                  <PinShape
                    kind={kind}
                    filled
                    className={cn(
                      'size-4 shrink-0',
                      !layers[key] && 'opacity-40',
                    )}
                    color={color}
                  />
                  <button
                    type='button'
                    title={t('Toggle {layer}', { layer: t(label) })}
                    className='flex min-w-0 flex-1 cursor-pointer items-center gap-1 text-left'
                    onClick={() => onLayerChange(key, !layers[key])}
                  >
                    <span className='truncate'>{t(label)}</span>
                    <span className='text-[11px] text-muted-foreground tabular-nums'>
                      {layerCount[key]}
                    </span>
                  </button>
                  <button
                    type='button'
                    title={t('Show only {layer}', { layer: t(label) })}
                    aria-label={t('Show only {layer}', { layer: t(label) })}
                    aria-pressed={soloKey === key}
                    className={cn(
                      'shrink-0 rounded p-0.5 hover:bg-accent',
                      soloKey === key
                        ? 'text-foreground'
                        : 'text-muted-foreground/60',
                    )}
                    onClick={() => onSoloLayer(key)}
                  >
                    <EyeIcon className='size-3.5' />
                  </button>
                  <Switch
                    className='shrink-0'
                    checked={layers[key]}
                    onCheckedChange={(checked) => onLayerChange(key, checked)}
                  />
                </div>
              ))}
              <label
                className='flex cursor-pointer items-center gap-2 pl-6 text-xs text-muted-foreground select-none'
                title={t(
                  'Also show the other named NPCs in the data (merchants, trainers, one-scene characters)',
                )}
              >
                <span className='flex-1'>
                  {t('All named NPCs')}
                  <span className='ml-1 text-[11px] tabular-nums'>
                    {allNpcCount}
                  </span>
                </span>
                <Switch
                  checked={showAllNpcs}
                  onCheckedChange={onShowAllNpcsChange}
                />
              </label>
              <label className='mt-0.5 flex cursor-pointer items-center gap-2 border-t border-border pt-2 text-xs text-muted-foreground select-none'>
                <span className='flex-1'>{t('Only unfinished')}</span>
                <Switch
                  checked={onlyUnfinished}
                  onCheckedChange={onOnlyUnfinishedChange}
                />
              </label>
              <label
                className='flex cursor-pointer items-center gap-2 text-xs text-muted-foreground select-none'
                title={t(
                  'Dense dot layer: every item pickup on this map, not just the pins',
                )}
              >
                <span className='flex-1'>
                  {t('All pickups')}
                  <span className='ml-1 text-[11px] tabular-nums'>
                    {pickupCount}
                  </span>
                </span>
                <Switch
                  checked={showPickups}
                  onCheckedChange={onShowPickupsChange}
                />
              </label>
              {showPickups && (
                // Bucket breakdown — the game has 14 goods categories and 39 weapon
                // types; these are the buckets the dot layer can colour apart.
                <div className='flex flex-col gap-1 border-l border-border pl-2'>
                  {Arr.map(PICKUP_GROUP_META, ({ key, label }) => {
                    const count = pickupCounts[key] ?? 0;
                    return (
                      <label
                        key={key}
                        className={cn(
                          'flex cursor-pointer items-center gap-1.5 text-[11px] select-none',
                          count === 0
                            ? 'text-muted-foreground/40'
                            : 'text-muted-foreground',
                        )}
                      >
                        <span
                          className='size-2 shrink-0 rounded-full'
                          style={{ background: PICKUP_GROUP_COLOR[key] }}
                        />
                        <span className='min-w-0 flex-1 truncate'>
                          {t(label)}
                        </span>
                        <span className='tabular-nums'>{count}</span>
                        <Switch
                          className='shrink-0 scale-75'
                          checked={pickupGroups[key]}
                          disabled={count === 0}
                          onCheckedChange={(on) => onPickupGroupChange(key, on)}
                        />
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <div className='border-t border-border pt-2.5'>
            <PanelLabel>{t('Quick select')}</PanelLabel>
            <div className='flex flex-col gap-0.5'>
              <Button
                variant='ghost'
                size='sm'
                aria-pressed={
                  presetStats.graceOn.selected === presetStats.graceOn.total &&
                  presetStats.graceOn.total > 0
                }
                title={t('Pin these on the map — click again to unpin')}
                className={cn(
                  'w-full justify-start font-normal',
                  presetStats.graceOn.selected === presetStats.graceOn.total &&
                    presetStats.graceOn.total > 0 &&
                    'bg-accent',
                )}
                onClick={() => onQuickSelect('grace', true)}
              >
                <PinShape
                  kind='grace'
                  filled
                  className='size-3.5'
                  color={KIND_COLOR.grace}
                />
                {t('Discovered Graces')}
                <PresetCount stats={presetStats.graceOn} />
              </Button>
              <Button
                variant='ghost'
                size='sm'
                aria-pressed={
                  presetStats.graceOff.selected ===
                    presetStats.graceOff.total && presetStats.graceOff.total > 0
                }
                title={t('Pin these on the map — click again to unpin')}
                className={cn(
                  'w-full justify-start font-normal',
                  presetStats.graceOff.selected ===
                    presetStats.graceOff.total &&
                    presetStats.graceOff.total > 0 &&
                    'bg-accent',
                )}
                onClick={() => onQuickSelect('grace', false)}
              >
                <PinShape kind='grace' className='size-3.5' />
                {t('Undiscovered Graces')}
                <PresetCount stats={presetStats.graceOff} />
              </Button>
              <Button
                variant='ghost'
                size='sm'
                aria-pressed={
                  presetStats.bossOn.selected === presetStats.bossOn.total &&
                  presetStats.bossOn.total > 0
                }
                title={t('Pin these on the map — click again to unpin')}
                className={cn(
                  'w-full justify-start font-normal',
                  presetStats.bossOn.selected === presetStats.bossOn.total &&
                    presetStats.bossOn.total > 0 &&
                    'bg-accent',
                )}
                onClick={() => onQuickSelect('boss', true)}
              >
                <PinShape
                  kind='boss'
                  filled
                  className='size-3.5'
                  color={KIND_COLOR.boss}
                />
                {t('Completed Bosses')}
                <PresetCount stats={presetStats.bossOn} />
              </Button>
              <Button
                variant='ghost'
                size='sm'
                aria-pressed={
                  presetStats.bossOff.selected === presetStats.bossOff.total &&
                  presetStats.bossOff.total > 0
                }
                title={t('Pin these on the map — click again to unpin')}
                className={cn(
                  'w-full justify-start font-normal',
                  presetStats.bossOff.selected === presetStats.bossOff.total &&
                    presetStats.bossOff.total > 0 &&
                    'bg-accent',
                )}
                onClick={() => onQuickSelect('boss', false)}
              >
                <PinShape kind='boss' className='size-3.5' />
                {t('Incomplete Bosses')}
                <PresetCount stats={presetStats.bossOff} />
              </Button>
            </div>
          </div>
          <div className='flex flex-col gap-0.5 border-t border-border pt-2'>
            <Button
              variant='ghost'
              size='sm'
              className='w-full justify-start font-normal'
              onClick={onFitAll}
            >
              <Maximize2Icon /> {t('Fit whole map')}
            </Button>
            <Button
              variant='ghost'
              size='sm'
              className='w-full justify-start font-normal'
              disabled={
                soloKey === null &&
                layers.graces &&
                layers.bosses &&
                layers.items
              }
              onClick={onShowAllLayers}
            >
              <EyeIcon /> {t('Show all layers')}
            </Button>
            <Button
              variant='ghost'
              size='sm'
              className='w-full justify-start font-normal text-muted-foreground'
              disabled={pinCount === 0}
              onClick={onClearPins}
            >
              <Trash2Icon /> {t('Clear pins')}
              {pinCount > 0 ? ` (${pinCount})` : ''}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Bottom-left floating legend — the three pin SHAPES (teardrop / skull / diamond)
 * with a brighter "done" and a muted "not yet" shade each, plus the player dot
 * and the lost-runes diamond. Collapses to a small pill (the mobile default).
 */
function MapLegendOverlay({ defaultOpen }: { defaultOpen: boolean }) {
  const t = useT();
  const [open, setOpen] = useState(defaultOpen);
  if (!open) {
    return (
      <div className='absolute bottom-3 left-3 z-[1000]'>
        <Button
          variant='outline'
          size='sm'
          className={OVERLAY_BUTTON}
          onClick={() => setOpen(true)}
        >
          <MapPinGlyph className='size-3.5 text-amber-400' filled />
          {t('Map legend')}
        </Button>
      </div>
    );
  }
  return (
    <div
      className={cn(
        OVERLAY_PANEL,
        'absolute bottom-3 left-3 z-[1000] p-3 text-[11.5px] text-muted-foreground',
      )}
    >
      <button
        type='button'
        aria-label={t('Collapse legend')}
        className='mb-1.5 flex w-full cursor-pointer items-center justify-between gap-6'
        onClick={() => setOpen(false)}
      >
        <span className='text-[11px] font-semibold tracking-wide uppercase'>
          {t('Map legend')}
        </span>
        <ChevronDownIcon className='size-3.5' />
      </button>
      <div className='flex flex-col gap-1'>
        <span className='flex items-center gap-1'>
          <PinShape kind='grace' filled className='size-3.5' color='#ecbd4a' />
          <PinShape
            kind='grace'
            filled
            className='size-3.5'
            color='#8c7a3e'
          />{' '}
          {t('Graces (found / undiscovered)')}
        </span>
        <span className='flex items-center gap-1'>
          <PinShape kind='boss' filled className='size-3.5' color='#e24a4a' />
          <PinShape
            kind='boss'
            filled
            className='size-3.5'
            color='#8a4040'
          />{' '}
          {t('Bosses (defeated / remaining)')}
        </span>
        <span className='flex items-center gap-1'>
          <PinShape kind='item' filled className='size-3.5' color='#3cbfdb' />
          <PinShape
            kind='item'
            filled
            className='size-3.5'
            color='#356e7a'
          />{' '}
          {t('Items (collected / not collected)')}
        </span>
        <span className='flex items-center gap-1'>
          <PinShape kind='npc' filled className='size-3.5' color='#a98bf0' />{' '}
          {t('NPCs (real spawn points)')}
        </span>
        <span className='flex items-center gap-1'>
          <PinShape
            kind='dungeon'
            filled
            className='size-3.5'
            color='#4e9c76'
          />{' '}
          {t('Dungeon entrances')}
        </span>
        <span className='flex items-center gap-1'>
          <span className='rounded-sm border border-[#c9b184]/70 bg-[#14100b]/80 px-1 text-[9px] leading-4 text-[#e7d7b0]'>
            地标
          </span>{' '}
          {t('Landmarks')}
        </span>
        <span className='flex items-center gap-1.5'>
          <span className='size-2.5 rounded-full bg-amber-500 ring-2 ring-amber-500/40' />{' '}
          {t('You are here')}
        </span>
        <span className='flex items-center gap-1.5'>
          <span className='size-2.5 rotate-45 bg-yellow-400 shadow-[0_0_5px_1px_rgba(250,204,21,.7)]' />
          <span className='size-2.5 rotate-45 border border-yellow-400/70' />{' '}
          {t('Lost runes (active / recovered)')}
        </span>
      </div>
    </div>
  );
}

function MapFallback({ message }: { message: string }) {
  return (
    <div className='flex h-full w-full items-center justify-center bg-[#0a0a0a] text-sm text-muted-foreground'>
      {message}
    </div>
  );
}

/** Selected markers across the events/inventory tables → extracted overworld pins. */
/**
 * Shared boss-pin enrichment from boss-meta — reward / map-area / badges / status.
 * `defeated` is `undefined` when we don't know the save state (status omitted then).
 */
function bossEnrichment(
  flag: number,
  mapId: string | undefined,
  defeated: boolean | undefined,
) {
  const reward = bossReward(flag);
  return {
    area: mapId !== undefined && mapId !== '' ? bossMapName(mapId) : undefined,
    badges:
      mapId !== undefined && mapId !== ''
        ? Arr.map(bossBadges(flag, mapId), (b) => BADGE_LABEL[b])
        : undefined,
    reward: reward ? { name: reward.name, iconUrl: reward.iconUrl } : undefined,
    status:
      defeated === undefined ? undefined : defeated ? 'Defeated' : 'Remaining',
  };
}

const DLC_REALMS: ReadonlySet<string> = new Set(['M10', 'M11']);
/** `id` if its realm is inside `scope`, else that scope's main realm. */
const realmInScope = (id: string, scope: DlcScope): string => {
  const isDlc = DLC_REALMS.has(id);
  if (scope === 'base' && isDlc) return 'M00';
  if (scope === 'dlc' && !isDlc) return 'M10';
  return id;
};

/** Graces + bosses within the global content scope (the data tables list every row). */
function useScopedEvents() {
  const slot = useSelectedSlot();
  const { scope } = useDlcScope();
  return useMemo(() => eventsDbView(slot, scope), [slot, scope]);
}

type EventRow = ReturnType<typeof useScopedEvents>[number];

/**
 * One grace/boss events row → a map pin. Shared by the table selection
 * (`useSelectedPins`) and the search index, so both agree on name, category and
 * position (the marker key is derived from exactly those fields).
 */
function eventPin(e: EventRow): MapPin | null {
  if (!e.pixel) return null;
  const base = {
    master: e.pixel.master,
    px: e.pixel.px,
    py: e.pixel.py,
  };
  if (e.type === 'grace') {
    return {
      kind: 'grace',
      name: e.name,
      category: 'Site of Grace',
      description: '',
      discovered: e.on, // found → brighter shade
      area: e.subtitle ?? undefined,
      status: e.on ? 'Discovered' : 'Undiscovered',
      ...base,
    };
  }
  return {
    kind: 'boss',
    name: e.name,
    category: 'Boss',
    description: '',
    discovered: e.on, // defeated → brighter shade
    ...bossEnrichment(e.id, bossMapIdByFlag.get(e.id), e.on),
    ...base,
  };
}

/** A bosses-table row (`bossPinByFlag`) → its map pin, with status/enrichment. */
function bossPinFor(pin: BossPin, defeated: boolean | undefined): MapPin {
  return {
    kind: 'boss',
    name: pin.name,
    category: 'Boss',
    description: '',
    discovered: defeated,
    ...bossEnrichment(pin.flag, pin.mapId, defeated),
    master: pin.master,
    px: pin.px,
    py: pin.py,
  };
}

/** An inventory row's pickup locations → map pins (treasure / drop, ownership, odds). */
function itemPinsForRow(
  row: Parameters<typeof wikiNameForItem>[0] & { id: number; quantity: number },
  placementType: string,
): MapPin[] {
  const locations = itemPins(placementType, row.id);
  const owned = row.quantity > 0;
  return Arr.map(locations, (p) => ({
    kind: 'item',
    name: row.name,
    wikiName: wikiNameForItem(row) ?? undefined,
    category:
      p.source === 'map'
        ? 'Treasure'
        : p.approx
          ? 'Drop · approx. area'
          : 'Drop',
    description: '',
    discovered: owned, // owned → brighter "collected" shade
    sourceLabel:
      p.source === 'map'
        ? 'Treasure'
        : p.approx
          ? 'Drop · approx. area'
          : 'Drop',
    chancePct: p.chance < 1 ? Math.round(p.chance * 100) : undefined,
    quantity: row.quantity,
    locationCount: locations.length,
    status: owned ? 'Collected' : 'Not collected',
    master: p.master,
    px: p.px,
    py: p.py,
  }));
}

/**
 * Pins for every extracted pickup of ONE item, found by the map search box (no
 * inventory row involved, so no ownership — everything reads as "on the map").
 * Same popup fields as {@link itemPinsForRow} so the two look identical.
 */
function itemPinsForSearch(entry: ItemSearchEntry): MapPin[] {
  const locations = itemPins(entry.itemType, entry.itemId);
  return Arr.map(locations, (p) => ({
    kind: 'item',
    name: entry.name,
    category:
      p.source === 'map'
        ? 'Treasure'
        : p.approx
          ? 'Drop · approx. area'
          : 'Drop',
    description: '',
    discovered: undefined,
    sourceLabel:
      p.source === 'map'
        ? 'Treasure'
        : p.approx
          ? 'Drop · approx. area'
          : 'Drop',
    chancePct: p.chance < 1 ? Math.round(p.chance * 100) : undefined,
    locationCount: locations.length,
    status: 'Not collected',
    master: p.master,
    px: p.px,
    py: p.py,
  }));
}

function useSelectedPins(): MapPin[] {
  const tableState = useTableStateMap();
  const eventsItems = useScopedEvents();
  const allTables = useInventoryTables();
  const { scope } = useDlcScope();

  return useMemo(() => {
    // Defeat state by flag, so bosses-table pins (which only know the flag) get the
    // same Defeated/Remaining status the events table already computed from the save.
    const defeatedByFlag = new Map(Arr.map(eventsItems, (e) => [e.id, e.on]));

    return Arr.flatMap(Rec.toEntries(tableState), ([tableId, sel]) => {
      const selected = Arr.filter(
        Rec.toEntries(sel?.rowSelection ?? {}),
        ([, v]) => v,
      );
      return Arr.flatMap(selected, ([id]): MapPin[] => {
        if (tableId === 'events') {
          const e = Option.getOrUndefined(
            Arr.findFirst(eventsItems, (ev) => ev.id.toString() === id),
          );
          if (!e) return [];
          const pin = eventPin(e);
          return pin === null ? [] : [pin];
        }
        if (tableId === 'bosses') {
          const pin = bossPinByFlag.get(Number(id));
          if (!pin || !inDlcScope(scope, pin.isDlc)) return [];
          return [bossPinFor(pin, defeatedByFlag.get(pin.flag))];
        }
        // Inventory item → its extracted overworld pickup locations.
        if (tableId === 'regions' || tableId === 'weapons') return [];
        const type = TABLE_PLACEMENT_TYPE[tableId as InventoryTableType];
        const row = Option.getOrUndefined(
          Arr.findFirst(
            allTables[tableId as InventoryTableType].items,
            (e) => e.id.toString() === id,
          ),
        );
        if (!row) return [];
        return itemPinsForRow(row, type);
      });
    });
  }, [tableState, eventsItems, allTables, scope]);
}

/** "You are here" pin from the active save's player position (overworld only). */
function usePlayerPin(): MapPin | null {
  const slot = useSelectedSlot();
  return useMemo(() => {
    if (!slot) return null;
    const { player_coords, map_id } = slot.player_coords;
    const px = playerToMasterPixel(map_id, player_coords);
    if (!px) return null; // in a dungeon / not overworld
    return {
      kind: 'player',
      name: slot.player_game_data.character_name || 'Current location',
      category: '',
      description: 'Your current position',
      status: 'You are here',
      master: px.master,
      px: px.px,
      py: px.py,
    };
  }, [slot]);
}

/**
 * "Lost runes" bloodstain pin from the active save's last-death record
 * (`blood_stain`). The save stores the death `coords` + `map_id` and a `runes`
 * count:
 *   - `runes > 0`  → an ACTIVE bloodstain: that many runes are on the ground.
 *   - `runes <= 0` → no runes pending (`-1` is the game's "cleared" sentinel,
 *     `0` an empty stain). When the retained coords still project to the map we
 *     show a faded "recovered" marker so the last-death spot is still visible;
 *     `leaflet-map.tsx` picks the active vs. recovered icon from `runes`.
 * Returns `null` only when the death location can't be placed (interior with no
 * conv data) — same limitation as the player pin.
 */
function useBloodstainPin(): MapPin | null {
  const slot = useSelectedSlot();
  const t = useT();
  return useMemo(() => {
    if (!slot) return null;
    const { coords, map_id, runes } = slot.blood_stain;
    const px = playerToMasterPixel(map_id, coords);
    if (!px) return null; // interior we can't place on the world map
    const active = runes > 0;
    return {
      kind: 'bloodstain',
      name: active ? 'Lost runes' : 'Last death',
      category: '',
      // status drives the hover tooltip; description the popup sentence.
      status: active
        ? t('{count} runes on the ground', { count: runes.toLocaleString() })
        : t('Last death · runes recovered'),
      description: active
        ? t('{count} runes waiting to be recovered', {
            count: runes.toLocaleString(),
          })
        : t('Runes here have already been recovered'),
      master: px.master,
      px: px.px,
      py: px.py,
      runes,
    };
  }, [slot, t]);
}

const byPinCountDesc = Order.flip(
  Order.mapInput(Order.Number, ([, count]: readonly [string, number]) => count),
);

export function MapSection({
  embedded = false,
  focus,
  onFocusConsumed,
}: {
  embedded?: boolean;
  /**
   * Deep link from a table / quest step (`?focus=event:<flag>` or
   * `?focus=item:<type>:<id>`): pin the row, fly to it, open its popup, then ask
   * the route to drop the param (`onFocusConsumed`).
   */
  focus?: string | undefined;
  onFocusConsumed?: (() => void) | undefined;
} = {}) {
  const t = useT();
  const mounted = useHydrated();
  const manifestResult = useAtomValue(mapManifestAtom);
  const manifest = manifestResult.pipe(AsyncResult.value, Option.getOrNull);
  const error = manifestResult.pipe(
    AsyncResult.error,
    Option.map((e) => e.message),
    Option.getOrNull,
  );
  // Best-effort (see mapTileIndexAtom): on failure every tile is requested.
  const tileIndexResult = useAtomValue(mapTileIndexAtom);
  const tileIndex = tileIndexResult.pipe(
    AsyncResult.value,
    Option.getOrUndefined,
  );
  // The realm tabs follow the base game / DLC scope like the tables do: a realm
  // the scope hides isn't shown (Base → the Lands Between, DLC → the Land of
  // Shadow), and picking one widens the scope for this character instead.
  const { scope, adjustScope } = useDlcScope();
  const [pickedMapId, setPickedMapId] = useState('M00');
  const activeMapId = realmInScope(pickedMapId, scope);
  const setActiveMapId = (id: string) => {
    if (realmInScope(id, scope) !== id) adjustScope('all');
    setPickedMapId(id);
  };
  // Layer visibility — hide (but don't clear) graces/bosses/items on the map.
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    graces: true,
    bosses: true,
    items: true,
    npcs: true,
    dungeons: true,
    landmarks: true,
  });
  // Only show pins that are still "open" (grace not found / boss not defeated /
  // item not owned) — the "what's left" view.
  const [onlyUnfinished, setOnlyUnfinished] = useState(false);
  // Dense backdrop of EVERY extractable pickup (default off — an 8k-dot overlay
  // answers "where can I pick things up", not "what did I pin").
  const [showPickups, setShowPickups] = useState(false);
  // Which pickup buckets the dense layer draws (see PICKUP_GROUP_META).
  const [pickupGroups, setPickupGroups] =
    useState<Record<PickupGroup, boolean>>(ALL_PICKUP_GROUPS);
  // Every named NPC in the data, not just the tracked questlines (default off —
  // ~370 extra faded markers read as noise until you're looking for someone).
  const [showAllNpcs, setShowAllNpcs] = useState(false);
  // Bumped to ask the map to recenter on the player ("center on me").
  const [recenterToken, setRecenterToken] = useState(0);
  // Bumped to ask the map to fly to a searched pin, and to fit the whole realm.
  const [focusPin, setFocusPin] = useState<MapPin | null>(null);
  const [focusToken, setFocusToken] = useState(0);
  const [fitToken, setFitToken] = useState(0);

  // Settled well before the manifest fetch resolves (the atom only fetches on the client),
  // so the overlays' mount-time `defaultOpen` is reliable.
  const isMobile = useIsMobile();

  const eventsItems = useScopedEvents();
  const quests = useQuestCompass();
  const selectedPins = useSelectedPins();
  // Quest NPCs sit on their own extracted spawn point: every questline's current
  // step names the grace you meet them at, and `npcSpawnNear` picks the NPC's
  // placed spawn closest to that grace (same realm first). NPCs with no extracted
  // spawn fall back to the old approximation — the grace itself, nudged a few
  // pixels so both markers stay clickable — and say so in the popup.
  const npcPins = useMemo<MapPin[]>(
    () =>
      Arr.flatMap(quests.shown, (p) =>
        Arr.flatMap(p.next, (step) => {
          const flag = step.where?.grace;
          if (flag === undefined) return [];
          const grace = Option.getOrUndefined(
            Arr.findFirst(
              eventsItems,
              (e) => e.id === flag && e.type === 'grace',
            ),
          );
          if (grace?.pixel === undefined) return [];
          const name = npcName(p.quest.id);
          const spawn = npcSpawnNear(name, grace.pixel);
          return [
            {
              kind: 'npc',
              name,
              category: 'NPC',
              description: '',
              status: step.label,
              area: grace.subtitle,
              master: spawn?.master ?? grace.pixel.master,
              px: spawn?.px ?? grace.pixel.px + 15,
              py: spawn?.py ?? grace.pixel.py - 13,
              npcExact: spawn !== null,
            },
          ];
        }),
      ),
    [quests.shown, eventsItems],
  );
  // Every OTHER named NPC in the install data (152 names / 489 spawn points:
  // merchants, trainers, one-scene characters) — faded, so the questline NPCs the
  // compass actually tracks stay the ones that read first. Duplicate spots are
  // dropped by the marker key de-dup (questline pins come first in `pins`).
  const otherNpcPins = useMemo<MapPin[]>(
    () =>
      Arr.map(ALL_NPC_SPAWNS, (spawn) => ({
        kind: 'npc',
        name: spawn.name,
        category: 'NPC',
        description: '',
        master: spawn.master,
        px: spawn.px,
        py: spawn.py,
        muted: true,
      })),
    [],
  );
  // Every dungeon block that projects onto the overworld, one landmark each —
  // the "there is a cave here" layer the world map otherwise lacks. Clicking one
  // opens that block's own map (`/dungeons/$mapId`).
  const dungeonPins = useMemo<MapPin[]>(
    () =>
      Arr.flatMap(DUNGEONS, (d) =>
        d.entryPx === null
          ? []
          : [
              {
                kind: 'dungeon' as const,
                name: d.name,
                category: 'Dungeon',
                description: '',
                area: d.region,
                master: d.entryPx.master,
                px: d.entryPx.px,
                py: d.entryPx.py,
                dungeonMapId: d.mapId,
              },
            ],
      ),
    [],
  );
  // Which item the search box last picked: its pickups get pinned as a batch, so
  // "where does this drop?" is one keystroke away without touching the tables.
  const [searchedItem, setSearchedItem] = useState<ItemSearchEntry | null>(
    null,
  );
  const searchedItemPins = useMemo<MapPin[]>(
    () => (searchedItem === null ? [] : itemPinsForSearch(searchedItem)),
    [searchedItem],
  );
  // The game's own named map-points (`地図ポイント …`), translated — the only
  // place labels the extracted data carries.
  const landmarkPins = useMemo<MapPin[]>(
    () =>
      Arr.flatMap(LANDMARKS_PROJECTED, (l) =>
        l.master === null
          ? []
          : [
              {
                kind: 'landmark' as const,
                name: l.nameZh,
                category: 'Landmark',
                description: l.name,
                master: l.master.master,
                px: l.master.px,
                py: l.master.py,
              },
            ],
      ),
    [],
  );
  const pins = useMemo(() => {
    const base = showAllNpcs
      ? [
          ...selectedPins,
          ...npcPins,
          ...otherNpcPins,
          ...dungeonPins,
          ...landmarkPins,
        ]
      : [...selectedPins, ...npcPins, ...dungeonPins, ...landmarkPins];
    return searchedItemPins.length === 0
      ? base
      : [...base, ...searchedItemPins];
  }, [
    selectedPins,
    npcPins,
    otherNpcPins,
    dungeonPins,
    landmarkPins,
    showAllNpcs,
    searchedItemPins,
  ]);
  // Every extracted pickup on the active realm — the optional dot backdrop. The
  // projection runs once at module load (`ALL_ITEM_PINS`); here it is only split
  // by realm, so switching maps never drags 13k unrelated dots along.
  const pickupsOnRealm = useMemo(
    () => Arr.filter(ALL_ITEM_PINS, (p) => p.master === activeMapId),
    [activeMapId],
  );
  // Per-bucket counts on the active realm, for the layer panel's breakdown.
  const pickupCounts = useMemo(() => {
    const counts = {} as Record<PickupGroup, number>;
    for (const p of pickupsOnRealm)
      counts[p.group] = (counts[p.group] ?? 0) + 1;
    return counts;
  }, [pickupsOnRealm]);
  const visiblePickups = useMemo(
    () =>
      showPickups
        ? Arr.filter(pickupsOnRealm, (p) => pickupGroups[p.group])
        : undefined,
    [showPickups, pickupsOnRealm, pickupGroups],
  );
  // Inventory rows, for resolving an `item:` deep link to its name + ownership.
  const allTables = useInventoryTables();
  const playerPin = usePlayerPin();
  const bloodstainPin = useBloodstainPin();
  const slotConnected = !!useSelectedSlot();
  // Pins on a realm the scope hides (a base-game item's Land of Shadow drop
  // under Base) aren't shown or counted, so no "switch" chip offers a jump
  // that would widen the scope for the whole app.
  const visiblePins = useMemo(
    () =>
      Arr.filter(
        pins,
        (p) =>
          layers[pinLayer(p.category)] &&
          (!onlyUnfinished || p.discovered === false) &&
          realmInScope(p.master, scope) === p.master,
      ),
    [pins, layers, onlyUnfinished, scope],
  );
  // How many pins each layer holds (layer switch ignored), shown next to every
  // layer in the controls so a hidden layer isn't an invisible empty toggle.
  const layerCount = useMemo(() => {
    const counts: Record<LayerKey, number> = {
      graces: 0,
      bosses: 0,
      items: 0,
      npcs: 0,
      dungeons: 0,
      landmarks: 0,
    };
    for (const p of pins) {
      if (realmInScope(p.master, scope) !== p.master) continue;
      if (onlyUnfinished && p.discovered !== false) continue;
      counts[pinLayer(p.category)] += 1;
    }
    return counts;
  }, [pins, onlyUnfinished, scope]);
  // Bottom-edge readout ("N of M marks shown"): every mark this realm owns vs. what
  // the layer switches, the scope and "only unfinished" leave visible. Pickups count
  // in both sides, so turning the dense layer on visibly raises the shown number.
  const totalMarkCount = useMemo(
    () =>
      Arr.filter(pins, (p) => p.master === activeMapId).length +
      pickupsOnRealm.length,
    [pins, activeMapId, pickupsOnRealm],
  );
  const shownMarkCount = useMemo(
    () =>
      Arr.filter(visiblePins, (p) => p.master === activeMapId).length +
      (showPickups ? pickupsOnRealm.length : 0),
    [visiblePins, activeMapId, showPickups, pickupsOnRealm],
  );
  // Selected-pin counts per realm, surfaced as badges on the map switcher so a
  // pin dropped on a non-active map is never a silent no-op. Counts what would
  // actually RENDER (layer-hidden pins excluded); the player/bloodstain markers
  // aren't counted — they always exist and "Center on me" handles that jump.
  const pinCountByMaster = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of visiblePins)
      counts.set(p.master, (counts.get(p.master) ?? 0) + 1);
    return counts;
  }, [visiblePins]);
  // The acute case: the selection has pins, but NONE on the active map — show a
  // one-click "switch" chip per realm that has them (most pins first).
  const offRealmPins = useMemo(
    () =>
      (pinCountByMaster.get(activeMapId) ?? 0) > 0
        ? []
        : Arr.sort(pinCountByMaster.entries(), byPinCountDesc),
    [pinCountByMaster, activeMapId],
  );
  const tableState = useTableStateMap();
  const { setRowSelection, clearAllRowSelection: clearPins } =
    useRowSelectionControls();

  /** Pinned/available rows for the four quick-select buckets (drives the counts). */
  const presetStats = useMemo((): PresetStats => {
    const stats: PresetStats = {
      graceOn: { selected: 0, total: 0 },
      graceOff: { selected: 0, total: 0 },
      bossOn: { selected: 0, total: 0 },
      bossOff: { selected: 0, total: 0 },
    };
    const selection = tableState.events?.rowSelection ?? {};
    for (const e of eventsItems) {
      if (e.pixel === undefined) continue;
      if (e.type !== 'grace' && e.type !== 'boss') continue;
      const bucket =
        e.type === 'grace'
          ? e.on
            ? stats.graceOn
            : stats.graceOff
          : e.on
            ? stats.bossOn
            : stats.bossOff;
      bucket.total += 1;
      if (selection[e.id.toString()] === true) bucket.selected += 1;
    }
    return stats;
  }, [eventsItems, tableState]);

  /**
   * Search index: every grace and boss in the scoped events table (placed ones
   * only) plus whatever item pins are currently selected. Grace/boss entries
   * carry their row id, so picking one can also pin it (see `jumpToPin`).
   */
  const searchEntries = useMemo(() => {
    const eventsEntries: SearchEntry[] = Arr.flatMap(eventsItems, (e) => {
      const pin = eventPin(e);
      return pin === null
        ? []
        : [{ pin, tableId: 'events', rowId: e.id.toString() }];
    });
    const itemEntries: SearchEntry[] = Arr.map(
      Arr.filter(pins, (p) => p.kind === 'item'),
      (pin) => ({ pin, tableId: '', rowId: '' }),
    );
    return [
      ...new Map(
        Arr.map([...eventsEntries, ...itemEntries], (e) => [entryKey(e), e]),
      ).values(),
    ];
  }, [eventsItems, pins]);

  /**
   * Toggle every event of `type` matching `on` (that has a placeable position):
   * if the whole bucket is already pinned, clicking again UNPINS it; otherwise it
   * pins the bucket, leaving other buckets alone. Additive across buckets — pin
   * "Undiscovered Graces" then "Incomplete Bosses" and both stay pinned; the row
   * lights up with a `selected/total` count so the toggle is discoverable.
   */
  const selectEvents = (type: 'grace' | 'boss', on: boolean) => {
    const matches = Arr.filter(
      eventsItems,
      (e) => e.type === type && e.on === on && e.pixel !== undefined,
    );
    if (matches.length === 0) return;
    setRowSelection('events')((prev) => {
      const ids = Arr.map(matches, (e) => e.id.toString());
      const idset = new Set(ids);
      const allPinned = Arr.every(ids, (id) => prev[id] === true);
      // Rebuild instead of mutating: unpinning means the key has to disappear
      // (the selection state is `Record<string, true>`).
      const next: Record<string, true> = {};
      for (const [id, selected] of Rec.toEntries(prev)) {
        if (selected && !(allPinned && idset.has(id))) next[id] = true;
      }
      if (!allPinned) for (const id of ids) next[id] = true;
      return next;
    });
    // Pinning "found"/"defeated" rows while "only unfinished" is on would pin
    // markers the filter immediately hides — drop the filter so the click shows.
    if (on && onlyUnfinished) setOnlyUnfinished(false);
  };

  /**
   * Jump to a searched pin: pin it (if it isn't already), make sure its layer is
   * visible and would survive the "unfinished only" filter, switch realm when the
   * pin lives on another map, then ask the map to fly there and open its popup.
   */
  const jumpToPin = (entry: SearchEntry) => {
    const { pin, tableId, rowId } = entry;
    if (tableId !== '') {
      setRowSelection(tableId)((prev) => ({ ...prev, [rowId]: true }));
    }
    setLayers((l) => ({ ...l, [pinLayer(pin.category)]: true }));
    if (onlyUnfinished && pin.discovered !== false) setOnlyUnfinished(false);
    if (pin.master !== activeMapId) setActiveMapId(pin.master);
    setFocusPin(pin);
    setFocusToken((n) => n + 1);
  };

  /**
   * Pick a searched ITEM: pin all of its pickups, show the item layer, switch
   * realm if the nearest spot lives on the other map and fly to that spot (same
   * realm preferred so a base-game item doesn't jump to the DLC).
   */
  const jumpToItem = (entry: ItemSearchEntry) => {
    const pinsForItem = itemPinsForSearch(entry);
    setSearchedItem(entry);
    setLayers((l) => ({ ...l, items: true }));
    let target: MapPin | undefined = pinsForItem[0];
    for (const p of pinsForItem) {
      if (p.master === activeMapId) {
        target = p;
        break;
      }
    }
    if (target === undefined) return;
    if (target.master !== activeMapId) setActiveMapId(target.master);
    setFocusPin(target);
    setFocusToken((n) => n + 1);
  };

  /**
   * Resolve a `?focus=` deep link (written by the tables' / quest steps' "view on
   * the map" buttons) to a pin plus the row that has to be pinned with it.
   * Returns `null` while the data is still loading — the effect below retries on
   * the next render.
   */
  const resolveFocus = (raw: string): SearchEntry | null => {
    const parts = Str.split(':')(raw);
    const head = parts[0] ?? '';
    // Grace flags and boss defeat flags are different flag spaces that can share
    // a numeric id, so the link names which one it means.
    if (head === 'grace' || head === 'boss') {
      const flag = Number(parts[1]);
      if (!Number.isFinite(flag)) return null;
      const type = head;
      // A grace or an events-table boss: its row id IS the event flag.
      const ev = Option.getOrUndefined(
        Arr.findFirst(eventsItems, (e) => e.id === flag && e.type === type),
      );
      if (ev) {
        const pin = eventPin(ev);
        return pin === null
          ? null
          : {
              pin,
              tableId: type === 'grace' ? 'events' : 'bosses',
              rowId: String(flag),
            };
      }
      if (type !== 'boss') return null;
      // Bosses outside the events view (dungeon-only rows) still have a position.
      const bossPin = bossPinByFlag.get(flag);
      if (!bossPin) return null;
      return {
        pin: bossPinFor(bossPin, undefined),
        tableId: 'bosses',
        rowId: String(flag),
      };
    }
    if (head === 'item') {
      const placementType = parts[1] ?? '';
      const itemId = Number(parts[2]);
      if (placementType === '' || !Number.isFinite(itemId)) return null;
      // Find which inventory table owns this (placement type, id) pair, so the
      // pin gets its name/ownership from the real row.
      const owner = Option.getOrUndefined(
        Arr.findFirst(
          Rec.toEntries(TABLE_PLACEMENT_TYPE),
          ([id, type]) =>
            type === placementType &&
            Arr.some(allTables[id].items, (r) => r.id === itemId),
        ),
      );
      if (owner === undefined) return null;
      const [tableId] = owner;
      const row = Option.getOrUndefined(
        Arr.findFirst(allTables[tableId].items, (r) => r.id === itemId),
      );
      if (!row) return null;
      const first = itemPinsForRow(row, placementType)[0];
      if (first === undefined) return null;
      return { pin: first, tableId, rowId: String(itemId) };
    }
    return null;
  };

  // Deep link: wait for the manifest (markers can't exist before it) and for the
  // row data, then jump once per param and let the route drop `?focus=`.
  const consumedFocus = useRef<string | null>(null);
  useEffect(() => {
    if (focus === undefined || focus === '') return;
    if (manifest === null || manifest === undefined) return;
    if (consumedFocus.current === focus) return;
    const entry = resolveFocus(focus);
    if (entry === null) return;
    consumedFocus.current = focus;
    // Deferred to a microtask: pinning + flying also mutate table/map state,
    // and doing that synchronously in the effect cascades renders.
    queueMicrotask(() => {
      jumpToPin(entry);
      onFocusConsumed?.();
    });
  });

  return (
    <div className={embedded ? undefined : 'p-4 sm:px-8 md:px-24 lg:px-32'}>
      <div
        className='relative isolate w-full overflow-hidden rounded-lg border border-muted'
        // Taller than the old layout — the controls float on the map now, so the
        // height they used to occupy below it goes to the map itself.
        style={{ height: embedded ? 'min(78vh, 860px)' : 720 }}
      >
        {error !== null && error !== '' ? (
          <MapFallback message={t('Failed to load map: {error}', { error })} />
        ) : mounted && manifest ? (
          <Suspense fallback={<MapFallback message={t('Loading map…')} />}>
            <LeafletMap
              manifest={manifest}
              activeMapId={activeMapId}
              pins={visiblePins}
              playerPin={playerPin}
              bloodstainPin={bloodstainPin}
              tileIndex={tileIndex}
              recenterToken={recenterToken}
              focusPin={focusPin}
              focusToken={focusToken}
              fitToken={fitToken}
              pickups={visiblePickups}
            />
          </Suspense>
        ) : (
          <MapFallback message={t('Loading map…')} />
        )}

        {/* Floating chrome — all controls overlay the map instead of stacking
            under it. They are siblings of the Leaflet container, so Leaflet
            never sees their pointer/wheel events; z-[1000] is Leaflet's own
            control tier (above tile panes and pin popups). */}
        {manifest && (
          <>
            {/* Search + map switcher — top-left, offset to clear Leaflet's zoom
                control. Each switcher segment badges how many selected pins live
                on that realm (amber = pins you can't see from the active map),
                and when the active map has NONE of them a "switch" chip offers
                the one-click jump. */}
            <div className='absolute top-3 left-14 z-[1000] flex max-w-[calc(100%-7.5rem)] flex-col items-start gap-2'>
              <MapSearch
                entries={searchEntries}
                items={ITEM_SEARCH_INDEX}
                onPick={jumpToPin}
                onPickItem={jumpToItem}
              />
              <ToggleGroup
                spacing={0}
                className={cn(
                  OVERLAY_PANEL,
                  'pointer-events-auto flex-wrap p-0.5',
                )}
                value={[activeMapId]}
                onValueChange={(v) => {
                  // ToggleGroup is multi-select by default; take the last toggled
                  // value to get single-select (and ignore deselect-to-empty).
                  const next = v.at(-1);
                  if (next !== undefined) setActiveMapId(next);
                }}
              >
                {Arr.map(
                  Arr.filter(manifest.maps, (m) => !HIDDEN_MAP_IDS.has(m.id)),
                  (m) => {
                    const count = pinCountByMaster.get(m.id) ?? 0;
                    return (
                      <ToggleGroupItem
                        key={m.id}
                        value={m.id}
                        size='sm'
                        className='rounded-md px-2.5 text-xs text-muted-foreground data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm'
                      >
                        {t(SHORT_MAP_NAME[m.id] ?? m.name)}
                        {count > 0 && (
                          <span
                            title={t('{count} selected pins on this map', {
                              count,
                            })}
                            className={cn(
                              'ml-1.5 rounded-full px-1.5 py-px text-[10px] font-semibold tabular-nums',
                              m.id === activeMapId
                                ? 'bg-muted text-muted-foreground'
                                : 'bg-amber-400/20 text-amber-600 dark:text-amber-400',
                            )}
                          >
                            {count}
                          </span>
                        )}
                      </ToggleGroupItem>
                    );
                  },
                )}
              </ToggleGroup>
              {Arr.map(offRealmPins, ([id, count]) => (
                <Button
                  key={id}
                  variant='outline'
                  size='sm'
                  className={cn('pointer-events-auto', OVERLAY_BUTTON)}
                  onClick={() => setActiveMapId(id)}
                >
                  <MapPinGlyph className='size-3.5 text-amber-400' filled />
                  {t('{count} pins on {map} — switch', {
                    count,
                    map: t(
                      SHORT_MAP_NAME[id] ??
                        Option.getOrUndefined(
                          Arr.findFirst(manifest.maps, (m) => m.id === id),
                        )?.name ??
                        id,
                    ),
                  })}
                </Button>
              ))}
            </div>

            <MapRightRail
              defaultControlsOpen={!isMobile}
              layers={layers}
              onLayerChange={(key, visible) =>
                setLayers((l) => ({ ...l, [key]: visible }))
              }
              onSoloLayer={(key) =>
                setLayers({
                  graces: key === 'graces',
                  bosses: key === 'bosses',
                  items: key === 'items',
                  npcs: key === 'npcs',
                  dungeons: key === 'dungeons',
                  landmarks: key === 'landmarks',
                })
              }
              onShowAllLayers={() =>
                setLayers({
                  graces: true,
                  bosses: true,
                  items: true,
                  npcs: true,
                  dungeons: true,
                  landmarks: true,
                })
              }
              onlyUnfinished={onlyUnfinished}
              onOnlyUnfinishedChange={setOnlyUnfinished}
              showAllNpcs={showAllNpcs}
              onShowAllNpcsChange={setShowAllNpcs}
              allNpcCount={otherNpcPins.length}
              showPickups={showPickups}
              onShowPickupsChange={setShowPickups}
              pickupCount={pickupsOnRealm.length}
              pickupGroups={pickupGroups}
              pickupCounts={pickupCounts}
              onPickupGroupChange={(group, on) =>
                setPickupGroups((g) => ({ ...g, [group]: on }))
              }
              onQuickSelect={selectEvents}
              onClearPins={() => {
                clearPins();
                // A searched item's batch is not a table selection, so it has to
                // be dropped here or the count would never reach zero.
                setSearchedItem(null);
              }}
              onFitAll={() => setFitToken((n) => n + 1)}
              pinCount={selectedPins.length + searchedItemPins.length}
              layerCount={layerCount}
              presetStats={presetStats}
              playerPin={playerPin}
              slotConnected={slotConnected}
            />

            {/* "Center on me" — a locate button bottom-right, above the
                zoom/center readout. Title on the wrapper so the disabled
                explanation still shows (the disabled button drops pointer
                events). */}
            <div
              className='absolute right-3 bottom-12 z-[1000]'
              title={
                !slotConnected
                  ? t('Connect a save to center on your character')
                  : playerPin
                    ? t('Center the map on your character')
                    : t(
                        'Your character is in an interior (dungeon/cave) we can’t place on the world map yet',
                      )
              }
            >
              <Button
                variant='outline'
                size='icon'
                className={OVERLAY_BUTTON}
                aria-label={t('Center the map on your character')}
                disabled={!playerPin}
                onClick={() => {
                  if (!playerPin) return;
                  if (playerPin.master !== activeMapId)
                    setActiveMapId(playerPin.master);
                  setRecenterToken((n) => n + 1);
                }}
              >
                <LocateFixedIcon />
              </Button>
            </div>

            <MapLegendOverlay defaultOpen={!isMobile} />

            {/* "N of M marks shown" — the same readout the reference map puts along
                the bottom edge: it is how you notice that data EXISTS and that the
                layer switches / "only unfinished" are hiding part of it. Desktop
                only; on a phone it would cover the legend pill. */}
            <div className='pointer-events-none absolute inset-x-0 bottom-3 z-[999] flex justify-center'>
              <span
                className={cn(
                  OVERLAY_BUTTON,
                  'pointer-events-auto rounded-full border px-3 py-1 text-[11px] tabular-nums',
                  isMobile && 'hidden',
                )}
              >
                {t('{shown} of {total} marks shown', {
                  shown: shownMarkCount,
                  total: totalMarkCount,
                })}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
