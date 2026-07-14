import { join } from 'node:path';
import { homedir } from 'node:os';
import { SKILL_NAMES, readSkill, stripFrontmatter, parseFrontmatter, writeFile } from '../lib/utils.js';

export const name = 'Hermes';
export const id = 'hermes';
export const supportsGlobal = true;
export const supportsProject = false;

/**
 * Install skills into Hermes' ~/.hermes/skills/ directory.
 * Global only — Hermes does not support project-level skills.
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];

  for (const skill of SKILL_NAMES) {
    const raw = readSkill(skill);
    const meta = parseFrontmatter(raw);
    const body = stripFrontmatter(raw);

    // Hermes skills are plain markdown in their own directory
    const content = `# ${meta.name || skill}\n\n> ${meta.description || ''}\n\n${body}`;

    const dest = join(homedir(), '.hermes', 'skills', skill, 'SKILL.md');
    writeFile(dest, content, { dryRun });
    written.push(dest);
  }

  return written;
}
