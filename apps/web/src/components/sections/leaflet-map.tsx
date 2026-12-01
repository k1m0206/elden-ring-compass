import { Array as Arr, Match, Record as Rec } from 'effect';

/**
 * Client-only react-leaflet map over the extractor-generated tile pyramid.
 *
 * This module imports `leaflet` (which touches `window` at import) and the
 * leaflet CSS, so it must only ever be loaded via a dynamic `import()` on the
 * client — see `map-section.tsx`, which lazy-loads it behind a mounted guard.
 *
 * Geometry: tiles are a power-of-2 `{z}/{y}/{x}` pyramid (google layout) over a
 * `width×height` master. We use `CRS.Simple` and inline the tiny
 * leaflet-rastercoords projection — pixel↔latlng via `unproject(px, nativeZoom)`,
 * where `nativeZoom = ceil(log2(maxDim/tileSize))` (== manifest.maxNativeZoom).
 *
 * Markers are precomputed master-pixel pins (`MapPin`) — extracted overworld
 * coords (graces / field bosses) or the corrected wiki fallback — unprojected at
 * native zoom. See `map-affine.ts` for the projection and its derivation.
 */
import 'leaflet/dist/leaflet.css';

import {
  CRS,
  divIcon,
  GridLayer,
  type LatLngBounds,
  latLngBounds,
  type Marker as LeafletMarker,
  TileLayer as LeafletTileLayer,
} from 'leaflet';
import { ExternalLinkIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MapContainer,
  Marker,
  Popup,
  Tooltip,
  useMap,
  useMapEvents,
} from 'react-leaflet';

import { gameName } from '@/lib/i18n/game-text';
import { useT } from '@/lib/i18n/locale';
import {
  MAP_TILES_BASE,
  type MapManifest,
  type TileIndex,
} from '@/lib/map-tiles';
import { PICKUP_GROUP_COLOR, type PickupDot } from '@/lib/vm/pickup-groups';
import { wikiNameForBoss, wikiPageUrl } from '@/lib/wiki';

/** What kind of thing a pin represents — drives its hover/popup content. */
type PinKind = 'grace' | 'boss' | 'item' | 'npc' | 'player' | 'bloodstain';

/** A map pin already resolved to a specific master (`M00`/`M10`) + master pixel. */
export interface MapPin {
  kind: PinKind;
  name: string;
  category: string;
  description: string;
  master: string;
  px: number;
  py: number;
  /**
   * For graces/bosses/items: whether this point is "discovered" (grace found /
   * boss defeated / item owned). Drives a brighter vs. muted shade of the category
   * colour. Absent for the player marker, which has no such state.
   */
  discovered?: boolean | undefined;
  /**
   * Bloodstain only: runes currently recoverable on the ground at this spot.
   * Drives the hover tooltip + popup ("N runes on the ground"). Absent for all
   * other pins.
   */
  runes?: number | undefined;

  // --- enrichment (optional, populated per kind in map-section.tsx) ---
  /** One-line status shown in the hover tooltip + as a popup badge. */
  status?: string | undefined;
  /** Human map area ("Stormveil Castle", a grace's region, …). */
  area?: string | undefined;
  /** Boss category badges ("Demigod", "Shardbearer", …). */
  badges?: string[] | undefined;
  /** Boss reward drop (Remembrance / Heart of Bayle). */
  reward?: { name: string; iconUrl?: string | undefined } | undefined;
  /** Item: source label ("Treasure" | "Drop" | "Drop · approx. area"). */
  sourceLabel?: string | undefined;
  /** Item: drop chance as a percentage (omitted when guaranteed). */
  chancePct?: number | undefined;
  /** Item: how many of this item the player owns. */
  quantity?: number | undefined;
  /** Item: how many pins this item places across the map. */
  locationCount?: number | undefined;
  /**
   * Item: resolved wiki page name (`wikiNameForItem`) — differs from `name` for
   * affinity/upgrade variants, absent when the wiki has no page for the item.
   */
  wikiName?: string | undefined;
  /**
   * NPC only: drawn on an extracted spawn point (true) rather than falling back to
   * the grace its current step names (false). Drives the popup sentence.
   */
  npcExact?: boolean | undefined;
  /**
   * Drawn faded: an NPC that stands somewhere but is not the questline's current
   * stop (the map shows every named NPC, the questlines come first).
   */
  muted?: boolean | undefined;
}

const BASE_LAYER = 'base';

/** Pack a tile coord into one int key (x, y < 2^16 — far above any zoom's grid). */
const tileKey = (x: number, y: number) => (x << 16) | y;

/**
 * Existence lookup for one map's tiles. No index (not loaded / fetch failed) →
 * allow every tile, i.e. fall back to the request-and-maybe-404 behavior.
 */
function tileExistence(
  tileIndex: TileIndex | undefined,
  activeMapId: string,
): (tz: number, tx: number, ty: number) => boolean {
  const perZoom = tileIndex?.[activeMapId];
  if (!perZoom) return () => true;
  const sets = new Map<number, Set<number>>();
  for (const [zoom, pairs] of Rec.toEntries(perZoom)) {
    const set = new Set<number>();
    for (let i = 0; i + 1 < pairs.length; i += 2) {
      const x = pairs[i];
      const y = pairs[i + 1];
      if (x !== undefined && y !== undefined) set.add(tileKey(x, y));
    }
    sets.set(Number(zoom), set);
  }
  return (tz: number, tx: number, ty: number) =>
    sets.get(tz)?.has(tileKey(tx, ty)) ?? false;
}

/**
 * A `TileLayer` that won't even request tiles the extractor never wrote (the blank
 * corners dropped by `skipBlanks`). Leaflet's `_isValidTile` is the gate it calls
 * before creating each tile — we AND the default bounds check with an existence
 * lookup, so missing tiles produce neither a request nor a 404. Implemented
 * imperatively (not via react-leaflet's `<TileLayer>`) because the gate is a
 * subclass override, not an option.
 */
function ExistenceTileLayer({
  url,
  tileSize,
  maxNativeZoom,
  bounds,
  exists,
}: {
  url: string;
  tileSize: number;
  maxNativeZoom: number;
  bounds: LatLngBounds;
  exists: (z: number, x: number, y: number) => boolean;
}) {
  const map = useMap();
  useEffect(() => {
    // `.extend()` loses TileLayer's `(url, options)` constructor signature in
    // @types/leaflet, so re-assert it.
    // oxlint-disable-next-line anti-slop/no-chained-type-assertions -- extend() result re-asserted to TileLayer's ctor type (see comment above)
    const ExistenceTL = LeafletTileLayer.extend({
      _isValidTile(coords: { x: number; y: number; z: number }) {
        // Our tile pyramids are SPARSE — the extractor's `skipBlanks` drops
        // fully-transparent tiles and most maps don't span the whole grid — so by
        // default Leaflet would request every tile within the layer bounds and get
        // a flood of 404s for the ones that were never written. We override
        // `_isValidTile` to additionally consult the on-disk manifest (`exists`),
        // so Leaflet simply never requests a tile that isn't there.
        // `GridLayer._isValidTile` applies the `bounds`/`noWrap` envelope; we add existence.
        // @types/leaflet doesn't expose GridLayer.prototype._isValidTile; reach
        // the private envelope check through a typed view of the prototype.
        // oxlint-disable-next-line anti-slop/no-chained-type-assertions -- see comment above
        const gridProto = GridLayer.prototype as unknown as {
          _isValidTile: (c: { x: number; y: number; z: number }) => boolean;
        };
        const inEnvelope = gridProto._isValidTile.call(this, coords);
        return inEnvelope && exists(coords.z, coords.x, coords.y);
      },
      // Cast: extend() loses TileLayer's (url, options) ctor signature in @types/leaflet (see comment above)
    }) as unknown as typeof LeafletTileLayer;
    const layer = new ExistenceTL(url, {
      tileSize,
      minNativeZoom: 0,
      maxNativeZoom,
      noWrap: true,
      bounds,
    });
    layer.addTo(map);
    return () => {
      layer.remove();
    };
  }, [map, url, tileSize, maxNativeZoom, bounds, exists]);
  return null;
}

/**
 * Marker look, by pin kind. Three link types get three SHAPES — a gold teardrop
 * with a flame for graces, a red skull for bosses, a cyan diamond for item
 * pickups — so they stay tellable apart when the map is dense or the reader is
 * colour-blind. Each kind also has a brighter "done" shade (grace discovered /
 * boss defeated / item owned) and a muted "not yet" shade. See the legend in
 * `map-section.tsx`.
 */
const PIN_COLOR = {
  graceOn: '#ecbd4a',
  graceOff: '#8c7a3e',
  bossOn: '#e24a4a',
  bossOff: '#8a4040',
  itemOn: '#3cbfdb',
  itemOff: '#356e7a',
  npc: '#a98bf0',
  default: '#a89a87',
} as const;

type PinKindShown = 'grace' | 'boss' | 'item' | 'npc' | 'other';

function pinKindOf(kind: string): PinKindShown {
  if (kind === 'grace' || kind === 'boss' || kind === 'item' || kind === 'npc')
    return kind;
  return 'other';
}

function categoryColor(kind: string, discovered?: boolean): string {
  const shape = pinKindOf(kind);
  if (shape === 'grace')
    return discovered === false ? PIN_COLOR.graceOff : PIN_COLOR.graceOn;
  if (shape === 'boss')
    return discovered === false ? PIN_COLOR.bossOff : PIN_COLOR.bossOn;
  if (shape === 'item')
    return discovered === false ? PIN_COLOR.itemOff : PIN_COLOR.itemOn;
  if (shape === 'npc') return PIN_COLOR.npc;
  return PIN_COLOR.default;
}

/** Shape geometry per kind: outline path, detail layer, icon box and anchor. */
const PIN_SHAPE: Record<
  PinKindShown,
  {
    size: number;
    anchor: [number, number];
    /** One closed outline — drawn twice (dark hairline, then the white edge). */
    outline: string;
    /** Inner marks (flame, eye sockets, gem) painted on top. */
    detail: string;
  }
> = {
  // Teardrop with a white flame — the game's own Site-of-Grace silhouette.
  grace: {
    size: 24,
    anchor: [12, 22],
    outline: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z',
    detail:
      '<path d="M12 5.4c1.6 2.1 2.7 3 2.7 4.6a2.7 2.7 0 1 1-5.4 0c0-1.6 1.1-2.5 2.7-4.6Z" fill="#fff"/>',
  },
  // Skull — bosses read as a distinct silhouette even at a glance.
  boss: {
    size: 24,
    anchor: [12, 21],
    outline:
      'M12 2.8a7.4 7.4 0 0 0-7.4 7.4v3.1c0 1 .5 1.9 1.3 2.4l1.9 1.2c.4.3.7.8.7 1.3v2.1h7v-2.1c0-.5.3-1 .7-1.3l1.9-1.2c.8-.5 1.3-1.4 1.3-2.4V10.2A7.4 7.4 0 0 0 12 2.8Z',
    detail:
      '<circle cx="9.1" cy="10.3" r="1.9" fill="#15100c"/>' +
      '<circle cx="14.9" cy="10.3" r="1.9" fill="#15100c"/>' +
      '<path d="M10.6 14.6h2.8l-.5 2.2h-1.8z" fill="#15100c"/>',
  },
  // Diamond — pickups. Centred on the point (no stem), so it never hides the spot.
  item: {
    size: 19,
    anchor: [9.5, 9.5],
    outline: 'M12 2.4 21.6 12 12 21.6 2.4 12Z',
    detail: '<circle cx="12" cy="12" r="2.3" fill="#fff"/>',
  },
  // Speech bubble — quest NPCs, placed at the grace their current step points at.
  npc: {
    size: 24,
    anchor: [12, 21],
    outline:
      'M5 3.6h14a3.4 3.4 0 0 1 3.4 3.4v7a3.4 3.4 0 0 1-3.4 3.4h-6.6L7 21.4v-4H5A3.4 3.4 0 0 1 1.6 14V7A3.4 3.4 0 0 1 5 3.6Z',
    detail:
      '<circle cx="9" cy="9.9" r="1.5" fill="#15100c"/>' +
      '<circle cx="15" cy="9.9" r="1.5" fill="#15100c"/>',
  },
  // Anything we don't classify yet — the old neutral teardrop.
  other: {
    size: 22,
    anchor: [11, 20],
    outline: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z',
    detail: '<circle cx="12" cy="10" r="2.6" fill="#fff"/>',
  },
};

// One divIcon per (shape, colour, state), cached and shared across markers.
const pinIconCache = new Map<string, ReturnType<typeof divIcon>>();
function pinIcon(kind: string, discovered?: boolean, muted?: boolean) {
  const shape = pinKindOf(kind);
  const color = categoryColor(kind, discovered);
  // Pending pins are drawn slightly transparent so the finished ones read first.
  const dim = discovered === false;
  // `muted` = a real place, but not the one the compass is pointing at right now.
  const faded = muted === true;
  const cacheKey = `${shape}:${color}:${dim ? 'off' : 'on'}:${faded ? 'fade' : 'solid'}`;
  const cached = pinIconCache.get(cacheKey);
  if (cached) return cached;
  const spec = PIN_SHAPE[shape];
  // The white ring is the "not done yet" cue: pending pins get a white edge, done
  // ones are drawn as a flat filled glyph (only a faint dark hairline for depth,
  // which on the bright fills reads as shading rather than a border).
  const opacity = dim ? '0.8' : faded ? '0.45' : '1';
  const html =
    `<svg width="${spec.size}" height="${spec.size}" viewBox="0 0 24 24" style="filter:drop-shadow(0 1px 2px rgba(0,0,0,.55));opacity:${opacity}">` +
    `<path d="${spec.outline}" fill="${color}" stroke="#15100c" stroke-opacity="${dim ? '0.5' : '0.3'}" stroke-width="${dim ? '3.4' : '2.2'}" stroke-linejoin="round"/>` +
    `<path d="${spec.outline}" fill="${color}" stroke="${dim ? '#fff' : color}" stroke-width="${dim ? '1.7' : '1.1'}" stroke-linejoin="round"/>` +
    `${spec.detail}</svg>`;
  const ic = divIcon({
    className: '',
    html,
    iconSize: [spec.size, spec.size],
    iconAnchor: spec.anchor,
    popupAnchor: [0, -spec.anchor[1] + 4],
  });
  pinIconCache.set(cacheKey, ic);
  return ic;
}

/** Distinct "you are here" marker — a pulsing amber dot, centered on its point. */
const playerIcon = divIcon({
  className: '',
  html:
    '<div style="width:18px;height:18px;border-radius:50%;background:#f59e0b;' +
    'border:3px solid #fff;box-shadow:0 0 0 2px #f59e0b,0 0 8px 2px rgba(245,158,11,.8)"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  popupAnchor: [0, -10],
});

/**
 * "Lost runes" bloodstain marker — a glowing gold diamond, deliberately a
 * different shape/colour from the amber player dot so the two never read as the
 * same thing. Shown where the player last died with runes still on the ground.
 */
const bloodstainIcon = divIcon({
  className: '',
  html:
    '<div style="width:14px;height:14px;transform:rotate(45deg);background:#facc15;' +
    'border:2px solid #fff;box-shadow:0 0 8px 3px rgba(250,204,21,.85),0 1px 2px rgba(0,0,0,.55)"></div>',
  iconSize: [14, 14],
  iconAnchor: [7, 7],
  popupAnchor: [0, -8],
});

/**
 * "Last death (runes already recovered)" marker — a faded, hollow gold diamond,
 * no glow. Same shape as {@link bloodstainIcon} so it reads as the same kind of
 * thing, but clearly inactive: it's the retained last-death spot from a save
 * whose bloodstain has been cleared (`runes <= 0`). See `useBloodstainPin`.
 */
const bloodstainRecoveredIcon = divIcon({
  className: '',
  html:
    '<div style="width:13px;height:13px;transform:rotate(45deg);background:transparent;' +
    'border:2px solid rgba(250,204,21,.7);box-shadow:0 1px 2px rgba(0,0,0,.5);opacity:.85"></div>',
  iconSize: [13, 13],
  iconAnchor: [6.5, 6.5],
  popupAnchor: [0, -8],
});

/**
 * Hover tooltip — the at-a-glance summary: name + one-line status. Identical
 * across every pin kind so hovering always reads the same way. (The bloodstain's
 * `name` IS its status, e.g. "Lost runes", so its `status` line carries the runes.)
 */
function PinTooltipBody({ pin }: { pin: MapPin }) {
  const t = useT();
  return (
    <span>
      <strong>{gameName(t(pin.name))}</strong>
      {pin.status !== undefined && pin.status !== '' && (
        <span className='opacity-70'> · {t(pin.status)}</span>
      )}
    </span>
  );
}

/** A faded x/y readout, popup-only — handy for reporting a location. */
function PinCoords({ pin }: { pin: MapPin }) {
  return (
    <p className='mt-1 font-mono text-[11px] opacity-60'>
      x {Math.round(pin.px)}, y {Math.round(pin.py)}
    </p>
  );
}

/**
 * Click popup — the full detail card, laid out by `kind`. Every kind ends with the
 * shared faded coords line; the middle rows are the enriched, type-specific meta.
 */
function PinPopupBody({ pin }: { pin: MapPin }) {
  const t = useT();
  // Bosses and items have a reliably-named wiki page (validated by
  // scripts/wiki-link-check.ts); graces often don't, and player/bloodstain
  // markers have nothing to look up. Item pins use the pre-resolved `wikiName`
  // (base weapon for variants; absent when the wiki has no page for the item).
  const wikiName = Match.value(pin.kind).pipe(
    Match.when('boss', () => wikiNameForBoss(pin.name)),
    Match.when('item', () => pin.wikiName),
    Match.orElse(() => undefined),
  );
  return (
    <div className='space-y-1 select-text'>
      <strong className='block'>{gameName(t(pin.name))}</strong>

      {pin.kind === 'boss' && (
        <>
          {pin.badges && pin.badges.length > 0 && (
            <p className='text-[11px] opacity-70'>
              {Arr.join(
                Arr.map(pin.badges, (b) => t(b)),
                ' · ',
              )}
            </p>
          )}
          {pin.area !== undefined && pin.area !== '' && (
            <p>{gameName(pin.area)}</p>
          )}
          {pin.reward && (
            <p className='flex items-center gap-1.5'>
              {pin.reward.iconUrl !== undefined &&
                pin.reward.iconUrl !== '' && (
                  <img
                    src={pin.reward.iconUrl}
                    alt=''
                    className='size-5 shrink-0'
                  />
                )}
              <span>{gameName(pin.reward.name)}</span>
            </p>
          )}
        </>
      )}

      {pin.kind === 'grace' && (
        <>
          <p className='opacity-80'>{t('Site of Grace')}</p>
          {pin.area !== undefined && pin.area !== '' && <p>{pin.area}</p>}
        </>
      )}

      {pin.kind === 'item' && (
        <>
          {pin.sourceLabel !== undefined && pin.sourceLabel !== '' && (
            <p className='opacity-80'>{t(pin.sourceLabel)}</p>
          )}
          {pin.chancePct !== undefined && (
            <p>{t('{chance}% drop', { chance: pin.chancePct })}</p>
          )}
          {pin.quantity !== undefined && (
            <p>{t('Owned: {count}', { count: pin.quantity })}</p>
          )}
          {pin.locationCount !== undefined && pin.locationCount > 1 && (
            <p className='opacity-70'>
              {t('{count} locations on map', { count: pin.locationCount })}
            </p>
          )}
        </>
      )}

      {pin.kind === 'npc' && (
        <>
          {pin.area !== undefined && pin.area !== '' && (
            <p>{gameName(pin.area)}</p>
          )}
          <p className='text-[11px] opacity-70'>
            {t(
              pin.npcExact === true
                ? 'Their extracted spawn point near this step'
                : 'Placed at the grace this step points at',
            )}
          </p>
        </>
      )}

      {pin.kind === 'player' && (
        <p className='opacity-80'>{t('Your current position')}</p>
      )}

      {pin.kind === 'bloodstain' &&
        pin.description !== undefined &&
        pin.description !== '' && <p>{pin.description}</p>}

      {pin.status !== undefined &&
        pin.status !== '' &&
        pin.kind !== 'bloodstain' &&
        pin.kind !== 'player' && (
          <p className='text-[11px] font-medium opacity-80'>{t(pin.status)}</p>
        )}

      {/* Link-only — the wiki forbids scraping its content. */}
      {wikiName !== undefined && (
        <a
          href={wikiPageUrl(wikiName)}
          target='_blank'
          rel='noreferrer'
          className='flex w-fit items-center gap-1 text-[11px]'
        >
          {t('Elden Ring Wiki')}
          <ExternalLinkIcon className='size-3' />
        </a>
      )}

      <PinCoords pin={pin} />
    </div>
  );
}

const pinKey = (pin: MapPin) =>
  `${pin.kind}:${pin.category}:${pin.name}:${pin.master}:${pin.px.toString()}:${pin.py.toString()}`;

/** Pins — already in master-pixel space; unproject at native zoom → latlng. */
function MarkerLayer({
  pins,
  zoom,
  focusPin,
  focusToken,
}: {
  pins: MapPin[];
  zoom: number;
  /** A pin the search box asked us to jump to (already on `activeMapId`). */
  focusPin?: MapPin | null | undefined;
  /** Bumped on every jump request so re-picking the same pin re-centers. */
  focusToken?: number | undefined;
}) {
  const map = useMap();
  // Leaflet marker instances by pin key, so a search pick can open its popup.
  const markers = useRef(new Map<string, LeafletMarker>());
  // Keys MUST be unique: with duplicates React loses track of a Marker, its
  // tooltip/popup content unmounts, but the Leaflet layer is never removed — an
  // empty pin that survives realm switches, layer toggles and "Clear pins".
  // Identical pins do occur (an item placed twice at one spot, East Capital
  // Rampart's two grace flags, a boss pinned from both the events and bosses
  // tables) and would only draw on top of each other, so keep the first.
  const unique = [...new Map(Arr.map(pins, (p) => [pinKey(p), p])).values()];

  // Jump to the pin the search box / a deep link picked: recenter at a readable
  // zoom and open its popup, so the pick lands on the exact spot instead of
  // "somewhere near". A deep link fires right after the map mounts, where a view
  // reset discards a popup opened in the same tick — so it is re-opened once the
  // view settles.
  const lastFocus = useRef(0);
  const focusOn = (target: LeafletMarker) => {
    if (focusToken === undefined || focusToken === 0) return;
    if (lastFocus.current === focusToken) return;
    // A just-registered marker is not on the map yet (react-leaflet attaches
    // layers in an effect) and Leaflet ignores openPopup before that.
    if (!map.hasLayer(target)) return;
    lastFocus.current = focusToken;
    const recenter = () => {
      map.setView(target.getLatLng(), Math.max(map.getZoom(), zoom - 0.5), {
        animate: false,
      });
      target.openPopup();
    };
    recenter();
    // `MapBody` fits the whole realm once per map instance, which runs after this
    // (a deep link lands while the map is still mounting) and would zoom us back
    // out — so re-apply once that move settles.
    map.once('moveend', recenter);
  };

  // Covers a focus request whose marker was already mounted (search picks, or a
  // `?focus=` link arriving after the map); a marker that shows up later is
  // handled by its ref callback below.
  useEffect(() => {
    if (!focusPin) return;
    const target = markers.current.get(pinKey(focusPin));
    if (target) focusOn(target);
  });

  return (
    <>
      {Arr.map(unique, (pin) => (
        <Marker
          key={pinKey(pin)}
          ref={(instance) => {
            if (!instance) return;
            markers.current.set(pinKey(pin), instance);
            if (focusPin && pinKey(focusPin) === pinKey(pin)) {
              // Deferred a microtask: the layer is attached in this commit's
              // effects, which run after the ref callback.
              queueMicrotask(() => {
                focusOn(instance);
              });
            }
          }}
          position={map.unproject([pin.px, pin.py], zoom)}
          icon={pinIcon(pin.kind, pin.discovered, pin.muted)}
        >
          <Tooltip direction='top' offset={[0, -18]}>
            <PinTooltipBody pin={pin} />
          </Tooltip>
          <Popup>
            <PinPopupBody pin={pin} />
          </Popup>
        </Marker>
      ))}
    </>
  );
}

/**
 * Every-placeable-pickup dot layer — the dense, non-interactive backdrop behind
 * the pins. Thousands of `L.circleMarker`s would be a Leaflet layer each and
 * repaint per frame, so the whole set is one canvas painted with `fillRect`: cheap
 * enough to redraw on every view change, and it lives in the overlay pane so a
 * drag only pans it. Colours come from `PICKUP_GROUP_COLOR`, so a dot means the
 * same thing here and in the layer panel / legend.
 */
function PickupDotLayer({
  points,
  zoom,
}: {
  /** Pickup positions on the ACTIVE realm, in master pixels, tagged by bucket. */
  points: readonly PickupDot[];
  /** Native zoom — the zoom the master pixels are expressed at. */
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.className = 'leaflet-zoom-animated';
    canvas.style.position = 'absolute';
    canvas.style.pointerEvents = 'none';
    map.getPanes().overlayPane.append(canvas);

    const draw = () => {
      const size = map.getSize();
      const dpr = window.devicePixelRatio > 0 ? window.devicePixelRatio : 1;
      canvas.width = Math.round(size.x * dpr);
      canvas.height = Math.round(size.y * dpr);
      canvas.style.width = `${size.x}px`;
      canvas.style.height = `${size.y}px`;
      // Keep the canvas pinned to the viewport's top-left: layer-point space is
      // what the overlay pane is positioned in.
      const origin = map.containerPointToLayerPoint([0, 0]);
      canvas.style.transform = `translate3d(${origin.x}px, ${origin.y}px, 0)`;
      const ctx = canvas.getContext('2d');
      if (ctx === null) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size.x, size.y);

      // Bucket first — one `fillStyle` per group instead of one per dot. Each dot is
      // a dark 3px core plus a bright 1px centre so it stays readable on both the
      // pale parchment and the dark underground tiles.
      const byGroup = new Map<string, { x: number; y: number }[]>();
      for (const p of points) {
        const cp = map.latLngToContainerPoint(
          map.unproject([p.px, p.py], zoom),
        );
        const bucket = byGroup.get(p.group);
        const dot = { x: Math.round(cp.x), y: Math.round(cp.y) };
        if (bucket) bucket.push(dot);
        else byGroup.set(p.group, [dot]);
      }
      for (const [group, dots] of byGroup) {
        const color =
          PICKUP_GROUP_COLOR[group as keyof typeof PICKUP_GROUP_COLOR] ??
          PICKUP_GROUP_COLOR.other;
        ctx.fillStyle = 'rgba(12, 34, 40, 0.45)';
        for (const d of dots) ctx.fillRect(d.x - 1, d.y - 1, 3, 3);
        ctx.fillStyle = color;
        for (const d of dots) ctx.fillRect(d.x, d.y, 1, 1);
      }
    };

    draw();
    map.on('moveend zoomend viewreset resize', draw);
    return () => {
      map.off('moveend zoomend viewreset resize', draw);
      canvas.remove();
    };
  }, [map, points, zoom]);

  return null;
}

/**
 * Always-on status readout (bottom-right) — current zoom + the master-pixel the
 * map is centered on. Mirrors the readout the old prod map had; handy for getting
 * a feel for the projection and for reporting coordinates.
 */
function MapStatusReadout({ zoom }: { zoom: number }) {
  const map = useMap();
  const read = () => {
    const p = map.project(map.getCenter(), zoom);
    return {
      z: map.getZoom().toFixed(1),
      x: Math.round(p.x),
      y: Math.round(p.y),
    };
  };
  const [info, setInfo] = useState(read);
  useMapEvents({
    move: () => setInfo(read()),
    zoom: () => setInfo(read()),
  });
  return (
    <div className='leaflet-bottom leaflet-right'>
      <div className='leaflet-control rounded bg-black/70 px-2 py-1 font-mono text-[11px] text-white/90'>
        z {info.z} · {info.x}, {info.y}
      </div>
    </div>
  );
}

function MapBody({
  manifest,
  activeMapId,
  pins,
  playerPin,
  bloodstainPin,
  tileIndex,
  recenterToken,
  focusPin,
  focusToken,
  fitToken,
  pickups,
}: {
  manifest: MapManifest;
  activeMapId: string;
  pins: MapPin[];
  playerPin?: MapPin | null | undefined;
  /** Last-death bloodstain ("lost runes"). `runes > 0` = active; `<= 0` = recovered. */
  bloodstainPin?: MapPin | null | undefined;
  tileIndex?: TileIndex | undefined;
  /** Bumped by the "Center on me" button — recenters on the player at close zoom. */
  recenterToken?: number | undefined;
  /** Pin picked in the map search box (already switched to `activeMapId`). */
  focusPin?: MapPin | null | undefined;
  /** Bumped on every search pick so the same pin can be re-centered. */
  focusToken?: number | undefined;
  /** Bumped by "Fit whole map" — zooms back out to the entire realm. */
  fitToken?: number | undefined;
  /** Every extractable pickup on the active realm — the optional dot backdrop. */
  pickups?: readonly PickupDot[] | undefined;
}) {
  const map = useMap();
  const z = manifest.maxNativeZoom;

  const exists = tileExistence(tileIndex, activeMapId);

  // rastercoords getMaxBounds(): SW = unproject([0,h]), NE = unproject([w,0]).
  const bounds = useMemo(
    () =>
      latLngBounds(
        map.unproject([0, manifest.height], z),
        map.unproject([manifest.width, 0], z),
      ),
    [map, manifest.height, manifest.width, z],
  );

  // Fit once per map instance; later bounds changes only re-clamp zoom.
  const didInit = useRef(false);
  useEffect(() => {
    map.setMaxBounds(bounds);
    // Clamp zoom-out to "the whole map just fits" — you can pull back until the
    // entire map is visible, but no further (no zooming out into the black void).
    // Recompute on resize: when this first runs the container may be unsized, so
    // getBoundsZoom would return 0 (cap effectively gone) until the next resize.
    const applyMinZoom = () => {
      map.setMinZoom(map.getBoundsZoom(bounds));
    };
    applyMinZoom();
    map.on('resize', applyMinZoom);
    if (!didInit.current) {
      map.fitBounds(bounds);
      didInit.current = true;
    }
    return () => {
      map.off('resize', applyMinZoom);
    };
  }, [map, bounds]);

  // "Center on me" — fly to the player at a close, readable zoom. Guarded by a
  // ref so a save-poll that re-renders this component doesn't re-trigger a jump;
  // only an actual button press (a new token) recenters.
  const lastRecenter = useRef(0);
  useEffect(() => {
    if (
      recenterToken === undefined ||
      recenterToken === 0 ||
      recenterToken === lastRecenter.current
    )
      return;
    lastRecenter.current = recenterToken;
    if (!playerPin || playerPin.master !== activeMapId) return;
    map.setView(map.unproject([playerPin.px, playerPin.py], z), z);
  });

  // "Fit whole map" — pull back until the active realm fills the viewport.
  const lastFit = useRef(0);
  useEffect(() => {
    if (fitToken === undefined || fitToken === 0) return;
    if (lastFit.current === fitToken) return;
    lastFit.current = fitToken;
    map.flyToBounds(bounds, { duration: 0.5 });
  }, [fitToken, map, bounds]);

  return (
    <>
      <ExistenceTileLayer
        key={activeMapId}
        url={`${MAP_TILES_BASE}/${activeMapId}/${BASE_LAYER}/{z}/{y}/{x}.webp`}
        tileSize={manifest.tileSize}
        maxNativeZoom={z}
        bounds={bounds}
        exists={exists}
      />
      <PickupDotLayer points={pickups ?? []} zoom={z} />
      <MarkerLayer
        pins={Arr.filter(pins, (p) => p.master === activeMapId)}
        zoom={z}
        focusPin={focusPin}
        focusToken={focusToken}
      />
      {playerPin && playerPin.master === activeMapId && (
        <Marker
          position={map.unproject([playerPin.px, playerPin.py], z)}
          icon={playerIcon}
        >
          <Tooltip direction='top' offset={[0, -10]}>
            <PinTooltipBody pin={playerPin} />
          </Tooltip>
          <Popup>
            <PinPopupBody pin={playerPin} />
          </Popup>
        </Marker>
      )}
      {bloodstainPin && bloodstainPin.master === activeMapId && (
        // runes > 0 → active "lost runes"; otherwise the spot is retained but the
        // runes have already been recovered (or were never dropped). Text is built
        // in `useBloodstainPin`; here we only pick the active vs. recovered icon.
        <Marker
          position={map.unproject([bloodstainPin.px, bloodstainPin.py], z)}
          icon={
            (bloodstainPin.runes ?? 0) > 0
              ? bloodstainIcon
              : bloodstainRecoveredIcon
          }
        >
          <Tooltip direction='top' offset={[0, -6]}>
            <PinTooltipBody pin={bloodstainPin} />
          </Tooltip>
          <Popup>
            <PinPopupBody pin={bloodstainPin} />
          </Popup>
        </Marker>
      )}
      <MapStatusReadout zoom={z} />
    </>
  );
}

export default function LeafletMap({
  manifest,
  activeMapId,
  pins,
  playerPin,
  bloodstainPin,
  tileIndex,
  recenterToken,
  focusPin,
  focusToken,
  fitToken,
  pickups,
}: {
  manifest: MapManifest;
  activeMapId: string;
  pins: MapPin[];
  playerPin?: MapPin | null | undefined;
  bloodstainPin?: MapPin | null | undefined;
  tileIndex?: TileIndex | undefined;
  recenterToken?: number | undefined;
  focusPin?: MapPin | null | undefined;
  focusToken?: number | undefined;
  fitToken?: number | undefined;
  /** Every extractable pickup on the active realm — the optional dot backdrop. */
  pickups?: readonly PickupDot[] | undefined;
}) {
  return (
    <MapContainer
      crs={CRS.Simple}
      minZoom={0}
      maxZoom={manifest.maxNativeZoom + 2}
      // Finer zoom granularity — snap/step in 0.25 increments (default is 1.0).
      zoomSnap={0.25}
      zoomDelta={0.25}
      center={[0, 0]}
      zoom={2}
      attributionControl={false}
      style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
    >
      <MapBody
        manifest={manifest}
        activeMapId={activeMapId}
        pins={pins}
        playerPin={playerPin}
        bloodstainPin={bloodstainPin}
        tileIndex={tileIndex}
        recenterToken={recenterToken}
        focusPin={focusPin}
        focusToken={focusToken}
        fitToken={fitToken}
        pickups={pickups}
      />
    </MapContainer>
  );
}
