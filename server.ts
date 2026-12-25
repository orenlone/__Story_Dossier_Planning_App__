import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import type { OpeningCandidate, Pass1BriefInputs, SceneRoutingItem } from './src/shared/types';
import {
  applyPassPayloadToJob,
  parseAgentJsonPayload,
  tryAutoIngestAgentResponse,
  writeAgentHandoffPackage,
} from './src/server/ai/handoffManager';
import {
  runPass1Generation,
  runPass2Generation,
  runPass3Generation,
  runPass4Generation,
  runPass5Generation,
  runPass6Generation,
} from './src/server/ai/passOrchestrator';
import { getAIProviderMode } from './src/server/ai/providerConfig';
import { compileDossierMarkdown } from './src/server/export/dossierCompiler';
import { createEmptyBriefInputs, JobRepository } from './src/server/jobs/jobRepository';
import { getPass5CompactCatalog, validateAndNormalizeRoutingManifest } from './src/server/loaders/fieldMatrixLoader';
import { getLocationOptions } from './src/server/loaders/loreLoader';
import { listWritingStrategies } from './src/server/loaders/strategyLoader';

const PORT = Number(process.env.PORT) || 3000;
const app = express();
const jobRepo = new JobRepository();

app.use(express.json({ limit: '4mb' }));

// Reference Endpoints (Local Bundled Data Only)
app.get('/api/references/pass1', (_req, res) => {
  try {
    const strategies = listWritingStrategies();
    const locations = getLocationOptions();
    res.json({ strategies, locations, providerMode: getAIProviderMode() });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load Pass 1 references.' });
  }
});

app.get('/api/references/pass5', (_req, res) => {
  try {
    res.json(getPass5CompactCatalog());
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load Pass 5 indexes.' });
  }
});

// Job Management Endpoints
app.get('/api/jobs', (_req, res) => {
  try {
    res.json({ jobs: jobRepo.listJobs() });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to list jobs.' });
  }
});

app.post('/api/jobs', (_req, res) => {
  try {
    const job = jobRepo.createJob();
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to create job.' });
  }
});

app.get('/api/jobs/:jobId', (req, res) => {
  try {
    const job = tryAutoIngestAgentResponse(jobRepo, req.params.jobId);
    res.json(job);
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Job not found.';
    res.status(msg.includes('not found') ? 404 : 400).json({ error: msg });
  }
});

app.patch('/api/jobs/:jobId/title', (req, res) => {
  try {
    const title = typeof req.body?.title === 'string' ? req.body.title : '';
    const updated = jobRepo.renameJob(req.params.jobId, title);
    res.json(updated);
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to rename job.';
    res.status(msg.includes('not found') ? 404 : 400).json({ error: msg });
  }
});

app.delete('/api/jobs/:jobId', (req, res) => {
  try {
    jobRepo.deleteJob(req.params.jobId);
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to delete job.' });
  }
});

app.get('/api/jobs/:jobId/hero-image', (req, res) => {
  try {
    const file = jobRepo.resolveJobHeroImageFile(req.params.jobId);
    if (!file) {
      res.status(404).json({ error: 'No hero image generated for this job yet.' });
      return;
    }
    res.setHeader('Content-Type', file.contentType);
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(file.absPath);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Invalid job hero image request.' });
  }
});

// Agent Handoff Endpoints (Active when AI_PROVIDER=agent-handoff)
app.get('/api/jobs/:jobId/handoff/request', (req, res) => {
  try {
    const state = jobRepo.getJob(req.params.jobId);
    const pending = state.meta.pendingHandoff;
    if (!pending) {
      res.status(404).json({ error: 'No pending agent request for this job.' });
      return;
    }
    const handoffDir = jobRepo.getJobHandoffDir(req.params.jobId);
    const reqAbs = path.join(handoffDir, `pass_${pending.passNumber}_request.md`);
    if (!fs.existsSync(reqAbs)) {
      res.status(404).json({ error: 'Request package file not found.' });
      return;
    }
    res.json({
      passNumber: pending.passNumber,
      requestFile: pending.requestFile,
      content: fs.readFileSync(reqAbs, 'utf8'),
    });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to read handoff request.' });
  }
});

app.post('/api/jobs/:jobId/handoff/cancel', (req, res) => {
  try {
    const updated = jobRepo.setPendingHandoff(req.params.jobId, null);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to cancel pending request.' });
  }
});

app.post('/api/jobs/:jobId/pass/:passNum/submit', (req, res) => {
  try {
    const passNum = Number(req.params.passNum);
    if (![1, 2, 3, 4, 5, 6].includes(passNum)) {
      res.status(400).json({ error: 'Invalid pass number.' });
      return;
    }
    const rawInput = req.body?.payload ?? req.body?.jsonText;
    const parsed =
      typeof rawInput === 'string' ? parseAgentJsonPayload(rawInput) : rawInput;

    const updated = applyPassPayloadToJob({
      jobRepo,
      jobId: req.params.jobId,
      passNumber: passNum as 1 | 2 | 3 | 4 | 5 | 6,
      rawPayload: parsed,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to import pass response.' });
  }
});

// Pass 1: Strategy Selection & Lore-Seeded Premise
app.post('/api/jobs/:jobId/pass/1/generate', async (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 1);

    const mode = req.body?.mode === 'reroll' || req.body?.mode === 'remix' ? req.body.mode : 'generate';
    const rawStrategies = Array.isArray(req.body?.selectedStrategies)
      ? (req.body.selectedStrategies as unknown[]).filter((v): v is string => typeof v === 'string')
      : [];

    if (rawStrategies.length === 0) {
      res.status(400).json({ error: 'Please check at least one Writing Strategy document before generating.' });
      return;
    }

    const briefRaw = (req.body?.briefInputs ?? {}) as Partial<Pass1BriefInputs>;
    const briefInputs: Pass1BriefInputs = {
      ...createEmptyBriefInputs(),
      conceptSeed: String(briefRaw.conceptSeed ?? '').slice(0, 2000),
      genre: String(briefRaw.genre ?? '').slice(0, 120),
      adventureStyle: String(briefRaw.adventureStyle ?? '').slice(0, 120),
      locationId: String(briefRaw.locationId ?? '').slice(0, 200),
      locationTitle: String(briefRaw.locationTitle ?? '').slice(0, 200),
      partyLevel: String(briefRaw.partyLevel ?? '').slice(0, 80),
      notes: String(briefRaw.notes ?? '').slice(0, 2000),
    };

    const copiedStrategies = jobRepo.copyStrategiesToJob(jobId, rawStrategies);
    const strategiesDir = jobRepo.getJobStrategiesDir(jobId);

    const previousTitles = [
      ...(state.pass1.previousTitles ?? []),
      ...(state.pass1.result?.workingTitle ? [state.pass1.result.workingTitle] : []),
    ].slice(-8);

    const outcome = await runPass1Generation({
      mode,
      strategyFilenames: copiedStrategies.map((s) => s.filename),
      strategiesDir,
      briefInputs,
      previousResult: state.pass1.result,
      previousTitles,
    });

    if (outcome.kind === 'handoff') {
      const savedDraft = jobRepo.savePass1Draft(jobId, {
        status: state.pass1.result ? 'draft' : 'empty',
        lockedAt: null,
        selectedStrategies: copiedStrategies,
        briefInputs,
        result: state.pass1.result,
        previousTitles,
      });
      const pending = writeAgentHandoffPackage({
        jobRepo,
        job: savedDraft,
        pkg: outcome.promptPackage,
      });
      res.json(jobRepo.setPendingHandoff(jobId, pending));
      return;
    }

    const updated = jobRepo.savePass1Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      selectedStrategies: copiedStrategies,
      briefInputs,
      result: outcome.data,
      previousTitles: Array.from(new Set([...previousTitles, outcome.data.workingTitle])),
    });

    res.json(jobRepo.setPendingHandoff(jobId, null) && updated);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Pass 1 generation failed.' });
  }
});

app.post('/api/jobs/:jobId/pass/1/reset', (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 1);
    jobRepo.savePass1Draft(jobId, {
      status: 'empty',
      lockedAt: null,
      selectedStrategies: [],
      briefInputs: createEmptyBriefInputs(),
      result: null,
      previousTitles: [],
    });
    const updated = jobRepo.setPendingHandoff(jobId, null);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to reset Pass 1.' });
  }
});

app.post('/api/jobs/:jobId/pass/1/lock', (req, res) => {
  try {
    const updated = jobRepo.lockPass(req.params.jobId, 1);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to lock Pass 1.' });
  }
});

// Pass 2: Linear Story Draft
app.post('/api/jobs/:jobId/pass/2/generate', async (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 2);

    const mode = req.body?.mode === 'reroll' ? 'reroll' : 'generate';
    const strategiesDir = jobRepo.getJobStrategiesDir(jobId);
    const { loreContextIds, outcome } = await runPass2Generation({ job: state, strategiesDir, mode });

    if (outcome.kind === 'handoff') {
      const savedDraft = jobRepo.savePass2Draft(jobId, {
        status: state.pass2.result ? 'draft' : 'empty',
        lockedAt: null,
        loreContextIds,
        result: state.pass2.result,
      });
      const pending = writeAgentHandoffPackage({
        jobRepo,
        job: savedDraft,
        pkg: outcome.promptPackage,
      });
      res.json(jobRepo.setPendingHandoff(jobId, pending));
      return;
    }

    jobRepo.savePass2Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      loreContextIds,
      result: outcome.data,
    });
    res.json(jobRepo.setPendingHandoff(jobId, null));
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Pass 2 generation failed.' });
  }
});

app.post('/api/jobs/:jobId/pass/2/lock', (req, res) => {
  try {
    const updated = jobRepo.lockPass(req.params.jobId, 2);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to lock Pass 2.' });
  }
});

// Pass 3: Flawed Opening Premises
app.post('/api/jobs/:jobId/pass/3/generate', async (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 3);

    const mode = req.body?.mode === 'reroll' ? 'reroll' : 'generate';
    const outcome = await runPass3Generation({ job: state, mode });

    if (outcome.kind === 'handoff') {
      const pending = writeAgentHandoffPackage({
        jobRepo,
        job: state,
        pkg: outcome.promptPackage,
      });
      res.json(jobRepo.setPendingHandoff(jobId, pending));
      return;
    }

    jobRepo.savePass3Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      candidates: outcome.data,
      selectedCandidateId: outcome.data[0]?.id ?? null,
      selectedOpening: outcome.data[0] ?? null,
    });
    res.json(jobRepo.setPendingHandoff(jobId, null));
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Pass 3 generation failed.' });
  }
});

app.post('/api/jobs/:jobId/pass/3/lock', (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 3);

    const selectedCandidateId = String(req.body?.selectedCandidateId ?? state.pass3.selectedCandidateId ?? '');
    const matched = state.pass3.candidates.find((c) => c.id === selectedCandidateId);
    const edited = req.body?.editedOpening as Partial<OpeningCandidate> | undefined;

    if (!matched && !edited?.surfacePremise) {
      res.status(400).json({ error: 'Please select a flawed opening premise candidate before locking Pass 3.' });
      return;
    }

    const finalOpening: OpeningCandidate = {
      id: matched?.id || selectedCandidateId || 'opt-custom',
      angleType: String(edited?.angleType ?? matched?.angleType ?? 'Custom Angle').trim(),
      surfacePremise: String(edited?.surfacePremise ?? matched?.surfacePremise ?? '').trim(),
      partyHook: String(edited?.partyHook ?? matched?.partyHook ?? '').trim(),
      apparentGoal: String(edited?.apparentGoal ?? matched?.apparentGoal ?? '').trim(),
      revealAlignment: String(edited?.revealAlignment ?? matched?.revealAlignment ?? '').trim(),
    };

    jobRepo.savePass3Draft(jobId, {
      ...state.pass3,
      selectedCandidateId: finalOpening.id,
      selectedOpening: finalOpening,
    });
    const updated = jobRepo.lockPass(jobId, 3);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to lock Pass 3.' });
  }
});

// Pass 4: Non-Linear Story Nodes
app.post('/api/jobs/:jobId/pass/4/generate', async (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 4);

    const mode = req.body?.mode === 'reroll' ? 'reroll' : 'generate';
    const outcome = await runPass4Generation({ job: state, mode });

    if (outcome.kind === 'handoff') {
      const pending = writeAgentHandoffPackage({
        jobRepo,
        job: state,
        pkg: outcome.promptPackage,
      });
      res.json(jobRepo.setPendingHandoff(jobId, pending));
      return;
    }

    jobRepo.savePass4Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      result: outcome.data,
    });
    res.json(jobRepo.setPendingHandoff(jobId, null));
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Pass 4 generation failed.' });
  }
});

app.post('/api/jobs/:jobId/pass/4/lock', (req, res) => {
  try {
    const updated = jobRepo.lockPass(req.params.jobId, 4);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to lock Pass 4.' });
  }
});

// Pass 5: Scene Classification & Engine Match
app.post('/api/jobs/:jobId/pass/5/generate', async (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 5);

    const mode = req.body?.mode === 'reroll' ? 'reroll' : 'generate';
    const outcome = await runPass5Generation({ job: state, mode });

    if (outcome.kind === 'handoff') {
      const pending = writeAgentHandoffPackage({
        jobRepo,
        job: state,
        pkg: outcome.promptPackage,
      });
      res.json(jobRepo.setPendingHandoff(jobId, pending));
      return;
    }

    jobRepo.savePass5Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      result: outcome.data,
    });
    res.json(jobRepo.setPendingHandoff(jobId, null));
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Pass 5 generation failed.' });
  }
});

app.post('/api/jobs/:jobId/pass/5/lock', (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 5);

    if (!state.pass5.result) {
      res.status(400).json({ error: 'Generate Pass 5 routing before locking.' });
      return;
    }

    const editedManifest = Array.isArray(req.body?.editedManifest)
      ? (req.body.editedManifest as SceneRoutingItem[])
      : state.pass5.result.sceneRoutingManifest;
    const handoffAndChapterFlow =
      typeof req.body?.handoffAndChapterFlow === 'string'
        ? req.body.handoffAndChapterFlow
        : state.pass5.result.handoffAndChapterFlow;

    const validated = validateAndNormalizeRoutingManifest(editedManifest);
    if (!validated.valid) {
      res.status(400).json({ error: validated.errors.join(' ') });
      return;
    }

    jobRepo.savePass5Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      result: {
        sceneRoutingManifest: validated.normalized,
        handoffAndChapterFlow,
      },
    });
    const updated = jobRepo.lockPass(jobId, 5);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to lock Pass 5.' });
  }
});

// Pass 6: Technical Scene Spec
app.post('/api/jobs/:jobId/pass/6/generate', async (req, res) => {
  try {
    const { jobId } = req.params;
    const state = jobRepo.getJob(jobId);
    jobRepo.assertPassIsEditable(state, 6);

    const mode = req.body?.mode === 'reroll' ? 'reroll' : 'generate';
    const { loadedRecipeRefs, outcome } = await runPass6Generation({ job: state, mode });

    if (outcome.kind === 'handoff') {
      const savedDraft = jobRepo.savePass6Draft(jobId, {
        status: state.pass6.result ? 'draft' : 'empty',
        lockedAt: null,
        loadedRecipeRefs,
        result: state.pass6.result,
      });
      const pending = writeAgentHandoffPackage({
        jobRepo,
        job: savedDraft,
        pkg: outcome.promptPackage,
      });
      res.json(jobRepo.setPendingHandoff(jobId, pending));
      return;
    }

    jobRepo.savePass6Draft(jobId, {
      status: 'draft',
      lockedAt: null,
      loadedRecipeRefs,
      result: outcome.data,
    });
    res.json(jobRepo.setPendingHandoff(jobId, null));
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Pass 6 generation failed.' });
  }
});

app.post('/api/jobs/:jobId/pass/6/lock', (req, res) => {
  try {
    const updated = jobRepo.lockPass(req.params.jobId, 6);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to lock Pass 6.' });
  }
});

// Pass 7: Archival Export
app.get('/api/jobs/:jobId/export/preview', (req, res) => {
  try {
    const state = jobRepo.getJob(req.params.jobId);
    if (!state.meta.lockedPasses.includes(6)) {
      res.status(400).json({ error: 'Lock Passes 1 through 6 before previewing the archival dossier.' });
      return;
    }
    res.json(compileDossierMarkdown(state));
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to compile export preview.' });
  }
});

app.post('/api/jobs/:jobId/export/markdown', (req, res) => {
  try {
    const state = jobRepo.getJob(req.params.jobId);
    const compiled = compileDossierMarkdown(state);
    const saved = jobRepo.saveExportedMarkdown(req.params.jobId, compiled.filename, compiled.markdown);
    res.json({
      filename: compiled.filename,
      markdown: compiled.markdown,
      job: saved.state,
    });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to export Markdown dossier.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Adventure Dossier Builder running at http://localhost:${PORT} (provider: ${getAIProviderMode()})`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
