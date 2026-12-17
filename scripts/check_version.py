"""Compare the numbered changelog entry with every current citation."""
import re
from pathlib import Path

import yaml
from release import extract

entry = extract(Path("CHANGELOG.md").read_text(encoding="utf8"))
if entry is None:
    print("Unreleased changes. Skipping version comparison.")
    raise SystemExit(0)

version = entry[0][1:]
metadata = yaml.safe_load(Path("CITATION.cff").read_text(encoding="utf8"))
if metadata.get("license") != "CC-BY-4.0":
    raise SystemExit("Zenodo requires a single book license string. Keep MIT code terms in LICENSE.md and the abstract.")
for record in (metadata, metadata["preferred-citation"]):
    if record.get("version") != version:
        raise SystemExit(f"CITATION.cff must specify {version} in both records")

for filename, count in (("README.md", 2), ("home.md", 1), ("Preamble/cite.md", 3)):
    text = Path(filename).read_text(encoding="utf8")
    versions = re.findall(r"\b(?:v|version )(\d+\.\d+\.\d+)\b", text)
    if versions != [version] * count:
        raise SystemExit(f"{filename} expected {count} references to {version}, found {versions}")
print(f"Release and citations agree on v{version}")
