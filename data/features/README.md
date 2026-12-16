# Short-window features for Chapter 10

Each predictor table starts with a join key, `system_id`. Only the next ten columns are predictors. Both tables use 80 requested samples over 100 initial inner orbits. The two 10,000-orbit demonstrations are stored separately in the histories and must never be joined to 500-orbit targets.

| File | Contents |
| --- | --- |
| [survey.csv](survey.csv) | All 200 Chapter 8 systems. The 21 rows with missing resonance summaries have blank fields. |
| [demo.csv](demo.csv) | Nine compact systems observed for the full window. Six encounter by orbit 500 and three reach the limit at the archived 50-step resolution. |
| [audit.csv](audit.csv) | Every attempted system, including 15 early encounters. Contains the input checksum, pairing, available sample count, missing fields and link to the Chapter 9 run. |
| [histories.json](histories.json) | Eight saved histories with actual times, gap ordering, averaged MEGNO and pair amplitudes and strengths. Null indicates an unavailable value. The pair offsets 0 and 1 refer to planets 1–2 and 2–3. |
| [targets.csv](targets.csv) | Chapter 9 outcomes for all 224 systems at 50 steps per inner orbit. Join by run and system identifiers only after selecting eligible rows. |

## Reproduce the measurements

The archived run used Python 3.12, NumPy 2.3.5 and REBOUND 4.4.10. Start with astrocentric inputs from Chapter 9, transform to the center of mass and use Jacobi elements for features. Integrate with WHFast and 50 steps per initial inner orbit. Set the MEGNO seed to 42. The line detector uses fixed initial individual Hill radii. The actual sample time can exceed a request by one step. Times in the audit are in initial inner periods. The original inputs and reference outcomes are in the repository’s data/library-s2020 directory.

From the repository root, run `python scripts/features/regenerate.py`. The script runs the notebook cells tagged `feature-core`. It verifies hashes against Chapter 9, writes the tables and replaces the saved histories. Inspect changed outcomes and reconcile any disagreements before using the results. Floating-point differences can shift chaotic trajectories.

## Join a target without using it as an input

Run this example in the directory containing the CSV files.

```python
import csv
from pathlib import Path

def read_table(name):
    with Path(name).open() as stream:
        return list(csv.DictReader(stream))

audit = {r["system_id"]: r for r in read_table("audit.csv")}
targets = {r["run_id"]: r for r in read_table("targets.csv")}
demo = read_table("demo.csv")
columns = [name for name in demo[0] if name != "system_id"]
X, y = [], []
for row in demo:
    info = audit[row["system_id"]]
    target = targets[info["run_id"]]
    assert info["window_status"] == "complete"
    assert target["system_id"] == row["system_id"]
    assert float(info["last_sample"]) < float(target["horizon_orbits"])
    X.append([float(row[key]) for key in columns])
    y.append(int(target["survival_label"]))
assert len(columns) == 10 and len(X) == 9 and sum(y) == 3
```

Keep the compact demonstration apart from the survey. All 200 survey labels equal one at this horizon. Do not use these rows to claim performance for the original billion-orbit target. Fit any missing-value treatment on training data only. Preserve the Chapter 8 family split.
