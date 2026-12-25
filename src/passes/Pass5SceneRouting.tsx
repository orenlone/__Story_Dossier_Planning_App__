import { Lock, Plus, RefreshCw, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  AssignedEngine,
  CompactTagOption,
  Pass5Data,
  SceneRoutingItem,
} from '../shared/types';
import { PassHeader } from '../components/PassHeader';

interface Pass5SceneRoutingProps {
  data: Pass5Data;
  foundry5eTags: CompactTagOption[];
  baseKitTags: CompactTagOption[];
  busy: boolean;
  onGenerate: (mode: 'generate' | 'reroll') => Promise<void>;
  onLock: (editedManifest: SceneRoutingItem[], handoffAndChapterFlow: string) => Promise<void>;
}

export function Pass5SceneRouting({
  data,
  foundry5eTags,
  baseKitTags,
  busy,
  onGenerate,
  onLock,
}: Pass5SceneRoutingProps) {
  const isLocked = data.status === 'locked';
  const [manifest, setManifest] = useState<SceneRoutingItem[]>(() => data.result?.sceneRoutingManifest ?? []);
  const [handoff, setHandoff] = useState<string>(() => data.result?.handoffAndChapterFlow ?? '');
  const [pendingTagByNode, setPendingTagByNode] = useState<Record<string, string>>({});

  useEffect(() => {
    setManifest(data.result?.sceneRoutingManifest ?? []);
    setHandoff(data.result?.handoffAndChapterFlow ?? '');
  }, [data]);

  const handleEngineSwitch = (nodeId: string, nextEngine: AssignedEngine) => {
    const pool = nextEngine === 'Vanilla Foundry 5e' ? foundry5eTags : baseKitTags;
    const defaultTag = pool[0]
      ? { tagId: pool[0].tagId, label: pool[0].label, category: pool[0].category }
      : null;

    setManifest((prev) =>
      prev.map((item) =>
        item.nodeId === nodeId
          ? {
              ...item,
              assignedEngine: nextEngine,
              selectedTags: defaultTag ? [defaultTag] : [],
            }
          : item
      )
    );
    setPendingTagByNode((prev) => ({ ...prev, [nodeId]: '' }));
  };

  const handleAddTag = (nodeId: string, engine: AssignedEngine) => {
    const chosenId = pendingTagByNode[nodeId];
    if (!chosenId) return;
    const pool = engine === 'Vanilla Foundry 5e' ? foundry5eTags : baseKitTags;
    const found = pool.find((t) => t.tagId === chosenId);
    if (!found) return;

    setManifest((prev) =>
      prev.map((item) => {
        if (item.nodeId !== nodeId) return item;
        if (item.selectedTags.some((t) => t.tagId === found.tagId)) return item;
        return {
          ...item,
          selectedTags: [
            ...item.selectedTags,
            { tagId: found.tagId, label: found.label, category: found.category },
          ],
        };
      })
    );
    setPendingTagByNode((prev) => ({ ...prev, [nodeId]: '' }));
  };

  const handleRemoveTag = (nodeId: string, tagId: string) => {
    setManifest((prev) =>
      prev.map((item) => {
        if (item.nodeId !== nodeId) return item;
        if (item.selectedTags.length <= 1) return item;
        return {
          ...item,
          selectedTags: item.selectedTags.filter((t) => t.tagId !== tagId),
        };
      })
    );
  };

  const f5eCount = manifest.filter((m) => m.assignedEngine === 'Vanilla Foundry 5e').length;
  const bkCount = manifest.filter((m) => m.assignedEngine === 'Agro Base Kit').length;

  return (
    <section aria-label="Pass 5 Scene Classification and Engine Match">
      <PassHeader
        passNumber={5}
        title="Scene Classification & Engine Match"
        subtitle="Classifies each Pass 4 node using the Encounter Archetypes White Paper and assigns it strictly to either Vanilla Foundry 5e or Agro Base Kit—never mixed in the same scene."
        isLocked={isLocked}
        lockedAt={data.lockedAt}
      />

      {!data.result ? (
        <div className="p-10 rounded-xl theme-surface text-center space-y-4">
          <h2 className="text-lg font-semibold text-bright">Classify Scenes &amp; Match Engines</h2>
          <p className="text-sm text-muted max-w-xl mx-auto">
            Scans the compact Vanilla Foundry 5e index and Foundry-compatible Field Matrix recipes ({baseKitTags.length} valid Base Kit tags) so Pass 6 only loads full documentation for approved tags.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => onGenerate('generate')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-primary whitespace-nowrap"
          >
            <Sparkles className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
            <span>{busy ? 'Classifying & Routing Scenes...' : 'Classify & Route Scenes'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Summary Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg theme-surface text-xs">
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              <span className="font-semibold text-bright">{manifest.length} Scenes Routed</span>
              <span className="text-muted" aria-hidden="true">·</span>
              <span className="text-accent-tertiary font-medium">{f5eCount} Vanilla Foundry 5e</span>
              <span className="text-muted" aria-hidden="true">·</span>
              <span className="text-accent-primary font-medium">{bkCount} Agro Base Kit</span>
            </div>
            <span className="text-muted">Strict 1-engine-per-scene rule enforced</span>
          </div>

          {/* Scene Routing Manifest */}
          <div className="space-y-4">
            {manifest.map((item) => {
              const isBaseKit = item.assignedEngine === 'Agro Base Kit';
              const tagPool = isBaseKit ? baseKitTags : foundry5eTags;
              const availableToAdd = tagPool.filter(
                (opt) => !item.selectedTags.some((t) => t.tagId === opt.tagId)
              );

              return (
                <article key={item.nodeId} className="p-5 rounded-xl theme-surface space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                        <span className="font-mono-tabular font-semibold text-bright">{item.nodeId}</span>
                        <span aria-hidden="true">·</span>
                        <span>Archetype: {item.encounterArchetype}</span>
                      </div>
                      <h2 className="text-lg font-semibold text-bright">{item.title}</h2>
                    </div>

                    {isLocked ? (
                      <div
                        className={`text-xs font-semibold shrink-0 ${
                          isBaseKit ? 'text-accent-primary' : 'text-accent-tertiary'
                        }`}
                      >
                        {item.assignedEngine}
                      </div>
                    ) : (
                      <div
                        className="inline-flex rounded-md p-0.5 theme-field shrink-0"
                        role="group"
                        aria-label={`Assign engine for ${item.nodeId}`}
                      >
                        {(['Vanilla Foundry 5e', 'Agro Base Kit'] as const).map((engineOpt) => {
                          const active = item.assignedEngine === engineOpt;
                          return (
                            <button
                              key={engineOpt}
                              type="button"
                              disabled={busy}
                              onClick={() => handleEngineSwitch(item.nodeId, engineOpt)}
                              className={`px-3 py-1.5 text-xs rounded whitespace-nowrap ${
                                active ? 'theme-btn-primary' : 'theme-btn-ghost'
                              }`}
                            >
                              {engineOpt}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-canvas leading-relaxed">{item.routingRationale}</p>

                  {/* Selected Tags for On-Demand Pass 6 Loading */}
                  <div className="pt-3 border-t theme-divider space-y-2.5">
                    <div className="text-xs font-semibold text-muted">
                      Approved {item.assignedEngine} Capability / Recipe Tags
                    </div>

                    <div className="space-y-1.5">
                      {item.selectedTags.map((tag) => (
                        <div
                          key={tag.tagId}
                          className="flex items-center justify-between gap-3 py-1.5 px-3 rounded theme-code text-xs"
                        >
                          <div className="min-w-0 flex flex-wrap items-center gap-2">
                            <span className="font-mono-tabular font-semibold">{tag.tagId}</span>
                            <span className="text-muted" aria-hidden="true">·</span>
                            <span className="text-canvas">{tag.label}</span>
                          </div>
                          {!isLocked && item.selectedTags.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(item.nodeId, tag.tagId)}
                              aria-label={`Remove tag ${tag.tagId} from ${item.nodeId}`}
                              className="p-1 rounded theme-btn-ghost shrink-0"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {!isLocked && availableToAdd.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <select
                          aria-label={`Add ${item.assignedEngine} tag for ${item.nodeId}`}
                          value={pendingTagByNode[item.nodeId] || ''}
                          onChange={(e) =>
                            setPendingTagByNode((prev) => ({ ...prev, [item.nodeId]: e.target.value }))
                          }
                          className="flex-1 min-w-[220px] px-3 py-1.5 text-xs rounded-md theme-field"
                        >
                          <option value="">Add a {item.assignedEngine} recipe or capability tag...</option>
                          {availableToAdd.map((opt) => (
                            <option key={opt.tagId} value={opt.tagId}>
                              {opt.tagId} — {opt.label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          disabled={!pendingTagByNode[item.nodeId]}
                          onClick={() => handleAddTag(item.nodeId, item.assignedEngine)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md theme-btn-secondary whitespace-nowrap"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Tag</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Handoff & Chapter Flow */}
          <div className="p-6 rounded-xl theme-hero space-y-2">
            <h2 className="text-base font-semibold text-accent-primary">Handoff &amp; Chapter Flow Summary</h2>
            <p className="text-sm text-canvas leading-relaxed whitespace-pre-line">{handoff}</p>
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
                <span>{busy ? 'Re-rolling...' : 'Re-roll Scene Routing'}</span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => onLock(manifest, handoff)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-success whitespace-nowrap"
              >
                <Lock className="w-4 h-4" />
                <span>Approve &amp; Lock Pass 5</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
