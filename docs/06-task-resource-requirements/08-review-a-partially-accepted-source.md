---
title: "Review a partially accepted source"
slug: review-a-partially-accepted-source
chapter: 6
chapter_title: "Task resource requirements"
sidebar_position: 6
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Review a partially accepted source"
---

Use the separate partial and unlinked source only in the owned synthetic exercise. It contains two invented rows: one valid resource reference with no matching Task Card PDF, and one deliberately blank Task Card Number. It does not amend the accepted B737 matrix or completed Work Packages.

1. As the AMP author, open the active revision's **Task Card Requirements**. Review the source declaration, then select **Import Resources** and choose the file once.

2. Wait for **Resource import completed with invalid rows**. The recorded result is **1 resource row across 1 task-card reference**, **1 invalid row excluded**, and **Row 3: Missing task card number**. A warning means part of the source was accepted.

3. Retain the result and distinguish the two source rows. Do not upload the whole file again to retry row 3; the accepted row already exists. A real correction needs Engineering review and a separately controlled source. This fixture's missing reference is intentional and must not be silently populated.

4. Reopen **Task Card Requirements** after a fresh sign-in and reload. Review the original controlled requirements; an unrelated unlinked resource does not create a new AMP requirement or resolve a missing PDF. The detailed warning is session feedback and need not remain visible after reload.

5. Keep the valid row unresolved until its controlling instruction and exact mapping are established. Import acceptance alone supplies neither a library PDF nor stock, work eligibility or maintenance authority. Do not invent a manual link to an existing Task Card.

![Partial import warning with one accepted row and row 3 excluded](/img/guide/1.1/fig-027.jpg)

<p className="figcaption"><strong>Figure 06.4</strong> Partial import warning with one accepted row and row 3 excluded</p>
