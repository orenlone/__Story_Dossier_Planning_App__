# Severed Valleys Lore Catalog Content Model

## Three representations

Severed Valleys content uses three complementary representations:

1. **Catalog records** provide stable IDs, exact facts, relationships,
   discovery metadata, and publication fields.
2. **Manuscripts** provide substantial prose: backstory, lore, adventures,
   dialogue, read-aloud text, and narrative explanations.
3. **Assets** provide binary media. Asset catalog records describe provenance,
   intended use, and relationships without attempting to store binary data in
   YAML.

No representation should become a disconnected duplicate of another.

## Catalog records

Each maintained entity, deity, adventure, encounter, event, concept, story,
relationship, or asset has one primary YAML record under
`catalog/<record-type>/`. Common fields include:

```yaml
schema_version: 2
id: npc.severed-valleys.example-name
record_type: npc
title: Example Name
aliases: []
status: draft
summary: Brief routing summary.
collection_ids:
  - severed-valleys
location_ids: []
area_ids: []
keywords: []
tags: []
canon_dependencies: []
related_ids: []
source_manuscripts: []
asset_ids: []
conflict_ids: []
source_references: []
claims: []
provenance: {}
publication: {}
notes: ""
```

Record-specific schemas add fields for identity, geography, chronology,
membership, mechanics, or publication.

`location_ids` links exact settlements, buildings, landmarks, dungeons, and
other places. `area_ids` is the broad geographic routing layer used to find
everything associated with an Agromancy Games Area. A record may name more
than one Area. An empty list means the maintained evidence does not yet place
the record in an Area; it does not authorize inventing one.

## Map information

Map records are peers of other catalog records. Their approved backstory and
complete synopsis belong directly in `map_data.backstory` and
`map_data.synopsis`. Use the `map` tag for discovery. Link NPCs, locations and
other records through the existing stable-ID fields and relationships; this
does not introduce a primary-record hierarchy or a separate backstory entity.
Preserve locked wording and identify established source corrections in the
record's notes and the relevant canon decision.

## Adventure records

One adventure concept has one stable adventure record. Seeds, outlines,
developed drafts, runnable adventures, campaign chapters, and campaigns use the
same record type; `development_stage` describes completeness independently of
editorial `status`.

Repeated sources, rewrites, and expansions extend the same identity through
source variants and provenance. A substantial runnable adventure may link one
DM-facing manuscript. Reusable world entities remain separate records and are
referenced by stable ID. See
[`ADVENTURE_INFORMATION_MODEL.md`](ADVENTURE_INFORMATION_MODEL.md).

## Events, concepts, and stories

`event` records represent chronologically material occurrences with
participants, locations, causes, consequences, and temporal certainty.
Conditional adventure outcomes are not events until accepted as having
occurred.

`concept` records represent reusable non-entity lore such as cosmology,
metaphysical laws, cultural practices, doctrines, terminology, historical
topics, and world rules.

`story` records represent narrative threads, historical accounts, legends,
myths, prophecies, and campaign arcs. They reference events and concepts rather
than becoming a miscellaneous container for uncategorized facts.

## Deities and non-actor patrons

`deity` records represent cosmological concepts or patrons that must be
searchable and cross-referenceable without being treated as gameplay actors.
A deity may be associated with concepts, factions, locations, beliefs, lore,
and adventures. It is not an NPC, creature, combatant, stat block, or scene
participant.

`direct_play_presence` records the supported presentation boundary. It does
not authorize placing the deity in an actor list. If source material later
establishes a manifest avatar, incarnation, or encounter-facing body, create a
separate NPC or creature record and relate that actor to the deity.

## Manuscripts

Use Markdown when content is best read as prose. Each maintained manuscript
begins with YAML front matter containing at least:

```yaml
---
schema_version: 2
id: manuscript.severed-valleys.example-history
title: Example History
status: draft
visibility: gm-only
manuscript_role: maintained-lore
source_mode: maintained-prose
collection_ids:
  - severed-valleys
subject_ids:
  - location.severed-valleys.example-place
adventure_id: null
canon_dependencies: []
conflict_ids: []
asset_ids: []
source_paths: []
ingestion_batch_ids: []
source_references: []
transformations: []
---
```

A catalog record links every manuscript that supplies facts about it. The
catalog record should summarize important structured facts so agents can route
correctly, but it does not need to duplicate the manuscript's full prose.

When structured facts and prose appear to conflict, log the conflict. Do not
silently assume one was intended to supersede the other.

Manuscript `source_mode` states whether the body is an original source,
content-preserving normalization, editorial synthesis, maintained prose, or
operator-authored material. A source transformation is recorded rather than
hidden.

## Claims and source references

Editorial `status` governs record authority. A structured claim's
`epistemic_status` distinguishes objective fact, attributed belief, rumor,
known falsehood, uncertainty, condition, and alternate outcome. Use claim
objects only when that distinction is consequential; do not fragment ordinary
unambiguous prose into sentence records.

Record-wide provenance identifies the source set and ingestion batches.
Lightweight `source_references` identify a source path, useful locator,
evidence kind, and notes for high-impact or ambiguous fields. Evidence kinds
are direct, inferred, aggregated, and operator ruling.

## Assets and asset records

Binary files live under `assets/`. Their metadata records live under
`catalog/assets/` and identify:

- stable asset ID;
- file path and media type;
- title and description;
- provenance and licensing notes;
- source/master relationship;
- allowed transformations;
- entities and manuscripts that use the asset; and
- publication targets.

Deleting a button, NPC, or manuscript does not automatically authorize
deleting its reusable asset.

## Relationships

Simple links may appear on an entity record. Material multi-entity facts use a
relationship record under `catalog/relationships/`, especially when a
relationship has its own status, history, secrecy, point of view, or time
range.

Examples include:

- member-of relations;
- family;
- allegiance;
- rivalry;
- ownership;
- residence;
- knowledge;
- causation;
- travel connection;
- appearance in an adventure; and
- chronological participation in an event.

## Canon dependencies versus related IDs

`canon_dependencies` means the target record must always be read to interpret
this record safely. Use it for identity, chronology, geography, or continuity
that cannot be separated.

`related_ids` records discoverable context that may or may not affect a given
task. The canon-discovery protocol determines whether the relationship must be
loaded.

Do not put every known entity into `canon_dependencies`; that would recreate a
mandatory full-repository read.

## Derived output

Indexes and Foundry exports are derived views. Catalog records, approved
manuscripts, and canonical assets remain the authoring authority. A publication
tool must never make its generated output the only copy of a content decision.
