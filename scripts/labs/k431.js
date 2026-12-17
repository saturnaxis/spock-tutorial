// The scores belong to complete initial configurations. No new scores are inferred.
const pairZ=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])/Math.SQRT2
const f4=x=>x.toFixed(4)
const ensemble=sample431.rows.map(r=>{
 const v=r.e.map((e,i)=>[e*Math.cos(r.peri[i]),e*Math.sin(r.peri[i])])
 return {...r,v,z:[pairZ(v[0],v[1]),pairZ(v[1],v[2])]}
})
const mark=(id,str)=>{$('#'+id+'Val').textContent=str;$('#'+id).setAttribute('aria-valuetext',str)}
if(key==='shift431'){
 init('Move all three vectors',range('shift','Shared horizontal offset',-80,80,0),()=>{
  const dx=+$('#shift').value/1000
  mark('shift',dx.toFixed(3))
  const v=[[-.032+dx,.015],[dx,-.012],[.036+dx,.024]]
  const map=([x,y])=>[153+1050*x,119-1050*y],p=v.map(map)
  let s=line(14,119,292,119)+line(153,22,153,204)+txt(162,16,'e sin ϖ')+txt(290,180,'e cos ϖ','end')
  for(let i=0;i<2;i++)s+=line(...p[i],...p[i+1],amber,3)
  p.forEach(([x,y],i)=>{s+=line(153,119,x,y,teal,2)+dot(x,y,ink)+txt(x,y+(i===1?22:-11),'bcd'[i],'middle')})
  view.innerHTML=svg(306,210,s)+'<small>Teal lines begin at zero. Orange segments connect the tips of adjacent vectors.</small>'
  report.innerHTML='Eccentricities b, c, d · '+v.map(t=>f4(Math.hypot(...t))).join(', ')+'<br><b>Z (b,c) = '+f4(pairZ(v[0],v[1]))+' · Z (c,d) = '+f4(pairZ(v[1],v[2]))+'</b>'
 })
}
// All statistics use one weight per complete three-planet draw.
const sum=a=>a.reduce((x,y)=>x+y,0)
const percent=x=>(100*x).toFixed(1)+'%'
const orderBy=values=>values.map((_,i)=>i).sort((a,b)=>values[a]-values[b])
function distribution(values,weights,f=.84){
 const order=orderBy(values),total=sum(weights)
 if(!total)return null
 let cumulative=0,upper
 const steps=[]
 for(const i of order){
  if(weights[i]===0)continue
  cumulative+=weights[i]
  steps.push([values[i],cumulative/total])
  if(upper===undefined && cumulative>=f*total)upper=values[i]
 }
 return {steps,upper,ess:total**2/sum(weights.map(w=>w*w)),max:Math.max(...weights)/total}
}
const scores=ensemble.map(r=>r.score)
const equal=scores.map(()=>1)
const keep=scores.map(s=>Number(s>=.5))
const kept=ensemble.filter(r=>r.score>=.5)
const zValues=j=>ensemble.map(r=>r.z[j])
if(key==='plane431'){
 init('Two views of one draw',select('projection','Coordinates',['Planet c','Adjacent pairs','Joint rectangle'])+
 range('row','Draw',0,ensemble.length-1,15)+range('level','Percentile',50,99,84),()=>{
  const mode=$('#projection').selectedIndex,joint=mode===2
  $('#level').parentElement.hidden=!joint
  $('#row').parentElement.hidden=joint
  const r=ensemble[+$('#row').value],f=+$('#level').value/100
  mark('row',r.id);mark('level',Math.round(f*100)+'%')
  const pos=d=>mode?d.z:d.v[1],lo=mode?0:-.18
  const hi=joint?Math.max(.01,Math.ceil(100*Math.max(...kept.flatMap(d=>d.z)))/100):mode ? .26 : .18
  const X=x=>51+231*(x-lo)/(hi-lo),Y=y=>245-231*(y-lo)/(hi-lo)
  let s=line(51,Y(0),282,Y(0))+line(X(0),14,X(0),245)
  for(const a of [lo,(lo+hi)/2,hi])s+=txt(X(a),265,a.toFixed(joint?3:2),'middle')+txt(45,Y(a)+4,a.toFixed(joint?3:2),'end')
  let limits
  if(joint){
   limits=[0,1].map(j=>distribution(zValues(j),keep,f).upper)
   s+='<rect x="51" y="'+Y(limits[1])+'" width="'+(X(limits[0])-51)+'" height="'+(245-Y(limits[1]))+'" fill="#d6f0eb" stroke="'+ink+'" stroke-width="2"/>'
  }
  let dots='',crosses=''
  for(const d of joint?kept:ensemble){
   const [a,b]=pos(d),x=X(a).toFixed(2),y=Y(b).toFixed(2)
   const inside=joint?a<=limits[0]&&b<=limits[1]:d.score>=.5
   if(inside)dots+='M'+x+' '+y+'h.01'
   else crosses+='M'+x+' '+y+'m-1.7 -1.7l3.4 3.4m0 -3.4l-3.4 3.4'
  }
  s+='<path d="'+crosses+'" stroke="'+amber+'" stroke-width="1.2" opacity=".65"/><path d="'+dots+'" stroke="'+teal+'" stroke-width="4" stroke-linecap="round" opacity=".65"/>'
  if(!joint){
   const [a,b]=pos(r)
   for(const [width,color] of [[5,'white'],[2,ink]])s+='<circle cx="'+X(a)+'" cy="'+Y(b)+'" r="7" stroke="'+color+'" stroke-width="'+width+'" fill="none"/>'
  }
  const note=joint?'Scores ≥ 0.5 only. Dots satisfy both limits. Crosses miss at least one. Axes zoom to the retained sample.':'Dots ≥ 0.5 · crosses below 0.5 · ring marks the selected draw.'
  view.innerHTML='<b>Vertical · '+(mode?'Z (c,d)':'e sin ϖ for c')+'</b>'+svg(306,304,s+txt(166,293,mode?'Z (b,c)':'e cos ϖ for c','middle'))+'<small>'+note+'</small>'
  if(joint){
   const n=kept.length,counts=limits.map((q,j)=>kept.filter(d=>d.z[j]<=q).length)
   const both=kept.filter(d=>d.z.every((x,j)=>x<=limits[j])).length
   report.innerHTML='Limits b–c and c–d · '+limits.map(f4).join(', ')+'<br>Marginal fractions · '+counts.map(v=>percent(v/n)).join(', ')+'<br>Independent product · '+percent(counts[0]*counts[1]/n**2)+'<br><b>Within both · '+both+' of '+n+' ('+percent(both/n)+')</b>'
  }else report.innerHTML='<b>Draw '+r.id+' · score '+f4(r.score)+'</b><br>e for c = '+f4(r.e[1])+' · Z (b,c) = '+f4(r.z[0])+' · Z (c,d) = '+f4(r.z[1])
 })
}
function curves(series,xlabel,maximum){
 const X=x=>46+238*x/maximum,Y=y=>221-192*y
 let s=txt(46,17,'Cumulative fraction')
 for(const y of [0,.5,.84,1])s+=line(46,Y(y),284,Y(y),y===.84?ink:pale)+txt(40,Y(y)+4,y,'end')
 for(let i=0;i<=4;i++)s+=txt(46+i*59.5,242,+(maximum*i/4).toFixed(3),'middle')
 for(const [d,c,dash] of series){
  if(!d)continue
  const path=d.steps.map(([x,y])=>'H'+X(x).toFixed(3)+'V'+Y(y).toFixed(3)).join('')
  s+='<path fill="none" stroke="'+c+'" stroke-width="2" stroke-dasharray="'+dash+'" d="M46 221'+path+'H284"/>'+dot(X(d.upper),Y(.84),c,4)
 }
 return svg(306,273,s+txt(165,267,xlabel,'middle'))
}
const modeLabel=['Z (b,c)','Z (c,d)']
if(key==='limits431'){
 init('Compare selections',select('pair','Pair',['b and c','c and d'])+range('cut','Minimum score',0,100,50),()=>{
  const j=$('#pair').selectedIndex,t=+$('#cut').value/100
  mark('cut',t.toFixed(2))
  const values=zValues(j),mask=scores.map(s=>Number(s>=t))
  const all=distribution(values,equal),hard=distribution(values,mask),soft=distribution(values,scores)
  view.innerHTML=curves([[all,amber,'none'],[hard,teal,'none'],[soft,ink,'5 4']],modeLabel[j],.26)+
   '<small>Orange · all. Teal · score cut. Dashed · score weights. Only the teal curve depends on the cutoff.</small>'
  report.innerHTML='<table><tr><th>Rule</th><th>84th</th><th>Effective n</th></tr><tr><td>All</td><td>'+f4(all.upper)+'</td><td>'+ensemble.length+'</td></tr><tr><td>Cut</td><td>'+(hard?f4(hard.upper):'—')+'</td><td>'+sum(mask)+'</td></tr><tr><td>Weighted</td><td>'+f4(soft.upper)+'</td><td>'+soft.ess.toFixed(1)+'</td></tr></table>'+(hard?'':'No draws pass. The cut has no percentile.')
 })
}
// Constants independent of the draw cancel after normalization.
function priorWeights(kind,sigma){
 const logs=ensemble.map(r=>sum(r.e.map(e=>kind===0?0:kind===1?Math.log(e):2*Math.log(e)-.5*(e/sigma)**2)))
 const peak=Math.max(...logs)
 return logs.map(v=>Math.exp(v-peak))
}
if(key==='prior431'){
 init('Change the prior',select('prior','Prior',['Log-uniform','Uniform','Rayleigh'])+
 select('axis','Quantity',['Eccentricity b','Eccentricity c','Eccentricity d',...modeLabel])+
 range('sigma','Rayleigh scale',5,100,30),()=>{
  const k=$('#prior').selectedIndex,j=$('#axis').selectedIndex,sigma=+$('#sigma').value/1000
  $('#sigma').parentElement.hidden=k!==2;mark('sigma',sigma.toFixed(3))
  const w=priorWeights(k,sigma),values=j<3?ensemble.map(r=>r.e[j]):zValues(j-3)
  const prior=distribution(values,w),post=distribution(values,w.map((v,i)=>v*scores[i]))
  view.innerHTML=curves([[prior,amber,'none'],[post,teal,'6 3']],$('#axis').value,j<3 ? .18 : .26)+
   '<small>Solid · new prior. Dashed · same prior weighted by survival score. Both reuse all three orbital eccentricities.</small>'
  const entry=(name,d)=>'<tr><td>'+name+'</td><td>'+f4(d.upper)+'</td><td>'+d.ess.toFixed(1)+'</td><td>'+percent(d.max)+'</td></tr>'
  report.innerHTML='<table><tr><th>Sample</th><th>84th</th><th>Eff. n</th><th>Top wt.</th></tr>'+entry('Prior',prior)+entry('Scored',post)+'</table>'+
   (Math.min(prior.ess,post.ess)<50?'<b>Few draws dominate.</b> Treat these percentiles cautiously. Try a fresh sample from this prior.':'Top wt. is the largest share held by any one configuration.')
 })
}
// The parent adjusts frame height. Repaint only when its width changes.
let lastWidth=innerWidth
function fitFrame(){
 parent.postMessage({kind:'scaling-height',height:document.body.offsetHeight},'*')
}
window.onresize=()=>{
 if(innerWidth!==lastWidth){
  lastWidth=innerWidth
  form.oninput()
 }
 fitFrame()
}
new ResizeObserver(fitFrame).observe(document.body)
form.addEventListener('input',fitFrame)
$('#reset').addEventListener('click',fitFrame)
fitFrame()
