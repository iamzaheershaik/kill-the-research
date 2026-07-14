import { join } from 'node:path';
import { homedir } from 'node:os';
import { readFileSync, existsSync } from 'node:fs';
import { SKILL_NAMES, readSkill, stripFrontmatter, parseFrontmatter, writeFile } from '../lib/utils.js';

export const name = 'Codex (OpenAI)';
export const id = 'codex';
export const supportsGlobal = true;
export const supportsProject = true;

const DELIMITER = '\n\n<!-- research-skills-start -->\n';
const DELIMITER_END = '\n<!-- research-skills-end -->\n';

/**
 * Install skills into Codex's AGENTS.md format.
 * Concatenates all skills into one section, delimited for safe re-installs.
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];

  // Build the combined content
  let combined = DELIMITER;
  combined += '# Research Skills\n\n';
  combined += 'A suite of research assistant skills for medical/clinical paper writing.\n\n';

  for (const skill of SKILL_NAMES) {
    const raw = readSkill(skill);
    const meta = parseFrontmatter(raw);
    const body = stripFrontmatter(raw);
    combined += `## ${meta.name || skill}\n\n`;
    if (meta.description) {
      combined += `> ${meta.description}\n\n`;
    }
    combined += body + '\n\n---\n\n';
  }
  combined += DELIMITER_END;

  let dest;
  if (scope === 'global') {
    dest = join(homedir(), '.codex', 'AGENTS.md');
  } else {
    dest = join(projectDir, 'AGENTS.md');
  }

  // If file exists and contains our delimiter, replace that section
  if (existsSync(dest)) {
    const existing = readFileSync(dest, 'utf-8');
    const startIdx = existing.indexOf(DELIMITER);
    const endIdx = existing.indexOf(DELIMITER_END);
    if (startIdx !== -1 && endIdx !== -1) {
      const cleaned = existing.slice(0, startIdx) + existing.slice(endIdx + DELIMITER_END.length);
      writeFile(dest, cleaned + combined, { dryRun });
    } else {
      writeFile(dest, existing + combined, { dryRun, append: false });
    }
  } else {
    writeFile(dest, combined, { dryRun });
  }

  written.push(dest);
  return written;
}
