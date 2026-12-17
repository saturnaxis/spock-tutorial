'use strict'
const key=location.search.slice(1), $=s=>document.querySelector(s), form=$('form'), view=$('#viz'), report=$('output')
const teal='#007175', amber='#a95009', ink='#17354a', pale='#c6d7dc'
const line=(x,y,X,Y,c=pale,w=1)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}"/>`
const txt=(x,y,t,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`
const dot=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const svg=(w,h,s)=>`<svg aria-hidden="true" viewBox="0 0 ${w} ${h}">${s}</svg>`
const range=(id,title,min,max,v)=>`<label>${title} <b id="${id}Val"></b><input id="${id}" type="range" min="${min}" max="${max}" value="${v}"></label>`
const select=(id,title,items)=>`<label>${title} <select id="${id}">${items.map(x=>'<option>'+x+'</option>').join('')}</select></label>`
function init(title,controls,draw){
 document.title=$('header b').textContent=title
 form.innerHTML=controls
 form.oninput=draw
 form.onsubmit=e=>e.preventDefault()
 $('#reset').onclick=()=>{form.reset();draw()}
 window.onresize=()=>draw()
 draw()
}
function script(src,run){const el=document.createElement('script');el.src='labs/'+src+'.js';el.onload=run;document.head.append(el)}
if(key==='modes'){
 init('Two rotating modes',select('mode','Pattern',['Both','Aligned only','Opposed only'])+range('time','Time τ',0,100,0),()=>{
 const f=+$('#time').value/100,t=f*Math.PI,m=$('#mode').selectedIndex
 $('#timeVal').textContent=f.toFixed(2)+'π'
 const u=m===2?0:.5,v=m===1?0:.5
 let s='',values=[]
 for(let j=0;j<2;j++){
  const x=85+178*j,y=117,a=u*Math.cos(3*t),b=u*Math.sin(3*t),c=a+(-1)**j*v*Math.cos(t),d=b+(-1)**j*v*Math.sin(t)
  const length=Math.hypot(c,d).toFixed(3)
  values.push(length)
  s+=txt(x,20,'Planet '+(j+1),'middle')+line(x-79,y,x+79,y)+line(x,y-79,x,y+79)
  s+=`<circle cx="${x}" cy="${y}" r="74" fill="none" stroke="${pale}"/>`
  s+=line(x,y,x+74*a,y-74*b,teal,6)+line(x+74*a,y-74*b,x+74*c,y-74*d,amber,5)
  s+=`<path d="M${x} ${y}l${74*c} ${-74*d}" stroke="${ink}" stroke-dasharray="4 4" stroke-width="2"/>`+dot(x+74*c,y-74*d,ink)+txt(x,220,'Length '+length,'middle')
 }
 view.innerHTML=svg(348,232,s)+'<small>Real axis → · imaginary axis ↑<br>Teal starts at zero. Orange adds the opposed mode. The dark dot marks their sum.</small>'
 report.innerHTML='Relative eccentricity lengths <b>'+values.join(' and ')+'</b> in units of the original inner eccentricity. '+(m?'One pattern rotates with fixed lengths.': 'The modes differ in phase by '+Math.round(360*f)+'°. Their sum can vanish even though each mode keeps its amplitude.')
 })
}
if(key==='growth')script('separation',()=>{
 init('Two distances, one clock',select('case','Period ratios',Object.keys(tracks))+range('time','Orbit',0,800,100),()=>{
 const {rows,limit}=tracks[$('#case').value],slider=$('#time')
 slider.max=rows.length-1
 const i=+slider.value,[n,d,g]=rows[i]
 slider.setAttribute('aria-valuetext',n+' inner orbits')
 $('#timeVal').textContent=n
 const W=Math.max(250,view.clientWidth-16),X=k=>46+(W-58)*k/(rows.length-1)
 let s=''
 for(let j=1;j<=2;j++){
  const values=rows.map(r=>r[j]),lo=Math.min(0,...values),hi=Math.max(...values),y=34+(j-1)*143,Y=v=>y+87*(hi-v)/(hi-lo)
  s+=txt(5,y-13,j===1?'Closest pair · distance / a₁':'Tangent growth · log₁₀(norm ratio)')
  for(const v of [lo,hi])s+=txt(42,Y(v)+5,v.toFixed(1),'end')+line(46,Y(v),W-12,Y(v))
  if(j===1)s+=line(46,Y(limit),W-12,Y(limit),amber,2)
  s+='<polyline fill="none" stroke="'+teal+'" stroke-width="1.4" points="'+values.map((v,k)=>X(k)+','+Y(v)).join(' ')+'"/>'+line(X(i),y,X(i),y+87,ink,1.5)+dot(X(i),Y(values[i]),amber)
 }
 view.innerHTML=svg(W,300,s+txt(46,287,'0')+txt(W/2,287,'Inner orbits','middle')+txt(W-10,287,rows.at(-1)[0],'end'))
 report.innerHTML='Orbit '+n+' · closest pair <b>'+d.toFixed(4)+' a₁</b>. Orange threshold '+limit.toFixed(4)+' a₁. Tangent norm <b>'+Math.pow(10,g).toExponential(2)+' ×</b> its initial value. Last sample at orbit '+rows.at(-1)[0]+'.'
 })
})
if(['journey','splits','reservedJourney','precision','bootstrap','masses'].includes(key))script(['journey','splits'].includes(key)?'development':'experiments',()=>{
 const {base,heavy,splits,draws}=survey
 const dev=key==='journey',first=dev?'f60-1':'f78-4'
 const ids=[first,...base.map(r=>r.id).filter(x=>x!==first)]
 const pick=()=>base.findIndex(r=>r.id===$('#system').value)
 const system=select('system','Start',ids),fix=x=>x.toFixed(3)
 const end=r=>r.y?'Reached 500':'Encounter at '+r.time.toFixed(2)
 const score=r=>r.score===null?'No score · early encounter':fix(r.score)+' · '+(r.score>=.5?'predict survival':'predict encounter')
 const actions=(labels,i)=>'<div class="row">'+labels.map((s,k)=>'<button type="button" aria-pressed="'+(k===i)+'" data-id="'+k+'">'+s+'</button>').join('')+'</div>'
 if(dev||key==='reservedJourney'){
  const labels=['8 · Draw','9 · Integrate','10 · Measure','11 · Split','12 · Classify',dev?'12 · Review':'13 · Validate']
  const features=Object.keys(base.find(r=>r.score!==null).features)
  init(dev?'Development · Follow one start':'Validation · Follow one start',system+select('feature','Feature',features)+range('step','Stage',1,6,dev?1:6),function draw(){
   const r=base[pick()],i=+$('#step').value-1,k=$('#feature').value,early=r.score===null
   $('#stepVal').textContent=i+1
   const panels=[
    'Family '+r.family+' · period ratios '+r.ratios.map(fix).join(' and ')+'. Outer two starting longitudes '+r.angles.map(fix).join(' and ')+' radians. Each mass is 10⁻⁵ stellar masses.',
    end(r)+' inner orbits. The long run supplies label y = '+r.y+'. Store it separately from the predictors.',
    early?'The integration ended too early to supply a full row.':k+' = '+r.features[k].toPrecision(5)+'. This is one of ten inputs from a separate 100-orbit integration. Change Feature to inspect another.',
    early?'There is no feature row to pass through a tree.':'The first fitted tree asks whether '+survey.cut[0]+' < '+survey.cut[1]+'. This row has '+r.features[survey.cut[0]].toPrecision(8)+' and moves '+(Math.fround(r.features[survey.cut[0]])<Math.fround(survey.cut[1])?'left':'right')+'. The remaining branches and trees also contribute to the final score.',
    score(r)+'. The archived boosted model uses a cutoff of 0.5 here. '+(dev?'We used this family to choose model settings.':'This family was reserved for validation.'),
    early?'The run ended before orbit 100, so it receives no score.':score(r)+'. '+end(r)+'. '+((r.score>=.5)===Boolean(r.y)?'Correct decision.':'Incorrect decision.')+' Brier contribution = '+((r.score-r.y)**2).toFixed(5)+'.'
   ]
   view.innerHTML=actions(labels,i)+'<h3>'+labels[i]+'</h3><p>'+panels[i]+'</p>'
   view.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('#step').value=1+Number(b.dataset.id);draw();view.querySelectorAll('button')[+$('#step').value-1].focus()})
   report.textContent=r.id+' · '+labels[i]+' · '+(early?'Early encounter.':'Completed the feature window.')+' The same identifier follows both integrations.'
  })
 }
 if(key==='splits'){
  init('Fit and development families',select('split','Population',['Fit','Development'])+range('family','Family',0,59,0),()=>{
   const i=$('#split').selectedIndex,part=splits[i],offset=[0,60][i],slider=$('#family')
   if(+slider.min!==offset){slider.min=offset;slider.max=offset+part.length-1;slider.value=offset}
   const f=+slider.value,arr=part.flat(),kept=arr.filter(x=>x!=='early')
   $('#familyVal').textContent=f
   let s=''
   part.forEach((row,k)=>{
    let x=10+(k%15)*19,y=8+Math.floor(k/15)*74
    if(f===offset+k)s+='<rect x="'+(x-8)+'" y="'+y+'" width="16" height="66" fill="none" stroke="'+ink+'" stroke-width="2"/>'
    row.forEach((v,j)=>{let cy=y+9+12*j;s+=v==='early'?line(x-4,cy,x+4,cy,ink,2):v?dot(x,cy,teal,4):'<rect x="'+(x-4)+'" y="'+(cy-4)+'" width="8" height="8" fill="'+amber+'"/>'})
   })
   view.innerHTML=svg(287,300,s)+'<small>Each column contains five phases. ● survived · ■ encounter after window · – early</small>'
   report.innerHTML='<b>'+kept.length+' of '+arr.length+' eligible</b> · '+kept.filter(Boolean).length+' survivors. Family '+f+' in phase order · '+part[f-offset].map(x=>x==='early'?x:x?'survival':'encounter').join(', ')+'.'
  })
 }
 if(key==='precision'){
  const populations=[base,heavy].map(all=>all.filter(r=>r.score!==null))
  const rates=populations.map(rows=>[1,0].map(y=>{const a=rows.filter(r=>r.y===y);return a.filter(r=>r.score>=.5).length/a.length}))
  init('Who survives the shortlist?',select('rates','Rates',['Original','Doubled mass'])+range('mix','Survivors',0,10000,8082),function draw(){
   const p=+$('#mix').value/10000,[r,f]=rates[$('#rates').selectedIndex],tp=100*p*r,fp=100*(1-p)*f
   $('#mix').setAttribute('aria-valuetext',(100*p).toFixed(2)+' percent');$('#mixVal').textContent=(100*p).toFixed(2)+'%'
   view.innerHTML='<div class="row"><button>Original mix</button><button>Doubled mix</button></div>'+svg(310,145,txt(8,26,'Expected per 100 eligible starts')+line(8,58,302,58,pale,18)+line(8,58,8+2.94*tp,58,teal,18)+line(8+2.94*tp,58,8+2.94*(tp+fp),58,amber,18)+txt(8,95,tp.toFixed(2)+' true positives · teal')+txt(8,124,fp.toFixed(2)+' false positives · orange'))
   view.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{const a=populations[i];$('#mix').value=Math.round(10000*a.filter(r=>r.y).length/a.length);draw();view.querySelectorAll('button')[i].focus()})
   report.innerHTML='Recall '+fix(r)+' · false positive rate '+fix(f)+' · <b>precision '+fix(tp/(tp+fp))+'</b>. '+(100-tp-fp).toFixed(2)+' of 100 fall below the cutoff.'
  })
 }
 if(key==='masses')init('Same start, twice the mass',system,()=>{
  const i=pick(),pair=[base[i],heavy[i]]
  let s=''
  for(const t of [0,100,500])s+=line(12+.57*t,26,12+.57*t,182)+txt(12+.57*t,202,t,'middle')
  pair.forEach((r,j)=>{
   const y=58+86*j,x=12+.57*r.time
   s+=txt(6,y-22,(j?'2×':'1×')+' mass · '+end(r))+line(12,y,x,y,r.y?teal:amber,6)+dot(x,y,ink)+txt(6,y+25,score(r))
  })
  view.innerHTML=svg(314,241,s+txt(157,231,'Inner orbits','middle'))
  report.innerHTML='<b>'+pair[0].id+'</b> · '+pair.map((r,k)=>(k+1)+'× '+end(r)+', '+score(r)).join('. ')+'. The first 100 orbits supply the features.'
 })
 if(key==='bootstrap')init('What counts as one draw?',select('unit','Resample',['Families','Rows'])+range('draw','Draw',1,2000,1),()=>{
  const j=$('#unit').selectedIndex,a=draws[j],n=+$('#draw').value,[score,count,ids]=a[n-1]
  $('#drawVal').textContent=n
  const bins=Array(30).fill(0),vals=a.map(d=>d[0]).sort((a,b)=>a-b)
  const q=p=>{const k=p*1999;return vals[Math.floor(k)]+(k%1)*(vals[Math.ceil(k)]-vals[Math.floor(k)])}
  const top=Math.max(.3,...draws.flat().map(d=>d[0]))+.001,bin=x=>Math.floor(30*x/top)
  vals.forEach(x=>bins[bin(x)]++)
  const max=Math.max(...bins)
  let s=txt(4,19,'Peak bin · '+max+' draws')
  bins.forEach((v,k)=>{s+=line(9+k*10,145,9+k*10,145-109*v/max,k===bin(score)?amber:teal,8)})
  s+=line(4+300*score/top,26,4+300*score/top,145,ink,2)+txt(4,167,0)+txt(154,167,'Brier score','middle')+txt(305,167,top.toFixed(3),'end')
  view.innerHTML=svg(310,178,s)+(ids?'<p>Family draws · '+ids.join(' ')+'</p><small>Counts · '+[...new Set(ids)].sort().map(x=>x+' ×'+ids.filter(g=>x===g).length).join(' · ')+'</small>':'73 individual systems drawn with replacement. Shared orbital spacings can be split.')
  report.innerHTML=count+' rows · <b>Brier '+score.toFixed(4)+'</b> · '+bins[bin(score)]+' draws in this bin. Middle 95% of 2,000 draws · '+q(.025).toFixed(4)+' to '+q(.975).toFixed(4)+'.'
 })
})
if(key==='trios')script('traces',()=>script('trios',()=>{}))
if(['architecture','window','walk'].includes(key))script('traces',()=>script('package',()=>{}))
if(['shift431','plane431','limits431','prior431'].includes(key))script('k431-data',()=>script('k431',()=>{}))
if(['beat307','cut307','bins307'].includes(key))script('k307',()=>{})
if(['timingBand','auditBudget'].includes(key))script('selection',()=>{})
