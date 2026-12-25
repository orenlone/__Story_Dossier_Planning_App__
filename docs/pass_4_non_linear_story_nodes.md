# Pass 4: Non-Linear Story Nodes

## Purpose
Dismantle the linear Pass 2 narrative and reassemble its foundational truths into a connected, non-linear web of explorable adventure steps. This pass is driven purely by story logic and environmental storytelling—it does not assign game mechanics, Foundry 5e rules, or Agro Base Kit components.

---

## Inputs & Data Sources
* **Locked Pass 1 Output:** Selected Strategy, Working Title, Lore Seeds Used, and Core Premise.
* **Locked Pass 2 Output:** Causal Backstory, Catalog Entities & Motives, Literary & Emotional Architecture, and The Linear True Story.
* **Locked Pass 3 Output:** Selected Flawed Opening Premise, Party Hook, Apparent Goal, and Reveal Alignment.

---

## Processing Instructions (LLM Behavior)
1. **Scrap the Linear Plot:** Remove the fixed chronological sequence from Pass 2 so the adventure functions as an open scenario with a goal rather than a railroaded story.
2. **Fracture the Truth Into Discoverable Components:** Break the hidden Pass 2 truth into distinct, bite-sized story fragments that contradict or reframe the Pass 3 Flawed Opening Premise. Distribute these fragments across three discovery channels:
   * **NPC Interaction:** Dialogue, evasions, behaviors, or motives displayed by the locked Lore Catalog NPCs.
   * **Environmental Cues:** Scenery, spatial layout, physical traces, and visual contradictions that communicate backstory silently.
   * **Literal Handouts:** Tangible in-world artifacts such as notes, letters, ledgers, signets, or maps.
3. **Build Connected, Non-Linear Nodes:** Organize the fragments into linked story nodes (locations, situations, or encounters) that the party can approach in multiple orders. Define how each node connects to others via clues, leads, or consequences.
4. **Keep Mechanics Out of This Pass:** Focus strictly on *what* exists in the world, *who* is there, and *what truth* can be uncovered. Do not prescribe 5e skill DCs, combat stat blocks, or Agro Base Kit technical implementations.
5. **Preserve Locked Decisions:** Retain all canonical entities, motives, and stakes from Passes 1–3 without deleting or omitting prior decisions, interpreting them expansively to enrich the scenario.

---

## Expected Output Schema (Locked to App State)
* **Opening Entry Point:** Where the party starts under the Pass 3 Flawed Opening Premise and the initial leads pointing into the node web.
* **Non-Linear Story Nodes (List of Connected Nodes):** Each node includes:
  * **Node ID & Title:** Unique identifier and descriptive name.
  * **Story Role:** What the party expects to find here (surface belief) vs. what deeper truth fragment is actually present.
  * **Catalog NPCs & Entities Present:** Which locked Lore Catalog characters/creatures are here and how their presence or behavior signals their motive.
  * **Discovery Channels:**
    * *NPC Cues:* Specific information, reactions, or contradictions surfaced through interaction.
    * *Environmental Cues:* 2–3 concrete visual/scenery details telling the story without exposition.
    * *Literal Handouts:* Specific notes, letters, maps, or physical props discoverable here.
  * **Connections & Leads:** Which other Node IDs this node points to, and what triggers or clues link them.
* **Convergence & Reveal Trigger:** How the accumulated fragments from any viable path through the nodes bring the Pass 2 True Story into focus and force a decisive resolution.

---

## State & Gate Behavior
* **Gate:** Locks automatically to app state upon completion (with optional user inline edit or re-roll) and unlocks Pass 5.
* **State Rule:** Once locked, Pass 4's non-linear node web is preserved verbatim in app state. Downstream passes must never delete or omit these story nodes, while treating them as canonical inspiration to interpret expansively.