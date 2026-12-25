# Page 05 — Scene Classification & Engine Match

## What This Page Does
This is Step 5 of the 7-step adventure workflow. It classifies every locked Step 4 story node by encounter archetype and assigns each scene strictly to a single play engine: either **Vanilla Foundry 5e** or **Agro Base Kit** (never both in the same scene). Before locking Step 5, the user can manually switch any scene's assigned engine and add or remove approved capability/recipe tags so Step 6 only loads full technical documentation for the exact tags approved here.

## Buttons, Controls, and Form Fields

### Global Navigation & Job Controls
- **Theme Switcher:** Switches the active theme across the application.
- **Jobs (`Jobs (N)`):** Opens the saved jobs list to switch, create, or delete adventure jobs.
- **New Adventure (`+ New Adventure`):** Starts a new empty adventure job at Step 1.
- **7-Pass Navigation Steps (`01` through `07`):** Steps `01` through `04` are marked complete and clickable for read-only review. Step `05` is active. Steps `06` and `07` remain locked until Step `05` is approved.

### Persistent Adventure Context
- **Adventure Hero Banner:** Displays the adventure's hero artwork, working title, and caption carried over from Step 2.

### Scene Routing & Tag Controls
- **Classify & Route Scenes (shown before routing exists):** Analyzes all Step 4 nodes against the encounter archetype guidelines and assigns each scene an initial engine and matching tags.
- **Routing Summary Counts:** Live readout of how many scenes are routed in total, how many are assigned to Vanilla Foundry 5e, and how many are assigned to Agro Base Kit.
- **Engine Toggle Buttons (`Vanilla Foundry 5e` / `Agro Base Kit` per scene):** Switches that scene between the two engines. Switching engines clears any tags from the previous engine and assigns a valid default tag from the newly selected engine so engines are never mixed within one scene.
- **Remove Tag Button (`×` on each approved tag):** Removes that tag from the scene's approved list. Hidden whenever a scene has only 1 tag left so every scene retains at least one valid tag.
- **Add Tag Dropdown (`Add a <Engine> recipe or capability tag...` per scene):** Lists only valid, unused tags belonging to that scene's currently selected engine (filtering out cross-engine or incompatible tags).
- **Add Tag Button (`+ Add Tag` per scene):** Adds the currently selected dropdown tag into that scene's approved tag list. Disabled until a tag is chosen in the dropdown.
- **Handoff & Chapter Flow Summary:** Read-only overview explaining how player state transitions cleanly between Vanilla Foundry 5e chapters and Agro Base Kit chapters.

### Workflow Action Buttons
- **Re-roll Scene Routing:** Discards the current routing manifest and generates a fresh engine classification and tag proposal.
- **Approve & Lock Pass 5:** Saves all manual engine switches and tag edits, locks Step 5 into read-only mode, and unlocks Step 6.
