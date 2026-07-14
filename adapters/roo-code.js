import { join } from 'node:path';
import { homedir } from 'node:os';
import { SKILL_NAMES, readSkill, stripFrontmatter, parseFrontmatter, writeFile } from '../lib/utils.js';

export const name = 'Roo Code';
export const id = 'roo-code';
export const supportsGlobal = true;
export const supportsProject = true;

/**
 * Install skills as Roo Code rule .md files.
 * Global: ~/.roo/rules/research-<name>.md
 * Project: .roo/rules/research-<name>.md
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];

  for (const skill of SKILL_NAMES) {
    const raw = readSkill(skill);
    const meta = parseFrontmatter(raw);
    const body = stripFrontmatter(raw);

    const content = `# ${meta.name || skill}\n\n> ${meta.description || ''}\n\n${body}`;

    let dest;
    if (scope === 'global') {
      dest = join(homedir(), '.roo', 'rules', `${skill}.md`);
    } else {
      dest = join(projectDir, '.roo', 'rules', `${skill}.md`);
    }
    writeFile(dest, content, { dryRun });
    written.push(dest);
  }

  return written;
}
