import { join } from 'node:path';
import { homedir } from 'node:os';
import { SKILL_NAMES, readSkill, stripFrontmatter, parseFrontmatter, writeFile } from '../lib/utils.js';

export const name = 'OpenCode';
export const id = 'opencode';
export const supportsGlobal = true;
export const supportsProject = true;

/**
 * Install skills as OpenCode agent .md files.
 * Global: ~/.config/opencode/agents/<name>.md
 * Project: .opencode/agents/<name>.md
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];

  for (const skill of SKILL_NAMES) {
    const raw = readSkill(skill);
    const meta = parseFrontmatter(raw);
    const body = stripFrontmatter(raw);

    // OpenCode agents use plain markdown with a descriptive header
    const content = `# ${meta.name || skill}\n\n> ${meta.description || ''}\n\n${body}`;

    let dest;
    if (scope === 'global') {
      dest = join(homedir(), '.config', 'opencode', 'agents', `${skill}.md`);
    } else {
      dest = join(projectDir, '.opencode', 'agents', `${skill}.md`);
    }
    writeFile(dest, content, { dryRun });
    written.push(dest);
  }

  return written;
}
