import type { CSSProperties } from 'react';

/**
 * A map-pin glyph that keeps its inner dot visible even when filled.
 *
 * lucide's `MapPinIcon` fills BOTH the teardrop body and the inner circle with
 * the same colour under `fill="currentColor"`, so the dot vanishes into the body
 * and the pin reads as a featureless blob ("loses its internal lines"). Here the
 * filled state draws the body + inner circle as a single `fill-rule="evenodd"`
 * path, making the dot a true cut-out hole that shows the background through —
 * theme-agnostic, no colour assumptions. The shape matches the actual Leaflet map
 * markers (see `pinIcon` in `leaflet-map.tsx`) so legend swatches and pin toggles
 * line up with what's on the map.
 */
export function MapPinGlyph({
  filled = false,
  className,
  style,
}: {
  /** Selected/active state — fills the body but keeps the dot as a cut-out hole. */
  filled?: boolean | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      className={className}
      style={style}
      fill={filled ? 'currentColor' : 'none'}
      stroke='currentColor'
      strokeWidth={1.75}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      {filled ? (
        // Body + inner circle as one path; even-odd makes the circle a hole.
        <path
          fillRule='evenodd'
          clipRule='evenodd'
          d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M14.6 10a2.6 2.6 0 1 0-5.2 0 2.6 2.6 0 1 0 5.2 0Z'
        />
      ) : (
        <>
          <path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' />
          <circle cx='12' cy='10' r='2.6' />
        </>
      )}
    </svg>
  );
}

/**
 * Boss pin glyph — a skull silhouette, matching the boss markers drawn by
 * `pinIcon` in `leaflet-map.tsx`. Deliberately a different SHAPE from the grace
 * teardrop and the item diamond so the three layers stay apart on a dense map
 * (and for colour-blind readers).
 */
export function BossPinGlyph({
  filled = false,
  className,
  style,
}: {
  filled?: boolean | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      className={className}
      style={style}
      fill={filled ? 'currentColor' : 'none'}
      stroke='currentColor'
      strokeWidth={1.75}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      {filled ? (
        // Body + eyes + teeth as one path; even-odd keeps the holes transparent.
        <path
          fillRule='evenodd'
          clipRule='evenodd'
          d='M12 2.8a7.4 7.4 0 0 0-7.4 7.4v3.1c0 1 .5 1.9 1.3 2.4l1.9 1.2c.4.3.7.8.7 1.3v2.1h7v-2.1c0-.5.3-1 .7-1.3l1.9-1.2c.8-.5 1.3-1.4 1.3-2.4V10.2A7.4 7.4 0 0 0 12 2.8Z M9.1 8.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8Z M14.9 8.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8Z M10.6 14.6h2.8l-.5 2.2h-1.8Z'
        />
      ) : (
        <>
          <path d='M12 2.8a7.4 7.4 0 0 0-7.4 7.4v3.1c0 1 .5 1.9 1.3 2.4l1.9 1.2c.4.3.7.8.7 1.3v2.1h7v-2.1c0-.5.3-1 .7-1.3l1.9-1.2c.8-.5 1.3-1.4 1.3-2.4V10.2A7.4 7.4 0 0 0 12 2.8Z' />
          <circle cx='9.1' cy='10.3' r='1.9' />
          <circle cx='14.9' cy='10.3' r='1.9' />
          <path d='M10.6 14.6h2.8l-.5 2.2h-1.8z' />
        </>
      )}
    </svg>
  );
}

/**
 * Item pin glyph — a diamond (no stem, centred on the point), matching the item
 * markers drawn by `pinIcon` in `leaflet-map.tsx`.
 */
export function ItemPinGlyph({
  filled = false,
  className,
  style,
}: {
  filled?: boolean | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      className={className}
      style={style}
      fill={filled ? 'currentColor' : 'none'}
      stroke='currentColor'
      strokeWidth={1.75}
      strokeLinejoin='round'
      aria-hidden='true'
    >
      {filled ? (
        <path
          fillRule='evenodd'
          clipRule='evenodd'
          d='M12 2.4 21.6 12 12 21.6 2.4 12Z M12 9.7a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 1 0 0-4.6Z'
        />
      ) : (
        <>
          <path d='M12 2.4 21.6 12 12 21.6 2.4 12Z' />
          <circle cx='12' cy='12' r='2.3' />
        </>
      )}
    </svg>
  );
}

/**
 * NPC pin glyph — a speech bubble, matching the NPC markers drawn by `pinIcon`
 * in `leaflet-map.tsx`. A fourth silhouette so quest NPCs don't read as graces,
 * bosses or items on a dense map.
 */
export function NpcPinGlyph({
  filled = false,
  className,
  style,
}: {
  filled?: boolean | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      className={className}
      style={style}
      fill={filled ? 'currentColor' : 'none'}
      stroke='currentColor'
      strokeWidth={1.75}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      {filled ? (
        <path
          fillRule='evenodd'
          clipRule='evenodd'
          d='M5 3.6h14a3.4 3.4 0 0 1 3.4 3.4v7a3.4 3.4 0 0 1-3.4 3.4h-6.6L7 21.4v-4H5A3.4 3.4 0 0 1 1.6 14V7A3.4 3.4 0 0 1 5 3.6Z M9 8.4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3Z M15 8.4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3Z'
        />
      ) : (
        <>
          <path d='M5 3.6h14a3.4 3.4 0 0 1 3.4 3.4v7a3.4 3.4 0 0 1-3.4 3.4h-6.6L7 21.4v-4H5A3.4 3.4 0 0 1 1.6 14V7A3.4 3.4 0 0 1 5 3.6Z' />
          <circle cx='9' cy='9.9' r='1.5' />
          <circle cx='15' cy='9.9' r='1.5' />
        </>
      )}
    </svg>
  );
}
