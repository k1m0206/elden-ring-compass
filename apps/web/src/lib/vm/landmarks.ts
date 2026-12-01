/**
 * Named landmarks — the `map-point` markers baked into each MSB.
 *
 * These are the only place the game itself carries a *name* for a piece of the
 * world outside the Graces/Boss tables: the map-point list still holds the JP
 * source string (`地図ポイント 63415501 オープン高山 風車小屋3-3`). Everything else
 * in the structural scatter is an anonymous asset/enemy/region id, which is why
 * the map previously had no place labels at all.
 *
 * We strip the marker prefix and the internal 6-digit code, then map the JP
 * vocabulary the level designers used (`闘技場` arena, `地下墓地` catacomb,
 * `坑道` tunnel, `牢獄` gaol, `鍛冶場` forge …) onto Chinese. What survives is a
 * readable, roughly located place name — e.g. `高山 风车小屋 3-3`.
 */
import { MAP_MARKERS, REGIONS } from '@elden-ring-compass/data';
import { Array as Arr, Order, String as Str } from 'effect';

import { type MasterPixel, overworldMarkerToMasterPixel } from '../map-affine';

export type LandmarkKind =
  | 'arena'
  | 'ruin'
  | 'church'
  | 'tower'
  | 'settlement'
  | 'fort'
  | 'tree'
  | 'cave'
  | 'mine'
  | 'catacomb'
  | 'gaol'
  | 'forge'
  | 'monument'
  | 'other';

export interface Landmark {
  readonly id: string;
  readonly mapId: string;
  /** The raw JP string as extracted, kept for debugging/attribution. */
  readonly name: string;
  readonly nameZh: string;
  readonly kind: LandmarkKind;
  /** Master-pixel position on the overworld pyramid, or null when unprojectable. */
  readonly master: MasterPixel | null;
}

/** Longest-first so `海辺の塔` wins over `塔`, `地下墓地` over `墓地`. */
const TERMS: readonly (readonly [string, string])[] = [
  ['オープン墓地平原・後半', '墓地平原（后半）'],
  ['オープン緑前半', '翠绿（前半）'],
  ['オープン緑後半', '翠绿（后半）'],
  ['オープン高山王都側', '高山王都侧'],
  ['オープン高山王都', '高山王都'],
  ['オープン奈落の森', '奈落之森'],
  ['オープン高山', '高山'],
  ['オープン雪山巨人の火側', '雪山巨人火焰侧'],
  ['オープン雪山', '雪山'],
  ['オープン堀', '壕沟'],
  ['ケイリッド', '凯利德'],
  ['ドラゴン山', '龙山'],
  ['巨人の火の釜', '巨人火焰之釜'],
  ['祖霊死体遺跡', '祖灵遗体遗迹'],
  ['神人蠅の集落', '神人蝇聚落'],
  ['影の黄金樹の麓', '影黄金树山麓'],
  ['デミ人間の森', '亚人森林'],
  ['海辺の塔', '海边之塔'],
  ['魔術師の塔', '魔法师塔'],
  ['風車小屋', '风车小屋'],
  ['風車', '风车'],
  ['調香遺跡', '调香遗迹'],
  ['水没遺跡', '水没遗迹'],
  ['指遺跡', '指遗迹'],
  ['街道砦', '街道堡垒'],
  ['中央砦', '中央堡垒'],
  ['地下迷宮', '地下迷宫'],
  ['地下墓地', '地下墓地'],
  ['英雄の墓', '英雄墓地'],
  ['ミケラ十字', '米凯拉十字'],
  ['箱舟', '箱舟'],
  ['闘技場', '竞技场'],
  ['鍛冶場', '锻造场'],
  ['坑道', '坑道'],
  ['洞窟', '洞窟'],
  ['牢獄', '监牢'],
  ['教会', '教堂'],
  ['大樹', '大树'],
  ['遺跡', '遗迹'],
  ['祭壇', '祭坛'],
  ['祠', '祠堂'],
  ['街', '城镇'],
  ['家', '民居'],
  ['森', '森林'],
  ['砦', '堡垒'],
  ['塔', '塔'],
];

const FULLWIDTH = ['０', '１', '２', '３', '４', '５', '６', '７', '８', '９'];

const PREFIXES: readonly string[] = [
  '地図ポイント領域',
  '地図ポイント',
  '領域',
];

/** Half-width digits/dash, drop the 4+ digit internal codes, then the vocabulary. */
const normalize = (raw: string): string => {
  let s = raw;
  // Full-width digits → ASCII (effect/String.replace takes a literal, not a fn).
  for (let i = 0; i < 10; i++) {
    s = Str.replaceAll(new RegExp(FULLWIDTH[i] ?? '', 'g'), String(i))(s);
  }
  s = Str.replaceAll('－', '-')(s);
  s = Str.replaceAll('　', ' ')(s);
  s = Str.replaceAll(/[0-9]{4,}/g, ' ')(s);
  s = Str.replaceAll(/\s+/g, ' ')(s);
  s = Str.trim(s);
  for (const p of PREFIXES) {
    if (Str.startsWith(p)(s)) {
      s = Str.trim(Str.slice(p.length)(s));
    }
  }
  // Level-design-only suffixes that never belong on a map label.
  s = Str.replace(/^m\d\d_\d\d_\d\d_\d\d-/, '')(s);
  s = Str.replaceAll('：地下', ' ')(s);
  s = Str.replaceAll('小探索判定領域', ' ')(s);
  s = Str.replaceAll('バディ召喚ポイント', ' ')(s);
  s = Str.replaceAll('地図ポイント', ' ')(s);
  // Wrap each translation as a bare index so neither a later, shorter term nor
  // the cleanup pass can re-hit the CJK it produced (`街道砦` would otherwise
  // become `城鎮道堡垒` once `街` runs).
  for (const [i, pair] of TERMS.entries()) {
    s = Str.replace(pair[0], `\u0001${i}\u0002`)(s);
  }
  for (const [re, zh] of CLEANUP) {
    s = Str.replace(re, zh)(s);
  }
  for (const [i, pair] of TERMS.entries()) {
    s = Str.replace(`\u0001${i}\u0002`, pair[1])(s);
  }
  s = Str.replaceAll(/comp/gi, ' ')(s);
  s = Str.replaceAll(/[（）()・,、]+/g, ' ')(s);
  s = Str.replaceAll(/\s+/g, ' ')(s);
  s = Str.replaceAll(/^[\s\-–—:：]+|[\s\-–—:：]+$/g, '')(s);
  return Str.trim(s);
};

/** Applied after the term table — kanji/particles that survive translation. */
const CLEANUP: readonly (readonly [RegExp, string])[] = [
  [/上層/g, '上层'],
  [/複合/g, '复合'],
  [/周辺/g, '周边'],
  [/裏手/g, '后侧'],
  [/の/g, '的'],
  [/壺/g, '壶'],
  [/村/g, '村'],
];

const KIND_BY_TERM: readonly (readonly [string, LandmarkKind])[] = [
  ['闘技場', 'arena'],
  ['鍛冶場', 'forge'],
  ['地下墓地', 'catacomb'],
  ['英雄の墓', 'catacomb'],
  ['牢獄', 'gaol'],
  ['坑道', 'mine'],
  ['洞窟', 'cave'],
  ['教会', 'church'],
  ['塔', 'tower'],
  ['大樹', 'tree'],
  ['遺跡', 'ruin'],
  ['砦', 'fort'],
  ['街', 'settlement'],
  ['家', 'settlement'],
  ['祠', 'monument'],
  ['祭壇', 'monument'],
];

const kindOf = (raw: string): LandmarkKind => {
  for (const [term, kind] of KIND_BY_TERM) {
    if (Str.includes(term)(raw)) return kind;
  }
  return 'other';
};

const build = (): readonly Landmark[] => {
  const out: Landmark[] = [];
  for (const m of MAP_MARKERS) {
    if (m.category !== 'map-point') continue;
    const nameZh = normalize(m.name);
    // Nothing survived translation ⇒ the point carried no usable place name.
    if (nameZh === '') continue;
    out.push({
      id: `${m.mapId}:${m.entityId}`,
      mapId: m.mapId,
      name: m.name,
      nameZh,
      kind: kindOf(m.name),
      master: overworldMarkerToMasterPixel(m.mapId, m.x, m.z),
    });
  }
  return Arr.sort(
    out,
    Order.mapInput(Order.String, (l: Landmark) => l.nameZh),
  );
};

/** Every named map-point the game ships, with a Chinese label. */
export const LANDMARKS: readonly Landmark[] = build();

export const LANDMARKS_PROJECTED: readonly Landmark[] = Arr.filter(
  LANDMARKS,
  (l) => l.master !== null,
);

/**
 * The game's own sub-area names for a dungeon (`Stormveil Cliffside`,
 * `Rampart Tower`, `Secluded Cell` …). These come from `REGIONS`, whose `area`
 * column is exactly the dungeon name we derived, so no extra join key is needed.
 * Boss arenas also appear as regions; they're filtered by the caller when they
 * duplicate a boss name.
 */
export const subAreasOf = (area: string | undefined): readonly string[] => {
  if (area === undefined || area === '') return [];
  // Our dungeon names carry hand-added zone suffixes (`Stormveil Castle —
  // Liftside`); REGIONS only knows the plain area, so try both.
  const base = Str.split(' — ')(area)[0] ?? area;
  const keys = new Set([area, base]);
  const seen = new Set<string>();
  const out: string[] = [];
  for (const r of REGIONS) {
    if (r.area === null || !keys.has(r.area)) continue;
    if (!r.isDungeon && r.isOpenWorld) continue;
    const n = r.name;
    if (n === null || n === '' || seen.has(n)) continue;
    seen.add(n);
    out.push(n);
  }
  return out;
};
