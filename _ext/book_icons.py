"""Add browser and home-screen icons with paths relative to each page."""
def icons(app, pagename, templatename, context, doctree):
    context["theme_logo"] = dict(context.get("theme_logo", {}), text=app.config.html_title)
    url = context["pathto"]
    context["metatags"] = context.get("metatags", "") + (
        f'<link rel="icon" type="image/png" sizes="32x32" href="{url("_static/favicon.png", 1)}">\n'
        f'<link rel="apple-touch-icon" sizes="180x180" href="{url("_static/apple-touch-icon.png", 1)}">\n'
    )


def setup(app):
    app.connect("html-page-context", icons)
    return {"parallel_read_safe": True}
