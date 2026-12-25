import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  FullJobState,
  HeroImageMeta,
  JobMetadata,
  Pass1BriefInputs,
  Pass1Data,
  Pass2Data,
  Pass3Data,
  Pass4Data,
  Pass5Data,
  Pass6Data,
  PassNumber,
  PendingAgentHandoff,
  SelectedStrategyRef,
} from '../../shared/types';
import { resolveStrategyFile, WRITING_STRATEGY_DIR } from '../loaders/strategyLoader';

export const DEFAULT_JOBS_DIR = path.resolve(process.cwd(), 'jobs');

const JOB_ID_RE = /^[a-zA-Z0-9_-]{4,80}$/;

export function createEmptyBriefInputs(): Pass1BriefInputs {
  return {
    conceptSeed: '',
    genre: '',
    adventureStyle: '',
    locationId: '',
    locationTitle: '',
    partyLevel: '',
    notes: '',
  };
}

function createEmptyPass1(): Pass1Data {
  return {
    status: 'empty',
    lockedAt: null,
    selectedStrategies: [],
    briefInputs: createEmptyBriefInputs(),
    result: null,
    previousTitles: [],
  };
}

function createEmptyPass2(): Pass2Data {
  return { status: 'empty', lockedAt: null, loreContextIds: [], result: null };
}

function createEmptyPass3(): Pass3Data {
  return {
    status: 'empty',
    lockedAt: null,
    candidates: [],
    selectedCandidateId: null,
    selectedOpening: null,
  };
}

function createEmptyPass4(): Pass4Data {
  return { status: 'empty', lockedAt: null, result: null };
}

function createEmptyPass5(): Pass5Data {
  return { status: 'empty', lockedAt: null, result: null };
}

function createEmptyPass6(): Pass6Data {
  return { status: 'empty', lockedAt: null, loadedRecipeRefs: [], result: null };
}

export class JobRepository {
  private readonly baseDir: string;
  private readonly strategySourceDir: string;

  constructor(baseDir: string = DEFAULT_JOBS_DIR, strategySourceDir: string = WRITING_STRATEGY_DIR) {
    this.baseDir = path.resolve(baseDir);
    this.strategySourceDir = path.resolve(strategySourceDir);
    fs.mkdirSync(this.baseDir, { recursive: true });
  }

  private assertJobDir(jobId: string): string {
    if (!JOB_ID_RE.test(jobId)) {
      throw new Error(`Invalid job ID: ${jobId}`);
    }
    const resolved = path.resolve(this.baseDir, jobId);
    if (!resolved.startsWith(this.baseDir + path.sep)) {
      throw new Error('Blocked job path outside jobs directory');
    }
    return resolved;
  }

  private assertFileInJob(jobDir: string, relativePath: string): string {
    const resolved = path.resolve(jobDir, relativePath);
    if (!resolved.startsWith(jobDir + path.sep)) {
      throw new Error('Blocked file path outside job directory');
    }
    return resolved;
  }

  private writeJson(filePath: string, data: unknown): void {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  }

  private readJson<T>(filePath: string, fallback: T): T {
    if (!fs.existsSync(filePath)) return fallback;
    try {
      return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
    } catch {
      return fallback;
    }
  }

  createJob(): FullJobState {
    const now = new Date();
    const stamp = now
      .toISOString()
      .replace(/[-:]/g, '')
      .replace('T', '-')
      .slice(0, 15);
    const shortId = crypto.randomBytes(3).toString('hex');
    const jobId = `${stamp}_${shortId}`;
    const jobDir = this.assertJobDir(jobId);

    fs.mkdirSync(path.join(jobDir, 'strategies'), { recursive: true });
    fs.mkdirSync(path.join(jobDir, 'export'), { recursive: true });
    fs.mkdirSync(path.join(jobDir, 'handoff'), { recursive: true });
    fs.mkdirSync(path.join(jobDir, 'assets'), { recursive: true });

    const iso = now.toISOString();
    const meta: JobMetadata = {
      jobId,
      workingTitle: 'Untitled Adventure Dossier',
      customTitleLocked: false,
      status: 'in_progress',
      currentPass: 1,
      lockedPasses: [],
      createdAt: iso,
      updatedAt: iso,
      exportedAt: null,
      exportedFilename: null,
      heroImage: null,
      pendingHandoff: null,
    };

    const state: FullJobState = {
      meta,
      pass1: createEmptyPass1(),
      pass2: createEmptyPass2(),
      pass3: createEmptyPass3(),
      pass4: createEmptyPass4(),
      pass5: createEmptyPass5(),
      pass6: createEmptyPass6(),
    };

    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), state.meta);
    this.writeJson(this.assertFileInJob(jobDir, 'pass_1.json'), state.pass1);
    this.writeJson(this.assertFileInJob(jobDir, 'pass_2.json'), state.pass2);
    this.writeJson(this.assertFileInJob(jobDir, 'pass_3.json'), state.pass3);
    this.writeJson(this.assertFileInJob(jobDir, 'pass_4.json'), state.pass4);
    this.writeJson(this.assertFileInJob(jobDir, 'pass_5.json'), state.pass5);
    this.writeJson(this.assertFileInJob(jobDir, 'pass_6.json'), state.pass6);

    return state;
  }

  listJobs(): JobMetadata[] {
    if (!fs.existsSync(this.baseDir)) return [];
    const entries = fs.readdirSync(this.baseDir, { withFileTypes: true });
    const jobs: JobMetadata[] = [];

    for (const entry of entries) {
      if (!entry.isDirectory() || !JOB_ID_RE.test(entry.name)) continue;
      const metaPath = path.join(this.baseDir, entry.name, 'job.json');
      if (!fs.existsSync(metaPath)) continue;
      try {
        const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as JobMetadata;
        if (meta && meta.jobId) jobs.push(meta);
      } catch {
        // Ignore malformed folder
      }
    }

    return jobs.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  getJob(jobId: string): FullJobState {
    const jobDir = this.assertJobDir(jobId);
    const metaPath = this.assertFileInJob(jobDir, 'job.json');
    if (!fs.existsSync(metaPath)) {
      throw new Error(`Job not found: ${jobId}`);
    }
    const meta = this.readJson<JobMetadata | null>(metaPath, null);
    if (!meta) {
      throw new Error(`Corrupt job metadata: ${jobId}`);
    }
    return {
      meta,
      pass1: this.readJson(this.assertFileInJob(jobDir, 'pass_1.json'), createEmptyPass1()),
      pass2: this.readJson(this.assertFileInJob(jobDir, 'pass_2.json'), createEmptyPass2()),
      pass3: this.readJson(this.assertFileInJob(jobDir, 'pass_3.json'), createEmptyPass3()),
      pass4: this.readJson(this.assertFileInJob(jobDir, 'pass_4.json'), createEmptyPass4()),
      pass5: this.readJson(this.assertFileInJob(jobDir, 'pass_5.json'), createEmptyPass5()),
      pass6: this.readJson(this.assertFileInJob(jobDir, 'pass_6.json'), createEmptyPass6()),
    };
  }

  deleteJob(jobId: string): void {
    const jobDir = this.assertJobDir(jobId);
    if (fs.existsSync(jobDir)) {
      fs.rmSync(jobDir, { recursive: true, force: true });
    }
    this.clearActiveRequestPointerIfMatches(jobId);
  }

  renameJob(jobId: string, rawTitle: string): FullJobState {
    const cleaned = rawTitle.replace(/\s+/g, ' ').trim();
    if (!cleaned) {
      throw new Error('Adventure name cannot be empty.');
    }
    if (cleaned.length > 120) {
      throw new Error('Adventure name must be 120 characters or fewer.');
    }

    const state = this.getJob(jobId);
    const jobDir = this.assertJobDir(jobId);
    const now = new Date().toISOString();

    const updatedMeta: JobMetadata = {
      ...state.meta,
      workingTitle: cleaned,
      customTitleLocked: true,
      updatedAt: now,
    };

    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);

    // Keep ACTIVE_REQUEST.json in sync if this job has a pending handoff
    const pointerPath = path.resolve(this.baseDir, 'ACTIVE_REQUEST.json');
    if (fs.existsSync(pointerPath)) {
      try {
        const existing = JSON.parse(fs.readFileSync(pointerPath, 'utf8')) as Record<string, unknown>;
        if (existing && existing.jobId === jobId) {
          this.writeJson(pointerPath, { ...existing, workingTitle: cleaned });
        }
      } catch {
        // Ignore malformed pointer file
      }
    }

    return { ...state, meta: updatedMeta };
  }

  getJobStrategiesDir(jobId: string): string {
    const jobDir = this.assertJobDir(jobId);
    return this.assertFileInJob(jobDir, 'strategies');
  }

  getJobHandoffDir(jobId: string): string {
    const jobDir = this.assertJobDir(jobId);
    return this.assertFileInJob(jobDir, 'handoff');
  }

  getJobAssetsDir(jobId: string): string {
    const jobDir = this.assertJobDir(jobId);
    return this.assertFileInJob(jobDir, 'assets');
  }

  resolveJobHeroImageFile(jobId: string): { absPath: string; filename: string; contentType: string; mtimeIso: string } | null {
    const assetsDir = this.getJobAssetsDir(jobId);
    if (!fs.existsSync(assetsDir)) return null;
    const candidates: Array<{ filename: string; contentType: string }> = [
      { filename: 'hero.png', contentType: 'image/png' },
      { filename: 'hero.webp', contentType: 'image/webp' },
      { filename: 'hero.jpg', contentType: 'image/jpeg' },
      { filename: 'hero.jpeg', contentType: 'image/jpeg' },
    ];
    for (const candidate of candidates) {
      const absPath = this.assertFileInJob(assetsDir, candidate.filename);
      if (fs.existsSync(absPath)) {
        const stat = fs.statSync(absPath);
        if (stat.isFile() && stat.size > 0) {
          return {
            absPath,
            filename: candidate.filename,
            contentType: candidate.contentType,
            mtimeIso: stat.mtime.toISOString(),
          };
        }
      }
    }
    return null;
  }

  syncJobHeroImage(jobId: string): FullJobState {
    const state = this.getJob(jobId);
    const jobDir = this.assertJobDir(jobId);
    const found = this.resolveJobHeroImageFile(jobId);

    const existing = state.meta.heroImage ?? null;
    if (!found) {
      if (existing !== null) {
        const updatedMeta: JobMetadata = {
          ...state.meta,
          heroImage: null,
          updatedAt: new Date().toISOString(),
        };
        this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
        return { ...state, meta: updatedMeta };
      }
      return state;
    }

    const prompt = (state.pass2.result?.heroImagePrompt ?? existing?.prompt ?? '').trim();
    const caption = (
      state.pass2.result?.heroImageCaption ??
      existing?.caption ??
      state.pass1.result?.workingTitle ??
      state.meta.workingTitle
    ).trim();

    const nextHero: HeroImageMeta = {
      filename: found.filename,
      relativePath: `assets/${found.filename}`,
      prompt,
      caption,
      updatedAt: found.mtimeIso,
    };

    const changed =
      !existing ||
      existing.filename !== nextHero.filename ||
      existing.updatedAt !== nextHero.updatedAt ||
      existing.prompt !== nextHero.prompt ||
      existing.caption !== nextHero.caption;

    if (changed) {
      const updatedMeta: JobMetadata = {
        ...state.meta,
        heroImage: nextHero,
        updatedAt: new Date().toISOString(),
      };
      this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
      return { ...state, meta: updatedMeta };
    }

    return state;
  }

  setPendingHandoff(jobId: string, pendingHandoff: PendingAgentHandoff | null): FullJobState {
    const state = this.getJob(jobId);
    const jobDir = this.assertJobDir(jobId);
    const updatedMeta: JobMetadata = {
      ...state.meta,
      pendingHandoff,
      updatedAt: new Date().toISOString(),
    };
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
    if (!pendingHandoff) {
      this.clearActiveRequestPointerIfMatches(jobId);
    }
    return { ...state, meta: updatedMeta };
  }

  writeActiveRequestPointer(pointer: unknown): void {
    const pointerPath = path.resolve(this.baseDir, 'ACTIVE_REQUEST.json');
    if (!pointerPath.startsWith(this.baseDir + path.sep)) {
      throw new Error('Blocked active request pointer outside jobs directory');
    }
    this.writeJson(pointerPath, pointer);
  }

  clearActiveRequestPointerIfMatches(jobId: string, passNumber?: number): void {
    const pointerPath = path.resolve(this.baseDir, 'ACTIVE_REQUEST.json');
    if (!fs.existsSync(pointerPath)) return;
    try {
      const existing = JSON.parse(fs.readFileSync(pointerPath, 'utf8')) as {
        jobId?: string;
        passNumber?: number;
      };
      if (existing.jobId === jobId && (passNumber === undefined || existing.passNumber === passNumber)) {
        fs.rmSync(pointerPath, { force: true });
      }
    } catch {
      // Ignore malformed pointer file
    }
  }

  assertPassIsEditable(state: FullJobState, passNum: 1 | 2 | 3 | 4 | 5 | 6): void {
    if (state.meta.lockedPasses.includes(passNum)) {
      throw new Error(`Pass ${passNum} is already locked and cannot be modified (forward-only workflow).`);
    }
    if (state.meta.currentPass !== passNum) {
      throw new Error(`Pass ${passNum} is not active. Active pass is Pass ${state.meta.currentPass}.`);
    }
    if (passNum > 1 && !state.meta.lockedPasses.includes((passNum - 1) as PassNumber)) {
      throw new Error(`Pass ${passNum - 1} must be approved and locked before running Pass ${passNum}.`);
    }
  }

  copyStrategiesToJob(jobId: string, filenames: string[]): SelectedStrategyRef[] {
    const jobDir = this.assertJobDir(jobId);
    const stratDir = this.assertFileInJob(jobDir, 'strategies');
    fs.mkdirSync(stratDir, { recursive: true });

    // Clear previous unapproved strategy copies in this job folder before copying fresh selection
    for (const existing of fs.readdirSync(stratDir)) {
      const existingPath = this.assertFileInJob(stratDir, existing);
      fs.rmSync(existingPath, { force: true });
    }

    const copied: SelectedStrategyRef[] = [];
    const seen = new Set<string>();
    for (const rawName of filenames) {
      const safeName = path.basename(rawName);
      if (seen.has(safeName)) continue;
      seen.add(safeName);

      const src = resolveStrategyFile(safeName, this.strategySourceDir);
      const dest = this.assertFileInJob(stratDir, safeName);
      fs.copyFileSync(src, dest);

      copied.push({
        filename: safeName,
        title: safeName.replace(/\.[^.]+$/, '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim(),
        copiedPath: `strategies/${safeName}`,
      });
    }

    return copied;
  }

  savePass1Draft(jobId: string, data: Pass1Data): FullJobState {
    const state = this.getJob(jobId);
    this.assertPassIsEditable(state, 1);
    const jobDir = this.assertJobDir(jobId);

    const updatedMeta: JobMetadata = {
      ...state.meta,
      workingTitle: state.meta.customTitleLocked
        ? state.meta.workingTitle
        : data.result?.workingTitle?.trim() || state.meta.workingTitle,
      updatedAt: new Date().toISOString(),
    };
    this.writeJson(this.assertFileInJob(jobDir, 'pass_1.json'), data);
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
    return { ...state, meta: updatedMeta, pass1: data };
  }

  savePass2Draft(jobId: string, data: Pass2Data): FullJobState {
    const state = this.getJob(jobId);
    this.assertPassIsEditable(state, 2);
    const jobDir = this.assertJobDir(jobId);
    const updatedMeta: JobMetadata = { ...state.meta, updatedAt: new Date().toISOString() };
    this.writeJson(this.assertFileInJob(jobDir, 'pass_2.json'), data);
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
    return { ...state, meta: updatedMeta, pass2: data };
  }

  savePass3Draft(jobId: string, data: Pass3Data): FullJobState {
    const state = this.getJob(jobId);
    this.assertPassIsEditable(state, 3);
    const jobDir = this.assertJobDir(jobId);
    const updatedMeta: JobMetadata = { ...state.meta, updatedAt: new Date().toISOString() };
    this.writeJson(this.assertFileInJob(jobDir, 'pass_3.json'), data);
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
    return { ...state, meta: updatedMeta, pass3: data };
  }

  savePass4Draft(jobId: string, data: Pass4Data): FullJobState {
    const state = this.getJob(jobId);
    this.assertPassIsEditable(state, 4);
    const jobDir = this.assertJobDir(jobId);
    const updatedMeta: JobMetadata = { ...state.meta, updatedAt: new Date().toISOString() };
    this.writeJson(this.assertFileInJob(jobDir, 'pass_4.json'), data);
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
    return { ...state, meta: updatedMeta, pass4: data };
  }

  savePass5Draft(jobId: string, data: Pass5Data): FullJobState {
    const state = this.getJob(jobId);
    this.assertPassIsEditable(state, 5);
    const jobDir = this.assertJobDir(jobId);
    const updatedMeta: JobMetadata = { ...state.meta, updatedAt: new Date().toISOString() };
    this.writeJson(this.assertFileInJob(jobDir, 'pass_5.json'), data);
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
    return { ...state, meta: updatedMeta, pass5: data };
  }

  savePass6Draft(jobId: string, data: Pass6Data): FullJobState {
    const state = this.getJob(jobId);
    this.assertPassIsEditable(state, 6);
    const jobDir = this.assertJobDir(jobId);
    const updatedMeta: JobMetadata = { ...state.meta, updatedAt: new Date().toISOString() };
    this.writeJson(this.assertFileInJob(jobDir, 'pass_6.json'), data);
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
    return { ...state, meta: updatedMeta, pass6: data };
  }

  lockPass(jobId: string, passNum: 1 | 2 | 3 | 4 | 5 | 6): FullJobState {
    const state = this.getJob(jobId);
    this.assertPassIsEditable(state, passNum);
    const jobDir = this.assertJobDir(jobId);
    const now = new Date().toISOString();

    const passKey = `pass${passNum}` as 'pass1' | 'pass2' | 'pass3' | 'pass4' | 'pass5' | 'pass6';
    const currentPassData = state[passKey];

    if (passNum === 3) {
      if (!state.pass3.selectedOpening) {
        throw new Error('Select an opening premise candidate before locking Pass 3.');
      }
    } else if (!('result' in currentPassData) || !currentPassData.result) {
      throw new Error(`Generate Pass ${passNum} output before approving and locking.`);
    }

    const lockedPassData = {
      ...currentPassData,
      status: 'locked' as const,
      lockedAt: now,
    };

    const nextPass = (passNum + 1) as PassNumber;
    const lockedPasses = Array.from(new Set([...state.meta.lockedPasses, passNum])).sort(
      (a, b) => a - b
    ) as PassNumber[];

    const updatedMeta: JobMetadata = {
      ...state.meta,
      workingTitle:
        !state.meta.customTitleLocked && passNum === 1 && state.pass1.result?.workingTitle
          ? state.pass1.result.workingTitle
          : state.meta.workingTitle,
      currentPass: nextPass,
      lockedPasses,
      pendingHandoff: null,
      updatedAt: now,
    };

    this.writeJson(this.assertFileInJob(jobDir, `pass_${passNum}.json`), lockedPassData);
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);
    this.clearActiveRequestPointerIfMatches(jobId, passNum);

    return this.getJob(jobId);
  }

  saveExportedMarkdown(jobId: string, filename: string, markdown: string): { filePath: string; state: FullJobState } {
    const state = this.getJob(jobId);
    if (!state.meta.lockedPasses.includes(6)) {
      throw new Error('Passes 1 through 6 must all be locked before exporting the archival dossier.');
    }
    const jobDir = this.assertJobDir(jobId);
    const safeFilename = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, '_');
    const exportDir = this.assertFileInJob(jobDir, 'export');
    fs.mkdirSync(exportDir, { recursive: true });
    const filePath = this.assertFileInJob(exportDir, safeFilename);
    fs.writeFileSync(filePath, markdown, 'utf8');

    const now = new Date().toISOString();
    const updatedMeta: JobMetadata = {
      ...state.meta,
      status: 'exported',
      exportedAt: now,
      exportedFilename: safeFilename,
      updatedAt: now,
    };
    this.writeJson(this.assertFileInJob(jobDir, 'job.json'), updatedMeta);

    return {
      filePath,
      state: this.getJob(jobId),
    };
  }
}
