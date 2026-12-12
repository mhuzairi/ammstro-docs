---
title: "Trace maintenance and check history"
slug: trace-maintenance-and-check-history
chapter: 16
chapter_title: "Verify post close results"
sidebar_position: 2
pagination_prev: "verify-post-close-results/verify-the-closed-package-and-delivery"
pagination_next: "verify-post-close-results/compare-last-done-and-forecast"
---

1. Open **Fleet**, select the same aircraft and inspect **Maintenance Control History**. Let loading finish before entering the package reference and selecting **Apply**.

2. Verify the saved filter and the returned source rows. Open the relevant detail and match package, Task Order, accepted pack, evidence and closure event.

3. Where the source has a canonical check definition, inspect **Check history** and the **Closed WP** source. An independent task need not create a block-check history row. A truthful not-applicable result is different from failed delivery.

4. Distinguish imported baseline facts from later accepted maintenance. Preserve original history, withdrawn items, earlier rejected evidence and the actual scope members of grouped orders.

![Planning reads the exact completed package's history](/img/guide/1.1/fig-077.jpg)

<p className="figcaption"><strong>Figure 16.2</strong> Planning reads the exact completed package's history</p>
