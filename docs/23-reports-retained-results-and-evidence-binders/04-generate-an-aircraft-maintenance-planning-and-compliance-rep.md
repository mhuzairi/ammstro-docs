---
title: "Generate an aircraft maintenance planning and compliance report"
slug: generate-an-aircraft-maintenance-planning-and-compliance-rep
chapter: 23
chapter_title: "Reports retained results and evidence binders"
sidebar_position: 4
pagination_prev: null
pagination_next: null
sidebar_label: "Related · Generate an aircraft maintenance planning and compliance report"
---

1. In **System Reports**, select the aircraft and **Live/current** or **Immutable forecast snapshot**. For snapshot mode, select the exact snapshot.

2. Read the source and limitation notes, then select **Generate System Report**.

3. Review the retained result, section coverage and source references. Snapshot mode fixes the selected Forecast Engine input; other sections can include current Work Packages, publications and resources. It is a mixed-source report.

4. Generate the supported XLSX and inspect its sections and metadata. A retained system run can be reopened using **Load System Report** in Report History. Loading that run reads its stored payload; it does not regenerate it.

The illustrated retained active/upcoming section contains two Draft packages; its general register separately contains the then-current CLOSED packages. The System Reports cards summarize that stored payload. A new builder preview has its own dataset and configuration; inspect the actual section rows and metadata.

![Stored active/upcoming section summary and its separate builder preview](/img/guide/1.1/fig-111.jpg)

<p className="figcaption"><strong>Figure 23.3</strong> Stored active/upcoming section summary and its separate builder preview</p>

Read section warnings and limits. A protected dataset can be unavailable to the current role, and **truncated** means the section did not retain every source row. The B737 example retains the selected Forecast snapshot's stale-source flag. These conditions remain visible; generation does not clear them or grant technical approval. Both source modes, exact exports and retained history.
