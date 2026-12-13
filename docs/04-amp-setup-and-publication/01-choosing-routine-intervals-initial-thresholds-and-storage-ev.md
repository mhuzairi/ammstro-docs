---
title: "Choosing routine intervals initial thresholds and storage events"
slug: choosing-routine-intervals-initial-thresholds-and-storage-ev
chapter: 4
chapter_title: "AMP setup and publication"
sidebar_position: 4
pagination_prev: "amp-setup-and-publication/review-task-authority"
pagination_next: "amp-setup-and-publication/configure-and-confirm"
---

Confirm the reviewed control class and tracking basis before publication. Keep operational tasks and Event Triggered tasks in their existing classes. A storage calendar is a mapping for an Event Triggered task. It is authorized through the approved event and aircraft mapping, with separate authority for first due and repeat cadence. Do not infer a cadence from the aircraft type or create a utilization counter for storage.

Use a first-due threshold only where the AMP source explicitly establishes it. For a fictional one-time threshold at 100 FH, 99 FH is below threshold and 100 FH creates one due item. Once that item has an accepted accomplishment, it no longer recurs. A separately approved repeating task still follows its own interval. For recurring calculations, verify that the interval and accepted Last Done use the same exact counter and subject.

**Purpose:** import a reviewed programme, establish task-control authority and lineage, assess impact and publish the authorized revision.

**Responsible roles:** TSE\_AMP prepares source/configuration; the permitted STSE/CAMO reviewer confirms task-control decisions. Publication authorization is a separate action-specific gate; preparation or an administrator menu does not replace it.

:::info[Before you begin]

The intended aircraft type, controlled source/revision, reviewed task classifications/cadences/policies, source manifest and predecessor information. An imported draft is not an approved active programme.

:::

Use distinct authorized actors for AMP preparation and publication wherever the controlled workflow requires two-person approval. Resolve applicability and classification holds before an independent actor approves publication. A read-only active revision remains the reference for downstream use.
