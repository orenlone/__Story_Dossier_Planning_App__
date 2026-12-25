# Project White Paper: Decoupling the Duplicated NPCs Between *The Scourge of Blackwood Basin* and *Talon Outpost / Vey's Fortress (Set 1)*

**Date:** 2026-11-10  
**Status:** Controlled Separate Project Specification (Read-Only Audit Complete — No Existing Duplicated NPC Records Altered)  
**Target Repositories:**
- `C:\Work\Agro_Repos_General\Severed_Valleys_Lore_Catalog`
- `C:\Work\DungeonDraft\Maps\1`

---

## 1. Executive Summary

During the construction of the **Talon Outpost** (`Set 2`) and **Vey's Fortress** (`Set 1A–1G`) rosters, **11 core named NPCs** (plus 7 secondary token NPCs) that already exist in `Severed_Valleys_Lore_Catalog` as residents of **Blackwood Basin / Oakhaven (`Volume 1`)** were assigned roles in the Alpine / Needlewash Gorge borderland.

Because **Blackwood Basin** (`Sector 5/6`) and the **Alpine / Needlewash Gorge corridor** (`Sector 1 / Talon Outpost / Vey's Fortress`) are now canonically separated by **hundreds of miles** of wilderness and Shroud-choked valleys, the same village innkeeper, barkeep, blacksmith, town clerk, and militia officers cannot simultaneously staff both Oakhaven and Talon Outpost.

Per executive instruction, we first measured **how deeply those 11 NPCs are connected inside `Severed_Valleys_Lore_Catalog`** before modifying any of their records.

---

## 2. Quantitative Database Connectivity Audit (The 11 Core Duplicated NPCs)

Every one of the 11 NPCs was audited across all six relational layers of `Severed_Valleys_Lore_Catalog`:
1. **NPC Dossier (`catalog/npcs/*.yaml`)** — Home/current locations, factions, related IDs, statblocks, and secrets.
2. **Location Population Arrays (`catalog/locations/*.yaml`)** — Hard-coded membership in `population.resident_ids` and `related_ids`.
3. **Faction Rosters (`catalog/factions/*.yaml`)** — Hard-coded links in `related_ids`.
4. **Relationship Records (`catalog/relationships/*.yaml`)** — Dedicated YAML edges tying NPCs to family members, bosses, or buildings.
5. **Items & Assets (`catalog/items/*.yaml`, `catalog/assets/*.yaml`)** — Signature gear and `SV_*` token records.
6. **Source Manuscripts & 92 DFA Adventure Seeds (`manuscripts/sources/**/*.md`)** — Line-numbered citations in `npc-bestiary-lore-compilation-source.md` and `ninety-two-dfa-lore-adventures-source.md`.

### 2.1 Master Connectivity Matrix

| # | NPC Name & Catalog ID | Token Asset (`SV_*`) | Location `resident_ids` Locks | Faction Locks | Dedicated Relationship YAML Files | Cross-NPC Lore / Family Locks | Source & Adventure Citations | Entanglement Severity |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Innkeeper Vanya**<br>`npc.severed-valleys.innkeeper-vanya` | `SV_015_Innkeeper_Vanya.png` | `blackwood-basin`, `oakhaven`, `the-leaky-flagon` | — | `vanya-owns-leaky-flagon.yaml` | Bound to `barkeep-garrick`, `milo-the-servant`, `old-barnaby` (cellar tunnel secret) | Bestiary (`L587-619`) | **HIGH** (Owns Oakhaven's primary tavern) |
| **2** | **Barkeep Garrick**<br>`npc.severed-valleys.barkeep-garrick` | `SV_016_Barkeep_Garrick.png` | `blackwood-basin`, `oakhaven`, `the-leaky-flagon` | — | `garrick-serves-leaky-flagon.yaml` | Bound to `innkeeper-vanya`, `old-barnaby` | Bestiary (`L622-655`) + **Adventures 6, 11** | **HIGH** (3 manuscript citations + relationship file) |
| **3** | **Blacksmith Goran (Gorana)**<br>`npc.severed-valleys.blacksmith-goran` | `SV_017_Blacksmith_Goran.png` | `blackwood-basin`, `oakhaven` | — | — | Bound to `warden-kaelen-vane` (suppresses Ash-Plague forge taint) | Bestiary (`L658-688`) | **MODERATE-HIGH** (Oakhaven's smith; gender/name shifted to "Gorana" in Talon Outpost) |
| **4** | **Della Voss**<br>`npc.severed-valleys.della-voss` | `SV_020_Della_Voss.png` | `blackwood-basin`, `oakhaven` | `lantern-bearers` | `voss-sisters.yaml`, `sava-and-lantern-team.yaml` | Sister of `sister-amelie-voss`; subordinate of `sava-vasiliev`; peer of `old-barnaby` | Bestiary (`L756-790`) + **Adventures 6, 19, 66** | **VERY HIGH** (2 relationship files, blood sister in Oakhaven, 4 citations) |
| **5** | **Clerk Pell Orrow**<br>`npc.severed-valleys.clerk-pell-orrow` | `SV_025_Clerk_Pell_Orrow.png` | `blackwood-basin`, `oakhaven` | `oakhaven-council` | — | Bound to `councilor-mara-holt` (secretly suppresses Old Oakhaven survey maps) | Bestiary (`L924-957`) + **Adventures 19, 28, 33, 34, 40, 74** | **CRITICAL** (7 manuscript citations across 6 separate DFA adventures) |
| **6** | **Captain Vaelen (Vaelan)**<br>`npc.severed-valleys.captain-vaelen` | `SV_005_Captain_Vaelen.png` | `reliquary-road` | `silver-stags` | `vaelen-and-alistair-command.yaml` | Bound to `lord-commander-alistair`; **is a CR 8 Undead High Elf Ghost** in Canon! | Bestiary (`L244-279`) + **Adventures 44, 46, 54, 59, 72, 86, 91** | **CRITICAL + GENRE CONFLICT** (8 citations; Undead Ghost on Reliquary Road vs. Living Human Captain in Talon Outpost) |
| **7** | **Sergeant Marek Holt**<br>`npc.severed-valleys.sergeant-marek-holt` | `SV_006_Sergeant_Marek_Holt.png` | `blackwood-basin`, `oakhaven` | `oakhaven-militia` | `holt-family.yaml` | Brother of `councilor-mara-holt` & `berren-holt`; **is a CR 5 Undead Reborn Husk** in Canon! | Bestiary (`L282-316`) + **Adventures 44, 54** | **CRITICAL + GENRE CONFLICT** (Undead husk buried in Oakhaven vs. Living Drill Sergeant in Talon Outpost) |
| **8** | **Guard Captain Maren**<br>`npc.severed-valleys.guard-captain-maren` | `SV_014_Guard_Captain_Maren.png` | `blackwood-basin`, `oakhaven` | `oakhaven-militia` | — | Bound to `orsa` and `high-inquisitor-veyra-kain` (hiding Vane's deserters) | Bestiary (`L552-584`) | **HIGH** (Tied to Oakhaven Militia & Inquisitor Veyra Kain) |
| **9** | **Warden Kaelen Vane**<br>`npc.severed-valleys.warden-kaelen-vane` | `SV_023_Warden_Kaelen_Vane.png` | `blackwood-basin`, `oakhaven` | `ironwood-watch`, `oakhaven-militia` | — | Bound to `councilor-mara-holt`, `scout-captain-branoc-thorn`, `blacksmith-goran`, and item `chasms-edge.yaml` | Bestiary (`L856-890`) + **Adventures 12, 14, 21, 26, 28, 30, 53, 86** | **CRITICAL** (9 manuscript citations + signature weapon item record `chasms-edge`) |
| **10** | **Scout Branoc Thorn**<br>`npc.severed-valleys.scout-captain-branoc-thorn` | `SV_024_Scout_Captain_Branoc_Thorn.png` | `blackwood-basin`, `oakhaven`, `the-ironwood-watch` | `ironwood-watch` | — | Bound to `warden-kaelen-vane`, `arch-druid-kaelen-moss` | Bestiary (`L893-921`) + **Adventures 14, 21, 26, 39, 45, 60** | **CRITICAL** (7 manuscript citations + resident of `the-ironwood-watch`) |
| **11** | **Old Barnaby**<br>`npc.severed-valleys.old-barnaby` | `SV_030_Old_Barnaby.png` | `blackwood-basin`, `oakhaven` | `lantern-bearers` | `sava-and-lantern-team.yaml` | Bound to `sava-vasiliev`, `della-voss`, `innkeeper-vanya`, `barkeep-garrick`, and *The Scourge of Blackwood Basin* | Bestiary (`L1089-1122`) + **Adventure 9** + `scourge-of-blackwood-basin.yaml` | **CRITICAL** (Explicitly wired into `adventure.severed-valleys.scourge-of-blackwood-basin`) |

---

### 2.2 Secondary Shared Token Collisions Found During Audit

In addition to the 11 NPCs named above, the audit of `C:\Work\DungeonDraft\Maps\1\Set_2_World_Spinner_and_Outpost\01_EAGLES_NEST_OUTPOST_ROSTER.md` and `C:\Work\DungeonDraft\Maps\1\Foundry_Setup\02_NPC_AND_SRD_MONSTER_ROSTER.md` revealed **7 additional Blackwood Basin Volume 1 NPCs** whose tokens/identities were reused in Talon Outpost or Vey's Fortress:

| # | NPC Name & Catalog ID | Token Asset (`SV_*`) | Where Used in Talon Outpost / Set 1 | Blackwood Basin Entanglement |
| :--- | :--- | :--- | :--- | :--- |
| **12** | **Milo the Servant** (`milo-the-servant`) | `SV_018_Milo_the_Servant.png` | Talon Outpost stablehand & runner | Resident of `oakhaven` & `the-leaky-flagon`; linked via `milo-serves-leaky-flagon.yaml`; 3 citations (Adventures 11, 22). |
| **13** | **Baker Hessa Lorn** (`hessa-lorn`) | `SV_022_Baker_Hessa_Lorn.png` | Talon Outpost provisioner & baker | Resident of `oakhaven`; tied to `councilor-mara-holt` & `mill-foreman-joren-pike`; 2 citations (Adventure 22). |
| **14** | **Tavik Ruun, Caravan Master** (`caravan-master`) | `SV_029_Caravan_Master.png` | Talon Outpost caravan factor **AND** Map `1B-v1` Room B05 Over-Boss ("Vey's Corrupt Friend") | Resident of `oakhaven`; tied to `bandit-captain-ren`; 9 citations (Adventures 6, 9, 13, 19, 32, 33, 66, 91). |
| **15** | **Warlord Gorak Skull-Cleaver** (`warlord-gorak-skull-cleaver`) | `SV_002_Warlord_Gorak_Skull_Cleaver.png` | Map `1A-v3` Room 5 Dungeon Warden ("Warden Gorak") | Canonical Orc Warlord of Blackwood Basin Volume 1 (`CR 9`). |
| **16** | **Sylvas the Silent** (`sylvas-the-silent`) | `SV_003_Sylvas_the_Silent.png` | Map `1B-v1` Room B06 Assassin Lieutenant | Canonical Wood Elf Assassin of Blackwood Basin Volume 1 (`CR 8`). |
| **17** | **Kraag** (`kraag`) | `SV_011_Kraag.png` | Map `1D-v1` Zone D03 Chief Dock Enforcer | Canonical Half-Orc Enforcer of Blackwood Basin Volume 1. |
| **18** | **Vanguard Varga** (`vanguard-varga`) | `SV_028_Vanguard_Varga.png` | Talon Outpost Heavy Patrol | Canonical Blackwood Basin Volume 1 Vanguard. |

---

## 3. Core Architectural Finding: Why Blackwood Basin Is Deeply Entangled

The quantitative audit confirms your hypothesis: **Blackwood Basin is deeply and structurally entangled with these 11 NPCs across the Lore Catalog.**

Specifically:
1. **45+ Source Manuscript & Adventure Citations:** Across `ninety-two-dfa-lore-adventures-source.md` and `npc-bestiary-lore-compilation-source.md`, these 11 NPCs appear in **35 adventure hooks** plus their primary Bestiary entries.
2. **Family & Narrative Graph Locks:**
   - **Della Voss** is bound via `voss-sisters.yaml` to Oakhaven's healer `Sister Amelie Voss` and via `sava-and-lantern-team.yaml` to Oakhaven's `Sava Vasiliev`.
   - **Sergeant Marek Holt** is bound via `holt-family.yaml` to Oakhaven's `Councilor Mara Holt` and `Berren Holt`—and in the Lore Catalog he is a **CR 5 Undead Reborn Husk wielding a rusted pitchfork**, whereas in Talon Outpost he is a living human drill sergeant.
   - **Captain Vaelen** is bound via `vaelen-and-alistair-command.yaml` to `Lord-Commander Alistair`—and in the Lore Catalog he is a **CR 8 Spectral High Elf Ghost haunting Reliquary Road**, whereas in Talon Outpost he is the living human outpost commander ("Captain Vaelan").
   - **Innkeeper Vanya** and **Barkeep Garrick** are bound via `vanya-owns-leaky-flagon.yaml` and `garrick-serves-leaky-flagon.yaml` to `location.severed-valleys.the-leaky-flagon` inside `oakhaven.yaml`.

---

## 4. Controlled Project Plan: Decoupling Scourge of Blackwood Basin vs. Talon Outpost / Set 1

Because the user wants to execute this as a **separate, controlled project**, we have two architectural paths to choose from before touching a single existing NPC file:

### Path A: Keep the Token Art (`SV_005`..`SV_030`) with Talon Outpost & Mint Brand-New NPCs + Art for *The Scourge of Blackwood Basin*
Use this path if you have already built the Foundry VTT scenes for **Talon Outpost / Vey's Fortress** using those `SV_*` PNG tokens and want those names/tokens to belong to **Talon Outpost**, while creating a fresh cast of NPCs (and new `SV_*` tokens) for **The Scourge of Blackwood Basin / Oakhaven**:
- **Step A1:** Mint 11 new canonical NPC records for *The Scourge of Blackwood Basin* (e.g., new Oakhaven Innkeeper, Barkeep, Blacksmith, Lantern-Bearer Scout, Council Clerk, Watch Warden, Chief Scout, etc.).
- **Step A2:** Re-point `blackwood-basin.yaml`, `oakhaven.yaml`, `the-leaky-flagon.yaml`, `the-ironwood-watch.yaml`, `scourge-of-blackwood-basin.yaml`, and the Oakhaven relationship files to the new Scourge NPCs.
- **Step A3:** Update the 11 existing NPCs (or split `Captain Vaelen` / `Sergeant Marek Holt` where the undead Reliquary Road / Holt family versions differ from the living Talon Outpost officers) so Talon Outpost owns the living garrison and tavern crew cleanly.

### Path B: Keep the Canonical Lore Database (`oakhaven`, 92 DFA Adventures, Undead Holt/Vaelen) Intact & Mint Brand-New Identities for One Side Only
Use this path if you want zero disruption to the 92 DFA Adventure references in `Severed_Valleys_Lore_Catalog`, while ensuring *The Scourge of Blackwood Basin* and *Talon Outpost* have 100% distinct rosters and tokens.

### Controlled Execution Checklist (For When You Trigger This Project)
1. **Phase 1 — Roster & Naming Lock:** Approve the replacement names and roles for the 11 core NPCs (plus the 7 secondary shared token NPCs if desired).
2. **Phase 2 — Token Allocation (`SV_163+`):** Generate a dedicated token render queue for the newly minted NPCs so no two NPCs in any product share a `.png` file.
3. **Phase 3 — Atomic Catalog Migration:** Update `catalog/npcs/`, `catalog/locations/`, `catalog/factions/`, `catalog/relationships/`, and `indexes/canon-index.yaml` in one atomic pass.
4. **Phase 4 — Referential Integrity Verification:** Verify every `resident_ids`, `related_ids`, and `participants.npc_ids` pointer across the entire catalog.
