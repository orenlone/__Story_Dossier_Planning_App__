# Location Awareness

## Purpose

Location records let creative and implementation work understand where an
event occurs, what contains it, what it connects to, and which people,
factions, encounters, maps, and stories may be affected.

## Geography hierarchy

Use only the levels that the content actually needs. The available hierarchy
is:

```text
world → continent → region → area → location → point-of-interest
```

`settlement`, `dungeon`, and `room` are specialized location kinds placed at
the appropriate level of that ancestry; they are not additional universal
layers. Additional broad levels may be introduced only when the setting
actually requires them and the taxonomy is updated deliberately. A map label
is not automatically a location record. Biome is metadata, not a hierarchy
level.

In Agromancy Games terminology, **Area** is the practical broad-geography unit
used to organize settlements, buildings, landmarks, adventure sites, and the
records associated with them. Numbered labels such as `Area 5` are optional
display aliases; descriptive stable IDs remain authoritative.

The superseded eight-sector diagram is not a world map. Its useful local
clusters have been reconciled into Area records, but its radial placement and
claim of eight Shroud-separated sectors are not canon. The maintained summary
is `manuscripts/locations/area-geography-breakdown.md`.

## Required location fields

A location record identifies:

- stable ID, title, aliases, status, and summary;
- `location_kind`;
- `parent_location_id`;
- `child_location_ids`;
- `contained_location_ids`;
- `connected_location_ids`;
- collection and biome metadata;
- resident and faction IDs;
- story, adventure, encounter, event, and concept IDs;
- map and other asset IDs;
- the general current condition and its effective event when known;
- spatial notes and known access constraints;
- canon dependencies and source manuscripts; and
- visibility or spoiler restrictions.

## Area membership

Every catalog record contains `area_ids`, not only location records. This
supports broad questions such as “show adventures in the Oakhaven Area” while
retaining exact `location_ids` for the village, parish, inn, farm, dungeon, or
other specific site.

For a location, `area_ids` identifies its maintained Area. An Area location
lists its own ID. For other records, `area_ids` is the union of the Areas
established by its maintained location relationships. Multiple membership is
valid when content genuinely crosses Area boundaries. Empty membership is an
explicit unresolved placement, not a new geographic category.

## General condition versus adventure state

`current_condition` describes the maintained general state of a location and
may identify the event from which that state took effect. It is not a place to
preemptively store every possible adventure outcome.

A temporary scene condition, encounter setup, unplayed branch, or conditional
outcome remains in the adventure or encounter. Update the location record only
after a durable change is accepted into continuity. If the change is
chronologically material, create or link the event that established it.

A rumor about a location remains an attributed claim or adventure revelation;
it does not become `current_condition` merely because it is repeated in a
source.

## Reading location context

Every location-based task reads the selected location and all ancestors.

When the task starts from an Area, use `area_ids` to gather its associated
records first, then use the exact location hierarchy to narrow the scope.

Read children or contained places when:

- designing the whole parent place;
- moving something inside it;
- changing hazards, access, ownership, weather, or politics that may propagate;
  or
- the task requires a complete inventory.

Read connected places when:

- travel, pursuit, trade, borders, routes, sightlines, communication, escape,
  environmental spread, or faction influence matters.

Do not automatically read every descendant of a continent for a single room.
Explicit dependencies, relationships, and task consequences control expansion.

## Spatial evidence

Map asset records should state the image revision, dimensions when known,
coverage, scale or grid information, and which location IDs appear. A marked
map can provide evidence, but a reader must not promote unlabeled artwork into
new canon without a record and status decision.

## Runtime distinction

These authoring IDs are not Foundry Scene IDs, Note IDs, or UUIDs. A later
publication record may map a stable location ID to a Foundry document without
changing the authoring identity.

Adventure-local scene IDs similarly do not become location or Foundry IDs. A
scene references one or more stable location IDs and preserves its temporary
state inside the adventure.
