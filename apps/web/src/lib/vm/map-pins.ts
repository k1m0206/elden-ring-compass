// Install-derived overworld marker positions, projected to master pixels once at
// module load. These are the SOLE source of map-marker positions — the scraped
// `map-db.ts` wiki coords are no longer used for placement.
//
// Coverage is the overworld (Lands Between → M00, DLC Land of Shadow → M10): field
// graces, field bosses, and overworld item pickups (treasure + enemy drops). Legacy
// dungeons (`m10`/`m12`/…) are now projected too — `overworldMarkerToMasterPixel`
// routes them through `WORLD_MAP_LEGACY_CONV` (dungeon-local → overworld). Anything
// with no overworld tile and no conv entry still projects to `null` and is omitted.
import {
  BOSSES,
  GRACES,
  MAP_MARKERS,
  PLACEMENTS,
} from '@elden-ring-compass/data';
import { Array as Arr } from 'effect';

import {
  accessoryNameById,
  armorNameById,
  aowNameById,
  goodsCategoryById,
  itemNameById,
  weaponNameById,
} from '../game-data';
import { type MasterPixel, overworldMarkerToMasterPixel } from '../map-affine';
import type { PickupGroup } from './pickup-groups';

/** A placed item-pickup location with its source/odds (for the popup). */
export interface ItemPin extends MasterPixel {
  source: string; // 'enemy' | 'map' (treasure) | 'event' (EMEVD-awarded)
  chance: number; // drop probability (1 = guaranteed)
  quantity: number;
  // 'event' drops resolved to a real encounter entity are exact; those that fell
  // back to the lot's tile centre (no entityId) are approximate (±1 tile).
  approx: boolean;
}

/** entity id → overworld master pixel (m60/m61-placed entities only). */
const entityPixel = new Map<number, MasterPixel>();
for (const mk of MAP_MARKERS) {
  const p = overworldMarkerToMasterPixel(mk.mapId, mk.x, mk.z);
  if (p) entityPixel.set(mk.entityId, p);
}

/** Grace event-flag id → overworld master pixel (overworld graces only). */
export const graceFlagToPixel: ReadonlyMap<number, MasterPixel> = new Map(
  Arr.flatMap(GRACES, (g) => {
    const p = entityPixel.get(g.bonfireEntityId);
    return p ? [[g.flagId, p] as const] : [];
  }),
);

/** Boss defeat-flag id → overworld master pixel (overworld field bosses only). */
export const bossFlagToPixel: ReadonlyMap<number, MasterPixel> = new Map(
  Arr.flatMap(BOSSES, (b) => {
    const p = overworldMarkerToMasterPixel(b.mapId, b.x, b.z);
    return p ? [[b.defeatFlagId, p] as const] : [];
  }),
);

/** A boss pin (its name + overworld position) keyed by its defeat-flag id. */
export interface BossPin extends MasterPixel {
  name: string;
  /** Defeat event-flag id (the map key) — for boss-meta reward/badge lookups. */
  flag: number;
  /** Arena map id (`m10_00_00_00`) — for `bossMapName`/`bossBadges`. */
  mapId: string;
  /** Shadow of the Erdtree boss — hidden from the map outside the DLC scope. */
  isDlc: boolean;
}

/** Boss defeat-flag id → placed pin, for the all-bosses table's map selection. */
export const bossPinByFlag: ReadonlyMap<number, BossPin> = new Map(
  Arr.flatMap(BOSSES, (b) => {
    const p = overworldMarkerToMasterPixel(b.mapId, b.x, b.z);
    return p
      ? [
          [
            b.defeatFlagId,
            {
              ...p,
              name: b.name ?? 'Unknown boss',
              flag: b.defeatFlagId,
              mapId: b.mapId,
              isDlc: b.isDlc,
            },
          ] as const,
        ]
      : [];
  }),
);

/**
 * Boss defeat-flag id → arena map id, for ALL bosses (not just placed ones). Lets
 * pins sourced from the events table — which only know the flag — still enrich with
 * `bossMapName`/`bossBadges` (which need the map id).
 */
export const bossMapIdByFlag: ReadonlyMap<number, string> = new Map(
  Arr.map(BOSSES, (b) => [b.defeatFlagId, b.mapId] as const),
);

// Item ids are NOT globally unique — each item TYPE (weapon/armor/goods/talisman/
// ash-of-war) has its own id space, so e.g. weapon 1040000 (Reduvia) and armor
// 1040000 are different items. Key pins by `${itemType}:${itemId}` to avoid
// cross-type collisions.
const itemKey = (itemType: string, itemId: number) => `${itemType}:${itemId}`;

/** An {@link ItemPin} that also knows WHICH item it places (for spatial queries). */
export interface PlacedItemPin extends ItemPin {
  itemType: string;
  itemId: number;
  /** English item name (absent for the handful of ids no table knows). */
  name?: string | undefined;
  /** Coarse bucket the "all pickups" layer filters and colours by. */
  group: PickupGroup;
  /** Source map block (`m10_00_00_00` …) — dungeons draw their own frame. */
  mapId: string;
  /** MSB-local horizontal position, for map-local (dungeon) views. */
  x: number;
  z: number;
}

/**
 * Pickup buckets for the map's dense layer — see `pickup-groups.ts` for the
 * taxonomy and the shared colour palette.
 */

/** The game's `GoodsParam.category` → pickup bucket. */
const GOODS_GROUP: Readonly<Record<string, PickupGroup>> = {
  Consumable: 'consumable',
  'Crystal Tear': 'consumable',
  'Wondrous Physick': 'consumable',
  'Crafting Material': 'material',
  'Crafting Tool': 'material',
  'Upgrade Material': 'material',
  'Key Item': 'key',
  'Great Rune': 'key',
  Remembrance: 'key',
  'Info Item': 'info',
  Sorcery: 'magic',
  Incantation: 'magic',
  'Spirit Ash': 'spirit',
  Gesture: 'other',
};

const itemName = (itemType: string, itemId: number): string | undefined => {
  if (itemType === 'weapon') return weaponNameById.get(itemId);
  if (itemType === 'armor') return armorNameById.get(itemId);
  if (itemType === 'talisman') return accessoryNameById.get(itemId);
  if (itemType === 'ash-of-war') return aowNameById.get(itemId);
  return itemNameById.get(itemId);
};

const itemGroup = (itemType: string, itemId: number): PickupGroup => {
  if (itemType === 'weapon') return 'weapon';
  if (itemType === 'armor') return 'armor';
  if (itemType === 'talisman') return 'talisman';
  if (itemType === 'ash-of-war') return 'ash';
  const category = goodsCategoryById.get(itemId);
  return category === undefined ? 'other' : (GOODS_GROUP[category] ?? 'other');
};

const { itemPinsByKey, allItemPins } = (() => {
  const map = new Map<string, ItemPin[]>();
  const all: PlacedItemPin[] = [];
  for (const p of PLACEMENTS) {
    const px = overworldMarkerToMasterPixel(p.mapId, p.x, p.z);
    if (!px) continue;
    const pin: PlacedItemPin = {
      ...px,
      itemType: p.itemType,
      itemId: p.itemId,
      name: itemName(p.itemType, p.itemId),
      group: itemGroup(p.itemType, p.itemId),
      source: p.source,
      chance: p.chance,
      quantity: p.quantity,
      approx: p.source === 'event' && p.entityId === 0,
      mapId: p.mapId,
      x: p.x,
      z: p.z,
    };
    all.push(pin);
    const k = itemKey(p.itemType, p.itemId);
    const cur = map.get(k);
    if (cur) cur.push(pin);
    else map.set(k, [pin]);
  }
  return {
    itemPinsByKey: map as ReadonlyMap<string, ItemPin[]>,
    allItemPins: all,
  };
})();

/** Overworld pickup locations for an item, by its placement type + id. */
export const itemPins = (itemType: string, itemId: number): ItemPin[] =>
  itemPinsByKey.get(itemKey(itemType, itemId)) ?? [];

/**
 * Every placeable item pickup, flat — the spatial-query view of the same data
 * `itemPins` serves per item (one projection pass builds both). Used by the
 * map's "Nearby items" panel to find pickups around the player.
 */
export const ALL_ITEM_PINS: readonly PlacedItemPin[] = allItemPins;

/**
 * One searchable item: who it is and how many of its pickups can be drawn. The
 * map's search box matches these by English/Chinese name and pins every hit of
 * the chosen item, so a player can type an item name and see all its spots.
 */
export interface ItemSearchEntry {
  itemType: string;
  itemId: number;
  name: string;
  group: PickupGroup;
  count: number;
}

/** Searchable item catalogue (one row per item that has at least one placed pickup). */
export const ITEM_SEARCH_INDEX: readonly ItemSearchEntry[] = (() => {
  const byKey = new Map<string, ItemSearchEntry>();
  for (const p of allItemPins) {
    // Unnamed lot ids (rune placeholders and internal stubs) stay out of search.
    if (p.name === undefined) continue;
    const k = itemKey(p.itemType, p.itemId);
    const cur = byKey.get(k);
    if (cur !== undefined) {
      cur.count += 1;
      continue;
    }
    byKey.set(k, {
      itemType: p.itemType,
      itemId: p.itemId,
      name: p.name,
      group: p.group,
      count: 1,
    });
  }
  return [...byKey.values()];
})();
