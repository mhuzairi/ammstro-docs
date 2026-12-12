---
title: "Upload map and record the returned work"
slug: upload-map-and-record-the-returned-work
chapter: 14
chapter_title: "External MRO handover and return"
sidebar_position: 6
pagination_prev: "external-mro-handover-and-return/establish-actual-supply-separately"
pagination_next: null
---

1. Open the exact issued package's BOW workspace. Under **Upload returned DFP package**, enter the unique return reference and choose the controlled file(s).

2. Select **Upload return** and wait for success. Check retained filename, byte count and checksum. In the duplicate exercise, uploading the identical PDF again retains one checksum-matched file rather than creating another file.

3. For the supplied consolidated example, choose **Map unmapped orders** and enter the reviewed mapping reason. The file must actually cover every mapped Task Order. Match exact identities, not filename similarity.

4. Select **Record all results** only when the controlled source supports the same DONE disposition, performed date, certifier and counter values for all issued Task Orders. Enter the requested date, certifier, reference and FH/FC. Leave genuinely unknown optional counters blank; do not substitute zero. Mixed task outcomes require review with the Records owner rather than using this bulk shortcut to manufacture common values.

5. Read **Current returned results**. Scroll through every row and compare Task Order, disposition, date, FH/FC, certifier, reference and finding/deviation with the controlled returned source. **Not supplied** is not a positive finding clearance. A reported DONE disposition still requires Records acceptance.

6. PPC selects **PPC reconcile** only when files, explicit mappings and results are complete. Review the reason and confirm. Expect PPC\_RECONCILED. Missing data remains blocked; reconciliation itself does not close the package.

To correct a mapping, upload the replacement DFP and select the exact **Current mapping** and **Replacement DFP**. Choose **Supersede mapping** and give the correction reason. **DFP mapping history** retains the original link. PPC reconciles the corrected return again. Records requires one current mapping per Task Order and verifies the selected file against its saved checksum and size before acceptance.

![Current returned fields available to Records](/img/guide/1.1/fig-069.jpg)

<p className="figcaption"><strong>Figure 14.2</strong> Current returned fields available to Records</p>

{/* generated guide navigation */}

### Related paths

When correction is needed, see [Superseding an MRO DFP mapping](/guide/external-mro-handover-and-return/superseding-an-mro-dfp-mapping) and [Records rejection, correction and acceptance](/guide/external-mro-handover-and-return/records-rejection-correction-and-acceptance). For the Records handoff, see [Tech Records review and closure](/guide/tech-records-review-and-closure/load-the-selected-review-before-drawing-conclusions). After the owning reviewers verify the saved acceptance and closure, [verify the downstream results](/guide/external-mro-handover-and-return/verify-downstream-results).
