---
title: "Set supply sources reserve and issue"
slug: set-supply-sources-reserve-and-issue
chapter: 21
chapter_title: "Inventory materials and tools"
sidebar_position: 5
pagination_prev: "inventory-materials-and-tools/choose-eligible-lots-and-exact-units"
pagination_next: "inventory-materials-and-tools/tool-return-and-inspection"
---

1. Open **Material Requests** or **Tool Requests** and select the existing Request Order. Inspect its Work Package, aircraft, requested quantities and status.

2. Select **Supply Sources**. Choose the observed **Source locations**, enter **Required-on date**, **Reason** and **Evidence reference**, then **Confirm supply sources**. A selected parent includes its active descendants. Existing reservations keep their original binding/history.

3. Review the normal reservation proposal. Eligible stock is selected before FEFO sorting; ordering uses expiry, original receipt and stable internal identity. Expired, unknown-expiry, unresolved, blocked or unsuitable controlled stock is not made eligible by an override.

4. To record an evidenced alternative order, select **Choose exact lots**. Inspect **Original FEFO proposal**, exact source positions, expiry/receipt and available quantities. Enter **Quantity to hold** and **Chosen order**, plus **Reason for changing FEFO (required)**. Select **Review selected holds**, then **Confirm selected holds**.

5. Inspect **Reservation History**, exact source/lot bindings and the recorded reason. A manual choice cannot exceed available stock or silently replace another reservation.

6. Use the existing issue/checkout review for the reserved stock. Confirm the actual recipient, exact sources and quantity before **Post Issue** or tool checkout. Inspect **Issue History** or authoritative custody movements afterward.

If eligibility changes before issue, **Release/reallocation required** remains visible. Review the blocked hold, explicitly release its unfulfilled part, and create a reviewed eligible allocation. Do not change the old lot's expiry or silently substitute another lot merely to issue. Actual observed examples: expired-hold release, eligible reallocation, retained issue/allocation histories after recovery.

Tool commitments use peak overlapping demand over their time windows; two disjoint bookings do not consume two simultaneous units. Physical outstanding loans and pending/failed inspection portions remain protected. Ending/cancelling an RO does not physically return a loan or erase its issued history.
