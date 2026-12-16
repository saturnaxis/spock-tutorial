// Periods are Jacobi periods, masses in stellar units, time in inner orbits.
const cases14=traceData.records
const ratios14=[1.34,1.29,1.28,1.36,1.25,1.31,1.22]
function geometry(ratios,q){
 const periods=[1]
 for(const ratio of ratios)periods.push(periods.at(-1)*ratio)
 const axes=periods.map((p,i)=>Math.cbrt(p*p*(1+(i+1)*q)/(1+q)))
 return {periods,axes}
}
// Equal-mass specialization of get_min_secT_trio in SPOCK 2.1.1.
function clocks(q,ratios){
 const {periods,axes}=geometry(ratios,q)
 return axes.slice(2).map((_,i)=>{
  const a=axes[i]/axes[i+1],b=axes[i+1]/axes[i+2]
  const e12=a**(-.25)*b**.625*(1-a),e23=b**(-.5)*a**.125*(1-b)
  return 2*Math.PI*periods[i+2]/(3*q*(.5/e12**2+.5/e23**2))
 })
}
const trioName=i=>[i+1,i+2,i+3].join('–')
const number14=x=>x.toLocaleString('en-US',{maximumFractionDigits:1})
const label14=(id,value)=>{$('#'+id+'Val').textContent=value;$('#'+id).setAttribute('aria-valuetext',value)}
if(key==='architecture'){
 init('A moving group of three',range('count','Planets',3,8,5)+range('group','Trio',1,3,2),()=>{
  const n=+$('#count').value
  $('#group').max=n-2
  const i=+$('#group').value-1
  label14('count',n);label14('group',trioName(i))
  const {axes}=geometry(ratios14.slice(0,n-1),1e-5)
  const X=j=>18+270*(axes[j]-1)/(axes.at(-1)-1)
  const gap=j=>axes[j+1]/axes[j]-1
  const near=gap(i)<gap(i+1)?i:i+1,far=2*i+1-near
  const pair=j=>(j+1)+'–'+(j+2)
  let s=txt(8,18,'Semimajor axis / a₁')+line(18,49,288,49)
  for(let j=0;j<n;j++){
   s+=dot(X(j),49,j>=i&&j<=i+2?teal:pale,11)
   s+=txt(X(j),54,j+1,'middle').replace('<text ','<text style="fill:'+(j>=i&&j<=i+2?'white':ink)+'" ')
  }
  for(let k=0;k<n-2;k++){
   const y=82+21*k
   s+=line(X(k),y,X(k+2),y,k===i?teal:pale,k===i?5:2)
   for(let j=k;j<=k+2;j++)s+=dot(X(j),y,j>=i&&j<=i+2?amber:ink,4)
  }
  view.innerHTML=svg(306,98+21*(n-3),s)+'<small>Each line joins one trio. Orange dots mark every appearance of the selected planets.</small>'
  report.innerHTML='<b>'+trioName(i)+'</b> · axes '+axes.slice(i,i+3).map(x=>x.toFixed(3)).join(', ')+'.<br>Near '+pair(near)+' (gap '+gap(near).toFixed(3)+') · far '+pair(far)+' (gap '+gap(far).toFixed(3)+').<br>Feature matrix <b>'+(n-2)+' × 11</b> · selected row '+(i+1)+'.'
 })
}
if(key==='window'){
 init('Observation window',range('mass','Mass per planet (ppm)',1,20,10)+
 range('inner','P₂ / P₁',115,160,134)+range('middle','P₃ / P₂',115,160,129)+
 range('outer','P₄ / P₃',107,160,128)+select('cap','Cap (orbits)',['1000000','50000','10000','5000','2000']),()=>{
  const q=+$('#mass').value*1e-6
  label14('mass',+$('#mass').value)
  const ratios=['inner','middle','outer'].map(id=>{const x=+$('#'+id).value/100;label14(id,x.toFixed(2));return x})
  const t=clocks(q,ratios),cap=+$('#cap').value,w=Math.min(cap,...t),schedules=[...t,10000,w]
  const labels=['Trio 123','Trio 234','2020','Current']
  let s=''
  schedules.forEach((v,i)=>{
   const y=19+45*i
   s+=txt(5,y,labels[i])+txt(300,y,number14(v),'end')+line(6,y+13,300,y+13,pale,9)+line(6,y+13,6+294*v/Math.max(...schedules),y+13,i===3?teal:i===2?amber:ink,9)
  })
  view.innerHTML=svg(306,183,s)
  report.innerHTML='<b>'+ (w===cap?'Cap':'Trio '+trioName(t.indexOf(w)))+'</b> sets the window in inner orbits. '+Math.floor(w/10000*80)+' requested epochs. Expected step count <b>'+(w/10000).toFixed(3)+'×</b> the 2020 reference at the same timestep. No integration is run.'
 })
}
if(key==='walk'){
 const stages=['Build the system','Prepare a copy','Identify trios','Choose the clock','Integrate','Assemble rows','Score the rows','Return one score']
 init('Inside predict_stable()',select('trial','P₄ / P₃',['1.28','1.07','1.15','1.20','1.24','1.32','1.38'])+range('stage','Stage',1,8,1)+
 '<div class="row"><button type="button" id="prev">Previous</button><button type="button" id="next">Next</button></div>',function draw(){
  const r=cases14.find(v=>v.ratio===+$('#trial').value),ok=r.complete
  const stage=$('#stage'),i=+stage.value-1,w=Math.min(...r.clocks),k=Math.floor(w/1e4*80)
  label14('stage',(i+1)+' of 8')
  for(const [id,step] of [['prev',-1],['next',1]]){
   const b=$('#'+id);b.disabled=i+step<0||i+step>7
   b.onclick=()=>{stage.value=i+1+step;draw()}
  }
  const data=[
   ['system','Simulation · 1 star + 4 planets','Periods in P₁ units · '+geometry([1.34,1.29,r.ratio],1e-5).periods.map(p=>+p.toFixed(6)).join(', ')],
   ['setup_sim','Copy · 5 real bodies','Rotate into the invariable plane. Set the encounter radii and initialize the variational particles. The input stays at time zero.'],
   ['Trio','Two overlapping index lists','123 and 234 · near pairs '+r.pairs.map(p=>p[0].slice(1).join('–')).join(' and ')+'. Both use one simulation.'],
   ['get_min_secT','Two clocks → one window',r.clocks.map(number14).join(' and ')+' inner periods. Use '+number14(w)+' with '+k+' requested epochs.'],
   ['get_tseries',ok?'Completed · true':'Completed · false',ok?'Each trio samples the same '+k+' epochs.':'The short integration stopped early. The archive records the flag, without an encounter time or cause.'],
   ['generate_features',ok?'Matrix · 2 × 11':'Incomplete histories',ok?'First column, EMcrossnear · '+r.rows.map(row=>row.EMcrossnear.toFixed(5)).join(' and ')+'. Last column, Tsec · '+r.clocks.map(number14).join(' and ')+'.':'The implementation can still prepare feature rows. The saved example omits incomplete measurements.'],
   ['predict_proba',ok?'Survival column · two values':'Tree output will be overridden',ok?r.scores.map((v,j)=>trioName(j)+' → '+v.toFixed(5)).join(' · '):'The package evaluates the batch before applying its stop flags. No intermediate score is reported for this trial.'],
   ['predict_stable',ok?'Minimum across trios':'Early-stop override',ok?'Trio '+trioName(r.scores.indexOf(r.prediction))+' gives the lower score.':'The false completion flag forces the returned score to zero.']
  ][i]
  let s=''
  stages.forEach((_,j)=>{s+=line(5+38*j,10,37+38*j,10,j===i?amber:j<i?teal:pale,7)})
  view.innerHTML=svg(306,20,s)+'<h3>'+(i+1)+' · '+stages[i]+'</h3><code>'+data[0]+'()</code><p><strong>'+data[1]+'</strong></p><p>'+data[2]+'</p>'
  report.textContent=stages[i]+' · '+data[1]+(i===7?' · returned score '+r.prediction.toFixed(5):'')
 })
}
new ResizeObserver(()=>parent.postMessage({kind:'scaling-height',height:document.body.offsetHeight},'*')).observe(document.body)
