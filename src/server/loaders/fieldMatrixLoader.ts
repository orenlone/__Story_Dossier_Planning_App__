import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';
import type { CompactTagOption, SceneRoutingItem, SelectedTag } from '../../shared/types';
import { getFoundry5eCompactTags, getFoundry5eFeatureDoc } from '../data/foundry5eIndex';

export const FIELD_MATRIX_DIR = path.resolve(process.cwd(), 'docs', 'field_matrix');
export const ENCOUNTER_STRATEGY_DIR = path.resolve(process.cwd(), 'docs', 'encounter_strategy');

interface BaseKitManifest {
  notCompatibleWithFoundryIds?: number[];
  supersededIds?: number[];
}

interface SearchIndexMicroElement {
  id: number;
  name: string;
  technicalName?: string;
  aliases?: string[];
  searchText?: string;
}

interface CompositeRecipe {
  id: string;
  name: string;
  microElementIds?: number[];
  aliases?: string[];
  description?: string;
  demos?: string[];
}

interface PowerupEntry {
  id: string;
  name: string;
  uses?: number;
  durationSec?: number;
  microElementIds?: number[];
  target?: string;
  summary?: string;
  demos?: string[];
}

interface FieldMatrixCache {
  excludedIds: Set<number>;
  microElements: SearchIndexMicroElement[];
  recipes: CompositeRecipe[];
  powerups: PowerupEntry[];
  microElementFileMap: Map<number, string>;
}

let matrixCache: FieldMatrixCache | null = null;

export function loadFieldMatrix(matrixDir: string = FIELD_MATRIX_DIR): FieldMatrixCache {
  if (matrixDir === FIELD_MATRIX_DIR && matrixCache) {
    return matrixCache;
  }

  const manifestPath = path.join(matrixDir, 'catalog', 'basekit-manifest.yaml');
  const searchIndexPath = path.join(matrixDir, 'search-index.json');
  const componentsPath = path.join(matrixDir, 'catalog', 'components.yaml');
  const powerupsPath = path.join(matrixDir, 'catalog', 'powerups.yaml');
  const meDir = path.join(matrixDir, 'catalog', 'micro-elements');

  const manifest = fs.existsSync(manifestPath)
    ? (yaml.load(fs.readFileSync(manifestPath, 'utf8')) as BaseKitManifest)
    : {};
  const excludedIds = new Set<number>([
    ...(manifest?.notCompatibleWithFoundryIds ?? []),
    ...(manifest?.supersededIds ?? []),
  ]);

  const searchJson = fs.existsSync(searchIndexPath)
    ? (JSON.parse(fs.readFileSync(searchIndexPath, 'utf8')) as { microElements?: SearchIndexMicroElement[] })
    : { microElements: [] };

  const microElements = (searchJson.microElements ?? []).filter((me) => !excludedIds.has(me.id));

  const recipes = fs.existsSync(componentsPath)
    ? ((yaml.load(fs.readFileSync(componentsPath, 'utf8')) as CompositeRecipe[]) ?? []).filter((r) => {
        const ids = r.microElementIds ?? [];
        return !ids.some((id) => excludedIds.has(id));
      })
    : [];

  const powerups = fs.existsSync(powerupsPath)
    ? ((yaml.load(fs.readFileSync(powerupsPath, 'utf8')) as PowerupEntry[]) ?? [])
    : [];

  const microElementFileMap = new Map<number, string>();
  if (fs.existsSync(meDir)) {
    for (const filename of fs.readdirSync(meDir)) {
      const match = filename.match(/^(\d+)-.*\.yaml$/);
      if (match) {
        microElementFileMap.set(Number(match[1]), path.join(meDir, filename));
      }
    }
  }

  const cache: FieldMatrixCache = {
    excludedIds,
    microElements,
    recipes,
    powerups,
    microElementFileMap,
  };

  if (matrixDir === FIELD_MATRIX_DIR) {
    matrixCache = cache;
  }
  return cache;
}

export function getBaseKitCompactTags(matrixDir: string = FIELD_MATRIX_DIR): CompactTagOption[] {
  const { recipes, powerups, microElements } = loadFieldMatrix(matrixDir);

  const recipeTags: CompactTagOption[] = recipes.map((r) => ({
    tagId: `recipe:${r.id}`,
    label: r.name,
    category: 'recipe',
    engine: 'Agro Base Kit',
    summary: r.description || `Composite recipe (${(r.microElementIds ?? []).map((id) => `#${id}`).join(', ')})`,
  }));

  const powerupTags: CompactTagOption[] = powerups.map((p) => ({
    tagId: `powerup:${p.id}`,
    label: p.name,
    category: 'powerup',
    engine: 'Agro Base Kit',
    summary: p.summary || `Drop-in powerup targeting ${p.target || 'scene entities'}`,
  }));

  const meTags: CompactTagOption[] = microElements.map((me) => ({
    tagId: `me:${me.id}`,
    label: `#${me.id} ${me.name}`,
    technicalName: me.technicalName,
    category: 'micro-element',
    engine: 'Agro Base Kit',
    summary: me.technicalName ? `${me.technicalName} — ${(me.aliases ?? []).slice(0, 4).join(', ')}` : me.name,
  }));

  return [...recipeTags, ...powerupTags, ...meTags];
}

export function getPass5CompactCatalog(matrixDir: string = FIELD_MATRIX_DIR): {
  foundry5e: CompactTagOption[];
  baseKit: CompactTagOption[];
} {
  return {
    foundry5e: getFoundry5eCompactTags(),
    baseKit: getBaseKitCompactTags(matrixDir),
  };
}

export function formatPass5CompactPromptIndex(matrixDir: string = FIELD_MATRIX_DIR): string {
  const { foundry5e, baseKit } = getPass5CompactCatalog(matrixDir);
  const recipes = baseKit.filter((t) => t.category === 'recipe');
  const powerups = baseKit.filter((t) => t.category === 'powerup');
  const microElements = baseKit.filter((t) => t.category === 'micro-element');

  const lines: string[] = [
    '=== COMPACT INDEX A: VANILLA FOUNDRY 5e CAPABILITIES ===',
    ...foundry5e.map((t) => `- ${t.tagId} | ${t.label}: ${t.summary}`),
    '',
    '=== COMPACT INDEX B: AGRO BASE KIT (Foundry-Compatible Field Matrix Only) ===',
    '-- Composite Recipes (Prefer these high-level bundles first) --',
    ...recipes.map((t) => `- ${t.tagId} | ${t.label}: ${t.summary}`),
    '',
    '-- Drop-In Tactical Powerups --',
    ...powerups.map((t) => `- ${t.tagId} | ${t.label}: ${t.summary}`),
    '',
    '-- Foundry-Compatible Micro-Elements (Excludes all non-Foundry & superseded IDs) --',
    ...microElements.map((t) => `- ${t.tagId} | ${t.label}${t.technicalName ? ` (${t.technicalName})` : ''}`),
  ];

  return lines.join('\n');
}

export function validateAndNormalizeRoutingManifest(
  manifest: SceneRoutingItem[],
  matrixDir: string = FIELD_MATRIX_DIR
): { valid: boolean; errors: string[]; normalized: SceneRoutingItem[] } {
  const { foundry5e, baseKit } = getPass5CompactCatalog(matrixDir);
  const f5eMap = new Map(foundry5e.map((t) => [t.tagId, t]));
  const bkMap = new Map(baseKit.map((t) => [t.tagId, t]));

  const errors: string[] = [];
  const normalized: SceneRoutingItem[] = [];

  for (const item of manifest) {
    if (item.assignedEngine !== 'Vanilla Foundry 5e' && item.assignedEngine !== 'Agro Base Kit') {
      errors.push(`Scene ${item.nodeId} has invalid assignedEngine "${String(item.assignedEngine)}"`);
      continue;
    }

    const allowedMap = item.assignedEngine === 'Vanilla Foundry 5e' ? f5eMap : bkMap;
    const cleanTags: SelectedTag[] = [];
    const seen = new Set<string>();

    for (const tag of item.selectedTags ?? []) {
      const tagId = typeof tag === 'string' ? tag : tag.tagId;
      if (seen.has(tagId)) continue;
      const matched = allowedMap.get(tagId);
      if (!matched) {
        // Check if it was cross-engine mixing
        const oppositeMap = item.assignedEngine === 'Vanilla Foundry 5e' ? bkMap : f5eMap;
        if (oppositeMap.has(tagId)) {
          errors.push(`Cross-engine tag "${tagId}" rejected on ${item.assignedEngine} scene ${item.nodeId}`);
        }
        continue;
      }
      seen.add(tagId);
      cleanTags.push({
        tagId: matched.tagId,
        label: matched.label,
        category: matched.category,
      });
    }

    // Ensure at least 1 valid default tag if model picked invalid/excluded tags
    if (cleanTags.length === 0) {
      const fallback = item.assignedEngine === 'Vanilla Foundry 5e' ? foundry5e[0] : baseKit[0];
      if (fallback) {
        cleanTags.push({
          tagId: fallback.tagId,
          label: fallback.label,
          category: fallback.category,
        });
      }
    }

    normalized.push({
      ...item,
      selectedTags: cleanTags,
    });
  }

  return {
    valid: errors.length === 0,
    errors,
    normalized,
  };
}

function summarizeMicroElementYaml(filePath: string): string {
  const raw = fs.readFileSync(filePath, 'utf8');
  try {
    const parsed = yaml.load(raw) as Record<string, unknown>;
    const keepKeys = [
      'id',
      'name',
      'technicalName',
      'tier',
      'category',
      'foundryCompat',
      'foundryNotes',
      'summary',
      'description',
      'behavior',
      'storyUse',
      'overlapsWith',
      'overlapGuide',
      'aliases',
      'demos',
    ];
    const slim: Record<string, unknown> = {};
    for (const key of keepKeys) {
      if (parsed[key] !== undefined && parsed[key] !== null) {
        slim[key] = parsed[key];
      }
    }
    return yaml.dump(slim, { lineWidth: 110 }).trim();
  } catch {
    return raw.slice(0, 1200);
  }
}

export function loadOnDemandPass6Docs(
  manifest: SceneRoutingItem[],
  matrixDir: string = FIELD_MATRIX_DIR
): { loadedRefs: string[]; docsText: string } {
  const { recipes, powerups, microElementFileMap, excludedIds } = loadFieldMatrix(matrixDir);
  const recipeMap = new Map(recipes.map((r) => [r.id, r]));
  const powerupMap = new Map(powerups.map((p) => [p.id, p]));

  const loadedRefs: string[] = [];
  const loadedSet = new Set<string>();
  const sections: string[] = [];
  const meIdsToLoad = new Set<number>();

  for (const scene of manifest) {
    for (const tag of scene.selectedTags) {
      if (loadedSet.has(tag.tagId)) continue;
      loadedSet.add(tag.tagId);

      if (tag.tagId.startsWith('f5e:')) {
        const doc = getFoundry5eFeatureDoc(tag.tagId);
        if (doc) {
          loadedRefs.push(`${doc.tagId} (${doc.label})`);
          sections.push(
            `### [${doc.tagId}] ${doc.label} (Vanilla Foundry 5e)\n` +
              `- Summary: ${doc.summary}\n` +
              `- Best Used For: ${doc.bestUsedFor}\n` +
              `- Tabletop Execution: ${doc.tabletopExecution}\n` +
              `- Handoff Notes: ${doc.handoffNotes}`
          );
        }
      } else if (tag.tagId.startsWith('recipe:')) {
        const id = tag.tagId.slice('recipe:'.length);
        const rec = recipeMap.get(id);
        if (rec) {
          loadedRefs.push(`recipe:${rec.id} (${rec.name})`);
          sections.push(
            `### [recipe:${rec.id}] ${rec.name} (Agro Base Kit Composite Recipe)\n` +
              `- Description: ${rec.description || ''}\n` +
              `- Aliases: ${(rec.aliases ?? []).join(', ')}\n` +
              `- Demos: ${(rec.demos ?? []).join(', ')}\n` +
              `- Constituent Micro-Elements: ${(rec.microElementIds ?? []).map((n) => `#${n}`).join(', ')}`
          );
          for (const meId of rec.microElementIds ?? []) {
            if (!excludedIds.has(meId)) meIdsToLoad.add(meId);
          }
        }
      } else if (tag.tagId.startsWith('powerup:')) {
        const id = tag.tagId.slice('powerup:'.length);
        const pu = powerupMap.get(id);
        if (pu) {
          loadedRefs.push(`powerup:${pu.id} (${pu.name})`);
          sections.push(
            `### [powerup:${pu.id}] ${pu.name} (Agro Base Kit Powerup)\n` +
              `- Uses: ${pu.uses ?? 1} | Duration: ${pu.durationSec ?? 0}s | Target: ${pu.target ?? 'N/A'}\n` +
              `- Summary: ${pu.summary || ''}\n` +
              `- Constituent Micro-Elements: ${(pu.microElementIds ?? []).map((n) => `#${n}`).join(', ')}`
          );
          for (const meId of pu.microElementIds ?? []) {
            if (!excludedIds.has(meId)) meIdsToLoad.add(meId);
          }
        }
      } else if (tag.tagId.startsWith('me:')) {
        const numId = Number(tag.tagId.slice('me:'.length));
        if (!Number.isNaN(numId) && !excludedIds.has(numId)) {
          meIdsToLoad.add(numId);
        }
      }
    }
  }

  for (const meId of Array.from(meIdsToLoad).sort((a, b) => a - b)) {
    const filePath = microElementFileMap.get(meId);
    if (!filePath) continue;
    const refLabel = `me:${meId} (${path.basename(filePath)})`;
    if (!loadedRefs.includes(refLabel)) loadedRefs.push(refLabel);
    sections.push(`### [me:${meId}] Micro-Element #${meId}\n${summarizeMicroElementYaml(filePath)}`);
  }

  return {
    loadedRefs,
    docsText: sections.join('\n\n'),
  };
}

export function loadEncounterStrategyDocs(strategyDir: string = ENCOUNTER_STRATEGY_DIR): {
  archetypesWhitePaper: string;
  baseKitStorytellingBrief: string;
} {
  const archetypesPath = path.join(strategyDir, 'WHITE PAPER_ ENCOUNTER ARCHETYPES & GENERATION - v3.md');
  const briefPath = path.join(strategyDir, 'AGRO_BASE_KIT_STORYTELLING_BRIEF.md');

  return {
    archetypesWhitePaper: fs.existsSync(archetypesPath) ? fs.readFileSync(archetypesPath, 'utf8') : '',
    baseKitStorytellingBrief: fs.existsSync(briefPath) ? fs.readFileSync(briefPath, 'utf8') : '',
  };
}
