---
title: "Verify the closed package and delivery"
slug: verify-the-closed-package-and-delivery
chapter: 16
chapter_title: "Verify post close results"
sidebar_position: 1
pagination_prev: null
pagination_next: "verify-post-close-results/trace-maintenance-and-check-history"
---

**Purpose:** trace accepted work to its own completed delivery, maintenance/check history and current planning position.

**Responsible roles:** TRE checks Records/closure delivery; MP checks due/planning projections; MOC checks operational history and aircraft state; Engineering reviews source/control discrepancies. Use separate permitted readers rather than administrator access as a substitute for functional evidence.

**Starting state:** the exact closed Work Package with an accepted Records pack and its retained source, task, evidence and accomplishment identities. Closure, delivery, Last Done, event/requirement credit and aircraft release are separate facts.

1. Open **Maintenance \> Closed history**, select the exact aircraft/package and inspect CLOSED, the accepted pack, terminal Task Orders, closure time and retained findings/OIL.

2. Open **Post-close audit**. Read each applicable delivery state and its source event. CLOSED can coexist with PENDING or failed delivery; a closure banner does not prove writeback.

3. Use **Retry post-close updates** only when the supported audit offers it for this saved record. Inspect the resulting receipt and applicable deliveries. Do not sign, accept or close work again to make a projection update.

4. Reopen in a fresh authorized session and after a page reload. Check that completed deliveries remain completed and no retry is needed. Record an unexpected missing or failed result with the exact package/source/event identity.

![A saved delivery audit after a fresh session](/img/guide/1.1/fig-076.jpg)

<p className="figcaption"><strong>Figure 16.1</strong> A saved delivery audit after a fresh session</p>
