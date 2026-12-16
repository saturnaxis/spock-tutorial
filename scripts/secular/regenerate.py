"""Regenerate Chapter 5 browser plots from notebook simulations at the project root."""
import json
import numpy as np
from pathlib import Path
book = json.loads(Path("book/Chapter_5/secular-dynamics.ipynb").read_text())
state = {}
for cell in book['cells']:
    if cell['cell_type'] != 'code' or cell['metadata'].get('tags'):
        continue
    exec(''.join(cell['source']), state)
d = dict(b=state['predicted'], c=state['measured'], e=state['trio'][1], f=state['trio'][2])
def series(z):
    return [abs(x).round(7).tolist() for x in (z[:,0],z[:,1],z[:,1]-z[:,0],(9*z[:,0]+15*z[:,1])/24)]
data=[[series(d[k]) for k in keys] for keys in ['bc','ef']]
def page(key,controls,script):
    title = "Relative eccentricity and apsidal angle" if key == "angle" else "Eccentricity history of a pair or trio"
    Path('_static/'+key+'.html').write_text('''<!doctype html><html lang="en"><meta charset=utf-8><title>'''+title+'''</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px system-ui;color:#18334b;background:#f3f8fa;margin:0;padding:12px;text-align:center}input{vertical-align:middle;accent-color:teal}select{font:inherit}canvas{width:100%;max-width:640px}</style><link rel="stylesheet" href="labs/lab-ui.css"><body class="compact"><header class="lab-head"><h2 id="labtitle"></h2><button id="reset">Reset</button></header><header>'''+controls+'''</header><p id="readout" aria-live="polite"></p><canvas width="1280" height="660"></canvas><script>
const ctx=document.querySelector('canvas').getContext('2d'),el=id=>document.getElementById(id)
ctx.scale(2,2);ctx.font="16px system-ui"
function line(x,y,u,v,color,w=2){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}
function label(s,x,y,color='#18334b'){ctx.fillStyle=color;ctx.fillText(s,x,y)}
'''+script+'''
const isAngle=!!el("angle")
el("labtitle").textContent=isAngle?"5.1 · Eccentricity vectors":"5.2 · Eccentricity exchange"
ctx.canvas.setAttribute("aria-label",el("labtitle").textContent)
function refresh(){
  el("limit").textContent=isAngle?el("angle").value+"°":Number(el("window").value).toLocaleString("en-US")
  draw()
}
el("reset").onclick=()=>{
  if(isAngle)el("angle").value=110
  else{el("window").value=10000;el("system").selectedIndex=0;el("q").selectedIndex=0}
  refresh()
}
document.oninput=refresh;refresh()</script><script src="labs/lab-ui.js"></script></body>''')
page('angle','<label>Periapse angle · <output id="limit"></output> <input id="angle" type="range" min="0" max="180" value="110"></label>',"""
function draw(){
let a=+el('angle').value,t=a*Math.PI/180,x=125*Math.cos(t),y=-125*Math.sin(t),u=(450+15*x)/24,v=15*y/24
ctx.clearRect(0,0,640,330)
line(160,165,480,165,'#bacbd0');line(320,15,320,315,'#bacbd0')
label('e cos ϖ',489,170);label('e sin ϖ',245,22)
function arrow(x,y,c){let h=Math.atan2(y,x);line(320,165,320+x,165+y,c,4);for(let s of [-.45,.45])line(320+x,165+y,320+x-11*Math.cos(h+s),165+y-11*Math.sin(h+s),c,3)}
arrow(50,0,'teal');arrow(x,y,'purple')
ctx.setLineDash([5,4]);line(370,165,320+x,165+y,'#d68100',3);ctx.setLineDash([])
ctx.fillStyle='black';ctx.beginPath();ctx.arc(320+u,165+v,5,0,7);ctx.fill()
label('Planet 1',35,246,'teal');label('Planet 2',35,272,'purple');label('Weighted tip',35,298)
el('readout').textContent=a+'°   ·   E− = '+(Math.hypot(x-50,y)/2500).toFixed(4)+'   ·   E+ = '+(Math.hypot(u,v)/2500).toFixed(4)
}""")
page('history','<label>System<select aria-label="System" id="system"><option>Pair</option><option>Trio</option></select></label><label>Amplitude<select aria-label="Amplitude" id="q"><option>e1</option><option>e2</option><option>E−</option><option>E+</option></select></label> <label>Window · <output id="limit"></output> orbits <input type="range" id="window" min="1000" max="75000" step="1000" value="10000"></label>',"const data="+json.dumps(data)+"""
function draw(){
let q=el('q').selectedIndex,w=+el('window').value,ys=data[el('system').selectedIndex].map(z=>z[q]),n=ys[0].length,top=Math.ceil(Math.max(...ys.flat())*100)/100
ctx.clearRect(0,0,640,330);ctx.fillStyle='#cee9ed';ctx.fillRect(65,35,540*w/(100*n),230)
for(let i=0;i<=4;i++){let y=265-i*57.5;line(65,y,605,y,'#bdced3',1);label((top*i/4).toFixed(3),8,y+5);label(String(n*25*i),55+132*i,288)}
ys.forEach((arr,k)=>{ctx.setLineDash(k?[]:[7,4]);ctx.beginPath();arr.forEach((v,i)=>ctx.lineTo(65+540*(i+.475)/n,265-v/top*230));ctx.strokeStyle=k?'teal':'purple';ctx.lineWidth=2;ctx.stroke()})
label('Linear theory',75,22,'purple');label('REBOUND',230,22,'teal');label('Planets 1–2 · 100-orbit bins',375,22);label('Elapsed inner orbits',248,320)
let z=ys[1].slice(0,w/100);el('readout').textContent='0–'+w+' orbits · REBOUND '+el('q').value+' range '+Math.min(...z).toFixed(4)+' – '+Math.max(...z).toFixed(4)
}""")
