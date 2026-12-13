---
title: "Review an operational DDL decision"
slug: review-an-operational-ddl-decision
chapter: 19
chapter_title: "Operational defects DDL and maintenance NRCs"
sidebar_position: 3
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Review an operational DDL decision"
---

Open Operations → AJL / MOC → Findings & DDL → DDL and select the exact source. Compare the aircraft, finding and AJL identities with the retained source. **Authoritative record** contains saved data. An unassigned basis, category or target stays unassigned; the dropdown choices under **Apply deferment** are a proposal until a controlled decision is saved.

Choose **Accept DDL** when permitted after independent review. Acceptance retains dispatch blocking. Before applying deferment, check the active expiry policy, reviewed basis/category and source limit, actual rectification context and operational limitations. Enter the real context reference from its owning workflow. A missing policy or target is a prerequisite to resolve, not a field to bypass with invented text.

The form retains unsaved decisions through same-record detail refreshes. **Refresh Detail** rechecks the saved record. A change of record, state or authority prevents stale edits from being restored. Closing a dirty form asks whether to discard it. If a response is uncertain, review saved state before another decision; a confirmed save followed by a refresh failure still needs a fresh read.

To apply the reviewed deferment:

1. Verify the actual package reference and planned completion with Planning.

2. Enter category, basis type/reference, explicit expiry, rectification context and exact context reference. Enter **Target completion (local time)** or the applicable reviewed FH/FC limit. Leave inapplicable readings blank.

3. Record the operational limitations and choose **Apply Deferment** once.

4. Reopen the saved DDL and compare its status, source, expiry, target and completion with the reviewed proposal. The server refuses a completion after the configured expiry. If the response is uncertain, read saved state before retrying.

The Supervisor saves this example normally. An independent MOC login and reload confirm deferred status, categoryA/MEL, TRAIN-MEL-B737-001-R01,27 October expiry and the planned package completion at26 October18:00 local (10:00 UTC). The fictional limitations remain visible. This record exercise supplies no real dispatch authority. Planned work is not accomplishment: rectification, task signatures, Records acceptance and evidence-based DDL closure remain separate.
