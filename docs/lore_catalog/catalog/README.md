# Structured Catalog

The catalog holds one YAML record per entity or maintained adventure, deity,
event, concept, story, encounter, relationship, or asset. Every record must be
indexed in `indexes/canon-index.yaml` and must use the schema for its
`record_type`.

Subfolders organize human navigation; stable IDs carry identity.

One adventure concept receives one adventure record. Repeated seeds,
expansions, and rewrites extend that record's source variants rather than
creating parallel adventure records.

## Current state

The structured catalog contains 693 schema-version-2 records:

| Record type | Count |
| --- | ---: |
| Adventures | 218 |
| Assets | 86 |
| Concepts | 3 |
| Creatures | 44 |
| Deities | 2 |
| Events | 1 |
| Factions | 9 |
| Items | 8 |
| Locations | 168 |
| NPCs | 148 |
| Relationships | 5 |
| Stories | 1 |

All current records are `draft`. Record presence establishes maintained
authoring data, not canon approval. Future ingestion should add or reconcile
records within this structure; it must not redesign record types, schemas, or
directories unless the operator explicitly requests an architecture change.

Deity records represent non-actor cosmological concepts or patrons. They may
be linked from lore, factions, beliefs, and adventures, but they are not NPCs,
creatures, combatants, stat blocks, or scene participants. A manifest avatar,
if ever supported by source material, receives a separate actor record related
to its deity.
