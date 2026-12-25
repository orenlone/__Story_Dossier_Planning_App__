# WHITE PAPER: ENCOUNTER ARCHETYPES & GENERATION (v3.2)

**Subject:** The Orenlone Card Template, Archetype Taxonomy, and Authoring Guidelines **Context:** Orenlone Core / Content Development **Status:** **LOCKED FOR PRODUCTION**

## 1\. EXECUTIVE SUMMARY

This document establishes the canonical design standards for creating Open-World Events (formerly "Random Encounters") within the Orenlone architecture. To avoid repetitive, empty combat loops, all encounters must be authored as rich micro-narratives using the standardized "Orenlone Card" schema. Furthermore, every encounter must strictly adhere to one of the defined original archetypal tags (Combat, Social, Hazard, Puzzle, Urban, Crime, Dungeon, Defense, Recovery, Stealth, or Salvage) to guarantee diverse, engaging gameplay across the 14 Universal Stages.

---

## 2\. THE CANONICAL HANDOUT SCHEMA (The Orenlone Card)

Every encounter generated for the engine must be written using this exact structural template. It is designed to work both in the digital app (Smart Chat Cards) and the physical PDF, giving the DM everything they need in a single glance.

**\[HEADER\]**

* **Encounter Name:** Evocative Title (e.g., *The Dissonant Bard*).  
* **Type:** The canonical taxonomy tag (e.g., *Combat / Puzzle*).  
* **Trigger Condition:** Specific zone or reputation requirements (e.g., *Region 1 (Civilized Zones) / Neutral or Friendly Reputation*).  
* **App Tag:** Keywords for the sorting algorithm (e.g., *\#Magic \#Social \#SilverVirus*).

**\[THE READ ALOUD\]** A short, punchy description to instantly set the scene, focusing heavily on sensory data (sight, sound, smell, feel).

**\[THE SITUATION\]** What is actually happening. This outlines the hidden mechanic, the ticking clock, or the specific narrative twist that makes the encounter more than a static event.

**\[MECHANICS & STATS\]**

* **Enemy/NPC:** Specific names and links to the required Bestiary Stat Blocks (e.g., *BST-052 Data-Wisp*).  
* **Hazard:** The specific DCs for Saving Throws or Skill Checks required to interact with the environment.  
* **Loot:** Potential rewards (Reson, Etherium Cells, specific items).

**\[OUTCOMES & APP LOGIC\]**

* **Success:** State changes, Quest State transitions, Reputation shifts (e.g., *\+1 with Locals*), or XP.  
* **Failure:** Consequences, permanent World State changes, or hostile escalations.

---

## 3\. THE MASTER ENCOUNTER ARCHETYPES

To ensure gameplay variety, every encounter must be categorized using the established taxonomy. Below are the canonical archetypes, preserving the original design language and mechanics.

### Archetype 1: Puzzle / Hazard (The Escalating Anomaly)

A live, deteriorating situation locked to a visible Doom Clock. An NPC or environmental element worsens every round. Players must balance fending off threats with using specific Skill Checks to defuse the core problem before the clock hits zero.

* **Original Example (The Dissonant Bard):** "A Bard is playing an instrument that looks like a violin made of white bone. The music is soothing at first... But then, a screeching feedback loop cuts through the air. The violin flashes with silver veins. The crowd clutches their ears as the sound becomes physical pain."  
* **Mechanic:** The Bard takes 1d4 Sonic damage every round. Players must destroy the manifested Static-Wisps or use an Action (Performance/Arcana DC 12\) to tune the violin back to harmony, breaking the silver lock.

### Archetype 2: Recovery / Dungeon (The Quest Bridge)

A narrative breadcrumb that transitions players from random open-world exploration directly into an authored Side Mission. Resolving the encounter yields a Quest Item (a datapad, a map, a bloody satchel) that natively opens a Mission Dossier.

* **Original Example (Hunt or Be Hunted):** Encountering the heavily guarded Resonant Siphon.  
* **Mechanic:** Defeating the patrol or bypassing the exterior guards allows the party to recover the intel needed to breach the facility and stop Vancroft from torturing Kael.

### Archetype 3: Defense (Hold the Line)

The players stumble upon a vulnerable target or chokepoint just as a threat arrives. They cannot retreat; they must physically body-block enemies from reaching a specific square on the Universal Stage for a set number of rounds.

* **Original Example (The Intake):** "Something from the deep ocean is trying to crawl up the main pipe."  
* **Mechanic:** Hold the line at the grate. The players must survive the wave timer without the objective being destroyed or breached.

### Archetype 4: Social (The Ethical Dilemma)

A high-tension standoff or choice where drawing a weapon immediately causes a failure state or severe consequence. Success relies entirely on leverage, NPC disposition, and dialogue.

* **Original Example (The Sanctuary):** "A group of pacifist monks lives here. They are hiding a 'War Criminal' (a reformatted Battle Droid)."  
* **Mechanic:** The players must decide whether to turn the droid in for a bounty or help him hide, directly impacting Faction Reputation and future encounter weight modifications.

### Archetype 5: Hazard / Environmental (The Anomaly)

The map itself is the enemy. There are no traditional monsters to fight. A sudden shift in physics or weather requires group saving throws, clever gear usage, or immediate environmental interaction to survive.

* **Original Example (The Gravity Sickness):** "The gravity stabilizers in Low Tidelan are failing. People are floating away."  
* **Mechanic:** Players must reboot the local node before the district drifts into the sky, utilizing Acrobatics/Athletics and tech skills while suffering from fluctuating gravity effects.

### Archetype 6: Crime / Urban (The Intercept)

Taking place specifically on the "Sprawl" or "Market" maps, this involves interfering with or participating in illicit local activities. Highly volatile, with a strong risk of alerting local Hunter patrols.

* **Original Example (The Smuggler's Cut):** "Intercept a shipment of illegal 'Red Etherium' moving through the docks during the high tide fog."  
* **Mechanic:** Requires chases, pickpocketing, or intercepting a handoff without triggering an overwhelming law enforcement response.

### Archetype 7: Stealth (The Tactical Transit)

A purely tactical movement puzzle. The players must cross a hazardous area without triggering an overwhelming threat.

* **Original Example (The Open Ground):** Crossing the Obsidian Mirror-Flats. "You have to cross the flats to reach a target. There is zero cover."  
* **Mechanic:** Players must use "Refraction Cloaks" or move only when the cloud shadows pass to avoid detection by massive aerial threats or sniper patrols.

### Archetype 8: Salvage (The Breather)

An encounter focusing on economy and exploration. No ticking clocks, no immediate threats—just an interactive environmental object that rewards raw economy or lore.

* **Original Example (The Cable-Serpent):** "A mechanical snake is eating the roots \[in the Cyber-Root Mangroves\]."  
* **Mechanic:** Hunt it down or bypass it to harvest high-grade components (copper and fiber-optics) from the organic cables.

### Archetype 9: Combat (The Tactical Ambush)

A direct confrontation, but elevated by forcing the players to deal with a specific Orenlone environmental twist or enemy synergy.

* **Original Example (The Surge):** "Energy spikes are animating the rocks into 'Geomancers.'"  
* **Mechanic:** Survive the waves of enemies until the surge ends naturally, requiring the party to manage their resources over a prolonged, structured firefight.

---

## 4\. AUTHORING PIPELINE AND INTEGRATION

When expanding the base d20 tables into these fully fleshed-out encounters, the following rules apply:

1. **Map Pairing:** Every authored encounter must explicitly name one of the 14 Universal Stages (e.g., *01 \- The Sprawl*, *09 \- The Bridge*) to ensure zero-prep execution for the DM.  
2. **State Changes:** Outcomes must be definitive. The resolution of the encounter must explicitly dictate a state change (e.g., granting the players 100 Reson, modifying a World State Flag, or altering an NPC Disposition).  
3. **JSON Compatibility:** The final text output must remain strictly formatted to the Orenlone Card schema so it can be seamlessly parsed by the Encounter Engine's Smart Chat Card macro.

