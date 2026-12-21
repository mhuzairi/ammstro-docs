---
title: "Handle an invalid resource row"
slug: handle-an-invalid-resource-row
chapter: 6
chapter_title: "Task resource requirements"
sidebar_position: 5
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Handle an invalid resource row"
---

In the owned synthetic exercise, the separately declared missing-reference fixture intentionally omits Task Card Number. **Selecting a resource file submits the import immediately; it is not a preview.** Retain the original accepted matrix. For a real source, use its actual result counts and source-row reasons.

1. As the AMP author, open the active revision's **Task Card Requirements**.

2. Select **Import Resources**, choose the missing-reference workbook once and wait for the result.

3. Expect **Resource import failed**, **0 resource rows imported across 0 task-card references**, **1 invalid row excluded**, and **Row 2: Missing task card number**.

4. Record the source, row and reason. Resolve a real source reference through Engineering review before using a corrected, separately controlled source. Do not add an arbitrary live reference to this deliberately invalid fixture.

5. Verify that existing requirements and downstream demand remain unchanged. An intake receipt can be retained even when no resource was accepted; HTTP success or the retained receipt's internal imported status does not establish accepted resources.

For partial acceptance, review the warning, accepted counts and invalid-row reasons. Do not blindly repeat the whole original file: accepted rows may already exist. Review and control the correction source first. A valid no-resources-required declaration can legitimately import zero resource rows without any invalid rows.

Retain detailed result feedback before leaving the page; a later reload need not reproduce the original session toast.

![Invalid source row excluded with its reason](/img/guide/1.1/fig-026.jpg)

<p className="figcaption"><strong>Figure 06.3</strong> Invalid source row excluded with its reason</p>
