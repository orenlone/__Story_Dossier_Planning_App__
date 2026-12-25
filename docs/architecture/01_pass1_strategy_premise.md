# 01 — Sub-App 1: Strategy Selection & Lore-Seeded Premise (Pass 1)

## 1. Purpose
Establish a concrete, playable D&D 5e adventure premise grounded in the Severed Valleys Lore Catalog and driven by one or more user-selected Writing Strategy white papers—without jumping ahead into a full linear plot or spoiler reveal.

---

## 2. Inputs & Data Sources
1. **Writing Strategy Docs (16 Local Files in `/docs/writing_strategy/`):**
   - Rendered as a clean checklist with a **checkbox at the beginning of each document** (showing filename/title, format badge `.md`/`.txt`/`.json`/`.docx`, and short 1-line summary).
   - User may check **one or multiple** strategies.
   - Supported extractors:
     - `.md` / `.txt`: raw UTF-8 text.
     - `.json` (e.g., *Stephen King's Writing Techniques Analyzed*): parsed text chunks extracted cleanly from `chunkedPrompt` / content nodes.
     - `.docx` (e.g., *TTRPG_Narrative_Concept_Method_White_Paper*): XML text extraction (`word/document.xml`).
   - **Job Folder Side-Effect:** When generating or locking Pass 1, every checked file is **copied verbatim** into `jobs/<jobId>/strategies/`.
2. **Unified Creative Brief Form (All Fields Optional Unless Noted):**
   - **Concept Seed / Spark** (short text area — optional user idea or blank for pure discovery)
   - **Genre** (optional dropdown: Mystery, Political Intrigue, Science-Fantasy, Folklore Horror, Frontier Survival, Caper, Exploration, Drama, Open / Surprise Me)
   - **Adventure Style / Vibe** (optional dropdown: Rescue, Heist, Investigation, Escort, Infiltration, Defense, Salvage, Diplomatic Standoff, Open / Surprise Me)
   - **Severed Valleys Location** (optional searchable dropdown populated directly from `/docs/lore_catalog/indexes/location-index.yaml`, grouped by `location_kind` such as Areas, Settlements, Points of Interest, plus "Any / AI Picks")
   - **Target Party Level** (optional dropdown: Tier 1 Lvl 1–4, Tier 2 Lvl 5–10, Tier 3 Lvl 11–16, Any)
   - **Extra Preferences / Constraints** (optional freeform notes)
3. **Severed Valleys Lore Catalog (Compact Seed Index):**
   - Server builds a compact seed shortlist from `canon-index.yaml` + `location-index.yaml` (all `canon` + `draft` entries), prioritizing entities/factions/NPCs/creatures tied to the selected Location (or a curated cross-section of locations, factions, and NPCs if "Any" is chosen).

---

## 3. Iteration Modes & UI Controls
To make brainstorming fast, clear, and expressive, the Pass 1 UI alternates cleanly between **Brief Form View** and **Clear Result Card View**:

| Button | Behavior |
|---|---|
| **Generate Premise** | Copies checked strategy files into `jobs/<jobId>/strategies/`, runs the Pass 1 LLM call, and displays the structured Premise Result Card. |
| **Re-roll** | Generates a **completely different** premise (passing previous working title/premise as an explicit exclusion list with higher creative divergence so it avoids repeating the same hook/cast). |
| **Remix** | Keeps the general territory/vibe of the current result, but injects **2–3 random creative twists** (e.g., swaps a faction motive, shifts a Severed Valleys sub-location, or flips a tension axis). |
| **Fine Tune** | Returns to the Brief Form **pre-filled** with the exact strategy checkboxes and form values from the last run so the user can tweak preferences and re-generate. |
| **Reset** | Clears all checkboxes and brief form fields back to blank defaults for a completely fresh start. |
| **Approve & Lock** | Writes `pass_1.json` as locked, copies final selected strategies to `jobs/<jobId>/strategies/`, updates `job.json` (`currentPass = 2`), and unlocks Pass 2. |

---

## 4. Structured Output Schema (`pass_1.json`)
```json
{
  "status": "draft | locked",
  "lockedAt": "ISO-8601 | null",
  "selectedStrategies": [
    { "filename": "string", "title": "string", "copiedPath": "strategies/..." }
  ],
  "briefInputs": {
    "conceptSeed": "string",
    "genre": "string",
    "adventureStyle": "string",
    "locationId": "string | null",
    "locationTitle": "string | null",
    "partyLevel": "string",
    "notes": "string"
  },
  "result": {
    "workingTitle": "string",
    "toneAndStyle": "string",
    "loreSeedsUsed": [
      { "id": "string", "title": "string", "recordType": "string", "editorialStatus": "canon | draft", "roleInPremise": "string" }
    ],
    "corePremise": "string",
    "stakesAndTension": "string",
    "adventureGoal": "string"
  }
}
```

---

## 5. API Endpoints
- `GET /api/references/pass1` — Returns list of all 16 writing strategy docs + Severed Valleys location options from `location-index.yaml`.
- `POST /api/jobs/:jobId/pass/1/generate` — Body: `{ mode: "generate" | "reroll" | "remix", selectedStrategies, briefInputs }`.
- `POST /api/jobs/:jobId/pass/1/lock` — Locks current Pass 1 draft and advances `job.json` to Pass 2.
