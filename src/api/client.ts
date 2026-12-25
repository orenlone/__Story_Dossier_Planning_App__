import type {
  CompactTagOption,
  FullJobState,
  JobMetadata,
  LocationOption,
  OpeningCandidate,
  Pass1BriefInputs,
  Pass7ExportPreview,
  SceneRoutingItem,
  WritingStrategyMeta,
} from '../shared/types';

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!res.ok) {
    const errMsg =
      data && typeof data === 'object' && 'error' in data && typeof (data as { error?: unknown }).error === 'string'
        ? (data as { error: string }).error
        : `Request failed (${res.status})`;
    throw new Error(errMsg);
  }
  return data as T;
}

export const api = {
  getPass1References: () =>
    requestJson<{
      strategies: WritingStrategyMeta[];
      locations: LocationOption[];
      providerMode: 'agent-handoff' | 'gemini';
    }>('/api/references/pass1'),

  getPass5References: () =>
    requestJson<{ foundry5e: CompactTagOption[]; baseKit: CompactTagOption[] }>('/api/references/pass5'),

  listJobs: () => requestJson<{ jobs: JobMetadata[] }>('/api/jobs'),

  createJob: () => requestJson<FullJobState>('/api/jobs', { method: 'POST' }),

  getJob: (jobId: string) => requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}`),

  renameJob: (jobId: string, title: string) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/title`, {
      method: 'PATCH',
      body: JSON.stringify({ title }),
    }),

  deleteJob: (jobId: string) =>
    requestJson<{ ok: boolean }>(`/api/jobs/${encodeURIComponent(jobId)}`, { method: 'DELETE' }),

  getHandoffRequest: (jobId: string) =>
    requestJson<{ passNumber: number; requestFile: string; content: string }>(
      `/api/jobs/${encodeURIComponent(jobId)}/handoff/request`
    ),

  cancelHandoff: (jobId: string) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/handoff/cancel`, {
      method: 'POST',
    }),

  submitPassPayload: (jobId: string, passNum: 1 | 2 | 3 | 4 | 5 | 6, jsonText: string) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/${passNum}/submit`, {
      method: 'POST',
      body: JSON.stringify({ jsonText }),
    }),

  generatePass1: (
    jobId: string,
    payload: {
      mode: 'generate' | 'reroll' | 'remix';
      selectedStrategies: string[];
      briefInputs: Pass1BriefInputs;
    }
  ) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/1/generate`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  resetPass1: (jobId: string) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/1/reset`, {
      method: 'POST',
    }),

  lockPass1: (jobId: string) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/1/lock`, {
      method: 'POST',
    }),

  generatePass2: (jobId: string, mode: 'generate' | 'reroll') =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/2/generate`, {
      method: 'POST',
      body: JSON.stringify({ mode }),
    }),

  lockPass2: (jobId: string) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/2/lock`, {
      method: 'POST',
    }),

  generatePass3: (jobId: string, mode: 'generate' | 'reroll') =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/3/generate`, {
      method: 'POST',
      body: JSON.stringify({ mode }),
    }),

  lockPass3: (jobId: string, payload: { selectedCandidateId: string; editedOpening?: Partial<OpeningCandidate> }) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/3/lock`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  generatePass4: (jobId: string, mode: 'generate' | 'reroll') =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/4/generate`, {
      method: 'POST',
      body: JSON.stringify({ mode }),
    }),

  lockPass4: (jobId: string) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/4/lock`, {
      method: 'POST',
    }),

  generatePass5: (jobId: string, mode: 'generate' | 'reroll') =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/5/generate`, {
      method: 'POST',
      body: JSON.stringify({ mode }),
    }),

  lockPass5: (jobId: string, payload: { editedManifest?: SceneRoutingItem[]; handoffAndChapterFlow?: string }) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/5/lock`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  generatePass6: (jobId: string, mode: 'generate' | 'reroll') =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/6/generate`, {
      method: 'POST',
      body: JSON.stringify({ mode }),
    }),

  lockPass6: (jobId: string) =>
    requestJson<FullJobState>(`/api/jobs/${encodeURIComponent(jobId)}/pass/6/lock`, {
      method: 'POST',
    }),

  getExportPreview: (jobId: string) =>
    requestJson<Pass7ExportPreview>(`/api/jobs/${encodeURIComponent(jobId)}/export/preview`),

  exportMarkdown: (jobId: string) =>
    requestJson<{ filename: string; markdown: string; job: FullJobState }>(
      `/api/jobs/${encodeURIComponent(jobId)}/export/markdown`,
      { method: 'POST' }
    ),
};
