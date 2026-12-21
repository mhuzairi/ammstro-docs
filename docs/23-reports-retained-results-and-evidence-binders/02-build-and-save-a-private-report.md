---
title: "Build and save a private report"
slug: build-and-save-a-private-report
chapter: 23
chapter_title: "Reports retained results and evidence binders"
sidebar_position: 1
pagination_prev: null
pagination_next: "reports-retained-results-and-evidence-binders/retain-a-result-and-download-exports"
---

1. Open **Reports → Report Centre** in the intended organization. Select **Work Package Control** and read its row grain, fields and limits.

2. In **Columns**, add **Work Package ID**. In **Filters → Status**, choose **eq / CLOSED**. Select **Preview**.

3. Compare aircraft, stable package IDs and status with the source workspace. Compare the actual filtered result with current saved packages. A retained run keeps its generation-time rows; later accepted work can change a new preview.

4. Enter a unique report name and description, then select **Save Report** once. The example is **TRAIN-B737-CLOSED-WP-001**, with 13 columns. Verify it appears in **My Reports → Private Reports**.

5. Reopen Report Centre in a fresh session. Select **Load** on that definition. Wait for **Loading selected report** to finish, then verify the columns, filter and preview. Commands are unavailable while the definition loads.

![Saved private definition, columns and CLOSED filter](/img/guide/1.1/fig-109.jpg)

<p className="figcaption"><strong>Figure 23.1</strong> Saved private definition, columns and CLOSED filter</p>

To retain a changed configuration, save it under a new unique name and load that saved definition before exporting it. Review the actual configuration; a report name alone does not identify its rows. Shared reports remain subject to the viewer's current dataset and field access.
