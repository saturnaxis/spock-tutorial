"""Run the trusted Chapter 11 calculation cells to prepare offline activities."""
from pathlib import Path
import json
import os
import nbformat

root = Path(__file__).resolve().parents[2]
os.chdir(root)
book = nbformat.read(root / "book/Chapter_11/decision-trees.ipynb", 4)
scope = {}
for cell in book.cells:
    if "tree-core" in cell.metadata.get("tags", []):
        exec(cell.source, scope)
ids, fields, X, y, grow, evaluate, splits = [scope[k] for k in ("ids","fields","X","y","grow","evaluate","splits")]
data = dict(ids=ids, fields=fields, X=X, y=y,
            splits={k:list(splits(ids,k)) for k in fields},
            trees=[[grow(ids, order, depth) for depth in range(3)] for order in (fields,fields[::-1])],
            tests={})
for depth in range(4):
    for minimum in range(1,5):
        for t in range(1,10):
            data["tests"][f"{depth}-{minimum}-{t}"] = evaluate(fields,depth,minimum,t/10)
(root / "scripts/labs/trees-data.js").write_text("const data = "+json.dumps(data,allow_nan=False,separators=(',',':'))+";\n")
