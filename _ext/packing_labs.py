"""Render the saved REBOUND samples without requiring REBOUND during a book build."""
from pathlib import Path

titles = {"rulers":"4.1 · Two rulers for one orbital gap", "sandbox":"4.2 · Build a planetary chain", "replay":"4.3 · Follow a close encounter", "encounters":"4.4 · Compare timesteps", "features":"4.5 · Which pair is near?"}

def render(app):
    if app.builder.name != "html":
        return
    src = Path(app.srcdir) / "scripts"
    inputs = src / "packing"
    target = Path(app.outdir) / "_static" / "packing"
    target.mkdir(exist_ok=True, parents=True)
    template = (src / "scaling/lab.html").read_text(encoding="utf8")
    js = (inputs / "plots.js").read_text(encoding="utf8")
    for key, title in titles.items():
        raw = (inputs / "records.json").read_text(encoding="utf8").strip()
        if key == "replay":
            raw = (inputs / "replay.json").read_text(encoding="utf8").strip()
        html = template.replace("TITLE_TEXT", title).replace("LAB_DATA",raw).replace("LAB_CODE",js.replace("LAB_KIND",repr(key)))
        html = html.replace("</style>", "button[aria-pressed=true]{background:#006b70;color:white}svg{margin:auto}</style>")
        (target / (key + ".html")).write_text(html,encoding="utf8")

def embed(app, name, template, context, doctree):
    if name == "book/Chapter_5/secular-dynamics":
        for key in ("angle","history"):
            frame = f'<iframe title="Secular {key}" src="../../_static/{key}.html" style="width:100%;height:465px;border:0"></iframe>'
            context["body"] = context["body"].replace(f"<!-- secular:{key} -->", frame)
    if name != "book/Chapter_4/planet-packing":
        return
    for key,title in titles.items():
        frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/packing/{key}.html" style="width:100%;height:720px;border:0"></iframe>'
        context["body"] = context["body"].replace(f"<!-- packing:{key} -->",frame)

def setup(app):
    app.connect("builder-inited",render)
    app.connect("html-page-context",embed)
    return {"parallel_read_safe":True}
