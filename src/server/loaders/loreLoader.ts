import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';
import type { LocationOption } from '../../shared/types';

export const LORE_CATALOG_DIR = path.resolve(process.cwd(), 'docs', 'lore_catalog');

interface RawLocationRecord {
  id: string;
  path?: string;
  title: string;
  aliases?: string[];
  status?: string;
  location_kind?: string;
  parent_location_id?: string | null;
  ancestor_location_ids?: string[];
  child_location_ids?: string[];
  connected_location_ids?: string[];
  keywords?: string[];
  tags?: string[];
  summary?: string;
}

export interface CanonIndexRecord {
  id: string;
  path: string;
  record_type: string;
  title: string;
  aliases?: string[];
  status?: string;
  location_ids?: string[];
  area_ids?: string[];
  keywords?: string[];
  tags?: string[];
  summary?: string;
}

interface LoreCache {
  locations: RawLocationRecord[];
  canonRecords: CanonIndexRecord[];
}

let loreCache: LoreCache | null = null;

function assertInsideLore(candidatePath: string, loreDir: string): string {
  const resolvedBase = path.resolve(loreDir);
  const resolvedCandidate = path.resolve(candidatePath);
  if (!resolvedCandidate.startsWith(resolvedBase + path.sep)) {
    throw new Error('Blocked lore path outside catalog directory');
  }
  return resolvedCandidate;
}

export function loadLoreIndexes(loreDir: string = LORE_CATALOG_DIR): LoreCache {
  if (loreDir === LORE_CATALOG_DIR && loreCache) {
    return loreCache;
  }

  const locPath = path.join(loreDir, 'indexes', 'location-index.yaml');
  const canonPath = path.join(loreDir, 'indexes', 'canon-index.yaml');

  const locRaw = fs.existsSync(locPath)
    ? (yaml.load(fs.readFileSync(locPath, 'utf8')) as { locations?: RawLocationRecord[] })
    : { locations: [] };
  const canonRaw = fs.existsSync(canonPath)
    ? (yaml.load(fs.readFileSync(canonPath, 'utf8')) as { records?: CanonIndexRecord[] })
    : { records: [] };

  // Include both canon and draft records per user preference (exclude only deprecated)
  const locations = (locRaw?.locations ?? []).filter((r) => r.status !== 'deprecated');
  const canonRecords = (canonRaw?.records ?? []).filter((r) => r.status !== 'deprecated');

  const result: LoreCache = { locations, canonRecords };
  if (loreDir === LORE_CATALOG_DIR) {
    loreCache = result;
  }
  return result;
}

export function getLocationOptions(loreDir: string = LORE_CATALOG_DIR): LocationOption[] {
  const { locations } = loadLoreIndexes(loreDir);
  const kindOrder: Record<string, number> = {
    world: 0,
    region: 1,
    area: 2,
    settlement: 3,
    district: 4,
    'point-of-interest': 5,
    site: 6,
  };

  return locations
    .filter((l) => l.id && l.title && !l.id.endsWith('.unassigned'))
    .map((l) => ({
      id: l.id,
      title: l.title,
      locationKind: l.location_kind || 'location',
      status: l.status || 'draft',
      summary: l.summary || '',
      parentLocationId: l.parent_location_id || null,
    }))
    .sort((a, b) => {
      const ka = kindOrder[a.locationKind] ?? 99;
      const kb = kindOrder[b.locationKind] ?? 99;
      if (ka !== kb) return ka - kb;
      return a.title.localeCompare(b.title);
    });
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3);
}

function scoreRecord(record: CanonIndexRecord, relatedLocationIds: Set<string>, tokens: string[]): number {
  let score = 0;
  // Prioritize narrative records over raw token PNG asset entries
  if (record.record_type === 'asset') return -10;
  if (['npc', 'faction', 'location', 'creature', 'story', 'item', 'deity', 'event', 'concept'].includes(record.record_type)) {
    score += 2;
  }

  for (const locId of record.location_ids ?? []) {
    if (relatedLocationIds.has(locId)) score += 12;
  }
  for (const areaId of record.area_ids ?? []) {
    if (relatedLocationIds.has(areaId)) score += 8;
  }

  if (tokens.length > 0) {
    const haystack = [
      record.id,
      record.title,
      ...(record.aliases ?? []),
      ...(record.keywords ?? []),
      ...(record.tags ?? []),
      record.summary ?? '',
    ]
      .join(' ')
      .toLowerCase();
    for (const token of tokens) {
      if (haystack.includes(token)) score += 5;
    }
  }
  return score;
}

function getRelatedLocationSet(locationId: string | null | undefined, locations: RawLocationRecord[]): Set<string> {
  const set = new Set<string>();
  if (!locationId) return set;
  set.add(locationId);
  const found = locations.find((l) => l.id === locationId);
  if (found) {
    if (found.parent_location_id) set.add(found.parent_location_id);
    for (const id of found.ancestor_location_ids ?? []) set.add(id);
    for (const id of found.child_location_ids ?? []) set.add(id);
    for (const id of found.connected_location_ids ?? []) set.add(id);
  }
  return set;
}

export function buildPass1LoreSeedContext(
  params: { locationId?: string; queryText?: string; randomize?: boolean },
  loreDir: string = LORE_CATALOG_DIR
): string {
  const { locations, canonRecords } = loadLoreIndexes(loreDir);
  const relatedLocs = getRelatedLocationSet(params.locationId, locations);
  const tokens = tokenize(params.queryText || '');

  const narrativeRecords = canonRecords.filter((r) => r.record_type !== 'asset');

  const scored = narrativeRecords
    .map((r) => ({
      record: r,
      score: scoreRecord(r, relatedLocs, tokens) + (params.randomize ? Math.random() * 6 : 0),
    }))
    .sort((a, b) => b.score - a.score);

  const buckets: Record<string, CanonIndexRecord[]> = {
    location: [],
    faction: [],
    npc: [],
    creature: [],
    story: [],
    other: [],
  };

  const limits: Record<string, number> = {
    location: 14,
    faction: 11,
    npc: 24,
    creature: 12,
    story: 4,
    other: 10,
  };

  for (const { record } of scored) {
    const key = record.record_type in buckets ? record.record_type : 'other';
    if (buckets[key].length < limits[key]) {
      buckets[key].push(record);
    }
  }

  const lines: string[] = [
    'SEVERED VALLEYS LORE CATALOG (Seed Shortlist — includes canon & draft records):',
  ];

  const sections: Array<[string, CanonIndexRecord[]]> = [
    ['LOCATIONS', buckets.location],
    ['FACTIONS', buckets.faction],
    ['NPCS', buckets.npc],
    ['CREATURES & MONSTERS', buckets.creature],
    ['WORLD STORIES & HISTORY', buckets.story],
    ['ITEMS, DEITIES & CONCEPTS', buckets.other],
  ];

  for (const [heading, items] of sections) {
    if (items.length === 0) continue;
    lines.push(`\n## ${heading}`);
    for (const item of items) {
      const status = item.status || 'draft';
      const locNote = item.location_ids?.length ? ` | Locations: ${item.location_ids.slice(0, 3).join(', ')}` : '';
      lines.push(`- [${item.id}] (${item.record_type}, ${status}) ${item.title}: ${item.summary || 'No summary'}${locNote}`);
    }
  }

  return lines.join('\n');
}

export function hydratePass2LoreContext(
  params: { seedIds: string[]; locationId?: string; queryText?: string },
  loreDir: string = LORE_CATALOG_DIR
): { contextIds: string[]; promptText: string } {
  const { locations, canonRecords } = loadLoreIndexes(loreDir);
  const relatedLocs = getRelatedLocationSet(params.locationId, locations);
  const seedSet = new Set(params.seedIds);
  const tokens = tokenize(params.queryText || '');

  const scored = canonRecords
    .filter((r) => r.record_type !== 'asset')
    .map((r) => {
      let score = scoreRecord(r, relatedLocs, tokens);
      if (seedSet.has(r.id)) score += 100;
      if (r.record_type === 'relationship') {
        const hay = `${r.title} ${r.summary ?? ''} ${(r.keywords ?? []).join(' ')}`.toLowerCase();
        for (const seedId of seedSet) {
          const slug = seedId.split('.').pop()?.replace(/-/g, ' ') || '';
          if (slug.length > 3 && hay.includes(slug)) score += 45;
        }
      }
      return { record: r, score };
    })
    .sort((a, b) => b.score - a.score);

  const selected: CanonIndexRecord[] = [];
  const typeCounts: Record<string, number> = {};
  const maxTotal = 26;

  for (const { record } of scored) {
    if (selected.length >= maxTotal) break;
    const maxForType =
      record.record_type === 'npc'
        ? 9
        : record.record_type === 'location'
          ? 5
          : record.record_type === 'relationship'
            ? 5
            : 4;
    const count = typeCounts[record.record_type] ?? 0;
    if (!seedSet.has(record.id) && count >= maxForType) continue;
    selected.push(record);
    typeCounts[record.record_type] = count + 1;
  }

  const hydratedBlocks: string[] = [
    'HYDRATED SEVERED VALLEYS LORE CATALOG RECORDS (Full YAML specs — canon & draft):',
  ];
  const contextIds: string[] = [];

  for (const rec of selected) {
    contextIds.push(rec.id);
    let body = `Summary: ${rec.summary || ''}`;
    if (rec.path) {
      try {
        const fullPath = assertInsideLore(path.join(loreDir, rec.path), loreDir);
        if (fs.existsSync(fullPath)) {
          const rawYaml = fs.readFileSync(fullPath, 'utf8').trim();
          body = rawYaml.length > 2200 ? `${rawYaml.slice(0, 2200)}\n# [truncated]` : rawYaml;
        }
      } catch {
        // Keep summary fallback if individual record file path is missing
      }
    }
    hydratedBlocks.push(`\n### [${rec.id}] ${rec.title} (${rec.record_type} | ${rec.status || 'draft'})\n${body}`);
  }

  return {
    contextIds,
    promptText: hydratedBlocks.join('\n'),
  };
}
