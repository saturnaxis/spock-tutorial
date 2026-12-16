"""Compare the ten features to a local SPOCK 2.1.1 source distribution."""
import importlib.util
import json
from pathlib import Path
import sys
import nbformat
import numpy as np
import rebound

root = Path(__file__).resolve().parents[2]
reference = Path(sys.argv[1]) / "spock/features.py"
spec = importlib.util.spec_from_file_location("reference_features", reference)
ref = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ref)
scope = dict(np=np, rebound=rebound)
book = nbformat.read(root / "book/Chapter_10/feature-engineering.ipynb", 4)
for cell in book.cells:
    if 'feature-core' in cell.metadata.get('tags', []) or cell.source.startswith('def secular_clock'):
        if cell.source.startswith('def secular_clock'):
            exec(cell.source.split('\nfor row in inputs')[0],scope)
        else:
            exec(cell.source,scope)

def load(name):
    return [json.loads(line) for line in (root/'data/library-s2020'/name).read_text().splitlines()]

survey = load('initial-conditions-s2020.jsonl')
demos = load('demo-inputs.jsonl')
for row, window in [(r,10000) for r in survey[:2]] + [(r,100) for r in [*survey[:2],survey[6],demos[19],demos[20]]]:
    observed = scope['summarize'](scope['measure'](row,window))
    sim = scope['start_system'](row,50)
    sim.init_megno(seed=42)
    trio = ref.Trio([1,2,3],sim,80)
    trio.fill_starting_features(sim)
    for i, epoch in enumerate(np.linspace(0,window,80)):
        sim.integrate(epoch,exact_finish_time=0)
        trio.fill_tseries_entry(sim,1.,i)
    trio.fill_final_features(sim)
    for column in scope['columns']:
        np.testing.assert_allclose(observed[column],trio.features[column],rtol=1e-8,atol=1e-12,equal_nan=True)
    np.testing.assert_allclose(scope['secular_clock'](row),trio.features['Tsec'],rtol=1e-10)
    print(row['system_id'],window,'passed')
