import fs from 'node:fs';
import path from 'node:path';
import AdmZip from 'adm-zip';
import type { WritingStrategyMeta } from '../../shared/types';

export const WRITING_STRATEGY_DIR = path.resolve(process.cwd(), 'docs', 'writing_strategy');

function assertInsideDir(baseDir: string, candidatePath: string): string {
  const resolvedBase = path.resolve(baseDir);
  const resolvedCandidate = path.resolve(candidatePath);
  if (!resolvedCandidate.startsWith(resolvedBase + path.sep)) {
    throw new Error(`Invalid path outside allowed directory: ${path.basename(candidatePath)}`);
  }
  return resolvedCandidate;
}

function getFormat(filename: string): 'md' | 'txt' | 'json' | 'docx' | null {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.md') return 'md';
  if (ext === '.txt') return 'txt';
  if (ext === '.json') return 'json';
  if (ext === '.docx') return 'docx';
  return null;
}

function cleanDisplayTitle(filename: string): string {
  const stem = filename.replace(/\.[^.]+$/, '');
  return stem
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

export function extractTextFromDocx(filePath: string): string {
  const zip = new AdmZip(filePath);
  const entry = zip.getEntry('word/document.xml');
  if (!entry) {
    return '';
  }
  const xml = entry.getData().toString('utf8');
  const paragraphs = xml.split(/<\/w:p>/g);
  const lines: string[] = [];
  for (const para of paragraphs) {
    const matches = para.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g);
    if (!matches) continue;
    const line = matches
      .map((tag) => decodeXmlEntities(tag.replace(/<[^>]+>/g, '')))
      .join('')
      .trim();
    if (line) lines.push(line);
  }
  return lines.join('\n\n');
}

export function extractTextFromJsonStrategy(rawJson: string): string {
  try {
    const parsed = JSON.parse(rawJson) as {
      chunkedPrompt?: { chunks?: Array<{ text?: string; role?: string }> };
      systemInstruction?: { parts?: Array<{ text?: string }> };
    };
    const parts: string[] = [];
    if (parsed.systemInstruction?.parts) {
      for (const p of parsed.systemInstruction.parts) {
        if (p.text?.trim()) parts.push(p.text.trim());
      }
    }
    if (parsed.chunkedPrompt?.chunks) {
      for (const chunk of parsed.chunkedPrompt.chunks) {
        if (chunk.text?.trim()) {
          parts.push(chunk.text.trim());
        }
      }
    }
    if (parts.length > 0) {
      return parts.join('\n\n---\n\n');
    }
    return rawJson;
  } catch {
    return rawJson;
  }
}

export function extractStrategyText(filePath: string): string {
  const format = getFormat(filePath);
  if (!format) return '';
  if (format === 'docx') {
    return extractTextFromDocx(filePath);
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  if (format === 'json') {
    return extractTextFromJsonStrategy(raw);
  }
  return raw;
}

function extractSummary(text: string, displayTitle: string): string {
  const normalizedTitle = displayTitle.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const rawLines = text
    .split(/\r?\n/)
    .map((line) =>
      line
        .replace(/^[#>*\-\s]+/, '')
        .replace(/\*\*/g, '')
        .replace(/\\([\[\].#\-_])/g, '$1')
        .replace(/&nbsp;/g, ' ')
        .trim()
    )
    .filter((line) => line.length > 20 && !line.startsWith('---'));

  const skipPattern =
    /^(white paper|version:|reconstructed working draft|intended readers:|target:|status:|context:|subject:|role$|instructions$|purpose$|\[trx-\d+\])/i;

  const meaningful = rawLines.find((line) => {
    if (skipPattern.test(line)) return false;
    const normLine = line.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (normLine === normalizedTitle || normalizedTitle.includes(normLine)) return false;
    return true;
  });

  const candidate = meaningful ?? rawLines[0] ?? 'Writing strategy white paper.';
  return candidate.length > 155 ? `${candidate.slice(0, 152).trim()}...` : candidate;
}

let cachedStrategies: WritingStrategyMeta[] | null = null;

export function listWritingStrategies(strategyDir: string = WRITING_STRATEGY_DIR): WritingStrategyMeta[] {
  if (strategyDir === WRITING_STRATEGY_DIR && cachedStrategies) {
    return cachedStrategies;
  }
  if (!fs.existsSync(strategyDir)) {
    return [];
  }
  const entries = fs.readdirSync(strategyDir).sort((a, b) => a.localeCompare(b));
  const result: WritingStrategyMeta[] = [];

  for (const filename of entries) {
    const format = getFormat(filename);
    if (!format) continue;
    const fullPath = assertInsideDir(strategyDir, path.join(strategyDir, filename));
    const stat = fs.statSync(fullPath);
    if (!stat.isFile()) continue;

    const extracted = extractStrategyText(fullPath);
    const title = cleanDisplayTitle(filename);
    result.push({
      filename,
      title,
      format,
      summary: extractSummary(extracted, title),
      sizeBytes: stat.size,
    });
  }

  if (strategyDir === WRITING_STRATEGY_DIR) {
    cachedStrategies = result;
  }
  return result;
}

export function resolveStrategyFile(filename: string, strategyDir: string = WRITING_STRATEGY_DIR): string {
  const safeName = path.basename(filename);
  if (safeName !== filename || !getFormat(safeName)) {
    throw new Error(`Unsupported strategy filename: ${filename}`);
  }
  const fullPath = assertInsideDir(strategyDir, path.join(strategyDir, safeName));
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Strategy file not found: ${safeName}`);
  }
  return fullPath;
}

export function loadStrategiesPromptText(filenames: string[], strategyDir: string = WRITING_STRATEGY_DIR, maxCharsPerFile = 24000): string {
  const blocks: string[] = [];
  for (const filename of filenames) {
    const fullPath = resolveStrategyFile(filename, strategyDir);
    let content = extractStrategyText(fullPath).trim();
    if (content.length > maxCharsPerFile) {
      content = `${content.slice(0, maxCharsPerFile)}\n\n[Truncated at ${maxCharsPerFile} chars for prompt budget]`;
    }
    blocks.push(`=== WRITING STRATEGY: ${cleanDisplayTitle(filename)} (${filename}) ===\n${content}`);
  }
  return blocks.join('\n\n');
}
