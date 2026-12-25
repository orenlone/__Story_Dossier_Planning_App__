# Page 06 — Technical Scene Specifications

## What This Page Does
This is Step 6 of the 7-step adventure workflow. It loads the full Field Matrix YAML recipes and Foundry 5e feature documentation on demand exclusively for the tags approved in Step 5, then generates complete, story-level technical scene specifications for every scene (without programming code), tailored to each scene's assigned engine along with explicit entry and exit chapter handoff states.

## Buttons, Controls, and Interactive Elements

### Global Navigation & Job Controls
- **Theme Switcher:** Switches the active theme across the application.
- **Jobs (`Jobs (N)`):** Opens the saved jobs list to switch, create, or delete adventure jobs.
- **New Adventure (`+ New Adventure`):** Starts a new empty adventure job at Step 1.
- **7-Pass Navigation Steps (`01` through `07`):** Steps `01` through `05` are marked complete and clickable for read-only review. Step `06` is active. Step `07` remains locked until Step `06` is approved.

### Persistent Adventure Context
- **Adventure Hero Banner:** Displays the adventure's hero artwork, working title, and caption carried over from Step 2.

### Technical Documentation & Scene Specs
- **On-Demand Technical Docs Loaded (`On-Demand Technical Docs Loaded (N approved references)` toggle button):** Expands or collapses the list of exact Field Matrix recipe files and Foundry 5e references loaded specifically for this job's approved Step 5 tags.
- **Vanilla Foundry 5e Scene Specifications:** Displays read-aloud text, situation summary, dialogue and inquiry beats, skill checks and hazards, handout delivery instructions, optional tactical 5e combat setup, success/failure outcomes, and entry/exit chapter handoff states.
- **Agro Base Kit Scene Specifications:** Displays the 5-point technical structure—scene role and reveal fragment, connected areas and audio/visual environmental cues, world catalog NPCs and real-time physical roles, objectives/handouts/flanking or secret discovery, three-tier outcomes returning to 5e (clean success, messy success, caught/retreat), and entry/exit chapter handoff states.

### Workflow Action Buttons
- **Generate Technical Scene Specs (shown before specs exist):** Fetches full documentation for every approved Step 5 tag and generates Step 6 technical scene specifications.
- **Re-roll Scene Specs:** Discards the current Step 6 specifications and regenerates them using the same locked Step 5 routing and tags.
- **Approve & Lock Pass 6:** Permanently locks the technical scene specifications and unlocks Step 7 (Archival Export).
