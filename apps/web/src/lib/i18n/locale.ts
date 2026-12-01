// UI language: a tiny, dependency-free locale store.
//
// The English string IS the message key (gettext style): `t('Bosses')` returns
// '首领' under `zh`. That keeps call sites readable, makes a missing translation
// degrade to English instead of to a raw `nav.bosses` token, and means adding a
// locale is a single new `messages/<locale>.ts` file.
//
// SSR: the server always renders `en` (`getServerSnapshot`), and the persisted
// choice is applied on the client after hydration — see `LocaleProvider`.
import { Option, String as Str } from 'effect';
import { useSyncExternalStore } from 'react';

import { ZH } from './messages/zh';

export const LOCALES = ['en', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

/** Label shown in the language switcher. */
export const LOCALE_LABEL: Record<Locale, string> = { en: 'EN', zh: '中文' };

/** `<html lang>` per locale. */
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-CN',
};

const STORAGE_KEY = 'compass.locale';

const isLocale = (value: unknown): value is Locale =>
  value === 'en' || value === 'zh';

/** Best guess before the user has chosen: follow the browser's preferred language. */
const detect = (): Locale => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // private mode / storage disabled — fall through to the browser language
  }
  const preferred =
    typeof navigator === 'undefined'
      ? ''
      : (navigator.languages?.[0] ?? navigator.language ?? '');
  return /^zh/i.test(preferred) ? 'zh' : 'en';
};

// Module-level rather than React state so the plain data helpers (`gameName` and
// friends, which run inside table cell renderers) can read it without hooks.
let current: Locale = 'en';
const listeners = new Set<() => void>();
const emit = () => {
  for (const listener of listeners) listener();
};

const applyDocumentLang = (locale: Locale) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = LOCALE_HTML_LANG[locale];
  }
};

export const localeStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  /** Synchronous read for non-React code; never mutates. */
  peek: (): Locale => current,
  getSnapshot: (): Locale => current,
  /** Server + first client render: English, so hydration never mismatches. */
  getServerSnapshot: (): Locale => 'en',
  /** Restore the persisted choice (client only, once, after mount). */
  hydrate() {
    const next = detect();
    applyDocumentLang(next);
    if (next === current) return;
    current = next;
    emit();
  },
  set(next: Locale) {
    current = next;
    applyDocumentLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage disabled — the choice just won't survive a reload
    }
    emit();
  },
};

/** Interpolates `{name}` placeholders; unknown placeholders are left verbatim. */
export const interpolate = (
  template: string,
  vars: Record<string, string | number>,
): string => {
  let out = '';
  let rest = template;
  for (;;) {
    const open = Str.indexOf('{')(rest);
    if (Option.isNone(open)) return out + rest;
    out += Str.slice(0, open.value)(rest);
    const afterOpen = Str.slice(open.value + 1)(rest);
    const close = Str.indexOf('}')(afterOpen);
    if (Option.isNone(close)) return out + Str.slice(open.value)(rest);
    const key = Str.slice(0, close.value)(afterOpen);
    out += key in vars ? String(vars[key]) : `{${key}}`;
    rest = Str.slice(close.value + 1)(afterOpen);
  }
};

/**
 * Translates one English message. Unknown messages fall back to the English text,
 * so an untranslated string is a visible gap rather than a broken UI.
 */
export function translate(
  locale: Locale,
  message: string,
  vars?: Record<string, string | number>,
): string {
  const template = locale === 'zh' ? (ZH[message] ?? message) : message;
  return vars === undefined ? template : interpolate(template, vars);
}

export function useLocale(): Locale {
  return useSyncExternalStore(
    (listener) => localeStore.subscribe(listener),
    () => localeStore.getSnapshot(),
    () => localeStore.getServerSnapshot(),
  );
}

/**
 * `const t = useT()` → `t('Bosses')`. The returned function is stable per locale,
 * so it is safe in dependency arrays and memoized rows.
 */
export function useT() {
  const locale = useLocale();
  return (message: string, vars?: Record<string, string | number>) =>
    translate(locale, message, vars);
}

/**
 * Non-reactive translation for the few places that are not components — e.g. the
 * header/cell renderers that TanStack Table builds outside React. These re-render
 * with the table on a locale change because their host component does.
 */
export const tNow = (
  message: string,
  vars?: Record<string, string | number>,
): string => translate(localeStore.peek(), message, vars);
