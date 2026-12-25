# Canon Decision: Damon King and the Thorn-Bound Warden Tokens

```yaml
decision_id: decision-20260910-damon-king-and-thorn-bound-warden-tokens
decided: 2026-09-10
operator: david
resolves_conflict_ids: []
affected_ids:
  - npc.severed-valleys.damon-king
  - asset.severed-valleys.token-damon-king
  - npc.severed-valleys.thorn-bound-warden
  - creature.severed-valleys.thorn-bound-warden
  - asset.severed-valleys.token-thorn-bound-warden
affected_claim_ids: []
affected_adventure_outcome_ids: []
```

## Decision

`5N_011_Thorn_Bound_Warden.png` is the sole token representing the Thorn-Bound
Warden used in *The Scourge of Blackwood Basin*.

The graphic formerly named `SVB_018_Thorn_Bound_Warden.png` does not depict a
Thorn-Bound Warden. It is Damon King, a separate human sorcerer who drinks
heavily and creates theatrical presentations for towns throughout Blackwood
Basin. The graphic is renamed `SVB_018_Damon_King.png` without changing its
image bytes.

Damon King is the developer's fictional Severed Valleys counterpart: a white
human man, one of the relatively few white humans in the setting, and a rogue
Agromancer anti-hero. “Rogue” means an independent, renegade practitioner rather
than the Rogue class. His D&D 5e class is Sorcerer (Clockwork Soul), with the
subclass expressed through Agromantic manipulation of relationships,
manifestation, perception, and the structure of a theatrical scene. Damon the
Initiate remains a separate Wood Elf NPC with a separate accepted token; shared
use of the name Damon does not merge the identities.

## Reason and intent

The former SVB_018 filename contradicted the rendered subject and the written
description of the Thorn-Bound Warden. The ruling preserves the rendered person
as a useful Volume 1 NPC while keeping the established Scourge adversary and
its correct 5N_011 token intact.

## Superseded material

- The claim that SVB_018 depicts a Thorn-Bound Warden or Warden scout variant.
- The asset ID `asset.severed-valleys.token-thorn-bound-warden-alt`.
- Any association between the SVB_018 graphic and either Thorn-Bound Warden
  record.

## Required updates

- Rename all four independent binary copies to `SVB_018_Damon_King.png`.
- Create Damon King's NPC and token-asset records.
- Route both Thorn-Bound Warden records to
  `asset.severed-valleys.token-thorn-bound-warden` and its 5N_011 graphic.
- Update Master Database 3.0, the Volume 1 book, indexes, and generated search
  data.

## Completion

Applied in the working trees on 2026-09-10. Commit identifiers remain pending
because Git operations were not requested.
