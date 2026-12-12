---
title: "Locations business settings and unresolved stock"
slug: locations-business-settings-and-unresolved-stock
chapter: 21
chapter_title: "Inventory materials and tools"
sidebar_position: 1
pagination_prev: null
pagination_next: "inventory-materials-and-tools/receive-and-import-exact-identities"
---

**Purpose:** receive, locate, allocate and account for controlled stock, including its documents, condition and periodic controls.

**Responsible role:** the authorized Stores/SCM user. Planning or Production Control owns the Work Package demand; the recipient owns use and return; the authorized controller owns evidenced condition, expiry and inspection decisions.

:::info[Before you begin]

The correct organization, approved locations and business time zone; exact part/lot/serial identities; source documents and quantities; and the intended request/package/window when fulfilling maintenance demand. Use approved new deliveries for Receiving and approved opening data for imports. In the local B737 exercise, working files and downloads belong on D:.

:::

**Open:** Inventory, then the relevant stock, request, receipt, document, control or history tab. Read the displayed Inventory as of time. Physical quantity, available quantity, condition, shelf life, calibration and inspection are separate facts.

1. In **Inventory Management**, select **Manage Locations**. Review the code, hierarchy, location type and active state. Use **Create Location** for a new governed location or **Save Changes** for an authorized edit, with the required reason/reference. Do not deactivate a location that still has stock, commitments or inspection-held portions; resolve the displayed blocker through its owning workflow.

2. Select **Inventory Settings**. Enter the business time zone, then **Review impact**. Read stock and reservation eligibility changes. Record **Reason** and **Evidence reference**, then **Confirm settings**. Changing any input requires a new impact review. Settings do not move stock or reset source history.

3. For unmapped legacy stock, select **Resolve Locations** → **Resolve Stock Locations**. Select **Unresolved stock**. Enter each observed destination and its **Whole destination quantity**; use **Add Destination** for a split.

4. Attribute every displayed returned inspection portion to the destinations as well. Enter explicit zero where no part of that return is present. Whole quantities and every held portion must conserve their original totals. Enter **Reason** and **Source reference**, then **Record Location Resolution**.

5. Review retained original commitments through **Review … commitment**. Where permitted, **Release Unfulfilled Legacy Hold** releases only its unfulfilled quantity. Existing issue/checkout, return and reservation identities are retained; perform a separate supported allocation for a new hold.

Location resolution is a zero-net attributed ledger correction, not a new receipt or an assertion that a historical physical move occurred. Unresolved quantities remain blocked until their exact attribution is verified. Do not create an extra opening receipt to compensate.
