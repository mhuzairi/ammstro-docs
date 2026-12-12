---
title: "Create and stage a Phase In session"
slug: create-and-stage-a-phase-in-session
chapter: 3
chapter_title: "Aircraft Phase In"
sidebar_position: 2
pagination_prev: "aircraft-phase-in/prepare-the-source-and-authority"
pagination_next: "aircraft-phase-in/importing-separate-counter-evidence"
---

1. Open Phase-In. In the verified empty training installation, this opens the Phase-In Pipeline directly at Identity & Baseline, with No Active Session. The old runbook's New Phase-In button is not present in this state.

2. If a matching draft already appears under Resume Draft Phase-In, check registration/MSN and select Resume and wait for the saved session to finish loading before selecting the next stage. Reuse that session rather than creating a replacement.

3. Choose the correct intake mode. The B737 source-preservation lesson uses Lessor Transfer.

4. Search Aircraft Type / Variant and select the reviewed known type. If the exact type is absent, use the supported provisional-type option with approved manufacturer/model/variant/category information; do not silently select a different variant. The synthetic B737 example registered 737-4M0SF this way.

5. Enter Registration, MSN, Operator, Baseline As-Of Date, Date of Manufacture and the mode-specific effective date. Boeing requires Line Number and Variable Number; Airbus requires FSN. Use authoritative identity evidence in real work. Fictional training values are listed separately in the preparation packet and do not establish actual effectivity.

6. Enter reviewed baseline FH/FC in their displayed units. Unknown assembly counters remain unresolved; do not copy airframe counters into them.

7. Select Establish Identity once. Verify the saved session and aircraft identity and the Bulk Ingestion workspace. This establishes a draft, not an active/accepted baseline.

8. Open the staged-file workflow and choose the intended transfer files through Browse Files.

9. Keep the AMP programme file separate: the B737 734\_amp.csv belongs to Engineering AMP import.

10. Wait for the staged manifest analysis to complete. Review each category, mapping and blocker before ingestion. Refresh Manifest or reload/resume to confirm saved rows; repeating the same filename/content must retain its upload identity. If a request fails, preserve the draft and report its visible error rather than bypassing staging.

11. Check engine/APU directive ownership, QEC/APU/component attachment and assembly identifiers against source evidence. A filename or position label alone does not prove physical continuity.

{/* generated guide navigation */}

### Related paths

At staging and mapping, review [separate counter and physical identity evidence](/guide/aircraft-phase-in/importing-separate-counter-evidence) before ingestion. For an interrupted or refused draft, see [Resume and correct safely](/guide/aircraft-phase-in/resume-and-correct-safely). See [Retain designated historical records](/guide/aircraft-phase-in/retain-designated-historical-records) for the applicable source-retention branch.
