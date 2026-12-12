---
title: "Capture a maintenance only source and its UTC times"
slug: capture-a-maintenance-only-source-and-its-utc-times
chapter: 9
chapter_title: "AJL LMR and MOC review"
sidebar_position: 22
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Capture a maintenance only source and its UTC times"
---

1. Open the intended aircraft's existing intake, or select the supported Stayover or Weekly LMR mode when starting a new maintenance-only source. Upload the actual source document. Check its retained filename and protected preview before interpreting the source. Opening the document does not accept it.

2. Enter the source serial and maintenance date, then save and reopen the header. A maintenance-only record has no flight sectors or utilization increments. Do not invent a flight or enter zero readings to replace missing source facts.

3. In **Operational Checks**, match each task to the source. Enter its status, finding state, performer, declared certifier and **Performed UTC (from source)**. Save the draft and reopen it to verify each task. Leave a non-performed task's performed time blank and supply its reason. Audit time is recorded separately.

4. In **Certification & Acceptance**, capture the exact LMR text, source certifier, approval reference, scope and **LMR signed UTC (from source)**. A missing signing time prevents saving certification. Review the saved value after reopening; the workstation's local timezone does not change the declared UTC time.

5. Capture every additional finding declared by the source and review its route. Nil findings on individual checks do not establish that the entire LMR is nil. Source capture, finding disposition and final acceptance are separate actions.

6. Before acceptance, the writeback table must remain **PENDING**. After acceptance, verify the accepted entry and its own LMR/check history. An **UNVERIFIED** airworthiness evaluation (AEE) state means this workspace has no entry-specific evaluation receipt; review the airworthiness audit separately. Do not borrow an earlier aircraft check's completion as proof for the new source.

![Source certification remains pending before independent acceptance](/img/guide/1.1/fig-048.jpg)

<p className="figcaption"><strong>Figure 09.9</strong> Source certification remains pending before independent acceptance</p>
