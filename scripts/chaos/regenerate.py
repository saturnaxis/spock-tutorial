"""Run from the repository root to regenerate the offline Chapter 7 activity."""
import json
from pathlib import Path
import numpy as np
import rebound
state = dict(np=np,rebound=rebound)
for cell in json.loads(Path('book/Chapter_7/chaos.ipynb').read_text(encoding='utf8'))['cells']:
    if cell['metadata'].get('chaos_source'):
        exec(''.join(cell['source']),state)
data = []
for name,(samples,event) in state['runs'].items():
    assert event[0]!='encounter' or np.all(samples[:,0]<event[1])
    data.append(dict(name=name,points=samples.tolist(),event=event))
template=Path(__file__).with_name('lab.html').read_text(encoding='utf8')
Path('_static/chaos.html').write_text(template.replace('CHAOS_DATA',json.dumps(data,allow_nan=False)),encoding='utf8')

for cell in json.loads(Path('book/Chapter_7/chaos.ipynb').read_text(encoding='utf8'))['cells']:
    if cell['metadata'].get('shadow_source') or ''.join(cell['source']).startswith('# Published true-positive'):
        exec(''.join(cell['source']),state)
panel = [[float(t) if np.isfinite(t) else None for t in row] for row in state['panel'].values()]
for key,values in [('shadows',panel),('rates',state['rates'])]:
    page = Path(__file__).with_name(key+'.html').read_text(encoding='utf8')
    Path('_static/'+key+'.html').write_text(page.replace('DATA_HERE',json.dumps(values,allow_nan=False)),encoding='utf8')
