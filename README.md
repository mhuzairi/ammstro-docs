# AMMSTRO Docs

Source for **docs.ammstro.com** — the AMMS user guide as a Docusaurus portal.

## Update a revision
1. Put the new Word file in `source/` and run  
   `python3 scripts/convert/convert.py source/<guide>.docx .`  (needs `pip install python-docx pymupdf`)  
   Replace `static/AMMS_User_Guide_Rev_1_1.pdf` with the PDF export of the same revision.  
   (A PDF can also be converted directly, but the Word file gives cleaner headings, tables and full-resolution figures.)
2. Update the PDF link and version label in `docusaurus.config.js`.
3. `npm run build` locally, then open a pull request. Vercel posts a preview URL; merge to `main` to publish.

## Develop
```
npm install
npm start
```
