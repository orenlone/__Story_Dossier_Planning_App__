# Canon Decision: Deity Record Model and Entity Classifications

```yaml
decision_id: decision-20260809-deity-record-model-and-classifications
decided: 2026-08-09
operator: david
resolves_conflict_ids: []
affected_ids:
  - deity.severed-valleys.gar-de-shah
  - deity.severed-valleys.keesha
  - creature.severed-valleys.white-stag
affected_claim_ids: []
affected_adventure_outcome_ids: []
```

## Decision

- A deity is represented as a first-class non-actor concept or patron. A deity record is searchable and may be linked from lore, beliefs, factions, and adventures, but it is not an NPC, creature, combatant, stat block, or scene participant.
- If a deity manifests through a playable or encounter-facing avatar, that avatar receives a separate NPC or creature record related to the deity.
- Gar De Shah is a deity and patron. He will never appear directly in gameplay and must not have an NPC or creature record.
- Keesha is a deity. No further facts about Keesha are established by this decision.
- The White Stag remains only a beast record. The source indicates that white stags have been captured for an annual ritual over generations, supplies no evidence of sapience, and leaves the animal's magical significance unresolved.

## Reason and intent

Preserve the semantic boundary between gameplay actors and cosmological patrons while allowing deity lore to remain independently searchable and cross-referenceable. Avoid inventing unsupported lore for Keesha or turning ambiguous animal behavior into personhood or supernatural classification.

## Superseded material

- The former creature classification and creature stable ID for Gar De Shah.
- Adventure scene-participant references that treated Gar De Shah as a creature actor.
- The former description of the White Stag as a unique supernatural spirit beast.

The original source wording remains preserved in its source manuscripts.

## Required updates

- Add the `deity` record type, schema, template, taxonomy terms, validation, and routing support.
- Create deity records for Gar De Shah and Keesha.
- Replace Gar De Shah creature links with non-participant adventure deity links.
- Correct the White Stag creature record to identify it as a non-sapient beast while preserving uncertainty about magical significance.
- Update affected manuscripts, indexes, documentation, and ingestion records without changing broader draft lore status.

## Completion

Applied on 2026-08-09. The affected catalog records and source manuscripts remain `draft`; this decision establishes classification and modeling boundaries without promoting broader lore to canon.
