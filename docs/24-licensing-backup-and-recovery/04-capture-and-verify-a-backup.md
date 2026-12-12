---
title: "Capture and verify a backup"
slug: capture-and-verify-a-backup
chapter: 24
chapter_title: "Licensing backup and recovery"
sidebar_position: 4
pagination_prev: "licensing-backup-and-recovery/selecting-and-verifying-a-backup-destination"
pagination_next: null
---

1. Open **Backup & Restore**. Check deployment health, capture availability and the exact installation.

2. In **Local / Server Storage**, select the approved destination, **Test Location**, then **Save tested location**. The training default packages directory is inside the owned installation.

3. Select **Back Up Now** once. Record the accepted job ID and follow that same job until **SUCCESSFUL / PASSED**. A temporary connection outage during controlled capture does not justify submitting another job.

4. Select that backup's **Inspect**. Record its backup ID and completion time.

5. Select **Verify integrity**, then **Check compatibility**. Selecting the backup again in a fresh session requires verification again before compatibility is enabled.

6. Review deployment, affected tenants, build, rollback plan and expected write outage. Compatibility does not mean a restore has occurred.

![Verified backup and compatible restore impact](/img/guide/1.1/fig-115.jpg)

<p className="figcaption"><strong>Figure 24.3</strong> Verified backup and compatible restore impact</p>

{/* generated guide navigation */}

### Related paths

For an applicable recovery case, see [Understand a compatibility refusal](/guide/licensing-backup-and-recovery/understand-a-compatibility-refusal) and [Request and complete a controlled restore](/guide/licensing-backup-and-recovery/request-and-complete-a-controlled-restore).
