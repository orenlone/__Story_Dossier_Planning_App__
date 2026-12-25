# Page 01 — Pass 01: Strategy Selection & Lore-Seeded Premise

## Purpose
Pass 01 is the entry gateway of the 7-pass Adventure Dossier Builder. It lets the designer select one or more local Writing Strategy white papers (copied directly into the active job folder), optionally steer the adventure's genre, style, party level, Severed Valleys location, and concept spark, and generate a grounded 5e premise. Once generated (shown in `screenshot-result.png`), the user can iterate freely before approving and locking Pass 01 to unlock Pass 02.

## Included Assets
- `screenshot.png` — Primary Strategy Selection & Creative Brief Form state (Azure Abyss theme).
- `screenshot-result.png` — Generated Premise Result state prior to locking.
- `page.html` — Exact rendered HTML markup of the form state.
- `styles.css` — Exact compiled stylesheet (Azure Abyss tokens, semantic roles, theme picker, Tailwind + app styles).

## Interactive Controls & Form Fields

### Persistent Shell Controls (Header & Left Rail)
- **Theme Switcher (`Azure Abyss ▾`):** Opens the 102-theme dropdown picker and switches CSS custom property themes live.
- **Jobs (`Jobs (N)`):** Opens the saved jobs modal to switch between or delete existing adventure folders.
- **New Adventure (`+ New Adventure`):** Starts a brand-new empty job folder at Pass 01.
- **Left Rail Steps (`01`–`07`):** Step `01` is marked **Active**; steps `02`–`07` are disabled with padlock icons until earlier passes lock.

### Section 1: Writing Strategy Documents
- **Filter strategies input (`type="search"`):** Real-time keyword filter narrowing the scrollable grid of bundled `.md`, `.txt`, `.docx`, and `.json` writing strategy documents.
- **Selection counter (`N selected`):** Live tabular count of checked strategy documents. At least one document is required before submitting.
- **Strategy checkboxes (2-column scrollable grid):** Clicking any card toggles selection (`.theme-surface-chosen` when checked). Selected files are physically copied into `jobs/<jobId>/strategies/` and fed into every downstream pass.

### Section 2: Creative Brief Preferences (Optional)
- **Genre (`select#brief-genre`):** Optional genre steer (`Open / Surprise me`, `Mystery`, `Political Intrigue`, `Science-Fantasy`, `Folklore Horror`, `Frontier Survival`, `Caper`, `Exploration`, `Drama`, `Arcane Investigation`).
- **Adventure Style / Vibe (`select#brief-style`):** Optional play-loop steer (`Rescue`, `Heist`, `Investigation`, `Infiltration`, `Escort`, `Defense`, `Salvage`, `Diplomatic Standoff`, `Survival`, `Caper`).
- **Target Party Level (`select#brief-level`):** Optional 5e play tier (`Flexible 5e tier`, Tiers 1–4).
- **Filter locations input (`type="search"`):** Narrows the Severed Valleys catalog location dropdown.
- **Severed Valleys Location (`select#brief-location`):** Selects a canonical location from the local Severed Valleys lore catalog (or leaves it open to any indexed location).
- **Concept Seed / Spark (`input#brief-seed`):** Single-line hook, visual image, rival faction, or "what if" seed.
- **Additional Preferences or Constraints (`textarea#brief-notes`):** Multi-line field for tone cues, pacing notes, or specific NPCs/constraints.

### Form Footer Actions
- **Reset Form (`Reset Form`):** Clears all checked strategies, filters, and brief fields and resets Pass 01 draft data.
- **Back to Result (`Back to Result`, shown only when editing after a draft exists):** Returns to the generated premise result without regenerating.
- **Generate Premise (`Generate Premise`, primary CTA):** Validates that at least one strategy is checked, copies selected strategy files into the job folder, and triggers Pass 01 generation.

### Generated Result View Actions (see `screenshot-result.png`)
- **Re-roll:** Generates a completely different premise using the same selected strategies and brief constraints.
- **Remix:** Keeps the general creative direction while injecting fresh twists.
- **Fine Tune:** Reopens the form pre-filled with the current strategy selections and brief inputs for manual edits.
- **Reset:** Clears all selections and returns to a blank Pass 01 form.
- **Approve & Lock Pass 1 (success CTA):** Permanently locks Pass 01's premise and lore seeds, updates the job title, and unlocks Pass 02.
