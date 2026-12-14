"""Render portable Markdown callouts as Sphinx admonitions in the book."""
from docutils import nodes

def convert(app, document):
    kinds = {"Tip": nodes.tip, "Note": nodes.note, "Caution": nodes.caution}
    for quote in list(document.findall(nodes.block_quote)):
        if not quote.children or not isinstance(quote[0], nodes.paragraph):
            continue
        paragraph = quote[0]
        while paragraph.children and isinstance(paragraph[0], nodes.Text) and not paragraph[0].astext().strip():
            del paragraph[0]
        if len(paragraph) < 2 or not isinstance(paragraph[0], nodes.strong):
            continue
        kind = kinds.get(paragraph[0].astext())
        if kind and isinstance(paragraph[1], nodes.Text):
            paragraph[1] = nodes.Text(str(paragraph[1]).lstrip(" —"))
            del paragraph[0]
            quote.replace_self(kind("", *quote.children))

def setup(app):
    app.connect("doctree-read", convert)
    return {"parallel_read_safe": True}
