# Page 06 — Pass 06: Technical Scene Specifications

## Purpose
Pass 06 loads full Field Matrix YAML recipes and Foundry 5e feature references **on demand** exclusively for the tags approved in Pass 05, generating complete story-level technical specifications for every scene (without raw programming code) and explicit entry/exit chapter handoff states.

## Included Assets
- `screenshot.png` — Full-page capture of Pass 06 showing both Vanilla Foundry 5e and 5-Point Agro Base Kit technical scene cards (Azure Abyss theme).
- `hero.jpg` — Adventure hero artwork rendered in the compact top banner.
- `page.html` — Exact rendered HTML markup (referencing `./hero.jpg` and `./styles.css`).
- `styles.css` — Exact compiled stylesheet for Azure Abyss.

## Page Sections & Visual Hierarchy
1. **Compact Hero Banner:** Persistent atmospheric header strip from Pass 02.
2. **Pass Header:** `Pass 06 of 07 · Active gateway`.
3. **On-Demand Technical Docs Loaded Accordion:** Collapsible disclosure listing the exact Field Matrix YAML paths and Foundry 5e reference IDs loaded for this job.
4. **Technical Scene Spec Cards (`N1`, `N2`, `N3`, ...):** Each card displays the Node ID, assigned engine badge, title, applied tags list, and an engine-tailored body:
   - **Vanilla Foundry 5e Spec Layout:**
     - Styled Read-Aloud blockquote (`.theme-quote`)
     - The Situation narrative
     - Two-column **Dialogue & Inquiry Beats** and **Skill Checks & Hazards**
     - **Handout Delivery** list
     - Optional **Tactical 5e Combat Setup** callout (`.theme-code`)
     - Two-column **Success** vs. **Failure / Escalation** outcomes
   - **Agro Base Kit 5-Point Spec Layout:**
     - `1. Scene Role & Reveal Fragment`
     - `2. Connected Areas & Environmental Cues` (areas, atmosphere/audio/VFX, silent visual cues)
     - `3. World Catalog NPCs & Physical Roles` (lore fit + real-time patrol/behavior pattern)
     - `4. Objectives, Handouts & Hidden Discovery` (primary goal, handouts, flanking/secret route)
     - `5. Outcomes Back to 5e` (3-column **Clean Success**, **Messy Success**, **Caught / Retreat**)
   - **Chapter Handoff Footer (every card):** Two-column **Entry State** and **Exit Handoff State** guaranteeing clean state handoffs between chapters.

## Interactive Controls & Buttons
- **Generate Technical Scene Specs (Empty state CTA, before generation):** Loads full approved recipe YAMLs and generates Pass 06 scene specifications.
- **On-Demand Technical Docs Loaded Toggle (`On-Demand Technical Docs Loaded (N approved references) ▾`):** Expands or collapses the monospace list of hydrated recipe and Foundry reference identifiers.
- **Re-roll Scene Specs (`Re-roll Scene Specs`, secondary button):** Regenerates the technical scene specifications while keeping locked Pass 5 routing and tags intact.
- **Approve & Lock Pass 6 (`Approve & Lock Pass 6`, success CTA):** Permanently locks the technical specifications and unlocks Pass 07 (Archival Export).
- **Left Rail Steps `01`–`05`:** Completed with checkmarks and clickable for read-only review.
