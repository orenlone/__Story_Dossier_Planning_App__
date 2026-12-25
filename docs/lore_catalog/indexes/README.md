# Canon Routing Indexes

`canon-index.yaml` routes readers to every catalog record.
`location-index.yaml` provides a lightweight geography and spatial routing
view. Generated indexes may be placed under `generated/`, but generated output
never replaces the maintained source records.

Every catalog change updates its index entry in the same change.

Adventure entries include compact `adventure_facets` for kind, development
stage, level, duration, play modes, factions, non-participant deity links,
participants, and campaign grouping. Non-adventure entries set
`adventure_facets` to `null`. Index shape
is defined by `schemas/canon-index.schema.json`; location-index shape is
defined by `schemas/location-index.schema.json`.

## Current state

`canon-index.yaml` contains exactly one routing entry for each of the 693
catalog records. Despite its historical name, it routes records of every
editorial status; the entry's `status` field determines whether material is
canon, draft, disputed, or deprecated. All current entries are `draft`.

`location-index.yaml` contains exactly one entry for each of the 168 location
records, including complete ancestry required by the current location model.
