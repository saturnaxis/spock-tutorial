"""Run every published notebook from a fresh kernel before deployment."""
from pathlib import Path

import os
os.environ["SPOCK_STATIC_BUILD"] = "1"
import nbformat
from nbclient import NotebookClient

root = Path(__file__).resolve().parents[1]
import yaml

toc = yaml.safe_load((root / "_toc.yml").read_text(encoding="utf8"))
for chapter in (c for part in toc["parts"] for c in part["chapters"]):
    path = root / (chapter["file"] + ".ipynb")
    if not path.exists():
        continue
    if "_build" in path.parts or ".ipynb_checkpoints" in path.parts:
        continue
    notebook = nbformat.read(path, as_version=4)
    nbformat.validate(notebook)
    if not any(cell.cell_type == "code" for cell in notebook.cells):
        continue
    NotebookClient(notebook, kernel_name="python3", timeout=120).execute(cwd=str(path.parent))
    nbformat.write(notebook, path)
    print("Passed", path.name)
