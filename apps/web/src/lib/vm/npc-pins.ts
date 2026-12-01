// Real, install-derived NPC placements. `MAP_MARKERS` carries one entry per placed
// NPC (`category === 'npc'`) with the game's own display name and its map-local XZ,
// so a questline NPC is drawn where it actually stands instead of on the grace its
// current step happens to name. An NPC that walks through the story has one entry
// per spot it can stand in; `npcSpawnNear` picks the one nearest the step's grace.
//
// Projected to master pixels once at module load — the same `overworldMarkerToMasterPixel`
// pass `map-pins.ts` runs for graces/bosses/pickups, so NPC markers land on the
// same master tiles as everything else.
import { MAP_MARKERS } from '@elden-ring-compass/data';
import { Array as Arr } from 'effect';

import { type MasterPixel, overworldMarkerToMasterPixel } from '../map-affine';

/** One place the game can place an NPC, already projected to master pixels. */
export interface NpcSpawn extends MasterPixel {
  /** Legacy map the spawn sits on (`m10_00_00_00`, …) — for debugging/popup text. */
  mapId: string;
}

/** Marker display name → every spawn point extracted for it. */
const spawnsByName: ReadonlyMap<string, readonly NpcSpawn[]> = (() => {
  const map = new Map<string, NpcSpawn[]>();
  for (const mk of MAP_MARKERS) {
    if (mk.category !== 'npc' || mk.displayName === null) continue;
    const px = overworldMarkerToMasterPixel(mk.mapId, mk.x, mk.z);
    if (px === null) continue;
    const spawn: NpcSpawn = { ...px, mapId: mk.mapId };
    const cur = map.get(mk.displayName);
    if (cur) cur.push(spawn);
    else map.set(mk.displayName, [spawn]);
  }
  return map;
})();

/**
 * Questline NPC name (`QUESTS[].npc`) → the display names its markers use. Checked
 * against the extracted data: 30 of the 49 questline NPCs match a marker name
 * exactly and need no entry; these 19 are only spelled differently by the game
 * (title, epithet, or a two-person questline filed under one of them).
 */
const NPC_ALIASES: Readonly<Record<string, readonly string[]>> = {
  'Iron Fist Alexander': ['Alexander, Warrior Jar'],
  'Blackguard Big Boggart': ['Blackguard'],
  'Brother Corhyn & Goldmask': ['Brother Corhyn', 'Scribe Corhyn'],
  Diallos: ['Knight Diallos', 'Potentate Diallos'],
  Edgar: ['Castellan Edgar', 'Edgar the Revenger'],
  'Fia, the Deathbed Companion': ['Fia, Deathbed Companion'],
  'Gideon Ofnir': ['Sir Gideon Ofnir, the All-Knowing'],
  Hyetta: ['Finger Maiden Hyetta', 'Lightseeker Hyetta'],
  'Knight Igon & the Dragon Priestess': [
    'Igon',
    'Drake Warrior Igon',
    'Dragon Communion Priestess',
  ],
  Irina: ['Irina of Morne'],
  'Kenneth Haight': ['Kenneth Haight, Limgrave Heir'],
  'Nepheli Loux': ['Nepheli Loux, Warrior'],
  'Roderika & Hewg': ['Roderika', 'Smithing Master Hewg'],
  Rya: ['Rya the Scout', 'Zorayas the Scout'],
  Tanith: ['Tanith, Volcano Manor Proprietress'],
  'Thiollier & St. Trina': ['Thiollier'],
  Thops: ['Sorcerer Thops'],
  'Count Ymir': ['Count Ymir, High Priest', 'Count Ymir, Mother of Fingers'],
  'Bloody Finger Hunter Yura': ['Yura, Hunter of Bloody Fingers'],
};

/** Every extracted spawn point for a questline NPC (empty when it has none). */
export function npcSpawns(questNpc: string): readonly NpcSpawn[] {
  const names = NPC_ALIASES[questNpc] ?? [questNpc];
  return Arr.flatMap(names, (name) => spawnsByName.get(name) ?? []);
}

/** A named NPC standing at one of its extracted spawn points. */
export interface NpcSpawnPoint extends NpcSpawn {
  name: string;
}

/**
 * EVERY named NPC spawn in the install data, flat — 152 NPCs across 489 points.
 * The map's NPC layer draws these, so it covers merchants, trainers and
 * one-scene characters, not just the questlines the compass tracks.
 */
export const ALL_NPC_SPAWNS: readonly NpcSpawnPoint[] = (() => {
  const out: NpcSpawnPoint[] = [];
  for (const [name, spawns] of spawnsByName) {
    for (const spawn of spawns) out.push({ ...spawn, name });
  }
  return out;
})();

/**
 * The spawn point to draw a questline NPC on: nearest `anchor` (the grace its
 * current step points at), preferring the same master so an NPC is never drawn on
 * a realm the step doesn't live in. `null` when the NPC has no extracted spawn.
 */
export function npcSpawnNear(
  questNpc: string,
  anchor: MasterPixel,
): NpcSpawn | null {
  let best: NpcSpawn | null = null;
  let bestSameMaster = false;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const spawn of npcSpawns(questNpc)) {
    const sameMaster = spawn.master === anchor.master;
    const dx = spawn.px - anchor.px;
    const dy = spawn.py - anchor.py;
    const distance = dx * dx + dy * dy;
    const better =
      best === null ||
      (sameMaster && !bestSameMaster) ||
      (sameMaster === bestSameMaster && distance < bestDistance);
    if (!better) continue;
    best = spawn;
    bestSameMaster = sameMaster;
    bestDistance = distance;
  }
  return best;
}
