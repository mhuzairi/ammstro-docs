---
title: "Issue and record receiving confirmation"
slug: issue-and-record-receiving-confirmation
chapter: 14
chapter_title: "External MRO handover and return"
sidebar_position: 3
pagination_prev: "external-mro-handover-and-return/plan-release-and-prepare-the-controlled-pack"
pagination_next: "external-mro-handover-and-return/establish-actual-supply-separately"
---

1. For the reviewed current revision, select **Issue to MRO**. Enter the receiving organization/representative, handover reference and controlled delivery method. Review and confirm once.

2. Verify ISSUED, revision, recipient, issuer, issue time and scope hash. The package remains READY/AWAITING\_RECEIPT until receiving confirmation is recorded.

3. When the MRO confirms receipt, the authorized recorder selects **Acknowledge receipt**, enters the representative and receipt reference, and confirms.

4. Reopen after reload. Expect ACKNOWLEDGED, OFFLINE\_EXECUTION and ON\_GOING. This establishes custody progress; it does not accomplish the Task Orders.

5. If a handover is rejected, retain its decision and discrepancy. Correct through the next controlled BOW revision, issue that revision and record its receipt. Do not overwrite a rejected decision or replay an accepted issue to resume.

The original four-task B737 example uses fictional local handover details; no external transmission occurred. Its accepted R01 and scope hash remain unchanged. The distinct CVR occurrence below exercises rejection without reopening that accepted issue or changing completed maintenance history.

{/* generated guide navigation */}

### Related paths

For a rejected handover, use [Correct a rejected handover through a new revision](/guide/external-mro-handover-and-return/correct-a-rejected-handover-through-a-new-revision).
