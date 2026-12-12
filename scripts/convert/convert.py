#!/usr/bin/env python3
"""Convert the AMMS user guide PDF into Docusaurus Markdown pages.

Usage: python3 scripts/convert/convert.py <guide.docx|guide.pdf> <repo-root> <revision-id>
  e.g. python3 scripts/convert/convert.py source/AMMS_User_Guide.docx . 1.2
Figures go to static/img/guide/<revision-id>/ so archived revisions keep their own screenshots.

Structure rules (derived from the Word styles used in the PDF):
  Calibri-Bold 18pt  -> chapter (H1)  -> folder
  Calibri-Bold 13pt  -> topic   (H2)  -> one page per topic
  Bold line matching a level-3 outline entry -> H3 inside the page
  Calibri-Bold 9pt blue "Figure NN.N ..." -> image caption
  Consolas -> inline code, bold spans -> **bold**
  Tables -> Markdown tables (repeated headers across pages merged)
Re-run whenever a new revision PDF is issued; it rewrites docs/ and static/img/guide/.
"""
import json
import os
import re
import shutil
import sys
from pathlib import Path

import pymupdf

from apply_navigation import apply as apply_navigation

PDF, ROOT = sys.argv[1], sys.argv[2]
REV = sys.argv[3] if len(sys.argv) > 3 else "current"
DOCS = os.path.join(ROOT, "docs")
IMG = os.path.join(ROOT, "static", "img", "guide", REV)
LINK_COLOR = 0x0563C1
CAPTION_COLOR = 0x4F81BD


def slugify(s):
    s = re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
    return s[:60].rstrip("-")


def esc(t):
    t = t.replace("\\", "\\\\")
    for ch in "*_[]<>`|{}":
        t = t.replace(ch, "\\" + ch)
    return t


def render(segs):
    """segs: list of (style, text) -> markdown string."""
    merged = []
    for st, tx in segs:
        if merged and merged[-1][0] == st:
            merged[-1][1] += tx
        else:
            merged.append([st, tx])
    out = []
    for st, tx in merged:
        if st == "plain" or not tx.strip():
            out.append(esc(tx))
            continue
        lead = tx[: len(tx) - len(tx.lstrip())]
        trail = tx[len(tx.rstrip()):]
        core = tx.strip()
        if st == "bold":
            out.append(f"{lead}**{esc(core)}**{trail}")
        elif st == "code":
            out.append(f"{lead}`{core}`{trail}")
        elif st == "link":
            out.append(f"{lead}[[LINK:{core}]]{trail}")
    s = "".join(out)
    s = re.sub(r"\s+", " ", s).strip()
    s = s.replace("** **", " ")
    return s


def span_style(s):
    if "Consolas" in s["font"]:
        return "code"
    if s["color"] == LINK_COLOR:
        return "link"
    if "Bold" in s["font"]:
        return "bold"
    return "plain"


def clean_table(rows):
    rows = [[(c or "").replace("\n", " ").strip() for c in r] for r in rows]
    keep = [i for i in range(len(rows[0])) if any(r[i] for r in rows)]
    rows = [[r[i] for i in keep] for r in rows]
    return [r for r in rows if any(r)]


def table_rows(t, words):
    """Rebuild cells from word positions: header gaps define columns, ruled rows define rows."""
    rows = []
    for r in sorted((r for r in t.rows if r.bbox[3] - r.bbox[1] > 8), key=lambda r: (r.bbox[1], -r.bbox[3])):
        if rows and r.bbox[1] >= rows[-1].bbox[1] - 1 and r.bbox[3] <= rows[-1].bbox[3] + 1:
            continue  # nested sub-row of a multi-line row
        rows.append(r)
    def words_in(bb):
        x0, y0, x1, y1 = bb
        return sorted((w for w in words if x0 <= (w[0] + w[2]) / 2 <= x1 and y0 <= (w[1] + w[3]) / 2 <= y1),
                      key=lambda w: (round(w[3]), w[0]))
    if not rows:
        return []
    hw = sorted(words_in(rows[0].bbox), key=lambda w: w[0])
    starts = []
    for w in hw:
        if not starts or w[0] - prev_x1 > 12:
            starts.append(w[0])
        prev_x1 = w[2]
    out = []
    for r in rows:
        cells = [[] for _ in starts]
        for w in words_in(r.bbox):
            ci = max(i for i, x in enumerate(starts) if x <= w[0] + 3) if w[0] + 3 >= starts[0] else 0
            cells[ci].append(w[4])
        out.append([" ".join(c) for c in cells])
    return [r for r in out if any(r)]


def table_md(rows):
    def cell(c):
        return re.sub(r"\s+", " ", esc(c))
    head, body = rows[0], rows[1:]
    lines = ["| " + " | ".join(cell(h) for h in head) + " |",
             "|" + "|".join("---" for _ in head) + "|"]
    lines += ["| " + " | ".join(cell(c) for c in r) + " |" for r in body]
    return "\n".join(lines)


def read_docx(path):
    """Element stream from the Word source (preferred: exact styles, full-resolution images)."""
    import docx
    from docx.oxml.ns import qn
    d = docx.Document(path)
    rels = d.part.rels
    els = []
    img_n = 0

    def para_segs(p):
        segs, imgs = [], []
        for child in p._p.iterchildren():
            runs = []
            link = False
            if child.tag == qn("w:hyperlink"):
                runs = list(child.iterchildren(qn("w:r")))
                link = child.get(qn("w:anchor")) is not None and not child.get(qn("w:anchor")).startswith("_Toc") or True
            elif child.tag == qn("w:r"):
                runs = [child]
            for r in runs:
                for blip in r.iter(qn("a:blip")):
                    imgs.append(rels[blip.get(qn("r:embed"))].target_part)
                text = "".join(t.text or "" for t in r.iter(qn("w:t")))
                text += " " * len(list(r.iter(qn("w:tab"))))
                if not text:
                    continue
                rpr = r.find(qn("w:rPr"))
                fonts = rpr.find(qn("w:rFonts")) if rpr is not None else None
                bold = rpr is not None and rpr.find(qn("w:b")) is not None and rpr.find(qn("w:b")).get(qn("w:val")) not in ("0", "false")
                if fonts is not None and fonts.get(qn("w:ascii")) == "Consolas":
                    st = "code"
                elif child.tag == qn("w:hyperlink"):
                    st = "link"
                elif bold:
                    st = "bold"
                else:
                    st = "plain"
                segs.append((st, text))
        return segs, imgs

    body = d.element.body
    for el in body.iterchildren():
        if el.tag == qn("w:tbl"):
            t = docx.table.Table(el, d)
            rows = [[" ".join(c.text.split()) for c in r.cells] for r in t.rows]
            els.append({"kind": "table", "rows": [r for r in rows if any(r)]})
            continue
        if el.tag != qn("w:p"):
            continue
        p = docx.text.paragraph.Paragraph(el, d)
        style = p.style.name if p.style is not None else ""
        text = " ".join(p.text.split())
        if style.startswith("TOC") or style in ("Title", "Subtitle"):
            continue
        segs, imgs = para_segs(p)
        for part in imgs:
            img_n += 1
            ext = part.partname.ext
            els.append({"kind": "img", "data": (part.blob, ext, 0, img_n)})
        if not text:
            continue
        if style == "Heading 1":
            els.append({"kind": "h1", "text": text})
        elif style == "Heading 2":
            els.append({"kind": "h2", "text": text})
        elif style == "Heading 3":
            els.append({"kind": "h3", "text": text})
        elif style == "Caption":
            els.append({"kind": "cap", "text": text})
        else:
            els.append({"kind": "p", "segs": segs})
    return els


def main():

    if os.path.exists(DOCS):
        shutil.rmtree(DOCS)
    if os.path.exists(IMG):
        shutil.rmtree(IMG)
    os.makedirs(DOCS)
    os.makedirs(IMG)

    els = read_docx(PDF) if PDF.lower().endswith(".docx") else read_pdf(PDF)
    finish(els)
    apply_navigation(Path(ROOT))


def read_pdf(path):
    doc = pymupdf.open(path)
    toc = doc.get_toc()
    h3_titles = {t[1].strip() for t in toc if t[0] == 3}
    # ---- 1. build a flat element stream ----
    els = []  # dicts: kind in h1,h2,h3,p,img,cap,table
    for page in doc:
        pn = page.number + 1
        if pn <= 2:  # cover + contents
            continue
        tables = [t for t in page.find_tables().tables]
        tboxes = [pymupdf.Rect(t.bbox) for t in tables]
        items = []
        words = page.get_text("words")
        for t in tables:
            items.append((t.bbox[1], "table", table_rows(t, words)))
        img_i = 0
        for b in page.get_text("dict")["blocks"]:
            r = pymupdf.Rect(b["bbox"])
            if b["type"] == 1:
                if r.width < 50 or r.height < 30:
                    continue
                img_i += 1
                items.append((r.y0, "img", (b["image"], b["ext"], pn, img_i)))
                continue
            c = (r.tl + r.br) / 2
            if any(tb.contains(c) for tb in tboxes):
                continue
            items.append((r.y0, "text", b))
        items.sort(key=lambda x: x[0])

        for _, kind, data in items:
            if kind == "table":
                if data:
                    els.append({"kind": "table", "rows": data})
                continue
            if kind == "img":
                els.append({"kind": "img", "data": data})
                continue
            para = []
            def flush():
                if para:
                    els.append({"kind": "p", "segs": list(para)})
                    para.clear()
            for line in data["lines"]:
                spans = [s for s in line["spans"] if s["text"] != ""]
                if not spans:
                    continue
                if any(round(s["size"]) == 8 for s in spans):
                    continue  # running header / footer
                text = "".join(s["text"] for s in spans).strip()
                if not text:
                    continue
                first = spans[0]
                size = round(first["size"])
                bold = all("Bold" in s["font"] for s in spans if s["text"].strip())
                if size == 18 and bold:
                    flush(); els.append({"kind": "h1", "text": text}); continue
                if size == 13 and bold:
                    flush(); els.append({"kind": "h2", "text": text}); continue
                if first["color"] == CAPTION_COLOR:
                    flush()
                    if els and els[-1]["kind"] == "cap":
                        els[-1]["text"] += " " + text
                    else:
                        els.append({"kind": "cap", "text": text})
                    continue
                if bold and size == 11 and text in h3_titles and not para:
                    els.append({"kind": "h3", "text": text}); continue
                segs = [(span_style(s), s["text"]) for s in spans]
                if para:
                    para.append(("plain", " "))
                para.extend(segs)
            flush()

    # ---- 2. merge paragraphs / tables split across pages ----
    merged = []
    for e in els:
        prev = merged[-1] if merged else None
        if e["kind"] == "p" and prev and prev["kind"] == "p":
            ptxt = render(prev["segs"])
            ntxt = render(e["segs"])
            if ptxt and not re.search(r"[.:;!?)]\**$", ptxt) and ntxt and ntxt[0].islower():
                prev["segs"] += [("plain", " ")] + e["segs"]
                continue
        if e["kind"] == "table" and prev and prev["kind"] == "table":
            ph, nh = prev["rows"][0], e["rows"][0]
            if ph == nh:
                prev["rows"] += e["rows"][1:]
                continue
            if len(ph) == len(nh):
                prev["rows"] += e["rows"]
                continue
        merged.append(e)
    return merged


def finish(els):
    # ---- 3. split into chapters and topic pages ----
    chapters = []
    for e in els:
        if e["kind"] == "h1":
            chapters.append({"title": e["text"], "intro": [], "topics": []})
        elif not chapters:
            continue
        elif e["kind"] == "h2":
            chapters[-1]["topics"].append({"title": e["text"], "body": []})
        elif chapters[-1]["topics"]:
            chapters[-1]["topics"][-1]["body"].append(e)
        else:
            chapters[-1]["intro"].append(e)

    # chapter folder names, used for "chapter N" links
    meta = []
    for ci, ch in enumerate(chapters):
        m = re.match(r"(\d+)\s+(.*)", ch["title"])
        if m:
            num, name = int(m.group(1)), m.group(2)
            folder = f"{num:02d}-{slugify(name)}"
        else:
            num, name, folder = 0, ch["title"], "reference"
        meta.append((num, name, folder))
    def url_dir(folder):
        return re.sub(r"^\d+-", "", folder)  # Docusaurus strips number prefixes from URLs
    chap_folder = {num: url_dir(folder) for num, _, folder in meta if num}

    def link_fix(md, depth):
        def rep(m):
            t = m.group(1)
            n = re.search(r"chapters?\s+(\d+)", t, re.I)
            if n and int(n.group(1)) in chap_folder:
                return f"[{t}](/guide/{chap_folder[int(n.group(1))]})"
            return t
        return re.sub(r"\[\[LINK:(.*?)\]\]", rep, md)

    fig_count = 0
    manifest = []

    def body_md(body, folder):
        nonlocal fig_count
        out = []
        pending_img = None
        for e in body:
            k = e["kind"]
            if k == "p":
                s = render(e["segs"])
                m = re.match(r"^(\*\*)?(Starting condition|Start with):(\*\*)?\s*(.*)$", s)
                if m:
                    out.append(f":::info[Before you begin]\n\n{m.group(4)[:1].upper() + m.group(4)[1:]}\n\n:::")
                elif s:
                    out.append(s)
            elif k == "h3":
                out.append(f"### {e['text']}")
            elif k == "table":
                if len(e["rows"]) > 1:
                    out.append(table_md(e["rows"]))
            elif k == "img":
                raw, ext, pn, i = e["data"]
                fname = (f"p{pn:03d}-{i}" if pn else f"fig-{i:03d}") + f".{'jpg' if ext == 'jpeg' else ext}"
                with open(os.path.join(IMG, fname), "wb") as f:
                    f.write(raw)
                fig_count += 1
                out.append(f"![](/img/guide/{REV}/{fname})")
                pending_img = len(out) - 1
            elif k == "cap":
                cap = e["text"].strip()
                m = re.match(r"(Figure\s+\S+)\s+(.*)", cap)
                label, rest = (m.group(1), m.group(2)) if m else ("", cap)
                if pending_img is not None:
                    img = out[pending_img]
                    out[pending_img] = img.replace("![]", f"![{esc(rest)}]")
                    pending_img = None
                out.append(f"<p className=\"figcaption\"><strong>{label}</strong> {esc(rest)}</p>" if label else f"*{esc(cap)}*")
        return "\n\n".join(out)

    for ci, (ch, (num, name, folder)) in enumerate(zip(chapters, meta)):
        cdir = os.path.join(DOCS, folder)
        os.makedirs(cdir)
        label = f"{num}. {name}" if num else "Reference and learning paths"
        cat = {"label": label, "position": ci + 1,
               "link": {"type": "generated-index",
                        "title": label,
                        "slug": f"/{url_dir(folder)}"}}
        intro = link_fix(body_md(ch["intro"], folder), 1) if ch["intro"] else ""
        if intro:
            cat["link"]["description"] = re.sub(r"[*`\\]", "", intro)[:300]
        with open(os.path.join(cdir, "_category_.json"), "w", encoding="utf-8") as f:
            json.dump(cat, f, indent=2)
        used = set()
        for ti, tp in enumerate(ch["topics"]):
            slug = slugify(tp["title"]) or f"topic-{ti+1}"
            while slug in used:
                slug += "-2"
            used.add(slug)
            md = link_fix(body_md(tp["body"], folder), 1)
            if ti == 0 and intro:
                md = intro + "\n\n" + md
            title = tp["title"].replace('"', "'")
            front = (f"---\ntitle: \"{title}\"\nsidebar_position: {ti+1}\n"
                     f"slug: {slug}\n"
                     f"chapter: {num}\nchapter_title: \"{name}\"\n---\n\n")
            with open(os.path.join(cdir, f"{ti+1:02d}-{slug}.md"), "w", encoding="utf-8") as f:
                f.write(front + md.strip() + "\n")
            manifest.append({"chapter": num, "chapter_title": name, "topic": tp["title"],
                             "path": f"/guide/{url_dir(folder)}/{slug}"})

    with open(os.path.join(ROOT, "src", "data", "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"chapters": [{"num": n, "title": t, "path": f"/guide/{url_dir(fo)}"} for n, t, fo in meta],
                   "topics": manifest}, f, indent=2)
    print(f"chapters={len(chapters)} topics={len(manifest)} figures={fig_count}")


if __name__ == "__main__":
    main()
