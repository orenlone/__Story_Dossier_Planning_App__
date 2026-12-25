# Token Asset Filename Migration Execution Plan

**Status:** Approved planning document; migration not yet executed  
**Date:** August 18, 2026  
**Authoritative content repository:** `C:\Users\david\Agro_Repos_General\Severed_Valleys_Lore_Catalog`  
**Creative asset workspace:** `C:\Users\david\Agro_Repos_General\Agro_Assets_WS`  
**Naming policy:** `C:\Users\david\Agro_Repos_General\Agro_Assets_WS\docs\TOKEN_FILENAME_POLICY_AND_LOCKED_PREFIX_REGISTRY.md`

## Executive summary

The Severed Valleys token collection currently mixes several filename methods and contains byte-identical copies under legacy and semantic names. The migration will replace that condition with one canonical production filename per unique approved token asset:

```text
[PREFIX]_[000]_[Pascal_Snake_Name].png
```

The migration must not be performed as a blind bulk rename. Token paths are referenced by catalog asset YAML, indexes, manuscripts, prompts, workspace databases, content exports, and potentially runtime modules. The work must therefore proceed from a complete manifest, preserve provenance, update every operational reference in the same migration, and validate the result before duplicate production copies are removed.

This document is written as a complete implementation handoff. A future AI or human developer should be able to execute the migration without relying on the chat thread that produced it.

## 1. Problem statement

Current examples include:

```text
SV_033_Herbalist.png
SV_010_Stag.png
5N_001_Lucid.png
SRD_001_Wolf.png
```

Only the last two follow the desired registered prefix/sequence/name structure.

The numeric pattern came from an early token-production list. The kebab-case subject pattern was introduced when those assets were copied into semantic lore-group folders during Catalog ingestion. The prefixed patterns came from later categorized asset batches. Because ingestion did not normalize all batches through one mandatory filename registry, all methods remained visible at once.

The resulting problems are:

- no single production naming authority;
- no dependable global inventory order within a content family;
- exact duplicate binaries under different paths;
- path ambiguity for downstream consumers;
- unclear distinction between a source filename and a production filename;
- difficulty determining whether a new token is a new asset or another copy;
- risk that an AI continues whichever pattern it encounters first;
- mismatch between the Lore Catalog's stated asset count and the physical token tree;
- avoidable maintenance work whenever content is exported into Foundry modules.

## 2. Current inventory snapshot

A read-only scan on August 18, 2026 found under:

```text
C:\Users\david\Agro_Repos_General\Severed_Valleys_Lore_Catalog\assets\tokens
```

the following PNG inventory:

| Measurement | Count |
| --- | ---: |
| Physical PNG files | 162 |
| Unique SHA-256 hashes | 98 |
| Duplicate hash groups | 64 |
| Extra byte-identical copies | 64 |
| Mandatory-pattern filenames | 34 |
| Legacy numeric filenames | 59 |
| Subject-only kebab-case filenames | 63 |
| Other PNG names | 6 |

This is a planning snapshot, not the final migration manifest. The implementation agent must repeat the inventory immediately before migration because repositories may change after this paper is written.

Typical duplicate pairs include:

```text
assets/tokens/SV_024_Captain.png
assets/tokens/parish-and-oakhaven-governance/SV_024_Captain.png
```

and:

```text
assets/tokens/SV_021_Knight.png
assets/tokens/silver-stag-and-spectral-patrols/SV_021_Knight.png
```

The paired files are byte-identical. One is the legacy intake name; the other is the semantic-folder copy. The final catalog should not keep both as production assets.

## 3. Migration objective

At completion:

1. every canonical production token matches the mandatory filename grammar;
2. every production prefix belongs to the locked registry;
3. every prefix/sequence pair is unique and permanently registered;
4. every unique approved production image has one canonical Catalog path;
5. exact duplicate production copies have been removed after verification;
6. original names and hashes remain preserved in provenance;
7. every asset YAML record points to the canonical path;
8. every operational reference in Agro_Repos_General points to the canonical path or stable asset ID;
9. source/working originals in Agro Assets remain distinguishable from production derivatives;
10. validation prevents legacy filename patterns from returning.

## 4. Locked prefix sets

The migration uses exactly these initial prefix sets:

| Prefix | Locked set |
| --- | --- |
| `5N` | Five Nights of Horror Adventure/Collection token assets |
| `SV` | General Severed Valleys setting-level token assets |
| `SVB` | Original Severed Valleys bestiary token assets |
| `SRD` | Universal SRD/reference bestiary token assets |

The implementing agent may not add another prefix merely because an asset is difficult to classify.

If classification genuinely cannot be decided from records and provenance, the manifest row is marked `operator-decision-required` and the asset is not renamed until the operator rules.

## 5. Repository authority

### Severed Valleys Lore Catalog

The Lore Catalog owns:

- authoritative source and delivery assets used by maintained Severed Valleys records;
- asset YAML metadata;
- provenance;
- stable entity and asset IDs;
- canonical production paths;
- the controlled ingestion and validation process.

### Agro Assets Workspace

Agro Assets owns:

- working visual candidates;
- received originals;
- prompt and generation documentation;
- temporary and rejected variants;
- the workspace master token inventory;
- export preparation.

Agro Assets is not canon authority. A filename in its database does not override the Catalog's stable content identity.

### Content and runtime modules

Content and runtime modules receive governed delivery copies or paths. They do not become the authoring authority merely because Foundry loads their files.

## 6. Governance already installed

The migration is supported by two workspace governance changes made on August 18, 2026.

### `AGENTS.md`

The file:

```text
C:\Users\david\Agro_Repos_General\Agro_Assets_WS\AGENTS.md
```

now contains a mandatory token filename section. That section:

- locks the `[PREFIX]_[000]_[Pascal_Snake_Name].png` format;
- requires approved prefixes;
- requires sequence assignment through the master register;
- defines Pascal-Snake naming;
- makes `.png` the standard token delivery extension;
- separates production filenames from stable entity identity;
- requires coordinated reference updates during renames;
- labels numeric and subject-only names as migration debt;
- prevents future agents from using those legacy patterns for new work;
- protects existing files from ad hoc renaming before this migration.

### `GEMINI.md`

No `GEMINI.md` existed previously at the workspace root. A new file was created at:

```text
C:\Users\david\Agro_Repos_General\Agro_Assets_WS\GEMINI.md
```

It provides Gemini a concise mandatory entry point that repeats the filename contract and directs Gemini to the complete `AGENTS.md` authority. It prohibits independent numbering, new naming patterns, and uncoordinated renames.

The two files are deliberately consistent:

```text
AGENTS.md = complete cross-agent workspace governance
GEMINI.md = Gemini-specific entry point and mandatory naming reminder
```

`GEMINI.md` does not supersede or compete with `AGENTS.md`.

## 7. Migration constraints

The implementation agent must:

- read the complete `AGENTS.md` in every repository it changes;
- preserve source provenance and hashes;
- avoid architecture or schema redesign unless separately authorized;
- treat stable record IDs as identity authority;
- preserve semantic folder organization unless the manifest explicitly changes it;
- avoid overwriting binary files;
- avoid blind search-and-replace across binary or generated files;
- avoid assigning a new sequence to an exact duplicate;
- avoid deleting a legacy copy before every reference is updated and validation passes;
- avoid Git operations unless the operator explicitly authorizes them;
- stop and report identity conflicts rather than silently choosing.

## 8. Phase 0 — Preflight and freeze

Before renaming anything:

1. Read current governance in both repositories.
2. Read the filename policy and locked prefix registry.
3. Record current branches and commits when Git inspection is authorized.
4. Confirm no other agent is simultaneously editing token paths or asset records.
5. Freeze assignment of new token sequence numbers for the migration window.
6. Run the Lore Catalog validator and record the pre-migration result.
7. Record the physical token count, unique hashes, and current naming-pattern counts.
8. Identify every active Content or runtime module that currently references these assets.

Do not begin renaming if the existing Catalog fails validation for unrelated reasons without documenting the baseline.

## 9. Phase 1 — Build the complete inventory

Inventory every relevant token file in:

```text
C:\Users\david\Agro_Repos_General\Severed_Valleys_Lore_Catalog\assets\tokens
C:\Users\david\Agro_Repos_General\Agro_Assets_WS\tokens*
C:\Users\david\Agro_Repos_General\Agro_Assets_WS\exports
C:\Users\david\Agro_Repos_General\Agro_Assets_WS\storage
```

Also search active Game and Content modules for copied token assets and path references.

For each physical file record:

```text
repository
current absolute path
repository-relative path
filename
extension
byte size
pixel dimensions
SHA-256
folder/category
workspace database ID, if any
catalog asset record ID, if any
linked subject IDs
source/working/production status
```

The inventory must distinguish files that merely share a similar name from files that are exact binary duplicates.

## 10. Phase 2 — Build the hash groups

Group every inventoried file by SHA-256.

For each group determine:

- whether it is one binary copied under several names;
- which Catalog asset record currently treats it as production;
- which copy is in the correct semantic folder;
- which filenames are source/provenance names;
- whether several asset records incorrectly describe the same binary;
- whether several subjects intentionally share one image.

Default rule:

```text
one unique approved token binary
→ one canonical Catalog production file
→ one registered prefix/sequence
→ one asset record, linked to all applicable subjects
```

Any exception requires an explicit explanation in the manifest.

## 11. Phase 3 — Reconcile identity

Do not infer subject identity solely from a filename.

Resolve each token through:

- Catalog asset record ID;
- linked NPC, creature, item, or faction IDs;
- aliases;
- ingestion provenance;
- source manuscript evidence;
- existing canon decisions;
- workspace database identity.

If two filenames describe one binary but appear to identify different subjects, stop that row and report the conflict. Do not duplicate or rename until the operator resolves whether the image is intentionally shared or misidentified.

## 12. Phase 4 — Create the migration manifest

Create a machine-readable and human-readable migration manifest before changing files.

Required columns:

```text
migration_row_id
sha256
current_catalog_path
duplicate_paths
original_source_filenames
catalog_asset_id
linked_subject_ids
workspace_token_id
current_prefix
approved_prefix
current_sequence
assigned_sequence
canonical_pascal_snake_name
target_filename
target_catalog_path
classification_reason
references_to_update
duplicate_disposition
status
operator_decision
```

Allowed row statuses:

```text
ready
already-conforming
duplicate-of-ready-row
source-only
rejected-working-file
operator-decision-required
blocked-missing-record
blocked-reference-conflict
complete
```

No file operation begins until every production row is either `ready`, `already-conforming`, or deliberately blocked for operator review.

## 13. Phase 5 — Allocate prefix/sequence identities

### Preserve valid existing assignments

Existing valid assignments should be retained when they are unique and correctly classified:

```text
5N_001_Lucid.png
SRD_001_Wolf.png
SVB_003_Stag.png
```

Do not renumber a correct registered asset merely to make alphabetical ordering prettier.

### Allocate `SV` assignments

General setting tokens currently using numeric or kebab-case names receive new `SV` assignments through the master register.

The allocation process is:

1. reserve every already valid `SV` assignment, if any;
2. sort migration candidates by stable asset record ID for review consistency;
3. assign the next unreserved number;
4. write that assignment to the manifest and master register;
5. never recalculate it from sorting again.

Sorting helps produce the initial review list. It is not ongoing identity authority.

### Prefix conflicts

If an existing filename uses a registered prefix but belongs to the wrong domain, do not silently preserve it. Mark it for operator review or an explicit prefix migration.

## 14. Phase 6 — Plan target paths

Semantic folders may remain. The filename is standardized inside them.

Examples:

```text
assets/tokens/boundary-rangers-trappers-and-outskirts/SV_033_Herbalist.png
→ assets/tokens/boundary-rangers-trappers-and-outskirts/SV_###_Mother_Orla.png
```

```text
assets/tokens/silver-stag-and-spectral-patrols/SV_010_Stag.png
→ assets/tokens/silver-stag-and-spectral-patrols/SV_###_Silver_Stag_Ranger.png
```

The sequence placeholders must be replaced from the approved manifest, never by guessing.

## 15. Phase 7 — Update structured records first in the working change

For every Catalog asset record update:

- canonical production filename;
- repository-relative production path;
- dimensions and bytes if a derivative changed them;
- SHA-256 if a new production derivative was created;
- original filename and source path in provenance;
- transformation notes;
- linked subject IDs where deduplication combines usage;
- aliases/search terms when filenames are searchable metadata.

Do not change stable entity or asset IDs solely because a filename changes.

## 16. Phase 8 — Rename canonical binaries

Rename only files whose manifest rows are approved and whose target paths do not collide.

Rules:

- move/rename within one filesystem and shell boundary;
- verify the resolved source and destination are inside the intended repository;
- never overwrite an existing target;
- verify the post-move SHA-256 matches the pre-move source hash;
- create a PNG derivative rather than renaming a non-PNG source extension deceptively;
- preserve semantic directories unless the manifest explicitly changes them.

## 17. Phase 9 — Update all references

Search the complete `C:\Users\david\Agro_Repos_General` tree for every old operational filename and path.

Update applicable references in:

- Catalog asset YAML;
- canon index aliases or searchable filename lists;
- manuscripts that contain operational asset paths;
- ingestion/provenance records only when they are meant to identify the new canonical path;
- prompt documents that point to current production assets;
- Agro Assets JSON and Markdown databases;
- active Game and Content module YAML/JSON;
- Atlas records;
- Actor/token prototype data or Foundry export definitions;
- tests and fixtures;
- documentation describing current file locations.

Do not rewrite historical source filenames out of provenance. A historical statement such as `Original filename: SV_010_Stag.png` remains correct.

## 18. Phase 10 — Deduplicate production copies

Only after the canonical file exists, its record is updated, and all references resolve:

1. verify duplicate files have identical SHA-256 hashes;
2. verify no structured record still points to the legacy copy;
3. verify no active module consumes the legacy path;
4. ensure original filename/path is retained in provenance;
5. remove the redundant production copy through an operator-authorized, recoverable Git change.

Do not remove distinct visual variants merely because their names are similar.

Do not remove source masters from Agro Assets merely because a production PNG exists.

## 19. Phase 11 — Update the Agro Assets master register

The workspace register becomes the operational allocation ledger for token prefix/sequence assignments.

Each entry should include:

```text
workspace token ID
prefix
sequence
canonical filename
subject label
variant
intended product/domain
SHA-256
workspace source path
catalog production path
catalog asset ID
status
former filenames
```

Recommended workspace token IDs mirror the production assignment:

```text
TOKEN-5N-001
TOKEN-SV-001
TOKEN-SVB-001
TOKEN-SRD-001
```

The workspace ID and production filename are coordinated inventory identifiers. Neither replaces the Catalog stable asset ID.

## 20. Phase 12 — Add enforcement validation

The migration is not durable until validation prevents regression.

Required validation checks:

1. every production token filename matches the mandatory regex;
2. every prefix belongs to the locked registry;
3. every prefix/sequence pair is unique;
4. every asset record path exists;
5. every production file has a matching asset record;
6. every registered filename matches its master-register entry;
7. every recorded SHA-256 matches the current file;
8. no exact duplicate production binaries remain without an explicit exception;
9. no active YAML/JSON/runtime path references a removed legacy filename;
10. source/provenance filenames remain allowed outside the canonical production-path field.

The filename check must distinguish production paths from provenance fields. A validator must not reject a historical filename merely because it is preserved as source history.

## 21. Phase 13 — Full validation and review

After all changes:

1. run the Lore Catalog validator;
2. rebuild or verify maintained search indexes when required by current Catalog procedure;
3. validate Agro Assets JSON;
4. verify Markdown database entries resolve;
5. search for every migrated old path across Agro_Repos_General;
6. compare physical token count, unique hashes, asset records, and register entries;
7. inspect a sample from every prefix and semantic folder;
8. open representative PNGs to ensure no asset/path mismatch occurred;
9. inspect the complete diff for schema or lore drift;
10. present the manifest and validation results to the operator.

## 22. Acceptance criteria

The migration is accepted only when:

- all production token names conform;
- only approved prefixes are present;
- all sequence assignments are registered and unique;
- already-correct `5N`, `SVB`, and `SRD` assignments remain stable unless an explicit conflict was resolved;
- general setting tokens use registered `SV` assignments;
- exact duplicate production copies are removed safely;
- provenance retains original names and hashes;
- every Catalog asset record resolves to one existing production file;
- every active downstream consumer resolves the new paths;
- validation rejects a deliberately introduced bad filename;
- no unrelated lore, schema, runtime, or asset transformation was introduced;
- the operator approves the migration review.

## 23. Failure and stopping conditions

Stop and report rather than guessing when:

- one image appears linked to conflicting subjects;
- a token has no asset record;
- two different images claim the same prefix/sequence;
- the intended prefix cannot be resolved;
- a target filename already exists with a different hash;
- an active runtime reference cannot be updated safely;
- a source file's provenance is missing and deletion would lose evidence;
- the Catalog validator fails for a migration-related reason;
- the physical inventory changes during execution.

## 24. Git and recovery model

Do not use ad hoc backup folders as a substitute for governed migration.

When the operator authorizes Git closeout:

- keep migration changes reviewable by repository;
- do not use destructive reset or clean operations;
- commit the manifest, record/path updates, renames, and validation evidence together where practical;
- use ordinary Git history or a deliberate revert commit for recovery;
- do not rewrite history;
- do not push until the operator requests it.

## 25. Recommended execution batches

To reduce risk, execute by locked set:

1. **Batch A — Already-conforming audit:** `5N`, `SVB`, and `SRD`; resolve collisions without renumbering correct entries.
2. **Batch B — General setting migration:** allocate `SV` identities for numeric and subject-only assets.
3. **Batch C — Catalog deduplication:** remove exact duplicate legacy production copies after references are updated.
4. **Batch D — Agro Assets reconciliation:** update current databases and distinguish source, rejected, working, and production files.
5. **Batch E — Downstream consumers:** update active Game, Content, Atlas, and Foundry delivery paths.
6. **Batch F — Enforcement:** add filename, prefix, sequence, hash, and reference validation.

Each batch should produce its own manifest subset and operator-readable report. Do not start the next destructive batch until the preceding validation is clean.

## 26. Required final report

The implementation agent's final report must state:

- locked prefixes used;
- assigned sequence ranges;
- files renamed;
- duplicate files removed;
- source originals preserved;
- asset records updated;
- indexes/databases updated;
- downstream repositories updated;
- unresolved identity or prefix decisions;
- validation commands and results;
- Git operations, commits, and pushes, if explicitly authorized;
- confirmation that unrelated files were not changed.

## 27. Final doctrine

The migration is not merely a cosmetic rename. It establishes a durable production identity system:

```text
approved content family
→ locked prefix
→ permanent sequence
→ readable Pascal-Snake subject name
→ one canonical PNG
→ one governed asset record and provenance chain
```

The filename system is uniform. Semantic folders may remain. Stable Catalog IDs remain authoritative. Source history remains preserved. Exact duplicate production copies do not.
