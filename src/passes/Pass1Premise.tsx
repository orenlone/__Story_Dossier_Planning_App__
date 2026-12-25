import {
  ArrowRight,
  Check,
  FileText,
  Lock,
  RefreshCw,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  LocationOption,
  Pass1BriefInputs,
  Pass1Data,
  WritingStrategyMeta,
} from '../shared/types';
import { PassHeader } from '../components/PassHeader';

interface Pass1PremiseProps {
  data: Pass1Data;
  strategies: WritingStrategyMeta[];
  locations: LocationOption[];
  busy: boolean;
  onGenerate: (
    mode: 'generate' | 'reroll' | 'remix',
    selectedStrategies: string[],
    briefInputs: Pass1BriefInputs
  ) => Promise<void>;
  onReset: () => Promise<void>;
  onLock: () => Promise<void>;
}

const GENRE_OPTIONS = [
  'Mystery',
  'Political Intrigue',
  'Science-Fantasy',
  'Folklore Horror',
  'Frontier Survival',
  'Caper',
  'Exploration',
  'Drama',
  'Arcane Investigation',
];

const STYLE_OPTIONS = [
  'Rescue',
  'Heist',
  'Investigation',
  'Infiltration',
  'Escort',
  'Defense',
  'Salvage',
  'Diplomatic Standoff',
  'Survival',
  'Caper',
];

const LEVEL_OPTIONS = [
  'Tier 1 (Levels 1–4)',
  'Tier 2 (Levels 5–10)',
  'Tier 3 (Levels 11–16)',
  'Tier 4 (Levels 17–20)',
];

const EMPTY_BRIEF: Pass1BriefInputs = {
  conceptSeed: '',
  genre: '',
  adventureStyle: '',
  locationId: '',
  locationTitle: '',
  partyLevel: '',
  notes: '',
};

export function Pass1Premise({
  data,
  strategies,
  locations,
  busy,
  onGenerate,
  onReset,
  onLock,
}: Pass1PremiseProps) {
  const isLocked = data.status === 'locked';

  const [selectedFiles, setSelectedFiles] = useState<string[]>(() =>
    data.selectedStrategies.map((s) => s.filename)
  );
  const [brief, setBrief] = useState<Pass1BriefInputs>(() => ({ ...EMPTY_BRIEF, ...data.briefInputs }));
  const [strategyFilter, setStrategyFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [editingForm, setEditingForm] = useState<boolean>(() => !data.result);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedFiles(data.selectedStrategies.map((s) => s.filename));
    setBrief({ ...EMPTY_BRIEF, ...data.briefInputs });
    if (data.status === 'locked' || data.result) {
      setEditingForm(false);
    } else {
      setEditingForm(true);
    }
  }, [data]);

  const filteredStrategies = useMemo(() => {
    const q = strategyFilter.trim().toLowerCase();
    if (!q) return strategies;
    return strategies.filter(
      (s) => s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.filename.toLowerCase().includes(q)
    );
  }, [strategies, strategyFilter]);

  const filteredLocations = useMemo(() => {
    const q = locationFilter.trim().toLowerCase();
    if (!q) return locations;
    return locations.filter(
      (loc) =>
        loc.title.toLowerCase().includes(q) ||
        loc.locationKind.toLowerCase().includes(q) ||
        loc.summary.toLowerCase().includes(q)
    );
  }, [locations, locationFilter]);

  const toggleStrategy = (filename: string) => {
    setValidationError(null);
    setSelectedFiles((prev) =>
      prev.includes(filename) ? prev.filter((f) => f !== filename) : [...prev, filename]
    );
  };

  const handleSelectRecommended = () => {
    setValidationError(null);
    const preferred = strategies.filter((s) => {
      const lower = `${s.filename} ${s.title}`.toLowerCase();
      return (
        lower.includes('c.o.d.a') ||
        lower.includes('01_adventure_concept') ||
        lower.includes('03_mystery_evidence')
      );
    });
    const picks = (preferred.length > 0 ? preferred : strategies.slice(0, 2)).map((s) => s.filename);
    setSelectedFiles(picks);
  };

  const handleLocationChange = (locId: string) => {
    const matched = locations.find((l) => l.id === locId);
    setBrief((prev) => ({
      ...prev,
      locationId: locId,
      locationTitle: matched?.title || '',
    }));
  };

  const handleSubmit = async (mode: 'generate' | 'reroll' | 'remix') => {
    if (selectedFiles.length === 0) {
      setValidationError('Check at least one Writing Strategy document to guide the premise.');
      setEditingForm(true);
      return;
    }
    setValidationError(null);
    await onGenerate(mode, selectedFiles, brief);
    setEditingForm(false);
  };

  const handleFineTune = () => {
    setValidationError(null);
    setEditingForm(true);
  };

  const handleReset = async () => {
    setValidationError(null);
    setSelectedFiles([]);
    setBrief({ ...EMPTY_BRIEF });
    setStrategyFilter('');
    setLocationFilter('');
    setEditingForm(true);
    await onReset();
  };

  const showResultView = !editingForm && Boolean(data.result);

  return (
    <section aria-label="Pass 1 Strategy Selection and Lore-Seeded Premise">
      <PassHeader
        passNumber={1}
        title="Strategy Selection & Lore-Seeded Premise"
        subtitle="Check one or more writing strategy documents to copy into this job folder, set any optional creative preferences, and generate a grounded Severed Valleys 5e premise."
        isLocked={isLocked}
        lockedAt={data.lockedAt}
      />

      {validationError && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-lg theme-surface text-sm text-status-unsaved"
        >
          {validationError}
        </div>
      )}

      {showResultView && data.result ? (
        <div className="space-y-8">
          {/* Primary Result Display */}
          <article className="p-6 sm:p-8 rounded-xl theme-hero space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="theme-micro-label text-accent-primary mr-1">Working Title</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs theme-chip">
                  {data.result.toneAndStyle}
                </span>
                {data.briefInputs.locationTitle && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs theme-chip">
                    {data.briefInputs.locationTitle}
                  </span>
                )}
                {data.briefInputs.partyLevel && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs theme-chip">
                    {data.briefInputs.partyLevel}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-bright tracking-tight">
                {data.result.workingTitle}
              </h2>
            </div>

            <div className="space-y-2">
              <h3 className="theme-micro-label text-accent-primary">Core Premise</h3>
              <p className="text-base text-canvas leading-relaxed whitespace-pre-line max-w-[75ch]">
                {data.result.corePremise}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t theme-divider md:divide-x md:divide-[var(--theme-divider)]">
              <div className="space-y-1.5">
                <h3 className="theme-micro-label text-accent-primary">Stakes &amp; Tension</h3>
                <p className="text-sm text-canvas leading-relaxed">{data.result.stakesAndTension}</p>
              </div>
              <div className="space-y-1.5 md:pl-6">
                <h3 className="theme-micro-label text-accent-secondary">5e Adventure Goal</h3>
                <p className="text-sm text-canvas leading-relaxed">{data.result.adventureGoal}</p>
              </div>
            </div>
          </article>

          {/* Lore Seeds Used */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-bright">Severed Valleys Lore Seeds Woven In</h3>
              <span className="text-xs text-muted tabular-nums">
                {data.result.loreSeedsUsed.length} catalog entries
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.result.loreSeedsUsed.map((seed) => (
                <div key={seed.id} className="p-4 sm:p-5 rounded-xl theme-surface space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-sm text-bright leading-snug">{seed.title}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono-tabular uppercase font-semibold theme-badge">
                        {seed.recordType}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono-tabular uppercase font-semibold theme-badge-canon">
                        {seed.editorialStatus}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs font-mono-tabular text-accent-primary truncate">{seed.id}</div>
                  <p className="text-sm text-canvas leading-relaxed">{seed.roleInPremise}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Strategies Copied to Job Folder */}
          <div className="p-5 rounded-xl theme-surface space-y-3">
            <div className="theme-micro-label text-accent-primary">
              Writing Strategies Copied to Job Folder ({data.selectedStrategies.length})
            </div>
            <div className="divide-y divide-[var(--theme-divider)]">
              {data.selectedStrategies.map((s) => (
                <div key={s.filename} className="py-2.5 first:pt-1 last:pb-0 flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-bright leading-snug">{s.title}</div>
                    <div className="text-xs font-mono-tabular text-muted truncate">{s.copiedPath}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Iteration Controls + Approve & Lock */}
          {!isLocked && (
            <div className="pt-6 border-t theme-divider flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleSubmit('reroll')}
                  title="Generate something completely different"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-secondary whitespace-nowrap"
                >
                  <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
                  <span>Re-roll</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleSubmit('remix')}
                  title="Keep a similar direction but inject random twists"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-secondary whitespace-nowrap"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>Remix</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleFineTune}
                  title="Return to the form pre-filled with your last choices"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-secondary whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Fine Tune</span>
                </button>
                <span className="hidden sm:inline-block h-5 w-px bg-[var(--theme-divider)] mx-1" aria-hidden="true" />
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleReset}
                  title="Clear all choices and start the form fresh"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-sm rounded-md theme-btn-ghost whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={onLock}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-success whitespace-nowrap"
              >
                <Lock className="w-4 h-4" />
                <span>Approve &amp; Lock Pass 1</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Unified Brief Form + Strategy Checkboxes */
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSubmit('generate');
          }}
          className="space-y-8"
        >
          {/* Step 1A: Strategy Checkboxes */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-bright">
                  1. Writing Strategy Documents
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  Check one or more white papers. Checked files are copied into this job folder and fed directly to the AI.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-accent-primary tabular-nums">
                  {selectedFiles.length} selected
                </span>
                {selectedFiles.length > 0 && (
                  <button
                    type="button"
                    disabled={busy || isLocked}
                    onClick={() => setSelectedFiles([])}
                    className="text-xs text-muted hover:text-bright underline-offset-2 hover:underline"
                  >
                    Clear all
                  </button>
                )}
                <button
                  type="button"
                  disabled={busy || isLocked}
                  onClick={handleSelectRecommended}
                  className="text-xs text-accent-primary hover:text-bright underline-offset-2 hover:underline"
                >
                  Select recommended
                </button>
                <input
                  type="search"
                  value={strategyFilter}
                  onChange={(e) => setStrategyFilter(e.target.value)}
                  placeholder="Filter strategies..."
                  aria-label="Filter writing strategy documents"
                  className="px-3 py-1.5 text-xs rounded-md theme-field w-48"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredStrategies.map((strategy) => {
                const checked = selectedFiles.includes(strategy.filename);
                return (
                  <label
                    key={strategy.filename}
                    className={`flex items-start gap-3 p-3.5 rounded-xl cursor-pointer select-none ${
                      checked ? 'theme-surface-chosen' : 'theme-surface-interactive'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={busy || isLocked}
                      onChange={() => toggleStrategy(strategy.filename)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 h-4 w-4 rounded flex items-center justify-center shrink-0 border ${
                        checked
                          ? 'bg-[var(--theme-accent-primary)] border-[var(--theme-accent-primary)] text-[var(--theme-canvas-bg)]'
                          : 'border-[var(--theme-field-border)] bg-[var(--theme-field-bg)]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-medium text-bright leading-snug">
                          {strategy.title}
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono-tabular uppercase shrink-0 theme-badge-format">
                          {strategy.format}
                        </span>
                      </div>
                      <p className="text-xs text-muted leading-relaxed line-clamp-2">
                        {strategy.summary}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Step 1B: Unified Optional Creative Brief */}
          <div className="space-y-5 pt-6 border-t theme-divider">
            <div>
              <h2 className="text-lg font-semibold text-bright">2. Creative Brief Preferences (Optional)</h2>
              <p className="text-xs text-muted mt-0.5">
                Leave any field blank to let the AI surprise you, or steer genre, vibe, and Severed Valleys location.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="brief-genre" className="block text-xs font-medium text-canvas">
                  Genre
                </label>
                <select
                  id="brief-genre"
                  value={brief.genre}
                  disabled={busy}
                  onChange={(e) => setBrief((prev) => ({ ...prev, genre: e.target.value }))}
                  className="w-full px-3 py-2 text-sm rounded-md theme-field"
                >
                  <option value="">Open / Surprise me</option>
                  {GENRE_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="brief-style" className="block text-xs font-medium text-canvas">
                  Adventure Style / Vibe
                </label>
                <select
                  id="brief-style"
                  value={brief.adventureStyle}
                  disabled={busy}
                  onChange={(e) => setBrief((prev) => ({ ...prev, adventureStyle: e.target.value }))}
                  className="w-full px-3 py-2 text-sm rounded-md theme-field"
                >
                  <option value="">Open / Surprise me</option>
                  {STYLE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="brief-level" className="block text-xs font-medium text-canvas">
                  Target Party Level
                </label>
                <select
                  id="brief-level"
                  value={brief.partyLevel}
                  disabled={busy}
                  onChange={(e) => setBrief((prev) => ({ ...prev, partyLevel: e.target.value }))}
                  className="w-full px-3 py-2 text-sm rounded-md theme-field"
                >
                  <option value="">Flexible 5e tier</option>
                  {LEVEL_OPTIONS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="brief-location" className="block text-xs font-medium text-canvas">
                  Severed Valleys Location
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    placeholder="Filter locations..."
                    aria-label="Filter Severed Valleys locations"
                    className="px-2.5 py-2 text-xs rounded-md theme-field w-36 shrink-0"
                  />
                  <select
                    id="brief-location"
                    value={brief.locationId}
                    disabled={busy}
                    onChange={(e) => handleLocationChange(e.target.value)}
                    className="flex-1 min-w-0 px-3 py-2 text-sm rounded-md theme-field"
                  >
                    <option value="">Any location in Severed Valleys ({locations.length} indexed)</option>
                    {filteredLocations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.title} ({loc.locationKind})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="brief-seed" className="block text-xs font-medium text-canvas">
                  Concept Seed / Spark
                </label>
                <input
                  id="brief-seed"
                  type="text"
                  value={brief.conceptSeed}
                  disabled={busy}
                  onChange={(e) => setBrief((prev) => ({ ...prev, conceptSeed: e.target.value }))}
                  placeholder="Optional hook, image, rival faction, or 'what if' question..."
                  className="w-full px-3 py-2 text-sm rounded-md theme-field"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="brief-notes" className="block text-xs font-medium text-canvas">
                Additional Preferences or Constraints
              </label>
              <textarea
                id="brief-notes"
                rows={3}
                value={brief.notes}
                disabled={busy}
                onChange={(e) => setBrief((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="Optional tone cues, pacing notes, specific NPCs to include, or themes to explore..."
                className="w-full px-3 py-2 text-sm rounded-md theme-field resize-y"
              />
            </div>
          </div>

          <div className="pt-6 border-t theme-divider flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={busy}
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-ghost whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Form</span>
              </button>
              {data.result && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setEditingForm(false)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md theme-btn-secondary whitespace-nowrap"
                >
                  <Check className="w-4 h-4" />
                  <span>Back to Result</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3.5">
              <span className="text-xs text-muted tabular-nums">
                {selectedFiles.length > 0
                  ? `${selectedFiles.length} ${selectedFiles.length === 1 ? 'strategy' : 'strategies'} selected · Ready`
                  : 'Select at least 1 strategy'}
              </span>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-md theme-btn-primary whitespace-nowrap"
              >
                <Sparkles className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
                <span>{busy ? 'Generating Premise...' : 'Generate Premise'}</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
