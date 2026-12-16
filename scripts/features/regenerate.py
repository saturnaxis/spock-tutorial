"""Rebuild Chapter 10 products from the trusted notebook and Chapter 9 archive."""
from pathlib import Path
import csv
import hashlib
import json
import numpy as np
import nbformat
import rebound

root = Path(__file__).resolve().parents[2]
book = nbformat.read(root / 'book/Chapter_10/feature-engineering.ipynb', 4)
scope = dict(np=np, rebound=rebound)
for cell in book.cells:
    if 'feature-core' in cell.metadata.get('tags', []):
        exec(cell.source, scope)

def read(name):
    path = root / 'data/library-s2020' / (name+'.jsonl')
    return [json.loads(line) for line in path.read_text().splitlines()]

def digest(row):
    return hashlib.sha256(json.dumps(row, sort_keys=True, separators=(',', ':')).encode()).hexdigest()

def clean(obj):
    if isinstance(obj, dict):
        return {key:clean(v) for key,v in obj.items()}
    if isinstance(obj, list):
        return [clean(v) for v in obj]
    if isinstance(obj, float) and not np.isfinite(obj):
        return None
    return obj

folder = root / 'data/features'
folder.mkdir(exist_ok=True)
survey, demos = read('initial-conditions-s2020'), read('demo-inputs')
runs = [r for r in read('outcomes') + read('demo-outcomes') if r['steps_per_orbit']==50]
by_id = {r['system_id']:r for r in runs}
assert len(by_id) == len(runs) == len(survey)+len(demos)
columns = scope['columns']
selected = {}
for row in survey[:2]:
    selected[row['design']+'-long'] = scope['measure'](row,10000)
audit = []
for group, inputs in [('survey',survey),('demo',demos)]:
    rows = []
    for row in inputs:
        sid = row['system_id']
        run = by_id[sid]
        assert digest(row)==run['input_sha256'] and run['horizon_orbits']==500
        history = scope['measure'](row)
        summary = scope['summarize'](history)
        if row in survey[:2] or sid in ('demo-00','demo-19','demo-20','s2020-0003-broad'):
            selected[sid] = history
        status = history['status']
        if run['status']=='failed':
            status = 'unverified target'
        elif run['status']=='encounter' and run['elapsed_orbits']<=100:
            status = 'early encounter' if status=='early encounter' else 'window disagreement'
        elif status=='early encounter':
            status='window disagreement'
        missing = []
        if status=='complete':
            assert len(history['times'])==80 and history['times'][-1]<500
            if not np.isfinite(list(summary.values())).all():
                status='missing statistic'
                missing = [k for k,v in summary.items() if not np.isfinite(v)]
            rows.append(dict(system_id=sid,**clean(summary)))
        audit.append(dict(system_id=sid,group=group,family_id=row.get('family_id',''),partition=row.get('partition',''),
                          window_status=status,samples=len(history['times']),last_sample=history['times'][-1] if history['times'] else None,
                          missing_fields='|'.join(missing), near_pair=['12','23'][history['order']['near']],run_id=run['run_id'],input_sha256=digest(row)))
    with (folder/(group+'.csv')).open('w',newline='') as f:
        writer=csv.DictWriter(f, fieldnames=['system_id']+columns)
        writer.writeheader()
        writer.writerows(rows)
    print(group,len(rows),'rows with full windows')
with (folder/'audit.csv').open('w',newline='') as f:
    writer=csv.DictWriter(f,fieldnames=list(audit[0]))
    writer.writeheader()
    writer.writerows(audit)
(folder/'histories.json').write_text(json.dumps(clean(selected),allow_nan=False,separators=(',',':'))+'\n')
with (folder/'targets.csv').open('w',newline='') as f:
    keys=['system_id','run_id','horizon_orbits','survival_label','status']
    writer=csv.DictWriter(f,fieldnames=keys,extrasaction='ignore')
    writer.writeheader()
    writer.writerows(runs)
