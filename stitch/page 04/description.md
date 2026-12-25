# Page 04 — Pass 04: Non-Linear Story Nodes

## Purpose
Pass 04 dismantles the linear Pass 02 plot into an open, non-linear web of explorable story nodes—explicitly without game mechanics yet. Each node pairs the party's surface expectation (from Pass 03) with a fragment of the hidden truth (from Pass 02), anchored by catalog NPC cues, silent environmental storytelling, physical handouts, and outbound connections leading to a decisive convergence reveal.

## Included Assets
- `screenshot.png` — Full-page capture of Pass 04 showing Opening Entry Point, Node Web Connectivity, 3 detailed Story Nodes, and Convergence Reveal (Azure Abyss theme).
- `hero.jpg` — Adventure hero artwork rendered in the compact top banner.
- `page.html` — Exact rendered HTML markup (referencing `./hero.jpg` and `./styles.css`).
- `styles.css` — Exact compiled stylesheet for Azure Abyss.

## Page Sections & Visual Hierarchy
1. **Compact Hero Banner:** Persistent atmospheric header strip from Pass 02.
2. **Pass Header:** `Pass 04 of 07 · Active gateway`.
3. **Opening Entry Point Callout (`.theme-hero`):** Highlighted gradient block showing the starting location, initial node IDs (`N1, N2`), and opening scene setup.
4. **Node Web Connectivity Strip:** Compact horizontal graph summary (`N1 -> N2, N3`, `N2 -> N3`, `N3 -> Convergence`) showing how every node connects non-linearly.
5. **Story Node Cards (`N1`, `N2`, `N3`, ...):** Each card structures:
   - Node ID, Title, and outbound link list
   - Two-column contrast: **Surface Expectation (Misunderstanding)** vs. **Hidden Truth Fragment**
   - **Catalog Entities Present:** Canonical IDs and observable behavioral signals
   - Three-column Discovery Channels: **NPC Cues**, **Environmental Cues**, and **Literal Handouts**
   - **Connections & Leads:** Specific triggers pointing to linked nodes
6. **Convergence & Reveal Trigger Callout (`.theme-hero`):** Summarizes the trigger condition, synthesis of the hidden truth, and bulleted decisive party choices.

## Interactive Controls & Buttons
- **Generate Story Nodes (Empty state CTA, before generation):** Fractures the locked Pass 2 story and Pass 3 opening into an interconnected node web.
- **Re-roll Story Nodes (`Re-roll Story Nodes`, secondary button):** Generates a new non-linear node topology and clue distribution while honoring locked Passes 1–3.
- **Approve & Lock Pass 4 (`Approve & Lock Pass 4`, success CTA):** Permanently locks the non-linear node web into the job folder and unlocks Pass 05 (Engine Routing).
- **Left Rail Steps `01`–`03`:** Completed with checkmarks and clickable for read-only review.
