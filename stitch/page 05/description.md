# Page 05 — Pass 05: Scene Classification & Engine Match

## Purpose
Pass 05 classifies every locked Pass 04 story node against the Encounter Archetypes White Paper and assigns each scene strictly to a single execution engine—either **Vanilla Foundry 5e** or **Agro Base Kit** (never mixed within the same scene). The designer can interactively override engine assignments and curate approved capability/recipe tags before locking so Pass 06 loads full technical documentation exclusively for the approved tags.

## Included Assets
- `screenshot.png` — Full-page capture of Pass 05 with live engine toggles, approved tags, and tag selector controls (Azure Abyss theme).
- `hero.jpg` — Adventure hero artwork rendered in the compact top banner.
- `page.html` — Exact rendered HTML markup (referencing `./hero.jpg` and `./styles.css`).
- `styles.css` — Exact compiled stylesheet for Azure Abyss.

## Page Sections & Visual Hierarchy
1. **Compact Hero Banner:** Persistent atmospheric header strip from Pass 02.
2. **Pass Header:** `Pass 05 of 07 · Active gateway`.
3. **Routing Summary Strip:** Displays total routed scenes, count assigned to `Vanilla Foundry 5e`, count assigned to `Agro Base Kit`, and the `Strict 1-engine-per-scene rule enforced` invariant.
4. **Scene Routing Manifest Cards (`N1`, `N2`, `N3`, ...):** One interactive card per story node containing:
   - Node ID, Encounter Archetype label, and Scene Title
   - Segmented Engine Switch (`Vanilla Foundry 5e` | `Agro Base Kit`)
   - Routing Rationale paragraph
   - Approved Capability / Recipe Tags list (`.theme-code` rows with monospace `tagId` and human label)
   - Inline tag-addition toolbar (`select` dropdown + `+ Add Tag` button)
5. **Handoff & Chapter Flow Summary (`.theme-hero`):** High-emphasis gradient card describing how chapter transitions cleanly pass state between Foundry 5e and Agro Base Kit scenes.

## Interactive Controls & Form Fields
- **Classify & Route Scenes (Empty state CTA, before generation):** Runs initial scene classification and engine/tag matching across all Pass 4 nodes.
- **Engine Segmented Toggle (`Vanilla Foundry 5e` / `Agro Base Kit` per scene):** Switches a scene's assigned engine. To enforce the 1-engine-per-scene invariant, switching engines automatically clears tags from the previous engine and seeds a valid default tag from the newly selected engine's catalog.
- **Remove Tag Button (`×` on each tag row):** Removes an approved tag from that scene (hidden when only 1 tag remains, ensuring every scene keeps at least one valid tag).
- **Add Tag Dropdown (`select` per scene):** Lists only remaining valid capability or Foundry-compatible Field Matrix recipe tags belonging to that scene's currently assigned engine (cross-engine tags are strictly filtered out).
- **Add Tag Button (`+ Add Tag`):** Appends the selected tag from the dropdown into the scene's approved tag list; disabled until a tag is chosen.
- **Re-roll Scene Routing (`Re-roll Scene Routing`, secondary button):** Regenerates the entire scene classification and routing proposal from locked Pass 4.
- **Approve & Lock Pass 5 (`Approve & Lock Pass 5`, success CTA):** Persists all manual engine switches and tag edits, locks Pass 5 (converting toggles into read-only engine labels), and unlocks Pass 06.
- **Left Rail Steps `01`–`04`:** Completed with checkmarks and clickable for read-only review.
