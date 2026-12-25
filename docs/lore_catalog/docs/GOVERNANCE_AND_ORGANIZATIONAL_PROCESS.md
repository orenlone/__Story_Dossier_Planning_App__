# Severed Valleys Lore Catalog Governance and Organizational Process

## Purpose

This document gives a future AI agent, curator, or developer a complete mental
model of how `Severed_Valleys_Lore_Catalog` is governed and organized. It explains what the
repository owns, how information becomes canon, how relevant lore is
discovered, how new material is ingested, and how work moves toward creative
planning and Foundry implementation without creating competing sources of
truth.

This is an explanatory operating guide. The enforceable repository rules are
in [`AGENTS.md`](../AGENTS.md). Detailed procedures linked throughout this
document remain authoritative for their subjects.

## 1. Repository role

`Severed_Valleys_Lore_Catalog` is the authoritative Severed Valleys
world-information library for:

- lore and continuity;
- NPCs and creatures;
- geography and locations;
- factions and relationships;
- stories, adventures, and encounters;
- items and other authored entities;
- maps, portraits, tokens, handouts, icons, audio, video, and source art; and
- provenance, editorial status, conflicts, and canon decisions.

It is not a Foundry module and does not contain a running game. Its current
game, runtime target, publication target, handoff target, and consumer
relationship are `None`, meaning unassigned rather than unsupported.

The catalog and its currently unassigned external relationships have
deliberately different responsibilities:

```text
Severed_Valleys_Lore_Catalog
Canonical authored truth and source assets
             ↓ cited by
Creative handoff workspace: None
Non-canonical brainstorming, Scene design, proposals, and Codex handoffs
             ↓ approved implementation
Runtime/publication target: None
Future assigned runtime implementation and published behavior
```

Information may move forward through review. Runtime exports and Dev proposals
must never silently flow backward and overwrite authoring authority.

## 2. Human authority and AI responsibility

The operator controls product truth. Only the operator may:

- resolve a material continuity conflict;
- choose between incompatible interpretations;
- approve a retcon;
- decide that a disputed claim becomes true; or
- promote material to `canon` when that promotion changes product truth.

An AI agent may organize, structure, compare, validate, cross-reference,
summarize, identify conflicts, and suggest resolutions. It must not convert its
own inference into canon.

Current operator instructions override repository policy. A `do not edit`
instruction also prohibits creating a conflict log or organizational repair;
the agent reports what should be changed instead.

## 3. Authority hierarchy

When sources disagree, use this order:

1. The operator's current instruction.
2. A recorded operator ruling in `docs/logs/canon-decisions/`.
3. A catalog record with status `canon` and its linked canonical manuscripts.
4. Records marked `draft`, `disputed`, or `deprecated`, preserving those
   limitations.
5. A proposal from an assigned creative handoff workspace. The current
   handoff target is `None`.
6. Unprocessed material in `dump/`.

The repository is authoritative as an authoring system, but a file is not
automatically canon because it is stored here. Status and record type still
matter.

## 4. Editorial statuses

Every maintained entity or manuscript uses one of four statuses:

| Status | Operational meaning |
| --- | --- |
| `canon` | Approved current Severed Valleys world truth. |
| `draft` | Maintained work in progress that must not be presented as established truth. |
| `disputed` | Material containing or participating in an unresolved contradiction. |
| `deprecated` | Former material deliberately superseded and retained for history. |

The detailed promotion and revision rules are in
[`EDITORIAL_STATUS.md`](architecture/EDITORIAL_STATUS.md).

## 5. Organizational layers

The repository separates information by function so one representation does
not have to do every job.

### Structured catalog

`catalog/` contains one YAML record per maintained entity, adventure,
encounter, event, concept, story, relationship, or asset. Records provide
stable IDs, status, concise facts, aliases, discovery terms, relationships,
dependencies, manuscript links, asset links, provenance, source references,
epistemic claims, and publication metadata.

Record categories currently include:

```text
npcs
creatures
deities
locations
factions
stories
adventures
encounters
events
concepts
items
relationships
assets
```

### Manuscripts

`manuscripts/` contains prose that is better expressed as writing rather than
database-like fields: backstory, history, dossiers, location descriptions,
one-shots, campaign material, dialogue, and read-aloud text.

Manuscripts use validated front matter with stable IDs, roles, source modes,
subject references, provenance, transformations, and asset/conflict links.
Catalog records link the manuscripts that supply their facts. An adventure may
link one runnable-adventure manuscript; a seed does not require an empty one.

### Binary assets

`assets/` contains media. Metadata about an asset belongs in a YAML asset
record under `catalog/assets/`. This keeps provenance and relationships
searchable without pretending a PNG, map, or audio file is readable structured
data.

### Indexes

`indexes/` contains lightweight routing views. The indexes help an agent find
the relevant records; they do not replace them. Adventure entries add compact
kind, development-stage, level, duration, participant, faction, deity,
play-mode, and grouping facets.

### Schemas and taxonomy

`schemas/` defines valid record, manuscript-front-matter, ingestion-front-
matter, index structure, and controlled vocabulary. Schemas can prove that a
record has the required shape. They cannot decide whether its claims are true
or promote an adventure's editorial status.

### Logs

`docs/logs/` records conflicts, decisions, and major ingestion activity. Logs
are governance evidence, not lore by themselves.

### Intake and exports

`dump/` is an unprocessed queue. `exports/` contains derived output.
Neither is an authoring authority.

The complete content representation is defined in
[`CONTENT_MODEL.md`](architecture/CONTENT_MODEL.md).
Adventure representation is defined in
[`ADVENTURE_INFORMATION_MODEL.md`](architecture/ADVENTURE_INFORMATION_MODEL.md).

## 6. Stable identity

Every catalog record has a stable ID:

```text
<record-type>.<collection-id>.<stable-slug>
```

Examples:

```text
npc.severed-valleys.mara-vale
location.severed-valleys.blackglass-arcade
asset.severed-valleys.mara-vale-token
```

Names, titles, and folders may change. Stable IDs normally do not. References
use IDs rather than names so a rename does not break continuity.

Detailed rules are in
[`IDS_AND_FILENAMES.md`](architecture/IDS_AND_FILENAMES.md).

## 7. Mandatory AI startup process

Before content work, an AI agent reads:

1. `AGENTS.md`;
2. `CATALOG_METADATA.md`;
3. `README.md`;
4. `docs/GOVERNANCE_AND_ORGANIZATIONAL_PROCESS.md`;
5. `docs/architecture/CANON_DISCOVERY_PROTOCOL.md`;
6. `schemas/taxonomy.yaml`; and
7. `indexes/canon-index.yaml`.

It also reads `indexes/location-index.yaml` whenever a task explicitly or
implicitly involves a place, room, dungeon, route, Scene, area, settlement, or
encounter location.

Adventure work also reads
`docs/architecture/ADVENTURE_INFORMATION_MODEL.md`. Adventure ingestion reads
`docs/guides/ADVENTURE_INGESTION_AND_RECONCILIATION_PROTOCOL.md` before source
classification or identity decisions.

This lightweight startup is mandatory. It prevents the agent from deciding
that no lore applies before looking at the repository's routing information.

## 8. How an agent determines what applies

Applicability is discovered mechanically rather than remembered.

### Build a task signature

Extract names, aliases, IDs, places, collections, factions, time periods,
events, creatures, items, adventures, themes, and requested consequences.

### Match the routing index

Compare the signature to each index entry's:

```text
ID
title
aliases
record type
collection IDs
location IDs
keywords
tags
summary
```

### Search the sources

Search `catalog/` and `manuscripts/` for exact names, aliases, stable IDs, and
distinctive phrases. This catches relevant records missing from or poorly
described by the index.

### Expand explicit context

After a match, read:

- every `canon_dependencies` record;
- relationship records involving the selected IDs when the relationship can
  affect the task;
- linked canonical manuscripts;
- relevant asset records;
- location ancestry and affected contained or connected places; and
- open continuity conflicts involving the selected IDs or aliases.

Repeat until no new mandatory dependency is found. This produces a bounded
relevance closure: complete enough to prevent canon drift without reading the
entire repository for every task.

The complete algorithm is in
[`CANON_DISCOVERY_PROTOCOL.md`](architecture/CANON_DISCOVERY_PROTOCOL.md).

## 9. Dependencies and relationships

`canon_dependencies` and `related_ids` are intentionally different.

- `canon_dependencies` means another record must always be read to interpret
  this record safely.
- `related_ids` means a useful association exists, but whether it must be read
  depends on the task.
- A relationship record is used when an association has its own meaning,
  chronology, secrecy, point of view, epistemic status, or editorial status.

For example, an NPC knowing a faction is ordinary related context. An NPC's
secret membership in that faction may require a relationship record because
it has chronology, visibility, motive, and story consequences.

See
[`RELATIONSHIPS_AND_REFERENCES.md`](architecture/RELATIONSHIPS_AND_REFERENCES.md).

## 10. Location awareness

Location work receives additional context because geography propagates.

An agent reads the selected place and every ancestor. It reads children,
contained places, or connections when the requested event changes access,
ownership, travel, hazards, politics, weather, encounter placement, or another
condition that can cross those boundaries.

A map label is not automatically a location. Biome is metadata rather than a
geography level. Authoring IDs remain distinct from future Foundry Scene IDs
and UUIDs.

See [`LOCATION_AWARENESS.md`](architecture/LOCATION_AWARENESS.md).

## 11. Intake process

New unorganized material enters through:

```text
dump/YYYY-MM-DD-short-batch-name/
```

The processing sequence is:

1. Inventory every file and preserve its original name.
2. Calculate SHA-256 checksums.
3. Search for exact and semantic duplicates, source families, and related
   canon.
4. Inspect the actual contents, including required visual inspection.
5. Classify each item as structured record, manuscript, asset, duplicate,
   unsupported file, or unresolved material.
6. Resolve candidate entity and adventure identities before assigning stable
   IDs.
7. Assign stable IDs and final paths.
8. Move originals to their canonical destinations when movement is authorized,
   preserving source mode and transformations.
9. Create or update records, manuscripts, relationships, events, concepts,
   asset metadata, claims, source references, and location data.
10. Update indexes in the same change.
11. Create an ingestion record preserving every outcome and identity decision.
12. Revisit earlier draft extraction when later evidence changes context.
13. Validate schemas, references, paths, indexes, source coverage, and Git LFS
    behavior.
14. Confirm that no processed payload remains in the intake queue.

The queue becomes empty after successful processing. Unresolved files remain
because their batch is still open; they are not moved somewhere misleading
just to make the folder look clear.

See
[`DUMP_AND_INGESTION_WORKFLOW.md`](guides/DUMP_AND_INGESTION_WORKFLOW.md).
Adventure-bearing batches also follow
[`ADVENTURE_INGESTION_AND_RECONCILIATION_PROTOCOL.md`](guides/ADVENTURE_INGESTION_AND_RECONCILIATION_PROTOCOL.md).

## 12. Creating a new record

An AI or curator:

1. completes canon discovery;
2. chooses the correct record type and schema;
3. assigns a stable ID;
4. copies the closest template;
5. fills discovery metadata, dependencies, relationships, source references,
   claims when needed, provenance, and assets;
6. creates or links substantial prose in `manuscripts/`;
7. creates asset records for maintained media;
8. adds the record to `indexes/canon-index.yaml`;
9. adds locations to `indexes/location-index.yaml`; and
10. validates all referenced IDs.

The default status is `draft`. A new record does not become canon merely
because its schema is valid or its prose is polished.

An adventure also receives an independent `development_stage`. Stage changes
follow `ADVENTURE_INFORMATION_MODEL.md`; `runnable` and `publication-ready` do
not imply `canon`.

See [`CONTENT_CURATOR_GUIDE.md`](guides/CONTENT_CURATOR_GUIDE.md).

## 13. Index integrity

Every catalog record has exactly one canon-index entry. Every location also has
one location-index entry. A record, index entry, relationship, manuscript, and
asset reference are updated together when a change affects them.

If an agent finds an unindexed record, it must read it rather than ignore it.
When editing is authorized, the index defect is repaired as part of the task.

Indexes contain concise routing information. They must not become a second
copy of the complete lore.

Adventure index facets are updated when kind, development stage, play profile,
major factions/participants, or parent/component grouping changes.

## 14. Conflict handling

An AI must never average or silently reconcile contradictory sources.

An attributed rumor, false belief, deception, uncertain inference, or
conditional outcome is not automatically a continuity conflict. Preserve its
epistemic status. Use `disputed` and a conflict record when repository evidence
or authority actually conflicts about what should be maintained as truth.

When a conflict appears:

1. Preserve both claims.
2. Identify every affected record and manuscript.
3. Explain story, location, relationship, asset, and implementation
   consequences.
4. Create a continuity-conflict report from the template when edits are
   authorized.
5. Mark possible resolutions as suggestions.
6. Alert the operator.
7. Wait for a ruling before rewriting canon.

The operator ruling is recorded under `docs/logs/canon-decisions/`. The ruling
then authorizes a coordinated update to records, manuscripts, indexes,
relationships, proposals, and publication handoffs.

## 15. Asset governance

Binary media is preserved with its provenance. An asset record identifies its
source, ownership or license, checksum, transformations, relationships, and
publication restrictions.

Large maps, audio, video, and editable source art use Git LFS. Small web-ready
portraits, tokens, handouts, and icons normally use standard Git unless their
size requires individual LFS treatment.

An agent must not overwrite a source master with a derivative, delete a
reusable icon because one record stops using it, or transform production media
without authorization.

See [`ASSET_POLICY.md`](architecture/ASSET_POLICY.md).

## 16. Creative and implementation handoff

The current creative handoff target is `None`. When a workspace is assigned,
it reads this repository before using or extending lore. A substantial
blueprint or Codex handoff includes:

```text
Canon context used
- Severed_Valleys_Lore_Catalog commit
- canonical record IDs
- canonical manuscripts
- open conflict IDs
- draft/disputed sources considered
- proposed additions or uncovered areas
```

This makes the creative premise reproducible and allows later work to detect
whether canon changed after the proposal was written.

Approval of a blueprint does not automatically make its invented lore canon.
Canon promotion remains a separate content decision.

## 17. Publication boundary

The current publication target is `None`. Approved content may later be
transformed for an assigned Foundry module or compatible content target. That
process may create Actors, Items, Scenes, Journals, Playlists, or other Foundry
Documents.

Publication rules:

- source records and assets remain authoritative here;
- generated exports are derived;
- Foundry document IDs do not replace stable authoring IDs;
- runtime changes do not silently rewrite canon;
- publication mappings must remain traceable; and
- LevelDB packs are never hand-edited as a substitute for a supported
  publication process.

An adventure does not require a permanent Foundry-spec manuscript. Publisher
and Foundry snapshots are derived from the adventure record, runnable
manuscript, reusable world records, relationships, events, concepts, and
assets.

## 18. Validation and completion

A meaningful content change is complete only when the relevant checks pass:

```text
[ ] Schema and YAML structure are valid.
[ ] Stable ID and filename follow policy.
[ ] Editorial status is accurate.
[ ] Adventure development stage and gate are accurate when applicable.
[ ] Canon index entry is current.
[ ] Location index entry is current when applicable.
[ ] Dependencies and relationship IDs resolve.
[ ] Event, concept, manuscript, and asset references resolve.
[ ] Manuscript and ingestion front matter are valid.
[ ] Source references distinguish direct, inferred, aggregated, and operator
    evidence where consequential.
[ ] Belief, rumor, falsehood, uncertainty, and conditions were not promoted as
    objective fact.
[ ] Open conflicts were checked and reported.
[ ] Intake outcomes, source families, candidate identities, checksums, and
    retrospective reconciliation are recorded.
[ ] No processed payload remains in dump/.
[ ] Applicable binaries use Git LFS.
[ ] The final report states canon impact and uncertainty.
```

Schema validity proves structure, not truth. Git cleanliness proves source
control state, not canon correctness. Both are necessary evidence at different
layers.

## 19. Git and destructive-change governance

Agents do not initialize Git, change remotes, stage, commit, or push unless the
operator explicitly requests it. They do not use destructive Git commands.

Production assets, unresolved intake, and source provenance are preserved.
Moves and transformations are recorded. Deletion, irreversible conversion,
and canon replacement require explicit scope and authority.

## 20. Common failure modes

Avoid these errors:

- assuming everything in the repository is canon;
- treating a Dev proposal as established lore;
- deciding relevance from filenames alone;
- skipping the canon index because a task appears small;
- reading only one NPC without its mandatory dependencies or relationships;
- changing a location without checking ancestry and affected connections;
- creating an entity without updating the index;
- using display names as stable references;
- duplicating a dossier across stories instead of linking its ID;
- emptying intake by hiding unresolved files elsewhere;
- choosing between contradictory sources without the operator;
- treating generated exports as authoring truth;
- overwriting source art with a delivery derivative; and
- claiming canon consistency without listing the canon context used.

## 21. Fast operating summary

```text
Read governance and routing indexes
→ discover applicable canon through metadata and search
→ expand explicit dependencies, relationships, geography, sources, and conflicts
→ classify the requested work and its authority
→ reconcile identities and source variants before creating duplicates
→ edit the structured record, manuscript, claims, source references, asset
  metadata, and indexes together
→ revisit affected drafts and validate structure, references, provenance,
  source coverage, and continuity
→ record conflicts and wait for operator rulings when needed
→ declare the canon context used
→ publish forward only through a controlled handoff when a target is assigned
```

The governing principle is simple: creativity may grow freely in an assigned
creative workspace, while this repository keeps the Severed Valleys world
coherent, traceable, searchable, and recoverable. A `None` assignment preserves
the relationship for future use without inventing a current target.
