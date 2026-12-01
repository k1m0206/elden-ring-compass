import { Record as Rec } from 'effect';

import { gameName } from '../i18n/game-text';
import { interpolate } from '../i18n/locale';

/**
 * A piece of UI wording produced outside React (a lock reason, a deadline's trigger) — an English
 * message key plus the variables it interpolates. Keeping the two apart is what lets the display
 * side localize both the sentence and the game names inside it, long after the quest engine has
 * stopped looking at the save.
 */
export interface Phrase {
  readonly key: string;
  readonly vars?: Readonly<Record<string, string>>;
}

export const phrase = (
  key: string,
  vars?: Readonly<Record<string, string>>,
): Phrase => (vars === undefined ? { key } : { key, vars });

/** `t` from `locale.ts`, structurally. */
export type Translate = (
  message: string,
  vars?: Readonly<Record<string, string | number>>,
) => string;

/** The English wording, still interpolated — what tests and non-UI callers see. */
export const identity: Translate = (message, vars) =>
  vars === undefined ? message : interpolate(message, vars);

/**
 * Renders a phrase. Each variable is a game-data string first (boss, grace, region) and a message
 * key second, so "Chose “{path}” ({npc})" localizes the path label and the NPC name too.
 */
export const render = (p: Phrase, tr: Translate = identity): string => {
  if (p.vars === undefined) return tr(p.key);
  const vars: Record<string, string> = {};
  for (const [name, value] of Rec.toEntries(p.vars)) {
    vars[name] = tr(gameName(value));
  }
  return tr(p.key, vars);
};
