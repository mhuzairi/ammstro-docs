---
title: "Correct a rejected handover through a new revision"
slug: correct-a-rejected-handover-through-a-new-revision
chapter: 14
chapter_title: "External MRO handover and return"
sidebar_position: 4
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Correct a rejected handover through a new revision"
---

1. The authorized recorder selects **Reject handover**, enters the receiving representative, discrepancy reference and the actual rejection reason. Review the saved **REJECTED** status, reference and discrepancy. The package remains READY; receiving rejection does not accomplish its Task Orders.

2. Retain the rejection. Do not acknowledge the same rejected issue or overwrite its receiving decision. Review the discrepancy and its owning source.

3. Select **Generate BOW Snapshot** once for the next controlled revision. Inspect it and compare scope, source instructions and warnings. The previous revision becomes SUPERSEDED. If instructions or scope require correction, use their normal controlled revision process before generating the new pack.

4. In the **current** new revision's row, select **Issue to MRO**. Enter the corrected recipient/reference and delivery method, review and confirm once. An earlier rejected issue stays retained; pending or acknowledged custody does not offer this rejected-revision recovery action.

5. Record **Acknowledge receipt** for the newly issued revision with its actual receiving reference. Reload independently. Expect R02/current/issued, ACKNOWLEDGED, OFFLINE\_EXECUTION and ON\_GOING, with the MRO custodian shown. Receiving confirmation does not establish accomplishment or Records acceptance.

For the fictional CVR exercise, R01 deliberately used visit reference `SYN-UG-B737-CVR-VISIT-OLD`. Receiving rejected it under `SYN-UG-B737-CVR-REJECT-R01`. R02 was issued with `SYN-UG-B737-CVR-VISIT-R02` and acknowledged under `SYN-UG-B737-CVR-ACK-R02`. Only the handover reference was corrected: the one Task Order and scope hash are unchanged, and source man-hours remain unknown. The two receiving decisions are retained separately; attempts to overwrite either are rejected. The CVR Task Order is still NOT\_STARTED at this checkpoint. Declared exercise.

![Retained rejection and current revision issue control](/img/guide/1.1/fig-068.jpg)

<p className="figcaption"><strong>Figure 14.1</strong> Retained rejection and current revision issue control</p>
