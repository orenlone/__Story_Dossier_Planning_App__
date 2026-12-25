# Severed Valleys Lore Catalog Documentation

## Start here

- [Catalog Metadata](../CATALOG_METADATA.md) presents current assigned and
  unassigned repository relationships for humans and AI agents.
- [Governance and Organizational Process](GOVERNANCE_AND_ORGANIZATIONAL_PROCESS.md)
  provides the complete repository operating model for humans and AI agents.
- [Repository agent rules](../AGENTS.md) are the enforceable instructions.
- [Canon Discovery Protocol](architecture/CANON_DISCOVERY_PROTOCOL.md) defines
  how applicable lore is found without relying on memory.

## Architecture

- [Content Model](architecture/CONTENT_MODEL.md)
- [Adventure Information Model](architecture/ADVENTURE_INFORMATION_MODEL.md)
- [Editorial Status](architecture/EDITORIAL_STATUS.md)
- [Stable IDs and Filenames](architecture/IDS_AND_FILENAMES.md)
- [Relationships and References](architecture/RELATIONSHIPS_AND_REFERENCES.md)
- [Location Awareness](architecture/LOCATION_AWARENESS.md)
- [Asset Policy](architecture/ASSET_POLICY.md)

## Operating guides

- [Content Curator Guide](guides/CONTENT_CURATOR_GUIDE.md)
- [Dump and Ingestion Workflow](guides/DUMP_AND_INGESTION_WORKFLOW.md)
- [Adventure Ingestion and Reconciliation Protocol](guides/ADVENTURE_INGESTION_AND_RECONCILIATION_PROTOCOL.md)
- [Agent Canon Checklist](guides/AGENT_CANON_CHECKLIST.md)

## Governance records

- `logs/continuity-conflicts/` preserves unresolved contradictory claims.
- `logs/canon-decisions/` records operator rulings.
- `logs/ingestion/` may contain summaries of major ingestion work.

Catalog schemas and controlled vocabulary are maintained under `../schemas/`.
Routing indexes are maintained under `../indexes/`.

## Reports and current state

- [Repository reports](reports/README.md) distinguish historical architecture
  analysis from current integrity audits.
- The catalog currently contains 804 validated records, 24 source manuscripts,
  and 165 asset records, including the synchronized Blackwood Basin token set.
- The completed initial ingestion and the open Volume 1 reconciliation are
  maintained under `../ingest-records/`.
- The intake queue currently contains no unprocessed payload.

Documentation describes and governs the established structure. Normal future
work should ingest and reconcile data within that structure rather than
redesigning it.
