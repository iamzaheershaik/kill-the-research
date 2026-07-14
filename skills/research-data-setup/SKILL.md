---
name: research-data-setup
description: Generate data collection spreadsheets and study flowcharts, with a patient-data anonymisation checklist.
disable-model-invocation: true
---

# Research Data Setup — Stages 6 & 7

Build the practical scaffolding for data collection and enforce safe data handling before any drafting begins. **Grounded** — every variable traces back to the user's PICO and study design.

## Step 1: Generate data collection spreadsheet

1. Ask the user for:
   - Study design and title
   - One-sentence methodology summary
   - Research question (or confirm the PICO from the previous skill)
   - Primary and secondary outcomes

2. Build a variable table with at least 20 variables, structured as:

   | # | Variable name | Type (categorical / continuous / binary / date) | How collected | Maps to outcome |
   |---|--------------|------------------------------------------------|---------------|-----------------|
   | 1 | … | … | … | Primary / Secondary / Covariate |

   - Include demographic variables, exposure/intervention variables, outcome measures, and key confounders.
   - Every variable must state its data type and collection method.
   - Every outcome variable must map explicitly to a primary or secondary outcome from the PICO.

3. Present the table and ask the user to add, remove, or rename variables before finalising.

**Completion criterion**: the table has ≥20 variables, every primary and secondary outcome has at least one corresponding variable, each variable has a type and collection method, and the user has confirmed the table.

## Step 2: Study flowchart

1. Produce a text-based study flowchart covering:
   - Identification / screening pool
   - Inclusion and exclusion criteria applied (with expected numbers if the user can estimate)
   - Enrolment
   - Allocation (if interventional)
   - Follow-up and any anticipated losses
   - Analysis population

2. Use a clear, sequential format the user can convert into a diagram (e.g., for CONSORT or STROBE flow diagrams).

**Completion criterion**: the flowchart has every stage from identification through analysis, inclusion/exclusion criteria are explicitly listed, and the user has confirmed the flow.

## Step 3: Anonymisation checklist

Before any data enters an AI tool, walk the user through this checklist. Present it as a table they tick off:

| # | Item to remove or mask | Status |
|---|----------------------|--------|
| 1 | Patient names | ☐ |
| 2 | Dates of birth (convert to age) | ☐ |
| 3 | Hospital / NHS numbers | ☐ |
| 4 | Addresses and postcodes | ☐ |
| 5 | Exact dates of admission, discharge, procedures (convert to intervals) | ☐ |
| 6 | Any free-text fields that could identify a patient | ☐ |
| 7 | Rare diagnoses or procedures in small populations (risk of re-identification) | ☐ |

Remind the user: pseudonymised data (replaced identifiers) is still identifiable. Only fully anonymised or aggregated summary data should enter any AI tool. If the user is unsure whether their data qualifies, advise them to check with their institution's information governance team before proceeding.

**Completion criterion**: the user has confirmed every checklist item is addressed, or has confirmed the study uses only publicly available or non-patient data.

## Reference: British English spelling

Use British English throughout: organise, randomise, analyse, paediatric, haemoglobin, oedema, centre, colour.
