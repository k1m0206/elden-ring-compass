import { Array as Arr } from 'effect';

import { Button } from '@/components/ui/button';
import {
  LOCALE_HTML_LANG,
  LOCALE_LABEL,
  LOCALES,
  localeStore,
  useLocale,
} from '@/lib/i18n/locale';
import { cn } from '@/lib/utils';

/**
 * Two-state language switcher (EN / 中文). Styled as a small segmented control so it
 * can sit next to the theme toggle at every breakpoint.
 */
export function LocaleToggle({ className }: { className?: string }) {
  const locale = useLocale();

  return (
    <fieldset
      aria-label='Language / 语言'
      className={cn(
        'flex items-center gap-0.5 rounded-md border p-0.5',
        className,
      )}
    >
      {Arr.map(LOCALES, (id) => (
        <Button
          key={id}
          type='button'
          size='sm'
          variant={id === locale ? 'secondary' : 'ghost'}
          aria-pressed={id === locale}
          lang={LOCALE_HTML_LANG[id]}
          className='h-7 px-2 text-xs font-medium'
          onClick={() => {
            localeStore.set(id);
          }}
        >
          {LOCALE_LABEL[id]}
        </Button>
      ))}
    </fieldset>
  );
}
