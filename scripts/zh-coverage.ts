#!/usr/bin/env bun
import { Glob } from 'bun';

const ZH =
  'C:\\Users\\95852\\DoubaoWork\\chats\\2026-12-01\\new-chat\\zh-fmg.json';
const GENERATED = 'packages/data/src/generated';

const tables = (await Bun.file(ZH).json()) as Record<
  string,
  Record<string, { en: string; zh: string }>
>;

// English string -> Chinese, across every table that carries names/text.
const dict = new Map<string, string>();
for (const [, rows] of Object.entries(tables)) {
  for (const { en, zh } of Object.values(rows)) {
    if (en && zh && !dict.has(en)) dict.set(en, zh);
  }
}
console.log(`dictionary: ${dict.size} unique English strings`);

const perFile: Record<string, { total: number; hit: number }> = {};
const misses: string[] = [];
for await (const file of new Glob('*.ts').scan(GENERATED)) {
  const text = await Bun.file(`${GENERATED}/${file}`).text();
  const names = [...text.matchAll(/"name":"((?:[^"\\]|\\.)*)"/g)].map((m) =>
    m[1].replace(/\\"/g, '"').replace(/\\\\/g, '\\'),
  );
  if (!names.length) continue;
  let hit = 0;
  for (const n of names) {
    if (dict.has(n)) hit++;
    else if (misses.length < 40) misses.push(`${file}: ${n}`);
  }
  perFile[file] = { total: names.length, hit };
}
for (const [f, s] of Object.entries(perFile)) {
  console.log(
    `${f.padEnd(28)} ${String(s.hit).padStart(5)}/${String(s.total).padEnd(5)} ${((s.hit / s.total) * 100).toFixed(1)}%`,
  );
}

console.log('\n--- spot check ---');
for (const en of [
  'Limgrave',
  'Malenia, Blade of Miquella',
  'Golden Halberd',
  'Rivers of Blood',
  'Godrick the Grafted',
  'Tarnished',
  'Margit, the Fell Omen',
  'Erdtree',
]) {
  console.log(`${en} -> ${dict.get(en) ?? '(miss)'}`);
}
console.log('\n--- sample misses ---');
for (const m of misses.slice(0, 15)) console.log('  ' + m);
