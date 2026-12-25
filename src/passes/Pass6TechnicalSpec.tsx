import { ChevronDown, ChevronUp, Lock, RefreshCw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { Pass6Data } from '../shared/types';
import { PassHeader } from '../components/PassHeader';

interface Pass6TechnicalSpecProps {
  data: Pass6Data;
  busy: boolean;
  onGenerate: (mode: 'generate' | 'reroll') => Promise<void>;
  onLock: () => Promise<void>;
}

export function Pass6TechnicalSpec({ data, busy, onGenerate, onLock }: Pass6TechnicalSpecProps) {
  const isLocked = data.status === 'locked';
  const [showLoadedRecipes, setShowLoadedRecipes] = useState(false);

  return (
    <section aria-label="Pass 6 Technical Scene Specifications">
      <PassHeader
        passNumber={6}
        title="Technical Scene Specifications"
        subtitle="Loads full Field Matrix YAMLs and Foundry 5e feature docs exclusively for your approved Pass 5 tags, producing story-level specs for every scene without programming code."
        isLocked={isLocked}
        lockedAt={data.lockedAt}
      />

      {!data.result ? (
        <div className="p-10 rounded-xl theme-surface text-center space-y-4">
          <h2 className="text-lg font-semibold text-bright">Generate Technical Scene Specs</h2>
          <p className="text-sm text-muted max-w-xl mx-auto">
            Pass 6 fetches full Field Matrix recipes on demand for every locked Agro Base Kit tag and defines 5e encounter beats for every Vanilla Foundry 5e scene with clean chapter handoffs.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => onGenerate('generate')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-primary whitespace-nowrap"
          >
            <Sparkles className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
            <span>{busy ? 'Generating Scene Specs...' : 'Generate Technical Scene Specs'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* On-Demand Loaded Recipes Disclosure */}
          {data.loadedRecipeRefs.length > 0 && (
            <div className="rounded-xl theme-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setShowLoadedRecipes((v) => !v)}
                aria-expanded={showLoadedRecipes}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="theme-micro-label text-accent-primary">On-Demand Technical Docs Loaded</span>
                  <span className="theme-chip font-mono-tabular">
                    {data.loadedRecipeRefs.length} approved references
                  </span>
                </div>
                {showLoadedRecipes ? (
                  <ChevronUp className="w-4 h-4 text-muted shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted shrink-0" />
                )}
              </button>
              {showLoadedRecipes && (
                <div className="px-4 pb-4 pt-3 border-t theme-divider flex flex-wrap gap-2 text-xs font-mono-tabular">
                  {data.loadedRecipeRefs.map((ref) => (
                    <span key={ref} className="theme-badge-format">
                      {ref}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Technical Scene Specs */}
          <div className="space-y-6">
            {data.result.sceneSpecs.map((spec) => {
              const isBaseKit = spec.assignedEngine === 'Agro Base Kit';
              return (
                <article key={spec.nodeId} className="p-6 rounded-xl theme-surface space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b theme-divider">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="theme-badge font-mono-tabular">{spec.nodeId}</span>
                        <span
                          className={
                            isBaseKit ? 'theme-badge-canon' : 'theme-badge-format text-accent-tertiary'
                          }
                        >
                          {spec.assignedEngine}
                        </span>
                      </div>
                      <h2 className="text-xl font-semibold text-bright">{spec.title}</h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {spec.appliedTags.map((tag) => (
                        <span key={tag} className="theme-chip font-mono-tabular">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Vanilla Foundry 5e Spec Layout */}
                  {spec.assignedEngine === 'Vanilla Foundry 5e' && spec.foundry5eSpec && (
                    <div className="space-y-5">
                      <blockquote className="p-4 rounded-lg theme-quote text-sm italic leading-relaxed">
                        {spec.foundry5eSpec.readAloud}
                      </blockquote>

                      <div className="space-y-1.5">
                        <h3 className="theme-micro-label text-accent-secondary">The Situation</h3>
                        <p className="text-sm text-canvas leading-relaxed">{spec.foundry5eSpec.situation}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 md:divide-x theme-divider">
                        <div className="space-y-1.5 md:pr-6">
                          <h3 className="theme-micro-label text-accent-primary">Dialogue &amp; Inquiry Beats</h3>
                          <ul className="space-y-1.5 list-disc list-inside text-sm text-canvas">
                            {spec.foundry5eSpec.dialogueAndInquiryBeats.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-1.5 md:pl-6">
                          <h3 className="theme-micro-label text-accent-tertiary">Skill Checks &amp; Hazards</h3>
                          <ul className="space-y-1.5 list-disc list-inside text-sm text-canvas">
                            {spec.foundry5eSpec.skillChecksAndHazards.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {spec.foundry5eSpec.handoutDelivery.length > 0 && (
                        <div className="space-y-1.5">
                          <h3 className="theme-micro-label text-accent-quaternary">Handout Delivery</h3>
                          <ul className="space-y-1.5 list-disc list-inside text-sm text-canvas">
                            {spec.foundry5eSpec.handoutDelivery.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {spec.foundry5eSpec.tacticalCombatSetup && (
                        <div className="p-4 rounded-lg theme-code space-y-1.5">
                          <h3 className="theme-micro-label text-accent-primary">Tactical 5e Combat Setup</h3>
                          <p className="text-sm text-canvas leading-relaxed">
                            {spec.foundry5eSpec.tacticalCombatSetup}
                          </p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 md:divide-x pt-4 border-t theme-divider text-sm">
                        <div className="md:pr-6">
                          <span className="theme-micro-label text-status-saved block mb-1">Success</span>
                          <p className="text-canvas leading-relaxed">{spec.foundry5eSpec.outcomes.success}</p>
                        </div>
                        <div className="md:pl-6">
                          <span className="theme-micro-label text-status-saving block mb-1">
                            Failure / Escalation
                          </span>
                          <p className="text-canvas leading-relaxed">{spec.foundry5eSpec.outcomes.failure}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 5-Point Agro Base Kit Spec Layout */}
                  {spec.assignedEngine === 'Agro Base Kit' && spec.baseKitSpec && (
                    <div className="space-y-5">
                      <div className="space-y-1.5">
                        <h3 className="theme-micro-label text-accent-primary">
                          1. Scene Role &amp; Reveal Fragment
                        </h3>
                        <p className="text-sm text-canvas leading-relaxed">
                          {spec.baseKitSpec.sceneRoleAndRevealFragment}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-4 border-t theme-divider">
                        <h3 className="theme-micro-label text-accent-secondary">
                          2. Connected Areas &amp; Environmental Cues
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {spec.baseKitSpec.connectedAreasAndEnvCues.areas.map((area) => (
                            <span key={area} className="theme-chip text-bright">
                              {area}
                            </span>
                          ))}
                        </div>
                        <p className="text-sm text-canvas leading-relaxed">
                          <strong className="text-bright">Atmosphere &amp; Audio/VFX:</strong>{' '}
                          {spec.baseKitSpec.connectedAreasAndEnvCues.atmosphereAndAudioVfx}
                        </p>
                        <ul className="space-y-1 list-disc list-inside text-sm text-canvas">
                          {spec.baseKitSpec.connectedAreasAndEnvCues.silentVisualCues.map((cue, i) => (
                            <li key={i}>{cue}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5 pt-4 border-t theme-divider">
                        <h3 className="theme-micro-label text-accent-tertiary">
                          3. World Catalog NPCs &amp; Physical Roles
                        </h3>
                        <ul className="space-y-2 text-sm text-canvas">
                          {spec.baseKitSpec.catalogNpcsAndPhysicalRoles.map((npc, i) => (
                            <li key={i} className="leading-relaxed">
                              <strong className="text-bright">{npc.name}</strong> — <em>Lore Fit:</em> {npc.loreFit}{' '}
                              | <em>Real-Time Pattern:</em> {npc.realtimePattern}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5 pt-4 border-t theme-divider">
                        <h3 className="theme-micro-label text-accent-quaternary">
                          4. Objectives, Handouts &amp; Hidden Discovery
                        </h3>
                        <p className="text-sm text-canvas leading-relaxed">
                          <strong className="text-bright">Primary Goal:</strong>{' '}
                          {spec.baseKitSpec.objectivesHandoutsAndHiddenDiscovery.primaryGoal}
                        </p>
                        <ul className="space-y-1 list-disc list-inside text-sm text-canvas">
                          {spec.baseKitSpec.objectivesHandoutsAndHiddenDiscovery.handouts.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                        <p className="text-sm text-canvas leading-relaxed">
                          <strong className="text-bright">Flanking / Secret Door Discovery:</strong>{' '}
                          {spec.baseKitSpec.objectivesHandoutsAndHiddenDiscovery.flankingOrSecretDiscovery}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-4 border-t theme-divider">
                        <h3 className="theme-micro-label text-accent-primary">5. Outcomes Back to 5e</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x theme-divider text-sm">
                          <div className="md:pr-5">
                            <span className="theme-micro-label text-status-saved block mb-1">Clean Success</span>
                            <p className="text-canvas leading-relaxed">{spec.baseKitSpec.outcomesBackTo5e.cleanSuccess}</p>
                          </div>
                          <div className="md:px-5">
                            <span className="theme-micro-label text-status-saving block mb-1">Messy Success</span>
                            <p className="text-canvas leading-relaxed">{spec.baseKitSpec.outcomesBackTo5e.messySuccess}</p>
                          </div>
                          <div className="md:pl-5">
                            <span className="theme-micro-label text-status-unsaved block mb-1">
                              Caught / Retreat
                            </span>
                            <p className="text-canvas leading-relaxed">{spec.baseKitSpec.outcomesBackTo5e.caughtOrRetreat}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Clean Chapter Handoff Footer */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 md:divide-x pt-4 border-t theme-divider text-xs">
                    <div className="md:pr-6">
                      <span className="theme-micro-label text-muted block mb-1">Entry State</span>
                      <p className="text-canvas leading-relaxed">{spec.entryState}</p>
                    </div>
                    <div className="md:pl-6">
                      <span className="theme-micro-label text-muted block mb-1">Exit Handoff State</span>
                      <p className="text-canvas leading-relaxed">{spec.exitHandoffState}</p>
                    </div>
                  </div>
                </article>
              );
            })}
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
                <span>{busy ? 'Re-rolling...' : 'Re-roll Scene Specs'}</span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={onLock}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-success whitespace-nowrap"
              >
                <Lock className="w-4 h-4" />
                <span>Approve &amp; Lock Pass 6 -&gt;</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
