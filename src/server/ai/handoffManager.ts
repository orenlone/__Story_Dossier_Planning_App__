import fs from 'node:fs';
import path from 'node:path';
import type {
  FullJobState,
  OpeningCandidate,
  Pass1Result,
  Pass2Result,
  Pass4Result,
  Pass5Result,
  Pass6Result,
  PendingAgentHandoff,
} from '../../shared/types';
import { validateAndNormalizeRoutingManifest } from '../loaders/fieldMatrixLoader';
import type { JobRepository } from '../jobs/jobRepository';

export interface PassPromptPackage {
  passNumber: 1 | 2 | 3 | 4 | 5 | 6;
  mode: 'generate' | 'reroll' | 'remix';
  systemInstruction: string;
  userPrompt: string;
  schema: Record<string, unknown>;
  summaryNote: string;
}

interface ActiveRequestPointer {
  jobId: string;
  workingTitle: string;
  passNumber: 1 | 2 | 3 | 4 | 5 | 6;
  mode: 'generate' | 'reroll' | 'remix';
  requestedAt: string;
  requestFile: string;
  schemaFile: string;
  responseFile: string;
  heroImageFile?: string | null;
}

function stripMarkdownFences(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return match ? match[1].trim() : trimmed;
}

export function parseAgentJsonPayload(rawText: string): unknown {
  const cleaned = stripMarkdownFences(rawText);
  if (!cleaned) {
    throw new Error('Response JSON is empty.');
  }
  return JSON.parse(cleaned) as unknown;
}

export function normalizePassPayload(
  passNumber: 1 | 2 | 3 | 4 | 5 | 6,
  raw: unknown,
  job: FullJobState
): unknown {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Pass ${passNumber} response must be a JSON object.`);
  }

  if (passNumber === 1) {
    const obj = raw as Partial<Pass1Result>;
    if (!obj.workingTitle || !obj.corePremise) {
      throw new Error('Pass 1 JSON must include workingTitle and corePremise.');
    }
    return {
      workingTitle: String(obj.workingTitle).trim(),
      toneAndStyle: String(obj.toneAndStyle ?? '').trim(),
      loreSeedsUsed: Array.isArray(obj.loreSeedsUsed) ? obj.loreSeedsUsed : [],
      corePremise: String(obj.corePremise).trim(),
      stakesAndTension: String(obj.stakesAndTension ?? '').trim(),
      adventureGoal: String(obj.adventureGoal ?? '').trim(),
    } satisfies Pass1Result;
  }

  if (passNumber === 2) {
    const obj = raw as Partial<Pass2Result>;
    if (!obj.linearTrueStory || !obj.deeperTruthSummary) {
      throw new Error('Pass 2 JSON must include linearTrueStory and deeperTruthSummary.');
    }
    return {
      causalBackstory: String(obj.causalBackstory ?? '').trim(),
      catalogEntitiesAndMotives: Array.isArray(obj.catalogEntitiesAndMotives) ? obj.catalogEntitiesAndMotives : [],
      literaryArchitecture: obj.literaryArchitecture ?? {
        storyArc: '',
        keyBeats: [],
        characterDevelopment: '',
        emotionalArc: '',
        concreteStakes: '',
        audienceWantsVsNeeds: '',
      },
      linearTrueStory: String(obj.linearTrueStory).trim(),
      deeperTruthSummary: String(obj.deeperTruthSummary).trim(),
      heroImagePrompt: typeof obj.heroImagePrompt === 'string' ? obj.heroImagePrompt.trim() : '',
      heroImageCaption: typeof obj.heroImageCaption === 'string' ? obj.heroImageCaption.trim() : '',
    } satisfies Pass2Result;
  }

  if (passNumber === 3) {
    const list = Array.isArray(raw)
      ? raw
      : Array.isArray((raw as { candidates?: unknown }).candidates)
        ? ((raw as { candidates: OpeningCandidate[] }).candidates)
        : [];
    if (list.length === 0) {
      throw new Error('Pass 3 JSON must include a non-empty candidates array.');
    }
    return list.map((c, idx) => ({
      id: String(c.id || `opt-${idx + 1}`).trim(),
      angleType: String(c.angleType ?? 'Angle').trim(),
      surfacePremise: String(c.surfacePremise ?? '').trim(),
      partyHook: String(c.partyHook ?? '').trim(),
      apparentGoal: String(c.apparentGoal ?? '').trim(),
      revealAlignment: String(c.revealAlignment ?? '').trim(),
    })) satisfies OpeningCandidate[];
  }

  if (passNumber === 4) {
    const obj = raw as Partial<Pass4Result>;
    if (!obj.openingEntryPoint || !Array.isArray(obj.nodes) || obj.nodes.length === 0 || !obj.convergenceAndReveal) {
      throw new Error('Pass 4 JSON must include openingEntryPoint, a non-empty nodes array, and convergenceAndReveal.');
    }
    return obj as Pass4Result;
  }

  if (passNumber === 5) {
    const obj = raw as Partial<Pass5Result>;
    if (!Array.isArray(obj.sceneRoutingManifest) || obj.sceneRoutingManifest.length === 0) {
      throw new Error('Pass 5 JSON must include a non-empty sceneRoutingManifest array.');
    }
    const validated = validateAndNormalizeRoutingManifest(obj.sceneRoutingManifest);
    if (!validated.valid) {
      throw new Error(`Pass 5 engine-separation check failed: ${validated.errors.join(' ')}`);
    }
    return {
      sceneRoutingManifest: validated.normalized,
      handoffAndChapterFlow: String(obj.handoffAndChapterFlow ?? '').trim(),
    } satisfies Pass5Result;
  }

  // Pass 6
  const obj = raw as Partial<Pass6Result>;
  if (!Array.isArray(obj.sceneSpecs) || obj.sceneSpecs.length === 0) {
    throw new Error('Pass 6 JSON must include a non-empty sceneSpecs array.');
  }
  const p5Manifest = job.pass5.result?.sceneRoutingManifest ?? [];
  const cleanSpecs = obj.sceneSpecs.map((spec) => {
    const manifestEntry = p5Manifest.find((m) => m.nodeId === spec.nodeId);
    const engine = manifestEntry?.assignedEngine ?? spec.assignedEngine;
    return {
      ...spec,
      assignedEngine: engine,
      foundry5eSpec: engine === 'Vanilla Foundry 5e' ? spec.foundry5eSpec ?? null : null,
      baseKitSpec: engine === 'Agro Base Kit' ? spec.baseKitSpec ?? null : null,
    };
  });
  return { sceneSpecs: cleanSpecs } satisfies Pass6Result;
}

export function writeAgentHandoffPackage(params: {
  jobRepo: JobRepository;
  job: FullJobState;
  pkg: PassPromptPackage;
}): PendingAgentHandoff {
  const { jobRepo, job, pkg } = params;
  const { jobId } = job.meta;
  const handoffDir = jobRepo.getJobHandoffDir(jobId);
  fs.mkdirSync(handoffDir, { recursive: true });

  const reqRel = `jobs/${jobId}/handoff/pass_${pkg.passNumber}_request.md`;
  const schemaRel = `jobs/${jobId}/handoff/pass_${pkg.passNumber}_schema.json`;
  const respRel = `jobs/${jobId}/handoff/pass_${pkg.passNumber}_response.json`;
  const heroImageRel = pkg.passNumber === 2 ? `jobs/${jobId}/assets/hero.png` : null;

  const reqAbs = path.join(handoffDir, `pass_${pkg.passNumber}_request.md`);
  const schemaAbs = path.join(handoffDir, `pass_${pkg.passNumber}_schema.json`);
  const respAbs = path.join(handoffDir, `pass_${pkg.passNumber}_response.json`);

  // Clear any prior unconsumed response file for this pass so polling waits for the new result
  if (fs.existsSync(respAbs)) {
    fs.rmSync(respAbs, { force: true });
  }

  const requestedAt = new Date().toISOString();

  const requestMarkdown = [
    `# Agent Handoff Request — Pass ${pkg.passNumber}`,
    '',
    `- **Job ID:** \`${jobId}\``,
    `- **Working Title:** ${job.meta.workingTitle}`,
    `- **Pass Number:** ${pkg.passNumber}`,
    `- **Mode:** ${pkg.mode}`,
    `- **Requested At:** ${requestedAt}`,
    `- **Write JSON Output To:** \`${respRel}\``,
    ...(heroImageRel ? [`- **Save 16:9 Hero Image To:** \`${heroImageRel}\``] : []),
    `- **JSON Schema Reference:** \`${schemaRel}\``,
    '',
    '## Instructions for Agent',
    ...(heroImageRel
      ? [
          `1. Read the System Instruction, User Prompt, and JSON Schema below, then write a single valid JSON object matching the schema directly to \`${respRel}\`.`,
          `2. Generate a 16:9 painterly hero image derived from the locked Pass 1 premise and your \`heroImagePrompt\` (no text, logos, or UI in the image) and save it to \`${heroImageRel}\`.`,
          `The running web app automatically detects, validates, and displays both the Pass 2 draft and the hero image across Passes 2–7.`,
        ]
      : [
          `Read the System Instruction, User Prompt, and JSON Schema below, then write a single valid JSON object matching the schema directly to \`${respRel}\`. The running web app automatically detects, validates, and loads that file into the UI within seconds.`,
        ]),
    '',
    '---',
    '',
    '## System Instruction',
    '',
    pkg.systemInstruction,
    '',
    '---',
    '',
    '## User Prompt & Bundled Context',
    '',
    pkg.userPrompt,
    '',
    '---',
    '',
    '## Required JSON Output Schema',
    '',
    '```json',
    JSON.stringify(pkg.schema, null, 2),
    '```',
    '',
  ].join('\n');

  fs.writeFileSync(reqAbs, requestMarkdown, 'utf8');
  fs.writeFileSync(schemaAbs, `${JSON.stringify(pkg.schema, null, 2)}\n`, 'utf8');

  const pointer: ActiveRequestPointer = {
    jobId,
    workingTitle: job.meta.workingTitle,
    passNumber: pkg.passNumber,
    mode: pkg.mode,
    requestedAt,
    requestFile: reqRel,
    schemaFile: schemaRel,
    responseFile: respRel,
    heroImageFile: heroImageRel,
  };
  jobRepo.writeActiveRequestPointer(pointer);

  return {
    passNumber: pkg.passNumber,
    mode: pkg.mode,
    requestedAt,
    requestFile: reqRel,
    schemaFile: schemaRel,
    responseFile: respRel,
    heroImageFile: heroImageRel,
    chatCommand: `Run Pass ${pkg.passNumber} for job ${jobId}`,
    summaryNote: pkg.summaryNote,
    lastImportError: null,
  };
}

export function applyPassPayloadToJob(params: {
  jobRepo: JobRepository;
  jobId: string;
  passNumber: 1 | 2 | 3 | 4 | 5 | 6;
  rawPayload: unknown;
}): FullJobState {
  const { jobRepo, jobId, passNumber, rawPayload } = params;
  const state = jobRepo.getJob(jobId);
  jobRepo.assertPassIsEditable(state, passNumber);

  const normalized = normalizePassPayload(passNumber, rawPayload, state);
  let updated: FullJobState;

  if (passNumber === 1) {
    const result = normalized as Pass1Result;
    const prevTitles = [
      ...(state.pass1.previousTitles ?? []),
      ...(state.pass1.result?.workingTitle ? [state.pass1.result.workingTitle] : []),
    ].slice(-8);
    updated = jobRepo.savePass1Draft(jobId, {
      ...state.pass1,
      status: 'draft',
      lockedAt: null,
      result,
      previousTitles: Array.from(new Set([...prevTitles, result.workingTitle])),
    });
  } else if (passNumber === 2) {
    updated = jobRepo.savePass2Draft(jobId, {
      ...state.pass2,
      status: 'draft',
      lockedAt: null,
      result: normalized as Pass2Result,
    });
  } else if (passNumber === 3) {
    const candidates = normalized as OpeningCandidate[];
    updated = jobRepo.savePass3Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      candidates,
      selectedCandidateId: candidates[0]?.id ?? null,
      selectedOpening: candidates[0] ?? null,
    });
  } else if (passNumber === 4) {
    updated = jobRepo.savePass4Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      result: normalized as Pass4Result,
    });
  } else if (passNumber === 5) {
    updated = jobRepo.savePass5Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      result: normalized as Pass5Result,
    });
  } else {
    updated = jobRepo.savePass6Draft(jobId, {
      ...state.pass6,
      status: 'draft',
      lockedAt: null,
      result: normalized as Pass6Result,
    });
  }

  jobRepo.setPendingHandoff(jobId, null);
  return jobRepo.syncJobHeroImage(jobId);
}

/**
 * Checks whether the agent has written `jobs/<jobId>/handoff/pass_<N>_response.json`
 * and synchronizes any hero image saved to `jobs/<jobId>/assets/hero.*`.
 */
export function tryAutoIngestAgentResponse(jobRepo: JobRepository, jobId: string): FullJobState {
  const state = jobRepo.syncJobHeroImage(jobId);
  const pending = state.meta.pendingHandoff;
  if (!pending) return state;

  const handoffDir = jobRepo.getJobHandoffDir(jobId);
  const respAbs = path.join(handoffDir, `pass_${pending.passNumber}_response.json`);
  if (!fs.existsSync(respAbs)) return state;

  try {
    const rawText = fs.readFileSync(respAbs, 'utf8');
    if (!rawText.trim()) return state;
    const parsed = parseAgentJsonPayload(rawText);
    const updated = applyPassPayloadToJob({
      jobRepo,
      jobId,
      passNumber: pending.passNumber,
      rawPayload: parsed,
    });

    // Archive consumed response file so it won't re-trigger
    const archivedAbs = path.join(handoffDir, `pass_${pending.passNumber}_response.imported.json`);
    fs.copyFileSync(respAbs, archivedAbs);
    fs.rmSync(respAbs, { force: true });
    jobRepo.clearActiveRequestPointerIfMatches(jobId, pending.passNumber);

    return updated;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to parse agent response JSON.';
    if (pending.lastImportError !== msg) {
      return jobRepo.setPendingHandoff(jobId, { ...pending, lastImportError: msg });
    }
    return state;
  }
}
