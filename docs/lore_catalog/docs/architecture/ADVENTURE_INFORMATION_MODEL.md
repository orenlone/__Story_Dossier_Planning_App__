# Adventure Information Model

## Purpose and authority

This document defines the authoritative Severed Valleys information model for
adventure concepts, runnable adventures, campaign components, and campaigns.
It is subordinate to `AGENTS.md`, repository governance, operator rulings,
schemas, and taxonomy. It specializes the general content model; it does not
replace it.

The model serves four uses from the same maintained information:

1. lore extraction and continuity management;
2. searchable adventure discovery and grouping;
3. concise, scannable DM-facing publication; and
4. later Foundry VTT or other derived implementation.

The model does not require a separate lore dossier, DM document, and Foundry
specification for every adventure.

## One logical adventure

An adventure is one logical catalog object with complementary representations:

```text
one catalog/adventures/<slug>.yaml record
  -> zero or one maintained runnable-adventure manuscript
  -> references to reusable world records and material relationships
  -> references to maps, art, handouts, audio, and other asset records
  -> reproducible publication and Foundry snapshots
```

The YAML record is the structured identity, routing, continuity, and run-data
authority. A linked manuscript contains substantial prose and the DM-facing
presentation when the adventure is developed enough to need one. Assets remain
separate reusable sources. Generated documents and Foundry data are derived
outputs, never additional lore authorities.

A seed may have only an adventure record. Do not create an empty manuscript
solely to make every adventure have the same number of files.

## Adventure identity

One adventure concept receives one stable adventure ID. Repeated mentions,
renamed versions, rewrites, and later expansions normally retain that ID.

Create a separate adventure only when the play premise is materially distinct.
Relevant distinctions include a different primary objective, substantially
different situation, independently runnable structure, or incompatible
outcome. Shared location, antagonist, hook, or title alone does not prove that
two sources describe the same adventure.

When identity is unresolved, preserve a candidate match in the ingestion
record. Do not create duplicate catalog records to avoid making the decision.
Do not merge on title similarity alone.

## Editorial status versus development stage

Editorial status and adventure development stage answer different questions.

`status` answers whether the record's maintained assertions have operator
authority:

- `draft`
- `canon`
- `disputed`
- `deprecated`

`development_stage` answers how usable the adventure is:

- `seed` — a premise or opportunity without an ordered run structure;
- `outline` — a recognizable sequence exists but important run information is
  absent;
- `developed-draft` — most play content exists but the adventure has not met
  the runnable gate;
- `runnable` — a DM can prepare and conduct the adventure from maintained
  information;
- `playtested` — run evidence has been reviewed and incorporated;
- `publication-ready` — content and referenced assets meet the approved
  delivery standard.

A canon seed is possible: its premise may be approved even though it is not a
finished product. A draft adventure may be publication-ready in layout but
still lack canon approval. Never use one field as a substitute for the other.

## Adventure kind and grouping

`adventure_kind` describes scope:

- `one-shot`
- `multi-session`
- `campaign-chapter`
- `campaign`

A campaign is an adventure record whose `component_adventure_ids` identify its
ordered or grouped components. A campaign chapter may identify a
`parent_adventure_id`. Do not duplicate a component's full structure inside the
campaign record.

`collection_ids` are the maintained mechanism for cross-cutting editorial or
product groupings. The primary `severed-valleys` collection remains on all
world records. Additional operator-approved collection definitions may group a
campaign, regional line, product, or bundle. Collection membership does not
change canon authority.

## Required structured concerns

Every adventure record contains the following concern groups, even when some
arrays are empty.

### Identity and pitch

- adventure kind;
- development stage;
- concise premise;
- content warnings; and
- themes and search terms through common routing fields.

### Play profile

- minimum and maximum intended level when assigned;
- minimum and maximum party size when assigned;
- estimated minimum and maximum hours;
- expected session range; and
- controlled play modes.

Numbers may be `null` while unknown. Unknown values must not be invented to
make a seed appear complete.

### Grouping

- parent adventure when applicable;
- component adventures when applicable; and
- ordered component IDs when order is meaningful.

### Reusable content links

- NPC IDs;
- creature IDs;
- deity IDs as non-participant lore or patron links;
- faction IDs;
- item IDs;
- encounter IDs;
- event IDs;
- concept IDs;
- common `location_ids`; and
- common `asset_ids`.

These links support queries such as "Blackwood Basin scout adventures" without
copying entity dossiers into the adventure.

Deity links never make a deity a scene participant. A direct manifestation
requires a separately modeled NPC or creature actor; the adventure may then
link both the deity and its actor record.

### DM quick reference

The record carries concise operational data:

- hook;
- primary objective;
- stakes;
- prerequisites;
- preparation checklist;
- likely rewards;
- rules references; and
- starting state.

This is not a second prose version. It is the scannable information from which
indexes, dashboards, publisher snapshots, and quick-reference pages can be
generated.

### Structure

The structured adventure model uses local IDs within the stable adventure
record:

- acts or sessions group scene IDs;
- scenes identify objective, type, location, actor participants, reusable encounter
  references, prerequisites, optionality, manuscript anchor, and likely
  outcomes;
- revelations identify what may be learned, what the revelation concerns, the
  scenes that expose it, prerequisites, player-facing safety, and epistemic
  status;
- branches identify triggers and transitions between scenes; and
- outcomes identify success, failure, partial, conditional, and alternate
  consequences.

Local act, scene, revelation, branch, and outcome IDs are stable within the
adventure. They are not global catalog records and are not Foundry IDs.

Create a separate encounter record only when an encounter is reusable,
independently significant, shared by several adventures, or needs independent
status/provenance. Adventure-specific scene execution remains in the adventure
record and manuscript.

## Runnable and publication-ready gates

An adventure may be labeled `runnable` only when the maintained record and
manuscript together provide:

```text
[ ] Clear hook, objective, stakes, and starting state.
[ ] Intended level/party assumptions or an explicit system-neutral statement.
[ ] Estimated duration and session scope.
[ ] Ordered scenes or a usable sandbox procedure.
[ ] Required locations and participants by stable ID.
[ ] Encounter setup, objectives, and resolution information.
[ ] Clues and revelations sufficient to prevent progress from depending on one
    unexplained inference.
[ ] Branches, optional content, fail states, and likely outcomes where relevant.
[ ] Required mechanics/stat blocks or stable references to them.
[ ] Rewards and durable consequences.
[ ] GM instructions separated from read-aloud and player-facing material.
[ ] Preparation and asset requirements.
[ ] No unresolved defect that prevents play.
```

`publication-ready` additionally requires:

```text
[ ] Playtest or explicit operator waiver.
[ ] Approved player-facing and GM-only separation.
[ ] Rights/provenance review for every delivered asset.
[ ] All referenced maps, handouts, art, and rules material available.
[ ] Concise quick-reference material suitable for visual layout.
[ ] Publication snapshot validation completed.
```

The desired DM-facing style is scan-first: flow, keyed scenes, compact cards,
tables, diagrams, maps, and art should carry information that would otherwise
require long prose. Background is included only when it changes preparation,
adjudication, atmosphere, or consequence.

## Manuscript responsibility

The runnable-adventure manuscript preserves material best read in order or as
prose:

- concise background needed to run the adventure;
- scene presentation and transitions;
- GM instructions;
- read-aloud text;
- dialogue;
- keyed location descriptions;
- encounter explanation and tactics;
- clue delivery;
- branch and consequence explanation; and
- publication-facing captions or callouts.

The manuscript must not reproduce full reusable NPC, creature, deity, faction,
location, item, or relationship dossiers. It references their stable IDs and
includes only the immediate run information the DM needs.

The record's `runnable_manuscript_id` identifies the maintained DM-facing
manuscript. `source_manuscripts` continues to identify manuscripts that supply
facts. They may overlap, but their roles are distinct.

## World lore and adventure context

Use this placement rule:

| Information | Maintained authority |
| --- | --- |
| Permanent identity or reusable fact | Governed entity, deity, event, concept, or relationship record |
| Substantial explanation | Linked manuscript |
| Adventure sequence or DM procedure | Adventure record and runnable manuscript |
| Temporary scene condition | Adventure scene or encounter |
| Conditional/alternate outcome | Adventure outcome; not objective world state |
| Played and operator-accepted durable consequence | Updated world record and, when appropriate, event record |
| Material multi-entity fact with history/secrecy/POV | Relationship record |
| Map, art, handout, or audio | Asset and asset record |
| Foundry implementation | Derived export/snapshot |

An adventure may establish lore and still remain one adventure. Extract the
reusable fact to the record it governs, cite the adventure source, and link the
adventure back to that record. Preserve the adventure's delivery and sequence
in its manuscript. Do not copy the same prose into both.

## Truth, knowledge, and conditional information

Record status describes editorial authority. `epistemic_status` describes the
kind of assertion represented:

- `objective`
- `attributed-belief`
- `rumor`
- `known-falsehood`
- `uncertain`
- `conditional`
- `alternate-outcome`

Use structured claims only when confusion between belief, deception,
uncertainty, condition, and objective fact would be consequential. Ordinary
unambiguous facts do not need sentence-level claim objects.

A structured claim may identify asserting or believing entities, subjects,
the underlying truth records when known, valid-from and valid-to events,
conditions, source references, and notes. A canon record may contain a canon
fact that an NPC holds a false belief; the claim remains `known-falsehood`
rather than making the whole record disputed.

An adventure outcome remains `conditional` or `alternate-outcome` until the
operator approves it as continuity. If approved after play or selection, update
the affected world records and create/link an event when the change is
chronologically material.

Only accepted consequence events belong in `continuity.resulting_event_ids`.
Do not create event records merely to give every possible outcome an ID.

## Events, concepts, and stories

An `event` record represents an occurrence in continuity with participants,
locations, temporal placement, causes, and consequences. Conditional adventure
outcomes are not events until accepted as having occurred.

A `concept` record represents reusable non-entity lore such as cosmology,
metaphysical laws, cultural practices, doctrines, terminology, historical
topics, or world rules.

A `story` record represents a narrative thread, historical account, legend,
myth, prophecy, or campaign arc. It may reference events and concepts but must
not become a miscellaneous container for every uncategorized fact.

## Source variants and provenance

Every source contribution to an adventure is classified as one of:

- `origin`
- `duplicate`
- `expansion`
- `rewrite`
- `alternate`
- `conflicting`

The adventure record preserves source references and contribution types. A
later expansion updates the same adventure identity when it develops the same
concept. Do not create an internal dossier merely to hold version history.

Record-wide provenance remains required. Use lightweight source references for
high-impact fields, claims, relationships, revelations, outcomes, or merged
content when a later curator must know which source and section supplied the
information and whether it was directly stated, inferred, aggregated, or based
on an operator ruling.

## Protected adventures

An operator-designated finished or protected adventure receives preservation
review before normalization:

1. identify the authoritative source file and checksum;
2. preserve its wording and structure in a source reference or manuscript;
3. compare every proposed structured extraction against it;
4. identify contradictions or omissions rather than silently improving them;
5. keep the adventure's development stage and status as directed by the
   operator; and
6. require operator review before a change that alters play sequence, meaning,
   outcome, or established lore.

Protected status is an ingestion safeguard, not a new editorial status.

## Publication and Foundry boundary

Publisher snapshots and Foundry packages are generated from maintained
adventure, entity, encounter, event, concept, relationship, manuscript, and
asset data. A snapshot may reorganize or compress presentation, but it must
retain stable source IDs and the catalog revision used.

Foundry Scenes, Actors, Items, Journals, tokens, walls, lights, audio, and
automation are implementation products. Their IDs do not replace authoring
IDs, and runtime state does not silently rewrite catalog continuity.

## Model invariants

```text
One adventure concept -> one stable adventure ID.
Status != development stage.
Substantial prose lives once in a maintained manuscript.
Reusable world entities are referenced, not cloned.
Adventure-only state does not overwrite general world state.
Conditional outcomes do not become events automatically.
Source variants extend provenance, not file count.
Indexes route; they do not become lore authorities.
Exports derive; they do not become authoring authorities.
No conflict or candidate identity is resolved silently.
```
