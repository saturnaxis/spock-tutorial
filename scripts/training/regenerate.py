"""Recompute the Chapter 12 experiment from trusted Chapters 9 and 10."""
import csv
import json
from pathlib import Path
import numpy as np
import rebound

root = Path(__file__).resolve().parents[2]
assert rebound.__version__ == "4.4.10"
def load(chapter):
    notebook = next((root / f"book/Chapter_{chapter}").glob("*.ipynb"))
    scope = dict(np=np, rebound=rebound)
    for cell in json.loads(notebook.read_text())["cells"]:
        source = "".join(cell["source"])
        if (chapter == 9 and source.startswith(("def start_system", "def integrate_row"))) or "feature-core" in cell["metadata"].get("tags", []):
            exec(source, scope)
    return scope

label, features = load(9), load(10)
template = json.loads((root/"data/library-s2020/demo-inputs.jsonl").read_text().splitlines()[0])
rng = np.random.default_rng(12020)
records = []
for family in range(96):
    a, b = rng.uniform(1.085, 1.155, 2)
    for member in range(5):
        angles = [0., *rng.uniform(0, 2*np.pi, 2)]
        row = dict(template, system_id=f"f{family:02d}-{member}", period_yr=[1., a, a*b], lambda_rad=angles)
        run = label["integrate_row"](row)
        history = features["measure"](row)
        assert run["status"] != "failed"
        early = run["status"] == "encounter" and run["elapsed_orbits"] <= 100
        status = "early" if early else "eligible"
        if (history["status"] == "early encounter") != early:
            status = "disagreement"
        record = dict(system=row["system_id"], family=family, ratio12=a, ratio23=b, lambda2=angles[1], lambda3=angles[2],
                      status=status, elapsed=run["elapsed_orbits"], y=int(run["status"] == "t_max reached"))
        if status == "eligible":
            assert history["status"] == "complete"
            record.update(features["summarize"](history))
        records.append(record)
with (root/"data/training/compact.csv").open("w", newline="") as out:
    writer = csv.DictWriter(out, fieldnames=list(records[0])[:9]+features["columns"])
    writer.writeheader()
    writer.writerows(records)
