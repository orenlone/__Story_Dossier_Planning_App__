# Page 03 — Pass 03: Flawed Opening Premises

## Purpose
Pass 03 conceals the locked Pass 02 Hidden True Story behind a playable surface misunderstanding, rumor, or cover story. It presents 4 distinct flawed-opening candidates, allows the designer to select the strongest player-facing hook, optionally refine the opening wording before locking, and locks the chosen angle to unlock Pass 04.

## Included Assets
- `screenshot.png` — Full-page capture of Pass 03 with 4 candidate cards and pre-lock editor (Azure Abyss theme).
- `hero.jpg` — Adventure hero artwork rendered in the compact top banner.
- `page.html` — Exact rendered HTML markup (referencing `./hero.jpg` and `./styles.css`).
- `styles.css` — Exact compiled stylesheet for Azure Abyss.

## Page Sections & Visual Hierarchy
1. **Compact Hero Banner (`JobHeroBanner`, banner variant):** Wide cropped atmospheric strip of the Pass 2 hero artwork with working title and caption.
2. **Pass Header:** `Pass 03 of 07 · Active gateway` title and workflow guidance.
3. **Candidate Selection Grid (2x2 Radio Cards):** Four selectable cards (`.theme-surface-chosen` on the active card, `.theme-surface-interactive` on unselected cards), each displaying:
   - Angle Title (e.g., *The Stalled Toll Quarantine*)
   - Surface Premise (what the party initially believes)
   - Party Hook, Apparent Goal, and Reveal Alignment (how the false assumption points toward the real Pass 2 truth)
4. **Optional Tweak Before Locking Panel:** Two side-by-side editable textareas bound live to the currently selected candidate so the designer can fine-tune wording before locking.

## Interactive Controls & Form Fields
- **Generate Opening Candidates (Empty state CTA, before generation):** Generates 4 distinct flawed opening angles grounded in the locked Pass 2 story.
- **Candidate Radio Cards (`input[type="radio"][name="pass3-candidate"]`):** Selects one of the 4 opening candidates as active and loads its wording into the pre-lock tweak fields below.
- **Surface Premise (`textarea#p3-surface`):** Editable multi-line field allowing direct refinement of what the party initially believes before locking Pass 03.
- **Party Hook & Apparent Goal (`textarea#p3-hook`):** Editable multi-line field allowing direct refinement of the party's initial call to action before locking Pass 03.
- **Re-roll All Candidates (`Re-roll All Candidates`, secondary button):** Replaces all 4 candidates with a fresh set of opening misunderstandings.
- **Approve & Lock Pass 3 (`Approve & Lock Pass 3`, success CTA):** Saves the selected candidate (including any manual wording tweaks), collapses Pass 03 into a locked hero summary card, and unlocks Pass 04.
- **Left Rail Steps `01`–`02`:** Completed with checkmarks and clickable for read-only review.
