"""Expand the three validation activities in Chapter 13."""
def embed(app, name, template, context, doctree):
    if name != "book/Chapter_13/validation":
        return
    for key, title in [("decision","Choose a threshold"), ("rank","Compare ROC and precision–recall"), ("calibration","Explore calibration")]:
        frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/validation.html?{key}" style="width:100%;height:660px;border:0"></iframe>'
        context['body'] = context['body'].replace(f'<!-- validation:{key} -->', frame)


def setup(app):
    app.connect("html-page-context", embed)
    return {"parallel_read_safe": True}
