---
title: "Recognize a rejected mixed source"
slug: recognize-a-rejected-mixed-source
chapter: 8
chapter_title: "Baseline readiness and status reconciliation"
sidebar_position: 4
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Recognize a rejected mixed source"
---

The recorded negative example uses TRAIN-B737-STATUS-INVALID-001-R01. The first CSV is an unchanged copy of the repository's deliberately invalid fixture. Its AC-STATUS-API aircraft identity is unavailable in this installation; its old dates, negative counters and unknown task/check references are not authoritative B737 records. Never route or accept it to complete a lesson.

1. As STSE, open Fleet \> 9M-SKA \> Status Update & Reconciliation. Review the locked historical baseline, then open **Update Aircraft Status**.

2. In **Scope & source**, enter the declared cutoff, source organization, reference and reason. **Create draft & continue** saves a durable draft. The recorded cutoff is 23 October 2026 and is not a claim of accepted coverage.

3. Close and sign out. Reopen the same source reference with **Resume**. The recorded batch is 7fd36c85-3970-4da9-b9e7-640e0de311c3; do not create another batch or repeat Create for the saved class example.

4. The original R01 upload now displays the controlled unavailable-aircraft rejection. No source or rows are retained from that failed attempt. Preserve the rejected input and review its identity; do not change aircraft authority or create its foreign fixture identity to make it pass.

5. The separately versioned R02 source corrects only the two source-aircraft strings to this owned aircraft. All invalid dates/counters/mappings remain. Its one accepted staging operation retains 1 AJL row, 1 accomplishment row and 1 source file. Parsing is not validation or domain acceptance.

6. **Continue to validation \> Run validation** records **VALIDATION FAILED** with five blockers: two EVENT\_OUTSIDE\_UPDATE\_WINDOW issues, CHECK\_UNMAPPED, FC\_NON\_MONOTONIC and FH\_NON\_MONOTONIC. No row is ready to route. Keep the failed evidence rather than altering counters, dates or task mappings to manufacture completion.

7. Close, sign out, reopen and reload the same batch. The recorded saved result remains VALIDATION FAILED with two unrouted records and zero pending or committed domain records. Resume now opens **Validate** with all five issues and the corrected-source/new-draft guidance. **Back** shows **Retained source records**; choosing a file, Upload source and Add record are disabled. Return with **Continue to validation**. Do not revalidate to reproduce a screen.

![A durable draft can be closed and resumed without creating a replacement](/img/guide/1.1/fig-033.jpg)

<p className="figcaption"><strong>Figure 08.3</strong> A durable draft can be closed and resumed without creating a replacement</p>

![Unresolved source aircraft identity receives a controlled rejection](/img/guide/1.1/fig-034.jpg)

<p className="figcaption"><strong>Figure 08.4</strong> Unresolved source aircraft identity receives a controlled rejection</p>

![One AJL and one accomplishment are staged without domain acceptance](/img/guide/1.1/fig-035.jpg)

<p className="figcaption"><strong>Figure 08.5</strong> One AJL and one accomplishment are staged without domain acceptance</p>

![Resume reopens the five retained validation issues and supported correction guidance](/img/guide/1.1/fig-036.jpg)

<p className="figcaption"><strong>Figure 08.6</strong> Resume reopens the five retained validation issues and supported correction guidance</p>

![Retained source controls cannot overwrite the staged records](/img/guide/1.1/fig-037.jpg)

<p className="figcaption"><strong>Figure 08.7</strong> Retained source controls cannot overwrite the staged records</p>

The retained negative batch and its source remain unchanged. Do not repeat rejected uploads to reproduce a figure. Recorded validation and preservation.

The separate positive mixed-stream routing, partial commitment and final acceptance are demonstrated below; the negative batch remains unchanged.

For a failed batch, Resume and read its retained issues; do not overwrite its sources. Saved recovery guidance.

24 October approved synthetic assembly preparation verified: five declared engine/APU starting readings and three fictional installed-position evidence records persist through exact retry and supported restart. Original imported assembly metadata and all original rows in the 106-table preservation cohort remain intact; aircraft FH/FC stay 52018.72/30114. This is a supported, stopped instructor preparation step, with explicit fictional source/hash and machine audit receipts. It is not performed maintenance or accepted flight. Learners still require the seven-counter profile, supporting check/LMR, qualification and native AJL/MOC acceptance/correction exercises. Enrollment and preservation evidence.
