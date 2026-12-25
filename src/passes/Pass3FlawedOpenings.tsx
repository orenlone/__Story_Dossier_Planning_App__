import { Lock, RefreshCw, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { OpeningCandidate, Pass3Data } from '../shared/types';
import { PassHeader } from '../components/PassHeader';

interface Pass3FlawedOpeningsProps {
  data: Pass3Data;
  busy: boolean;
  onGenerate: (mode: 'generate' | 'reroll') => Promise<void>;
  onLock: (selectedCandidateId: string, editedOpening?: Partial<OpeningCandidate>) => Promise<void>;
}

export function Pass3FlawedOpenings({ data, busy, onGenerate, onLock }: Pass3FlawedOpeningsProps) {
  const isLocked = data.status === 'locked';
  const [selectedId, setSelectedId] = useState<string>(
    () => data.selectedCandidateId || data.candidates[0]?.id || ''
  );
  const [draftEdit, setDraftEdit] = useState<OpeningCandidate | null>(() => data.selectedOpening);

  useEffect(() => {
    const nextId = data.selectedCandidateId || data.candidates[0]?.id || '';
    setSelectedId(nextId);
    const chosen = data.selectedOpening || data.candidates.find((c) => c.id === nextId) || null;
    setDraftEdit(chosen);
  }, [data]);

  const handleSelectCandidate = (candidate: OpeningCandidate) => {
    setSelectedId(candidate.id);
    setDraftEdit({ ...candidate });
  };

  return (
    <section aria-label="Pass 3 Flawed Opening Premises">
      <PassHeader
        passNumber={3}
        title="Flawed Opening Premises"
        subtitle="Conceal the locked Pass 2 True Story behind a playable surface misunderstanding, rumor, or cover story. Choose the strongest hook before Pass 4 dismantles the plot."
        isLocked={isLocked}
        lockedAt={data.lockedAt}
      />

      {isLocked && data.selectedOpening ? (
        <article className="p-6 sm:p-8 rounded-xl theme-hero space-y-5">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-accent-primary">Locked Opening Angle</div>
            <h2 className="text-2xl font-semibold text-bright">{data.selectedOpening.angleType}</h2>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-accent-secondary">Surface Premise (What the Party Believes)</h3>
            <p className="text-base text-canvas leading-relaxed">{data.selectedOpening.surfacePremise}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t theme-divider">
            <div className="space-y-1">
              <h3 className="text-xs font-semibold text-accent-tertiary">Party Hook</h3>
              <p className="text-sm text-canvas leading-relaxed">{data.selectedOpening.partyHook}</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-xs font-semibold text-accent-quaternary">Apparent Goal</h3>
              <p className="text-sm text-canvas leading-relaxed">{data.selectedOpening.apparentGoal}</p>
            </div>
          </div>
          <div className="pt-4 border-t theme-divider space-y-1">
            <h3 className="text-xs font-semibold text-muted">Reveal Alignment</h3>
            <p className="text-sm text-canvas leading-relaxed">{data.selectedOpening.revealAlignment}</p>
          </div>
        </article>
      ) : data.candidates.length === 0 ? (
        <div className="p-10 rounded-xl theme-surface text-center space-y-4">
          <h2 className="text-lg font-semibold text-bright">Generate Flawed Opening Candidates</h2>
          <p className="text-sm text-muted max-w-xl mx-auto">
            Creates 4 distinct opening misunderstandings rooted directly in your locked Pass 2 catalog entities and hidden truth.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => onGenerate('generate')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-primary whitespace-nowrap"
          >
            <Sparkles className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
            <span>{busy ? 'Generating Candidates...' : 'Generate Opening Candidates'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-bright mb-2">
              Select One Flawed Opening Premise ({data.candidates.length} candidates)
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.candidates.map((cand) => {
                const chosen = cand.id === selectedId;
                return (
                  <label
                    key={cand.id}
                    className={`block p-5 rounded-xl cursor-pointer space-y-3 ${
                      chosen ? 'theme-surface-chosen' : 'theme-surface-interactive'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="pass3-candidate"
                        value={cand.id}
                        checked={chosen}
                        disabled={busy}
                        onChange={() => handleSelectCandidate(cand)}
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-current"
                      />
                      <div className="space-y-1 min-w-0">
                        <div className="text-sm font-semibold text-bright">{cand.angleType}</div>
                        <p className="text-sm text-canvas leading-relaxed">{cand.surfacePremise}</p>
                      </div>
                    </div>

                    <div className="pl-7 space-y-2 pt-2 border-t theme-divider text-xs">
                      <p className="text-canvas">
                        <strong className="text-accent-tertiary">Hook:</strong> {cand.partyHook}
                      </p>
                      <p className="text-canvas">
                        <strong className="text-accent-quaternary">Apparent Goal:</strong> {cand.apparentGoal}
                      </p>
                      <p className="text-muted">
                        <strong className="text-canvas">Reveal Alignment:</strong> {cand.revealAlignment}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Optional Pre-Lock Tweaks on Chosen Opening */}
          {draftEdit && (
            <div className="p-5 rounded-xl theme-surface space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-bright">
                  Optional Tweak Before Locking ({draftEdit.angleType})
                </h3>
                <p className="text-xs text-muted mt-0.5">
                  Adjust wording if desired before locking Pass 3 into the job folder.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="p3-surface" className="text-xs font-medium text-canvas">
                    Surface Premise
                  </label>
                  <textarea
                    id="p3-surface"
                    rows={3}
                    value={draftEdit.surfacePremise}
                    onChange={(e) => setDraftEdit({ ...draftEdit, surfacePremise: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-md theme-field"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="p3-hook" className="text-xs font-medium text-canvas">
                    Party Hook &amp; Apparent Goal
                  </label>
                  <textarea
                    id="p3-hook"
                    rows={3}
                    value={draftEdit.partyHook}
                    onChange={(e) => setDraftEdit({ ...draftEdit, partyHook: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-md theme-field"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="pt-6 border-t theme-divider flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              disabled={busy}
              onClick={() => onGenerate('reroll')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-secondary whitespace-nowrap"
            >
              <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
              <span>{busy ? 'Re-rolling...' : 'Re-roll All Candidates'}</span>
            </button>

            <button
              type="button"
              disabled={busy || !selectedId}
              onClick={() => onLock(selectedId, draftEdit ?? undefined)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-success whitespace-nowrap"
            >
              <Lock className="w-4 h-4" />
              <span>Approve &amp; Lock Pass 3</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
