"""Build the measured survey input and add standalone activities to Units I and III."""
import json
from pathlib import Path

titles = {
    "coordinates": "Sampling coordinates",
    "families": "Family leakage",
    "flyby": "Encounter geometry",
    "survival": "Incomplete follow-up",
    "planner": "Measured survey planner",
}


def generate(app):
    if app.builder.name != "html":
        return
    folder = Path(app.srcdir) / "data/library-s2020"
    def durations(filename, steps):
        rows = [json.loads(line) for line in (folder / (filename + ".jsonl")).read_text().splitlines()]
        selected = [r for r in rows if r["steps_per_orbit"] == steps]
        if any(r["status"] not in ("encounter", "t_max reached") or r["t_max_orbits"] != 500 for r in selected):
            raise ValueError("Review the planner before using failed or incomplete reference runs.")
        return [[r["elapsed_orbits"], r["status"] == "encounter"] for r in selected]
    timing = [durations("demo-outcomes", 50), durations("demo-outcomes", 100), durations("outcomes", 50)]
    assert list(map(len, timing)) == [24, 24, 200]
    dest = Path(app.outdir) / "_static/labs"
    dest.mkdir(exist_ok=True, parents=True)
    (dest / "durations.js").write_text("const durations = " + json.dumps(timing) + ";\n")


def embed(app, name, template, context, doctree):
    if name.startswith(("book/Chapter_8/", "book/Chapter_9/")):
        for key, title in titles.items():
            frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/unit3.html?{key}" style="width:100%;height:570px;border:0"></iframe>'
            context["body"] = context["body"].replace(f"<!-- unit3:{key} -->", frame)


def setup(app):
    app.connect("builder-inited", generate)
    app.connect("html-page-context", embed)
    return {"parallel_read_safe": True}
