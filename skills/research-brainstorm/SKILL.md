---
name: research-brainstorm
description: Brainstorm feasible research topics and build advanced PubMed search strings with MeSH terms.
disable-model-invocation: true
---

# Research Brainstorm — Stages 1 & 2

Generate feasible research ideas and validate them with real literature search strings. Every output stays **grounded** — the agent proposes, you validate against PubMed.

## Step 1: Brainstorm feasible topics

Gather the user's context before generating ideas.

1. Ask for:
   - Role (medical student, junior doctor, registrar, etc.)
   - Prior research experience (none, some, experienced)
   - Field of interest
   - Setting (hospital ward, outpatient clinic, survey-based, registry)
   - Any constraints (time, access to patients, available data)

2. Generate 5–8 research ideas. For each idea provide:
   - A one-line description of the study
   - Study type (audit, cross-sectional, cohort, case series, survey, systematic review)
   - A one-line rationale explaining why this gap might exist
   - Feasibility rating (straightforward / moderate / ambitious) with one-line justification

3. Present the ideas in a numbered table.

**Completion criterion**: the user has selected one idea, or has asked for a fresh set with specific reasons why the first set missed. Every idea in the table has all four fields filled.

## Step 2: Build a PubMed search string

Once the user has a topic, build search syntax they can paste directly into PubMed Advanced Search.

1. Ask the user to describe the chosen topic in one or two sentences if they have not already.

2. Produce two search strings:
   - **Broad version** — wider net, more results, risk of noise. Explain in one line what it captures and what it misses.
   - **Narrow version** — tighter focus on the specific population or outcome. Same one-line explanation.

3. Each string must use:
   - Relevant MeSH terms with `[mh]` field tags
   - Free-text synonyms with `[tiab]` field tags
   - Boolean operators (`AND`, `OR`) with correct parenthetical grouping
   - Correct PubMed advanced search syntax — ready to paste

4. After presenting, offer to tighten or loosen:
   - If the user reports thousands of results → tighten by adding population or outcome filters
   - If the user reports near-zero results → loosen by suggesting alternative MeSH terms or broader synonyms

**Completion criterion**: the user confirms they have run at least one string in PubMed and can see a manageable set of results (target: 50–300 titles to screen). Both broad and narrow strings use valid `[mh]` and `[tiab]` syntax.

## Reference: British English spelling

Use British English throughout: organise, randomise, analyse, paediatric, haemoglobin, oedema, centre, colour. Apply this to every generated output.
