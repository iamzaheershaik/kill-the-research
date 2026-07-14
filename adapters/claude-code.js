import { join } from 'node:path';
import { homedir } from 'node:os';
import { SKILL_NAMES, readSkill, writeFile } from '../lib/utils.js';

export const name = 'Claude Code';
export const id = 'claude-code';
export const supportsGlobal = true;
export const supportsProject = true;

/**
 * Install skills into Claude Code's native SKILL.md format.
 * Claude Code uses the exact same directory/SKILL.md convention.
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];
  for (const skill of SKILL_NAMES) {
    const content = readSkill(skill);
    let dest;
    if (scope === 'global') {
      dest = join(homedir(), '.claude', 'skills', skill, 'SKILL.md');
    } else {
      dest = join(projectDir, '.claude', 'skills', skill, 'SKILL.md');
    }
    writeFile(dest, content, { dryRun });
    written.push(dest);
  }
  return written;
}
