"""Build self-contained HTML labs and expand the chapter's Markdown markers."""
from pathlib import Path
import json
from math import sqrt

labs = {
    "steps": ("Count the steps", [
        ("h", "Inner orbits", 3, 10, .1, 9, "log"), ("f", "Step / period", .001, .1, .001, .04), ("p", "Period (days)", 1, 365, 1, 10)],
        {"Half the default step": {"f": .02}, "One year": {"p": 365}}),
    "periapse": ("Which planet sets the step?", [
        (f"e{i}", f"Eccentricity · planet {i}", 0, .95, .01, e) for i,e in enumerate([.02,.05,.03],1)],
        {"Circular": dict(e1=0,e2=0,e3=0), "Outer limits the step": dict(e1=.02,e2=.05,e3=.55)}),
    "secular": ("Compare measurement windows", [
        ("a", "Trio 1 (orbits)", 100, 10000000, 100, 40000), ("b", "Trio 2 (orbits)", 100, 10000000, 100, 120000), ("cap", "Cap (orbits)", 4, 7, .1, 6, "log"), ("f", "Step / period", .005, .05, .005, .04)],
        {"Fast": dict(a=5000,b=120000), "Slow": dict(a=400000,b=600000), "Capped": dict(a=2000000,b=4000000,cap=6)}),
    "budget": ("Plan a parallel survey", [
        ("n","Configurations",2,6,.1,3,"log"),("k","Workers",1,1024,1,16),("u","Microseconds / step",.1,10,.1,1),("f","Step / period",.01,.05,.01,.04),("q","Early encounters (%)",0,100,1,80),("t","Early time (orbits)",3,9,.1,6,"log"),("d","Available hours",1,168,1,24)],
        {"66 workers":dict(k=66),"67 workers":dict(k=67),"All finish early":dict(q=100)}),
    "workload": ("Who uses the core-hours?", [
        ("s","Full runs (%)",0,100,.1,20),("t","Early time (orbits)",3,9,.1,6,"log"),("h","Horizon (orbits)",4,9,.1,9,"log")],
        {"One full run in 1,000":dict(s=.1),"1% full":dict(s=1),"Equal durations":dict(t=9,h=9)})
}

def generate(app):
    if app.builder.name != "html":
        return
    folder = Path(app.outdir) / "_static" / "scaling"
    folder.mkdir(parents=True, exist_ok=True)
    src = Path(app.srcdir) / "scripts" / "scaling"
    template = (src / "lab.html").read_text(encoding="utf8")
    js = (src / "plots.js").read_text(encoding="utf8")
    curve = [[i/1000, sqrt(1+i/1000)/(1-i/1000)**1.5] for i in range(951)]
    for key, (title, controls, presets) in labs.items():
        data = dict(key=key, title=title, controls=controls, presets=presets)
        if key == "periapse":
            data["curve"] = curve
        page = template.replace("TITLE_TEXT",title).replace("LAB_DATA",json.dumps(data)).replace("LAB_CODE",js)
        (folder / (key + ".html")).write_text(page, encoding="utf8")

def embed(app, name, template, context, doctree):
    if name != "book/Chapter_2/computational-cost":
        return
    for key,(title,_,_) in labs.items():
        marker = f"<!-- scaling:{key} -->"
        src = f"../../_static/scaling/{key}.html"
        frame = f'<iframe class="scaling-lab" title="{title}" src="{src}" style="width:100%;height:720px;border:0"></iframe>'
        context["body"] = context["body"].replace(marker,frame)

def setup(app):
    app.connect("builder-inited",generate)
    app.connect("html-page-context",clean_scripts,priority=999)
    app.connect("html-page-context",embed)
    return {"parallel_read_safe":True}

def clean_scripts(app, name, template, context, doctree):
    scripts = context.get("script_files", [])
    seen = set()
    result = []
    for item in scripts:
        body = getattr(item, "attributes", {}).get("body", "")
        if body and body in seen:
            continue
        seen.add(body)
        result.append(item)
    context["script_files"] = result
