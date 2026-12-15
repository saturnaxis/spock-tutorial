"""Embed the two Chapter 8 activities in the classic HTML book."""
def embed(app, name, template, context, doctree):
    if name != "book/Chapter_8/training-population":
        return
    for key, title in [("budget", "Probability of missing a period ratio window"), ("map", "Broad and focused period ratio samples")]:
        frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/population.html?{key}" style="width:100%;height:530px;border:0"></iframe>'
        context["body"] = context["body"].replace(f"<!-- population:{key} -->", frame)


def setup(app):
    app.connect("html-page-context", embed)
    return {"parallel_read_safe": True}
