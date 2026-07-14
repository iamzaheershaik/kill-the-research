import { join } from 'node:path';
import { SKILL_NAMES, readSkill, stripFrontmatter, parseFrontmatter, writeFile } from '../lib/utils.js';

export const name = 'Cursor';
export const id = 'cursor';
export const supportsGlobal = false;
export const supportsProject = true;

/**
 * Install skills as Cursor .mdc rule files.
 * Converts YAML frontmatter to Cursor's frontmatter format.
 * Project only: .cursor/rules/research-<name>.mdc
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];

  for (const skill of SKILL_NAMES) {
    const raw = readSkill(skill);
    const meta = parseFrontmatter(raw);
    const body = stripFrontmatter(raw);

    // Build Cursor .mdc frontmatter
    const mdc = [
      '---',
      `description: "${meta.description || skill}"`,
      'globs: ',
      'alwaysApply: true',
      '---',
      '',
      body,
    ].join('\n');

    const dest = join(projectDir, '.cursor', 'rules', `${skill}.mdc`);
    writeFile(dest, mdc, { dryRun });
    written.push(dest);
  }

  return written;
}
