# Page 07 — Pass 07: Archival Export & Job Completion

## Purpose
Pass 07 is the final archival compilation stage. It deterministically compiles all six locked passes verbatim (including the Pass 2 Hero Artwork link, selected strategy metadata, lore seeds, linear true story, locked flawed opening, non-linear story nodes, engine routing manifest, and technical scene specifications) into a standardized Markdown adventure dossier, writes an archival copy into the job folder's `export/` directory, and offers one-click clipboard copy, file download, and starting a new job.

## Included Assets
- `screenshot.png` — Full-page capture of Pass 07 showing the export hero bar, live verbatim Markdown preview pane, and job completion footer (Azure Abyss theme).
- `hero.jpg` — Adventure hero artwork rendered in the compact top banner.
- `page.html` — Exact rendered HTML markup (referencing `./hero.jpg` and `./styles.css`).
- `styles.css` — Exact compiled stylesheet for Azure Abyss.

## Page Sections & Visual Hierarchy
1. **Compact Hero Banner:** Persistent atmospheric header strip from Pass 02.
2. **Pass Header:** `Pass 07 of 07 · Active gateway` (transitions to `Locked` badge with export timestamp once exported).
3. **Standardized Archival Dossier Action Bar (`.theme-hero`):** High-emphasis gradient card showing the auto-generated dated filename (`YYYY-MM-DD_<slug>_Dossier.md`), export save status/path (`jobs/<jobId>/export/<filename>`), and primary export buttons.
4. **Verbatim Markdown Dossier Preview:** Scrollable code-styled preview pane (`.theme-code`) displaying the complete compiled Markdown text verbatim alongside a live tabular **word count & line count** header.
5. **Job Completion Footer:** Short guidance note paired with the **Start New Adventure** action.

## Interactive Controls & Buttons
- **Copy Markdown (`Copy Markdown`, secondary button):** Copies the entire compiled Markdown dossier to the user's clipboard and briefly confirms with a green checkmark (`Copied`).
- **Export Dossier (.md) (`Export Dossier (.md)`, primary CTA):** Writes the verbatim Markdown dossier into `jobs/<jobId>/export/<filename>`, marks the job status as `exported`, and triggers a browser file download of the `.md` file.
- **Start New Adventure (`Start New Adventure`, secondary footer button):** Creates a clean new job folder starting at Pass 01 while keeping this completed job archived in the Jobs list. If the user clicks it before downloading the `.md` file, a non-blocking inline confirmation prompt (`Not yet downloaded — click again to start a new job anyway.`) appears and the button label updates to `Confirm Start New Job`.
- **Left Rail Steps `01`–`06`:** All 6 prior passes display green checkmarks and remain clickable for read-only inspection at any time.
