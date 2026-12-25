# Pass 6: Technical Scene Spec

## Purpose
Translate the approved Pass 5 engine assignments and recipe tags into concrete, story-level mechanical and presentation specifications for every scene. By loading only the full technical documentation for the specific tags approved in Pass 5, this pass defines how the adventure will actually be represented in **Vanilla Foundry 5e** and **Agro Base Kit** without overloading context or requiring programming code.

---

## Inputs & Data Sources
* **Locked Pass 1–5 Outputs:** Full preserved state, anchored by the Pass 4 Non-Linear Story Nodes and the Pass 5 Scene Routing Manifest (treated as canonical inspiration; cannot be deleted or omitted).
* **On-Demand Full Technical Recipes:** Detailed Foundry 5e feature docs and Agro Base Kit component/recipe specifications dynamically fetched by the app *only* for the exact tags approved in Pass 5.
* **Agro Base Kit Storytelling Brief:** Reference rules governing clean 5e handoffs, tone calibration, and the five required story-level inputs for Base Kit presentations.

---

## Processing Instructions (LLM Behavior)
1. **Use Only Loaded Recipes:** Build each scene strictly around the full technical recipes fetched for its approved Pass 5 tags. Do not invent unsupported Base Kit behaviors or pull in unapproved systems.
2. **Specify Vanilla Foundry 5e Scenes:** For every node routed to Vanilla Foundry 5e, define the turn-based RPG structure: NPC dialogue/inquiry beats, skill or lore discovery paths, moral dilemmas, dramatic reveals, handout delivery, and full tactical 5e combat setup where warranted.
3. **Specify Agro Base Kit Presentations:** For every node routed to Agro Base Kit, provide all five story-level inputs (no code required):
   * **Scene Role & Reveal Fragment:** What the party believes they are doing (surface misunderstanding) versus the physical truth or clue this space exposes.
   * **Connected Areas & Environmental Cues:** 1–3 linked rooms/wings, atmosphere, audio/VFX presentation cues, and 2–3 silent visual/scenery details.
   * **World Catalog NPCs & Physical Roles:** Which locked catalog NPCs/creatures are present, their lore fit, and their real-time behavior patterns (patrolling, guarding, avoiding a wing, reacting to sound/distractions).
   * **Objectives, Handouts & Hidden Discovery:** Primary goal aligned with the party's current belief, 1–2 discoverable handouts/props, and an optional flanking objective or proximity-revealed secret door holding a sharper piece of the true story.
   * **Outcomes Back to 5e:** Concrete state changes returning to 5e play for **Clean Success**, **Messy Success**, and **Caught/Retreat** (avoiding dead-end TPKs).
4. **Enforce Clean Engine Handoffs:** Guarantee that Base Kit runs as a self-contained real-time overlay and never mixes with the 5e Combat Tracker, explicitly stating what triggers entry into the presentation and what clues, alarms, or consequences carry back into 5e.
5. **Preserve Locked Decisions & Tone:** Retain every locked Pass 1–5 decision without deletion or omission, interpreting them expansively while maintaining concrete, non-grimdark stakes.

---

## Expected Output Schema (Locked to App State)
* **Technical Scene Specifications (Per Pass 4/5 Node):**
  * **Node ID, Title, & Assigned Engine:** Exact reference to the Pass 4 node and Pass 5 engine (`Vanilla Foundry 5e` or `Agro Base Kit`).
  * **Applied Recipes / Components:** Exact list of loaded recipe tags used in this scene.
  * **Scene Specification:** Complete mechanical and presentation breakdown (Foundry 5e scene structure OR the 5-point Agro Base Kit specification).
  * **Entry & Exit Handoff State:** What the party brings into the scene and how the outcomes (clues, items, alerts, NPC dispositions) feed into connected nodes.

---

## State & Gate Behavior
* **Human Gate:** The workflow pauses here. The user must explicitly **Approve & Lock**, **Edit**, or **Re-roll** the technical specs before unlocking Pass 7.
* **State Rule:** Once locked, Pass 6's technical specifications are preserved verbatim in app state alongside Passes 1–5 for final archival assembly in Pass 7.