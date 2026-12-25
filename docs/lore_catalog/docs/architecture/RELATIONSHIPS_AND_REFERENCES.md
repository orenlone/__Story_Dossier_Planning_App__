# Relationships and References

## Reference rule

Cross-reference stable record IDs. Do not use display names as database keys.
Do not copy a full NPC or location record into every story that mentions it.

## Inline references

Use inline ID arrays for simple discoverability:

```yaml
related_ids:
  - faction.severed-valleys.ash-court
  - location.severed-valleys.blackglass-arcade
```

Use typed fields where the meaning is important:

```yaml
home_location_id: location.severed-valleys.blackglass-arcade
faction_ids:
  - faction.severed-valleys.ash-court
```

## Relationship records

Create a relationship record when the fact needs its own explanation, status,
chronology, secrecy, truth/claim handling, or point of view. The following is a
focused excerpt; use the complete relationship template for an actual record:

```yaml
schema_version: 2
id: relationship.severed-valleys.example-member-of-faction
record_type: relationship
title: Example Membership
status: canon
relationship_type: member-of
subject_ids:
  - npc.severed-valleys.example-person
object_ids:
  - faction.severed-valleys.example-faction
summary: The character is an active member of the faction.
reciprocal: false
reciprocal_type: null
start_event_id: null
end_event_id: null
point_of_view_id: null
epistemic_status: objective
visibility: gm-only
canon_dependencies: []
source_manuscripts: []
```

Relationship records are first-class canon. Agents must search them whenever a
selected entity participates in a task involving identity, motive, allegiance,
knowledge, movement, ownership, or chronology.

`relationship_type` must use the controlled taxonomy. `member-of` is the
membership term; do not create a competing `membership` value. Use `part-of`
for component structure and `participates-in` for material event
participation.

`epistemic_status` describes the represented relation, not the authority of the
record. A canon relationship record can preserve a rumored, uncertain, or
source-attributed relation without promoting it to objective fact.

## Dependency rule

Use `canon_dependencies` only when safe interpretation always requires the
other record. Examples:

- an alias identity depends on the true-person record;
- a room depends on the containing dungeon's immutable spatial rules;
- an event depends on a preceding canon event;
- an NPC's current role depends on a faction-state record.

Ordinary association belongs in `related_ids` or a relationship record.

An event ID may bound a changing relation or identify participation. A
conditional adventure outcome does not receive an event ID until it is
accepted as having occurred. When no event record exists, use details and
source references without inventing a chronology anchor.

## Broken references

A reference is broken when:

- no matching catalog record exists;
- the record ID differs only by case or punctuation;
- an indexed path does not exist;
- a canonical record points only to a deprecated replacement without noting
  the migration; or
- a manuscript names a stable ID that cannot be resolved.

Broken references are validation defects. They are not opportunities to invent
the missing entity silently.
