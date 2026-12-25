import { FolderOpen, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import type { JobMetadata } from '../shared/types';

interface JobsModalProps {
  open: boolean;
  jobs: JobMetadata[];
  activeJobId: string | null;
  onClose: () => void;
  onSelectJob: (jobId: string) => void;
  onCreateJob: () => void;
  onDeleteJob: (jobId: string) => void;
}

export function JobsModal({
  open,
  jobs,
  activeJobId,
  onClose,
  onSelectJob,
  onCreateJob,
  onDeleteJob,
}: JobsModalProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="jobs-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl theme-surface overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b theme-divider">
          <div>
            <h2 id="jobs-modal-title" className="text-lg font-semibold text-bright">
              Adventure Jobs
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Resume any saved dossier attempt directly from its job folder.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close jobs drawer"
            className="p-2 rounded-md theme-btn-ghost"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-3">
          {jobs.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <FolderOpen className="w-8 h-8 mx-auto text-muted" aria-hidden="true" />
              <p className="text-sm text-muted">No saved adventure jobs yet.</p>
              <button
                type="button"
                onClick={() => {
                  onCreateJob();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-primary whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Start First Job</span>
              </button>
            </div>
          ) : (
            jobs.map((job) => {
              const isCurrent = job.jobId === activeJobId;
              return (
                <div
                  key={job.jobId}
                  className={`p-4 rounded-lg flex flex-wrap items-center justify-between gap-4 ${
                    isCurrent ? 'theme-surface-chosen' : 'theme-surface'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-bright truncate">{job.workingTitle}</span>
                      {isCurrent && <span className="text-xs text-accent-primary font-medium">· Active</span>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted tabular-nums">
                      <span className="font-mono-tabular">{job.jobId}</span>
                      <span aria-hidden="true">·</span>
                      <span>Pass {job.currentPass} of 7</span>
                      <span aria-hidden="true">·</span>
                      <span className={job.status === 'exported' ? 'text-status-saved' : 'text-status-saving'}>
                        {job.status === 'exported' ? 'Exported' : 'In progress'}
                      </span>
                    </div>
                    <div className="text-[11px] text-muted tabular-nums">
                      Updated {new Date(job.updatedAt).toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!isCurrent && (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectJob(job.jobId);
                          onClose();
                        }}
                        className="px-3 py-1.5 text-xs rounded-md theme-btn-secondary whitespace-nowrap"
                      >
                        Resume
                      </button>
                    )}

                    {confirmDeleteId === job.jobId ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteJob(job.jobId);
                            setConfirmDeleteId(null);
                          }}
                          className="px-2.5 py-1.5 text-xs rounded-md theme-btn-secondary text-status-unsaved whitespace-nowrap"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1.5 text-xs rounded-md theme-btn-ghost whitespace-nowrap"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(job.jobId)}
                        aria-label={`Delete job ${job.workingTitle}`}
                        className="p-2 rounded-md theme-btn-ghost"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t theme-divider">
          <span className="text-xs text-muted tabular-nums">
            {jobs.length} saved job {jobs.length === 1 ? 'folder' : 'folders'}
          </span>
          <button
            type="button"
            onClick={() => {
              onCreateJob();
              onClose();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs rounded-md theme-btn-primary whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Adventure Job</span>
          </button>
        </div>
      </div>
    </div>
  );
}
