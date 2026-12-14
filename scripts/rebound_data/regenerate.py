"""Recompute the two HTML data files from the trusted Chapter 3 source cells."""
from pathlib import Path
import json
import numpy as np
import rebound

root = Path(__file__).resolve().parents[2]
book = json.loads((root / "book/Chapter_3/rebound.ipynb").read_text(encoding="utf8"))
state = {"np": np, "rebound": rebound}
for cell in book["cells"]:
    if cell["metadata"].get("trajectory_source"):
        exec("".join(cell["source"]), state)
folder = Path(__file__).parent
def write(name, data):
    data["version"] = rebound.__version__
    (folder / (name + ".json")).write_text(json.dumps(data, allow_nan=False, separators=(",", ":")) + "\n", encoding="utf8")
write("motion", {"track": state["track"].tolist()})
curves = {}
for s, data in state["runs"].items():
    peak = np.maximum.accumulate(data[:, 1])
    indices = np.unique(np.r_[np.flatnonzero(np.diff(peak) > 0) + 1, len(peak)-1])
    delta = np.max(np.abs(data[:, 2:5] - state["reference"][:, 2:5]))
    curves[s] = {"peaks": np.column_stack((data[indices, 0], peak[indices])).tolist(), "difference": float(delta)}
write("accuracy", {"curves":curves})
