# Canon Decision: Jori Nall and Kaio Nareth Are Separate People

```yaml
decision_id: decision-20260910-joric-nall-and-kaio-nareth
decided: 2026-09-10
operator: david
resolves_conflict_ids: []
affected_ids:
  - npc.severed-valleys.joric-nall
  - asset.severed-valleys.token-joric-nall
  - npc.severed-valleys.kaio-nareth
affected_claim_ids: []
affected_adventure_outcome_ids: []
```

## Decision

Jori Nall is the human girl depicted by `SV_117_Jori_Nall.png`. She likes
animals and cares for pets. The small creature she holds is an unidentified pet,
not a Snarf. Joric has no locked adventure role.

The adult male half-elf DFA assistant previously called Jori Nall in several
adventure seeds is a separate person named Kaio Nareth. He retains the sample-
collection, laboratory-assistant, and Agromantic-equation material. He is an
unrendered Volume 2 NPC assigned planned slot `SV_155`.

## Reason and intent

The accepted Volume 1 token controls Joric's visible identity. The prior
assistant description is incompatible with that graphic. Operator policy
requires preserving displaced lore under a separate identity rather than
deleting it or merging incompatible people.

## Required routing

- Route `SV_117_Jori_Nall.png` only to Jori Nall.
- Route the DFA-assistant appearances in *The Snarf Autopsy*, *The Void-Blight*,
  *The Equation of Hunger*, and *The Waystone of the Lost* to Kaio Nareth.
- Keep all of those adventure appearances non-binding seeds.
- Add Kaio Nareth as `TOKEN-SV-155` in the Volume 2 render queue.

## Completion

Applied to the Lore Catalog source records, structured adventure links,
supporting manuscripts, and production database on 2026-09-10. Commit
identifiers remain pending because Git operations were not requested.
