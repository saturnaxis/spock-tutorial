"""Keep iframe styles and scripts outside Jupyter Book's global asset discovery."""
from pathlib import Path
from shutil import copytree


def copy_assets(app):
    if app.builder.name == "html":
        copytree(Path(app.srcdir) / "LICENSES", Path(app.outdir) / "_static/licenses", dirs_exist_ok=True)
        copytree(Path(app.srcdir) / "scripts/labs", Path(app.outdir) / "_static/labs", dirs_exist_ok=True)
        sample = (Path(app.srcdir) / "data/kepler431/sample.json").read_text(encoding="utf8")
        (Path(app.outdir) / "_static/labs/k431-data.js").write_text("const sample431 = " + sample + ";", encoding="utf8")
        trace = (Path(app.srcdir) / "data/package/trace.json").read_text(encoding="utf8")
        (Path(app.outdir) / "_static/labs/traces.js").write_text("const traceData = " + trace + ";", encoding="utf8")
        copytree(Path(app.srcdir) / "scripts/vendor/mathjax", Path(app.outdir) / "_static/mathjax", dirs_exist_ok=True)


def setup(app):
    app.connect("builder-inited", copy_assets)
    app.connect("build-finished", fit_frames, priority=990)
    app.connect("html-page-context", insert_labs)
    return {"parallel_read_safe": True}


def insert_labs(app, name, template, context, doctree):
    import re
    def frame(match):
        key, title = match.groups()
        return (f'<iframe class="scaling-lab" title="{title}" '
                f'src="../../_static/explore.html?{key}" '
                'style="width:100%;height:clamp(645px,calc(800px - 20vw),740px);border:0"></iframe>')
    if 'body' in context:
        context['body'] = re.sub(r'<!-- explore:(\w+) (.+?) -->', frame, context['body'])
        # Preserve full links in standalone notebooks and keep book navigation local.
        if name.startswith("book/Chapter_"):
            prefix = 'href="https://saturnaxis.github.io/spock-tutorial/book/'
            context['body'] = context['body'].replace(prefix, 'href="../')


def fit_frames(app, exception):
    """Include the same sizing helper in generated and static local activities."""
    if exception or app.builder.name != 'html':
        return
    static = Path(app.outdir) / '_static'
    helper = (static / 'labs/measure-frame.js').read_text()
    for page in static.rglob('*.html'):
        if 'mathjax' in page.parts:
            continue
        html = page.read_text()
        if 'book-content-height' in html:
            continue
        pos = html.lower().rfind('</body>')
        if pos < 0:
            pos = html.lower().rfind('</html>')
        if pos < 0:
            pos = len(html)
        page.write_text(html[:pos] + '<script>' + helper + '</script>' + html[pos:])
