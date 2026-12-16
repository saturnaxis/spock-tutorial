"""Use the trusted notebook to refresh scores and browser figures."""
from pathlib import Path
import nbformat, os, json
root = Path(__file__).resolve().parents[2]
os.chdir(root)
book=nbformat.read(root/'book/Chapter_13/validation.ipynb',4)
for cell in book.cells:
    if set(cell.metadata.get('tags',[])) & {'portable','validation-core'}:
        exec(cell.source,globals())

def tidy(d):
    return {k:val if np.isfinite(val) else None for k,val in d.items()}

states = [tidy(decision(y,p,k/100)) for k in range(101)]
curve = [tidy(decision(y,p,t)) for t in np.r_[np.inf,np.unique(p)[::-1]]]
cal = {name:{'brier':losses(y,q)[0], 'bins':{k:list(reliability(y,q,k)) for k in range(3,11)}}
       for name,q in [('Original',p),('Squared',p**2)]}
payload = dict(states=states, curve=curve, calibration=cal, prior=y.mean(), auc=ranking(y,p)[0], ap=ranking(y,p)[1])
(root/'scripts/labs/validation-data.js').write_text('const validation='+json.dumps(payload,allow_nan=False)+';\n')
with (root/'data/validation/scores.csv').open('w',newline='') as out:
    writer=csv.writer(out)
    writer.writerow(['mass_factor','system','family','y','score'])
    for factor,records,target,score in [(1,rows,y,p),(2,other,Y,P)]:
        for row,truth,value in zip(records,target,score):
            writer.writerow([factor,row['system'],row['family'],truth,value])
