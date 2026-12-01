import { useEffect } from 'react';

import { localeStore } from '@/lib/i18n/locale';

/**
 * Restores the persisted UI language after hydration.
 *
 * The server always renders English (`localeStore.getServerSnapshot`), so the
 * markup it emits matches the first client render; this effect then applies the
 * stored/browser-preferred language and lets subscribers re-render. Doing it in an
 * effect (not during render) is what keeps SSR and hydration identical.
 */
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    localeStore.hydrate();
  }, []);

  return children;
}
