---
title: "Importing separate counter evidence"
slug: importing-separate-counter-evidence
chapter: 3
chapter_title: "Aircraft Phase In"
sidebar_position: 3
pagination_prev: "aircraft-phase-in/create-and-stage-a-phase-in-session"
pagination_next: "aircraft-phase-in/validate-and-commit-the-baseline"
---

1. Use Phase-In for the correct tenant, aircraft and source bundle. At upload and mapping, review airframe, engine position and APU ownership separately. Confirm the fitted physical serial and effective time for every component reading or dated Last Done fact. The displayed install position can change while the physical unit retains its own history.

2. Where the controlled LDND layout uses `last_done_date`, `last_done_ac_hours`, `last_done_ac_cycles`, `last_done_engine_hours`, `last_done_engine_cycles`, `last_done_apu_hours` or `last_done_apu_cycles`, map each supplied value to its own track. Leave unobserved values blank. Enter zero only if supported by the source. Use the date format shown by the upload template or browser field. For example, 02/12/2026 is represented as `2026-12-02` when the CSV contract specifies ISO dates. Review effective timestamps in UTC where requested.

3. Stage and validate before committing or distributing. Investigate any missing or ambiguous serial, position, date or matching counter instead of falling back to aircraft FH. Review separate Local Modification and hard-time evidence on the same basis. A supported engine SB source may omit Next Due columns. Absence is a missing fact.

4. Review each staged and distributed result in the native workflow. A legacy component Next Due with no sourced Last Done remains a reconciliation item. An imported dated Last Done is supporting evidence. A native signed accomplishment still requires its normal workflow. After distribution, verify the expected typed result in LDND and Forecast. Use the controlled correction or reconciliation route for a discrepancy.

**Purpose:** establish the aircraft identity and controlled inherited baseline, validate it, commit it once and verify its distribution to the owning modules.

**Responsible roles:** the authorized Phase-In operator stages reviewed sources; the permitted reviewer/commitment owner resolves required validation and commits the baseline. Engineering/Records own later source and currentness corrections.

:::info[Before you begin]

The approved aircraft identity/type, source manifest and complete reviewed baseline files. Check for an existing aircraft/session and inspect its saved state before creating another. Original datasets remain unchanged except an explicitly controlled filtered copy.

:::

Use **Resume Draft Phase-In** from Phase-In to resume the appropriate existing draft at its saved stage. Review the retained aircraft type, owner and drawing-group scope when opening or editing a draft. A restart that discards downstream draft work requires the UI confirmation. Keep committed or distributed evidence under controlled correction and reconciliation.

![The Phase-In entry screen before importing or committing maintenance evidence.](/img/guide/1.1/fig-013.png)

<p className="figcaption"><strong>Figure 03.1</strong> The Phase-In entry screen before importing or committing maintenance evidence.</p>
