import { Check, CheckCircle2, FolderOpen, Lock, Menu, Pencil, Plus, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from './api/client';
import { AgentHandoffPanel } from './components/AgentHandoffPanel';
import { JobHeroBanner } from './components/JobHeroBanner';
import { JobsModal } from './components/JobsModal';
import { ThemePickerSlot } from './components/ThemePickerSlot';
import { Pass1Premise } from './passes/Pass1Premise';
import { Pass2LinearStory } from './passes/Pass2LinearStory';
import { Pass3FlawedOpenings } from './passes/Pass3FlawedOpenings';
import { Pass4NonlinearNodes } from './passes/Pass4NonlinearNodes';
import { Pass5SceneRouting } from './passes/Pass5SceneRouting';
import { Pass6TechnicalSpec } from './passes/Pass6TechnicalSpec';
import { Pass7Export } from './passes/Pass7Export';
import type {
  CompactTagOption,
  FullJobState,
  JobMetadata,
  LocationOption,
  OpeningCandidate,
  Pass1BriefInputs,
  PassNumber,
  SceneRoutingItem,
  WritingStrategyMeta,
} from './shared/types';

const LAST_JOB_KEY = 'adventure-dossier-last-job-id';

const PASS_DEFINITIONS: Array<{ num: PassNumber; title: string; shortDesc: string }> = [
  { num: 1, title: 'Strategy & Premise', shortDesc: 'Strategies & lore seeds' },
  { num: 2, title: 'Linear True Story', shortDesc: 'Canon entities & full arc' },
  { num: 3, title: 'Flawed Openings', shortDesc: 'Misunderstandings & hooks' },
  { num: 4, title: 'Non-Linear Nodes', shortDesc: 'Clues, scenery & handouts' },
  { num: 5, title: 'Engine Routing', shortDesc: '5e vs. Base Kit tags' },
  { num: 6, title: 'Technical Specs', shortDesc: 'On-demand recipe specs' },
  { num: 7, title: 'Archival Export', shortDesc: 'Verbatim Markdown dossier' },
];

export default function App() {
  const [jobs, setJobs] = useState<JobMetadata[]>([]);
  const [activeJob, setActiveJob] = useState<FullJobState | null>(null);
  const [viewedPass, setViewedPass] = useState<PassNumber>(1);
  const [strategies, setStrategies] = useState<WritingStrategyMeta[]>([]);
  const [locations, setLocations] = useState<LocationOption[]>([]);
  const [foundry5eTags, setFoundry5eTags] = useState<CompactTagOption[]>([]);
  const [baseKitTags, setBaseKitTags] = useState<CompactTagOption[]>([]);

  const [initializing, setInitializing] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [jobsModalOpen, setJobsModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState('');
  const [savingTitle, setSavingTitle] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);

  const refreshJobList = useCallback(async () => {
    const res = await api.listJobs();
    setJobs(res.jobs);
    return res.jobs;
  }, []);

  const openJob = useCallback((job: FullJobState) => {
    setActiveJob(job);
    setViewedPass(job.meta.currentPass);
    setEditingTitle(false);
    setTitleDraft(job.meta.workingTitle);
    try {
      localStorage.setItem(LAST_JOB_KEY, job.meta.jobId);
    } catch {
      // ignore storage failure
    }
  }, []);

  const startEditingTitle = () => {
    if (!activeJob) return;
    setTitleDraft(activeJob.meta.workingTitle);
    setEditingTitle(true);
    window.requestAnimationFrame(() => {
      titleInputRef.current?.focus();
      titleInputRef.current?.select();
    });
  };

  const cancelEditingTitle = () => {
    setEditingTitle(false);
    setTitleDraft(activeJob?.meta.workingTitle ?? '');
  };

  const saveEditedTitle = async () => {
    if (!activeJob || savingTitle) return;
    const trimmed = titleDraft.replace(/\s+/g, ' ').trim();
    if (!trimmed) {
      cancelEditingTitle();
      return;
    }
    if (trimmed === activeJob.meta.workingTitle && activeJob.meta.customTitleLocked) {
      setEditingTitle(false);
      return;
    }
    setSavingTitle(true);
    setError(null);
    try {
      const updated = await api.renameJob(activeJob.meta.jobId, trimmed);
      setActiveJob(updated);
      setEditingTitle(false);
      await refreshJobList();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to rename adventure.');
    } finally {
      setSavingTitle(false);
    }
  };

  const createAndOpenJob = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const created = await api.createJob();
      openJob(created);
      await refreshJobList();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create job folder.');
    } finally {
      setBusy(false);
    }
  }, [openJob, refreshJobList]);

  useEffect(() => {
    let active = true;
    async function boot() {
      try {
        const [p1Refs, p5Refs, jobsRes] = await Promise.all([
          api.getPass1References(),
          api.getPass5References(),
          api.listJobs(),
        ]);
        if (!active) return;
        setStrategies(p1Refs.strategies);
        setLocations(p1Refs.locations);
        setFoundry5eTags(p5Refs.foundry5e);
        setBaseKitTags(p5Refs.baseKit);
        setJobs(jobsRes.jobs);

        let targetId: string | null = null;
        try {
          targetId = localStorage.getItem(LAST_JOB_KEY);
        } catch {
          targetId = null;
        }

        const existingMatch =
          (targetId && jobsRes.jobs.find((j) => j.jobId === targetId)?.jobId) ||
          jobsRes.jobs[0]?.jobId ||
          null;

        if (existingMatch) {
          const loaded = await api.getJob(existingMatch);
          if (active) openJob(loaded);
        } else {
          const created = await api.createJob();
          if (active) {
            openJob(created);
            setJobs([created.meta]);
          }
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Failed to initialize workspace.');
        }
      } finally {
        if (active) setInitializing(false);
      }
    }
    void boot();
    return () => {
      active = false;
    };
  }, [openJob]);

  const handleSelectJob = async (jobId: string) => {
    setBusy(true);
    setError(null);
    try {
      const loaded = await api.getJob(jobId);
      openJob(loaded);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resume job.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    setBusy(true);
    setError(null);
    try {
      await api.deleteJob(jobId);
      const remaining = await refreshJobList();
      if (activeJob?.meta.jobId === jobId) {
        if (remaining.length > 0) {
          const loaded = await api.getJob(remaining[0].jobId);
          openJob(loaded);
        } else {
          const created = await api.createJob();
          openJob(created);
          await refreshJobList();
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete job.');
    } finally {
      setBusy(false);
    }
  };

  const checkActiveJobNow = useCallback(async () => {
    if (!activeJob) return;
    try {
      const fresh = await api.getJob(activeJob.meta.jobId);
      setActiveJob((prev) => {
        if (!prev || prev.meta.jobId !== fresh.meta.jobId) return prev;
        if (
          prev.meta.updatedAt !== fresh.meta.updatedAt ||
          prev.meta.heroImage?.updatedAt !== fresh.meta.heroImage?.updatedAt ||
          Boolean(prev.meta.pendingHandoff) !== Boolean(fresh.meta.pendingHandoff) ||
          prev.meta.pendingHandoff?.lastImportError !== fresh.meta.pendingHandoff?.lastImportError
        ) {
          void refreshJobList();
          return fresh;
        }
        return prev;
      });
    } catch {
      // Transient poll failure; next tick will retry
    }
  }, [activeJob, refreshJobList]);

  useEffect(() => {
    if (!activeJob?.meta.pendingHandoff) return;
    const timer = window.setInterval(() => {
      void checkActiveJobNow();
    }, 2500);
    return () => window.clearInterval(timer);
  }, [activeJob?.meta.jobId, activeJob?.meta.pendingHandoff, checkActiveJobNow]);

  const runMutation = async (fn: () => Promise<FullJobState>, advanceToCurrent = false) => {
    setBusy(true);
    setError(null);
    try {
      const updated = await fn();
      setActiveJob(updated);
      if (advanceToCurrent) {
        setViewedPass(updated.meta.currentPass);
      }
      if (updated.meta.pendingHandoff) {
        mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      await refreshJobList();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Operation failed.');
    } finally {
      setBusy(false);
    }
  };

  const currentPass = activeJob?.meta.currentPass ?? 1;
  const lockedPasses = activeJob?.meta.lockedPasses ?? [];

  const canViewPass = (num: PassNumber): boolean => {
    return num <= currentPass;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar Contract: Single Row, Three Clean Zones + Reserved Theme Picker Slot */}
      <header className="theme-header sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-8">
        <div className="flex items-center gap-2.5 min-w-0 flex-1 md:flex-initial">
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label="Toggle 7-pass navigation"
            aria-expanded={mobileNavOpen}
            className="lg:hidden p-2 -ml-2 rounded-md theme-btn-ghost shrink-0"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span className="font-display text-sm sm:text-lg font-semibold tracking-tight truncate">
            Adventure Dossier Builder
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-xs theme-header-sub min-w-0">
          {activeJob && editingTitle ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void saveEditedTitle();
              }}
              className="flex items-center gap-1 min-w-0"
            >
              <input
                ref={titleInputRef}
                type="text"
                value={titleDraft}
                maxLength={120}
                disabled={savingTitle}
                onChange={(e) => setTitleDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    cancelEditingTitle();
                  }
                }}
                aria-label="Adventure name"
                className="w-48 lg:w-64 px-2 py-1 text-xs rounded theme-field font-medium"
              />
              <button
                type="submit"
                disabled={savingTitle || !titleDraft.trim()}
                aria-label="Save adventure name"
                title="Save name"
                className="p-1 rounded theme-btn-primary shrink-0"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={savingTitle}
                onClick={cancelEditingTitle}
                aria-label="Cancel renaming adventure"
                title="Cancel"
                className="p-1 rounded theme-btn-ghost shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="truncate font-medium"
                onDoubleClick={() => {
                  if (activeJob) startEditingTitle();
                }}
                title={activeJob ? activeJob.meta.workingTitle : undefined}
              >
                {activeJob?.meta.workingTitle || 'Loading job...'}
              </span>
              {activeJob && (
                <button
                  type="button"
                  onClick={startEditingTitle}
                  aria-label="Edit adventure name"
                  title="Rename adventure"
                  className="p-1 rounded theme-btn-ghost shrink-0 opacity-80 hover:opacity-100"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
          {activeJob && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums whitespace-nowrap shrink-0">
                Pass {activeJob.meta.currentPass} of 7
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Standalone Themes_App 102-theme picker */}
          <ThemePickerSlot />

          <button
            type="button"
            onClick={() => setJobsModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs rounded-md theme-btn-secondary whitespace-nowrap shrink-0"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Jobs ({jobs.length})</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => void createAndOpenJob()}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs rounded-md theme-btn-primary whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Adventure</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex min-h-0 relative">
        {/* Left Primary Navigation Rail (7-Pass Forward-Only Gateway) */}
        <aside
          aria-label="7-Pass Workflow Gateway"
          className={`theme-nav-primary w-72 shrink-0 flex flex-col justify-between p-4 ${
            mobileNavOpen
              ? 'fixed inset-y-14 left-0 z-20 overflow-y-auto'
              : 'hidden lg:flex'
          }`}
        >
          <div className="space-y-5">
            <div className="px-2 space-y-1">
              <div className="theme-micro-label nav-primary-brand">7-Pass Pipeline</div>
              <p className="text-xs nav-primary-sub leading-relaxed">
                Approve &amp; lock each gateway to unlock the next pass.
              </p>
            </div>

            <nav className="space-y-1.5">
              {PASS_DEFINITIONS.map((step) => {
                const isLockedDone = lockedPasses.includes(step.num);
                const isCurrent = step.num === currentPass;
                const isViewed = step.num === viewedPass;
                const unlocked = canViewPass(step.num);

                const stateClass = !unlocked
                  ? 'nav-step-locked'
                  : isViewed
                    ? 'nav-step-active'
                    : 'nav-step-idle';

                return (
                  <button
                    key={step.num}
                    type="button"
                    disabled={!unlocked}
                    aria-current={isViewed ? 'step' : undefined}
                    onClick={() => {
                      if (!unlocked) return;
                      setViewedPass(step.num);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border flex items-start justify-between gap-2.5 ${stateClass}`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono-tabular font-semibold">0{step.num}</span>
                        <span className="text-sm font-medium truncate">{step.title}</span>
                      </div>
                      <div className="text-[11px] nav-step-desc truncate pl-6">{step.shortDesc}</div>
                    </div>

                    <span className="mt-0.5 shrink-0" aria-hidden="true">
                      {isLockedDone ? (
                        <CheckCircle2 className="w-4 h-4 text-status-saved" />
                      ) : !unlocked ? (
                        <Lock className="w-3.5 h-3.5 nav-step-lock-icon" />
                      ) : isCurrent ? (
                        <span className="nav-active-badge">Active</span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {activeJob && (
            <div className="mt-6 pt-4 border-t nav-primary-divider px-2 space-y-1 text-xs nav-primary-sub">
              <div className="font-medium nav-primary-item-text truncate">{activeJob.meta.workingTitle}</div>
              <div className="font-mono-tabular text-[11px] truncate">jobs/{activeJob.meta.jobId}</div>
              <div>
                {lockedPasses.length} of 6 passes locked
                {activeJob.meta.status === 'exported' ? ' · Exported' : ''}
              </div>
            </div>
          )}
        </aside>

        {/* Main Sub-App Viewport */}
        <main
          ref={mainRef}
          className="theme-main-canvas flex-1 min-w-0 px-5 sm:px-8 lg:px-12 py-8 overflow-y-auto"
        >
          <div className="max-w-5xl mx-auto">
            {error && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-lg theme-surface flex items-start justify-between gap-4 text-sm text-status-unsaved"
              >
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  aria-label="Dismiss error message"
                  className="p-1 rounded theme-btn-ghost shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {initializing || !activeJob ? (
              <div className="py-20 text-center text-sm text-muted">
                Loading Severed Valleys catalog, writing strategies, and job folders...
              </div>
            ) : (
              <>
                {activeJob.meta.pendingHandoff && activeJob.meta.pendingHandoff.passNumber === viewedPass && (
                  <AgentHandoffPanel
                    jobId={activeJob.meta.jobId}
                    handoff={activeJob.meta.pendingHandoff}
                    busy={busy}
                    onCheckNow={checkActiveJobNow}
                    onCancel={() => runMutation(() => api.cancelHandoff(activeJob.meta.jobId))}
                    onSubmitted={(updated) => {
                      setActiveJob(updated);
                      void refreshJobList();
                    }}
                  />
                )}

                {viewedPass >= 2 && activeJob.meta.heroImage && (
                  <JobHeroBanner
                    jobId={activeJob.meta.jobId}
                    workingTitle={activeJob.meta.workingTitle}
                    heroImage={activeJob.meta.heroImage}
                    variant={viewedPass === 2 ? 'showcase' : 'banner'}
                  />
                )}

                {viewedPass === 1 && (
                  <Pass1Premise
                    data={activeJob.pass1}
                    strategies={strategies}
                    locations={locations}
                    busy={busy}
                    onGenerate={(mode, selectedStrategies, briefInputs: Pass1BriefInputs) =>
                      runMutation(() =>
                        api.generatePass1(activeJob.meta.jobId, { mode, selectedStrategies, briefInputs })
                      )
                    }
                    onReset={() => runMutation(() => api.resetPass1(activeJob.meta.jobId))}
                    onLock={() => runMutation(() => api.lockPass1(activeJob.meta.jobId), true)}
                  />
                )}

                {viewedPass === 2 && (
                  <Pass2LinearStory
                    pass1={activeJob.pass1}
                    data={activeJob.pass2}
                    busy={busy}
                    onGenerate={(mode) => runMutation(() => api.generatePass2(activeJob.meta.jobId, mode))}
                    onLock={() => runMutation(() => api.lockPass2(activeJob.meta.jobId), true)}
                  />
                )}

                {viewedPass === 3 && (
                  <Pass3FlawedOpenings
                    data={activeJob.pass3}
                    busy={busy}
                    onGenerate={(mode) => runMutation(() => api.generatePass3(activeJob.meta.jobId, mode))}
                    onLock={(selectedCandidateId: string, editedOpening?: Partial<OpeningCandidate>) =>
                      runMutation(
                        () => api.lockPass3(activeJob.meta.jobId, { selectedCandidateId, editedOpening }),
                        true
                      )
                    }
                  />
                )}

                {viewedPass === 4 && (
                  <Pass4NonlinearNodes
                    data={activeJob.pass4}
                    busy={busy}
                    onGenerate={(mode) => runMutation(() => api.generatePass4(activeJob.meta.jobId, mode))}
                    onLock={() => runMutation(() => api.lockPass4(activeJob.meta.jobId), true)}
                  />
                )}

                {viewedPass === 5 && (
                  <Pass5SceneRouting
                    data={activeJob.pass5}
                    foundry5eTags={foundry5eTags}
                    baseKitTags={baseKitTags}
                    busy={busy}
                    onGenerate={(mode) => runMutation(() => api.generatePass5(activeJob.meta.jobId, mode))}
                    onLock={(editedManifest: SceneRoutingItem[], handoffAndChapterFlow: string) =>
                      runMutation(
                        () => api.lockPass5(activeJob.meta.jobId, { editedManifest, handoffAndChapterFlow }),
                        true
                      )
                    }
                  />
                )}

                {viewedPass === 6 && (
                  <Pass6TechnicalSpec
                    data={activeJob.pass6}
                    busy={busy}
                    onGenerate={(mode) => runMutation(() => api.generatePass6(activeJob.meta.jobId, mode))}
                    onLock={() => runMutation(() => api.lockPass6(activeJob.meta.jobId), true)}
                  />
                )}

                {viewedPass === 7 && (
                  <Pass7Export
                    job={activeJob}
                    busy={busy}
                    onExported={(updated) => {
                      setActiveJob(updated);
                      void refreshJobList();
                    }}
                    onStartNewJob={createAndOpenJob}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      <JobsModal
        open={jobsModalOpen}
        jobs={jobs}
        activeJobId={activeJob?.meta.jobId ?? null}
        onClose={() => setJobsModalOpen(false)}
        onSelectJob={(id) => void handleSelectJob(id)}
        onCreateJob={() => void createAndOpenJob()}
        onDeleteJob={(id) => void handleDeleteJob(id)}
      />
    </div>
  );
}
