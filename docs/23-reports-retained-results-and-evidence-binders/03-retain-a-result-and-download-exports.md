---
title: "Retain a result and download exports"
slug: retain-a-result-and-download-exports
chapter: 23
chapter_title: "Reports retained results and evidence binders"
sidebar_position: 2
pagination_prev: "reports-retained-results-and-evidence-binders/build-and-save-a-private-report"
pagination_next: null
---

1. With the intended definition loaded, select **Create Snapshot** once.

2. Inspect **Report History**: definition/dataset, generated UTC time, classification, row count and result hash. A preview alone is not a saved result. Export generation also creates its own retained run.

3. Select **CSV** or **XLSX**, wait for **Artifact generated**, then use the download link. Save to the approved location; the exercise uses D:.

4. Inspect the downloaded data. Compare column order, filter, stable IDs and row count with the retained result. XLSX includes a **Metadata** sheet. Distinguish its result hash from the checksum of the downloaded file.

5. Reload and verify the private definition, retained history and available artifact remain. Another account does not gain access to private definitions, runs or artifacts merely by holding a similar functional role.

![Correct XLSX generated from the loaded 13-column definition](/img/guide/1.1/fig-110.jpg)

<p className="figcaption"><strong>Figure 23.2</strong> Correct XLSX generated from the loaded 13-column definition</p>

The retained B737 CSV and XLSX example contains the same six CLOSED package IDs at its generation time. This is an historical result, not the current installation count. Retained exports keep their original configuration and generation time; review metadata before choosing an exercise file.

{/* generated guide navigation */}

### Related paths

Open a recipe as needed. See [serialized usage and storage calendar work](/guide/reports-retained-results-and-evidence-binders/reporting-serialized-usage-and-storage-calendar-work), [aircraft maintenance planning and compliance report](/guide/reports-retained-results-and-evidence-binders/generate-an-aircraft-maintenance-planning-and-compliance-rep), or [historical evidence binder](/guide/reports-retained-results-and-evidence-binders/compile-a-historical-evidence-binder).
