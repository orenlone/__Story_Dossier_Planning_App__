import { Check, Copy, Download, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { FullJobState, Pass7ExportPreview } from '../shared/types';
import { PassHeader } from '../components/PassHeader';

interface Pass7ExportProps {
  job: FullJobState;
  busy: boolean;
  onExported: (updatedJob: FullJobState) => void;
  onStartNewJob: () => Promise<void>;
}

export function Pass7Export({ job, busy, onExported, onStartNewJob }: Pass7ExportProps) {
  const [preview, setPreview] = useState<Pass7ExportPreview | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmNew, setConfirmNew] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoadingPreview(true);
    setError(null);
    api
      .getExportPreview(job.meta.jobId)
      .then((res) => {
        if (active) setPreview(res);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Failed to build export preview.');
      })
      .finally(() => {
        if (active) setLoadingPreview(false);
      });
    return () => {
      active = false;
    };
  }, [job.meta.jobId, job.meta.updatedAt]);

  const triggerDownload = (filename: string, markdown: string) => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleExport = async () => {
    setExporting(true);
    setError(null);
    try {
      const res = await api.exportMarkdown(job.meta.jobId);
      setPreview({ filename: res.filename, markdown: res.markdown });
      onExported(res.job);
      triggerDownload(res.filename, res.markdown);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed.');
    } finally {
      setExporting(false);
    }
  };

  const handleCopy = async () => {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview.markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not access clipboard. Use Export Markdown to download the file.');
    }
  };

  const handleNewClick = async () => {
    if (job.meta.status !== 'exported' && !confirmNew) {
      setConfirmNew(true);
      return;
    }
    setConfirmNew(false);
    await onStartNewJob();
  };

  return (
    <section aria-label="Pass 7 Archival Export and New Job">
      <PassHeader
        passNumber={7}
        title="Archival Export & Job Completion"
        subtitle="Compiles all six locked passes verbatim into a standardized Markdown adventure dossier, saves a copy in this job folder's export/ directory, and prepares a clean start for your next adventure."
        isLocked={job.meta.status === 'exported'}
        lockedAt={job.meta.exportedAt}
      />

      {error && (
        <div role="alert" className="mb-6 p-4 rounded-lg theme-surface text-sm text-status-unsaved">
          {error}
        </div>
      )}

      <div className="space-y-6">
        {/* Export Action Bar */}
        <div className="p-6 rounded-xl theme-hero flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="theme-micro-label text-accent-primary">Standardized Archival Dossier</span>
              {job.meta.status === 'exported' && <span className="theme-badge-canon">Archived</span>}
            </div>
            <div className="text-sm font-mono-tabular font-semibold text-bright truncate">
              {preview?.filename || 'Compiling filename...'}
            </div>
            <div className="text-xs text-muted">
              {job.meta.status === 'exported'
                ? `Saved to jobs/${job.meta.jobId}/export/${job.meta.exportedFilename}`
                : 'Ready to save into job folder and download (.md)'}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={!preview || loadingPreview}
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-secondary whitespace-nowrap"
            >
              {copied ? <Check className="w-4 h-4 text-status-saved" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy Markdown'}</span>
            </button>

            <button
              type="button"
              disabled={exporting || loadingPreview || !preview}
              onClick={handleExport}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-primary whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{exporting ? 'Exporting...' : 'Export Dossier (.md)'}</span>
            </button>
          </div>
        </div>

        {/* Live Verbatim Markdown Preview */}
        <div className="rounded-xl theme-surface overflow-hidden">
          <div className="px-4 py-3 border-b theme-divider flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="theme-micro-label text-bright">Verbatim Markdown Dossier Preview</span>
            {preview && (
              <div className="flex items-center gap-2">
                <span className="theme-chip font-mono-tabular">
                  {preview.markdown.split(/\s+/).filter(Boolean).length} words
                </span>
                <span className="theme-chip font-mono-tabular">
                  {preview.markdown.split('\n').length} lines
                </span>
              </div>
            )}
          </div>
          <div className="p-5 max-h-[540px] overflow-y-auto theme-code">
            {loadingPreview ? (
              <p className="text-xs text-muted">Compiling all 6 locked passes verbatim...</p>
            ) : (
              <pre className="text-xs leading-relaxed whitespace-pre-wrap font-mono-tabular text-canvas">
                {preview?.markdown}
              </pre>
            )}
          </div>
        </div>

        {/* Start New Adventure Job */}
        <div className="pt-6 border-t theme-divider flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-muted max-w-xl leading-relaxed">
            Starting a new adventure creates a fresh job folder while keeping this completed job archived in your Jobs list.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {confirmNew && (
              <span className="text-xs text-status-saving">
                Not yet downloaded — click again to start a new job anyway.
              </span>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={handleNewClick}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-secondary whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>{confirmNew ? 'Confirm Start New Job' : 'Start New Adventure'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
