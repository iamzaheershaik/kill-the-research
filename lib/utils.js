import { readFileSync, mkdirSync, writeFileSync, appendFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Names of all bundled skills, in roadmap order */
export const SKILL_NAMES = [
  'research-assistant',
  'research-brainstorm',
  'research-pico',
  'research-data-setup',
  'research-drafting',
];

/**
 * Read the canonical SKILL.md for a given skill name.
 * @param {string} name  One of SKILL_NAMES
 * @returns {string}     Raw file contents
 */
export function readSkill(name) {
  const p = join(__dirname, '..', 'skills', name, 'SKILL.md');
  return readFileSync(p, 'utf-8');
}

/**
 * Strip YAML frontmatter (--- … ---) from a SKILL.md string.
 * Returns only the body content.
 */
export function stripFrontmatter(content) {
  const match = content.match(/^---\n[\s\S]*?\n---\n?/);
  if (!match) return content;
  return content.slice(match[0].length).trimStart();
}

/**
 * Parse YAML frontmatter into a simple key-value object.
 * Handles: name, description, disable-model-invocation.
 */
export function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const meta = {};
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^(\S+):\s*(.+)$/);
    if (kv) meta[kv[1]] = kv[2].trim();
  }
  return meta;
}

export function writeFile(filePath, content, { dryRun = false, append = false } = {}) {
  if (dryRun) {
    const mode = append ? 'APPEND' : 'WRITE';
    console.log(`  [DRY-RUN] ${mode} → ${filePath}`);
    return filePath;
  }
  mkdirSync(dirname(filePath), { recursive: true });
  if (append) {
    appendFileSync(filePath, content, 'utf-8');
  } else {
    writeFileSync(filePath, content, 'utf-8');
  }
  return filePath;
}

