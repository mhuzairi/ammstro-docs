---
title: "Manage account lifecycle"
slug: manage-account-lifecycle
chapter: 1
chapter_title: "Administration and access"
sidebar_position: 5
pagination_prev: "administration-and-access/assign-a-role-and-replace-aircraft-scope"
pagination_next: null
---

1. In User Management, locate the exact person and open their More actions menu. Choose Suspend for an active account, Reactivate for a suspended/expired account, Unlock Account for a locked account, or Deactivate only when permanent removal of access is approved.

2. Read the account identity and warning. Enter Reason (at least 10 characters) and Reference, then confirm once. A fresh account/role review is required; another administrator's change can make the review stale.

3. Wait for the saved-status confirmation. Reload the directory and verify the intended status. A refused command retains the modal and shows its reason; it must not be treated as a saved change. After an uncertain response, retry the same reviewed command unchanged or inspect saved state before opening a new review.

4. Verify access using the affected person's separate session. Suspension blocks sign-in and preserves bindings. Reactivation preserves the existing bindings and requires a new sign-in; earlier sessions remain invalid. Unlock also requires a new sign-in. Deactivation revokes bindings and has no reactivation path through this menu.

5. Recheck the functional user's permitted scope and one denied action. A status change never grants a new role or professional qualification.

An administrator cannot use these controls on their own account or globally change an identity shared with another tenant. Use the approved access-owner procedure for those cases. For an eligible account within your organization, use Password instructions and document the approved private handoff.

The existing B737 learner was suspended and reactivated through this workflow; separate login denial/restoration, reload and retained one-aircraft AUDITOR scope were observed. Unlock and permanent deactivation are demonstrated below using the separate retired training fixture. The original training screenshot shows the earlier screen. Use the first sign-in and recovery procedure above for the current release. Repair and walkthrough evidence.

![Suspended learner after reload](/img/guide/1.1/fig-002.jpg)

<p className="figcaption"><strong>Figure 01.2</strong> Suspended learner after reload</p>

![Reactivated learner retains one-aircraft AUDITOR scope](/img/guide/1.1/fig-003.jpg)

<p className="figcaption"><strong>Figure 01.3</strong> Reactivated learner retains one-aircraft AUDITOR scope</p>

{/* generated guide navigation */}

### Related paths

For the relevant account state, see [Unlock an account](/guide/administration-and-access/unlock-an-account) or [Permanently deactivate an account](/guide/administration-and-access/permanently-deactivate-an-account).
