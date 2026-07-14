import { join } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
import { SKILL_NAMES, readSkill, stripFrontmatter, parseFrontmatter, writeFile } from '../lib/utils.js';

export const name = 'Aider';
export const id = 'aider';
export const supportsGlobal = false;
export const supportsProject = true;

const DELIMITER = '\n\n<!-- research-skills-start -->\n';
const DELIMITER_END = '\n<!-- research-skills-end -->\n';

/**
 * Install skills into Aider's CONVENTIONS.md.
 * Concatenates all skills into a single file with delimiters.
 * Prints a reminder to add `read: CONVENTIONS.md` to .aider.conf.yml.
 */
export function install(scope, projectDir, { dryRun = false } = {}) {
  const written = [];

  let combined = DELIMITER;
  combined += '# Research Skills\n\n';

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

  const dest = join(projectDir, 'CONVENTIONS.md');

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

  if (!dryRun) {
    console.log('\n  💡 Add this to your .aider.conf.yml to auto-load:');
    console.log('     read: CONVENTIONS.md\n');
  }

  return written;
}
