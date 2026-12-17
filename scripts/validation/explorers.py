"""Join the two surveys and reproduce the Chapter 13 resampling experiment."""
import csv,json
from pathlib import Path
import numpy as np
root = Path(__file__).resolve().parents[2]

def read(file):
    with (root/'data'/file).open() as f:
        return list(csv.DictReader(f))

scores = {(int(r['mass_factor']),r['system']):float(r['score']) for r in read('validation/scores.csv')}
original = read('training/compact.csv')
other = read('validation/double.csv')
reserved = [r for r in original if int(r['family'])>=78]
assert len(reserved)==len(other)==90
for a,b in zip(reserved,other):
    assert all(a[k]==b[k] for k in ('system','family','ratio12','ratio23','lambda2','lambda3'))

def case(r,mass):
    score=scores.get((mass,r['system']))
    assert (score is not None)==(r['status']=='eligible')
    return dict(id=r['system'],family=int(r['family']),time=float(r['elapsed']),score=score,
                y=int(r['y']),ratios=[float(r[k]) for k in ['ratio12','ratio23']],
                angles=[float(r[k]) for k in ['lambda2','lambda3']],
                features={k:float(v) for k,v in list(r.items())[9:]} if score is not None else {})

base=[case(r,1) for r in reserved]
heavy=[case(r,2) for r in other]
valid=[r for r in base if r['score'] is not None]
family=np.array([r['family'] for r in valid])
loss=np.array([(r['score']-r['y'])**2 for r in valid])
groups=np.unique(family)
blocks=[np.flatnonzero(family==g) for g in groups]
rng=np.random.default_rng(13020)
family_draws=[]
for _ in range(2000):
    chosen=rng.integers(len(groups),size=len(groups))
    indices=np.concatenate([blocks[k] for k in chosen])
    family_draws.append([round(loss[indices].mean(),9),len(indices),groups[chosen].tolist()])
assert family_draws[0][1]==79 and family_draws[0][2].count(83)==3
rng=np.random.default_rng(13021)
row_draws=[[round(loss[rng.integers(len(loss),size=len(loss))].mean(),9),len(loss)] for _ in range(2000)]
splits=[]
for lo,hi in [(0,60),(60,78),(78,96)]:
    split=[]
    for g in range(lo,hi):
        outcomes=['early' if r['status']=='early' else int(r['y']) for r in original if int(r['family'])==g]
        assert len(outcomes)==5
        split.append(outcomes)
    splits.append(split)
for cases in [base,heavy]:
    print([(y,sum(r['score']>=.5 for r in cases if r['y']==y and r['score']!=None),sum(r['y']==y and r['score']!=None for r in cases)) for y in (1,0)])
for draws in (family_draws,row_draws):
    print(np.quantile([d[0] for d in draws],[.025,.975]))
tree=json.loads((root/'data/training/compact-model/classifier.json').read_text())['learner']['gradient_booster']['model']['trees'][0]
features=json.loads((root/'data/training/compact-model/recipe.json').read_text())['features']
cut=[features[tree['split_indices'][0]],tree['split_conditions'][0]]
# Only the development sample and non-test splits belong in Chapters 8–12.
training=json.loads((root/'scripts/labs/training-data.js').read_text().split('=',1)[1].strip().rstrip(';'))
column=training['names'].index('Ten features')
for name,row in zip(training['ids'],training['predictions'],strict=True):
    scores[1,name]=row[column]
dev=[case(r,1) for r in original if 60<=int(r['family'])<78]
assert len(dev)==90 and sum(r['score'] is not None for r in dev)==74
assert dev[0]['id']=='f60-0' and dev[0]['score'] is None
assert dev[1]['id']=='f60-1' and dev[1]['score'] is not None
early=dict(cut=cut,base=dev,splits=splits[:2])
(root/'scripts/labs/development.js').write_text('const survey='+json.dumps(early,separators=(',',':'),allow_nan=False)+';\n')
data=dict(cut=cut,base=base,heavy=heavy,draws=[family_draws,row_draws])
(root/'scripts/labs/experiments.js').write_text('const survey='+json.dumps(data,separators=(',',':'),allow_nan=False)+';\n')
