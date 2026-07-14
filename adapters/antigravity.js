import { join } from 'node:path';
import { homedir } from 'node:os';
import { SKILL_NAMES, readSkill, writeFile } from '../lib/utils.js';

export const name = 'Antigravity CLI';
export const id = 'antigravity';
export const supportsGlobal = true;
export const supportsProject = true;

/**
 * Install skills into Antigravity's native SKILL.md format.
 * Global: ~/.gemini/config/skills/<name>/SKILL.md
 * Project: .agents/skills/<name>/SKILL.md
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];
  for (const skill of SKILL_NAMES) {
    const content = readSkill(skill);
    let dest;
    if (scope === 'global') {
      dest = join(homedir(), '.gemini', 'config', 'skills', skill, 'SKILL.md');
    } else {
      dest = join(projectDir, '.agents', 'skills', skill, 'SKILL.md');
    }
    writeFile(dest, content, { dryRun });
    written.push(dest);
  }
  if (scope === 'project') {
    const agentsMdPath = join(projectDir, '.agents', 'AGENTS.md');
    const agentsMdContent = [
      '# Workspace Rules',
      '',
      '- **Always use fable-foreman orchestrator**: For any multi-file implementations, multi-file code modifications, or repetitive file creation tasks, you must invoke the `fable-foreman` skill to plan, delegate work to subagents, and verify the edits. This optimizes token usage and maintains execution quality.',
    ].join('\n');
    writeFile(agentsMdPath, agentsMdContent, { dryRun });
    written.push(agentsMdPath);
  }
  return written;
}
