---
title: "Compile a historical evidence binder"
slug: compile-a-historical-evidence-binder
chapter: 23
chapter_title: "Reports retained results and evidence binders"
sidebar_position: 5
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Compile a historical evidence binder"
---

1. Sign in with the authorized Tech Records role. Open **End-of-Lease Evidence Binder**, select the aircraft and review eligible cold-storage files.

2. Select the intended files. The B737 example uses the separately archived **check\_history.csv** and **utilisation.csv** from Phase-In.

3. Enter a clear generation reason. Enter former operator/registration and source period only when known; leave the B737 example's unknown values blank.

4. Select **Generate binder** once. Verify revision, selected file count and package checksum, then use **Download frozen ZIP**.

5. Inspect the ZIP manifest, both archived manifests and both evidence files. Compare each packaged-file checksum. The original-upload hash and the hash of an archived export describe different byte representations.

6. Confirm compilation added no accepted utilization, check-history credit, component life, Last Done or directive accomplishment. In this exercise, all 106 tracked current business tables remain unchanged across Reporting.

![One frozen binder containing the two historical evidence files](/img/guide/1.1/fig-112.jpg)

<p className="figcaption"><strong>Figure 23.4</strong> One frozen binder containing the two historical evidence files</p>

PPC report access does not grant binder access. The native exercise verifies PPC binder denial, private-report denial to another user and foreign-tenant denials. Keep missing or unavailable artifacts visible for support; do not change roles, source data or licence records to bypass a refusal.
