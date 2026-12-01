import { useNavigate } from '@tanstack/react-router';
import { MapPinnedIcon } from 'lucide-react';

import { tNow } from '@/lib/i18n/locale';
import { cn } from '@/lib/utils';

/**
 * A deep link from a row / quest step into the interactive map.
 *
 * The target is encoded in the `focus` search param the map page reads
 * (`routes/_app/index.tsx`):
 *   - `grace:<flag>` / `boss:<flag>` — a grace or boss by its flag id
 *     (the two flag spaces are separate, ids can collide)
 *   - `item:<placementType>:<id>` — an item's first pickup location
 * The map pins the row, switches realm when needed, flies to the exact spot and
 * opens its popup (see `jumpToFocus` in `map-section.tsx`).
 */
export function MapJumpButton({
  focus,
  className,
}: {
  focus: string;
  className?: string;
}) {
  const navigate = useNavigate();
  const label = tNow('View on the map');
  return (
    <button
      type='button'
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.stopPropagation();
        void navigate({ to: '/', search: { focus } });
      }}
      className={cn(
        'inline-flex size-[30px] items-center justify-center rounded-md border border-input text-muted-foreground transition-colors hover:border-amber-500/55 hover:bg-amber-500/10 hover:text-amber-400',
        className,
      )}
    >
      <MapPinnedIcon className='size-[15px]' />
    </button>
  );
}

/** Muted placeholder for rows with no place on the map (mirrors `PinUnavailable`). */
export function MapJumpUnavailable() {
  return (
    <span
      className='inline-flex size-[30px] items-center justify-center'
      title={tNow('No map data — can\u2019t be pinned')}
    >
      <span className='block h-0.5 w-2.5 rounded-sm bg-muted-foreground/35' />
    </span>
  );
}
