# Google Stitch Handoff — Adventure Dossier Builder

- **Application:** 5e + Agro Base Kit Adventure Dossier Builder
- **Active Theme Captured:** Azure Abyss (`data-theme="azureabyss"`)
- **Viewport:** `1440px` desktop full-page captures (`screenshot.png`), responsive down to `390px` mobile (left rail collapses into an off-canvas drawer triggered by the top-left menu button).
- **Workflow Architecture:** Stateful, forward-only 7-pass pipeline. Each pass must be approved and locked before the next pass unlocks. Completed passes remain accessible for read-only inspection via the left navigation rail.

## Folder Structure

| Folder | Pass / Page | Primary Interactive Role | Included Files |
| :--- | :--- | :--- | :--- |
| `page 01/` | Pass 01 — Strategy & Premise | Writing strategy checklist, optional creative brief form, and premise iteration controls | `screenshot.png`, `screenshot-result.png`, `page.html`, `styles.css`, `description.md` |
| `page 02/` | Pass 02 — Linear True Story | 16:9 Hero Artwork showcase, Pass 1 reference drawer, canon entities, literary arcs, and linear story draft | `screenshot.png`, `hero.jpg`, `page.html`, `styles.css`, `description.md` |
| `page 03/` | Pass 03 — Flawed Openings | Compact Hero Banner, 4 selectable flawed-opening radio cards, and pre-lock wording tweak editors | `screenshot.png`, `hero.jpg`, `page.html`, `styles.css`, `description.md` |
| `page 04/` | Pass 04 — Non-Linear Nodes | Compact Hero Banner, opening entry point, node connectivity strip, interconnected story nodes, and convergence reveal | `screenshot.png`, `hero.jpg`, `page.html`, `styles.css`, `description.md` |
| `page 05/` | Pass 05 — Engine Routing | Compact Hero Banner, strict 1-engine-per-scene segmented toggles (`Vanilla Foundry 5e` vs. `Agro Base Kit`), and recipe tag manager | `screenshot.png`, `hero.jpg`, `page.html`, `styles.css`, `description.md` |
| `page 06/` | Pass 06 — Technical Specs | Compact Hero Banner, loaded recipe disclosure, and engine-specific technical scene specifications (Foundry 5e + 5-point Base Kit) | `screenshot.png`, `hero.jpg`, `page.html`, `styles.css`, `description.md` |
| `page 07/` | Pass 07 — Archival Export | Compact Hero Banner, verbatim compiled Markdown preview, clipboard copy, `.md` download, and new job launcher | `screenshot.png`, `hero.jpg`, `page.html`, `styles.css`, `description.md` |

## Persistent Application Shell (Present Across All 7 Pages)

1. **Top Navigation Header (`.theme-header`, sticky 56px):**
   - **Left:** Mobile drawer toggle (visible `< 1024px`) and brand title (`Adventure Dossier Builder`).
   - **Center:** Active adventure's working title and current pipeline progress (`Pass X of 7`).
   - **Right:**
     - **Theme Switcher (`#theme-picker-container`):** Opens a 102-theme dropdown selector powered by the standalone `Themes_App` bundle; persists selection in `localStorage`.
     - **Jobs (`Jobs (N)`):** Opens the Jobs Modal to resume, switch between, create, or delete saved job folders stored on disk (`./jobs/<jobId>/`).
     - **New Adventure (`+ New Adventure`):** Creates a brand-new job folder starting cleanly at Pass 1 (with no hero image yet).
2. **Left Primary Navigation Rail (`.theme-nav-primary`, 288px):**
   - Displays all 7 passes (`01` through `07`) with clear visual states: **Active** (highlighted gradient card + border), **Completed/Locked** (green checkmark icon, clickable to review), and **Locked/Upcoming** (padlock icon, disabled until prior pass locks).
   - Footer displays the active job's working title, disk path (`jobs/<jobId>`), and lock counter (`X of 6 passes locked`).
3. **Main Workspace Canvas (`.theme-main-canvas`):**
   - Uses a layered theme-native radial and linear gradient derived strictly from Azure Abyss CSS custom properties (`--theme-*`), framing a `max-w-5xl` centered content column.
   - Displays the **Hero Artwork** generated in Pass 2 as a full 16:9 showcase on `page 02` and as a compact atmospheric banner across `page 03`–`page 07`.
