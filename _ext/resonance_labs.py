def embed(app, name, template, context, doctree):
    if name == "book/Chapter_6/mean-motion-resonances":
        swing = '<iframe class="scaling-lab" title="Pendulum, resonant angle and phase portrait" src="../../_static/pendulum.html" style="width:100%;height:850px;border:0"></iframe>'
        context["body"] = context["body"].replace("<!-- resonance:pendulum -->",swing)
        frame = '<iframe class="scaling-lab" title="Explore the 3:2 resonance" src="../../_static/resonance.html" style="width:100%;height:690px;border:0"></iframe>'
        context["body"] = context["body"].replace("<!-- resonance:scan -->",frame)

def setup(app):
    app.connect("html-page-context",embed)
    return {"parallel_read_safe":True}
