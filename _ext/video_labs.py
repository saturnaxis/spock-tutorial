"""Add optional players to the HTML book, leaving notebook links intact."""
import json
from html import escape
from pathlib import Path

videos = json.loads(Path(__file__).with_name("videos.json").read_text(encoding="utf8"))

def embed(app, name, template, context, doctree):
    body = context.get("body", "")
    for key, item in videos.items():
        marker = f"<!-- video:{key} -->"
        if marker not in body:
            continue
        sources = []
        base = "https://www.youtube-nocookie.com/embed/" + key + "?playsinline=1"
        for clip in item["clips"]:
            sources.append((clip["label"],base+f'&start={clip["start"]}&end={clip["end"]}'))
        sources.append(("Full video",base))
        controls = ""
        if len(sources)>1:
            options = "".join(f'<option value="{escape(url)}">{escape(label)}</option>' for label,url in sources)
            controls = f'<label>Watch <select>{options}</select></label>'
        title = escape(item["title"])
        panel = (f'<details class="lesson-video" data-title="{title}" data-url="{escape(sources[0][1])}">'
                 f'<summary>Watch here · {escape(sources[0][0])}</summary>{controls}'
                 '<div class="video-slot"></div></details>')
        body = body.replace(marker,panel)
    context["body"] = body

def setup(app):
    app.connect("html-page-context",embed)
    return {"parallel_read_safe":True}
