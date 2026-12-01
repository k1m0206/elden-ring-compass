import { createFileRoute } from '@tanstack/react-router';

import { DungeonView } from '@/components/sections/dungeon-view';

export const Route = createFileRoute('/_app/dungeons/$id')({
  component: DungeonPage,
});

function DungeonPage() {
  const { id } = Route.useParams();
  return <DungeonView mapId={id} />;
}
