# AI Agent Quick Start — 5e + Agro Base Kit Adventure Dossier Builder

You are operating the **5e + Agro Base Kit Adventure Dossier Builder** in **Agent Handoff Mode** (`AI_PROVIDER=agent-handoff`, the default — zero Gemini API keys required).

When the user asks you to run a pass (for example: *"Run Pass 1"*, *"Run the pending pass"*, or *"Run Pass 2 for job <jobId>"*), follow this exact loop:

1. **Read `jobs/ACTIVE_REQUEST.json`** to find the active `jobId`, `passNumber`, `requestFile`, `schemaFile`, `responseFile`, and (for Pass 2) `heroImageFile`.
2. **Read `requestFile`** (`jobs/<jobId>/handoff/pass_N_request.md`). It already bundles the exact System Instruction, locked prior passes, copied Writing Strategy docs, hydrated Severed Valleys Lore Catalog records, compact/on-demand Field Matrix YAML docs, and the required JSON Schema.
3. **For Pass 2 ONLY — Generate the 16:9 Hero Artwork:** Generate a painterly 16:9 concept-art image (no text, logos, or UI) based on your `heroImagePrompt` and save it to `jobs/<jobId>/assets/hero.png` (`.jpg` and `.webp` are also auto-detected).
4. **Write a single valid JSON object** matching `schemaFile` directly to `responseFile` (`jobs/<jobId>/handoff/pass_N_response.json`).
5. **Wait for the UI to auto-ingest** (polls `GET /api/jobs/:jobId` every 2.5s). Once validated, the app loads the draft into the UI, archives the file to `pass_N_response.imported.json`, and clears `jobs/ACTIVE_REQUEST.json`.
6. **Wait for the user to review & click `Approve & Lock Pass N ->`** before moving to Pass N+1. Never skip ahead or unlock/overwrite locked passes.

For complete pass-by-pass rules, validation traps, error recovery, and a copy-paste fresh-thread bootstrap prompt, read **`docs/AGENT_7_PASS_RUNBOOK.md`**.
