import type { CSSProperties, ReactNode } from 'react';

/**
 * Round badge glyphs — one per map-pin kind, matching the Leaflet markers drawn by
 * `pinIcon` in `leaflet-map.tsx` (dark disc, metal ring, white glyph). Each kind
 * keeps its own GLYPH (flame / skull / diamond / bubble), so the legend, the layer
 * toggles and the pins themselves agree and the layers read apart on a dense map.
 *
 * `filled` = the layer is on: the disc takes the swatch's colour and the glyph flips
 * to white. Unfilled draws it as an outline, for the "off" state.
 */
function BadgeGlyph({
  filled = false,
  className,
  style,
  glyph,
}: {
  filled?: boolean | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  glyph: ReactNode;
}) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      className={className}
      style={style}
      aria-hidden='true'
    >
      <circle
        cx='12'
        cy='12'
        r='9.4'
        fill={filled ? 'currentColor' : 'none'}
        stroke='currentColor'
        strokeWidth={1.6}
      />
      <g
        fill={filled ? '#fff' : 'currentColor'}
        stroke='none'
        opacity={filled ? 1 : 0.9}
      >
        {glyph}
      </g>
    </svg>
  );
}

/** Grace badge — the game's flame silhouette. */
export function MapPinGlyph({
  filled = false,
  className,
  style,
}: {
  filled?: boolean | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}) {
  return (
    <BadgeGlyph
      filled={filled}
      className={className}
      style={style}
      glyph={
        <path d='M12 5.4c1.9 2.6 3.3 3.8 3.3 5.8a3.3 3.3 0 1 1-6.6 0c0-2 1.4-3.2 3.3-5.8Z' />
      }
    />
  );
}

/** Boss badge — a skull. */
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
    <BadgeGlyph
      filled={filled}
      className={className}
      style={style}
      glyph={
        <>
          <path d='M12 5.2a5.8 5.8 0 0 0-5.8 5.8v2.2c0 .8.4 1.5 1 1.9l1.2.8c.4.3.6.7.6 1.1v1.6h6v-1.6c0-.4.2-.8.6-1.1l1.2-.8c.6-.4 1-1.1 1-1.9V11a5.8 5.8 0 0 0-5.8-5.8Z' />
          <circle cx='9.8' cy='11' r='1.4' fill='#15100c' stroke='none' />
          <circle cx='14.2' cy='11' r='1.4' fill='#15100c' stroke='none' />
          <path d='M10.9 14.4h2.2l-.4 1.4h-1.4z' fill='#15100c' stroke='none' />
        </>
      }
    />
  );
}

/** Item badge — a diamond, no stem, centred on the pickup. */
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
    <BadgeGlyph
      filled={filled}
      className={className}
      style={style}
      glyph={<path d='M12 6.6 17.4 12 12 17.4 6.6 12Z' />}
    />
  );
}

/** Dungeon badge — an archway (a dungeon door). */
export function DungeonPinGlyph({
  filled = false,
  className,
  style,
}: {
  filled?: boolean | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}) {
  return (
    <BadgeGlyph
      filled={filled}
      className={className}
      style={style}
      glyph={
        <path d='M8.4 17.2v-5.6a3.6 3.6 0 0 1 7.2 0v5.6h-2.2v-5.6a1.4 1.4 0 0 0-2.8 0v5.6Z' />
      }
    />
  );
}

/** NPC badge — a speech bubble. */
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
    <BadgeGlyph
      filled={filled}
      className={className}
      style={style}
      glyph={
        <>
          <path d='M7.6 7.4h8.8a2 2 0 0 1 2 2v3.6a2 2 0 0 1-2 2h-4.2L9.6 17v-2h-2a2 2 0 0 1-2-2V9.4a2 2 0 0 1 2-2Z' />
          <circle cx='10' cy='11.2' r='0.9' fill='#15100c' stroke='none' />
          <circle cx='14' cy='11.2' r='0.9' fill='#15100c' stroke='none' />
        </>
      }
    />
  );
}

/** Landmark badge — a signpost, for a named place from the map-point table. */
export function LandmarkPinGlyph({
  filled = false,
  className,
  style,
}: {
  filled?: boolean | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}) {
  return (
    <BadgeGlyph
      filled={filled}
      className={className}
      style={style}
      glyph={
        <>
          <path d='M8.8 6.6h7.9v4h-5.2l-2.7 2.5V10.6H8.8Z' />
          <rect x='6.9' y='6.6' width='1.6' height='10.6' rx='0.8' />
        </>
      }
    />
  );
}
