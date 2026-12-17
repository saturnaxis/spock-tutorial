"""Reproduce the synthetic timing example without a browser or external data."""
from math import isclose

def stream(seed):
    while True:
        seed = (1664525 * seed + 1013904223) % 2**32
        yield seed / 2**32

rng = stream(307)
rows = []
for _ in range(800):
    eb = .005 + .055 * next(rng)
    r = .0088 + .04 * (2 * next(rng) - 1)
    outer = .06 * next(rng)
    rows.append((eb, abs(eb+r), abs(r), outer))
band = [row for row in rows if abs(row[2] - .0088) <= .0004 + 1e-12]
assert len(band) == 17 and all(row[2] < .012 for row in band)
assert sum(row[2] + row[3] < .048 for row in band) == 9
assert sum(row[2] < .012 for row in rows) == 235
for k in range(1,60):
    unweighted = (.8*(60-k) + .4*k) / 60
    weighted = .8*.8 + .2*.4
    assert isclose(weighted,.72)
    if k == 30:
        assert isclose(unweighted,.60)
print('Timing subset 9 of 17. Balanced allocation 60%. Population 72%.')
