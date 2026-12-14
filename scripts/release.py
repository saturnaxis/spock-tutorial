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
    match = re.fullmatch(r"(v[0-9]+\.[0-9]+\.[0-9]+) — (\d{4}-\d{2}-\d{2})", heading.strip())
    if not match or not notes.strip():
        raise ValueError("Expected ## vX.Y.Z — YYYY-MM-DD followed by release notes")
    tag, day = match.groups()
    date.fromisoformat(day)
    if any(section.split()[0:1] == [tag] for section in sections[1:]):
        raise ValueError(f"Duplicate changelog heading for {tag}")
    return tag, notes.strip() + "\n"


if __name__ == "__main__":
    entry = extract(Path("changelog.md").read_text(encoding="utf-8"))
    if entry:
        tag, notes = entry
        Path(sys.argv[1]).write_text(notes, encoding="utf-8")
        print(tag)
