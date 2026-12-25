import type { AIProviderMode } from '../../shared/types';

/**
 * Single switch controlling how Passes 1–6 are fulfilled.
 *
 * - 'agent-handoff' (default): Gemini API calls are completely deactivated and hidden.
 *   Each pass writes a complete prompt + schema package to `jobs/<jobId>/handoff/`
 *   and `jobs/ACTIVE_REQUEST.json` so your coding assistant (or Antigravity / Codex later)
 *   can fulfill it seamlessly with zero API keys.
 *
 * - 'gemini': Re-activates direct server-side Gemini API calls via `geminiClient.ts`.
 *   To turn Gemini back on later, set `AI_PROVIDER=gemini` in `.env` (or change DEFAULT_PROVIDER).
 */
const DEFAULT_PROVIDER: AIProviderMode = 'agent-handoff';

export function getAIProviderMode(): AIProviderMode {
  const raw = (process.env.AI_PROVIDER ?? '').trim().toLowerCase();
  if (raw === 'gemini') return 'gemini';
  if (raw === 'agent-handoff' || raw === 'handoff' || raw === 'agent') return 'agent-handoff';
  return DEFAULT_PROVIDER;
}

export function isGeminiProviderEnabled(): boolean {
  return getAIProviderMode() === 'gemini';
}
