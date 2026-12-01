#!/usr/bin/env bun
/** One-off inventory of hardcoded UI strings, to build the message catalog. */
import { Glob } from 'bun';

const ROOT = 'apps/web/src';
const skip =
  /(\.test\.|routeTree|generated|lib\/i18n|components\/ui\/|quests\/lines\/)/;

const patterns = [
  // JSX text nodes
  />\s*([A-Z][A-Za-z0-9 ,'’\-\u2019\u2014\.\?\!&%:;\(\)\/\+·]{2,90}?)\s*</g,
  // String props that render as text
  /(?:label|title|placeholder|aria-label|tooltip|description|alt)=\{?['"]([A-Z][^'"]{2,90})['"]/g,
  /(?:label|title|tooltip|description):\s*['"]([A-Z][^'"]{2,90})['"]/g,
];

const out = new Map<string, Set<string>>();
for await (const rel of new Glob('**/*.{ts,tsx}').scan(ROOT)) {
  const file = `${ROOT}/${rel}`;
  if (skip.test(file)) continue;
  const text = await Bun.file(file).text();
  for (const re of patterns) {
    for (const m of text.matchAll(re)) {
      const s = m[1].trim();
      if (s.length < 3) continue;
      if (/^[A-Z_]+$/.test(s)) continue;
      const set = out.get(file) ?? new Set<string>();
      set.add(s);
      out.set(file, set);
    }
  }
}

let total = 0;
for (const [file, set] of [...out.entries()].sort()) {
  total += set.size;
  console.log(`${file} (${set.size})`);
  for (const s of [...set].sort()) console.log(`    ${s}`);
}
console.log(`\nTOTAL ${total} strings in ${out.size} files`);
