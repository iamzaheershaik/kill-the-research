---
name: research-drafting
description: Draft paper sections one at a time by adapting model examples to your study.
disable-model-invocation: true
---

# Research Drafting — Stage 8

Draft each section of the paper by **style-mirroring** a model example the user provides. One section at a time, confirmed before moving on. **Hands-on-wheel** — every line must be checked against the user's actual data and results.

## The drafting loop

Repeat this loop for each section in the paper skeleton (Abstract → Introduction → Methods → Results → Discussion → Conclusion). The user controls the order.

### 1. Receive the section and its example

Ask the user for:
- Which section they are drafting
- A model example of that section (from a published paper they admire, or one they have written before)
- Their study-specific content: data, PICO, results, or notes relevant to this section
- The skeleton bullet points for this section (from `research-pico`)

If the user has no model example, offer to produce a structural template based on the study type and reporting guideline — but flag clearly that an example from a real paper produces stronger output.

### 2. Adapt the example

Generate a draft that:
- Mirrors the structure, length, paragraph rhythm, and tone of the model example
- Makes every detail specific to the user's study (population, setting, methods, results)
- Uses British English (organise, randomise, analyse, paediatric, haemoglobin, oedema)
- Inserts `[Reference]` wherever a citation is needed — fabricating references is a hard boundary
- Follows the reporting guideline items mapped to this section (from the skeleton)
- Stays within the word count target for this section (from the skeleton)

### 3. Present and flag

Present the drafted section, followed by:
- A **fact-check list**: every factual claim, statistic, or methodological detail in the draft, listed as bullets the user should verify against their own data
- A **flag list**: anything the agent was uncertain about or had to infer, marked for the user's review

### 4. Wait for confirmation

The user reads the draft against their actual results, corrects inaccuracies, and confirms. Only then proceed to the next section.

**Completion criterion for each section**: the draft mirrors the model example's structure, every claim appears on the fact-check list, `[Reference]` markers are present wherever citations are needed (zero fabricated references), the word count is within 10% of the section target, and the user has confirmed the section.

**Completion criterion for the skill**: every section in the paper skeleton has been drafted, confirmed, and saved into the user's project Markdown file.

## Reference: Statistics caveat

Any statistics the agent suggests are provisional scaffolding. Journals require analyses the researcher has run independently in validated software. Present statistical suggestions as starting points the user re-runs, and label them as such.
