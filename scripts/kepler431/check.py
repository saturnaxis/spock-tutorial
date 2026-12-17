"""Check the portable chapter against the stored integrations without SPOCK."""
import json
from pathlib import Path
import numpy as np

root = Path(__file__).resolve().parents[2]
rows = json.loads((root/'data/kepler431/sample.json').read_text())['rows']
book = json.loads((root/'book/Chapter_15/kepler-431.ipynb').read_text())
env = {}
for cell in book['cells']:
    if cell['cell_type']=='code':
        exec(''.join(cell['source']), env)
assert [r['id'] for r in rows] == list(range(len(rows)))
for variable, column in [('ecc','e'), ('peri','peri'), ('mean','mean'), ('score','score')]:
    np.testing.assert_allclose(env[variable], [r[column] for r in rows], rtol=1e-14)
for threshold in [0,.1,.5,.9,1]:
    count, bounds = env['limits'](threshold)
    kept = env['Z'][env['score'] >= threshold]
    assert count == len(kept)
    if count:
        rank = int(np.ceil(.84*count))
        np.testing.assert_allclose(bounds, np.sort(kept,axis=0)[rank-1])
    else:
        assert np.isnan(bounds).all()

# Use the full normalized target densities to check the notebook's log ratios.
lo, hi = 1.e-4, .18
ecc = env['ecc']
g = 1/(ecc*np.log(hi/lo))
for kind, sigma in [('Log-uniform', .03), ('Uniform', .03), ('Rayleigh', .005),
                    ('Rayleigh', .03), ('Rayleigh', .1)]:
    density = g
    if kind == 'Uniform':
        density = np.full_like(ecc, 1/(hi-lo))
    if kind == 'Rayleigh':
        norm = np.exp(-.5*(lo/sigma)**2) - np.exp(-.5*(hi/sigma)**2)
        density = ecc*np.exp(-.5*(ecc/sigma)**2)/(sigma**2*norm)
    expected = np.prod(density/g, axis=1)
    actual = env['prior_weights'](kind, sigma)
    np.testing.assert_allclose(actual/actual.sum(), expected/expected.sum(), atol=1e-14)
    for w in [actual, actual*env['score']]:
        assert 1 <= env['effective_n'](w) <= len(rows)+1e-8
        for x in [*ecc.T, *env['Z'].T]:
            limit = env['weighted_upper'](x, w)
            assert w[x < limit].sum() < .84*w.sum() <= w[x <= limit].sum()+1.e-12
kept = env['Z'][env['score'] >= .5]
for pct in range(50, 100):
    bounds = np.quantile(kept, pct/100, axis=0, method='inverted_cdf')
    inside = kept <= bounds
    joint = int(inside.all(axis=1).sum())
    margins = inside.sum(axis=0)
    assert max(0, margins.sum()-len(kept)) <= joint <= margins.min()
print('Verified three priors, weighted percentiles and 50 joint rectangles.')
