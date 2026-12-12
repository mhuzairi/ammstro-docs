---
title: "Raise a source blocking maintenance NRC"
slug: raise-a-source-blocking-maintenance-nrc
chapter: 19
chapter_title: "Operational defects DDL and maintenance NRCs"
sidebar_position: 8
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Raise a source blocking maintenance NRC"
---

1. As Line, open **Maintenance**, select the intended package and open its exact source Task Order using **Details**. Select **Start** once. Verify **IN\_PROGRESS**; starting does not complete or sign the task.

2. Select **Raise NRC**. Review the actual finding type, severity and supported child route. The B737 mock-area exercise uses **NRC**, **Minor**, **Cleaning**.

3. Enter the specific source description and proposed action. Keep the source reference and any software-only exercise context explicit.

4. Select **Create executable child task order for this finding** and **Prevent source task completion until this finding is resolved**. Review both choices, then select **Create Finding** once.

Reopen the saved finding and child identities. Raising a child does not sign it, resolve the finding or release the source task. A component or structural route must continue through its owning Engineering workflow.

![Reviewed Cleaning child and explicit source blocker](/img/guide/1.1/fig-095.jpg)

<p className="figcaption"><strong>Figure 19.1</strong> Reviewed Cleaning child and explicit source blocker</p>
