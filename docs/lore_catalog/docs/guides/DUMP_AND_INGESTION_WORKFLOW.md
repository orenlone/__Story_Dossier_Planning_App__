# Dump and Ingestion Workflow

## Meaning of `dump`

`dump/` is a queue. It is not a permanent archive, drafting folder,
or second content library. An empty intake queue means all submitted content
has been classified, moved, recorded, and either integrated or explicitly
rejected with operator direction.

## Create a batch

Place new material under:

```text
dump/YYYY-MM-DD-short-batch-name/
```

Do not mix unrelated deliveries into an old batch. Preserve original filenames
until inventory and checksums have been recorded.

## Processing sequence

1. Read repository governance and the canon-discovery protocol.
2. Inventory every file, including extension, byte size, and original relative
   path.
3. Calculate a SHA-256 checksum for every payload file.
4. Group likely source families and search the repository for duplicate
   checksums, semantic near duplicates, filenames, titles, aliases, IDs,
   visible subjects, and likely source relationships.
5. Inspect readable documents and required images. Do not infer image content
   from the filename alone.
6. Classify each item as structured fact, manuscript, asset, duplicate,
   source variant, unsupported file, or unresolved material.
7. Build provisional candidate identities for repeated entities, adventures,
   deities, events, and concepts before creating records.
8. Identify existing records the item may update, expand, duplicate, or
   contradict.
9. Resolve each candidate as an existing match, alias/rename, expansion,
   rewrite/variant, distinct subject, or unresolved candidate.
10. Ask the operator only when an ambiguity would change identity, canon,
    ownership, protected content, or safe placement.
11. Assign stable IDs and final filenames.
12. Move originals to their canonical destinations only when authorized.
    Identify manuscript source mode and record every transformation.
13. Create or update catalog records, manuscripts, asset records,
    relationships, deities, events, concepts, claims, source references, and location
    information.
14. Update `indexes/canon-index.yaml` and, for locations,
    `indexes/location-index.yaml`.
15. Create an ingestion record from `templates/ingestion-record.md`.
16. Revisit earlier draft extraction affected by later evidence and perform a
    batch-scope reconciliation pass.
17. Validate paths, IDs, references, schemas, front matter, taxonomy, index
    coverage, source coverage, and LFS tracking.
18. Confirm that no processed payload remains in the batch.
19. Commit the organized change when Git work is authorized.

Adventure-bearing batches follow the additional identity, preservation,
development-stage, truth-status, and pilot rules in
`ADVENTURE_INGESTION_AND_RECONCILIATION_PROTOCOL.md`.

## Git checkpoints

For a material batch, two commits provide the clearest provenance:

1. an optional raw-intake checkpoint after inventory and before transformation;
2. an organized-ingestion commit showing moves, structured records, indexes,
   logs, and approved transformations.

The raw checkpoint does not make intake material canon. It records exactly what
arrived. If the operator does not want raw intake committed, the ingestion
record and checksums still preserve provenance.

## Duplicates

Identical checksum means identical bytes, not necessarily identical semantic
purpose. Record whether the duplicate is:

- an unnecessary second copy;
- the same source intentionally used by another record;
- a renamed delivery of an existing asset; or
- a source/master relationship requiring separate records.

Different checksums do not prove different content. Also classify formatting
duplicates, revisions, aggregations, derivative rewrites, independent overlap,
and unresolved source relationships. A preferred source does not erase the
provenance of the others.

Do not delete a duplicate from intake until its relationship to the retained
file is recorded.

## Unresolved material

An unresolved file remains in the batch and is marked in the ingestion record.
Do not move it into a misleading canonical folder just to empty the queue.

A batch is complete only when every file has one recorded outcome:

```text
moved
integrated
duplicate-linked
rejected by operator
or still unresolved (batch remains open)
```

A large corpus is also incomplete when candidate identities or source-family
relationships remain unreviewed. Preserve unresolved candidates in the
ingestion record rather than creating competing catalog records.

## Completion report

Report:

- source batch;
- files received;
- files moved and final paths;
- records created or updated;
- duplicates;
- source families and near duplicates;
- identity resolutions and unresolved candidates;
- protected-source review when applicable;
- transformations;
- source variants and source references;
- conflicts;
- retrospective reconciliation and validation;
- unresolved files; and
- whether the intake directory is now clear.
