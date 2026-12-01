import { Link, useLocation } from '@tanstack/react-router';
import { Array as Arr, String as Str } from 'effect';
import {
  LandmarkIcon,
  ListChecksIcon,
  MapIcon,
  MenuIcon,
  SkullIcon,
} from 'lucide-react';

import { useT } from '@/lib/i18n/locale';
import { cn } from '@/lib/utils';

import { useSidebar } from '../ui/sidebar';

/**
 * Mobile-only bottom nav, in the idiom of the reference tracker: four section
 * shortcuts plus a "menu" slot that opens the full sidebar sheet. The desktop
 * sidebar and this bar share the same routes, so nothing is reachable from only
 * one of them. Hidden from `md` up, where the sidebar is always visible.
 */
const TABS = [
  { to: '/', label: 'Map', icon: MapIcon, exact: true },
  { to: '/dungeons', label: 'Dungeons', icon: LandmarkIcon, exact: false },
  { to: '/bosses', label: 'Bosses', icon: SkullIcon, exact: false },
  { to: '/quests', label: 'Quests', icon: ListChecksIcon, exact: false },
] as const;

const isActive = (pathname: string, to: string, exact: boolean): boolean =>
  exact
    ? pathname === to
    : pathname === to || Str.startsWith(`${to}/`)(pathname);

export function MobileTabBar() {
  const t = useT();
  const pathname = useLocation({ select: (l) => l.pathname });
  const { setOpenMobile, openMobile } = useSidebar();

  return (
    <nav className='fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden'>
      {Arr.map(TABS, (tab) => {
        const Icon = tab.icon;
        const active = isActive(pathname, tab.to, tab.exact);
        return (
          <Link
            key={tab.to}
            to={tab.to}
            className={cn(
              'flex flex-col items-center gap-0.5 py-2 text-[10px] transition-colors',
              active ? 'text-foreground' : 'text-muted-foreground',
            )}
          >
            <Icon className={cn('size-[18px]', active && 'text-primary')} />
            {t(tab.label)}
          </Link>
        );
      })}
      <button
        type='button'
        onClick={() => setOpenMobile(!openMobile)}
        className='flex flex-col items-center gap-0.5 py-2 text-[10px] text-muted-foreground'
      >
        <MenuIcon className='size-[18px]' />
        {t('Menu')}
      </button>
    </nav>
  );
}
