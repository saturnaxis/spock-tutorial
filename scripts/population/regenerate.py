"""Run trusted Chapter 8 setup and sampler cells to refresh the HTML data."""
import json
from pathlib import Path
import nbformat

root = Path(__file__).resolve().parents[2]
book = nbformat.read(root / "book/Chapter_8/training-population.ipynb", as_version=4)
scope = {}
for prefix in ("import json", "def sample_families"):
    cell, = [c for c in book.cells if c.cell_type == "code" and c.source.startswith(prefix)]
    exec(cell.source, scope)
data = {k: scope[k].tolist() for k in ("broad", "focused")}
(root / "scripts/labs/population-data.js").write_text("const samples = " + json.dumps(data, separators=(",", ":")) + ";\n")
