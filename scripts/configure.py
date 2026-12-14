"""Set the classic launch menu for a public GitHub repository."""
import os
import re
import sys
from pathlib import Path

repo = sys.argv[1] if len(sys.argv) > 1 else os.environ["GITHUB_REPOSITORY"]
if not re.fullmatch(r"[\w.-]+/[\w.-]+", repo):
    raise SystemExit("Use OWNER/REPOSITORY")
config = Path(__file__).resolve().parents[1] / "_config.yml"
text = config.read_text(encoding="utf8")
text, count = re.subn(r"(?m)^  url: https://github.com/.*$", f"  url: https://github.com/{repo}", text)
if count != 1:
    raise ValueError("Expected one GitHub repository URL in _config.yml")
config.write_text(text, encoding="utf8")
