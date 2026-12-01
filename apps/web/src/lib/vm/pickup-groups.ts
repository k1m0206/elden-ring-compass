/**
 * Pickup buckets for the map's dense dot layer, plus the one colour palette both
 * the canvas and the layer panel use. Kept out of the components so a dot always
 * means the same thing in the panel, the legend and on the map.
 *
 * The game's own taxonomy is much finer (`GoodsParam.category` alone has 14
 * values, weapons another 39 types); these are the buckets a player actually
 * searches by, and the granularity a 2px dot can still tell apart.
 */
export type PickupGroup =
  | 'weapon'
  | 'armor'
  | 'talisman'
  | 'ash'
  | 'consumable'
  | 'material'
  | 'key'
  | 'info'
  | 'magic'
  | 'spirit'
  | 'other';

/** A pickup dot: a projected position plus the bucket it is coloured by. */
export interface PickupDot {
  px: number;
  py: number;
  group: PickupGroup;
}

export const PICKUP_GROUP_COLOR: Readonly<Record<PickupGroup, string>> = {
  weapon: '#e0894a',
  armor: '#8fa3bd',
  talisman: '#d478a6',
  ash: '#b8a04f',
  consumable: '#7ee2f5',
  material: '#84c06b',
  key: '#e8c657',
  info: '#b5aaa0',
  magic: '#6f9dff',
  spirit: '#aeb0e8',
  other: '#9c9c9c',
};
