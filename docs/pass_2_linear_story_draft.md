# Pass 2: Linear Story Draft

## Purpose
Develop the Pass 1 premise into a complete, coherent linear story—the "true story" that underlies the adventure. This pass operates on the premise that an AI cannot construct a rich, believable non-linear RPG environment without first establishing a solid linear narrative, even though the linear structure will be dismantled in Pass 4.

---

## Inputs & Data Sources
* **Locked Pass 1 Output:** Selected Strategy, User Form Inputs, Working Title, Lore Seeds Used, and Core Premise (treated as canonical inspiration; cannot be deleted or omitted).
* **Selected Writing-Strategy White Paper (Full Text):** The complete text of the white paper chosen in Pass 1.
* **World Lore & NPC Catalog:** Full catalog fetched from the configured public Cloudflare URL (or public Git repository).

---

## Processing Instructions (LLM Behavior)
1. **Apply Literary Structure:** Construct the narrative with deliberate literary craft—character development, story arc, dramatic beats, emotional arc, concrete stakes, and what the audience wants versus needs.
2. **Execute the White Paper Method:** Follow the structural and analytical rules of the full selected white paper without compressing or skipping steps.
3. **Ground All Entities in the Lore Catalog:** Pull all people (NPCs), monsters, locations, and possible motives directly from the World Lore & NPC Catalog based on genuine story fit. Beyond what the catalog provides, the agent is free to invent connective details, events, and story tissue.
4. **Establish the Deeper Truth:** Ensure the linear story contains a causal, internally consistent reality (motives, past decisions, hidden truths) capable of supporting a meaningful reveal later without relying on coincidence or unrelated twists.
5. **Maintain Tone Calibration:** Build tension through concrete narrative and physical stakes (secrets, rival factions, ticking clocks, reputation, vulnerability) rather than defaulting to grimdark violence, murder, or plague.
6. **No Market Filtering:** Deliver the strongest narrative execution of the premise without judging commercial appeal or taste.

---

## Expected Output Schema (Locked to App State)
* **Causal Backstory:** The past decisions, motives, and history that created the present situation.
* **Catalog Entities & Motives:** Explicit list of Lore Catalog NPCs, monsters, and locations used, stating their canonical lore role and their specific motive in this story.
* **Literary & Emotional Architecture:** Breakdown of the story arc, key beats, character development, emotional arc, stakes, and audience wants/needs.
* **The Linear True Story:** Complete narrative account of what is actually happening, culminating in the deeper truth that will later be hidden from the players at the start of the adventure.

---

## State & Gate Behavior
* **Human Gate:** The workflow pauses here. The user must explicitly **Approve & Lock**, **Edit**, or **Re-roll** the story before unlocking Pass 3.
* **State Rule:** Once locked, Pass 2's output is preserved verbatim in app state. Downstream passes must never delete or omit these decisions, while treating them as canonical inspiration to interpret expansively.