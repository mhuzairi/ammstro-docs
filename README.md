# AMMSTRO Docs

Source for **docs.ammstro.com** — the AMMS user guide as a Docusaurus portal.

## Update a revision
1. Put the new PDF in `static/` (replacing the old one) and run  
   `python3 scripts/convert/convert.py static/<guide>.pdf .`  (needs `pip install pymupdf`)
2. Update the PDF link and version label in `docusaurus.config.js`.
3. `npm run build` locally, then open a pull request. Vercel posts a preview URL; merge to `main` to publish.

## Develop
```
npm install
npm start
```
