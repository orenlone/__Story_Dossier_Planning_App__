# Content Curator Guide

## Before editing content

1. Read `AGENTS.md`.
2. Complete canon discovery for the subject.
3. Identify the record type and schema.
4. Decide whether the work is `draft`, `canon`, `disputed`, or `deprecated`.
5. Preserve source provenance, high-impact source references, and operator
   instructions.
6. Identify beliefs, rumors, falsehoods, uncertainty, and conditional outcomes
   that must not be promoted as objective facts.

## Adding a new entity

1. Choose the correct record type.
2. Assign a stable ID using the collection and permanent identity.
3. Copy the nearest template.
4. Fill routing fields: title, aliases, summary, collection, keywords, tags,
   locations, dependencies, relationships, source references, and claims when
   needed.
5. Add substantial prose as a linked manuscript when needed.
6. Add asset records rather than only raw file paths.
7. Add an index entry in the same change.
8. Add a location-index entry if the entity is a place.
9. Validate every referenced ID.
10. Keep status `draft` until canon authority is explicit.

## Adding or updating an adventure

1. Read `ADVENTURE_INFORMATION_MODEL.md` and the adventure ingestion protocol.
2. Search titles, aliases, premises, objectives, locations, factions,
   participants, distinctive scenes, and source families before creating an
   identity.
3. Use one stable adventure ID for a seed and its later expansions or rewrites.
4. Keep `status` independent from `development_stage`.
5. Fill searchable play, location, faction, participant, theme, and grouping
   facets without inventing unknown values.
6. Keep substantial DM-facing prose in at most one runnable-adventure
   manuscript.
7. Reference reusable entities and material relationships; do not clone their
   dossiers into the adventure.
8. Keep temporary state and alternate outcomes inside the adventure until a
   durable consequence is approved.
9. Classify every contributing source as origin, duplicate, expansion,
   rewrite, alternate, or conflicting.
10. Apply the development-stage gate and stop for operator review when the
    protected-source, pilot, or canon gate requires it.

## Updating canon

Read all mandatory dependencies, relationships that affect the change,
canonical manuscripts, and open conflicts. Determine whether the proposed edit
is clarification or a continuity change.

For a continuity change:

- preserve the previous claim;
- create or reference a canon decision;
- update every affected record and manuscript;
- update aliases, indexes, and relationships; and
- notify downstream Dev handoffs that cite the superseded revision.

Adventure stage advancement is not a continuity change by itself. Promotion
of an adventure outcome into world state is a continuity change and may require
an event plus coordinated entity/location/relationship updates.

## Writing summaries and keywords

The summary is a routing aid and should explain what the entity is, why it
matters, and its most important context in a few sentences. Keywords should
include likely terms a creator would use when asking about it, including
aliases, role, location, faction, and signature themes.

Adventure routing also includes development stage, kind, intended level,
duration, play modes, major factions, non-participant deity links, actor
participants, and parent/component grouping through `adventure_facets` in the
canon index.

Do not stuff every word from the manuscript into keywords. Search remains a
safety net.

## Choosing dependencies

Add a `canon_dependencies` ID when omitting that record would predictably cause
misinterpretation. Use `related_ids` or relationship records for ordinary
associations. This distinction keeps discovery complete without turning every
task into a full-repository read.

## Location work

Read the location and its ancestors. Update the location index, parent/child
links, connections, residents, factions, map assets, and relevant adventures.
Do not invent a geography layer from an incidental map label.

## Finishing a change

```text
[ ] Record matches its schema.
[ ] Stable ID and filename follow policy.
[ ] Status accurately describes authority.
[ ] Adventure development stage and gate are accurate when applicable.
[ ] Canon index entry is current.
[ ] Location index is current when applicable.
[ ] Dependencies and relationships resolve.
[ ] Manuscripts and assets are linked.
[ ] Source references and ingestion batches are traceable.
[ ] Beliefs, rumors, falsehoods, uncertainty, and conditions remain distinct.
[ ] Open conflicts were checked.
[ ] No intake duplicate or unresolved candidate remains in a completed batch.
[ ] Retrospective reconciliation is complete for an ingestion batch.
[ ] Git LFS covers applicable binaries.
[ ] Final report identifies canon impact and uncertainty.
```
