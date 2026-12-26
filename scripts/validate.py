from html.parser import HTMLParser
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parent.parent
errors = []


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if "id" in values:
            self.ids.add(values["id"])
        if tag == "a" and "href" in values:
            self.links.append(values["href"])
        if tag == "link" and "href" in values:
            self.links.append(values["href"])
        if tag == "script" and "src" in values:
            self.links.append(values["src"])


def read_json(path):
    try:
        json.loads((ROOT / path).read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError) as error:
        errors.append(f"{path}: invalid JSON: {error}")


parser = PageParser()
try:
    parser.feed((ROOT / "index.html").read_text(encoding="utf-8"))
except OSError as error:
    errors.append(f"index.html: unreadable: {error}")

for link in parser.links:
    if link.startswith(("http://", "https://")):
        continue
    if link.startswith("#"):
        target = link[1:]
        if target not in parser.ids:
            errors.append(f"index.html: missing heading anchor #{target}")
        continue
    relative = link.split("#", 1)[0]
    if relative and not (ROOT / relative).exists():
        errors.append(f"index.html: missing relative link {link}")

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

if len((ROOT / "templates/CLAUDE.md").read_text(encoding="utf-8").splitlines()) >= 50:
    errors.append("templates/CLAUDE.md: target is 50 lines or fewer")

if errors:
    print("Validation failed:")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)

print("HTML anchors and relative links: OK")
print("JSON templates: OK")
print("Starter templates: OK")
