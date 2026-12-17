"""Store just the package scores and sampling metadata for offline replay."""
from pathlib import Path
import json, base64, zlib
root = Path(__file__).resolve().parents[2]
path = root/'book/Chapter_15/kepler-431.ipynb'
book = json.loads(path.read_text())
data = json.loads((root/'data/kepler431/sample.json').read_text())
rows = data.pop('rows')
assert len(rows) == 1500, "Complete the Kepler-431 integrations before refreshing the notebook"
assert [r['id'] for r in rows] == list(range(len(rows)))
data['scores'] = [r['score'] for r in rows]
payload = base64.b64encode(zlib.compress(json.dumps(data,separators=(',',':')).encode(),9)).decode()
cell, = [c for c in book['cells'] if 'snapshot431' in ''.join(c['source'])]
cell['source']=[f'snapshot431 = "{payload}"\n' if line.startswith('snapshot431 = ') else line for line in cell['source']]
for c in book['cells']:
    if c['cell_type']=='code':
        c.update(outputs=[],execution_count=None)
path.write_text(json.dumps(book,indent=1,ensure_ascii=False)+'\n')
