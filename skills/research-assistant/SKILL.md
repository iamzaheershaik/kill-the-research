---
name: research-assistant
description: Your research roadmap — points to the right skill for each stage of a study.
disable-model-invocation: true
---

# Research Assistant — Router

This is your index into the research skills suite. Each skill covers a cluster of stages from the idea-to-draft roadmap. Stage 3 (reading papers and finding the gap) is yours alone — no skill replaces that judgement.

## The Roadmap

| Stage | What happens | Skill to invoke |
|-------|-------------|-----------------|
| 1. Brainstorm your idea | Generate feasible topics for your level and setting | `research-brainstorm` |
| 2. Build a PubMed search string | Produce advanced search syntax with MeSH terms | `research-brainstorm` |
| 3. Read papers and find the gap | **You read. You decide.** No skill — this is your evidence work. | — |
| 4. Sharpen aim and build PICO | Frame a specific, answerable question as PICO/PECO | `research-pico` |
| 5. Choose design and build skeleton | Map every section with word counts before writing | `research-pico` |
| 6. Data collection spreadsheet and flowcharts | Build structured variable tables and recruitment flows | `research-data-setup` |
| 7. Prepare data or evidence safely | Anonymisation checklist and safe data handling | `research-data-setup` |
| 8. Draft section by section | Adapt model examples into your study, one section at a time | `research-drafting` |

## The ground rules

Three **leading words** hold across every skill:

- **Hands-on-wheel** — you are the author and guarantor. The agent assists; you decide the science.
- **Grounded** — the agent works only from what you provide. It outputs `[Reference]` where citations are needed and never fabricates evidence.
- **Clinical-focus** — outputs are tailored to medical/clinical settings, journal submission standards, and junior-researcher practicality.

## How to use

1. Pick the stage you are at.
2. Invoke the matching skill by name.
3. Save every useful output into your project Markdown file — the single source of truth that lets you resume, swap tools, or recover context.
