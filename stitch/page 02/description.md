# Page 02 — Pass 02: Linear Story Draft (The Hidden True Story)

## Purpose
Pass 02 expands the locked Pass 01 premise into the complete, hidden linear reality of the adventure—hydrating full Severed Valleys world-catalog entity and relationship records—and generates the adventure's **16:9 Hero Artwork** (`hero.jpg`) that remains anchored in the UI from Pass 02 through Pass 07.

## Included Assets
- `screenshot.png` — Full-page capture of the generated Pass 02 draft with Hero Artwork showcase (Azure Abyss theme).
- `hero.jpg` — Generated 16:9 adventure hero image displayed at the top of the workspace.
- `page.html` — Exact rendered HTML markup (referencing `./hero.jpg` and `./styles.css`).
- `styles.css` — Exact compiled stylesheet for Azure Abyss.

## Page Sections & Visual Hierarchy
1. **Hero Artwork Showcase (`JobHeroBanner`, showcase variant):**
   - Full-width 16:9 framed key-art illustration (`hero.jpg`) generated from the Pass 1 premise, with title, caption strip, and an expandable **Art Brief** toggle.
2. **Pass Header:** Displays `Pass 02 of 07 · Active gateway` (or `Locked` badge once approved), title, and subtitle.
3. **Locked Pass 1 Reference Accordion:** Collapsible summary bar referencing the locked Pass 1 working title, core premise, and stakes.
4. **Deeper Truth Summary Callout (`.theme-hero`):** High-emphasis gradient card articulating the core hidden truth behind the adventure.
5. **Causal Backstory:** Multi-paragraph chronological explanation of how events began before the party's arrival.
6. **World Catalog Entities & Motives:** 2-column grid of canonical Severed Valleys factions, NPCs, and locations showing their catalog ID, editorial status, canonical role, and story-specific motive, plus a counter of hydrated lore records.
7. **Literary & Emotional Architecture:** Structured cards covering Story Arc, Emotional Arc, Character Development, Audience Wants vs. Needs, Concrete Stakes, and numbered Key Dramatic Beats.
8. **The Linear True Story:** Long-form narrative prose block summarizing the full true plot from start to climax.

## Interactive Controls & Buttons
- **Art Brief Toggle (`Art Brief ▾` on the Hero Banner):** Expands or collapses the full image generation prompt stored in the job metadata.
- **Locked Pass 1 Reference Button (`Locked Pass 1 Reference · <Title> ▾`):** Expands or collapses a read-only panel displaying the locked Pass 1 Core Premise and Stakes for quick cross-checking.
- **Generate True Story & Hero Image (Empty state CTA, before generation):** Initiates Pass 2 lore hydration, linear story drafting, and hero image generation.
- **Re-roll Story Draft (`Re-roll Story Draft`, secondary button):** Discards the current Pass 2 draft and generates a fresh linear story draft from the locked Pass 1 inputs.
- **Approve & Lock Pass 2 (`Approve & Lock Pass 2`, success CTA):** Permanently locks the linear true story and canon entity motives into the job folder and unlocks Pass 03.
- **Left Rail Step `01`:** Now shows a green checkmark and is clickable for read-only review of locked Pass 01.
