"""Run trusted training cells from the repository root and export figure values."""
import nbformat
from pathlib import Path
import os
import json
root = Path(__file__).resolve().parents[2]
os.chdir(root/"data/training")
n = nbformat.read(root/"book/Chapter_12/training.ipynb",4)
for cell in n.cells:
    if "training-core" in cell.metadata.get("tags",[]):
        exec(cell.source,globals())
payload = dict(predictions=predictions.tolist(), names=names, curves={str(k):{s:a.tolist() for s,a in c.items()} for k,(_,c) in models.items()},
               spacing=spacing, ids=ids, labels=v.tolist(), paths=[trace(selected,i).tolist() for i in range(len(v))])
(root/"scripts/labs/training-data.js").write_text("const training="+json.dumps(payload,allow_nan=False)+";\n")
