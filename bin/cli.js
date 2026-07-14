#!/usr/bin/env node

import { createInterface } from 'node:readline';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { existsSync } from 'node:fs';

// ── Adapter registry ────────────────────────────────────────────────
const ADAPTERS = [
  { id: 'claude-code',  name: 'Claude Code',          globalDir: '.claude',                           module: '../adapters/claude-code.js' },
  { id: 'antigravity',  name: 'Antigravity CLI',      globalDir: '.gemini',                           module: '../adapters/antigravity.js' },
  { id: 'codex',        name: 'Codex (OpenAI)',        globalDir: '.codex',                            module: '../adapters/codex.js' },
  { id: 'cursor',       name: 'Cursor',                globalDir: null,                                module: '../adapters/cursor.js' },
  { id: 'windsurf',     name: 'Windsurf',              globalDir: null,                                module: '../adapters/windsurf.js' },
  { id: 'opencode',     name: 'OpenCode',              globalDir: join('.config', 'opencode'),          module: '../adapters/opencode.js' },
  { id: 'hermes',       name: 'Hermes',                globalDir: '.hermes',                           module: '../adapters/hermes.js' },
  { id: 'roo-code',     name: 'Roo Code',              globalDir: '.roo',                              module: '../adapters/roo-code.js' },
  { id: 'aider',        name: 'Aider',                 globalDir: null,                                module: '../adapters/aider.js' },
  { id: 'amazon-q',     name: 'Amazon Q',              globalDir: null,                                module: '../adapters/amazon-q.js' },
];

// ── CLI argument parsing ────────────────────────────────────────────
const args = process.argv.slice(2);
const flags = {
  help:     args.includes('--help') || args.includes('-h'),
  dryRun:   args.includes('--dry-run'),
  all:      args.includes('--all'),
  list:     args.includes('--list'),
  tool:     getFlag('--tool'),
  scope:    getFlag('--scope'),
  dir:      getFlag('--dir'),
};

function getFlag(name) {
  const idx = args.indexOf(name);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : null;
}

// ── Colours (ANSI) ──────────────────────────────────────────────────
const C = {
  reset:   '\x1b[0m',
  bold:    '\x1b[1m',
  dim:     '\x1b[2m',
  green:   '\x1b[32m',
  cyan:    '\x1b[36m',
  yellow:  '\x1b[33m',
  magenta: '\x1b[35m',
  red:     '\x1b[31m',
};

// ── Banner ──────────────────────────────────────────────────────────
function banner() {
  console.log(`
${C.cyan}${C.bold}  ╔══════════════════════════════════════════════╗
  ║         🔬  Research Skills Installer         ║
  ║     Universal plugin for agentic AI tools     ║
  ╚══════════════════════════════════════════════╝${C.reset}
`);
}

// ── Help ────────────────────────────────────────────────────────────
function showHelp() {
  banner();
  console.log(`${C.bold}USAGE${C.reset}
  npx research-skills [options]

${C.bold}OPTIONS${C.reset}
  ${C.cyan}--help, -h${C.reset}        Show this help message
  ${C.cyan}--list${C.reset}            List all supported tools and detected installs
  ${C.cyan}--tool <id>${C.reset}       Install for a specific tool (skip selection)
  ${C.cyan}--scope <scope>${C.reset}   'global' or 'project' (skip selection)
  ${C.cyan}--dir <path>${C.reset}      Project directory (default: current directory)
  ${C.cyan}--all${C.reset}             Install for all detected tools
  ${C.cyan}--dry-run${C.reset}         Preview what would be written, without writing

${C.bold}SUPPORTED TOOLS${C.reset}
${ADAPTERS.map(a => `  ${C.green}${a.id.padEnd(14)}${C.reset} ${a.name}`).join('\n')}

${C.bold}EXAMPLES${C.reset}
  ${C.dim}# Interactive mode${C.reset}
  npx research-skills

  ${C.dim}# Install globally for Claude Code${C.reset}
  npx research-skills --tool claude-code --scope global

  ${C.dim}# Preview all detected tools${C.reset}
  npx research-skills --all --dry-run

  ${C.dim}# Install to a specific project${C.reset}
  npx research-skills --tool cursor --scope project --dir ./my-study
`);
}

// ── Detection ───────────────────────────────────────────────────────
function detectTools() {
  const home = homedir();
  const detected = [];
  for (const adapter of ADAPTERS) {
    if (adapter.globalDir && existsSync(join(home, adapter.globalDir))) {
      detected.push({ ...adapter, detected: 'global' });
    } else {
      detected.push({ ...adapter, detected: null });
    }
  }
  return detected;
}

// ── Readline helpers ────────────────────────────────────────────────
function createRL() {
  return createInterface({ input: process.stdin, output: process.stdout });
}

function ask(rl, question) {
  return new Promise(resolve => rl.question(question, resolve));
}

// ── Interactive tool selection ──────────────────────────────────────
async function selectTools(rl, detected) {
  console.log(`${C.bold}Select tools to install for:${C.reset}\n`);
  detected.forEach((t, i) => {
    const status = t.detected ? `${C.green}● detected${C.reset}` : `${C.dim}○${C.reset}`;
    console.log(`  ${C.cyan}${(i + 1).toString().padStart(2)}.${C.reset} ${t.name.padEnd(24)} ${status}`);
  });
  console.log(`\n  ${C.dim}Enter numbers separated by commas (e.g. 1,2,5), or 'all'${C.reset}`);

  const answer = await ask(rl, `\n${C.bold}  → ${C.reset}`);
  if (answer.trim().toLowerCase() === 'all') {
    return detected;
  }
  const nums = answer.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n) && n >= 1 && n <= detected.length);
  if (nums.length === 0) {
    console.log(`${C.red}  No valid selections. Exiting.${C.reset}`);
    process.exit(1);
  }
  return nums.map(n => detected[n - 1]);
}

// ── Interactive scope selection ─────────────────────────────────────
async function selectScope(rl, adapter) {
  if (adapter.supportsGlobal && adapter.supportsProject) {
    console.log(`\n${C.bold}  Scope for ${adapter.name}:${C.reset}`);
    console.log(`    ${C.cyan}1.${C.reset} Global  ${C.dim}(available in all projects)${C.reset}`);
    console.log(`    ${C.cyan}2.${C.reset} Project ${C.dim}(current directory only)${C.reset}`);
    const answer = await ask(rl, `  → `);
    return answer.trim() === '1' ? 'global' : 'project';
  }
  if (adapter.supportsGlobal) return 'global';
  return 'project';
}

// ── Main ────────────────────────────────────────────────────────────
async function main() {
  if (flags.help) {
    showHelp();
    process.exit(0);
  }

  banner();

  const detected = detectTools();

  if (flags.list) {
    console.log(`${C.bold}Supported tools:${C.reset}\n`);
    for (const t of detected) {
      const status = t.detected ? `${C.green}● detected${C.reset}` : `${C.dim}○ not detected${C.reset}`;
      const scopes = [];
      if (t.globalDir) scopes.push('global');
      scopes.push('project');
      console.log(`  ${t.id.padEnd(14)} ${t.name.padEnd(24)} ${status}  ${C.dim}[${scopes.join(', ')}]${C.reset}`);
    }
    console.log('');
    process.exit(0);
  }

  const projectDir = resolve(flags.dir || process.cwd());
  const dryRun = flags.dryRun;

  if (dryRun) {
    console.log(`${C.yellow}  ⚡ DRY-RUN MODE — no files will be written${C.reset}\n`);
  }

  let selectedTools;
  let scopeOverride = flags.scope;

  if (flags.tool) {
    // Non-interactive: specific tool
    const adapter = ADAPTERS.find(a => a.id === flags.tool);
    if (!adapter) {
      console.log(`${C.red}  Unknown tool: ${flags.tool}${C.reset}`);
      console.log(`  Run with --list to see supported tools.`);
      process.exit(1);
    }
    selectedTools = [adapter];
  } else if (flags.all) {
    selectedTools = detected;
  } else {
    // Interactive mode
    const rl = createRL();
    selectedTools = await selectTools(rl, detected);

    if (!scopeOverride) {
      // If multiple tools, ask scope once
      if (selectedTools.length > 1) {
        console.log(`\n${C.bold}  Default scope for all tools:${C.reset}`);
        console.log(`    ${C.cyan}1.${C.reset} Global  ${C.dim}(available in all projects)${C.reset}`);
        console.log(`    ${C.cyan}2.${C.reset} Project ${C.dim}(current directory only)${C.reset}`);
        const answer = await ask(rl, `  → `);
        scopeOverride = answer.trim() === '1' ? 'global' : 'project';
      } else {
        // Load the adapter module to check scope support
        const mod = await import(selectedTools[0].module);
        scopeOverride = await selectScope(rl, mod);
      }
    }
    rl.close();
  }

  if (!scopeOverride) {
    scopeOverride = 'project';
  }

  // ── Install ─────────────────────────────────────────────────────
  console.log(`\n${C.bold}${C.magenta}  Installing research skills...${C.reset}\n`);

  const allWritten = [];

  for (const tool of selectedTools) {
    const mod = await import(tool.module);
    const scope = scopeOverride;

    // Validate scope support
    if (scope === 'global' && !mod.supportsGlobal) {
      console.log(`  ${C.yellow}⚠ ${mod.name} does not support global install, using project scope${C.reset}`);
    }
    if (scope === 'project' && !mod.supportsProject) {
      console.log(`  ${C.yellow}⚠ ${mod.name} does not support project install, using global scope${C.reset}`);
    }

    const effectiveScope = (scope === 'global' && !mod.supportsGlobal) ? 'project'
                         : (scope === 'project' && !mod.supportsProject) ? 'global'
                         : scope;

    console.log(`  ${C.cyan}▸${C.reset} ${C.bold}${mod.name}${C.reset} ${C.dim}(${effectiveScope})${C.reset}`);

    try {
      const written = mod.install(effectiveScope, projectDir, { dryRun });
      allWritten.push(...written.map(f => ({ tool: mod.name, file: f })));
    } catch (err) {
      console.log(`  ${C.red}  ✗ Error: ${err.message}${C.reset}`);
    }
  }

  // ── Summary ─────────────────────────────────────────────────────
  console.log(`\n${C.green}${C.bold}  ✓ Done!${C.reset} ${dryRun ? `${C.yellow}(dry-run, nothing written)${C.reset}` : ''}\n`);

  if (allWritten.length > 0) {
    console.log(`${C.bold}  Files ${dryRun ? 'that would be ' : ''}written:${C.reset}`);
    let currentTool = '';
    for (const { tool, file } of allWritten) {
      if (tool !== currentTool) {
        currentTool = tool;
        console.log(`\n    ${C.cyan}${tool}${C.reset}`);
      }
      console.log(`    ${C.dim}→${C.reset} ${file}`);
    }
    console.log('');
  }

  console.log(`${C.bold}  5 skills installed:${C.reset}`);
  console.log(`    ${C.green}●${C.reset} research-assistant   ${C.dim}(router — your roadmap)${C.reset}`);
  console.log(`    ${C.green}●${C.reset} research-brainstorm  ${C.dim}(stages 1-2: ideas + PubMed)${C.reset}`);
  console.log(`    ${C.green}●${C.reset} research-pico        ${C.dim}(stages 4-5: PICO + skeleton)${C.reset}`);
  console.log(`    ${C.green}●${C.reset} research-data-setup  ${C.dim}(stages 6-7: data + safety)${C.reset}`);
  console.log(`    ${C.green}●${C.reset} research-drafting    ${C.dim}(stage 8: section-by-section)${C.reset}`);
  console.log('');
}

main().catch(err => {
  console.error(`${C.red}Fatal error: ${err.message}${C.reset}`);
  process.exit(1);
});
