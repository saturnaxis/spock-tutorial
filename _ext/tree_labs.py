"""Expand the three decision-tree activities in Chapter 11."""
def embed(app, name, template, context, doctree):
    if name != "book/Chapter_11/decision-trees":
        return
    for key, title in [('split','Choose a cut'), ('path','Trace a decision'), ('validation','Refit with one system held out')]:
        frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/trees.html?{key}" style="width:100%;height:660px;border:0"></iframe>'
        context['body'] = context['body'].replace(f'<!-- trees:{key} -->', frame)


def setup(app):
    app.connect("html-page-context", embed)
    return {"parallel_read_safe": True}
