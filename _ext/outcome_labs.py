"""Publish the saved compact examples alongside the two Chapter 9 controls."""
import json
import math
from pathlib import Path


def generate(app):
    if app.builder.name != "html":
        return
    folder = Path(app.srcdir) / "data/library-s2020"
    def rows(filename):
        return [json.loads(line) for line in (folder / filename).read_text().splitlines()]
    inputs = {r["system_id"]: r for r in rows("demo-inputs.jsonl")}
    cases = {}
    for run in rows("demo-outcomes.jsonl"):
        key = run["system_id"]
        cases.setdefault(key, {"ratio": inputs[key]["period_yr"][1], "phase": round(math.degrees(inputs[key]["lambda_rad"][1]))})[run["steps_per_orbit"]] = run
    assert len(cases) == 24 and all(50 in r and 100 in r for r in cases.values())
    dest = Path(app.outdir) / "_static/labs"
    dest.mkdir(exist_ok=True, parents=True)
    (dest / "outcomes-data.js").write_text("const records = " + json.dumps([cases[k] for k in sorted(cases)]) + ";\n")


def embed(app, name, template, context, doctree):
    if name != "book/Chapter_9/stability-labels":
        return
    for key, title in [("curve", "Survival through a chosen horizon"), ("pairs", "Match outcomes at two timesteps")]:
        frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/outcomes.html?{key}" style="width:100%;height:540px;border:0"></iframe>'
        context["body"] = context["body"].replace(f"<!-- outcomes:{key} -->", frame)


def setup(app):
    app.connect("builder-inited", generate)
    app.connect("html-page-context", embed)
    return {"parallel_read_safe": True}
