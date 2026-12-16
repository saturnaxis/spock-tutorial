"""Regenerate the saved experiment by running the trusted Chapter 4 physics cells."""
import json
from pathlib import Path
import numpy as np
import rebound

root = Path(__file__).resolve().parents[2]
notebook = json.loads((root / 'book/Chapter_4/planet-packing.ipynb').read_text(encoding='utf8'))
ns = dict(np=np, rebound=rebound)
for cell in notebook['cells']:
    if cell['metadata'].get('packing_source'):
        exec(''.join(cell['source']), ns)

sample = {field:ns[field] for field in ['horizon','spacings','phases','survey','checks','Mstar','P1']}
sample.update(rebound=rebound.__version__, numpy=np.__version__, masses=ns['masses'].tolist(),
              axes_over_a1={str(d):ns['packed_axes'](d, ns['axes'][0], ns['masses']).tolist() for d in ns['spacings']},
              units=['P1','a1','Mstar'], G=ns['G_code'], integrator='WHFast', elements='astrocentric circular coplanar, mean longitudes in degrees',
              detection='line search every step, fixed initial individual Hill radii', time_unit='initial inner period')

sample.update(zip(('inner','middle','outer'),ns['axes'].tolist()))
Path(__file__).with_name('records.json').write_text(json.dumps(sample,indent=2,allow_nan=False)+'\n',encoding='utf8')
for phase, run in ns['replays'].items():
    ref = next(r for r in sample['survey'] if r['phase']==phase and r['delta']==3.0)
    assert abs(run['frames'][-1][0]-ref['end']) < 1e-7 and ref['pair']=='–'.join(str(i+1) for i in run['pair'])
Path(__file__).with_name('replay.json').write_text(json.dumps(dict(phases=sample['phases'],replays=ns['replays']),separators=(',',':'),allow_nan=False)+'\n',encoding='utf8')
