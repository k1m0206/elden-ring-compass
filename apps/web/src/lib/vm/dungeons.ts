/**
 * Dungeon index: the ~99 legacy / minor-dungeon map blocks (`m10_…`–`m45_…`) the
 * install ships, each with a display name, a kind, its overworld neighbourhood,
 * gameplay counts, and its own LOCAL coordinate frame.
 *
 * Why this exists: the world map only shows M00/M01/M10/M11 pyramids, so a
 * catacomb's graces, boss and loot had nowhere to go but a translated dot on the
 * overworld. Every block's markers/placements DO carry MSB-local `x`/`z`, so a
 * block can be drawn as its own map — a top-down scatter of its structure, graces
 * and pickups — without any additional tile artwork.
 *
 * Naming is data-derived, not hand-written: a minor dungeon ships exactly one
 * grace and that grace is named after the dungeon ("Black Knife Catacombs"), so
 * the single-grace case is exact. Larger legacy dungeons ship many graces, so
 * their name comes from the region most of those graces sit in. A short override
 * table fixes the handful where neither rule lands (Ashen vs Royal capital,
 * divine towers, blocks with no grace at all).
 */
import { BOSSES, GRACES, MAP_MARKERS } from '@elden-ring-compass/data';
import { Array as Arr, Order, String as Str } from 'effect';

import { type MasterPixel, overworldMarkerToMasterPixel } from '../map-affine';
import { ALL_ITEM_PINS } from './map-pins';
import type { PickupGroup } from './pickup-groups';

/** Map blocks that are dungeons rather than overworld tiles (`m60`/`m61`). */
const DUNGEON_MAP_ID = /^m(?!6[01]_)(\d{2})_\d{2}_\d{2}_\d{2}$/;

export type DungeonKind =
  | 'legacy'
  | 'underground'
  | 'catacomb'
  | 'grave'
  | 'cave'
  | 'tunnel'
  | 'gaol'
  | 'tower'
  | 'forge'
  | 'manse'
  | 'other';

/** Kind → Chinese label, in the order the index groups them. */
export const DUNGEON_KINDS: readonly {
  readonly kind: DungeonKind;
  readonly zh: string;
  readonly en: string;
}[] = [
  { kind: 'legacy', zh: '主线区域', en: 'Legacy dungeon' },
  { kind: 'underground', zh: '地底', en: 'Underground' },
  { kind: 'catacomb', zh: '地下墓地', en: 'Catacombs' },
  { kind: 'grave', zh: '英雄墓地', en: "Hero's grave" },
  { kind: 'cave', zh: '洞窟', en: 'Cave' },
  { kind: 'tunnel', zh: '矿道', en: 'Tunnel' },
  { kind: 'gaol', zh: '监牢', en: 'Gaol' },
  { kind: 'tower', zh: '神授塔', en: 'Divine tower' },
  { kind: 'forge', zh: '熔炉', en: 'Ruined forge' },
  { kind: 'manse', zh: '宅邸', en: 'Manse' },
  { kind: 'other', zh: '遗迹', en: 'Site' },
];

export interface DungeonBounds {
  readonly minX: number;
  readonly maxX: number;
  readonly minZ: number;
  readonly maxZ: number;
}

export interface Dungeon {
  /** Map block id, e.g. `m30_05_00_00`. */
  readonly mapId: string;
  /** Map area number: `m30_05_00_00` → 30. */
  readonly area: number;
  readonly name: string;
  readonly kind: DungeonKind;
  /** Overworld region the dungeon belongs to (`Liurnia of the Lakes` …). */
  readonly region: string;
  /** Graces inside the block (the dungeon's own checkpoints). */
  readonly graces: number;
  readonly bosses: number;
  readonly items: number;
  readonly npcs: number;
  /** Non-gameplay geometry: MSB assets, enemies, regions, collision. */
  readonly structure: number;
  readonly bounds: DungeonBounds;
  readonly center: { readonly x: number; readonly z: number };
  /**
   * Where this block's entrance lands on the overworld map, in master pixels
   * (the same frame the map pins use), or `null` when no legacy-conv entry
   * places it. Lets the world map show one landmark per dungeon.
   */
  readonly entryPx: MasterPixel | null;
}

/**
 * Blocks where the data-derived name is wrong or missing. Kept tiny and explicit
 * so a wrong override is obvious in review; anything not listed uses the rules.
 */
const NAME_OVERRIDE: Readonly<Record<string, string>> = {
  m10_01_00_00: 'Stormveil Castle — Liftside',
  m11_00_00_00: 'Leyndell, Royal Capital',
  m11_05_00_00: 'Leyndell, Ashen Capital',
  m11_71_00_00: 'Leyndell — Erdtree',
  m12_04_00_00: 'Lake of Rot',
  m12_08_00_00: 'Ainsel River — Nokstella',
  m12_09_00_00: 'Siofra River — Aqueduct',
  m19_00_00_00: 'Stone Platform',
  m21_00_00_00: 'Shadow Keep',
  m21_02_00_00: 'Shadow Keep — West Rampart',
  m32_07_00_00: 'Gael Tunnel',
  m34_10_00_00: 'Divine Tower of Limgrave',
  m34_11_00_00: 'Divine Tower of Liurnia',
  m34_12_00_00: 'Divine Tower of West Altus',
  m34_13_00_00: 'Divine Tower of Caelid',
  m34_14_00_00: 'Divine Tower of East Altus',
  m42_01_00_00: 'Ruined Forge — Unnamed',
  m43_01_00_00: "Dragon's Pit",
};

/** Area number → fallback name when a block has no grace at all. */
const AREA_FALLBACK: Readonly<Record<number, string>> = {
  10: 'Stormveil Castle',
  11: 'Leyndell',
  12: 'Underground',
  13: 'Crumbling Farum Azula',
  14: 'Academy of Raya Lucaria',
  15: 'Miquella’s Haligtree',
  16: 'Volcano Manor',
  18: 'Stranded Graveyard',
  19: 'Stone Platform',
  20: 'Belurat',
  21: 'Shadow Keep',
  22: 'Stone Coffin Fissure',
  25: 'Scadu Altus',
  28: "Midra's Manse",
  30: 'Catacombs',
  31: 'Cave',
  32: 'Tunnels',
  34: 'Divine Tower',
  35: 'Subterranean Shunning-Grounds',
  39: 'Ruined Precipice',
  40: 'Catacombs',
  41: 'Gaol',
  42: 'Ruined Forge',
  43: "Dragon's Pit",
};

const kindOf = (name: string, area: number): DungeonKind => {
  const n = Str.toLowerCase(name);
  const has = (needle: string) => Str.includes(needle)(n);
  if (has('catacomb')) return 'catacomb';
  if (has("hero's grave") || has('side tomb') || has('tomb')) return 'grave';
  if (has('divine tower')) return 'tower';
  if (has('gaol')) return 'gaol';
  if (has('forge')) return 'forge';
  if (has('tunnel')) return 'tunnel';
  if (has('cave') || has('hideaway') || has('grotto')) return 'cave';
  if (has('manse')) return 'manse';
  if (area === 12 || area === 35) return 'underground';
  if (area === 30 || area === 31 || area === 32 || area === 34) return 'other';
  return 'legacy';
};

/** Grace name → the overworld region the grace table files it under. */
const graceRegion = new Map<string, string>();
for (const g of GRACES)
  if (g.region !== null) graceRegion.set(g.name, g.region);

interface Acc {
  area: number;
  graceNames: string[];
  regionVotes: Map<string, number>;
  bosses: number;
  items: number;
  npcs: number;
  structure: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  any: boolean;
  /** Local position of the first grace — the best stand-in for the entrance. */
  anchor: { x: number; z: number } | null;
}

const bump = (acc: Acc, x: number, z: number): void => {
  if (!acc.any) {
    acc.minX = x;
    acc.maxX = x;
    acc.minZ = z;
    acc.maxZ = z;
    acc.any = true;
    return;
  }
  if (x < acc.minX) acc.minX = x;
  if (x > acc.maxX) acc.maxX = x;
  if (z < acc.minZ) acc.minZ = z;
  if (z > acc.maxZ) acc.maxZ = z;
};

const accs = new Map<string, Acc>();
const accFor = (mapId: string): Acc | null => {
  const m = DUNGEON_MAP_ID.exec(mapId);
  if (m === null) return null;
  const existing = accs.get(mapId);
  if (existing !== undefined) return existing;
  const acc: Acc = {
    area: Number(m[1]),
    graceNames: [],
    regionVotes: new Map(),
    bosses: 0,
    items: 0,
    npcs: 0,
    structure: 0,
    minX: 0,
    maxX: 0,
    minZ: 0,
    maxZ: 0,
    any: false,
    anchor: null,
  };
  accs.set(mapId, acc);
  return acc;
};

for (const m of MAP_MARKERS) {
  const acc = accFor(m.mapId);
  if (acc === null) continue;
  bump(acc, m.x, m.z);
  if (m.category === 'grace') {
    if (m.displayName !== null) {
      acc.graceNames.push(m.displayName);
      const region = graceRegion.get(m.displayName);
      if (region !== undefined)
        acc.regionVotes.set(region, (acc.regionVotes.get(region) ?? 0) + 1);
    }
    if (acc.anchor === null) acc.anchor = { x: m.x, z: m.z };
  } else if (m.category === 'npc') acc.npcs += 1;
  else acc.structure += 1;
}

for (const b of BOSSES) {
  const acc = accFor(b.mapId);
  if (acc === null) continue;
  acc.bosses += 1;
  bump(acc, b.x, b.z);
}

for (const p of ALL_ITEM_PINS) {
  const acc = accFor(p.mapId);
  if (acc === null) continue;
  acc.items += 1;
  bump(acc, p.x, p.z);
}

const modeRegion = (votes: Map<string, number>): string => {
  let best = '';
  let bestN = -1;
  for (const [region, n] of votes) {
    if (n > bestN) {
      best = region;
      bestN = n;
    }
  }
  return best;
};

const buildDungeon = (mapId: string, acc: Acc): Dungeon => {
  const only = acc.graceNames.length === 1 ? acc.graceNames[0] : undefined;
  const derived = only ?? modeRegion(acc.regionVotes);
  const name =
    NAME_OVERRIDE[mapId] ??
    (derived !== '' ? derived : (AREA_FALLBACK[acc.area] ?? mapId));
  const center = {
    x: (acc.minX + acc.maxX) / 2,
    z: (acc.minZ + acc.maxZ) / 2,
  };
  const anchor = acc.anchor ?? center;
  return {
    mapId,
    area: acc.area,
    name,
    kind: kindOf(name, acc.area),
    region: modeRegion(acc.regionVotes) || (AREA_FALLBACK[acc.area] ?? ''),
    graces: acc.graceNames.length,
    bosses: acc.bosses,
    items: acc.items,
    npcs: acc.npcs,
    structure: acc.structure,
    bounds: {
      minX: Math.floor(acc.minX),
      maxX: Math.ceil(acc.maxX),
      minZ: Math.floor(acc.minZ),
      maxZ: Math.ceil(acc.maxZ),
    },
    center,
    entryPx: overworldMarkerToMasterPixel(mapId, anchor.x, anchor.z),
  };
};

const kindRank = new Map<DungeonKind, number>(
  Arr.map(DUNGEON_KINDS, (k, i) => [k.kind, i]),
);

/** Kind order first, then name — groups the index the way a player thinks. */
const dungeonOrder: Order.Order<Dungeon> = Order.combine(
  Order.mapInput(Order.Number, (d: Dungeon) => kindRank.get(d.kind) ?? 99),
  Order.mapInput(Order.String, (d: Dungeon) => d.name),
);

/** Every dungeon block that carries content, grouped by kind then name. */
export const DUNGEONS: readonly Dungeon[] = Arr.sort(
  Arr.filter(
    Arr.map(Arr.fromIterable(accs), ([mapId, acc]) => buildDungeon(mapId, acc)),
    (d) => d.structure > 0 || d.items > 0 || d.graces > 0,
  ),
  dungeonOrder,
);

const byId = new Map(Arr.map(DUNGEONS, (d) => [d.mapId, d]));

export const dungeonById = (mapId: string): Dungeon | undefined =>
  byId.get(mapId);

/** One point inside a dungeon's local frame, for the dungeon view. */
export interface DungeonPoint {
  readonly x: number;
  readonly z: number;
  readonly kind: 'grace' | 'boss' | 'item' | 'npc' | 'structure';
  readonly name?: string | undefined;
  readonly group?: PickupGroup | undefined;
}

/**
 * Every point inside one block, in its LOCAL frame: graces, bosses, pickups,
 * named NPCs, plus the structural scatter (assets/enemies/regions) that gives the
 * layout its shape.
 */
export const dungeonPoints = (mapId: string): readonly DungeonPoint[] => {
  const out: DungeonPoint[] = [];
  for (const m of MAP_MARKERS) {
    if (m.mapId !== mapId) continue;
    if (m.category === 'grace')
      out.push({
        x: m.x,
        z: m.z,
        kind: 'grace',
        name: m.displayName ?? undefined,
      });
    else if (m.category === 'npc')
      out.push({
        x: m.x,
        z: m.z,
        kind: 'npc',
        name: m.displayName ?? undefined,
      });
    else out.push({ x: m.x, z: m.z, kind: 'structure' });
  }
  for (const b of BOSSES)
    if (b.mapId === mapId)
      out.push({ x: b.x, z: b.z, kind: 'boss', name: b.name ?? undefined });
  for (const p of ALL_ITEM_PINS)
    if (p.mapId === mapId)
      out.push({ x: p.x, z: p.z, kind: 'item', name: p.name, group: p.group });
  return out;
};
