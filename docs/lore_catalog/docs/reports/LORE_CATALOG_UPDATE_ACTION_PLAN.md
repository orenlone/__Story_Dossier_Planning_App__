# Action Plan: Lore Catalog Reconciliation
## Decoupling the "Idea" Group (1E, 1F, 1H) and Updating The Fallen Fortress of Wizard Vey

```text
================================================================================
TARGET REPOSITORY:   C:\Work\Agro_Repos_General\Severed_Valleys_Lore_Catalog
SOURCE REPOSITORY:   C:\Work\DungeonDraft\Maps\1
GOVERNING MANDATE:   1. Decouple Maps 1E, 1F, and 1H from Vey's Fortress
                     2. Reclassify 1E, 1F, 1H from "Canon" to "Idea" Group
                     3. Sever all physical/geographical links between 1G and 1H
                     4. Synchronize Active Maps (1A, 1B, 1C, 1D, 1G) with Current Lore
================================================================================
```

---

## 1. EXECUTIVE SUMMARY & ARCHITECTURAL INTENT

### The Two Distinct Groupings
Following owner review, the former 8-map collection has been partitioned into two completely independent architectural and geographic entities:

1. **Active Canon — The Fallen Fortress of Wizard Vey (One-Shot Suite):**
   - **Active Lineup:** Starting Town, **1A-v3**, **1B-v1**, **1C-v1**, **1D-v1** (68×44 widescreen), and **1G-v1** (Terminal Vault).
   - **Location:** Anchored to `location.severed-valleys.veys-dungeon`.
   - **Map 1G Clarification:** The dragon bone cave / crevasse exit in 1G is currently unmapped and unused. 1H is no longer its destination; G07's eastern portal is permanently sealed as an ancient dwarven blast bulkhead.
   - **Status in Lore Catalog:** Active `canon`.

2. **Idea Group — The Subterranean Flumes & Planar Fringe (1E, 1F, 1H):**
   - **Group Lineup:** **1E-v1**, **1F-v1**, and **1H-v1**.
   - **Grouping Continuity:** These three maps retain their numbering and internal connections to each other (1H &harr; 1E, 1H &harr; 1F).
   - **Complete Severance from Vey's Fortress:** Their tie to `location.severed-valleys.veys-dungeon` is entirely severed. They represent a different conceptual location altogether, placed on hold as conceptual development material.
   - **Status in Lore Catalog:** Reclassified from `canon` to `draft` / `deprecated`, tagged explicitly as `idea` / `idea-only`.

---

## 2. STEP-BY-STEP EXECUTION ACTION PLAN

### Phase 1: Reclassify Maps 1E, 1F, and 1H to "Idea" Group

The three map definition files in `catalog/maps/` must be modified to remove all associations with Wizard Vey's Fortress and reflect their new status as a standalone conceptual cluster:

#### 1.1 Update `catalog/maps/1e-v1.yaml`
- [ ] **Change Editorial Status:** Change `status: canon` &rarr; `status: draft`.
- [ ] **Update Tags:**
  - Remove: `veys-dungeon`
  - Add: `idea`, `idea-group-1`, `unassigned-location`
- [ ] **Sever Location Ties:**
  - Change `location_ids: ["location.severed-valleys.veys-dungeon"]` &rarr; `location_ids: []`.
  - Remove `keywords: ["Vey's Dungeon"]`.
- [ ] **Decouple Related Entities:**
  - Remove `npc.severed-valleys.aurel-vey` from `related_ids`.
  - Retain `map.severed-valleys.1h-v1` in `related_ids` (preserving the internal 1E-1F-1H cluster).
- [ ] **Revise Summary:** Replace mentions of "beneath Vey's Dungeon" with generic subterranean/reservoir terminology.

#### 1.2 Update `catalog/maps/1f-v1.yaml`
- [ ] **Change Editorial Status:** Change `status: canon` &rarr; `status: draft`.
- [ ] **Update Tags:**
  - Remove: `veys-dungeon`
  - Add: `idea`, `idea-group-1`, `unassigned-location`
- [ ] **Sever Location Ties:**
  - Change `location_ids: ["location.severed-valleys.veys-dungeon"]` &rarr; `location_ids: []`.
  - Remove `keywords: ["Vey's Dungeon"]`.
- [ ] **Decouple Related Entities:**
  - Remove `npc.severed-valleys.aurel-vey` from `related_ids`.
  - Retain `map.severed-valleys.1h-v1`, `npc.severed-valleys.oakenheart`, and `location.severed-valleys.oakhaven`.
- [ ] **Revise Summary:** Focus on the primeval woodland fringe without tying its ingress to Vey's compound.

#### 1.3 Update `catalog/maps/1h-v1.yaml`
- [ ] **Change Editorial Status:** Change `status: canon` &rarr; `status: draft`.
- [ ] **Update Tags:**
  - Remove: `veys-dungeon`
  - Add: `idea`, `idea-group-1`, `unassigned-location`
- [ ] **Sever Location Ties:**
  - Change `location_ids: ["location.severed-valleys.veys-dungeon"]` &rarr; `location_ids: []`.
  - Remove `keywords: ["Vey's Dungeon"]`.
- [ ] **Sever Link to 1G:**
  - Remove `map.severed-valleys.1g-v1` from `related_ids`.
  - Retain `map.severed-valleys.1e-v1` and `map.severed-valleys.1f-v1` in `related_ids`.
- [ ] **Revise Summary:** Describe as a standalone planar workshop and water dock connecting to 1E and 1F, completely decoupled from Vey's mountain redoubt.

---

### Phase 2: Sever Cross-Location Relationships

#### 2.1 Sever the 1G &rarr; 1H Connection
- [ ] **File:** `catalog/relationships/1g-v1-connected-to-1h-v1.yaml`
- [ ] **Action:** 
  - Change `status: canon` &rarr; `status: deprecated`.
  - Update notes: *"Superseded by owner ruling: 1G's eastern portal is permanently sealed as a blast bulkhead; dragon bone cave exit is unmapped and unused; 1H is no longer connected to 1G."*
  - Alternatively, delete this relationship file if the catalog policy forbids deprecated relationship routing.

#### 2.2 Preserve Internal Idea Group Connections
- [ ] **File:** `catalog/relationships/1h-v1-connected-to-1e-v1.yaml`
  - Retain relationship: `1h-v1` &harr; `1e-v1`.
  - Update `status: canon` &rarr; `status: draft`.
- [ ] **File:** `catalog/relationships/1h-v1-connected-to-1f-v1.yaml`
  - Retain relationship: `1h-v1` &harr; `1f-v1`.
  - Update `status: canon` &rarr; `status: draft`.

#### 2.3 Scrub Map 1G Record
- [ ] **File:** `catalog/maps/1g-v1.yaml`
- [ ] **Action:** Remove `map.severed-valleys.1h-v1` from `related_ids`. Confirm G08 is identified as the terminal vault.

---

### Phase 3: Synchronize Active Fortress Maps with Current Lore

The five active map files in `catalog/maps/` must be updated with the finalized text and coordinates from `C:\Work\DungeonDraft\Maps\1`:

#### 3.1 Update `catalog/maps/1a-v3.yaml`
- [ ] Ingest the updated `1A-v3.synopsis` text into `map_data.synopsis`.
- [ ] Ensure the town start, tavern hireling heist briefing, security hire application ("Go away" gate check), and meat/vodka delivery bribes are fully recorded.

#### 3.2 Update `catalog/maps/1b-v1.yaml`
- [ ] Ingest the updated `1B-v1.synopsis` text into `map_data.synopsis`.
- [ ] Ensure the Fire Elemental release gambit (incinerating the 1B garrison, elemental mountain escape, and stairs descending to 1C) is recorded.

#### 3.3 Update `catalog/maps/1c-v1.yaml`
- [ ] Ingest the updated `1C-v1.synopsis` text into `map_data.synopsis`.
- [ ] Verify complete removal of 1E, 1F, and 1H references from Vey's covenant.
- [ ] Establish the Northeast Smuggler Tunnel (G02) connecting out to Map 1D.
- [ ] Establish the South Chasm Stairs connecting down into Map 1G.

#### 3.4 Update `catalog/maps/1d-v1.yaml`
- [ ] Ingest the updated `1D-v1.synopsis` text into `map_data.synopsis`.
- [ ] Update canvas specification to **68 × 44 widescreen**.
- [ ] Document the daytime-only sunlit syndicate shootout, the heavy loot hoard, the smuggler tunnel mouth connecting to 1C (G02), and the scenic 1,000-ft cliff plunge overlooking **Elen-Solaar** (*"The Sunken Halls of the Star-Weavers"*).

#### 3.5 Update `catalog/maps/1g-v1.yaml`
- [ ] Ingest the updated `1G-v1.synopsis` text into `map_data.synopsis`.
- [ ] Re-anchor G07's eastern portal as a permanently sealed dwarven blast bulkhead / collapsed tectonic fault.
- [ ] Explicitly note that the dragon bone cave / crevasse exit is currently unused and unmapped, with no destination.

---

### Phase 4: Administrative Governance & Ingestion Logging

Per Lore Catalog governance rules in `AGENTS.md`:

#### 4.1 Formal Canon Decision Log
- [ ] **Create File:** `docs/logs/canon-decisions/decision-20261102-decouple-1e-1f-1h-idea-group.md`
- [ ] **Content:**
  - Decides: Decoupling of 1E, 1F, and 1H from Vey's Dungeon.
  - Reclassification of 1E, 1F, 1H from `canon` to `draft` with tag `idea`.
  - Permanent severance of the 1G &rarr; 1H connection.
  - Clarification that 1G's dragon bone cave exit is currently unmapped/unused.
  - Widescreen 68×44 update for Map 1D with Elen-Solaar vista.

#### 4.2 Ingestion / Reconciliation Batch Record
- [ ] **Create File:** `ingest-records/reconcile-20261102-veys-fortress-and-idea-group.md`
- [ ] **Content:** Records exact file hashes, affected record IDs, and audit evidence.

---

### Phase 5: Re-indexing & Catalog Validation

Following all YAML edits (completed via direct file editing, preserving YAML schema integrity):

1. **Rebuild Search & Routing Snapshot:**
   ```powershell
   python tools/build_catalog_search.py
   ```
   - Regenerates `tools/catalog-search/catalog-data.js` and `apps/lore-catalog/catalog-data.js`.
   - Updates the browser client search index to reflect the `idea` tag, new statuses, and severed connections.

2. **Execute Full Validation Suite:**
   ```powershell
   python tools/validate_catalog.py
   ```
   - Confirms that all map records, relationships, and tags conform strictly to JSON schema and taxonomy constraints with zero regressions.
