---
title: "Upload an already separated generic instruction"
slug: upload-an-already-separated-generic-instruction
chapter: 5
chapter_title: "Task Card library"
sidebar_position: 4
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Upload an already separated generic instruction"
---

Use this path for a controlled instruction that is already a separate PDF. It does not split a manufacturer's chapter or replace source approval.

1. Engineering opens **Task Cards → Generic Task Card Upload**.

2. Choose the separated PDF, then **Upload for Review** once. Record the displayed batch reference before leaving; staging has not yet created a canonical task card.

3. To continue later, enter that reference in **Saved batch reference** and select **Resume Batch**. Check the file, batch status and aircraft identity. An unknown reference shows an error and keeps the currently loaded batch.

4. Enter Manufacturer, Aircraft type, Aircraft model, Task card ref, Title, ATA, Revision, Effective date and Applicability notes from the controlled source. Select **Save** and check the saved metadata. Reopen the batch after a fresh sign-in if the result is uncertain; do not upload the file again.

5. After review, select **Commit Batch** once. Verify the completed status and created count. Completed batches can be reopened for review but their metadata and commit controls are read-only. If the completion message is missed, resume the saved reference and inspect its result before retrying.

6. Planning reopens the intended saved Work Package and checks instruction inheritance separately from resource coverage and stock readiness.

In the B737 exercise, use the explicitly fictional CVR training instruction and its metadata. The example batch `TC-UP-4E65A3719122` created exactly one card, `B23-70-SKA-S0002`, revision `UG-SYN-R01`. It is a software exercise, with no aircraft test or release authority. A fresh MP review of the existing CVR Draft shows one linked PDF and zero missing PDFs. Resource coverage was missing at that checkpoint; chapter 6 follows its later requirement and stock preparation. The AMP man-hours remain unknown, even where an aggregate total displays zero. Keep the package in preparation until its other prerequisites are verified.

![Resume the existing staged batch](/img/guide/1.1/fig-020.jpg)

<p className="figcaption"><strong>Figure 05.4</strong> Resume the existing staged batch</p>

![Completed batch reopened in a fresh session](/img/guide/1.1/fig-021.jpg)

<p className="figcaption"><strong>Figure 05.5</strong> Completed batch reopened in a fresh session</p>

Verified workflow and remaining limitations.

Source reference: docs/E2E test instructions/02-amp-publication-and-task-card-setup.md, sections F and G.

### Read an existing catalogue instruction

1. Open Engineering → Task Cards → Task Card Library.

2. Search by the exact controlled Task Card reference required by the work. Check reference, filename, aircraft type, manufacturer and recorded revision.

3. Choose the row’s Open artifact control. The Task Card PDF heading must match that reference. Inspect the controlled page identity, revision/effectivity and source separately; the viewer heading does not supply a revision label.

4. Close the viewer. After an uncertain result or reload, find/reopen the same record. Do not upload or Auto-link merely to read an existing instruction.

5. When returning to execution, reselect the correct Work Package and Task Order. Changing workspaces clears the Fleet/workspace selection.

![Learner sees the exact synthetic source reference after repair](/img/guide/1.1/fig-022.png)

<p className="figcaption"><strong>Figure 05.6</strong> Learner sees the exact synthetic source reference after repair</p>

B737 observed answer: B23-70-SKA-S0002 opens the retained fictional CVR instruction. AUDITOR and TSE\_AMP independently repeat the original open/reload sequence; source bytes remain identical. UG-SYN-R01 belongs to its source declaration/catalogue metadata, not an invented viewer-header field. Separate Line history/source reads are in chapter 13. Package release metadata never substitutes for printed page revision/effectivity.

The viewer displays the exact controlled reference; opening it creates no new source, AMP link, acceptance or canonical revision/supersession capability. If an older installation still shows its UUID, record the build/record/context and use the owning support workflow before scoring this reference-identification step as passed. Repair, source identity and independent reruns.

{/* generated guide navigation */}

### Related paths

Continue with [Reconcile to AMP requirements](/guide/task-card-library/reconcile-to-amp-requirements) for the exact retained instruction.
