# 🔬 Research Skills

Universal research skills installer for agentic AI coding tools. Extracted from the "Claude for Researchers" guide, these skills walk you through a complete research workflow — from brainstorming ideas to drafting publication-ready papers.

## Quick Start

```bash
npx research-skills
```

That's it. The interactive CLI will detect your installed tools, let you pick which ones to install for, and handle the rest.

## Supported Tools

| Tool | Global | Project | Config format |
|------|--------|---------|---------------|
| **Claude Code** | ✅ | ✅ | `.claude/skills/<name>/SKILL.md` |
| **Antigravity CLI** | ✅ | ✅ | `.agents/skills/<name>/SKILL.md` |
| **Codex (OpenAI)** | ✅ | ✅ | `AGENTS.md` (appended) |
| **Cursor** | — | ✅ | `.cursor/rules/<name>.mdc` |
| **Windsurf** | — | ✅ | `.windsurf/rules/<name>.md` |
| **OpenCode** | ✅ | ✅ | `.opencode/agents/<name>.md` |
| **Hermes** | ✅ | — | `~/.hermes/skills/<name>/SKILL.md` |
| **Roo Code** | ✅ | ✅ | `.roo/rules/<name>.md` |
| **Aider** | — | ✅ | `CONVENTIONS.md` (appended) |
| **Amazon Q** | — | ✅ | `.amazonq/rules/<name>.md` |

## Skills Included

| Skill | Stages | Purpose |
|-------|--------|---------|
| `research-assistant` | Router | Your index — maps each stage to the right skill |
| `research-brainstorm` | 1–2 | Brainstorm feasible topics, build PubMed search strings |
| `research-pico` | 4–5 | Frame PICO/PECO, build paper skeleton with reporting guidelines |
| `research-data-setup` | 6–7 | Data collection spreadsheet, study flowchart, anonymisation checklist |
| `research-drafting` | 8 | Section-by-section drafting with style-mirroring and fact-check lists |

> **Stage 3** (reading papers and finding the gap) is deliberately omitted — that's your evidence work, not the AI's.

## CLI Options

```
npx research-skills [options]

Options:
  --help, -h        Show help message
  --list            List all supported tools and detected installs
  --tool <id>       Install for a specific tool (skip selection)
  --scope <scope>   'global' or 'project' (skip selection)
  --dir <path>      Project directory (default: current directory)
  --all             Install for all detected tools
  --dry-run         Preview what would be written, without writing
```

### Examples

```bash
# Interactive mode — detect tools, pick and install
npx research-skills

# Install globally for Claude Code
npx research-skills --tool claude-code --scope global

# Preview all detected tools (no writes)
npx research-skills --all --dry-run

# Install to a specific project for Cursor
npx research-skills --tool cursor --scope project --dir ./my-study
```

## The Research Workflow

These skills implement an 8-stage roadmap for medical/clinical research:

1. **Brainstorm** — generate feasible topics for your level and setting
2. **PubMed Search** — build advanced search syntax with MeSH terms
3. **Read & Find the Gap** — *you* read the papers and identify what's missing
4. **PICO** — frame your question as PICO, PECO, PICOS, or PICo
5. **Skeleton** — map every section with word counts and reporting guidelines
6. **Data Collection** — build variable tables and recruitment flowcharts
7. **Data Safety** — anonymisation checklist before any data enters an AI tool
8. **Draft** — adapt model examples into your study, one section at a time

### Three Ground Rules

Every skill enforces these leading words:

- **Hands-on-wheel** — you are the author and guarantor. The AI assists; you decide the science.
- **Grounded** — the AI works only from what you provide. It inserts `[Reference]` where citations are needed.
- **Clinical-focus** — outputs are tailored to medical/clinical settings, journal submission standards, and junior-researcher practicality.

## Zero Dependencies

This package uses only Node.js built-in modules. No runtime dependencies to install or audit.

## License

MIT
