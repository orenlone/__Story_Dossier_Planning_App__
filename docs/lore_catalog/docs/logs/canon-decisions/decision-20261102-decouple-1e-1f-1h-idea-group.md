# Canon Decision: Decouple & Strip Maps 1E, 1F, and 1H to Idea Group and Reconcile Vey's Fortress Lore

```yaml
decision_id: decision-20261102-decouple-1e-1f-1h-idea-group
decided: 2026-11-10
operator: owner
resolves_conflict_ids: []
affected_ids:
  - map.severed-valleys.1a-v3
  - map.severed-valleys.1b-v1
  - map.severed-valleys.1c-v1
  - map.severed-valleys.1d-v1
  - map.severed-valleys.1e-v1
  - map.severed-valleys.1f-v1
  - map.severed-valleys.1g-v1
  - map.severed-valleys.1h-v1
  - npc.severed-valleys.aurel-vey
  - npc.severed-valleys.oakenheart
  - npc.severed-valleys.unit-7-axiom
  - npc.severed-valleys.veys-captive-fire-elemental
  - faction.severed-valleys.veys-dungeon-syndicate
  - item.severed-valleys.counter-sigil
  - item.severed-valleys.gatebreaker
  - item.severed-valleys.last-command
  - item.severed-valleys.veys-scroll-of-sword-diffusion
  - relationship.severed-valleys.1g-v1-connected-to-1h-v1
  - relationship.severed-valleys.1h-v1-connected-to-1e-v1
  - relationship.severed-valleys.1h-v1-connected-to-1f-v1
  - location.severed-valleys.veys-dungeon
  - location.severed-valleys.eagles-nest
  - location.severed-valleys.talon-outpost
  - location.severed-valleys.elen-solaar
  - location.severed-valleys.vael-solaar
  - location.severed-valleys.harrowed-verge
  - location.severed-valleys.needlewash-gorge
  - location.severed-valleys.blackwood-forest
  - location.severed-valleys.blackwood-basin
affected_claim_ids: []
affected_adventure_outcome_ids: []
```

## Decision

The owner issued authoritative lore rulings for Vey's Fortress (*Silvaren*), the decoupled Idea Group (`1E-v1`, `1F-v1`, `1H-v1`), and the surrounding Alpine and realm geography:

1. **Complete Stripping of Vey from Idea Group (`1E-v1`, `1F-v1`, `1H-v1`, `unit-7-axiom`):**
   - Maps `1E-v1` (dwarven geothermal/waterworks concept), `1F-v1` (anomalous twilight woodland concept), and `1H-v1` (planar dungeon/orrery concept), along with `npc.severed-valleys.unit-7-axiom`, are retained as unassigned draft ideas (`status: draft`, `location_ids: []`) and **completely stripped of all legacy references to Magister Vey, Vey's Fortress, Oakenheart, or active Set 1 maps**.
   - Active Vey's Fortress records (`veys-dungeon.yaml`, `aurel-vey.yaml`, `oakenheart.yaml`, `gatebreaker.yaml`, `1c-v1.yaml`, `1g-v1.yaml`) have all legacy links to `1E`, `1F`, and `1H` removed.

2. **Vey's Corrupt Former Friend, the Syndicate, & the Fire Elemental (`1A-v3`, `1B-v1`, `1C-v1`):**
   - **Elven Architecture:** Vey's Fortress (*Silvaren*) is of ancient **elven** construction, not dwarven.
   - **Vey's Corrupt Former Friend:** Vey had one former friend whom he allowed to run a business out of his old fortress as long as they stayed upstairs (`1A-v3`, `1B-v1`). Over the years, the friend became corrupt and hired questionable people. Vey has no love for the upstairs people and would rather they be cleared out (though the party probably has not met Vey unless they go into the deeper levels `1C-v1` and look for him).
   - **The Syndicate:** A low-profile criminal/occult organization that conducts most of its operations through the rear cliff pass (`1D-v1`) and maintains a covert laboratory behind the `1A-v3` barracks (`Room 3`).
   - **The Fire Elemental (`1B-v1` Room B04):** The entire Fire Elemental backstory involves **robbing the upper room (`1B-v1`)**. Vey kidnapped and mistreated the Fire Elemental for power and now has regrets. It **did NOT burn down Vey's house**, and it **will NOT blow a hole in the roof**, but it **IS angry and will kill a lot of the guards in the upper room if let out**.

3. **Map `1D-v1` & Map `1G-v1` Rulings:**
   - **Map `1D-v1`:** Crag Griffons are completely removed, and anachronistic firearms/western tropes are replaced with medieval fantasy equivalents.
   - **Map `1G-v1`:** (a) The `G02` scout camp holds the secret that the **Town Mayor of Eagle's Nest is a covert Syndicate spy**; (b) the **Animated Flying Longswords (`G05`)** are diffused using **Vey's Scroll of Sword Diffusion** (given by Vey in `1C-v1`); (c) the **Fire Beetles (`G04`)** (replacing rust beetles) are killed by dipping those diffused longswords into the **runoff water on the West side of the map (`G03`)**.

4. **Alpine & Realm Geography and True Scale:**
   - Added canonical location records for **Eagle's Nest**, **Talon Outpost** (one of Eagle's Nest's regional outposts, featuring *The Wayfarer's Rest* inn/tavern, guardhouse, and merchants), **Needlewash Gorge**, **Elen-Solaar** (sunken elven valley ruins below Vey's Fortress), **The Harrowed Verge** (undead-blighted region directly south of Vey's Fortress), and **Vael-Solaar** (ancient ruins near the Harrowed Verge, not a plateau).
   - Updated **Blackwood Forest** and **Blackwood Basin** to reflect true continental scale: the Blackwood Forest is **hundreds of miles across** (not 15 miles), Sectors 5, 6, and 7 are connected across vast distances rather than a single small valley, Sector 1 is a massive mountain range, and neither Blackwood Basin nor the Drowned March is near Eagle's Nest, Vey's Fortress, Vael-Solaar, or the Harrowed Verge.
