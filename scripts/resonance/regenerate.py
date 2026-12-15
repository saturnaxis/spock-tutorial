"""Run from the repository root. Rebuild the self-contained HTML activity."""
from pathlib import Path
import json
import numpy as np

def render(records, diagnose):
    cases = []
    for r,M,d in records:
        u,t,h = diagnose(d)
        cases.append(dict(r=float(r),M=M,minimum=float(d[:,7].min()),end=float(d[-1,0]),
                          floor=d[:,3:5].min(axis=0).round(6).tolist(),
                          turns=u.round(7).tolist(), times=t.round(5).tolist(),
                          directions=h.round(6).tolist()))
    template = Path(__file__).with_name('scan.html').read_text(encoding='utf8')
    Path('_static/resonance.html').write_text(template.replace('SCAN_DATA',json.dumps(cases,separators=(',',':'))),encoding='utf8')

if __name__ == '__main__':
    state = {}
    for cell in json.loads(Path('book/Chapter_6/mean-motion-resonances.ipynb').read_text(encoding='utf8'))['cells']:
        if cell['metadata'].get('resonance_source'):
            exec(''.join(cell['source']), state)
    render(state['records'],state['diagnose'])
