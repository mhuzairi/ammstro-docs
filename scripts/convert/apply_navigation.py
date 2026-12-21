"""Reapply the site learning order to current Word-generated pages by canonical route."""

import json
import re
import sys
from pathlib import Path

NAV = Path(__file__).resolve().parents[2] / "navigation"
NOTE = "{/* generated guide navigation */}"
PAGER_FIELDS = {"sidebar_position", "sidebar_label", "pagination_prev", "pagination_next"}


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write(path, text):
    path.write_text(text, encoding="utf-8", newline="\n")


def load_topics(docs):
    chapters, topics = {}, {}
    for folder in sorted(docs.iterdir()):
        if not folder.is_dir():
            continue
        category_file = folder / "_category_.json"
        category = load(category_file)
        chapter_path = "/guide" + category["link"]["slug"]
        number = int(folder.name.split("-", 1)[0]) if folder.name[0].isdigit() else 0
        chapters[number] = (chapter_path, category_file, category)
        for path in sorted(folder.glob("*.md")):
            _, metadata, body = path.read_text(encoding="utf-8").split("---\n", 2)
            fields = dict(line.split(": ", 1) for line in metadata.splitlines())
            route = chapter_path + "/" + fields["slug"]
            if route in topics:
                raise ValueError(f"Duplicate guide route: {route}")
            topics[route] = (path, fields, body)
    return chapters, topics


def write_topic(topic, extra):
    path, fields, body = topic
    body = body.split("\n\n" + NOTE, 1)[0]
    if extra:
        body = body.rstrip()
        body += f"\n\n{NOTE}\n\n### Related paths\n\n{extra}\n"
    metadata = "".join(f"{key}: {value}\n" for key, value in fields.items())
    write(path, f"---\n{metadata}---\n{body}")


def role_paths(topics, chapters):
    route = "/guide/reference/learning-paths-by-responsibility"
    path, fields, body = topics[route]
    configured = load(NAV / "roles.json")
    roles = []
    updated = []
    for line in body.splitlines(keepends=True):
        cells = line.strip().strip("|").split(" | ")
        role = cells[0].strip()
        if not line.startswith("| ") or role == "Responsibility":
            updated.append(line)
            continue
        if role not in configured:
            raise ValueError(f"Role needs a configured learning path: {role}")
        _, _, handoffs = (cell.strip() for cell in cells)
        details = configured[role]
        order = details["reading"]
        extra = details.get("extra")
        if extra:
            handoffs = handoffs.removesuffix(extra).rstrip().rstrip(".") + ". " + extra
        links = ", ".join(f"[{num}]({chapters[num][0]})" for num in order)
        updated.append(f"| {role} | {links} | {handoffs} |\n")
        roles.append({"role": role, "primary": order, "handoffs": handoffs})
    if set(configured) != {role["role"] for role in roles}:
        raise ValueError("Word refresh changed the role table. Review the role navigation against the source.")
    intro = (
        "Choose a journey in [Start Here](/guide/start-here) and review the "
        "[shared state and evidence concepts](/guide/reference/shared-state-and-evidence-concepts). "
        "Use the chapters and handoffs that apply to your responsibility. "
    )
    body = "".join(updated).replace(
        "Everyone starts with chapters 1-2 and the shared state/evidence concepts below. "
        "The table gives a primary path, then the adjacent handoffs each function needs to understand. ",
        intro,
    )
    write_topic((path, fields, body), None)
    return roles


def apply(root):
    docs = root / "docs"
    chapters, topics = load_topics(docs)
    order = load(NAV / "order.json")
    links = load(NAV / "links.json")
    groups = load(NAV / "groups.json")
    numbers = [number for group in groups for number in group["chapters"]]
    if sorted(numbers) != sorted(chapters.keys() - {0}):
        raise ValueError("Chapter groups must cover every numbered chapter exactly once.")

    # Refuse a refresh that would drop a published route before it can be proposed.
    expected = {
        f"/guide/{chapter}/{slug.strip('*!')}"
        for chapter, slugs in order.items()
        for slug in slugs
    }
    expected.update(f"/guide/reference/{slug}" for slug in (
        "edition-scope", "how-to-use-this-guide", "recorded-training-state",
        "learning-paths-by-responsibility", "shared-state-and-evidence-concepts",
        "glossary", "common-problems-and-safe-recovery",
    ))
    missing = expected - topics.keys()
    if missing:
        raise ValueError("Word refresh changed published routes:\n" + "\n".join(sorted(missing)))

    def doc_id(route):
        if not route:
            return "null"
        path, fields, _ = topics[route]
        basename = fields.get("id") or re.sub(r"^\d+-", "", path.stem)
        return json.dumps(f"{route.split('/')[2]}/{basename}")

    start = (NAV / "start-here.md").read_text(encoding="utf-8")
    write(docs / "start-here.md", start)
    known_routes = set(topics) | {data[0] for data in chapters.values()} | {"/guide/start-here"}
    for text in [start, *links.values()]:
        targets = re.findall(r"\]\((/guide/[^)#]+)(?:#[^)]*)?\)", text)
        if set(targets) - known_routes:
            raise ValueError(f"Unknown guide link in: {text}")

    manifest_file = root / "src" / "data" / "manifest.json"
    manifest = load(manifest_file)
    manifest_topics = {entry["path"]: entry for entry in manifest["topics"]}
    manifest_chapters = {entry["num"]: entry for entry in manifest["chapters"]}
    manifest["topics"] = []
    manifest["chapters"] = [manifest_chapters[n] for n in [*numbers, 0]]
    manifest["groups"] = groups
    manifest["roles"] = role_paths(topics, chapters)
    for position, number in enumerate([*numbers, 0], start=1):
        chapter_path, category_file, category = chapters[number]
        category["position"] = position
        write(category_file, json.dumps(category, indent=2, ensure_ascii=False) + "\n")
        configured = order.get(chapter_path.removeprefix("/guide/"), [])
        entries = [(f"{chapter_path}/{name.strip('*!')}", name.startswith("*")) for name in configured]
        # A route choice has explicit links in the page instead of an inferred Next.
        blocked_after = {
            f"{chapter_path}/{name.removesuffix('!')}" for name in configured if name.endswith("!")
        }
        included = {route for route, _ in entries}
        entries.extend(
            (route, number != 0) for route in topics
            if route.startswith(chapter_path + "/") and route not in included
        )
        primary = [route for route, reference in entries if not reference]
        neighbors = dict(zip(primary, zip([None, *primary], [*primary[1:], None])))
        for i, (route, reference) in enumerate(entries, start=1):
            path, fields, body = topics[route]
            # The role table was updated above. Keep its refreshed body.
            if route == "/guide/reference/learning-paths-by-responsibility":
                body = path.read_text(encoding="utf-8").split("---\n", 2)[2]
            fields = {key: value for key, value in fields.items() if key not in PAGER_FIELDS}
            fields["sidebar_position"] = str(i)
            prev, next_ = neighbors.get(route, (None, None))
            fields["pagination_prev"] = doc_id(None if prev in blocked_after else prev)
            fields["pagination_next"] = doc_id(None if route in blocked_after else next_)
            if reference:
                fields["sidebar_label"] = json.dumps("Related · " + fields["title"].strip('"'), ensure_ascii=False)
            if route == "/guide/reference/how-to-use-this-guide":
                body = body.replace(
                    "Read Administration and Orientation first. New deployments then follow chapters 3-8 to establish the controlled baseline before using the operating workflows. Chapters 9-16 teach the normal operating and maintenance cycle; chapters 17-24 cover specialist work and deployment administration.",
                    "Choose the applicable journey in [Start Here](/guide/start-here). "
                    "Use [Orientation](/guide/orientation) to check context and evidence, and "
                    "[Learning paths by responsibility](/guide/reference/learning-paths-by-responsibility) "
                    "for role-specific work and handoffs.",
                )
            write_topic((path, fields, body), links.get(route))
            manifest["topics"].append(manifest_topics[route])
    write(manifest_file, json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    apply(Path(sys.argv[1] if len(sys.argv) > 1 else "."))
