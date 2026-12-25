# 07 — Geography, Area, and Biome Content Model
## Document Status
**Status:** Authoritative**Project:** Tektos (Foundry VTT)**Purpose:** Define how Tektos represents geography, Areas, Locations/POIs, and Biomes using Foundry Documents, Compendiums, and data flags, and how they relate to encounters.**Primary Audience:** ChatGPT Project Architect, Codex, Gemini/Antigravity, future AI assistants


## 1. Purpose
This document defines the Tektos geography and biome content model for Foundry VTT.

The core doctrine is:

Geography defines where things are.

Areas are the main regional gameplay units (often mapped to Scenes or Journals).

Locations / POIs are specific places inside Areas (mapped to Canvas NoteDocuments via the Chimera Palette).

Biomes are ecological/environmental metadata stored as Document flags.

Biome is not a geography hierarchy layer.


## 2. Geography Hierarchy in Foundry
Tektos uses an explicit geography hierarchy. Because Foundry does not use a relational SQL database, this hierarchy is modeled using **Compendium Folders, Journal Entries, Scenes, and Document Flags**.

The conceptual model:

Galaxy -> Star System -> Planet -> Continent -> Region -> Area -> Location / POI

Do not add new hierarchy layers (like "zone" or "sector") just because an old map label uses those terms.


## 3. Areas
An Area is the main practical geography unit for content placement. In Foundry, an Area is typically represented by a **Scene** (macro-map) or a **Journal Entry**.

Areas are where Tektos attaches metadata via flags.tektos-foundry:

procedural map suitability;
biome notes;
beast placements / encounter pools;
environmental hints.

Area records use stable Lore Catalog IDs. Foundry UUIDs are optional downstream runtime mappings and never replace the authoring identity. Do not use the Scene/Journal display name as the primary programmatic key.


## 4. Locations / POIs
Locations and POIs are specific named places inside Areas.

**Foundry Implementation:** Locations and POIs are represented by the **Chimera Icon Palette**. When the DM drops an icon on the canvas, it creates a NoteDocument with a specific payload:

"flags": {

"tektos-foundry": {

"chimeraPin": {

"id": "PIN_DOCKING_BAY_01",

"iconCategory": "GROUP_2",

"actionType": "LORE"

}

}

}

A POI links to maps or missions via the ChimeraRegistry, not through native Foundry Journal links.


## 5. Biome Metadata
Biome is environmental metadata. It describes ecology, terrain, and weather.

**Foundry Implementation:** Biome is **NOT** a Folder, a Scene, or a Journal. It is a data array stored in the flags of an Area (Scene/Journal).

Example Flag Data:

"flags.tektos-foundry.biomes": [

{ "id": "biome_desert_wastes", "role": "Primary", "weight": 80 },

{ "id": "biome_ancient_ruins", "role": "Hazard", "weight": 20 }

]

Do not create "Biome" geography folders. Encounter systems filter by looking at the Party's current Area flags + Biome flags.


## 6. Map Labels vs Geography
Map labels are not automatically geography entities. A map label is just text on a canvas. If a label does not map cleanly to a real Area or POI, preserve it as lore/text, but do not generate fake NoteDocuments or Journal Entries for it.


## 7. Beast Placement & Encounters
Beast placements link Bestiary entries (Foundry Actor documents in packs/actors) to Area records (Scenes/Journals).

**Foundry Implementation:** Rather than a SQL join table, beast placements are stored as an array of objects within the Area's flags, or as a native Foundry RollTable linked to the Area via flags.

Fields to track in the flag/table:

actorUuid (reference to the Compendium Actor)
occurrence (Common, Rare, Boss)
spawn_weight
random_encounter_eligible

**Do not let "StoryOnly" or "Boss" creatures enter random encounter pools.**


## 8. Map Selection Context

**Map Selection:** When traveling, the scene.massTransit function routes players based on the destination POI ID, which loads the associated Scene.


## 9. Party Location Metadata
The Party carries current location context. This is typically stored in a central GM-owned Document, macro state, or globally synced object.

Useful Party metadata:

current_region_id

current_area_id (Active Scene)

current_poi_id (Last clicked/occupied NoteDocument)

current_biome_context

hazard_state

Downstream systems like random encounter generators listen to this context.


## 10. Legacy / Source Residue Handling
Source material may contain legacy terms or inconsistent geography. Do not erase useful source residue, but **do not promote it into the schema automatically.**

Preserve old references in source manuscripts, source references, or record notes. A downstream Foundry publication may copy relevant residue into runtime flags, but the Lore Catalog remains the authoring authority.


## 11. Consistency Diagnostics
Tektos content diagnostics (via the Director Console) should check geography consistency:

broken Actor UUIDs in encounter flags;
broken Scene UUIDs in transit POI flags;
POIs missing chimeraPin flags;
Story-only beasts marked as random-eligible.

Diagnostics should produce clear console warnings or UI alerts.


## 12. Codex Implementation Rules
When an agent works on geography/biome content in Foundry:

Read AGENTS.md.
Inspect current flags structures on Scenes and NoteDocuments.
Discover live UUIDs; do not guess Document IDs.
Do not invent Areas from map text labels.
Do not promote Biome to a Foundry Folder or Document type.
Use getFlag() and setFlag() to manage many-to-many relationships (like Biome lists and Beast placements).
Keep read-only content (packs/) separate from live session metadata.


## 13. Doctrine Summary
Tektos geography hierarchy is explicit, modeled via Foundry Documents and Flags.

Areas (Scenes/Journals) are the main gameplay units.

POIs (NoteDocuments via Chimera Palette) are specific tactical points.

Biomes are environmental metadata stored in flags, not folders.

Beast placement uses Document UUID arrays and random-encounter eligibility flags.

Party location context drives encounters and map transitions.

Agents must preserve stable UUIDs and use getFlag/setFlag for relationships, bypassing relational SQL concepts.

