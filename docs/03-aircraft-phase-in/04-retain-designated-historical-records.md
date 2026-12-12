---
title: "Retain designated historical records"
slug: retain-designated-historical-records
chapter: 3
chapter_title: "Aircraft Phase In"
sidebar_position: 4
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Retain designated historical records"
---

The recorded B737 identity save opens Bulk Ingestion with the same saved session. This is the original intake milestone; the continuing cohort must resume its existing aircraft rather than repeat identity creation.

![Saved identity opens the same session in Bulk Ingestion](/img/guide/1.1/fig-014.jpg)

<p className="figcaption"><strong>Figure 03.2</strong> Saved identity opens the same session in Bulk Ingestion</p>

1. Find the history file in the staged manifest.

2. Where the approved intake treatment is retention without operational ingestion, select Bypass to Cold Storage (Do Not Ingest).

3. Select once and wait for the archived result. This build acts directly and records cold\_storage\_bypass; it does not open a reason/confirmation dialog.

4. Verify that the file is cold-stored and excluded from ready-file ingestion.

5. Confirm that the action has not changed current aircraft FH/FC or Last Done/Next Due.

The B737 lessor-transfer example applies this to utilisation.csv and check\_history.csv. Their earlier registrations and historical values remain evidence; cold storage does not establish current operational counters or maintenance credit.
