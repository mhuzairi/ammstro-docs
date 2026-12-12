---
title: "Validate and route"
slug: validate-and-route
chapter: 8
chapter_title: "Baseline readiness and status reconciliation"
sidebar_position: 5
pagination_prev: "baseline-readiness-and-status-reconciliation/create-and-resume-an-update"
pagination_next: "baseline-readiness-and-status-reconciliation/complete-domain-reviews"
---

1. Open Validate and select Run validation.

2. Review timestamp, identity, counter, task/check and source blockers. Retain a failed batch and its original source. Staged batches do not accept replacement uploads; use a separately reviewed corrected source/reference and a new draft when correction is required. Resume a failed batch to review its retained validation issues. Upload source and Add record are disabled after staging; corrected evidence requires its own reviewed source/reference and new draft.

3. In Review & route, route the AJL stream to MOC and the maintenance-accomplishment stream to Tech Records.

4. Inspect Results. Pending domain review is not committed utilization or accepted Check History.

Mixed batches can be only partially committed. Do not represent a successfully accepted AJL as completion of its still-pending maintenance row.
