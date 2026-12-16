"""Load Chapter 10 records locally, including when the preview is opened offline."""
import csv
import json
from pathlib import Path


def generate(app):
    if app.builder.name != 'html':
        return
    folder = Path(app.srcdir) / 'data/features'
    with (folder / 'audit.csv').open() as f:
        audit = [[r['group'], r['window_status']] for r in csv.DictReader(f)]
    histories = json.loads((folder / 'histories.json').read_text())
    dest = Path(app.outdir) / '_static/labs'
    dest.mkdir(exist_ok=True, parents=True)
    data = dict(histories=histories, audit=audit)
    (dest / 'feature-data.js').write_text('const archive = ' + json.dumps(data, allow_nan=False) + ';\n')


def embed(app, name, template, context, doctree):
    if name != 'book/Chapter_10/feature-engineering':
        return
    for key, title in [('geometry', 'Eccentricity vectors'), ('history', 'Inspect ten features'), ('audit', 'Filter measurement windows')]:
        frame = f'<iframe class="scaling-lab" title="{title}" src="../../_static/features.html?{key}" style="width:100%;height:580px;border:0"></iframe>'
        context['body'] = context['body'].replace(f'<!-- feature:{key} -->', frame)


def setup(app):
    app.connect('builder-inited', generate)
    app.connect('html-page-context', embed)
    return {'parallel_read_safe': True}
