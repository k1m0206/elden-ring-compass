#!/usr/bin/env bun
/**
 * zh-fmg: pull the game's OFFICIAL Simplified-Chinese text tables out of the
 * installed archives and join them with the English ones by FMG id.
 *
 * Unlike `er-extractor` (which unpacks all ~46 GB and writes into the game dir),
 * this reads only the seven `msg/*.msgbnd.dcx` binders — a few MB — and never
 * touches the install.
 *
 * Output: zh-fmg.json  { table: { "<fmg id>": { en, zh } } }
 *
 *   bun scripts/zh-extract.ts --game-dir "E:/steam/steamapps/common/ELDEN RING" --out ../zh-fmg.json
 */

import { BunRuntime, BunServices } from '@effect/platform-bun';
import {
  ER_ARCHIVE_KEYS,
  ER_GAME_INFO,
} from '@elden-ring-compass/vendored-data';
import { Effect } from 'effect';

import { decryptBhdHeader } from '../packages/extractor/src/crypto/rsa.ts';
import { findOodleDll } from '../packages/extractor/src/external/oodle.ts';
import {
  decryptAesRanges,
  parseBhd5,
  type Bhd5FileHeader,
} from '../packages/extractor/src/formats/bhd5.ts';
import { parseBnd4 } from '../packages/extractor/src/formats/bnd4.ts';
import { dcxDecompress } from '../packages/extractor/src/formats/dcx.ts';
import { parseFmg } from '../packages/extractor/src/formats/fmg.ts';
import { erPathHash } from '../packages/extractor/src/formats/path-hash.ts';

const arg = (name: string, fallback: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
};
const GAME_DIR = arg('game-dir', 'E:/steam/steamapps/common/ELDEN RING');
const OUT = arg('out', 'zh-fmg.json');
const GAME_ROOT = `${GAME_DIR}/Game`;

const MSGBNDS = [
  'item',
  'item_dlc01',
  'item_dlc02',
  'menu',
  'menu_dlc01',
  'menu_dlc02',
];
const LOCALES = ['engus', 'zhocn'] as const;

type Entry = Bhd5FileHeader & { archive: string };

const program = Effect.gen(function* () {
  const oo2corePath = yield* findOodleDll(GAME_ROOT);
  console.log(`oodle: ${oo2corePath}`);

  // 1. Index every installed archive (headers only).
  const index = new Map<string, Entry>();
  for (const archive of ER_GAME_INFO.archives) {
    const bhdPath = `${GAME_ROOT}/${archive}.bhd`;
    const exists = yield* Effect.promise(() => Bun.file(bhdPath).exists());
    if (!exists) continue;
    const raw = new Uint8Array(
      yield* Effect.promise(() => Bun.file(bhdPath).arrayBuffer()),
    );
    const plain = new TextDecoder().decode(raw.subarray(0, 4)) === 'BHD5';
    const key = ER_ARCHIVE_KEYS[archive as keyof typeof ER_ARCHIVE_KEYS];
    const bhd = plain ? parseBhd5(raw) : parseBhd5(decryptBhdHeader(raw, key));
    for (const entry of bhd)
      index.set(entry.hash.toString(), { ...entry, archive });
    console.log(`${archive}: ${bhd.length} entries`);
  }

  // 2. Pull each msg binder and collect its FMG tables.
  //    tables[locale][fmgName] = Map<id, text>
  const tables: Record<string, Map<string, Map<number, string>>> = {
    engus: new Map(),
    zhocn: new Map(),
  };

  for (const locale of LOCALES) {
    for (const bnd of MSGBNDS) {
      const rel = `msg/${locale}/${bnd}.msgbnd.dcx`;
      const entry = index.get(erPathHash(rel).toString());
      if (!entry) {
        console.log(`  !! not found: ${rel}`);
        continue;
      }
      const bdtPath = `${GAME_ROOT}/${entry.archive}.bdt`;
      let bytes = new Uint8Array(
        yield* Effect.promise(() =>
          Bun.file(bdtPath)
            .slice(entry.offset, entry.offset + entry.paddedSize)
            .arrayBuffer(),
        ),
      );
      if (entry.aes) decryptAesRanges(bytes, entry.aes);
      // unpaddedSize is 0/-1 when the archive stores no real size — don't truncate on those.
      if (entry.unpaddedSize > 0 && bytes.length > entry.unpaddedSize) {
        bytes = bytes.subarray(0, entry.unpaddedSize);
      }
      const bndBytes = yield* dcxDecompress(bytes, oo2corePath);
      const bndEntries = yield* parseBnd4(bndBytes);

      for (const e of bndEntries) {
        const name = (e.name ?? '').split(/[\\/]/).pop() ?? '';
        const m = /^([A-Za-z0-9_]+?)(_dlc\d+)?\.fmg$/i.exec(name);
        if (!m?.[1]) continue;
        const tableName = m[1];
        const fmg = yield* parseFmg(e.bytes);
        const table =
          tables[locale]!.get(tableName) ?? new Map<number, string>();
        for (const [id, text] of fmg) {
          if (text && text.trim() && text !== '[ERROR]') table.set(id, text);
        }
        tables[locale]!.set(tableName, table);
      }
      console.log(`  ${locale}/${bnd}: ${bndEntries.length} fmg files`);
    }
  }

  // 3. Join en ↔ zh by table + id, and report coverage.
  const out: Record<string, Record<string, { en: string; zh: string }>> = {};
  const zhOnly = new Set<string>();
  for (const [tableName, zhTable] of tables.zhocn!) {
    const enTable = tables.engus!.get(tableName);
    if (!enTable) {
      zhOnly.add(tableName);
      continue;
    }
    const rows: Record<string, { en: string; zh: string }> = {};
    let paired = 0;
    for (const [id, zh] of zhTable) {
      const en = enTable.get(id);
      if (!en) continue;
      rows[id] = { en, zh };
      paired++;
    }
    out[tableName] = rows;
    console.log(
      `table ${tableName}: en=${enTable.size} zh=${zhTable.size} paired=${paired}`,
    );
  }
  if (zhOnly.size)
    console.log(`zh-without-en tables: ${[...zhOnly].join(', ')}`);

  yield* Effect.promise(() => Bun.write(OUT, JSON.stringify(out)));
  const tablesCount = Object.keys(out).length;
  const rowsCount = Object.values(out).reduce(
    (n, r) => n + Object.keys(r).length,
    0,
  );
  console.log(
    `\nwrote ${OUT}: ${tablesCount} tables, ${rowsCount} paired rows`,
  );
});

program.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
