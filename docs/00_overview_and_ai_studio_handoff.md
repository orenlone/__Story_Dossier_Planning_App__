# Project Overview & AI Studio Handoff Specification
**App Name (Working):** 5e + Agro Base Kit Adventure Dossier Builder  
**Target Platform:** Google AI Studio (Build Mode)  
**Purpose:** A stateful, human-in-the-loop, 7-pass web application that guides the user from a writing-strategy white paper and world lore to a complete, archival D&D 5e + Agro Base Kit adventure brainstorming dossier.

---

## 1. Core Architectural Rules
* **Strict Sequential Passes:** Each pass runs as an isolated LLM call with its own system prompt and structured inputs. The app must never collapse multiple passes into a single generation.
* **Locked Outputs, Open Interpretation:** Once a pass is completed/approved, its output is locked in app state. Downstream passes must **never** delete, overwrite, or omit prior decisions. However, downstream passes must treat locked outputs as *canonical inspiration* to interpret expansively rather than as rigid, narrow constraints.
* **Human-in-the-Loop Gates:** Passes 2, 3, 5, and 6 require explicit user action (**Approve**, **Edit**, or **Re-roll**) before unlocking the next pass.
* **No Memory Dependency:** All pass conclusions persist in structured app state during a session, export to a permanent downloadable document in Pass 7, and clear cleanly on reset.

---

## 2. External Assets & Data Sources
The app manages four reference inputs directly (not summarized in chat):
1. **Writing-Strategy White Papers (8 Files):** Stored inside the app. Selected via radio buttons in Pass 1; the full text of the selected paper is injected into Passes 1 and 2.
2. **World Lore & NPC Catalog:** Fetched dynamically from a public Cloudflare URL (or public Git repository) so the app accesses canonical people, monsters, locations, and motives.
3. **Capability Indexes (Compact):** Two lightweight, pre-indexed reference files loaded in Pass 5 to prevent context overload:
   * *Vanilla Foundry 5e Capability Index*
   * *Agro Base Kit Recipe & Component Index*
4. **Full Technical Recipes (On-Demand):** Detailed Base Kit component specs and Foundry feature docs loaded **only** for the specific tags approved in Pass 5, used in Pass 6.

---

## 3. Global Creative Guardrails
* **5e + Base Kit Separation:** Agro Base Kit is a real-time interactive overlay for fast action, stealth, dramatic effects, audio, and cut scenes—not just "mini-games"—and never mixes with the 5e Combat Tracker.
* **Tone Calibration:** Never equate "higher stakes" with gore, murder, or plague. Dial tension through concrete narrative and physical stakes (tighter patrols, rival factions, ticking clocks, secrets/reputation) rather than grimdark over-correction.
* **No Market Judgment:** Generate strong candidates for human selection; never reject or filter concepts based on perceived commercial appeal or taste.

---

## 4. The 7-Pass Pipeline Summary
1. **Pass 1 — Strategy Selection & Lore-Seeded Premise:** Radio-button selection of a white paper renders its specific form inputs; generates a complex premise seeded by the Lore Catalog.
2. **Pass 2 — Linear Story Draft *(Human Gate)*:** Writes the full linear true story using the Pass 1 premise, full white paper, and Lore Catalog entities/motives.
3. **Pass 3 — Flawed Opening Premises *(Human Gate)*:** Generates multiple distorted/misunderstood opening premises from the Pass 2 truth for user selection or re-roll.
4. **Pass 4 — Non-Linear Story Nodes:** Strips the linear plot and fractures the truth into connected, story-driven, non-linear adventure steps (NPCs, scenery cues, handouts).
5. **Pass 5 — Scene Classification & Engine Match *(Human Gate)*:** Scans the compact Foundry and Base Kit capability indexes to classify each scene and assign the engine + recipe tags.
6. **Pass 6 — Technical Scene Spec *(Human Gate)*:** Loads only the full recipes approved in Pass 5 and defines the mechanical/presentation structure for each scene.
7. **Pass 7 — Archival Export & State Reset:** Formats all 6 locked passes into a downloadable archival document and clears app state for the next adventure.