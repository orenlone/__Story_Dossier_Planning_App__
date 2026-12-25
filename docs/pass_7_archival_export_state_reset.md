# Pass 7: Archival Export & State Reset

## Purpose
Compile all six locked passes from app state into a single, standardized, downloadable brainstorming dossier for permanent archival and future iteration, then cleanly reset the workspace for the next adventure concept. This pass ensures no adventure lives solely inside volatile session memory or gets lost between runs.

---

## Inputs & Data Sources
* **Locked Pass 1 Output:** Selected Strategy, User Form Inputs, Working Title, Lore Seeds Used, and Core Premise.
* **Locked Pass 2 Output:** Causal Backstory, Catalog Entities & Motives, Literary & Emotional Architecture, and The Linear True Story.
* **Locked Pass 3 Output:** Selected Flawed Opening Premise, Party Hook, Apparent Goal, and Reveal Alignment.
* **Locked Pass 4 Output:** Opening Entry Point, Non-Linear Story Nodes (NPC cues, environmental cues, literal handouts, connections), and Convergence & Reveal Trigger.
* **Locked Pass 5 Output:** Scene Routing Manifest (classifications, engine assignments, recipe tags) and Handoff & Chapter Flow Summary.
* **Locked Pass 6 Output:** Technical Scene Specifications (Foundry 5e structures and 5-point Agro Base Kit specifications) and Entry/Exit Handoff States.

---

## Processing Instructions (App & LLM Behavior)
1. **Format Without Altering:** Assemble all locked pass outputs verbatim into a clean, readable archival document. Do not rewrite, summarize, compress, omit, or delete any locked decisions from Passes 1–6.
2. **Enforce Standardized Dossier Structure:** Organize the exported document into clear, consistent sections so multiple dossiers across different genres (drama, rescue, survival, heist, etc.) can be compared and iterated on uniformly.
3. **No Editorializing or Market Judgment:** Do not append critiques, commercial viability scores, or unsolicited next-step pitches to the exported document.
4. **Generate Downloadable File:** Export the compiled dossier as a permanent file (`.md` primary, with optional `.docx` or `.pdf` export) using a standardized filename (e.g., `YYYY-MM-DD_<Working_Title_Slug>_Dossier.md`).

---

## Expected Output Schema (Archival Dossier Document)
* **Header & Metadata:** Working Title, Date Generated, Selected Writing Strategy (White Paper ID), and User Form Inputs.
* **Section 1 — Lore-Seeded Premise:** Lore Seeds Used and Core Premise (Pass 1).
* **Section 2 — The Hidden True Story:** Causal Backstory, World Catalog Entities & Motives, Literary & Emotional Architecture, and The Linear True Story (Pass 2).
* **Section 3 — The Flawed Opening Premise:** Selected Misunderstanding, Party Hook, Apparent Goal, and Reveal Alignment (Pass 3).
* **Section 4 — Non-Linear Adventure Web:** Opening Entry Point, Connected Story Nodes (with NPC cues, environmental cues, and literal handouts), and Convergence/Reveal Trigger (Pass 4).
* **Section 5 — Engine Routing & Handoff Map:** Scene Routing Manifest, Applied Recipe Tags, and Chapter Handoff Flow (Pass 5).
* **Section 6 — Technical Scene Specifications:** Full Vanilla Foundry 5e scene plans and 5-point Agro Base Kit presentation specs with entry/exit states (Pass 6).

---

## State & Reset Behavior
* **Export Gate:** User clicks **Export Dossier** to download the permanent archival file.
* **Workspace Reset:** After export is confirmed, user clicks **Clear & Start New Adventure** (protected by a confirmation dialog) to wipe all Pass 1–6 session state while keeping static app assets (the 8 writing-strategy white papers, Cloudflare Lore Catalog connection, and capability indexes) loaded and ready for the next story idea.