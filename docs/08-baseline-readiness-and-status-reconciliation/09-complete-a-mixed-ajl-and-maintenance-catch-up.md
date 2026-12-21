---
title: "Complete a mixed AJL and maintenance catch up"
slug: complete-a-mixed-ajl-and-maintenance-catch-up
chapter: 8
chapter_title: "Baseline readiness and status reconciliation"
sidebar_position: 7
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Complete a mixed AJL and maintenance catch up"
---

Use this after Phase-In for controlled evidence that belongs after the locked baseline. The original baseline remains read-only. A batch can contain separate flight and maintenance streams; routing, acceptance and observed commitment are different stages.

1. Prepare the complete flight in **Operations \> AJL Entries** using chapter 9: retain the reviewed source, choose the correct profile, enter independent counters, dates/sectors, required task-bound checks and LMR. Compare every field with the source before submitting. A CSV of aircraft totals alone cannot supply this complete technical context.

2. Review source warnings as named MOC authority while the interpretation is editable. If already pending, **Return for correction**, inspect the retained source, save the reasoned warning acknowledgment and resubmit. Acknowledgment addresses that precise interpretation only. It does not create missing evidence or grant another authority.

3. Have the trainer prepare the controlled binding columns `source_ajl_submission_id` and `source_ajl_draft_version` for the exact complete **pending** AJL. The AJL serial, event time and declared aircraft FH/FC must match. Use its final reviewed version; earlier versions are not interchangeable. Do not put independent technical JSON columns into the ordinary legacy CSV. Do not create another AJL for the same flight.

4. Open **Fleet \> aircraft \> Status Update & Reconciliation \> Update Aircraft Status**. Enter the cutoff, source organization/reference and a meaningful reason. Create the batch, upload the controlled source and compare the retained rows. The B737 source has one AJL row and one separate individual maintenance task, not an entire check package.

5. **Validate** and resolve the displayed issues before **Review & route**. A successful validation is not domain acceptance. Route the AJL to MOC; **Open MOC review** must open the same complete canonical record. Confirm its retained source, seven independent counters, checks and LMR. A separate authorized reviewer accepts that flight once.

6. Return to the batch and **Refresh domain status**. **Partially Committed** means some work remains. If a ready stream is not routed, use **Review remaining routing**, then its existing route action. If already pending, use the named authority handoff. Keep flight and maintenance decisions separate.

7. As Records, inspect the exact task, performance date/readings, work/evidence references and retained supporting source. Use **Tech Records accept** only with the required authority and evidence. In the B737 exercise this accepts one cleaning-task occurrence; it does not grant whole-2D-check credit or another flight.

8. **Refresh domain status** and require both rows to show **Committed**. After a fresh sign-in/reload, find the same source under **Aircraft Status Update Batches \> View result**. Open batches are listed first; committed/cancelled results remain available. Check the task-specific history and independent counters. Do not repeat upload, flight acceptance or Records acceptance to prove persistence.

![One accepted flight and a separately pending Records task](/img/guide/1.1/fig-038.jpg)

<p className="figcaption"><strong>Figure 08.8</strong> One accepted flight and a separately pending Records task</p>

![Independent Records user reopens the committed result after reload](/img/guide/1.1/fig-039.jpg)

<p className="figcaption"><strong>Figure 08.9</strong> Independent Records user reopens the committed result after reload</p>

The qualified native sequence uses source R02 and its **BOUND-V10** CSV. Its earlier version-7 binding was refused before any staging because the same-station warning was unreviewed. Keep that refusal and the original incomplete R01 interpretation for audit; do not reuse them as the positive exercise. R01's rejected proposal and the deliberately invalid earlier batch remain retained. An individual batch's Committed result does not clear unrelated reconciliation/currentness reasons.

Actual source, separate decisions, preserved originals, migration and saved-result evidence. Final-source automated qualification is recorded in that proof; full guide acceptance remains a separate gate.

Current correction/resume verification: the original invalid batch retains all five issues and disabled source-edit controls. Separate TRE reload of the original positive batch shows2Committed/0Pending, with the original batch,items and writeback ledger unchanged. Use the appropriate saved result; never upload or accept it again for a screenshot. Seven manual correction branches and current proof.
