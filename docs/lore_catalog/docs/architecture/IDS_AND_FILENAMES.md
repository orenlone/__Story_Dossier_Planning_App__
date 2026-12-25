# Stable IDs and Filenames

## Record IDs

Use this form:

```text
<record-type>.<collection-id>.<stable-slug>
```

Examples:

```text
npc.severed-valleys.mara-vale
location.severed-valleys.blackglass-arcade
faction.severed-valleys.ash-court
adventure.severed-valleys.example-adventure
event.severed-valleys.example-event
concept.severed-valleys.example-concept
deity.severed-valleys.example-patron
asset.severed-valleys.mara-vale-token
relationship.severed-valleys.mara-vale-member-of-ash-court
```

Rules:

- lowercase ASCII;
- exactly three dot-separated segments;
- kebab-case within each segment;
- stable after publication;
- record type must match the schema and catalog folder;
- collection identifies the authored continuity grouping, not a filesystem
  implementation detail; and
- never substitute a Foundry document ID or mutable display title.

If a display name changes, retain the stable ID and add the old name to
`aliases`. Change an ID only when it was incorrect before publication or when
the operator explicitly approves a migration.

## Manuscript IDs

Use:

```text
manuscript.<collection-id>.<stable-slug>
```

The file should use `<stable-slug>.md`. A manuscript may cover several
subjects; list their record IDs in `subject_ids`.

## Adventure identity and local structure IDs

One adventure concept retains one stable adventure ID across seed, outline,
expansion, rewrite, runnable manuscript, playtest, and publication stages. A
source title change becomes an alias. Source variants do not receive separate
adventure IDs unless the resulting adventure is materially distinct and
independently runnable or the operator directs separation.

Acts, scenes, revelations, branches, and outcomes use kebab-case local IDs
inside the adventure record, such as `arrival`, `forest-search`, or
`countess-banished`. Local IDs remain stable within that adventure but are not
global catalog IDs and are not Foundry document IDs.

## Ingestion batch IDs

Use:

```text
ingest-YYYYMMDD-<batch-slug>
```

The matching filename is `ingest-YYYYMMDD-<batch-slug>.md`. Records,
manuscripts, and source references may cite the batch ID for provenance.

## Filenames

- YAML entity records: `<stable-slug>.yaml`
- Markdown manuscripts: `<stable-slug>.md`
- binary assets: descriptive lowercase kebab-case with extension
- continuity conflicts: `conflict-YYYYMMDD-<stable-slug>.md`
- canon decisions: `decision-YYYYMMDD-<stable-slug>.md`
- ingestion records: `ingest-YYYYMMDD-<batch-slug>.md`

File paths may change as organization improves. Stable IDs should not.

## Catalog folders

Use these maintained type folders:

| Record type | Folder |
| --- | --- |
| `npc` | `catalog/npcs/` |
| `creature` | `catalog/creatures/` |
| `deity` | `catalog/deities/` |
| `location` | `catalog/locations/` |
| `faction` | `catalog/factions/` |
| `story` | `catalog/stories/` |
| `adventure` | `catalog/adventures/` |
| `encounter` | `catalog/encounters/` |
| `event` | `catalog/events/` |
| `concept` | `catalog/concepts/` |
| `item` | `catalog/items/` |
| `asset` | `catalog/assets/` |
| `relationship` | `catalog/relationships/` |

The stable ID's first segment, `record_type`, schema, and first folder below
`catalog/` must agree. Records may be nested farther by collection or another
documented navigation need; identity continues to come from the stable ID.

## Duplicate names

Two records may share a display name, but IDs must remain unique. Add a stable
distinguishing slug based on identity rather than a temporary filename counter.
Use aliases and relationship metadata to explain the overlap.
