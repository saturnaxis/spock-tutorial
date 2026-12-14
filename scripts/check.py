"""Run every published notebook from a fresh kernel before deployment."""
from pathlib import Path

import nbformat
from nbclient import NotebookClient

root = Path(__file__).resolve().parents[1]
for path in sorted((root / "book").rglob("*.ipynb")):
    if "_build" in path.parts or ".ipynb_checkpoints" in path.parts:
        continue
    notebook = nbformat.read(path, as_version=4)
    nbformat.validate(notebook)
    NotebookClient(notebook, kernel_name="python3", timeout=120).execute(cwd=str(path.parent))
    nbformat.write(notebook, path)
    print("Passed", path.name)
