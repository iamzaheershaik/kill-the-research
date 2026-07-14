import { join } from 'node:path';
import { SKILL_NAMES, readSkill, stripFrontmatter, parseFrontmatter, writeFile } from '../lib/utils.js';

export const name = 'Windsurf';
export const id = 'windsurf';
export const supportsGlobal = false;
export const supportsProject = true;

/**
 * Install skills as Windsurf .md rule files.
 * Strips YAML frontmatter, writes plain Markdown.
 * Project only: .windsurf/rules/research-<name>.md
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];

  for (const skill of SKILL_NAMES) {
    const raw = readSkill(skill);
    const meta = parseFrontmatter(raw);
    const body = stripFrontmatter(raw);

    // Prepend a comment header for identification
    const content = `<!-- Research Skills: ${meta.name || skill} -->\n<!-- ${meta.description || ''} -->\n\n${body}`;

    const dest = join(projectDir, '.windsurf', 'rules', `${skill}.md`);
    writeFile(dest, content, { dryRun });
    written.push(dest);
  }

  return written;
}
