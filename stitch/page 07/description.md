# Page 07 — Archival Export & Job Completion

## What This Page Does
This is Step 7 (the final step) of the 7-step adventure workflow. It deterministically compiles all six locked steps verbatim—including the Step 2 hero artwork reference, job metadata, selected writing strategies, lore seeds, linear true story, flawed opening, non-linear story nodes, engine routing manifest, and technical scene specifications—into a single standardized Markdown adventure dossier. The user can inspect the full Markdown preview, copy it to the clipboard, save and download the `.md` file, and start a fresh adventure job.

## Buttons, Controls, and Interactive Elements

### Global Navigation & Job Controls
- **Theme Switcher:** Switches the active theme across the application.
- **Jobs (`Jobs (N)`):** Opens the saved jobs list to switch, create, or delete adventure jobs.
- **New Adventure (`+ New Adventure`):** Starts a new empty adventure job at Step 1 while keeping completed jobs archived.
- **7-Pass Navigation Steps (`01` through `07`):** Steps `01` through `06` are all marked complete and clickable for read-only review. Step `07` is active (and records an exported timestamp once exported).

### Persistent Adventure Context
- **Adventure Hero Banner:** Displays the adventure's hero artwork, working title, and caption carried over from Step 2.

### Export & Preview Controls
- **Archival Filename & Save Status:** Shows the generated dated filename (for example `YYYY-MM-DD_<slug>_Dossier.md`) and whether the dossier is ready to export or has already been saved into the job folder's `export/` directory.
- **Copy Markdown (`Copy Markdown` button):** Copies the complete compiled Markdown dossier to the user's clipboard and temporarily changes to `Copied` to confirm.
- **Export Dossier (.md) (`Export Dossier (.md)` button):** Writes the verbatim Markdown file into the job folder's `export/` directory, marks the job as exported, and downloads the `.md` file in the browser.
- **Verbatim Markdown Dossier Preview:** Scrollable read-only preview of the exact compiled Markdown text along with its total word count and line count.
- **Start New Adventure (`Start New Adventure` button):** Creates a new blank job folder starting at Step 1 while keeping the finished job archived in the Jobs list. If clicked before the `.md` file has been exported, it prompts inline for confirmation (`Confirm Start New Job`) on the second click so the user does not accidentally skip downloading their dossier.
