# Canon Decision: Area Geography Replaces the Eight-Sector Map

```yaml
decision_id: decision-20260914-area-geography-replaces-eight-sector-map
decided: 2026-09-14
operator: david
resolves_conflict_ids: []
affected_ids:
- map.severed-valleys.regional-map-part-1
- location.severed-valleys.mountain-ascent
- location.severed-valleys.ghost-woods
- location.severed-valleys.drowned-coast
- location.severed-valleys.oakhaven-area
- location.severed-valleys.right-bank-and-waterways
- location.severed-valleys.rural-outskirts
- location.severed-valleys.ashen-wastes
affected_claim_ids: []
affected_adventure_outcome_ids: []
```

## Decision

Agromancy Games uses **Area** for its larger practical geographic sections. The existing eight-sector diagram is not a world map and must not define eight Shroud-separated world regions.

The former map labels 1 and 2 describe one Area containing the mountain route, Silver Stag chasm, and Reliquary/temple sites. Blackwood Basin includes the Oakhaven, Right Bank and Waterways, and Rural Outskirts/Deep Timber Areas identified by the useful local labels 5, 6, and 7. Ghost Woods, Drowned Coast, and Ashen Wastes remain valid Area groupings.

## Reason and intent

The discarded map incorrectly inflated local buildings, landmarks, and nearby clusters into world-scale sectors. The replacement records where places belong without claiming a complete or scale-accurate world map.

## Superseded material

- `catalog/maps/regional-map-part-1.yaml`
- `manuscripts/locations/severed-valleys-regional-map-part-1.md`
- any claim that the numbered panels are eight distinct world sectors separated by the Shroud
- any claim that their radial diagram gives authoritative world-scale placement

The source artwork outside this repository is not deleted by this decision. It can remain visual reference material, but it is not cartographic authority for the false sector model.

## Required updates

- add `area_ids` to the catalog contract, records, indexes, templates, and browser snapshot;
- create the Oakhaven Area and Right Bank and Waterways Area records;
- classify Drowned Coast and Ashen Wastes as Areas;
- preserve Area 1 as the combined mountain/Reliquary grouping;
- connect specific locations and their associated records to maintained Areas;
- replace the flat location-only browser workflow with separate Area and specific-location filters;
- remove the false map record and manuscript; and
- validate, compile, and deploy the corrected catalog.

## Completion

Applied in the catalog revision and deployment produced on 2026-09-14. Git commit information is intentionally omitted until the operator requests a repository commit.
