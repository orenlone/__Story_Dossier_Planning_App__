# 07 — Sub-App 7: Archival Export & Job Completion (Pass 7)

## 1. Purpose
Compile all six locked passes from the active job folder **verbatim** into a standardized, permanent, downloadable Markdown Adventure Dossier (`.md`) without rewriting, compressing, omitting, or editorializing any locked decision—then cleanly conclude the job and allow starting a fresh adventure job.

---

## 2. Deterministic Compilation (Zero LLM Alteration)
Pass 7 runs a **pure deterministic TypeScript compiler** (`compileDossierMarkdown(job)`), not an LLM rewrite. This guarantees:
- **100% verbatim fidelity** to every locked decision from Passes 1–6.
- **Zero hallucinations, compression, or unsolicited market critiques.**
- **Identical standardized dossier structure** across all genres and runs so multiple exported dossiers can be compared and iterated on side-by-side.

---

## 3. Exported Markdown Dossier Structure
Filename pattern:
`YYYY-MM-DD_<working-title-slug>_Dossier.md`

Saved copy inside the job folder:
`jobs/<jobId>/export/YYYY-MM-DD_<working-title-slug>_Dossier.md`

Document sections:
1. **Header & Metadata**
   - Working Title, Job ID, Date Generated, Selected Writing Strategy Files (copied into `strategies/`), and Pass 1 Brief Inputs.
2. **Section 1 — Lore-Seeded Premise (Pass 1)**
   - Tone & Style, Lore Seeds Used (with Catalog IDs & status), Core Premise, Stakes & Tension, Adventure Goal.
3. **Section 2 — The Hidden True Story (Pass 2)**
   - Causal Backstory, World Catalog Entities & Motives, Literary & Emotional Architecture, The Linear True Story, Deeper Truth Summary.
4. **Section 3 — The Flawed Opening Premise (Pass 3)**
   - Selected Distortion Angle, Surface Premise, Party Hook, Apparent Goal, Reveal Alignment.
5. **Section 4 — Non-Linear Adventure Web (Pass 4)**
   - Opening Entry Point, Connected Story Nodes (`N1..Nn` with Surface Expectation vs. Hidden Truth, Catalog Entities Present, NPC Cues, Environmental Cues, Literal Handouts, Connections), Convergence & Reveal Trigger.
6. **Section 5 — Engine Routing & Handoff Map (Pass 5)**
   - Scene Routing Manifest table & rationale (strictly `Vanilla Foundry 5e` vs. `Agro Base Kit`), Selected Capability / Field Matrix Tags, Chapter Handoff Flow Summary.
7. **Section 6 — Technical Scene Specifications (Pass 6)**
   - Loaded On-Demand Recipe References, followed by every scene's complete Foundry 5e Spec OR 5-Point Agro Base Kit Spec + Entry/Exit Handoff States.

---

## 4. UI & Completion Controls
- **Live Archival Dossier Preview:** Clean, scrollable Markdown preview of the compiled dossier with a quick section jump list.
- **Primary Action — Export Dossier (`.md`):**
  - Writes the `.md` file into `jobs/<jobId>/export/`, marks `job.json` as `status: "exported"` with `exportedAt`, and triggers an immediate browser file download.
- **Secondary Action — Copy Raw Markdown:** One-click clipboard copy for pasting directly into Obsidian, Notion, or Git repos.
- **Start New Adventure Job:**
  - Protected by a simple confirmation modal if the dossier hasn't been downloaded yet.
  - Creates a brand-new clean job folder (`jobs/<newJobId>/`) starting at Pass 1, while keeping the completed job archived in `./jobs/` and all static local corpora (`/docs/*`) intact.

---

## 5. API Endpoints
- `GET /api/jobs/:jobId/export/preview` — Returns compiled Markdown string and standardized filename.
- `POST /api/jobs/:jobId/export/markdown` — Writes the `.md` file to `jobs/<jobId>/export/`, marks `job.json` exported, and streams the `.md` file download.
