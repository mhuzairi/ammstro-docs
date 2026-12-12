# AMMSTRO Docs

Source for **docs.ammstro.com** — the AMMS user guide as a Docusaurus portal.

## Update a revision
1. Put the new Word file in `source/` and run  
   `python3 scripts/convert/convert.py source/<guide>.docx .`  (needs `pip install python-docx pymupdf`)  
   Normally done automatically: editors upload through the MCP editor and the convert-revision workflow does the rest.  
   (A PDF can also be converted directly, but the Word file gives cleaner headings, tables and full-resolution figures.)
2. Update the PDF link and version label in `docusaurus.config.js`.
3. `npm run build` locally, then open a pull request. Vercel posts a preview URL; merge to `main` to publish.

## Develop
```
npm install
npm start
```

## MCP server
`api/mcp.js` serves the guide to AI assistants at **https://docs.ammstro.com/mcp** (Streamable HTTP, read-only).
Its index `api/_data/docs-index.json` is regenerated from `docs/` on every build (`npm run mcp-index` to do it by hand).
Editors (repo collaborators) can propose and publish revisions via /mcp/editor (GitHub sign-in).
Connection instructions for users: https://docs.ammstro.com/mcp-server
