# Editorial Status and Canon Promotion

## Status meanings

### `draft`

The record may be edited and discussed, but downstream work must not present
its claims as established lore.

### `canon`

The operator has approved the record as current continuity. Canon may still be
expanded, but a contradictory change requires review and usually a canon
decision record.

### `disputed`

Sources conflict or an important fact is intentionally unresolved. The record
must link the relevant conflict report.

### `deprecated`

The record is no longer current but remains for history and migration. It
should identify its replacement or the decision that retired it.

## Promotion checklist

Before changing `draft` to `canon`:

```text
[ ] Stable ID and schema are valid.
[ ] Canon index entry exists.
[ ] Location index entry exists when applicable.
[ ] Dependencies and relationship references resolve.
[ ] Canonical manuscripts are linked.
[ ] Asset provenance is known for published assets.
[ ] No unaddressed conflict blocks the record.
[ ] The operator approved the material.
[ ] The approval is recorded when it resolves a material continuity choice.
```

## Revision rule

Minor clarification that does not change meaning may revise canon directly
when authorized. Identity changes, chronology changes, relationship reversals,
geography changes, and incompatible retcons require a decision record.

Never hide a retcon by editing prose alone while leaving structured records,
indexes, or linked proposals stale.

## Status is not adventure maturity

Adventure `development_stage` describes usability, not canon authority:

```text
seed
outline
developed-draft
runnable
playtested
publication-ready
```

A record can be a canon seed or a draft publication-ready adventure. Apply the
stage gates in `ADVENTURE_INFORMATION_MODEL.md`; never promote `status` merely
because prose is polished, and never advance development stage merely because
a source calls itself complete.

## Status is not truth or point of view

Record status also does not identify whether an in-world statement is true.
Use a structured claim's `epistemic_status` when a belief, rumor, falsehood,
uncertainty, condition, or alternate outcome must remain distinct from
objective fact.

A canon NPC record may canonically state that the NPC holds a false belief.
The claim is `known-falsehood`; the record does not become `disputed` unless
the catalog evidence itself conflicts.
