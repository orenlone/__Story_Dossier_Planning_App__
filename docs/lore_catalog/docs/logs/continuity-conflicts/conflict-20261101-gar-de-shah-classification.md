# Continuity Conflict: Existing Gar De Shah Classification

```yaml
conflict_id: conflict-20261101-gar-de-shah-classification
status: open
discovered: 2026-11-01
affected_ids:
  - deity.severed-valleys.gar-de-shah
  - creature.severed-valleys.gar-deshah
affected_paths:
  - catalog/deities/gar-de-shah.yaml
  - catalog/creatures/gar-deshah.yaml
  - docs/logs/canon-decisions/decision-20260809-deity-record-model-and-classifications.md
affected_claim_ids: []
affected_adventure_outcome_ids: []
reported_by: Catalog ingestion agent
```

## Conflict

This conflict predates the map intake. The existing operator decision says
Gar De Shah is a non-actor deity who must not have a creature record, while
the checkout also contains a canon creature record depicting him as a unique
combatant. These are conflicting maintained representations, not a rumor or
conditional adventure outcome.

## Source A

`decision-20260809-deity-record-model-and-classifications` states that Gar De
Shah is a deity and patron, will never appear directly in gameplay, and must
not have an NPC or creature record. The linked deity record preserves that
classification; its broader lore remains draft.

## Source B

`catalog/creatures/gar-deshah.yaml` has status `canon`, classifies him as a
unique aberration, and supplies combat roles, abilities and weaknesses.

## Consequences

Treating the two records as equivalent actors can turn cosmological background
into a map encounter. The new C map links the deity record and preserves its
approved source text; this intake does not introduce a Gar De Shah combatant.

## Possible resolutions

Reconcile the creature record and its token links with the existing operator
decision, or obtain an explicit new ruling if that decision is intended to
change. This intake does not select a new interpretation or alter either
existing record.

## Operator ruling

No new ruling was requested or supplied for this pre-existing inconsistency.

## Reconciliation checklist

Review both records, their existing decision, token record, related
references, routing entries and derived snapshots as a separately scoped
correction. The conflict does not change the approved map narratives.
