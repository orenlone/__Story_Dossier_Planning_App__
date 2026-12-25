# Pass 5: Scene Classification & Engine Match

## Purpose
Evaluate the locked Pass 4 Non-Linear Story Nodes, classify each scene by its dramatic and mechanical role, and assign the optimal delivery engine—**Vanilla Foundry 5e** or **Agro Base Kit**—along with specific capability/recipe tags. To prevent cognitive overload, this pass scans only compact, pre-built capability indexes rather than full technical documentation, deferring detailed mechanical design to Pass 6.

---

## Inputs & Data Sources
* **Locked Pass 1–4 Outputs:** Full preserved state, with primary focus on the Pass 4 Non-Linear Story Nodes (treated as canonical inspiration; cannot be deleted or omitted).
* **Vanilla Foundry 5e Capability Index (Compact):** Lightweight reference summarizing what standard turn-based Foundry 5e handles best (deliberate roleplay, social/inquiry, moral dilemmas, lore reveals, full tactical 5e combat).
* **Agro Base Kit Recipe & Component Index (Compact):** Lightweight reference cataloging Base Kit's full range of real-time interactive presentations—including multi-room exploration, stealth/infiltrations, chases/escapes, timed defenses, environmental puzzles, dramatic audio/visual effects, and cut scenes—framed broadly as interactive presentations rather than limited to "mini-games."

---

## Processing Instructions (LLM Behavior)
1. **Classify Each Story Node:** Determine the primary mechanical/experiential category for every Pass 4 node (e.g., Mystery, Social/Inquiry, Combat, Rescue, Infiltration, Cut Scene/Presentation).
2. **Route to the Right Engine:** Scan both compact capability indexes to decide whether each node is better served by deliberate, turn-based **Vanilla Foundry 5e** or real-time **Agro Base Kit** (faster action, spatial scale, immediate physical consequences, dramatic audio/VFX build-up, or cut scenes).
3. **Enforce Clean Engine Handoffs:** Never mix Agro Base Kit with the 5e Combat Tracker. Ensure the routing forms clean, self-contained handoffs between 5e scenes and Base Kit presentations.
4. **Select Exact Recipe Tags Only:** Attach the specific index tags or recipe IDs from the Foundry or Base Kit index that fit each scene. Do not write full technical specifications or implementation details in this pass—these tags exist solely to trigger targeted, on-demand documentation loading in Pass 6.
5. **Preserve Locked Decisions:** Retain every Pass 4 node, catalog NPC, environmental cue, and handout without deleting or omitting prior decisions, interpreting them expansively.

---

## Expected Output Schema (Locked to App State)
* **Scene Routing Manifest (Per Pass 4 Node):**
  * **Node ID & Title:** Exact reference to the Pass 4 node.
  * **Scene Classification:** Primary experiential type (e.g., Mystery, Combat, Social/Inquiry, Rescue, Cut Scene).
  * **Assigned Engine:** `Vanilla Foundry 5e` or `Agro Base Kit`.
  * **Routing Rationale:** Concise justification of how the chosen engine elevates the player experience and pacing for this node.
  * **Selected Index Tags / Recipe IDs:** Exact capability/component tags pulled from the compact index (used by the app to fetch full docs in Pass 6).
* **Handoff & Chapter Flow Summary:** Brief map confirming clean transitions between 5e chapters and Base Kit presentations with zero combat-tracker overlap.

---

## State & Gate Behavior
* **Human Gate:** The workflow pauses here. The user must explicitly **Approve & Lock**, **Edit** (e.g., reassign an engine or swap recipe tags), or **Re-roll** before unlocking Pass 6.
* **State Rule:** Once locked, Pass 5's engine assignments and recipe tags are preserved verbatim in app state. Downstream passes must never delete or omit these decisions, while treating them as canonical inspiration to interpret expansively.