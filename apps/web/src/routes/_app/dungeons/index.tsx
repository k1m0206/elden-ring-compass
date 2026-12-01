import { createFileRoute } from '@tanstack/react-router';

import { DungeonIndex } from '@/components/sections/dungeon-index';

export const Route = createFileRoute('/_app/dungeons/')({
  component: DungeonsPage,
});

function DungeonsPage() {
  return <DungeonIndex />;
}
