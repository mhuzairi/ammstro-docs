---
title: "Assign a role and replace aircraft scope"
slug: assign-a-role-and-replace-aircraft-scope
chapter: 1
chapter_title: "Administration and access"
sidebar_position: 4
pagination_prev: "administration-and-access/assign-or-change-a-role"
pagination_next: "administration-and-access/manage-account-lifecycle"
---

Use an administrator account and the approved access request. Role selection and aircraft scope are separate decisions. Full fleet access applies within the current tenant; it does not grant a different functional role.

1. Locate the exact person in **User Management → More actions → Manage Roles**. Inspect current active and inactive bindings.

2. To replace an existing scope without overlap, select **Deactivate** beside the original binding. Enter Reason and Reference, select **Confirm binding change**, and verify the saved inactive state. The account itself remains Active.

3. Select **New assignment**. Choose the approved existing role and explicitly select **Full fleet access** or **Specific aircraft**. For specific scope, select the intended aircraft. Enter the approved Reason and Reference, review, then select **Assign role** once.

4. Wait for the saved result, reopen the account and verify the exact binding. Have the affected user sign in separately; test a permitted aircraft read and a protected role-management refusal. A readable user directory alone does not establish authority to manage roles.

5. For the training exercise, deactivate only the temporary full-fleet binding, then reactivate the original specific-aircraft binding. Enter reasons/references for both commands. Reopen after reload and check separate-user access again. Retain inactive bindings and audit history.

![Review the existing role and explicit full-fleet scope before assigning](/img/guide/1.1/fig-008.jpg)

<p className="figcaption"><strong>Figure 01.8</strong> Review the existing role and explicit full-fleet scope before assigning</p>

![The original aircraft scope is restored and the temporary assignment remains inactive](/img/guide/1.1/fig-009.jpg)

<p className="figcaption"><strong>Figure 01.9</strong> The original aircraft scope is restored and the temporary assignment remains inactive</p>

The B737 example used the existing **Compliance Auditor** role in a tenant containing only 9M-SKA. Four commands are retained in audit. The learner remains Active with its original aircraft-specific binding; no professional qualification or role-catalogue change occurred. Future training writes use a trainer-approved target and access request.

Role assignment, scope replacement, independent access and final audit evidence.
