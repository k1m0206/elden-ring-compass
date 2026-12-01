import { Link } from '@tanstack/react-router';
import { Array as Arr, String as Str } from 'effect';
import { SearchIcon } from 'lucide-react';
import { useMemo, useState } from 'react';

import { useT } from '@/lib/i18n/locale';
import { cn } from '@/lib/utils';
import {
  DUNGEONS,
  DUNGEON_KINDS,
  type Dungeon,
  type DungeonKind,
} from '@/lib/vm/dungeons';

import { Card, CardContent } from '../ui/card';

const KIND_ZH = new Map(Arr.map(DUNGEON_KINDS, (k) => [k.kind, k.zh]));

const matches = (d: Dungeon, query: string): boolean => {
  if (query === '') return true;
  const q = Str.toLowerCase(query);
  return (
    Str.includes(q)(Str.toLowerCase(d.name)) ||
    Str.includes(q)(Str.toLowerCase(d.region)) ||
    Str.includes(q)(d.mapId) ||
    Str.includes(query)(KIND_ZH.get(d.kind) ?? '')
  );
};

/**
 * Every dungeon block the install ships, browsable without a save. This is the
 * index the world map can't give you: the Lands Between has one tile pyramid per
 * world, but ~99 catacombs, caves, tunnels and legacy zones each live in their own
 * coordinate frame — see `lib/vm/dungeons.ts` for how each one is named and sized.
 */
export function DungeonIndex() {
  const t = useT();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<DungeonKind | 'all'>('all');

  const list = useMemo(
    () =>
      Arr.filter(
        DUNGEONS,
        (d) => (kind === 'all' || d.kind === kind) && matches(d, query),
      ),
    [kind, query],
  );

  const kindCounts = useMemo(() => {
    const m = new Map<DungeonKind, number>();
    for (const d of DUNGEONS) m.set(d.kind, (m.get(d.kind) ?? 0) + 1);
    return m;
  }, []);

  const chip = (active: boolean) =>
    cn(
      'rounded-full border px-2.5 py-1 text-[11px] transition-colors',
      active
        ? 'border-border bg-card text-foreground'
        : 'border-border/50 text-muted-foreground/70 hover:text-foreground',
    );

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-3'>
        <div className='flex flex-wrap items-center gap-2'>
          <div className='relative'>
            <SearchIcon className='pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground' />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('Search dungeons…')}
              className='h-8 w-56 rounded-lg border border-border/70 bg-card pr-2 pl-8 text-xs outline-none placeholder:text-muted-foreground/70 focus:border-border'
            />
          </div>
          <span className='text-[11px] text-muted-foreground'>
            {list.length} / {DUNGEONS.length}
          </span>
        </div>

        <div className='flex flex-wrap gap-1.5'>
          <button
            type='button'
            onClick={() => setKind('all')}
            className={chip(kind === 'all')}
          >
            {t('All')}{' '}
            <span className='tabular-nums opacity-60'>{DUNGEONS.length}</span>
          </button>
          {Arr.map(
            Arr.filter(DUNGEON_KINDS, (k) => (kindCounts.get(k.kind) ?? 0) > 0),
            (k) => (
              <button
                key={k.kind}
                type='button'
                onClick={() => setKind(k.kind)}
                className={chip(kind === k.kind)}
              >
                {k.zh}{' '}
                <span className='tabular-nums opacity-60'>
                  {kindCounts.get(k.kind) ?? 0}
                </span>
              </button>
            ),
          )}
        </div>
      </div>

      <div className='grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3'>
        {Arr.map(list, (d) => (
          <Link
            key={d.mapId}
            to='/dungeons/$id'
            params={{ id: d.mapId }}
            className='group'
          >
            <Card className='h-full transition-colors group-hover:border-ring/60'>
              <CardContent className='flex h-full flex-col gap-1.5 p-3'>
                <div className='flex items-start justify-between gap-2'>
                  <span className='text-sm leading-snug font-semibold'>
                    {d.name}
                  </span>
                  <span className='mt-0.5 shrink-0 rounded-full border border-border/60 px-1.5 py-0.5 text-[10px] text-muted-foreground'>
                    {KIND_ZH.get(d.kind) ?? t('Site')}
                  </span>
                </div>
                <div className='text-[11px] text-muted-foreground'>
                  {d.region}
                </div>
                <div className='mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-1.5 text-[11px] text-muted-foreground'>
                  <span>
                    <b className='font-semibold text-foreground/80'>
                      {d.graces}
                    </b>{' '}
                    {t('Graces')}
                  </span>
                  <span>
                    <b className='font-semibold text-foreground/80'>
                      {d.bosses}
                    </b>{' '}
                    {t('Bosses')}
                  </span>
                  <span>
                    <b className='font-semibold text-foreground/80'>
                      {d.items}
                    </b>{' '}
                    {t('Pickups')}
                  </span>
                  <span>
                    <b className='font-semibold text-foreground/80'>{d.npcs}</b>{' '}
                    {t('NPCs')}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {list.length === 0 && (
        <p className='py-10 text-center text-sm text-muted-foreground'>
          {t('No dungeon matches that search')}
        </p>
      )}
    </div>
  );
}
