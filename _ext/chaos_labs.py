def embed(app, name, template, context, doctree):
    if name == "book/Chapter_7/chaos":
        for key,title in [("shadows","Shadow encounter deadlines"),("rates","Classifier comparison")]:
            html = f'<iframe class="scaling-lab" title="{title}" src="../../_static/{key}.html" style="width:100%;height:560px;border:0"></iframe>'
            context["body"] = context["body"].replace(f"<!-- chaos:{key} -->",html)
        frame = '<iframe class="scaling-lab" title="MEGNO and encounter time" src="../../_static/chaos.html" style="width:100%;height:690px;border:0"></iframe>'
        context["body"] = context["body"].replace("<!-- chaos:lab -->",frame)

def setup(app):
    app.connect("html-page-context",embed)
    return {"parallel_read_safe":True}
