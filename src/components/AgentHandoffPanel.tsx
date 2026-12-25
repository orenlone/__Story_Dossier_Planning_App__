import { Check, ChevronDown, ChevronUp, Copy, FileText, RefreshCw, Send, X } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api/client';
import type { FullJobState, PendingAgentHandoff } from '../shared/types';

interface AgentHandoffPanelProps {
  jobId: string;
  handoff: PendingAgentHandoff;
  busy: boolean;
  onCheckNow: () => Promise<void>;
  onCancel: () => Promise<void>;
  onSubmitted: (updated: FullJobState) => void;
}

export function AgentHandoffPanel({
  jobId,
  handoff,
  busy,
  onCheckNow,
  onCancel,
  onSubmitted,
}: AgentHandoffPanelProps) {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [checking, setChecking] = useState(false);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [jsonText, setJsonText] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(handoff.chatCommand);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Clipboard may be blocked in some contexts
    }
  };

  const handleCopyFullPrompt = async () => {
    try {
      const res = await api.getHandoffRequest(jobId);
      await navigator.clipboard.writeText(res.content);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to copy full prompt package.');
    }
  };

  const handleCheck = async () => {
    setChecking(true);
    try {
      await onCheckNow();
    } finally {
      setChecking(false);
    }
  };

  const handleManualSubmit = async () => {
    if (!jsonText.trim()) {
      setSubmitError('Paste the Pass JSON output before importing.');
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const updated = await api.submitPassPayload(jobId, handoff.passNumber, jsonText);
      setJsonText('');
      setPasteOpen(false);
      onSubmitted(updated);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to import JSON.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-label={`Pass ${handoff.passNumber} Agent Handoff`}
      className="mb-8 rounded-xl p-6 theme-surface-chosen space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent-primary tabular-nums">
            <span>Pass 0{handoff.passNumber} Brief Packaged</span>
            <span aria-hidden="true">·</span>
            <span className="text-muted font-normal capitalize">{handoff.mode} mode</span>
          </div>
          <h2 className="text-xl font-semibold text-bright">Ready for your assistant in chat</h2>
          <p className="text-sm text-muted max-w-2xl leading-relaxed">
            {handoff.summaryNote} Ask in chat to run this pass—this workspace checks automatically and will
            load the result live as soon as it is written to the job folder.
          </p>
        </div>

        <button
          type="button"
          disabled={busy || submitting}
          onClick={() => void onCancel()}
          aria-label="Cancel pending pass request"
          className="p-2 rounded-md theme-btn-ghost shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 rounded-lg theme-surface flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="text-[11px] font-medium text-muted">Say this in chat</div>
          <div className="font-mono-tabular text-sm text-bright break-all">{handoff.chatCommand}</div>
          <div className="font-mono-tabular text-[11px] text-muted truncate">
            Request saved at {handoff.requestFile}
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleCopyCommand()}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md theme-btn-primary whitespace-nowrap shrink-0"
        >
          {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedCmd ? 'Copied' : 'Copy Chat Command'}</span>
        </button>
      </div>

      {(handoff.lastImportError || submitError) && (
        <div
          role="alert"
          className="p-3.5 rounded-lg theme-surface text-xs text-status-unsaved"
        >
          {submitError || handoff.lastImportError}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={checking || busy}
            onClick={() => void handleCheck()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs rounded-md theme-btn-secondary whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
            <span>{checking ? 'Checking...' : 'Check Now'}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleCopyFullPrompt()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs rounded-md theme-btn-secondary whitespace-nowrap"
          >
            {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
            <span>{copiedPrompt ? 'Full Brief Copied' : 'Copy Full Prompt Brief'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPasteOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs rounded-md theme-btn-ghost whitespace-nowrap"
          >
            {pasteOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>Paste JSON Manually</span>
          </button>
        </div>

        <span className="text-[11px] text-muted">
          Listening for {handoff.responseFile}
          {handoff.heroImageFile ? ` + ${handoff.heroImageFile}` : ''}
        </span>
      </div>

      {pasteOpen && (
        <div className="pt-3 border-t theme-divider space-y-3">
          <label htmlFor="manual-pass-json" className="block text-xs font-medium text-muted">
            Paste Pass 0{handoff.passNumber} JSON Output (optional fallback)
          </label>
          <textarea
            id="manual-pass-json"
            rows={6}
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            placeholder="Paste the JSON object returned for this pass..."
            className="w-full px-3.5 py-2.5 text-xs font-mono-tabular rounded-lg theme-field resize-y"
          />
          <div className="flex justify-end">
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleManualSubmit()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs rounded-md theme-btn-primary whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? 'Importing...' : `Import Pass 0${handoff.passNumber} Output`}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
