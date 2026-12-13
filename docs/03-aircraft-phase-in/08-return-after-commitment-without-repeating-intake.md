---
title: "Return after commitment without repeating intake"
slug: return-after-commitment-without-repeating-intake
chapter: 3
chapter_title: "Aircraft Phase In"
sidebar_position: 6
pagination_prev: "aircraft-phase-in/validate-and-commit-the-baseline"
pagination_next: null
---

When an authorized user returns after successful commitment, the completed session is no longer a resumable draft. **NO ACTIVE SESSION** describes the Phase-In workspace; it does not mean the aircraft or its baseline is absent.

1. Open **Phase-In** and wait for the workspace to finish loading. Check the actual session indicator and any **Resume Draft Phase-In** entries.

2. If the earlier session has completed, do not enter the aircraft again or select **Establish Identity** to recover its result. Resume is for an existing draft, not a completed intake.

3. Open **Fleet**, select the same aircraft, then **Status Update & Reconciliation**. Scroll to **Baseline Import Summary**. Verify **LOCKED BASELINE**, the snapshot identity/date, baseline counters and frozen import totals.

4. Keep baseline history separate from currentness. The frozen summary does not establish accepted later flight history, resolve source unknowns or prove current airworthiness. Use the owning currentness/domain-review workflow for later records; do not repeat the original import, commitment or distribution.

5. After an uncertain response during the original operation, give the support owner the exact session/run reference and check its saved result before any retry. A new blank intake form alone cannot decide whether the earlier work succeeded.

![Phase-In after completed commitment opens with no active draft session](/img/guide/1.1/fig-015.png)

<p className="figcaption"><strong>Figure 03.3</strong> Phase-In after completed commitment opens with no active draft session</p>

{/* generated guide navigation */}

### Related paths

Confirm the saved distribution result using [Validate and commit the baseline](/guide/aircraft-phase-in/validate-and-commit-the-baseline). After readback, continue with [AMP setup and publication](/guide/amp-setup-and-publication). When the relevant inputs are ready, use [Inherited compliance and supporting publications](/guide/inherited-compliance-and-supporting-publications) and [Baseline readiness and status reconciliation](/guide/baseline-readiness-and-status-reconciliation).
