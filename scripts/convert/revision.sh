#!/usr/bin/env bash
# Convert the uploaded Word source into the site, archiving the previously published revision.
# Inputs (committed by the MCP editor upload): source/AMMS_User_Guide.docx, source/revision.json, optional source/AMMS_User_Guide.pdf
# Writes a Markdown report to $REPORT (default /tmp/convert-report.md).
set -euo pipefail
REPORT=${REPORT:-/tmp/convert-report.md}

NEW=$(jq -r .id source/revision.json)
NEW_LABEL=$(jq -r .label source/revision.json)
CUR=$(jq -r .id revision.json)
CUR_LABEL=$(jq -r .label revision.json)
[[ "$NEW" =~ ^[0-9]+(\.[0-9]+){0,2}$ ]] || { echo "Invalid revision id '$NEW'"; exit 1; }

archived="no"
if [ "$NEW" != "$CUR" ]; then
  if ! { [ -f versions.json ] && jq -e --arg v "$CUR" 'index($v) != null' versions.json >/dev/null; }; then
    echo "Archiving $CUR_LABEL"
    npx docusaurus docs:version "$CUR"
    archived="yes"
  fi
fi

before=$(find docs -name '*.md' | wc -l)
python3 scripts/convert/convert.py source/AMMS_User_Guide.docx . "$NEW" | tee /tmp/convert.log
after=$(find docs -name '*.md' | wc -l)

mkdir -p static/pdf
if [ -f source/AMMS_User_Guide.pdf ]; then
  mv source/AMMS_User_Guide.pdf "static/pdf/AMMS_User_Guide_Rev_${NEW}.pdf"
  pdf_note="uploaded by the editor"
else
  soffice --headless --convert-to pdf --outdir /tmp/pdf source/AMMS_User_Guide.docx >/dev/null
  mv /tmp/pdf/AMMS_User_Guide.pdf "static/pdf/AMMS_User_Guide_Rev_${NEW}.pdf"
  pdf_note="generated from the Word file with LibreOffice (layout may differ slightly from Word's own export)"
fi
cp source/revision.json revision.json

npm run build >/tmp/build.log 2>&1 || { tail -40 /tmp/build.log; echo "Site build failed"; exit 1; }

git add -A docs static revision.json versions.json versioned_docs versioned_sidebars source api/_data src/data/manifest.json 2>/dev/null || true
changes=$(git diff --cached --name-status origin/main -- docs | sed 's#docs/[0-9]*-##' || true)
added=$(echo "$changes" | grep -c '^A' || true)
removed=$(echo "$changes" | grep -c '^D' || true)
modified=$(echo "$changes" | grep -c '^M' || true)

{
  echo "<!-- convert-revision -->"
  echo "### Conversion of ${NEW_LABEL}"
  echo
  echo "| | |"
  echo "|---|---|"
  echo "| Replaces | ${CUR_LABEL} |"
  echo "| Previous revision archived | ${archived} (stays browsable under the version menu) |"
  echo "| Topic pages | ${before} → ${after} (${added} added, ${removed} removed, ${modified} changed) |"
  echo "| Figures | $(grep -o 'figures=[0-9]*' /tmp/convert.log | cut -d= -f2) |"
  echo "| PDF | ${pdf_note} |"
  echo "| Site build | ✅ passed |"
  echo
  if [ -n "$changes" ]; then
    echo "<details><summary>Changed pages</summary>"
    echo
    echo '```'
    echo "$changes" | head -300
    echo '```'
    echo "</details>"
    echo
  fi
  echo "Check the **Vercel preview** linked on this pull request. Approving and merging publishes ${NEW_LABEL} to docs.ammstro.com and the MCP servers."
} > "$REPORT"
cat "$REPORT"
