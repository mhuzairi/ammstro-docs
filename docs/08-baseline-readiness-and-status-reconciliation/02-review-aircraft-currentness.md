---
title: "Review aircraft currentness"
slug: review-aircraft-currentness
chapter: 8
chapter_title: "Baseline readiness and status reconciliation"
sidebar_position: 2
pagination_prev: "baseline-readiness-and-status-reconciliation/purpose-and-authority"
pagination_next: "baseline-readiness-and-status-reconciliation/create-and-resume-an-update"
---

1. Open Fleet and select the aircraft.

2. Open Status Update & Reconciliation.

3. Inspect Aircraft status currentness, including baseline date, effective-through date, status, gaps, pending reviews and latest completed update.

4. Expand Phase-In Baseline and confirm it is read-only historical reference.

5. Review Open reconciliation gaps and identify the exact source records that could resolve them.

Do not close a gap by assuming that no activity occurred during an undocumented period.

The historical import totals come from the exact committed Phase-In validation, not from today's aircraft records. In the B737 example they remain 1,559 LDND, 1,051 compliance and 808 components after later work. The historical quality-warning total was not recorded, so **Not recorded** is the correct result. Validation errors, current warnings and historical quality warnings are different measures.

![Frozen B737 import totals after an independent planner reload](/img/guide/1.1/fig-031.png)

<p className="figcaption"><strong>Figure 08.1</strong> Frozen B737 import totals after an independent planner reload</p>

A reconciliation session still under review has no closure date. **Not recorded** does not mean the session closed on its initiation date. Known zero counts remain zero; unavailable values are not converted to zero.

![An unclosed session keeps its review state and unavailable closure date](/img/guide/1.1/fig-032.png)

<p className="figcaption"><strong>Figure 08.2</strong> An unclosed session keeps its review state and unavailable closure date</p>

The native MP and STSE reads/reloads and unchanged baseline/session/counter rows are recorded in the historical-summary repair evidence. This qualifies historical inspection only; the catch-up creation, routing and domain-acceptance steps below remain separate exercises.
