# Page 01 — Strategy Selection & Lore-Seeded Premise

## What This Page Does
This is Step 1 of a 7-step forward-only adventure design workflow. On this page, the user chooses one or more writing strategy reference documents, optionally fills out creative direction preferences for a Dungeons & Dragons 5e adventure set in the Severed Valleys, and generates a premise grounded in the local lore catalog. After a premise is generated, the user can review and iterate on it or approve and lock Step 1 to unlock Step 2.

## Screenshots Included in This Folder
- **`screenshot.png`:** Shows the initial Step 1 input state where the user checks writing strategy documents, fills in optional creative brief fields, and clicks **Generate Premise**.
- **`screenshot-result.png`:** Shows the Step 1 review/results state displayed after a premise is generated. It presents the generated Working Title, Tone & Style, Core Premise, Stakes & Tension, 5e Adventure Goal, woven-in Severed Valleys Lore Seeds, the list of Writing Strategies copied into the job folder, and the post-generation iteration and approval controls (**Re-roll**, **Remix**, **Fine Tune**, **Reset**, and **Approve & Lock Pass 1**).

## Buttons, Controls, and Form Fields

### Global Navigation & Job Controls
- **Theme Switcher (`Azure Abyss`):** Opens a dropdown of saved visual themes and changes the active theme for the app.
- **Jobs (`Jobs (N)`):** Opens a list of all saved adventure job folders so the user can resume an existing adventure, switch between jobs, start a new one, or delete old jobs.
- **New Adventure (`+ New Adventure`):** Creates a fresh adventure job folder and resets the workspace to Step 1 with no generated content or hero artwork yet.
- **7-Pass Navigation Steps (`01` through `07`):** Shows progress across the 7 workflow stages. Step `01` is active; Steps `02` through `07` stay disabled until each preceding step is approved and locked. Completed steps remain clickable so the user can review earlier locked decisions.

### Writing Strategy Documents
- **Filter strategies (`Filter strategies...`):** Search field that filters the list of available writing strategy documents by title, filename, or summary text.
- **Selected Counter (`N selected`):** Displays how many strategy documents are currently checked. At least one document must be checked before generating a premise.
- **Strategy Checkboxes:** Each strategy item has a checkbox. Checking a strategy selects it to be copied into the active job folder and used as creative guidance when generating this adventure.

### Creative Brief Preferences (Optional)
- **Genre (`Genre`):** Optional dropdown to guide the adventure's genre (or leave blank to let the generator decide).
- **Adventure Style / Vibe (`Adventure Style / Vibe`):** Optional dropdown to guide the core play loop, such as Investigation, Heist, Rescue, Survival, or Diplomatic Standoff.
- **Target Party Level (`Target Party Level`):** Optional dropdown to set the 5e play tier (Tiers 1 through 4, or flexible).
- **Filter locations (`Filter locations...`):** Search field that narrows the options in the Severed Valleys Location dropdown.
- **Severed Valleys Location (`Severed Valleys Location`):** Optional dropdown of indexed locations from the Severed Valleys lore catalog so the user can anchor the premise to a specific place or leave it open.
- **Concept Seed / Spark (`Concept Seed / Spark`):** Single-line text field for an optional hook, visual image, rival faction, or "what if" idea.
- **Additional Preferences or Constraints (`Additional Preferences or Constraints`):** Multi-line text area for optional tone cues, pacing notes, specific NPCs to include, or creative constraints.

### Form Action Buttons
- **Reset Form:** Clears all checked strategies, search filters, and optional brief inputs, resetting Step 1 to a clean state.
- **Back to Result (shown only when editing after a premise has already been generated):** Returns to the generated premise view without discarding it.
- **Generate Premise:** Validates that at least one strategy is checked, copies the checked strategy files into the job folder, and requests a new lore-seeded premise.

### Post-Generation Iteration & Locking Buttons (Displayed Once a Premise Exists)
- **Re-roll:** Generates a completely different premise while keeping the user's selected strategies and brief inputs.
- **Remix:** Keeps the general creative direction of the current premise while introducing fresh twists.
- **Fine Tune:** Returns to the form pre-filled with the current strategy selections and brief inputs so the user can adjust them and regenerate.
- **Reset:** Clears all current Step 1 selections and returns to an empty form.
- **Approve & Lock Pass 1:** Permanently locks the premise and selected lore seeds for this job and unlocks Step 2.
