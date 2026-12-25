# Pass 1: Strategy Selection & Lore-Seeded Premise

## Purpose
Establish the foundational 5e adventure premise by combining a user-selected writing-strategy white paper with canonical seeds from the World Lore & NPC Catalog. This pass produces a complex, lore-aware premise—not a full linear story—so Pass 2 has grounded material to develop.

---

## Inputs & Data Sources
* **Writing-Strategy White Papers (8 Files):** Stored locally in the app. Presented to the user as a **radio-button list** (one option per white paper).
* **Dynamic Strategy Form:** Selecting a radio button loads that white paper's full text and dynamically renders the specific input fields required by that method (e.g., source work, genre/tone, core tension, or specific constraints defined in the paper).
* **World Lore & NPC Catalog:** Fetched from the configured public Cloudflare URL (or public Git repository) to provide canonical locations, factions, NPCs, monsters, and historical tensions as premise seeds.

---

## Processing Instructions (LLM Behavior)
1. **Ingest Full White Paper:** Read the entire selected writing-strategy white paper—do not summarize or skip its steps. Follow its premise-generation rules strictly.
2. **Seed With World Lore:** Pull concrete elements from the Lore Catalog (places, factions, historical events, or potential NPC/monster hooks) to ground the premise in the setting from the start.
3. **Define the 5e Adventure Goal:** Ensure the premise clearly frames a playable D&D 5e adventure situation with stakes and dramatic potential, without writing out the full linear plot or jumping ahead to the reveal.
4. **No Market Filtering:** Generate the premise on its dramatic and causal merits; do not critique or reject concepts based on commercial appeal or taste.

---

## Expected Output Schema (Locked to App State)
* **Selected Strategy:** Name/ID of the chosen white paper.
* **User Form Inputs:** Snapshot of the dynamic form fields submitted by the user.
* **Working Title:** Short, descriptive working title.
* **Lore Seeds Used:** List of specific Lore Catalog entries (locations, factions, entities, or lore hooks) woven into the premise.
* **Core Premise:** A concise, complex premise statement establishing the situation, stakes, and dramatic tension for a 5e party.

---

## State & Gate Behavior
* **Gate:** User may edit fields, re-roll the premise, or **Approve & Lock** to advance to Pass 2.
* **State Rule:** Once locked, Pass 1's output cannot be deleted or omitted by downstream passes, though Pass 2+ may interpret the locked premise expansively as canonical inspiration.