import { join } from 'node:path';
import { SKILL_NAMES, readSkill, stripFrontmatter, parseFrontmatter, writeFile } from '../lib/utils.js';

export const name = 'Amazon Q';
export const id = 'amazon-q';
export const supportsGlobal = false;
export const supportsProject = true;

/**
 * Install skills as Amazon Q rule .md files.
 * Project only: .amazonq/rules/research-<name>.md
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];

  for (const skill of SKILL_NAMES) {
    const raw = readSkill(skill);
    const meta = parseFrontmatter(raw);
    const body = stripFrontmatter(raw);

    const content = `# ${meta.name || skill}\n\n> ${meta.description || ''}\n\n${body}`;

    const dest = join(projectDir, '.amazonq', 'rules', `${skill}.md`);
    writeFile(dest, content, { dryRun });
    written.push(dest);
  }

  return written;
}
