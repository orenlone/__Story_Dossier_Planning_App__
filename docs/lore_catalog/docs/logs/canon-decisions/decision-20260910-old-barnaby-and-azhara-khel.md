# Canon Decision: Old Barnaby and Azhara Khel Are Separate People

```yaml
decision_id: decision-20260910-old-barnaby-and-azhara-khel
decided: 2026-09-10
operator: david
resolves_conflict_ids: []
affected_ids:
  - npc.severed-valleys.old-barnaby
  - asset.severed-valleys.token-old-barnaby
  - npc.severed-valleys.azhara-khel
  - asset.severed-valleys.token-azhara-khel
  - npc.severed-valleys.malakor-flame-horn
affected_claim_ids: []
affected_adventure_outcome_ids: []
```

## Decision

Old Barnaby and the tiefling coachwoman are separate people. Old Barnaby is the
dwarf depicted by `5N_005_Old_Barnaby.png` and is the coachman used in *The
Scourge of Blackwood Basin*. He does not shapeshift and does not use a tiefling
disguise.

The tiefling woman depicted by `SV_030_Driver_Coachman.png` is Azhara Khel, an
independent Blackwood Basin coachwoman with no locked Scourge appearance.
She keeps an Oakhaven base, owns her coach, contracts through Sava Rell's
Lantern-Bearer route network, and specializes in logging roads and winter supply
runs. Her D&D 5e Actor blueprint is a CR 3 Tiefling Rogue (Scout) emphasizing
vehicle handling, road knowledge, and rapid extraction rather than criminality.

## Reason and intent

The earlier merge attempted to reconcile visibly different characters by
inventing an impossible tiefling/dwarf transformation. The operator requires
the token art to control visible identity and requires conflicting people to be
preserved separately rather than combined or deleted.

## Superseded material

- Every claim that Old Barnaby is a tiefling or uses a dwarven road-glamour.
- Every association of `SV_030_Driver_Coachman.png` with Old Barnaby.
- The generated claim that Malakor Flame-Horn protects Barnaby's supposed
  tiefling identity.

## Required updates

- Route `5N_005_Old_Barnaby.png` exclusively to Old Barnaby.
- Route `SV_030_Driver_Coachman.png` exclusively to Azhara Khel.
- Create Azhara's separate NPC record and update Master Database 3.0, the Volume
  1 book, Gemini instructions, indexes, and generated search data.

## Completion

Applied in the working trees on 2026-09-10. Commit identifiers remain pending
because Git operations were not requested.
