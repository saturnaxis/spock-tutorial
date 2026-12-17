"""Score a controlled Kepler-431 experiment with the Chapter 14 environment."""
import argparse
import json
from pathlib import Path
import numpy as np
import rebound
import spock
import xgboost

root = Path(__file__).resolve().parents[2]
periods = np.array([6.80257947, 8.70312154, 11.9216035])
seed = 43115
q = 5e-6

def system(e, peri, mean):
    sim = rebound.Simulation()
    sim.G = 4*np.pi**2
    sim.add(m=1.)
    for p, ecc, angle, phase in zip(periods/periods[0], e, peri, mean):
        sim.add(m=q, P=p, e=ecc, omega=angle, M=phase)
    sim.move_to_com()
    return sim

def run(workers, resume=False):
    draws = np.random.default_rng(seed).random((1500, 9))
    e = 1e-4 * 1800**draws[:, :3]
    peri, mean = 2*np.pi*draws[:, 3:6], 2*np.pi*draws[:, 6:]
    path = root / 'data/kepler431/sample.json'
    checkpoint = path.with_suffix('.partial')
    model_info = dict(spock=spock.__version__, rebound=rebound.__version__, xgboost=xgboost.__version__)
    result = []
    if resume:
        saved = checkpoint if checkpoint.exists() else path
        old = json.loads(saved.read_text())
        assert old['q'] == q and old['seed'] == seed and old['period_days'] == periods.tolist()
        assert all(old[key] == version for key, version in model_info.items())
        result = old['rows']
        assert len(result) <= len(e)
        for i, row in enumerate(result):
            assert row['id'] == i and 0 <= row['score'] <= 1
            actual = [row['e'], row['peri'], row['mean']]
            np.testing.assert_allclose(actual, [e[i], peri[i], mean[i]], rtol=1e-14)
    model = spock.FeatureClassifier()
    for start in range(len(result), len(e), 96):
        ids = range(start, min(start+96, len(e)))
        sims = [system(e[i], peri[i], mean[i]) for i in ids]
        scores = model.predict_stable(sims, n_jobs=workers)
        assert len(scores) == len(ids)
        for i, score in zip(ids, scores):
            assert 0 <= score <= 1
            result.append(dict(id=i, e=e[i].tolist(), peri=peri[i].tolist(),
                               mean=mean[i].tolist(), score=float(score)))
        data = dict(period_days=periods.tolist(), q=q, seed=seed, **model_info, rows=result)
        tmp = path.with_suffix('.tmp')
        tmp.write_text(json.dumps(data, separators=(',', ':'), allow_nan=False)+'\n')
        tmp.replace(checkpoint)
        print(f"{len(result)} of {len(e)} starts scored", flush=True)
    assert len(result) == len(e)
    if checkpoint.exists():
        checkpoint.replace(path)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--workers', type=int, default=1)
    parser.add_argument('--resume', action='store_true')
    args = parser.parse_args()
    run(args.workers, args.resume)
