---
title: "Import a Boeing package"
slug: import-a-boeing-package
chapter: 5
chapter_title: "Task Card library"
sidebar_position: 3
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Import a Boeing package"
---

1. Open Engineering → Task Cards.

2. Choose Boeing Package Import and select Upload Boeing Package.

3. Enter the correct aircraft type, manufacturer, unique package title and source revision.

4. Choose the controlled package PDFs. Review the filenames before starting analysis.

5. Select Analyze PDFs once and keep the progress window open while file, page, boundary and created-card totals advance.

6. When the job settles, inspect the final result. Record the actual job/package identity and counts.

7. Reconcile detected references to the source index/manifest. A plausible total is not proof that the correct cards and revisions were created.

For this B737 run, source package release 099 / 2024-03-25 produced 1079 cards from 39 PDFs / 5346 pages. All saved artifact checksums/page ranges and the complete source-index reference set reconcile. The job took 20m17s from its saved timestamps. Reopen its saved job through View to verify completion; do not start another Analyze PDFs action on a completed job. The earlier GAP-081 display fault is repaired: a reopened completed job now retains its saved duration and readable page count. Package release does not replace the individual instruction's controlled page dates/effectivity.

If the job fails, review the visible cause. Use Discard where offered to retire the failed job and retained uploads before retrying. Do not repeatedly submit the same package after an uncertain result without checking its saved job state.

### Reopen a saved package job

1. As the authorized Engineering reader, open **Engineering \> Task Cards \> Boeing Package Import**. On a narrow display, use **Toggle Menu** to open the main navigation first.

2. In **Recent Boeing Import Jobs**, identify the original package/revision and select its **View** button. Do not select **Analyze PDFs** again.

3. Read the saved status and Files, Pages, Detected and Created totals. For a terminal job, **Elapsed** is the duration between its saved start and end, not its age at the time of reopening. Missing or invalid timestamps display **Not recorded**. A running job's elapsed value can continue advancing.

4. Select **Close**, reload and reopen that same job. Confirm its saved result and duration, then continue source/reference reconciliation. A completed import does not establish every instruction's applicability or WP readiness.

The B737 fresh/reload checks show **39/39 files, 5346/5346 pages, 1079 detected, 1079 created and Elapsed 20m 17s**. The same values remain readable at both the original and narrower training window sizes. No new import or processing runs; the original job and all 106 tracked business-table row sets are unchanged.

![Reopened completed import retains its full counts and saved duration](/img/guide/1.1/fig-017.jpg)

<p className="figcaption"><strong>Figure 05.1</strong> Reopened completed import retains its full counts and saved duration</p>

![The same saved counts remain readable on a narrower display](/img/guide/1.1/fig-018.jpg)

<p className="figcaption"><strong>Figure 05.2</strong> The same saved counts remain readable on a narrower display</p>

Confirmed failure, repair and native rerun evidence.

{/* generated guide navigation */}

### Related paths

Continue with [Reconcile to AMP requirements](/guide/task-card-library/reconcile-to-amp-requirements) for the exact retained instruction.
