"""Extract the first release from the newest-first project changelog."""
import re
import sys
from datetime import date
from pathlib import Path


def extract(text):
    sections = re.split(r"(?m)^##[ \t]+", text)[1:]
    if not sections:
        raise ValueError("No release heading found")
    heading, _, notes = sections[0].partition("\n")
    if heading.strip().lower() in {"unreleased", "[unreleased]"}:
        return None
    match = re.fullmatch(r"(v[0-9]+\.[0-9]+\.[0-9]+) — (.+)", heading.strip())
    if not match:
        raise ValueError("Expected ## vX.Y.Z — Descriptive title")
    tag, title = match.groups()
    day, _, body = notes.strip().partition("\n")
    if not re.fullmatch(r"\*\d{4}-\d{2}-\d{2}\*", day):
        raise ValueError("Expected *YYYY-MM-DD* below the title")
    date.fromisoformat(day.strip("*"))
    if not body.strip() or body.strip().startswith(("#", "-", "*")):
        raise ValueError("Begin the entry with a short prose summary")
    if any(section.split()[0:1] == [tag] for section in sections[1:]):
        raise ValueError(f"Duplicate changelog heading for {tag}")
    return tag, heading.strip(), notes.strip() + "\n"


if __name__ == "__main__":
    entry = extract(Path("CHANGELOG.md").read_text(encoding="utf-8"))
    if entry:
        tag, title, notes = entry
        Path(sys.argv[2]).write_text(title, encoding="utf-8")
        Path(sys.argv[1]).write_text(notes, encoding="utf-8")
        print(tag)
