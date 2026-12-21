---
title: "Validate and commit the baseline"
slug: validate-and-commit-the-baseline
chapter: 3
chapter_title: "Aircraft Phase In"
sidebar_position: 5
pagination_prev: "aircraft-phase-in/importing-separate-counter-evidence"
pagination_next: "aircraft-phase-in/return-after-commitment-without-repeating-intake"
---

1. Resolve each remaining staged blocker by supported mapping or controlled exclusion with its reason. Do not remove a blocker by inventing counters or attaching a record to an unrelated unit.

2. Select Ingest Ready Files once and wait for the complete result.

3. Review normalization, separation and assembly ownership. Check the exact retained source and the records proposed for the aircraft.

4. Use Run Validation in 2. Bulk Ingestion after ingestion is complete. In 3. Sandbox & Separation, review issues and use Run Separation only when its gate is satisfied. Wait for each action to finish before starting the next.

5. In 4. Commitment, review readiness and supply the Commitment Authorization Reference and, for STSE, the required CAMO Head Delegation Reference. Commit only after authorized review and validation; synthetic references do not establish real operator authority.

6. In this build Commit Baseline & Distribute starts commitment and then distribution. Wait for the final result and verify saved distribution status; an active aircraft or allocated run ID alone does not prove distribution completed. The B737 run took 12m13s. If interrupted, check saved state with the support owner before repeating the command.

7. Open Fleet, select the aircraft, then Status Update & Reconciliation. Scroll to the read-only Phase-In Baseline / Baseline Import Summary and verify LOCKED BASELINE, snapshot/date and counters. Use the owning role for currentness and batch actions; a denied batch read is not an empty-history confirmation.

Commitment does not establish that the aircraft is current through today or airworthy for operation. Use the currentness/reconciliation workflow for later records, preserving the baseline as historical reference.
