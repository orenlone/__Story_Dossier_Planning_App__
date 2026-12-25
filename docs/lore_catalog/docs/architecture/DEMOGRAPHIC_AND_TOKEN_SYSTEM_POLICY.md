# Demographic and Token System Policy

**Authority Reference:** Operator Canonical Lore Rulings (2026-11-10)  
**Location:** `Severed_Valleys_Lore_Catalog/docs/architecture/DEMOGRAPHIC_AND_TOKEN_SYSTEM_POLICY.md`  

---

## 1. Lineage and Demographic Model

- **Demographic Mandate:** Break the default all-white-male human pattern across all future rosters.
- **Key Peoples & Distribution:**
  - **Tabaxi / Catfolk ("cat-face people"):** Established travelers, roofwrights, couriers, scouts, and merchants in alpine trade networks.
  - **Diverse Humans:** Non-white ethnicities across all social tiers, leadership, scholarship, and trade roles.
  - **Gender Parity:** Equal balance (at least 50%) of women in leadership, trade, and combat roles.
  - **Other Lineages:** Elves, Half-Elves, Dwarves, Orcs, and Tieflings appear naturally based on local history and regional strongholds.

---

## 2. Token System & Architecture Policy

- **Token Housing:**
  - `tektos-lite` is the authoritative runtime home for 5e tokens and game assets.
  - `agro-5e` is on the back burner for running 5e products, but remains part of the asset update pipeline.
- **Canonical Status:**
  - All NPCs who have rendered tokens are canon.
  - Many NPCs who do not yet have tokens are also canon; they are tracked in the production schedule until rendered.
- **Workflow Discipline:**
  1. Master Token Database (`master_asset_database_v3.00.json` / `TOKEN_NAMING_AND_PRODUCTION_REGISTRY.md`) updated first.
  2. Asset directories (`tektos-lite`, `Severed_Valleys_Lore_Catalog`) updated.
  3. Priority Render Schedule updated.
  4. Lore Catalog records authored only after designs and tokens are confirmed and locked.
