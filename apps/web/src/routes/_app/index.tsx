import { createFileRoute } from '@tanstack/react-router';
import { Schema } from 'effect';

import { MapSection } from '@/components/sections/map-section';

const SearchSchema = Schema.Struct({
  /**
   * Deep link into a specific pin, written by the tables' / quest steps' "view on
   * the map" buttons: `event:<flag>` for a grace or boss, `item:<type>:<id>` for
   * an item pickup. The map pins it, flies to it, then drops the param.
   */
  focus: Schema.optional(Schema.String),
});

export const Route = createFileRoute('/_app/')({
  validateSearch: Schema.toStandardSchemaV1(SearchSchema),
  component: MapPage,
});

function MapPage() {
  const { focus } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <MapSection
      embedded
      focus={focus}
      onFocusConsumed={() => {
        void navigate({ search: {}, replace: true });
      }}
    />
  );
}
