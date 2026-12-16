"""Refresh normalized phase-space samples from the Chapter 7 system factory."""
import json
from pathlib import Path
import numpy as np
import rebound

root = Path(__file__).resolve().parents[2]
cells = json.loads((root/'book/Chapter_7/chaos.ipynb').read_text())['cells']
exec(next(''.join(c['source']) for c in cells if ''.join(c['source']).startswith('def system(')))

def sample(periods):
    sim = system(periods,seed=17)
    assert sim.N_real == 4 and sim.N_var == 4
    p = sim.particles
    a = p[1].orbit(primary=p[0]).a
    def norm():
        return np.sqrt(sum(np.dot(v.xyz,v.xyz)+100*np.dot(v.vxyz,v.vxyz)
                           for v in (p[k] for k in range(4,8))))/a
    initial = norm()
    rows = []
    for n in range(0,4001,5):
        try:
            if n:
                sim.integrate(n*10,exact_finish_time=0)
        except rebound.Encounter:
            break
        distance = min(np.linalg.norm(np.subtract(p[i].xyz,p[j].xyz))
                       for i,j in [(1,2),(1,3),(2,3)])
        assert np.isclose(sim.t,10*n)
        rows.append([n,round(distance/a,7),round(np.log10(norm()/initial),7)])
    return dict(rows=rows,limit=.002/a)

cases = {'Reference':sample([10.,16.,25.])}
for r in (1.34,1.28,1.23,1.19):
    cases[str(r)] = sample([10.,10*r,10*r*r])
for key,case in cases.items():
    print(key,case['rows'][-1])
(root/'scripts/labs/separation.js').write_text('const tracks='+json.dumps(cases,allow_nan=False)+';\n')
