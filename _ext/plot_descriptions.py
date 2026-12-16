"""Keep the description with its code cell when CI refreshes image outputs."""
from docutils import nodes
from sphinx.util import logging

log = logging.getLogger(__name__)

def describe(app, document):
    for cell in document.findall(nodes.container):
        if cell.get("nb_element") != "cell_code":
            continue
        images = list(cell.findall(nodes.image))
        if not images:
            continue
        alts = cell.get("cell_metadata", {}).get("plot_alt", [])
        if len(images) != len(alts) or any(not t.strip() for t in alts):
            log.warning("Provide one plot_alt description per saved figure in cell %s",
                        cell.get("cell_index"), location=cell)
            continue
        for image, text in zip(images, alts):
            image["alt"] = text

def setup(app):
    app.connect("doctree-read", describe)
    return {"parallel_read_safe": True}
