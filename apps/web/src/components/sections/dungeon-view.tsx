import { Link } from '@tanstack/react-router';
import { Array as Arr, Order, String as Str } from 'effect';
import { ArrowLeftIcon } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';

import { useT } from '@/lib/i18n/locale';
import { cn } from '@/lib/utils';
import {
  DUNGEON_KINDS,
  type Dungeon,
  type DungeonPoint,
  dungeonById,
  dungeonPoints,
} from '@/lib/vm/dungeons';
import { subAreasOf } from '@/lib/vm/landmarks';
import { PICKUP_GROUP_COLOR } from '@/lib/vm/pickup-groups';

import { Card, CardContent } from '../ui/card';

type Layer = 'structure' | 'item' | 'grace' | 'boss' | 'npc';

const LAYER_ORDER: readonly Layer[] = [
  'structure',
  'item',
  'grace',
  'boss',
  'npc',
];

const LAYER_COLOR: Readonly<Record<Layer, string>> = {
  structure: 'rgba(214, 205, 186, 0.30)',
  item: '#7ee2f5',
  grace: '#e0b352',
  boss: '#d9534f',
  npc: '#b39ddb',
};

const LAYER_LABEL: Readonly<Record<Layer, string>> = {
  structure: 'Structure',
  item: 'Pickups',
  grace: 'Graces',
  boss: 'Bosses',
  npc: 'NPCs',
};

interface ViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

const KIND_ZH = new Map(Arr.map(DUNGEON_KINDS, (k) => [k.kind, k.zh]));

const paddedView = (d: Dungeon): ViewBox => {
  const w = Math.max(d.bounds.maxX - d.bounds.minX, 1);
  const h = Math.max(d.bounds.maxZ - d.bounds.minZ, 1);
  const pad = Math.max(w, h) * 0.05;
  return {
    x: d.bounds.minX - pad,
    y: d.bounds.minZ - pad,
    w: w + pad * 2,
    h: h + pad * 2,
  };
};

/**
 * Framing from the POINTS, not the block's bbox: a few stray assets sit hundreds
 * of units outside the playable volume (skybox props, cutscene markers), and a
 * bbox around those leaves the actual layout as a speck in one corner. Trimming
 * to the 2–98% quantile keeps the real floor filling the frame.
 */
const focusView = (
  fallback: ViewBox,
  points: readonly DungeonPoint[],
): ViewBox => {
  if (points.length < 20) return fallback;
  const xs = Arr.sort(
    Arr.map(points, (p) => p.x),
    Order.Number,
  );
  const zs = Arr.sort(
    Arr.map(points, (p) => p.z),
    Order.Number,
  );
  const at = (arr: readonly number[], f: number): number =>
    arr[Math.min(arr.length - 1, Math.floor((arr.length - 1) * f))] ?? 0;
  const minX = at(xs, 0.02);
  const maxX = at(xs, 0.98);
  const minZ = at(zs, 0.02);
  const maxZ = at(zs, 0.98);
  const w = Math.max(maxX - minX, 1);
  const h = Math.max(maxZ - minZ, 1);
  const pad = Math.max(w, h) * 0.06;
  return {
    x: minX - pad,
    y: minZ - pad,
    w: w + pad * 2,
    h: h + pad * 2,
  };
};

/**
 * One dungeon drawn in its own LOCAL frame — no tile art needed. The structural
 * scatter (MSB assets, enemies, region volumes) traces the layout well enough to
 * navigate by, and the graces / boss / pickups / named NPCs sit on top of it.
 * Pan by dragging, zoom with the wheel; both move the SVG viewBox so the dots stay
 * crisp at every zoom.
 */
export function DungeonView({ mapId }: { mapId: string }) {
  const t = useT();
  const dungeon = dungeonById(mapId);
  const points = useMemo(() => dungeonPoints(mapId), [mapId]);
  const subAreas = useMemo(
    () => subAreasOf(dungeon?.name).slice(0, 8),
    [dungeon],
  );
  const [hiddenLayers, setHiddenLayers] = useState<ReadonlySet<Layer>>(
    () => new Set<Layer>(),
  );
  const home = useMemo(
    () =>
      dungeon === undefined
        ? { x: 0, y: 0, w: 1000, h: 1000 }
        : focusView(paddedView(dungeon), points),
    [dungeon, points],
  );
  // The view resets whenever the route's block changes. Adjusting state during
  // render (rather than in an effect) keeps the first paint of the new dungeon
  // already framed — React's documented "reset state on prop change" path.
  const [framed, setFramed] = useState<{ id: string; view: ViewBox }>({
    id: mapId,
    view: home,
  });
  if (framed.id !== mapId) setFramed({ id: mapId, view: home });
  const view = framed.id === mapId ? framed.view : home;
  const setView = (next: ViewBox) => setFramed({ id: mapId, view: next });
  const drag = useRef<{ x: number; y: number; view: ViewBox } | null>(null);

  if (dungeon === undefined) {
    return (
      <Card>
        <CardContent className='py-10 text-center text-sm text-muted-foreground'>
          {t('No such dungeon')}
        </CardContent>
      </Card>
    );
  }

  const unit = Math.max(view.w, view.h);
  const r: Record<Layer, number> = {
    structure: unit * 0.0035,
    item: unit * 0.008,
    grace: unit * 0.013,
    boss: unit * 0.013,
    npc: unit * 0.013,
  };

  const isOn = (layer: Layer) => !hiddenLayers.has(layer);
  // Structure is drawn as a blurred "blob" backdrop instead of individual dots:
  // the MSB assets/enemies trace the layout's shape, and at dot size they read as
  // noise. Same data, one layer lower.
  const structurePoints = Arr.filter(points, (p) => p.kind === 'structure');
  const dots = Arr.filter(
    points,
    (p) => p.kind !== 'structure' && isOn(p.kind as Layer),
  );
  const markCount =
    (isOn('structure') ? structurePoints.length : 0) + dots.length;

  const counts: Record<Layer, number> = {
    structure: structurePoints.length,
    item: 0,
    grace: 0,
    boss: 0,
    npc: 0,
  };
  for (const p of points) if (p.kind !== 'structure') counts[p.kind] += 1;

  const toggle = (layer: Layer) =>
    setHiddenLayers((cur) => {
      const next = new Set(cur);
      if (next.has(layer)) next.delete(layer);
      else next.add(layer);
      return next;
    });

  const onWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const k = e.deltaY > 0 ? 1.18 : 1 / 1.18;
    const mx = view.x + ((e.clientX - rect.left) / rect.width) * view.w;
    const my = view.y + ((e.clientY - rect.top) / rect.height) * view.h;
    const w = view.w * k;
    const h = view.h * k;
    setView({
      x: mx - ((mx - view.x) / view.w) * w,
      y: my - ((my - view.y) / view.h) * h,
      w,
      h,
    });
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, view };
  };
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    if (d === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - d.x) / rect.width) * d.view.w;
    const dy = ((e.clientY - d.y) / rect.height) * d.view.h;
    setView({ ...d.view, x: d.view.x - dx, y: d.view.y - dy });
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div className='flex flex-col gap-3'>
      <div className='flex flex-wrap items-start gap-x-3 gap-y-1'>
        <Link
          to='/dungeons'
          className='mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground'
        >
          <ArrowLeftIcon className='size-3.5' />
          {t('All dungeons')}
        </Link>
        <h2 className='text-xl font-semibold tracking-tight'>{dungeon.name}</h2>
        <span className='mt-1 rounded-full border border-border/70 bg-muted/40 px-2 py-0.5 text-[11px] text-muted-foreground'>
          {KIND_ZH.get(dungeon.kind) ?? t('Site')}
        </span>
        {dungeon.region !== '' && (
          <span className='mt-1 text-[11px] text-muted-foreground'>
            {dungeon.region}
          </span>
        )}
      </div>

      <div className='flex flex-wrap gap-1.5'>
        {Arr.map(LAYER_ORDER, (layer) => {
          const on = isOn(layer);
          return (
            <button
              key={layer}
              type='button'
              onClick={() => toggle(layer)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors',
                on
                  ? 'border-border bg-card text-foreground'
                  : 'border-border/50 bg-transparent text-muted-foreground/60',
              )}
            >
              <span
                className='size-2 rounded-full'
                style={{
                  background: LAYER_COLOR[layer],
                  opacity: on ? 1 : 0.35,
                }}
              />
              {t(LAYER_LABEL[layer])}
              <span className='text-muted-foreground/70 tabular-nums'>
                {counts[layer]}
              </span>
            </button>
          );
        })}
        <button
          type='button'
          onClick={() => setView(home)}
          className='ml-auto rounded-full border border-border/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:text-foreground'
        >
          {t('Reset view')}
        </button>
      </div>

      {/* The game's own sub-area names for this block (`Rampart Tower`,
          `Secluded Cell` …), straight from REGIONS — the closest thing to a
          room list the extracted data carries. */}
      {subAreas.length > 0 && (
        <div className='flex flex-wrap items-center gap-1.5'>
          <span className='text-[11px] text-muted-foreground'>
            {t('Named areas')}
          </span>
          {Arr.map(subAreas, (s) => (
            <span
              key={s}
              className='rounded border border-border/50 bg-card/60 px-1.5 py-0.5 text-[11px] text-muted-foreground'
            >
              {s}
            </span>
          ))}
        </div>
      )}

      <div className='relative overflow-hidden rounded-xl border border-border/70 bg-[#0e0c09]'>
        <svg
          viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
          preserveAspectRatio='xMidYMid meet'
          className='block h-[min(68vh,620px)] w-full cursor-grab touch-none active:cursor-grabbing'
          onWheel={onWheel}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <rect
            x={view.x}
            y={view.y}
            width={view.w}
            height={view.h}
            fill='#0e0c09'
          />
          <defs>
            {/*
              The floor is a density field, not a picture: structure props are
              scattered evenly enough that a plain blur reads as fog, so the
              blur is followed by a discrete alpha ramp. That snaps the gradient
              into flat plates with hard edges — rooms and corridors instead of
              soft clouds — and a second, tighter pass paints the rim.
            */}
            <filter
              id='dungeon-floor'
              x='-20%'
              y='-20%'
              width='140%'
              height='140%'
            >
              <feGaussianBlur stdDeviation={unit * 0.03} />
              <feComponentTransfer>
                <feFuncA type='discrete' tableValues='0 0 0.4 0.62' />
              </feComponentTransfer>
            </filter>
            <filter
              id='dungeon-rim'
              x='-20%'
              y='-20%'
              width='140%'
              height='140%'
            >
              <feGaussianBlur stdDeviation={unit * 0.009} />
              <feComponentTransfer>
                <feFuncA type='discrete' tableValues='0 0 0.15 0.55' />
              </feComponentTransfer>
            </filter>
          </defs>
          {isOn('structure') && (
            <>
              <g filter='url(#dungeon-floor)'>
                {Arr.map(structurePoints, (p) => (
                  <circle
                    key={`f:${p.x}:${p.z}`}
                    cx={p.x}
                    cy={p.z}
                    r={unit * 0.024}
                    fill='#8a7a5e'
                  />
                ))}
              </g>
              <g filter='url(#dungeon-rim)'>
                {Arr.map(structurePoints, (p) => (
                  <circle
                    key={`r:${p.x}:${p.z}`}
                    cx={p.x}
                    cy={p.z}
                    r={unit * 0.03}
                    fill='#c9b184'
                  />
                ))}
              </g>
            </>
          )}
          {Arr.map(dots, (p) => {
            const color =
              p.kind === 'item'
                ? PICKUP_GROUP_COLOR[p.group ?? 'other']
                : LAYER_COLOR[p.kind];
            return (
              <circle
                key={`${p.kind}:${p.x}:${p.z}:${p.name ?? ''}`}
                cx={p.x}
                cy={p.z}
                r={r[p.kind]}
                fill={color}
                fillOpacity={0.95}
                stroke='#0e0c09'
                strokeWidth={r[p.kind] * 0.4}
              >
                {p.name !== undefined && <title>{p.name}</title>}
              </circle>
            );
          })}
        </svg>
        <div className='pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-[11px] text-white/80'>
          {Str.replace('{n}', String(markCount))(t('{n} points'))}
        </div>
      </div>

      <p className='text-[11px] leading-relaxed text-muted-foreground'>
        {t(
          'Drawn from the game’s own entity positions in this block — drag to pan, scroll to zoom.',
        )}
      </p>
    </div>
  );
}
