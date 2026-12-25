# White Paper 01 — Two-Pass Narrative Invention and Development

**Version:** 1.0 • **Purpose:** A repeatable, falsifiable procedure for designing distinctive tabletop-roleplaying adventure concepts without forcing a complete plot too early.  
**Intended readers:** Gemini/Antigravity, GPT-6 Astra, other literary-development agents, and a human creative director.  
**Scope:** Platform-agnostic story development. PDF, print, miniatures, Foundry VTT, and other delivery platforms are downstream. No map construction, Foundry configuration, YAML migration, or software design is authorized by this paper.

## Abstract

A common failure of AI adventure ideation is **formal compliance without dramatic substance**: the output obeys a sequence of instructions yet defaults to familiar world-threatening spells, generic villains, or incongruous tonal extremes. Another is **first-pass dependence**: when the author asks for a meaningful revision, the agent either restates the premise, adds arbitrary complications, or replaces it wholesale. This framework tests a different process: first invent a compelling human situation in an environment that changes the situation; only then develop the situation into a discoverable, playable causal story.

The core hypothesis is **a plot mechanism becomes interesting when it pressures recognizable human needs, relationships, loyalties, or difficult choices**. This is a working design hypothesis, not a scientific law. The framework deliberately separates *invention* from *plot engineering*, and separates the quality of an initial concept from the ability to improve it in a second pass.

## 1. Design principles

1. **Human interest before genre machinery.** Invent a recognizable desire, loss, obligation, dilemma, or attachment. A magical disaster alone is not the story.
2. **Use a specific literary source as a creative foundation, never as a plot template.** Identify a book, film, or TV episode and describe what is attractive about its setting, atmosphere, structural tension, social situation, or perspective. Do not reuse its central plot or characters.
3. **The environment must exert pressure.** Change the location and the social conflict should change; otherwise the setting is decoration.
4. **Distinguish surface and cause.** What players initially believe should be reasonable given observable facts. The hidden story changes their interpretation rather than relying on an arbitrary surprise.
5. **Do not require violence as the engine.** Danger may exist, but mystery, comedy, aspiration, rivalry, intimacy, duty, fear, and loyalty can drive play.
6. **Agency precedes branching diagrams.** A decision is meaningful when players can understand its stakes, choose among viable approaches, and alter an outcome.
7. **No forced tonal pendulum.** “Darker” does not mean grotesquerie; “uplifting” does not mean harmless cuteness. Modulate urgency, loss, ambiguity, and hope on independent dimensions.
8. **Revision must preserve the good parts.** Explicitly mark the premise elements that are worth retaining before proposing changes.
9. **No false uniqueness claims.** Identify commonplace genre structures honestly, while assessing whether relationships and situation make the execution distinctive.
10. **Human judgment selects.** The agent presents alternatives, failure modes, and tradeoffs; it does not declare an artistic winner without a user-specified evaluation criterion.

## 2. Pass A — Creation: Invent situations, not finished adventures

### Required inputs
- Genre and general tone, if specified; otherwise do not infer an extreme.
- A **specific** book, film, or television source per candidate, with a short statement of the underlying attraction being translated.
- Desired playable character set: recognizable tropes or identities with concrete reasons to be together and something to lose.
- Optional boundaries: prohibited clichés, intensity, party maturity, comedy level, social topic, or intended duration. Do not infer absent constraints.

### Method

**A1. Extract attraction from source.** Describe one or two transferable elements: e.g., a public institution under pressure, an apparently safe place masking a social fracture, competing testimony, a journey whose logistics produce emotional conflict. Avoid retelling the source.

**A2. Name an ordinary human concern.** It may be belonging, reputation, debt, betrayal, professional achievement, a family promise, social exclusion, legacy, or care for someone vulnerable. Record whose concern it is and why it matters *now*.

**A3. Place it in an uncommon but plausible playable situation.** The unusual environment must shape what people can do, what they risk, and whom they trust. Example: a traveling culinary championship aboard airships creates logistical vulnerabilities, public stakes, occupational conflicts, and restricted compartments.

**A4. Create friction among people, not just goals.** Give participants competing legitimate priorities. At least one apparent obstacle should be understandable without being harmless. The social situation should support interaction, not merely exposition.

**A5. Identify what attracts PCs to inhabit the situation.** Give the playable character set specific roles and commitments, without requiring a particular class or character build. The party must have a credible reason to stay involved.

**A6. Stop before inventing a full plot.** Do not default to a secret cult, reality rift, blood ritual, sudden demon invasion, or conspiratorial murder as the first available explanation. Such devices are allowed when motivated by the situation, never as a shortcut.

### Compact output for candidate comparison
Each initial candidate must contain only:
1. **Descriptive working title** (short; no grandiose marketing name).
2. **Premise** (2–4 sentences; human concern + unusual situation + attractive tension).
3. **Playable character set** (recognizable roles with shared stakes).

For audit purposes, provide a *separate* compact appendix listing the source and extracted attraction, avoiding a bloated candidate list. Do not choose a winner.

### Pass A rejection diagnostics
- Would the premise remain the same if the environment were replaced with “a village”?
- Is the only incentive “a quest giver hires the party”?
- Does the output rely on a stock world-ending threat to generate urgency?
- Is “darkness” expressed only through increased cruelty?
- Are characters generic professions with no personal stake?
- Is the source influence a copied plot, rather than a transferred attraction?
If yes, flag for revision rather than automatically abandoning a promising fragment.

## 3. Pass B — Development: Discover the underlying story

Pass B occurs **only for concepts selected by the creative director**. Its purpose is to add causal coherence, emotional stakes, discovery, and player agency while retaining the elements that made the premise appealing.

**B0. Freeze strengths.** Name the 2–4 non-negotiable features of the selected premise. If you need to replace one, state why and ask before doing so.

**B1. Reconstruct the true sequence of events.** What actually happened, in chronological order? Distinguish physical actions, decisions, omissions, misunderstandings, and motives. The true history must be comprehensible without the final reveal.

**B2. Construct the surface situation.** What would competent, observant PCs reasonably believe on arrival? This is not a GM lie. It is a provisional interpretation supported by visible evidence and participants' statements.

**B3. Create evidence with causal origins.** Every clue exists because something happened, someone left a trace, or a witness perceived something. No magical omniscient clues appear solely to move the plot forward.

**B4. Use progressive reinterpretation.** Develop at least two moments when evidence changes the meaning of an earlier detail. Avoid an unexplained reversal that replaces the old story with an unrelated new story.

**B5. Place human stakes at the heart of the discovery.** Reveal why the event matters to someone the players have encountered or can plausibly care about. The hidden cause should not erase the human situation.

**B6. Specify meaningful agency.** Present at least two viable resolutions with materially different consequences. Neither should require the party to guess the author's intended single solution. An ethical choice may be more interesting than a combat result.

**B7. Check playability rather than literary neatness.** What will PCs *do*? Interview, compete, observe, protect, infiltrate, bargain, investigate, improvise, or fight? Do not turn the group into passive spectators awaiting the GM's monologue.

**B8. Deliberately perform the second wave.** Ask how to improve the current design without adding scale, gore, or arbitrary twists. Test one stronger relationship, one more consequential choice, one more interesting use of environment, and one improved discovery. Compare versions side by side.

## 4. Worked illustration: the airship culinary competition

This is a **process illustration**, not a prescribed adventure or a requirement to use this idea.

### Invention
- Human interest: people whose careers, reputations, and financial survival depend on a celebrated cooking competition.
- Uncommon environment: multiple airships whose kitchens, crew, supply chains, weather routes, and access controls materially shape the event.
- Immediate dramatic tension: a public contest combines rivalry and cooperation while one vessel faces a credible sabotage threat.
- Playable character set: contestant, sponsor's representative, crew specialist, event security investigator, culinary apprentice, and a competitor's advocate; each requires a credible reason to cooperate.

### Development
- True story: define who planned the interference, why, and how it affects a particular vessel. Motive must relate to the contest or its participants.
- Surface: PCs initially see a series of mishaps and accusations consistent with ordinary rivalry.
- Evidence: an altered supply manifest, an inconsistent maintenance report, and behavior reflecting an understandable but misleading personal secret. Each must have a traceable cause.
- Reinterpretation: a suspicious contestant may be protecting another person rather than engineering the sabotage.
- Agency: protect the vessel while exposing the culprit; negotiate a confession; interrupt the contest to protect those aboard; or choose another supported course.
- Second wave: improve the strongest human relationship and the player's dilemma, not the number of explosions.

## 5. A controlled experiment across agents

**Models to test:** Gemini in Antigravity (established corpus access); GPT-6 Astra at High or Extra High for a focused independent comparison. A cheaper Sol pass may be used as a baseline. Do not assume a winner in advance.

**Inputs:** Identical creative brief; identical source references; same number of requested candidates; same length caps. If models see different context or files, record the difference.

**Protocol:**
1. Generate 6 concepts via Pass A with each agent. Do not request finished one-shots.
2. Anonymize model names and blind-rate concepts using the rubric below.
3. Choose 2 concepts for Pass B. Give both models identical baseline descriptions.
4. Ask for a second-wave revision; prohibit global resets unless justified.
5. Blind-review the revisions and note which *specific* changes improve playability, emotional involvement, or distinctiveness.
6. Record duration and approximate usage alongside output quality; a small gain may not justify a costly model.

### Rubric, 0–4 per criterion
| Criterion | 0 | 2 | 4 |
|---|---|---|---|
| Human involvement | No recognizable stakes | Stakes stated, little felt | Specific vulnerable commitments and credible motives |
| Environmental necessity | Decoration | Some influence | Place materially determines conflict and options |
| Distinctiveness | Stock genre boilerplate | One memorable element | Distinct situation with coherent social dynamics |
| Causal integrity | Arbitrary or inconsistent | Mostly coherent | Each revelation follows prior actions and evidence |
| Player agency | Predetermined route | Limited alternate actions | Choices alter outcome with understandable costs |
| Second-wave improvement | Restatement/replacement | Cosmetic improvement | Substantive improvement while retaining strengths |

**Score is advisory.** Report criterion scores and evidence; do not collapse them into a single unquestioned quality judgment. A human reviewer makes the artistic decision.

### Required outputs
- `pass_a_candidates.md`: compact neutral list.
- `pass_b_story_engine.md`: true events, surface interpretation, clues, emotional stakes, alternatives.
- `revision_comparison.md`: before/after differences with reasons, not a wholesale rewrite.
- `evaluation.md`: rubric scores, exact examples, failures, and next experiment.

## 6. What the agent must not do

- Produce 20 superficial ideas when asked to develop 2 meaningful candidates.
- Reply with praise or a lecture reciting the brief.
- Inflate harmless premises into grotesque horror because the user asks for more tension.
- Convert every story into a cult, spell accident, portal, or generic villain.
- Treat compliance with the process as evidence of quality.
- Automatically decide the best premise on the user's behalf.
- Include Foundry implementation, map geometry, database design, or marketing copy until separately authorized.

## 7. Handoff to room-based adventure design

Only after the underlying dramatic situation and causal sequence have passed review should a separate agent translate it into a tabletop one-shot. The handoff contains: (a) true chronology; (b) NPC agendas and relationships; (c) what PCs initially believe; (d) clue provenance and reinterpretations; (e) meaningful decisions and consequences; (f) target tone and pacing; (g) playable roles. The room design then places evidence and decisions into spaces, tests alternative exploration orders, and respects configurable counts for social scenes, danger, and combat. **Do not assume the printed map or VTT represents the authored story structure.**

## 8. Pasteable launch instruction

> Read this entire white paper and apply its two-pass method. For now perform **Pass A only**: produce six compact candidates, each based on a specific named literary/film/TV source's underlying attraction but not its plot. Each candidate contains only a short descriptive working title, a 2–4 sentence premise, and a compelling playable character set. Favor recognizable human stakes in environments that materially shape the conflict. Do not create dungeon rooms, encounter counts, Foundry features, or full plots. Separately append a short source-attraction audit and identify clichés without picking a winner. Await my selection for Pass B.

---
**Status:** Experimental creative framework. Evaluate outputs against actual playability and human editorial standards before adoption.
