# Adventure Ingestion and Reconciliation Protocol

## Purpose and authority

This protocol governs extraction of adventure seeds, outlines, developed
adventures, campaign material, and adventure-bearing lore documents into the
Severed Valleys catalog. It applies the repository intake workflow and the
Adventure Information Model. It is subordinate to `AGENTS.md`, operator
instructions, governance, schemas, taxonomy, and recorded canon decisions.

This protocol is mandatory for adventure ingestion. It does not authorize
canon promotion, conflict resolution, source deletion, publication, or Foundry
export.

## Required reading

Before an adventure-ingestion batch, read:

1. `AGENTS.md`;
2. `CATALOG_METADATA.md`;
3. `docs/GOVERNANCE_AND_ORGANIZATIONAL_PROCESS.md`;
4. `docs/architecture/CANON_DISCOVERY_PROTOCOL.md`;
5. `docs/architecture/CONTENT_MODEL.md`;
6. `docs/architecture/ADVENTURE_INFORMATION_MODEL.md`;
7. `docs/architecture/EDITORIAL_STATUS.md`;
8. `docs/architecture/IDS_AND_FILENAMES.md`;
9. `docs/architecture/RELATIONSHIPS_AND_REFERENCES.md`;
10. `docs/architecture/LOCATION_AWARENESS.md`;
11. this protocol;
12. `docs/guides/DUMP_AND_INGESTION_WORKFLOW.md`;
13. `schemas/taxonomy.yaml`, common and applicable type schemas/templates; and
14. maintained indexes, relevant records, manuscripts, conflicts, and
    decisions discovered through the normal protocol.

## Core rules

```text
Ingest evidence as draft unless existing authority says otherwise.
Identify the adventure concept before creating its record.
One concept receives one stable adventure ID.
Repeated or expanded sources attach to that identity.
Preserve substantial source wording and sequence in a manuscript when needed.
Distribute reusable lore to the record it governs.
Keep temporary and conditional adventure state inside the adventure.
Never merge, canonize, resolve, or delete silently.
Revisit earlier draft extraction when later corpus evidence changes context.
Stop for operator review after the pilot and before bulk canon promotion.
```

## Phase 0: Define the ingestion scope

Record:

- source corpus or batch root;
- operator constraints;
- protected or finished adventures;
- known source families;
- whether sources may be moved or only read;
- intended batch size;
- allowed transformations;
- expected stopping point; and
- Git authorization.

If movement, deletion, canon promotion, or Git authority is absent, do not
infer it from permission to read and extract.

## Phase 1: Corpus manifest

Before creating adventure records from a large cache, inventory the scoped
corpus:

- original path and filename;
- extension and byte size;
- SHA-256;
- readable title and headings;
- document purpose when stated;
- apparent author/tool/source when stated;
- candidate subjects and adventure titles;
- likely document class;
- likely source family; and
- protected-source indicator.

The manifest may be maintained in the batch ingestion record or a temporary
machine-readable working file. Temporary analysis files are not catalog lore
and are removed after their outcomes are preserved.

Do not assign final stable IDs during a superficial filename-only survey.

## Phase 2: Source-family and duplicate analysis

Classify file relationships before adventure identity:

1. **Exact duplicate** — identical SHA-256.
2. **Formatting duplicate** — semantically identical content with formatting,
   anchor, encoding, or line-ending changes.
3. **Revision** — substantially the same document with edits.
4. **Aggregation** — combines material from several earlier sources.
5. **Derivative rewrite** — restates source material in a new voice or format.
6. **Independent overlap** — separately authored material that shares entities
   or ideas.
7. **Unresolved relationship** — evidence is insufficient.

Checksum identity proves identical bytes only. Near-duplicate decisions require
content comparison. Preserve both checksums and record which source is retained
or preferred. Do not delete or discard a source until its outcome is recorded.

## Phase 3: Adventure-concept registry

Build a provisional candidate registry before creating records. For each
candidate concept, collect:

- titles and aliases;
- premise and primary objective;
- hook or patron;
- primary locations;
- factions, NPCs, creatures, deities, and items;
- distinctive scenes, threats, revelations, or outcomes;
- source family and source paths;
- apparent development stage; and
- candidate matches to existing catalog adventures.

The registry is a working identity tool, not lore authority. It may be part of
the batch ingestion record and need not become a permanent separate document.

## Phase 4: Resolve adventure identity

Every candidate receives exactly one outcome:

### Exact existing match

The source describes the existing adventure. Add provenance and extract only
new supported information.

### Alias or rename

Retain the existing ID and add the prior or alternate title to `aliases` when
supported.

### Expansion

The source adds development to the same premise and objective. Update the same
adventure record, classify the source contribution as `expansion`, and advance
`development_stage` only if the completeness gate is met.

### Rewrite

The source retells the same adventure without materially changing its identity.
Retain one ID, classify the contribution as `rewrite`, and preserve meaningful
differences in provenance or manuscript history.

### Alternate version

The source intentionally presents an incompatible route, structure, or outcome
for the same underlying concept. Retain it as an `alternate` source variant
unless it is independently runnable and the operator directs a separate
adventure identity.

### Distinct adventure

Create a new draft identity only when objective, situation, structure, or
independent usability establishes a materially different adventure.

### Unresolved candidate

Do not merge and do not create a competing record. Record the candidates,
evidence, and consequence in the ingestion record and leave the batch item
unresolved or request operator direction when necessary.

Name similarity, numbering, file order, author confidence, or greater detail
never proves identity by itself.

## Phase 5: Protect finished adventures

For every operator-designated protected adventure:

1. verify the authoritative source path and SHA-256;
2. record title/session/structure discrepancies without resolving them;
3. preserve original ordering, branches, mechanics, dialogue, and outcomes;
4. map structured fields to source sections;
5. compare the runnable manuscript to the source after normalization;
6. identify every substantive deviation; and
7. stop for operator approval before changing meaning or play structure.

An expanded seed or similarly titled derivative cannot supersede a protected
adventure.

## Phase 6: Extract non-exclusively

Read the complete source before final placement. A passage may support several
linked representations, but its full prose should have one maintained home.

| Source information | Extraction destination |
| --- | --- |
| Adventure identity, maturity, play profile, links, quick reference | Adventure record |
| Acts, scenes, branches, revelations, outcomes | Adventure record; substantial delivery prose in runnable manuscript |
| Permanent NPC, creature, deity, faction, location, item fact | Governed entity record |
| Chronologically material occurrence | Event record after authority/occurrence is established |
| Cosmology, cultural practice, doctrine, terminology, world rule | Concept record |
| Narrative thread, legend, myth, prophecy, historical account | Story record |
| Material relationship with history, secrecy, status, or POV | Relationship record |
| Ordinary association | Typed field or `related_ids` |
| Mandatory interpretive context | `canon_dependencies` |
| Dialogue, read-aloud, ordered explanation | Manuscript |
| Map, art, handout, audio, media | Asset plus asset record |
| Temporary scene condition | Adventure scene/encounter only |
| Conditional or alternate consequence | Adventure outcome only |
| Contradiction | Preserve claims and create/link conflict record |
| Source movement/transformation | Ingestion record and provenance |

Do not create a world record merely because a proper noun appears once. Create
or update a record when the subject is reusable, independently significant,
required for continuity, or needed for stable reference.

## Phase 7: Preserve truth and point of view

For each consequential statement, determine whether the source presents it as:

- objective fact;
- attributed belief;
- rumor;
- known falsehood or deception;
- uncertainty or inference;
- conditional proposition; or
- alternate outcome.

Use a structured claim only when that distinction affects continuity,
adjudication, revelation, search, or later correction. Identify the asserting
or believing entity when relevant. Link the objective truth record when known.
Use event bounds or temporal notes for facts true only during a period.

Do not turn a rumor into an objective entity field. Do not mark a whole record
`disputed` merely because it accurately records a character's false belief.

## Phase 8: Record provenance

Every created or updated record retains:

- record-wide source paths;
- relevant ingestion batch IDs;
- source contribution classifications;
- transformation notes; and
- source references for high-impact or ambiguous fields.

A source reference identifies:

- source path;
- batch ID when applicable;
- heading, page, line range, or other useful locator when available;
- evidence kind: `direct`, `inferred`, `aggregated`, or `operator-ruling`; and
- concise notes.

Do not manufacture precision. If a source has no stable page or heading, cite
the document and describe the locator plainly.

Manuscript front matter identifies whether its body is an original source,
content-preserving normalization, editorial synthesis, maintained prose, or
operator-authored material. Transformations must not be hidden.

## Phase 9: Create or update maintained representations

For each resolved adventure concept:

1. create or update one adventure YAML record;
2. keep status `draft` unless existing operator authority applies;
3. set the development stage from evidence, not polish or length;
4. add a runnable manuscript only when substantial ordered prose is needed;
5. create/update reusable entity, deity, event, concept, and relationship
   records only as supported;
6. link assets through asset records;
7. add source references and source variants;
8. add the adventure and all created records to the canon index;
9. update affected location records and the location index; and
10. preserve conflicts and unresolved candidates.

Classify cosmological patrons as `deity` records when they are concepts rather
than gameplay actors. Link them through `adventure.content_links.deity_ids`.
Never place a deity ID in `scene.participant_ids`; a manifested avatar must be
a separate NPC or creature record.

Substantial source collections may remain one source manuscript while many
adventure records cite specific headings or entries. Do not copy the complete
seed text into every YAML record.

## Phase 10: Development-stage validation

Apply the gates in the Adventure Information Model.

- `seed` requires a stable concept, concise premise, provenance, and enough
  routing information to distinguish it.
- `outline` requires a recognizable structure.
- `developed-draft` requires substantial run material but may have defects.
- `runnable` requires every runnable-gate item.
- `playtested` requires recorded playtest evidence or operator direction.
- `publication-ready` requires the publication-ready gate.

Never advance a stage because a source labels itself “complete,” “master,” or
“finished.” Validate the maintained information.

## Phase 11: Retrospective reconciliation

Bulk extraction is iterative. At the end of each coherent source family and at
the end of the corpus:

1. rerun title, alias, ID, location, faction, and distinctive-phrase searches;
2. compare provisional adventure identities;
3. review source variants and near duplicates;
4. revisit earlier draft records affected by later evidence;
5. check chronology and changing relationships;
6. check whether temporary adventure state leaked into general world records;
7. check rumors, deceptions, and alternate outcomes for accidental promotion;
8. close or report candidate matches;
9. review conflicts and operator decisions; and
10. run full reference, schema, index, provenance, and coverage validation.

Revisiting a draft extraction is correction, not a canon retcon. Revising canon
still requires the normal authority and decision process.

## Phase 12: Indexing and searchability

Every adventure index entry provides enough compact routing data to locate it
by:

- title and aliases;
- status and development stage;
- adventure kind;
- collections;
- locations;
- factions, deity links, and major actor participants;
- level and duration when assigned;
- play modes, themes, keywords, and summary; and
- parent/component grouping.

The index repeats routing data only. Full scenes, prose, claims, and provenance
remain in the record/manuscript.

## Phase 13: Validation and batch outcome

Before closing an adventure batch, verify:

```text
[ ] Every payload file has path, size, SHA-256, and outcome.
[ ] Exact and near duplicates were reviewed.
[ ] Every adventure candidate has an identity outcome.
[ ] Repeats and expansions use one stable adventure identity.
[ ] Protected adventures passed preservation comparison.
[ ] Records match schemas and taxonomy.
[ ] Status and development stage are independent and accurate.
[ ] Source variants and high-impact source references are recorded.
[ ] Truth, belief, rumor, deception, and conditions remain distinct.
[ ] Temporary adventure state did not overwrite general world state.
[ ] Relationships and event references resolve.
[ ] Canon and location indexes are complete and unique.
[ ] Manuscript front matter and source mode are valid.
[ ] Every unresolved candidate or conflict is reported.
[ ] Retrospective reconciliation completed for the batch scope.
[ ] No lore was promoted without operator authority.
[ ] No publication or Foundry output was treated as authoring truth.
```

## Pilot gate

Before bulk corpus ingestion, run a pilot containing:

- one operator-confirmed protected finished adventure;
- one repeated or expanded adventure family;
- one large seed list;
- one near-duplicate source pair;
- one world-building source; and
- one creature, NPC, or faction dossier.

The operator reviews:

- identity consolidation;
- source preservation;
- record/manuscript distribution;
- DM usability;
- search results;
- provenance;
- conflicts and unknowns;
- index entries; and
- validation output.

Stop after the pilot. Bulk ingestion requires explicit operator approval.

## Completion report

Report:

- corpus and batch scope;
- repository revision;
- files inventoried and source families;
- exact and near duplicates;
- adventure concepts created or updated;
- aliases, expansions, rewrites, alternates, and conflicts;
- development-stage changes;
- world records distributed or referenced;
- manuscripts and assets created or linked;
- source preservation and transformations;
- unresolved candidate matches;
- validation results;
- canon impact;
- Git state; and
- whether the pilot or bulk-approval gate has been reached.

## Prohibited shortcuts

- Creating one record per heading before concept reconciliation.
- Treating a longer source as automatically authoritative.
- Replacing a protected adventure with a derivative aggregation.
- Using `canon` to mean “well written” or `runnable` to mean “canon.”
- Copying reusable dossiers into every adventure.
- Promoting all possible outcomes as simultaneous world truth.
- Turning NPC claims or boxed text into objective facts without review.
- Creating a separate Foundry-spec manuscript for every adventure.
- Leaving source variants only in filenames or human memory.
- Completing a batch without a retrospective duplicate/reconciliation pass.
