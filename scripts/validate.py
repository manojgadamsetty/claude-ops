from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import sys

ROOT = Path(__file__).resolve().parent.parent
MODULES = (
    "setup.html",
    "clients.html",
    "architecture.html",
    "memory.html",
    "building-blocks.html",
    "skills.html",
    "commands.html",
    "mcp.html",
    "modes.html",
    "prompting.html",
    "verification.html",
    "context.html",
    "automation.html",
    "production-apis.html",
    "models.html",
)
errors = []


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.classes = set()
        self.code_blocks = 0
        self._in_pre = False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if "id" in values:
            self.ids.add(values["id"])
        if tag in ("a", "link") and "href" in values:
            self.links.append(values["href"])
        if tag == "script" and "src" in values:
            self.links.append(values["src"])
        self.classes.update(values.get("class", "").split())
        if tag == "pre":
            self._in_pre = True

    def handle_endtag(self, tag):
        if tag == "pre" and self._in_pre:
            self.code_blocks += 1
            self._in_pre = False


def read_json(path):
    try:
        json.loads((ROOT / path).read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError) as error:
        errors.append(f"{path}: invalid JSON: {error}")


pages = {}
for path in ROOT.rglob("*.html"):
    parser = PageParser()
    try:
        parser.feed(path.read_text(encoding="utf-8"))
        pages[path.resolve()] = parser
    except OSError as error:
        errors.append(f"{path.relative_to(ROOT)}: unreadable: {error}")

for page_path, parser in pages.items():
    asset_paths = [urlsplit(link).path for link in parser.links]
    theme_index = next(
        (index for index, path in enumerate(asset_paths) if path.endswith("/theme.js") or path == "theme.js"),
        None,
    )
    style_index = next(
        (index for index, path in enumerate(asset_paths) if path.endswith("/styles.css") or path == "styles.css"),
        None,
    )
    if theme_index is None or style_index is None or theme_index > style_index:
        errors.append(
            f"{page_path.relative_to(ROOT)}: theme.js must load before styles.css"
        )

    for link in parser.links:
        target = urlsplit(link)
        if target.scheme or target.netloc:
            continue
        if not target.path:
            target_path = page_path
        else:
            target_path = (page_path.parent / target.path).resolve()
            if not target_path.is_file():
                errors.append(f"{page_path.relative_to(ROOT)}: missing link {link}")
                continue
        if target.fragment and target_path.suffix == ".html":
            target_parser = pages.get(target_path)
            if target_parser and target.fragment not in target_parser.ids:
                errors.append(
                    f"{page_path.relative_to(ROOT)}: missing anchor {link}"
                )

for module in MODULES:
    path = (ROOT / "modules" / module).resolve()
    parser = pages.get(path)
    if not parser:
        errors.append(f"missing lesson page: modules/{module}")
        continue
    for required_class in (
        "practice-example",
        "good",
        "bad",
        "practice-task",
        "concept-diagram",
    ):
        if required_class not in parser.classes:
            errors.append(f"modules/{module}: missing {required_class} example")
    if "LLD ·" not in path.read_text(encoding="utf-8"):
        errors.append(f"modules/{module}: missing low-level design flow")

home = pages.get((ROOT / "index.html").resolve())
if not home or "project-flow" not in home.classes:
    errors.append("index.html: missing clickable project flow")
elif any(f"modules/{module}" not in home.links for module in MODULES):
    errors.append("index.html: project flow must link to all lesson modules")

for json_file in (
    ".claude/settings.json",
    ".mcp.json",
    "templates/.mcp.json",
    "templates/settings.json",
):
    read_json(json_file)

for template in (
    "templates/CLAUDE.md",
    "templates/ARCHITECTURE.md",
    "templates/SKILL.md",
    "templates/agent.md",
    "templates/pr-draft.md",
):
    if not (ROOT / template).is_file():
        errors.append(f"missing template: {template}")

claude_template = ROOT / "templates/CLAUDE.md"
if claude_template.is_file() and len(
    claude_template.read_text(encoding="utf-8").splitlines()
) >= 50:
    errors.append("templates/CLAUDE.md: target is 50 lines or fewer")

if errors:
    print("Validation failed:")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)

print(f"HTML pages, relative links, and anchors: OK ({len(pages)} pages)")
print(f"Lesson diagrams, examples, and practice tasks: OK ({len(MODULES)} modules)")
print("JSON and starter templates: OK")
