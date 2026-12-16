"""Regenerate Chapter 14 in a dedicated SPOCK environment."""
import json
from pathlib import Path
import numpy as np
import rebound, spock, xgboost
from spock import FeatureClassifier
from spock.features import get_pairs

root = Path(__file__).resolve().parents[2]

def system(ratio):
    sim = rebound.Simulation()
    sim.G = 4*np.pi**2
    sim.add(m=1.)
    for period, angle in zip([1.,1.34,1.34*1.29,1.34*1.29*ratio],[0.,1.,3.,5.]):
        sim.add(m=1.e-5, P=period, e=.01, l=angle)
    sim.move_to_com()
    return sim

def trace(model,ratio):
    sim = system(ratio)
    trios = [[1,2,3],[2,3,4]]
    pairs = [get_pairs(sim,t) for t in trios]
    features, complete = model.generate_features(sim,n_jobs=1)
    assert sim.t == 0
    clocks = [float(row['Tsec']) for row in features]
    matrix = np.array([list(row.values()) for row in features])
    assert matrix.shape == (2,11)
    scores = model.model.predict_proba(matrix)[:,1] if complete else []
    prediction = float(model.predict_stable(sim,n_jobs=1))
    assert np.isclose(prediction,min(scores) if complete else 0,atol=1e-6)
    print(ratio,clocks,complete,scores,prediction,flush=True)
    return dict(ratio=ratio,clocks=clocks,complete=bool(complete),pairs=pairs,
                rows=[{k:float(v) if np.isfinite(v) else None for k,v in row.items()}
                      for row in features] if complete else [],
                scores=list(map(float,scores)),prediction=prediction)

if __name__ == '__main__':
    model = FeatureClassifier()
    versions = dict(spock=spock.__version__,rebound=rebound.__version__,
                    xgboost=xgboost.__version__,numpy=np.__version__)
    print(versions)
    records = [trace(model,r) for r in [1.07,1.15,1.20,1.24,1.28,1.32,1.38]]
    data = dict(versions=versions,records=records)
    (root/'data/package/trace.json').write_text(json.dumps(data,indent=2,allow_nan=False)+'\n')
