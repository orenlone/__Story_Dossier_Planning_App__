# Canon Decision: Locked Map Synopses and Backstories

```yaml
decision_id: decision-20261101-veys-dungeon-maps
decided: 2026-11-01
operator: owner
resolves_conflict_ids: []
affected_ids:
  - map.severed-valleys.1a-v3
  - map.severed-valleys.1b-v1
  - map.severed-valleys.1c-v1
  - map.severed-valleys.1d-v1
  - map.severed-valleys.1e-v1
  - map.severed-valleys.1f-v1
  - map.severed-valleys.1g-v1
  - map.severed-valleys.1h-v1
  - location.severed-valleys.veys-dungeon
affected_claim_ids: []
affected_adventure_outcome_ids: []
```

## Decision

The owner approved and locked the eight version-folder synopsis files and the
approved backstories, and authorized ingestion into the Lore Catalog.

The owner's clarification was: "we are locking these .synopsis files and
backstory which all of that data should be the description and information for
the map record."

Each map is an ordinary peer record in the existing YAML model. Its full
synopsis and approved backstory belong on that record. NPCs, locations and
other entities connect through the existing stable IDs and relationships.
There is no primary-record hierarchy and no separately maintained backstory
entity or manuscript for this intake.

Public map titles remain the map ID and version. Historical descriptive
working titles inside the locked synopses are GM source text, not public map
names. The site is **Vey's Dungeon**, replacing the former dwarf-fortress
terminology. The source documents already incorporate that rename in
DungeonDraft commit `496a7e7`.

Preserve the full synopsis and each approved backstory paragraph. Normalize
line endings only. Existing owner corrections control how the sources are
interpreted, without silently rewriting the locked text:

- C05 connects to D and G. There is no direct C-to-H connection.
- G07 has an egress to H01. The source describes a sealed eastern threshold
  opened using Gatebreaker.
- H's old direct C05-to-H01 stair is superseded; retain its source wording as
  historical evidence and do not create that maintained connection.
- The Shroud is protective. It is not a hostile or suffocating entity.
- A party's rescue, liberation, homecoming, loot recovery or other possible
  result remains conditional, rather than an event already played.

Approval locks the supplied map definitions and stories. It does not certify
that unfinished native maps, historical coordinates, exports or runtime
implementations have been completed or verified.

## Reason and intent

Keep the map's information together while preserving the established Catalog
record structure and links to independently meaningful people and places.

## Superseded material

The former site terminology and direct C-to-H route are superseded as stated
above. This ruling does not resolve unrelated existing Catalog conflicts or
promote other draft world records.

## Required updates

Store the eight locked source texts and backstories on the map records, add
supported reusable entities and relationships, update the maintained routing
indexes and browser snapshot, and retain one batch ingestion record.

## Completion

Applied by `ingest-20261101-veys-dungeon-maps`. Schema/display support was
committed as `2eb8805`; the subsequent ingestion commit records the content
and validation outcome.
