"""Expand the five training activities in Chapter 12."""
def embed(app, name, template, context, doctree):
    if name != "book/Chapter_12/training":
        return
    for key, title in [("cost","Explore log loss"), ("leaf","Update one leaf"), ("compare","Compare four classifiers"), ("loss","Compare learning curves"), ("path","Follow the survival odds")]:
        frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/training.html?{key}" style="width:100%;height:660px;border:0"></iframe>'
        context['body'] = context['body'].replace(f'<!-- training:{key} -->', frame)


def setup(app):
    app.connect("html-page-context", embed)
    return {"parallel_read_safe": True}
