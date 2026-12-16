"""Keep iframe styles and scripts outside Jupyter Book's global asset discovery."""
from pathlib import Path
from shutil import copytree


def copy_assets(app):
    if app.builder.name == "html":
        copytree(Path(app.srcdir) / "scripts/labs", Path(app.outdir) / "_static/labs", dirs_exist_ok=True)
        copytree(Path(app.srcdir) / "scripts/vendor/mathjax", Path(app.outdir) / "_static/mathjax", dirs_exist_ok=True)


def setup(app):
    app.connect("builder-inited", copy_assets)
    return {"parallel_read_safe": True}
