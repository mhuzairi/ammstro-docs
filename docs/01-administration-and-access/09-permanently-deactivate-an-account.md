---
title: "Permanently deactivate an account"
slug: permanently-deactivate-an-account
chapter: 1
chapter_title: "Administration and access"
sidebar_position: 7
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Permanently deactivate an account"
---

Use this action only for an approved permanent removal. Suspension is the reversible access-hold lesson described above.

1. Find the intended active account and select **More actions → Deactivate**.

2. Read the warning: active role bindings are revoked and sessions terminated. Enter the approved Reason and Reference, then confirm **Deactivate** once.

3. Reload **User Management**. Find the retained record through **All Users** or **Deactivated**. Confirm **DEACTIVATED**, **No roles** and **No active scope**.

4. Verify that the retired account cannot sign in. Retain the account and binding/audit history. Deactivation has no reactivation action.

![Review permanent deactivation before confirming](/img/guide/1.1/fig-005.jpg)

<p className="figcaption"><strong>Figure 01.5</strong> Review permanent deactivation before confirming</p>

![The retired account remains visible without active role scope](/img/guide/1.1/fig-006.jpg)

<p className="figcaption"><strong>Figure 01.6</strong> The retired account remains visible without active role scope</p>

![The retired account is refused sign-in after restart](/img/guide/1.1/fig-007.png)

<p className="figcaption"><strong>Figure 01.7</strong> The retired account is refused sign-in after restart</p>

The B737 example uses **cdm-lifecycle**, supplied by the approved isolated setup. It was unlocked, checked through a separate AUDITOR session and then permanently deactivated. Its existing scoped binding and three account audit events remain in history. The regular learner and functional accounts remain Active. This example is now retired: inspect its saved state; use a trainer-assigned separate fixture for a new write exercise.

Observed role, persistence, denied access and restart results. Trainer setup requirements.
