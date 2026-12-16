"""Translate notebook comments to MyST directives without exposing markup in Colab."""
import json
import re
from html import escape
from pathlib import Path

index = Path(__file__).with_name('videos.json')
videos = json.loads(index.read_text(encoding='utf8'))

def directives(app, name, source):
    if '<!-- video:' not in source[0]:
        return
    app.env.note_dependency(str(index))
    book = json.loads(source[0])
    for cell in book['cells']:
        if cell['cell_type'] != 'markdown':
            continue
        text = ''.join(cell['source'])
        for key, info in videos.items():
            marker = f'<!-- video:{key} -->'
            if marker not in text:
                continue
            clips = info['clips']
            params = '?playsinline=1'
            if clips:
                params += '&start={start}&end={end}'.format(**clips[0])
            fence = chr(96)*3
            platform = info.get('platform', 'youtube')
            block = f'{fence}{{{platform}}} {key}\n:width: 100%\n:url_parameters: {params}\n{fence}'
            # Wrap only this video's title, attribution, question, player and links.
            start = text.rfind('**Optional video · ', 0, text.index(marker))
            links = text.find('On Vimeo · ' if platform == 'vimeo' else 'On YouTube · ', text.index(marker))
            if start < 0 or links < 0:
                raise ValueError(f'{name}: missing title or direct links for {key}')
            stop = text.find('\n',links)
            if stop == -1:
                stop = len(text)
            heading, body = text[start:stop].split('\n',1)
            title = heading.strip().removeprefix('**Optional video · ').removesuffix('**')
            author, content = body.split('\n',1)
            outer = chr(96)*4
            lengths = [divmod(c["end"]-c["start"],60) for c in clips]
            duration = ("Excerpt lengths · " + " and ".join(f"{m}:{s:02d}" for m,s in lengths)) if clips else "Full video · duration in the player"
            callout = (f'{outer}{{admonition}} Watch · {title}\n:class: watch-video\n\n'
                       f'**{author.strip()}** · {duration}\n\n{content.strip().replace(marker,block)}\n\n{outer}')
            text = text[:start] + callout + text[stop:]
        cell['source'] = text.splitlines(keepends=True)
    source[0] = json.dumps(book,ensure_ascii=False)

def annotate(app, name, template, context, doctree):
    """Supply accessible names and chapter 6 segment links on the generated players."""
    def label(match):
        key = match.group(1)
        if key not in videos:
            return match.group()
        info = videos[key]
        title = escape(info['title'])
        target = 'lesson-' + key
        attrs = f'title="{title}" name="{target}" loading="lazy"'
        return match.group().replace('<iframe ',f'<iframe {attrs} ',1)
    body = re.sub(r'<iframe [^>]*src="https://(?:www\.youtube\.com/embed|player\.vimeo\.com/video)/([\w-]+)[^>]*>',label,context.get('body',''))
    for key,info in videos.items():
        if len(info['clips'])<2 or f'name="lesson-{key}"' not in body:
            continue
        links = []
        for clip in info['clips']:
            url = f'https://www.youtube.com/embed/{key}?playsinline=1&amp;start={clip["start"]}&amp;end={clip["end"]}'
            links.append(f'<a target="lesson-{key}" href="{url}">{escape(clip["label"])}</a>')
        pos = body.index('</div>',body.index(f'name="lesson-{key}"'))+6
        menu = '<nav class="video-segments" aria-label="Pendulum excerpts">Play here · '+' '.join(links)+'</nav>'
        body = body[:pos]+menu+body[pos:]
    context['body'] = body

def setup(app):
    app.connect('source-read',directives,priority=100)
    app.connect('html-page-context',annotate)
    return {'parallel_read_safe':True}
