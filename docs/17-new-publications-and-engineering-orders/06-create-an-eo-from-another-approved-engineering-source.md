---
title: "Create an EO from another approved engineering source"
slug: create-an-eo-from-another-approved-engineering-source
chapter: 17
chapter_title: "New publications and Engineering Orders"
sidebar_position: 7
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Create an EO from another approved engineering source"
---

Use this branch when an instruction has its own approved source authority. Confirm that authority and aircraft context before entry. A source EO preserves that lineage; it does not create a Technical Publication, PE or Directive.

1. In **Engineering \> EO / Directives**, select **+ New Source EO**.

2. Under **Approved Source / Aircraft**, select the appropriate **Origin Type** and enter **Source Reference**, **Aircraft**, **Source Record Type** and **Source Record ID**. Use the actual controlled source, not an invented PE.

3. Under **EO Details**, enter the title, scope, compliance method, EO type, work type and control mode appropriate to the instruction. Move back to the source step to check context before **Save Draft**. Tab changes preserve entered values, but they do not save the draft to the server.

4. Save and reopen the exact EO. In **TSF-003 / Task Card**, use **Upload Completed PDF** and verify the retained filename. Where the instruction is registered for library review, use **Task Cards \> EO Task Cards \> Register** once, then open **Artifact** to review the controlled bytes.

5. Return to **Approval / Activation** and select **Submit for Approval**. Creator submission records the first position. A separate STSE reviews the source and retained instruction and selects **Approve** with a review basis. The separate CAMO Head reviews the instruction and prior decision, then selects **Approve** with the approval basis.

6. Reopen the EO under a fresh session. Verify **ACTIVE**, the retained artifact and all saved actors, decisions and UTC times. A source document-change EO can correctly have zero linked compliance rows; do not create a Directive merely to populate this count.

Before submission, open the registered **Artifact** and compare its actual contents with the proposed instruction. A filename alone is insufficient. If the wrong instruction was submitted, the separate reviewer selects **Reject** and gives the discrepancy. Confirm the EO returns to **Draft** before correction. A registered card preserves its original bytes. A correction requiring different bytes uses a separately identified source EO; retain the earlier draft, rejection and card. Do not claim a general canonical task-card revision facility. Approval must stop if an existing registration differs from the EO instruction. Verify the corrected instruction through the separate approval and work/Records handoffs; preserve the rejected version and its audit history.

The B737 example uses fictional TRAIN-B737-DOCCHANGE-001-R01, source record TRAIN-B737-EO-002-R01 and **Other Approved Engineering Source**. Its EO and work types are **Document Change**, compliance method **Reference Only**, and control mode **One Time**. It demonstrates document-control approval only. It authorizes no physical work, AD/SB compliance, counter changes, stock movement or release. Three different functional actors save their decisions. No PE or Directive is created. The earlier AD-origin EO and its unknown maintenance history remain.

![Source-authority EO after independent reload](/img/guide/1.1/fig-082.jpg)

<p className="figcaption"><strong>Figure 17.5</strong> Source-authority EO after independent reload</p>

Source instruction, observed workflow and saved outcomes.

If an approval response is uncertain, check saved status and signatures before contacting support or retrying. An accepted decision must not be repeated for a screenshot.
