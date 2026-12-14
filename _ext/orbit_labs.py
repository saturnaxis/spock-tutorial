"""Render the saved REBOUND samples without requiring REBOUND during a book build."""
from pathlib import Path

titles = {"motion": "Three planets around a moving star", "accuracy": "Resolution and energy conservation"}

def render(app):
    if app.builder.name != "html":
        return
    src = Path(app.srcdir) / "scripts"
    inputs = src / "rebound_data"
    target = Path(app.outdir) / "_static" / "rebound"
    target.mkdir(exist_ok=True, parents=True)
    template = (src / "scaling/lab.html").read_text(encoding="utf8")
    js = (inputs / "plots.js").read_text(encoding="utf8")
    for key, title in titles.items():
        raw = (inputs / (key + ".json")).read_text(encoding="utf8").strip()
        html = template.replace("TITLE_TEXT", title).replace("LAB_DATA",raw).replace("LAB_CODE",js.replace("lab.title",repr(title)))
        html = html.replace("</style>", "button[aria-pressed=true]{background:#006b70;color:white}svg{margin:auto}</style>")
        (target / (key + ".html")).write_text(html,encoding="utf8")

def embed(app, name, template, context, doctree):
    if name != "book/Chapter_3/rebound":
        return
    for key,title in titles.items():
        frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/rebound/{key}.html" style="width:100%;height:720px;border:0"></iframe>'
        context["body"] = context["body"].replace(f"<!-- rebound:{key} -->",frame)

def setup(app):
    app.connect("builder-inited",render)
    app.connect("html-page-context",embed)
    return {"parallel_read_safe":True}
