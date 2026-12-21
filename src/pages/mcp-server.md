---
title: MCP server
description: Connect Claude or any MCP client to the AMMS user guide.
---

# Use the guide from your AI assistant

The AMMS user guide is available as an **MCP server**, so Claude, ChatGPT, Cursor, VS Code and other MCP clients can search it and read procedures while they help you.

```text
https://docs.ammstro.com/mcp
```

Transport: Streamable HTTP. No sign-in is required; the server is read-only.

## Connect

**Claude (web, desktop, mobile):** Settings → Connectors → *Add custom connector* → paste the URL above.

**Claude Code:**

```bash
claude mcp add --transport http ammstro-docs https://docs.ammstro.com/mcp
```

**Cursor / VS Code / other clients** (`mcp.json`):

```json
{
  "mcpServers": {
    "ammstro-docs": { "url": "https://docs.ammstro.com/mcp" }
  }
}
```

Clients that only speak stdio can bridge with `npx mcp-remote https://docs.ammstro.com/mcp`.

## Tools

| Tool | What it does |
|---|---|
| `search_docs` | Ranked full-text search across every procedure. Optional `role` (e.g. *Planner*) limits results to that role's learning path; optional `chapter`. |
| `get_doc` | Full page as Markdown: steps, tables, figure links, previous/next page. |
| `list_chapters` | Start Here and the ordered table of contents for all 24 chapters and the reference section. |
| `get_glossary_term` | Meaning of AMMS terms and abbreviations (AJL, LDND, BCLH, PPC, DDL…). |
| `get_troubleshooting` | Matches a symptom to the guide's *check and next action*, with related pages. |
| `get_learning_path` | Chapters and handoffs for each of the 13 roles. |

## Editors: propose a new revision

Guide editors (GitHub collaborators on [mhuzairi/ammstro-docs](https://github.com/mhuzairi/ammstro-docs)) connect a second server:

```text
https://docs.ammstro.com/mcp/editor
```

Add it as a custom connector and **sign in with GitHub** when prompted. Anyone else is refused. On top of the read tools it adds:

| Tool | What it does |
|---|---|
| `whoami` | Shows your GitHub account and whether you may propose updates. |
| `start_revision_upload` | Gives you a private, 60-minute link to upload the new Word file (and optional PDF). |
| `list_changes` / `get_change` | Follow proposals: conversion report, preview link, review status. |
| `publish_change` | Publish a proposal to the live site once its conversion has passed. |

The upload accepts a Word source and optional PDF. Changes to site navigation, learning order and MCP presentation are maintained in the docs repository.

Every upload becomes a **pull request**. It's converted automatically, the previous revision is archived, and a preview is built. **Nothing is live until it is published.** Check the preview first. Every publication is recorded on GitHub with who published it.

## Try asking

- *"Using the AMMS guide, how do I unlock a locked user account?"*
- *"My Work Package won't start. What should PPC check?"*
- *"What does BCLH mean and where is it used?"*
- *"I'm a new planner. What should I read first?"*

:::note
The server answers from the published revision of the guide (see the revision label in the site header). Training examples use fictional B737 records and confer no maintenance certification or operational release; apply your organization's approved procedures and authority.
:::
