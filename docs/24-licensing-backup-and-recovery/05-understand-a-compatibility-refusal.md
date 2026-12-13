---
title: "Understand a compatibility refusal"
slug: understand-a-compatibility-refusal
chapter: 24
chapter_title: "Licensing backup and recovery"
sidebar_position: 5
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Understand a compatibility refusal"
---

Integrity proves the package bytes match their manifest. Compatibility additionally checks identity, paths, schema, keys and licensing safety. A valid package may still be unsuitable.

The supervised recovery path can restore earlier business state only when the complete verified installed licence history matches. It retains the highest verified time, any clock-rollback latch and licensing audit history. It does not replace installed licences or create entitlement. A backup from an older issuance sequence remains refused. Capture a new recovery point after an authorized licence change.

![Older issuance remains refused after integrity passes](/img/guide/1.1/fig-116.jpg)

<p className="figcaption"><strong>Figure 24.4</strong> Older issuance remains refused after integrity passes</p>

Retain the exact refusal and backup ID for support. Do not delete locks, edit safety records, relocate protected roots or force compatibility. Qualified safety checks and native previews.
