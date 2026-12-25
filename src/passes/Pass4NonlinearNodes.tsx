import { ArrowRight, Lock, RefreshCw, Sparkles } from 'lucide-react';
import type { Pass4Data } from '../shared/types';
import { PassHeader } from '../components/PassHeader';

interface Pass4NonlinearNodesProps {
  data: Pass4Data;
  busy: boolean;
  onGenerate: (mode: 'generate' | 'reroll') => Promise<void>;
  onLock: () => Promise<void>;
}

export function Pass4NonlinearNodes({ data, busy, onGenerate, onLock }: Pass4NonlinearNodesProps) {
  const isLocked = data.status === 'locked';

  return (
    <section aria-label="Pass 4 Non-Linear Story Nodes">
      <PassHeader
        passNumber={4}
        title="Non-Linear Story Nodes"
        subtitle="Dismantles the linear Pass 2 plot into an open web of connected story steps driven by NPC cues, environmental storytelling, and literal handouts—with zero game mechanics yet."
        isLocked={isLocked}
        lockedAt={data.lockedAt}
      />

      {!data.result ? (
        <div className="p-10 rounded-xl theme-surface text-center space-y-4">
          <h2 className="text-lg font-semibold text-bright">Fracture the Linear Story Into Explorable Nodes</h2>
          <p className="text-sm text-muted max-w-xl mx-auto">
            Pass 4 removes fixed plot rails and distributes fragments of the Pass 2 True Story across connected locations, catalog NPCs, silent scenery cues, and physical handouts.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => onGenerate('generate')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-primary whitespace-nowrap"
          >
            <Sparkles className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
            <span>{busy ? 'Building Non-Linear Web...' : 'Generate Story Nodes'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Opening Entry Point */}
          <div className="p-6 sm:p-7 rounded-xl theme-hero space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="theme-micro-label text-accent-primary mr-1">Opening Entry Point</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium theme-chip">
                {data.result.openingEntryPoint.location}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-tabular theme-badge">
                Initial leads: {data.result.openingEntryPoint.initialNodeIds.join(', ')}
              </span>
            </div>
            <p className="text-sm sm:text-base text-canvas leading-relaxed max-w-[75ch]">
              {data.result.openingEntryPoint.setupSummary}
            </p>
          </div>

          {/* Non-Linear Connectivity Overview */}
          <div className="p-4 sm:p-5 rounded-xl theme-surface space-y-2.5">
            <div className="theme-micro-label text-accent-primary">Node Web Connectivity</div>
            <div className="flex flex-wrap gap-2.5 text-xs">
              {data.result.nodes.map((node) => (
                <div
                  key={node.nodeId}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md theme-chip"
                >
                  <span className="font-mono-tabular font-semibold text-accent-primary">{node.nodeId}</span>
                  <ArrowRight className="w-3 h-3 text-muted" aria-hidden="true" />
                  <span className="font-mono-tabular text-bright">
                    {node.connections.length > 0
                      ? node.connections.map((c) => c.targetNodeId).join(', ')
                      : 'Convergence'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Story Nodes */}
          <div className="space-y-6">
            {data.result.nodes.map((node) => (
              <article key={node.nodeId} className="p-6 rounded-xl theme-surface space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b theme-divider">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2 py-0.5 rounded text-xs font-mono-tabular font-semibold theme-badge">
                      {node.nodeId}
                    </span>
                    <h2 className="text-lg font-semibold text-bright">{node.title}</h2>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-tabular theme-chip">
                    Links to: {node.connections.map((c) => c.targetNodeId).join(', ') || 'Reveal'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:divide-x md:divide-[var(--theme-divider)]">
                  <div className="space-y-1.5">
                    <div className="theme-micro-label text-muted">Surface Expectation (Misunderstanding)</div>
                    <p className="text-sm text-canvas leading-relaxed">{node.surfaceExpectation}</p>
                  </div>
                  <div className="space-y-1.5 md:pl-5">
                    <div className="theme-micro-label text-accent-secondary">Hidden Truth Fragment</div>
                    <p className="text-sm text-bright leading-relaxed">{node.hiddenTruthFragment}</p>
                  </div>
                </div>

                {node.catalogEntitiesPresent.length > 0 && (
                  <div className="space-y-2 pt-3.5 border-t theme-divider">
                    <div className="theme-micro-label text-accent-primary">Catalog Entities Present</div>
                    <ul className="space-y-1.5 text-sm text-canvas">
                      {node.catalogEntitiesPresent.map((ent, idx) => (
                        <li key={`${ent.catalogId}-${idx}`} className="leading-relaxed">
                          <strong className="text-bright">{ent.name}</strong>{' '}
                          <span className="text-xs font-mono-tabular text-accent-tertiary">({ent.catalogId})</span> —{' '}
                          {ent.behaviorSignal}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3.5 border-t theme-divider text-sm">
                  <div className="space-y-1.5">
                    <div className="theme-micro-label text-accent-primary">NPC Cues</div>
                    <ul className="space-y-1.5 list-disc list-inside text-canvas">
                      {node.discoveryChannels.npcCues.map((cue, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {cue}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <div className="theme-micro-label text-accent-quaternary">Environmental Cues</div>
                    <ul className="space-y-1.5 list-disc list-inside text-canvas">
                      {node.discoveryChannels.environmentalCues.map((env, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {env}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <div className="theme-micro-label text-accent-secondary">Literal Handouts</div>
                    <ul className="space-y-2 text-canvas">
                      {node.discoveryChannels.literalHandouts.map((h, idx) => (
                        <li key={idx} className="leading-relaxed">
                          <strong className="text-bright">{h.title}:</strong> {h.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {node.connections.length > 0 && (
                  <div className="pt-3.5 border-t theme-divider space-y-1.5 text-xs">
                    <div className="theme-micro-label text-muted">Connections &amp; Leads</div>
                    <ul className="space-y-1.5 text-canvas">
                      {node.connections.map((conn, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="px-1.5 py-0.5 rounded font-mono-tabular font-semibold theme-badge shrink-0">
                            {conn.targetNodeId}
                          </span>
                          <span className="leading-relaxed">{conn.leadOrTrigger}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Convergence & Reveal */}
          <div className="p-6 sm:p-7 rounded-xl theme-hero space-y-4">
            <h2 className="theme-micro-label text-accent-primary">Convergence &amp; Reveal Trigger</h2>
            <div className="space-y-2.5 text-sm sm:text-base text-canvas">
              <p className="leading-relaxed">
                <strong className="text-bright">Trigger Condition:</strong> {data.result.convergenceAndReveal.triggerCondition}
              </p>
              <p className="leading-relaxed">
                <strong className="text-bright">Revelation Synthesis:</strong> {data.result.convergenceAndReveal.revelationSynthesis}
              </p>
            </div>
            <div className="space-y-2 pt-3 border-t theme-divider">
              <div className="theme-micro-label text-accent-secondary">Decisive Party Choices</div>
              <ul className="space-y-1.5 list-disc list-inside text-sm text-canvas">
                {data.result.convergenceAndReveal.decisiveChoices.map((choice, idx) => (
                  <li key={idx} className="leading-relaxed">{choice}</li>
                ))}
              </ul>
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
                <span>{busy ? 'Re-rolling...' : 'Re-roll Story Nodes'}</span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={onLock}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-success whitespace-nowrap"
              >
                <Lock className="w-4 h-4" />
                <span>Approve &amp; Lock Pass 4</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
