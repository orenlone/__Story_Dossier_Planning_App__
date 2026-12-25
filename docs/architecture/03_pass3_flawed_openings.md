# 03 — Sub-App 3: Flawed Opening Premises (Pass 3)

## 1. Purpose
Hide the locked Pass 2 True Story behind a playable, surface-level opening misunderstanding, red herring, or cover story. Generates **3 to 5 distinct candidate opening premises** so the human designer can pick the sharpest hook before Pass 4 dismantles the story into non-linear scenes.

---

## 2. Inputs & Data Sources
- **Locked Pass 1 Output (`pass_1.json`):** Strategy metadata, Working Title, Lore Seeds, Core Premise.
- **Locked Pass 2 Output (`pass_2.json`):** Causal Backstory, Catalog Entities & Motives, Literary Architecture, Linear True Story, and Deeper Truth Summary.
- *(No raw Lore Catalog bulk dump needed here—entities and motives are already anchored in Pass 2.)*

---

## 3. LLM Processing Rules
- Treat Pass 2's Linear True Story as the **concealed reality** players only discover once play begins.
- Produce **4 distinct candidates** (within the 3–5 spec range), each using a different distortion mechanism—for example:
  - Misread omen or physical evidence
  - Half-truth told by a self-interested catalog NPC
  - Official cover story or bureaucratic misdirection
  - Mistaken culprit or reversed victim/perpetrator assumption
  - Incomplete local rumor
- Every candidate must:
  1. Arise organically from the exact facts and catalog entities locked in Pass 2.
  2. Anchor why the 5e party gets involved and what their immediate, apparent goal is.
  3. Be immediately graspable at the table without a mythology lecture.
  4. Map cleanly back to the Pass 2 truth so the later reveal *reinterprets* opening facts rather than invalidating them or relying on coincidence.
  5. Preserve Pass 2's tone calibration (no grimdark escalation).

---

## 4. UI & Gate Controls
- Displays candidate opening premises side-by-side / stacked as selectable cards (with radio/card selection indicator).
- Each card clearly highlights:
  - **Distortion Type / Angle**
  - **Surface Premise** (what the party thinks is happening)
  - **Party Hook & Apparent Goal**
  - **Reveal Alignment** (how Pass 2 reframes this opening)
- Selecting a card reveals an optional inline refinement area for the chosen candidate before locking (only while Pass 3 is still active/unlocked).
- **Buttons:**
  - **Generate Candidates** (initial trigger)
  - **Re-roll All Candidates** (generates a completely fresh batch of 3–5 angles)
  - **Approve & Lock Selection** (enabled once 1 candidate is chosen; locks `pass_3.json` and unlocks Pass 4)

---

## 5. Structured Output Schema (`pass_3.json`)
```json
{
  "status": "draft | locked",
  "lockedAt": "ISO-8601 | null",
  "candidates": [
    {
      "id": "opt-1",
      "angleType": "string",
      "surfacePremise": "string",
      "partyHook": "string",
      "apparentGoal": "string",
      "revealAlignment": "string"
    }
  ],
  "selectedCandidateId": "string | null",
  "selectedOpening": {
    "angleType": "string",
    "surfacePremise": "string",
    "partyHook": "string",
    "apparentGoal": "string",
    "revealAlignment": "string"
  }
}
```

---

## 6. API Endpoints
- `POST /api/jobs/:jobId/pass/3/generate` — Body: `{ mode: "generate" | "reroll" }`.
- `POST /api/jobs/:jobId/pass/3/lock` — Body: `{ selectedCandidateId, editedOpening? }`. Locks Pass 3 and advances `job.json` to Pass 4.
