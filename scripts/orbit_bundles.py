"""Regenerate the book's orbit projections from the archived experiments."""
from pathlib import Path
import csv, json
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

root=Path(__file__).resolve().parents[1]
data=root/'data'
def read(name):
    with (data/name).open() as f:
        return list(csv.DictReader(f)) if name.endswith('.csv') else list(map(json.loads,f))
teal,orange,ink,grey,blue='#006c68','#ad4819','#153249','#abbfc9','#4c60a5'
plt.rcParams.update({'font.size':14,'text.color':ink,'axes.labelcolor':ink,'axes.titleweight':'bold',
                     'axes.titlesize':15,'axes.spines.top':False,'axes.spines.right':False,
                     'axes.edgecolor':grey,'xtick.color':ink,'ytick.color':ink,'axes.titlepad':12})
def start(n=2,h=4.3):
    global fig
    fig,axes=plt.subplots(1,n,figsize=(9.6,h),layout='constrained',squeeze=False)
    return axes[0]
def save(i):
    fig.savefig(root/f'book/Chapter_{i}/bundle.png',dpi=175,facecolor='white')
    plt.close(fig)
phi=np.linspace(0,2*np.pi,301)
def ellipse(ax,a,e=0,w=0,col=grey,alpha=1,lw=1):
    r=a*(1-e**2)/(1+e*np.cos(phi-w))
    ax.plot(r*np.cos(phi),r*np.sin(phi),c=col,alpha=alpha,lw=lw)
def orbit(ax,R=1.39):
    ax.set(aspect='equal',xlim=(-R,R),ylim=(-R,R))
    ax.axis('off')
    ax.scatter(0,0,marker='*',color='#d69420',s=165,zorder=4)
def mark(ax,r,w,col,shape='o',size=65):
    ax.scatter(r*np.cos(w),r*np.sin(w),c=col,marker=shape,s=size,zorder=5,linewidths=1.9)
demo=read('library-s2020/demo-inputs.jsonl')[-6:]
out=read('library-s2020/demo-outcomes.jsonl')
sets=[[x for x in out if x['steps_per_orbit']==s][-6:] for s in (50,100)]
ids=[r['system_id'] for r in demo]
assert all([r['system_id'] for r in group]==ids for group in sets)
radii=np.array(demo[0]['period_yr'])**(2/3)
def phases(ax,keep,labels=False):
    orbit(ax,1.48)
    for a in radii:ellipse(ax,a)
    for j in [0,2]:mark(ax,radii[j],demo[0]['lambda_rad'][j],ink,'s',37)
    for j in keep:
        w=demo[j]['lambda_rad'][1]
        mark(ax,radii[1],w,teal,'o',57)
        if labels:ax.text(1.34*np.cos(w),1.34*np.sin(w),str(18+j),ha='center',va='center')
a,b=start()
phases(a,[2]);phases(b,range(6),True)
a.set_title('One start  ·  demo-20');b.set_title('Six possible starts')
save(1)
a,b=start()
t=np.array([x['elapsed_orbits'] for x in sets[0]])
for k,(ax,v,title) in enumerate([(a,np.full(6,500),'If every run reaches 500'),(b,t,'Stop at the first encounter')]):
    ax.barh(range(6),v,color=[orange if x<500 else teal for x in v],height=.59)
    ax.set(yticks=range(6),yticklabels=ids,xticks=[0,250,500],xlabel='Inner orbits',xlim=(0,520))
    ax.invert_yaxis()
    ax.set_title(title)
    for j,x in enumerate(v):ax.text(x-12,j,f'{x:.0f}',ha='right',va='center',color='white')
save(2)
for ax,group,s in zip(start(),sets,[50,100]):
    phases(ax,[j for j,r in enumerate(group) if r['survival_label']],True)
    ax.set_title(f'{s} steps per orbit')
save(3)
# Equal eccentricities and apsidal offsets with fixed semimajor axes.
for ax,offset,title in zip(start(),[0,np.pi],['Aligned periapses','Opposite periapses']):
    orbit(ax,1.67)
    ellipse(ax,1,.12,0,ink,1,2.5)
    for w in np.linspace(-.16,.16,9):ellipse(ax,1.18,.12,offset+w,teal,.48,1.3)
    ax.set_title(title)
save(5)
inputs=read('library-s2020/initial-conditions-s2020.jsonl')
for ax,design in zip(start(),['broad','focused']):
    orbit(ax,2.3)
    group=[r for r in inputs if r['design']==design]
    assert len(group)==100
    for r in group:
        for j,col in [(2,blue),(1,teal),(0,ink)]:
            ellipse(ax,(r['period_yr'][j]/r['period_yr'][0])**(2/3),r['eccentricity'][j],r['varpi_rad'][j],col,.13,.85)
    ax.set_title(design.capitalize()+'  ·  100 triples')
save(8)
for ax,limit in zip(start(3,3.65),[100,350,500]):
    keep=[j for j,r in enumerate(sets[0]) if r['survival_label'] or r['elapsed_orbits']>limit]
    phases(ax,keep,True)
    ax.set_title(f'Orbit {limit}  ·  {len(keep)} left')
save(9)
hist=json.loads((data/'features/histories.json').read_text())
a,b=start()
for name,col in [('demo-19',teal),('demo-20',orange)]:
    rec=hist[name]
    x=np.array([s['EMnear'] for s in rec['samples']])
    a.plot(rec['times'],x,color=col,label=name,lw=2)
    b.plot(rec['times'][1:],[x[:j].std()/min(rec['gaps']) for j in range(2,len(x)+1)],color=col,lw=2)
    print(name,x.std()/min(rec['gaps']))
a.legend(frameon=False)
a.set(title='Relative eccentricity',xlabel='Inner orbits',ylabel='Near pair  ·  E₋')
b.set(title='Running feature',xlabel='Inner orbits',ylabel='Spread / initial gap')
save(10)
features={r['system_id']:float(r['MEGNO']) for r in read('features/demo.csv')}
for ax,side in zip(start(),[True,False]):
    phases(ax,[j for j,name in enumerate(ids) if (features[name]<3.021)==side],True)
    ax.set_title('MEGNO < 3.021' if side else 'MEGNO ≥ 3.021')
save(11)
train=read('training/compact.csv')
def cloud(ax,rows):
    orbit(ax)
    for j in range(3):
        ratio=[1,float(rows[0]['ratio12']),float(rows[0]['ratio12'])*float(rows[0]['ratio23'])][j]
        radius=ratio**(2/3)
        ellipse(ax,radius)
        for row in rows:mark(ax,radius,[0,float(row['lambda2']),float(row['lambda3'])][j],[ink,teal,blue][j],['s','o','^'][j])
fam=[r for r in train if int(r['family'])==73]
for ax,rows,title in zip(start(),[fam[:1],fam[1:]],['f73-0  ·  encounter','Four starts reach orbit 500']):
    cloud(ax,rows);ax.set_title(title)
save(12)
scores={r['system']:float(r['score']) for r in read('validation/scores.csv') if r['mass_factor']=='1'}
valid=[r for r in train if r['system'] in scores]
assert len(valid)==73
for ax,cut in zip(start(),[.5,.9]):
    subset=[r for r in valid if scores[r['system']]>=cut]
    for y,col,marker in [('1',teal,'o'),('0',orange,'X')]:
        rows=[r for r in subset if r['y']==y]
        ax.scatter(*[np.degrees([float(r[k]) for r in rows]) for k in ('lambda2','lambda3')],color=col,marker=marker,s=65 if y=='1' else 130,edgecolor='white',linewidth=.6)
    ax.set(xlim=(-10,370),ylim=(-10,370),xticks=[0,180,360],yticks=[0,180,360],xlabel='Middle longitude (°)',ylabel='Outer longitude (°)')
    ax.set_title(f'Score ≥ {cut}  ·  {len(subset)} starts')
save(13)
raw=json.loads((data/'kepler431/sample.json').read_text())
for ax,cut in zip(start(),[0,.5]):
    orbit(ax,1.91)
    rows=[r for r in raw['rows'] if r['score']>=cut]
    for r in rows:
        ellipse(ax,(raw['period_days'][1]/raw['period_days'][0])**(2/3),r['e'][1],r['peri'][1],teal,.032,.75)
    ax.set_title(('All draws' if not cut else 'Score ≥ 0.5')+f'  ·  {len(rows):,}')
save(15)
# Schematic timing constraint, common mode fixed, variable relative vector.
for ax,width,title in zip(start(),[.07,.0004],['Broad relative mode','Narrow relative mode']):
    orbit(ax,1.43)
    ellipse(ax,1,.02,0,ink,1,2.3)
    for u in np.linspace(0,2*np.pi,36,endpoint=False):
        for amp in np.linspace(max(0,.0088-width),.0088+width,4):
            z=.02+amp*np.exp(1j*u)
            ellipse(ax,1.255**(2/3),abs(z),np.angle(z),teal,.15,.8)
    ax.set_title(title)
save(16)
