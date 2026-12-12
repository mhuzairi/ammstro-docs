---
title: "Selecting and verifying a backup destination"
slug: selecting-and-verifying-a-backup-destination
chapter: 24
chapter_title: "Licensing backup and recovery"
sidebar_position: 3
pagination_prev: null
pagination_next: "licensing-backup-and-recovery/capture-and-verify-a-backup"
---

In the Platform Owner console open **Backup & Restore**. Existing Local/Server Storage and S3 policies remain available with their current workflow. For a new approved destination, use the relevant card and keep the test and verification evidence with the backup record.

| Destination | Supported setup |
|---|---|
| NAS | A private SMB/NFS filesystem already mounted on the AMMS server by infrastructure staff. Use the registered mount and bounded folder. A missing or changed mount must fail without writing to server storage. Enter no SMB/NFS credentials in the application. |
| Google Drive | A dedicated Google Workspace My Drive folder already available to the configured app under its limited grant. Use the exact selected folder in the organization-managed account. |
| OneDrive | A dedicated OneDrive for Business folder in the authorized account's own Microsoft 365 drive. Use the exact selected folder and company-managed consent. |

The cloud paths cover the dedicated organizations' own drives. Personal Google One, Shared Drives, consumer OneDrive and SharePoint are outside this release's supported selection. Establish the approved confidential OAuth client and verify the intended account and folder before consent. Avoid sharing tokens, secret values, paths holding keys, or recovery instructions in screenshots.

1. Open the destination card, enter the approved details, and use **Test connection**. Watch for unavailable mount, wrong account/folder, revoked consent or quota errors. Complete authorization on the supported company provider only when approved.

2. Save the tested destination. Reopen it and confirm its displayed status, exact namespace and approved schedule. Use **Back Up Now** for an authorized manual capture.

3. Open the job's **Inspect** detail and use **Verify integrity**. Confirm the verified encrypted off-host object was read back. Keep the recovery key in separate operator custody. A completed upload alone is insufficient for recovery.

4. Review restore compatibility, required acknowledgments and wording, and request approval from the independent recovery operator. Perform restoration through the protected native process. Keep the retained source generation and proof required by the restore operator.

AMMS-dev exposes the new cards with no remote destinations configured. NAS transport and provider scenarios in the software test use synthetic fixtures. Real Linux NAS enrollment, live company provider qualification and MHS rollout are separate.

Role: **Platform Owner**, with a separate authorized **recovery operator** for restore approval. Tenant administrators manage tenant users; they do not issue deployment licences or approve their own recovery requests.

Learning outcome: inspect entitlement, capture and verify a deployment backup, assess compatibility, request an authorized same-root restore and verify the recovered business records and documents.

Training evidence: scoped licence installation, populated capture/integrity/compatibility, separate operator approval, actual supervisor restore COMPLETE and post-restart functional/byte continuity are verified in the owned synthetic installation. Use the restore procedure only in an authorized deployment-wide exercise window.

![The Platform Owner sees the three new destination cards. The empty approved profile selectors indicate no service was configured in this fixture.](/img/guide/1.1/fig-113.png)

<p className="figcaption"><strong>Figure 24.1</strong> The Platform Owner sees the three new destination cards. The empty approved profile selectors indicate no service was configured in this fixture.</p>
