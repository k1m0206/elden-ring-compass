// Localized rendering for the game's own strings.
//
// The site is English-first: `@elden-ring-compass/data` carries the names the
// extractor read from `msg/engus`, and the save parser keys everything by id, so no
// logic depends on these strings. Translation therefore belongs exactly at the render
// boundary — call `gameName()` where a name is displayed and ids, filters, lookups
// and wiki links keep working untouched.
//
// Source of truth: the official client's own text tables (`msg/zhocn`), extracted by
// `scripts/zh-extract.ts` and baked into `zh-names.generated.ts`. That file is NOT
// committed (it is game text — see .gitignore); when it is absent the dictionary is
// empty and every helper falls back to English, so a fresh clone still builds.
import { Record as Rec } from 'effect';

import { localeStore } from './locale';
import { ZH_TERMS } from './zh-terms';

const generated = import.meta.glob<{ ZH_NAME?: Record<string, string> }>(
  './zh-names.generated.ts',
  { eager: true },
);
const ZH_NAME: Readonly<Record<string, string>> =
  Rec.values(generated)[0]?.ZH_NAME ?? {};

const zhActive = () => localeStore.peek() === 'zh';

/** Empty or absent game string — nothing to translate. */
const isAbsent = (
  value: string | null | undefined,
): value is null | undefined => value === null || value === undefined;

/** Item / boss / grace / region name → localized name (identity when unknown). */
export const gameName = (name: string | null | undefined): string => {
  if (isAbsent(name)) return '';
  return zhActive() ? (ZH_NAME[name] ?? name) : name;
};

/** Facet value (weapon type, item category, rarity…) → localized term. */
export const gameTerm = (term: string | null | undefined): string => {
  if (isAbsent(term)) return '';
  return zhActive() ? (ZH_TERMS[term] ?? term) : term;
};

/**
 * A game-data string shown as a generic cell value: a name first, then a facet term.
 * Use for columns whose values could be either (region labels, categories, rarities).
 */
export const gameValue = (value: string | null | undefined): string => {
  if (isAbsent(value)) return '';
  if (!zhActive()) return value;
  const name = ZH_NAME[value];
  if (name !== undefined) return name;
  return ZH_TERMS[value] ?? value;
};

/** Coverage helper for scripts/tests: does a localized name exist at all? */
export const hasLocalizedName = (name: string): boolean =>
  ZH_NAME[name] !== undefined;

/** How many names the dictionary holds (0 when it has not been generated). */
export const localizedNameCount = (): number => Rec.keys(ZH_NAME).length;
