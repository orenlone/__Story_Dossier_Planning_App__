# Pass 3: Flawed Opening Premises

## Purpose
Transform the locked Pass 2 True Story into a playable, surface-level opening presentation—a plausible distortion, red herring, or misunderstanding that hides the deeper truth from the players at the start of the session. This pass generates multiple distinct opening angles so the user can choose the strongest hook before the story is dismantled into non-linear scenes in Pass 4.

---

## Inputs & Data Sources
* **Locked Pass 1 Output:** Selected Strategy, Working Title, Lore Seeds Used, and Core Premise.
* **Locked Pass 2 Output:** Causal Backstory, Catalog Entities & Motives, Literary & Emotional Architecture, and The Linear True Story (treated as canonical inspiration; cannot be deleted or omitted).

---

## Processing Instructions (LLM Behavior)
1. **Conceal the True Story:** Treat the Pass 2 linear narrative as the hidden reality that the players will only uncover after the adventure begins.
2. **Generate Multiple Distinct Misunderstandings:** Produce **3 to 5 distinct candidate opening premises** (e.g., a misread omen, a half-truth told by an interested NPC, a cover story, a mistaken culprit, or an incomplete rumor). Each option must arise naturally from the exact facts and catalog entities established in Pass 2.
3. **Anchor the Party's Hook:** For every option, define why the 5e party gets involved and what their immediate, apparent goal is. Their reason for involvement must tie directly to the plot—even if their understanding of it is incomplete or skewed prior to the reveal.
4. **Keep Entry Simple, Reveal Earned:** Each opening must be immediately understandable at the table without a mythology lecture. When the Pass 2 truth is eventually revealed, it must plausibly reinterpret the opening facts rather than invalidating them or relying on coincidence.
5. **Preserve Tone Calibration:** Match the stakes and tone established in Pass 2 without defaulting to grimdark tropes or artificial lethality.

---

## Expected Output Schema (Locked to App State)
* **Candidate Opening Premises (3–5 Options):** Each candidate includes:
  * **Angle / Distortion Type:** Short label for the nature of the misunderstanding.
  * **Surface Premise:** What the party (and/or their initial contact) believes is happening.
  * **Party Hook & Apparent Goal:** Why the party takes the job or gets pulled in, and what they think they need to accomplish.
  * **Reveal Alignment:** Brief explanation of how this flawed opening maps back to the Pass 2 truth so the later reveal reframes the opening cleanly.
* **Selected Opening Premise:** The single candidate (or user-edited version) chosen and locked for downstream passes.

---

## State & Gate Behavior
* **Human Gate:** The workflow pauses here. The user must **Select** one candidate premise (with optional inline edits) or **Re-roll** for a new set of options, then **Approve & Lock** to unlock Pass 4.
* **State Rule:** Once locked, the chosen opening premise is preserved verbatim in app state alongside Passes 1 and 2. Downstream passes must never delete or omit these decisions, while treating them as canonical inspiration to interpret expansively.