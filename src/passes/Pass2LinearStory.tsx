import { ArrowRight, ChevronDown, ChevronUp, Lock, RefreshCw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { Pass1Data, Pass2Data } from '../shared/types';
import { PassHeader } from '../components/PassHeader';

interface Pass2LinearStoryProps {
  pass1: Pass1Data;
  data: Pass2Data;
  busy: boolean;
  onGenerate: (mode: 'generate' | 'reroll') => Promise<void>;
  onLock: () => Promise<void>;
}

export function Pass2LinearStory({ pass1, data, busy, onGenerate, onLock }: Pass2LinearStoryProps) {
  const isLocked = data.status === 'locked';
  const [showPass1Ref, setShowPass1Ref] = useState(false);

  return (
    <section aria-label="Pass 2 Linear Story Draft">
      <PassHeader
        passNumber={2}
        title="Linear Story Draft (The Hidden True Story)"
        subtitle="Builds the complete linear reality from your locked Pass 1 premise, copied writing strategies, and hydrated Severed Valleys catalog records—and generates the adventure's Hero Image for Passes 2–7."
        isLocked={isLocked}
        lockedAt={data.lockedAt}
      />

      {/* Read-only Reference Strip of Locked Pass 1 */}
      {pass1.result && (
        <div className="mb-8 rounded-xl theme-surface overflow-hidden">
          <button
            type="button"
            onClick={() => setShowPass1Ref((v) => !v)}
            aria-expanded={showPass1Ref}
            className="w-full px-4 py-3 flex items-center justify-between text-left text-xs font-medium text-canvas hover:opacity-90"
          >
            <span className="flex flex-wrap items-center gap-2">
              <span className="theme-micro-label text-accent-primary">Locked Pass 1 Reference</span>
              <span className="text-muted" aria-hidden="true">·</span>
              <strong className="text-bright">{pass1.result.workingTitle}</strong>
            </span>
            {showPass1Ref ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
          </button>
          {showPass1Ref && (
            <div className="px-4 pb-4 pt-3 border-t theme-divider space-y-2 text-sm text-muted">
              <p className="text-canvas leading-relaxed">{pass1.result.corePremise}</p>
              <p>
                <strong className="text-bright">Stakes:</strong> {pass1.result.stakesAndTension}
              </p>
            </div>
          )}
        </div>
      )}

      {!data.result ? (
        <div className="p-10 rounded-xl theme-surface text-center space-y-4">
          <h2 className="text-lg font-semibold text-bright">Ready to Draft the True Story &amp; Hero Artwork</h2>
          <p className="text-sm text-muted max-w-xl mx-auto">
            Pass 2 hydrates full Severed Valleys entity and relationship YAMLs around your locked Pass 1 seeds, builds the complete linear narrative and emotional arc, and generates a 16:9 hero image from the premise to carry through the rest of the workflow.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => onGenerate('generate')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-primary whitespace-nowrap"
          >
            <Sparkles className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
            <span>{busy ? 'Preparing Pass 2...' : 'Generate True Story & Hero Image'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Deeper Truth Callout */}
          <div className="p-6 sm:p-7 rounded-xl theme-hero space-y-2.5">
            <div className="theme-micro-label text-accent-primary">Deeper Truth Summary</div>
            <p className="text-base sm:text-lg text-bright leading-relaxed">{data.result.deeperTruthSummary}</p>
          </div>

          {/* Causal Backstory */}
          <div className="space-y-2.5">
            <h2 className="text-lg font-semibold text-accent-secondary">Causal Backstory</h2>
            <p className="text-sm sm:text-base text-canvas leading-relaxed whitespace-pre-line max-w-[75ch]">
              {data.result.causalBackstory}
            </p>
          </div>

          {/* Catalog Entities & Motives */}
          <div className="space-y-3 pt-5 border-t theme-divider">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-accent-secondary">World Catalog Entities &amp; Motives</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs tabular-nums theme-chip">
                {data.result.catalogEntitiesAndMotives.length} entities · {data.loreContextIds.length} lore records hydrated
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.result.catalogEntitiesAndMotives.map((ent, idx) => (
                <div key={`${ent.catalogId}-${idx}`} className="p-4 sm:p-5 rounded-xl theme-surface space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-sm text-bright leading-snug">{ent.name}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono-tabular uppercase font-semibold theme-badge">
                        {ent.entityType}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono-tabular uppercase font-semibold theme-badge-canon">
                        {ent.editorialStatus}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs font-mono-tabular text-accent-primary truncate">{ent.catalogId}</div>
                  <p className="text-xs text-muted leading-relaxed">
                    <strong className="text-canvas">Canonical role:</strong> {ent.canonicalRole}
                  </p>
                  <p className="text-sm text-canvas leading-relaxed">
                    <strong className="text-bright">Story motive:</strong> {ent.storyMotive}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Literary & Emotional Architecture */}
          <div className="space-y-4 pt-5 border-t theme-divider">
            <h2 className="text-lg font-semibold text-accent-secondary">Literary &amp; Emotional Architecture</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-xl theme-surface space-y-1.5">
                <div className="theme-micro-label text-accent-primary">Story Arc</div>
                <p className="text-sm text-canvas leading-relaxed">{data.result.literaryArchitecture.storyArc}</p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl theme-surface space-y-1.5">
                <div className="theme-micro-label text-accent-primary">Emotional Arc</div>
                <p className="text-sm text-canvas leading-relaxed">{data.result.literaryArchitecture.emotionalArc}</p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl theme-surface space-y-1.5">
                <div className="theme-micro-label text-accent-tertiary">Character Development</div>
                <p className="text-sm text-canvas leading-relaxed">{data.result.literaryArchitecture.characterDevelopment}</p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl theme-surface space-y-1.5">
                <div className="theme-micro-label text-accent-quaternary">Audience Wants vs. Needs</div>
                <p className="text-sm text-canvas leading-relaxed">{data.result.literaryArchitecture.audienceWantsVsNeeds}</p>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl theme-surface space-y-1.5">
              <div className="theme-micro-label text-accent-secondary">Concrete Stakes</div>
              <p className="text-sm text-canvas leading-relaxed">{data.result.literaryArchitecture.concreteStakes}</p>
            </div>

            <div className="p-5 rounded-xl theme-surface space-y-3">
              <h3 className="theme-micro-label text-accent-primary">Key Dramatic Beats</h3>
              <ol className="space-y-2.5 text-sm text-canvas">
                {data.result.literaryArchitecture.keyBeats.map((beat, i) => (
                  <li key={i} className="flex items-start gap-3 leading-relaxed">
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono-tabular font-semibold theme-badge shrink-0 mt-0.5">
                      0{i + 1}
                    </span>
                    <span>{beat}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* The Linear True Story */}
          <div className="space-y-3 pt-5 border-t theme-divider">
            <h2 className="text-lg font-semibold text-accent-primary">The Linear True Story</h2>
            <div className="p-6 sm:p-7 rounded-xl theme-surface text-sm sm:text-base text-canvas leading-relaxed whitespace-pre-line max-w-[75ch]">
              {data.result.linearTrueStory}
            </div>
          </div>

          {!isLocked && (
            <div className="pt-6 border-t theme-divider flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                disabled={busy}
                onClick={() => onGenerate('reroll')}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-secondary whitespace-nowrap"
              >
                <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
                <span>{busy ? 'Re-rolling...' : 'Re-roll Story Draft'}</span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={onLock}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-success whitespace-nowrap"
              >
                <Lock className="w-4 h-4" />
                <span>Approve &amp; Lock Pass 2</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
