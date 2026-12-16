"""Refresh the compact offline snapshot without changing the feature order."""
import base64
import json
import zlib
from pathlib import Path

root = Path(__file__).resolve().parents[2]
path = root/'book/Chapter_14/spock-source.ipynb'
book = json.loads(path.read_text())
data = json.loads((root/'data/package/trace.json').read_text())
compact = json.dumps(data, separators=(',', ':'), allow_nan=False).encode()
payload = base64.b64encode(zlib.compress(compact, 9)).decode('ascii')
cell, = [c for c in book['cells'] if 'archive = json.loads(' in ''.join(c['source'])]
head, tail = ''.join(cell['source']).split('# Embedded copy', 1)
tail = tail[tail.index('records = archive'):]
source = head + f'''# Embedded copy of data/package/trace.json for offline use.
import base64, zlib
snapshot = "{payload}"
archive = json.loads(zlib.decompress(base64.b64decode(snapshot)))
''' + tail
cell['source'] = source.splitlines(True)
cell['metadata'].setdefault('jupyter', {})['source_hidden'] = True
cell['metadata']['tags'] = ['hide-input']
for c in book['cells']:
    if c['cell_type']=='code':
        c.update(execution_count=None,outputs=[])
path.write_text(json.dumps(book,indent=1,ensure_ascii=False)+'\n')
