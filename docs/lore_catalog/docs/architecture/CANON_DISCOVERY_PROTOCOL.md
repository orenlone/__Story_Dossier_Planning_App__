# Canon Discovery Protocol

## Purpose

This protocol answers a difficult operational question: how can a reader know
which lore is relevant without rereading the entire repository or trusting
memory?

The answer is a deterministic routing system. Every task starts with small
indexes, expands through explicit dependencies and relationships, and uses a
repository search as a safety net. Relevance is discovered from maintained
metadata and stable IDs, not guessed from a filename.

## Sources of authority

Authority is evaluated in this order:

1. An operator instruction for the current task.
2. A recorded canon decision under `docs/logs/canon-decisions/`.
3. A `canon` catalog record and its linked canonical manuscript.
4. A `draft`, `disputed`, or `deprecated` record, with that status preserved.
5. A proposal from an assigned creative handoff workspace, which remains
   non-canonical. The current handoff target is `None`.
6. Unprocessed intake material, which is evidence awaiting classification.

An index is a routing aid. It does not override the record it points to.

## The discovery sequence

### Step 1: Load the routing layer

Always read:

- `schemas/taxonomy.yaml`;
- `indexes/canon-index.yaml`; and
- `indexes/location-index.yaml` for anything spatial.

This creates a current inventory of record types, collections, statuses,
aliases, summaries, and declared relationships before the reader decides what
appears relevant.

### Step 2: Build a scope signature

Extract a scope signature from the assignment:

```text
named entities
aliases or titles
stable IDs
location or implied setting
collection/campaign/adventure
time period or event
faction or allegiance
creatures and items
requested change or creative consequence
themes and keywords
```

Implied scope counts. A request to design a room inside a named dungeon is also
a location task. A proposal involving an NPC's betrayal is also a faction,
relationship, knowledge, and chronology task.

### Step 3: Match the indexes

Compare the signature to these fields on every index entry:

```yaml
id:
title:
aliases:
record_type:
status:
collection_ids:
location_ids:
area_ids:
keywords:
tags:
summary:
adventure_facets:
```

Exact stable IDs and aliases are strong matches. Collection, location,
keyword, and summary matches establish candidate context.

### Step 4: Search the sources

Indexes can become stale. Search both structured records and manuscripts for:

- exact names;
- aliases;
- stable IDs;
- distinctive phrases from the request; and
- closely related collection and location terms.

Example PowerShell commands:

```powershell
rg -n -i --glob "*.yaml" --glob "*.yml" --glob "*.md" \
  "Mara Vale|npc\.severed-valleys\.mara-vale" catalog manuscripts
```

If search finds a record missing from the index, read it and repair the index
when changes are authorized.

### Step 5: Expand required context

For every matched record:

1. Read every `canon_dependencies` record.
2. Read relationship records that contain the selected ID.
3. Read linked entities when the relationship affects the task.
4. Read canonical manuscripts named in `source_manuscripts`.
5. Read asset records when visual identity or map evidence matters.
6. Search open continuity conflicts for the IDs and aliases.
7. Read consequential structured claims and their source references when truth,
   belief, rumor, uncertainty, condition, or source interpretation matters.

`canon_dependencies` are explicit declarations by content curators that two
records cannot be interpreted safely in isolation. They are always read.

### Step 6: Expand location context

For each relevant place:

1. read each Area in `area_ids` and the exact location record;
2. follow `parent_location_id` to the root;
3. read `contained_location_ids` or `child_location_ids` when the task affects
   the whole place or places something inside it;
4. read `connected_location_ids` for travel, routes, borders, access, pursuit,
   influence, or spillover effects;
5. read associated faction, resident, encounter, and event records when those
   relationships affect the request; and
6. compare map asset records and spatial notes when placement matters.

Do not convert every map label into a location. A location requires an
approved record and stable ID.

### Adventure context

For an adventure task, also read:

1. the complete adventure record and its `runnable_manuscript_id` when set;
2. parent and component adventures relevant to the requested scope;
3. referenced NPC, creature, deity, faction, item, encounter, event, and concept
   records that affect play or continuity;
4. source variants when identity, provenance, or development history matters;
5. revelations, outcomes, and claims whose epistemic status affects the task;
   and
6. the Adventure Information Model and Adventure Ingestion and Reconciliation
   Protocol when extracting or restructuring source adventures.

Development stage is a routing facet, not canon authority. A `runnable` draft
and a canon `seed` must retain both labels during discovery.

### Step 7: Close the dependency graph

Repeat dependency and relationship expansion until no new mandatory record is
added. This is not an endless semantic crawl: only explicit dependencies,
relevant relationships, required location context, referenced sources, and
open conflicts expand the set.

### Step 8: Declare the context used

A substantial output includes:

```text
Canon context used
- Catalog repository revision:
- Canonical record IDs:
- Canonical manuscripts:
- Open conflict IDs:
- Draft/disputed sources considered:
- Proposed additions or uncovered areas:
```

This makes later review and re-education fast.

## What to do when nothing matches

An empty match does not prove creative freedom until the repository search has
also completed.

After index and search checks:

- describe the gap;
- mark new material as a proposal in an assigned creative workspace, when one
  exists, or as `draft` here;
- identify what existing collection and location it might connect to;
- do not invent canonical history to make the proposal look finished; and
- ask for an operator ruling only when the choice materially changes canon.

## What to do when sources conflict

Do not average, merge, or choose the version that appears most detailed. Log:

- each exact claim;
- the records and manuscripts involved;
- affected IDs;
- consequences of each interpretation; and
- suggested resolutions clearly labeled as suggestions.

The operator's decision creates the authority to reconcile the records.

## Maintaining the routing system

Every content change must keep routing current:

- add or update the canon index entry;
- add or update the location index entry when applicable;
- add stable dependency and relationship IDs;
- update aliases when titles change;
- update adventure facets when kind, development stage, level, duration,
  factions, participants, or grouping changes;
- update open conflict references; and
- validate that all indexed paths exist.

The system only works when indexes are treated as part of the content change,
not optional documentation added later.
