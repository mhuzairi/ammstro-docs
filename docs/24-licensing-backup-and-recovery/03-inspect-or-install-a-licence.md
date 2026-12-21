---
title: "Inspect or install a licence"
slug: inspect-or-install-a-licence
chapter: 24
chapter_title: "Licensing backup and recovery"
sidebar_position: 2
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Inspect or install a licence"
---

1. Open **Platform Owner Sign In**, sign in, then open **Licensing → Current license**.

2. Select **Refresh license status**. Compare deployment identity/type, licence identity and sequence, validity/grace dates, signed tenant grants, aircraft usage and installation history.

3. For an authorized issuer-supplied replacement, choose **Signed license JSON**, then **Validate license**. Compare the complete candidate, including every tenant grant and expiry, before installation.

4. Select **Install validated license** once. Wait for status and history to refresh. Reopen the page in a fresh session and after reload to verify the accepted sequence.

A role assignment does not supply a licensed module. A signature, identity or sequence rejection requires issuer reconciliation. Keep the accepted artifact and history; do not edit the signed content or change the system clock.

The synthetic B737 example installed sequence3 through the normal owner workflow. Reporting is granted to the training tenant only, with the existing20 November2026expiry and other tenant's grants retained. Ordinary startup does not renew that finite entitlement. This example supplies no commercial issuance authority.

![Installed scoped Reporting grant and retained history](/img/guide/1.1/fig-114.jpg)

<p className="figcaption"><strong>Figure 24.2</strong> Installed scoped Reporting grant and retained history</p>

Training installation and persistence evidence.
