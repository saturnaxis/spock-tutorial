// Synthetic teaching examples. No Kepler posterior or trained model is loaded.
function randomStream(seed){
 let state=seed
 return ()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
}
const percent=x=>(100*x).toFixed(1)+'%'
if(key==='timingBand'){
 const rand=randomStream(307)
 const rows=Array.from({length:800},()=>{
  const eb=.005+.055*rand(),r=.0088+.04*(2*rand()-1),ec=Math.abs(eb+r)
  const d=Math.abs(r),outer=.06*rand()
  return {eb,ec,d,outer,ok:d+outer<.048}
 })
 init('Which configurations remain?',
  range('width','Half-width in units of 0.0001',4,400,40)+
  select('filter','Timing constraint',['Apply','Remove'])+
  select('marks','Show',['Outcomes and split','Outcomes','Starts only']),()=>{
   const width=+$('#width').value/10000,mode=$('#marks').selectedIndex
   $('#widthVal').textContent=$('#width').value+' ('+width.toFixed(4)+')'
   const data=rows.filter(r=>$('#filter').selectedIndex||Math.abs(r.d-.0088)<=width+1e-12)
   const chart=(left)=>{
    const x=v=>48+232*v/(left?.06:.05),y=v=>168-136*v/(left?.11:.06)
    let s=txt(12,18,left?'Eccentricity of c':'Outer relative mode')
    s+=line(48,32,48,168,ink)+line(48,168,280,168,ink)+txt(40,40,left?'0.11':'0.06','end')+txt(39,173,'0','end')+txt(48,187,'0','middle')+txt(280,187,left?'0.06':'0.05','end')+txt(165,208,left?'Eccentricity of b':'Inner relative mode','middle')
    data.forEach(r=>{
     const a=x(left?r.eb:r.d),b=y(left?r.ec:r.outer)
     s+=mode===2?dot(a,b,ink,2):r.ok?dot(a,b,teal,2.4):'<path stroke="'+amber+'" stroke-width="1.6" d="M'+(a-2)+' '+(b-2)+'l4 4m-4 0l4 -4"/>'
    })
    if(!left&&mode===0)s+=line(x(.012),32,x(.012),168,ink,2)
    return '<div style="flex:1 1 265px">'+svg(300,220,s)+'</div>'
   }
   view.innerHTML='<div style="display:flex;flex-wrap:wrap">'+chart(true)+chart(false)+'</div>'
   const low=data.filter(r=>r.d<.012).length,good=data.filter(r=>r.ok).length
   report.textContent=data.length+' of 800 starts. '+(mode===2?'Both views show the same draws.':good+' circles survive, '+(data.length-good)+' crosses encounter. ')+(mode===0?low+' fall below the split at 0.012 and '+(data.length-low)+' above or on it.':'')
 })
}
if(key==='auditBudget'){
 const rand=randomStream(307)
 const rows=Array.from({length:500},(_,i)=>{
  const tail=i>=400,p=tail?.4:.8
  return {tail,ok:i%5<(tail?2:4),score:p+.4*(rand()-.5)}
 })
 function sample(pool,n,rng){
  const a=pool.slice()
  for(let i=0;i<n;i++){
   const j=i+Math.floor(rng()*(a.length-i))
   const tmp=a[i];a[i]=a[j];a[j]=tmp
  }
  return a.slice(0,n)
 }
 const mean=a=>a.filter(r=>r.ok).length/a.length
 const bulk=rows.slice(0,400),tail=rows.slice(400)
 const ranked=rows.slice().sort((a,b)=>Math.abs(a.score-.5)-Math.abs(b.score-.5))
 init('How would you spend the runs?',
  select('plan','Selection',['Stratified','Random','Outer tail only','Closest to 0.5'])+
  range('budget','Integrations',10,100,60)+range('share','Tail allocation (%)',10,90,50)+range('seed','Seed',1,100,7),()=>{
   const mode=$('#plan').selectedIndex,n=+$('#budget').value,k=Math.round(n*$('#share').value/100)
   const rng=randomStream(+$('#seed').value)
   for(const id of ['budget','share','seed'])$('#'+id+'Val').textContent=$('#'+id).value
   $('#share').closest('label').hidden=mode!==0
   $('#seed').closest('label').hidden=mode===3
   const draw=()=>mode===0?[...sample(bulk,n-k,rng),...sample(tail,k,rng)]:mode===1?sample(rows,n,rng):mode===2?sample(tail,n,rng):ranked.slice(0,n)
   const estimate=a=>mode===0?.8*mean(a.filter(r=>!r.tail))+.2*mean(a.filter(r=>r.tail)):mean(a)
   const a=draw(),v=estimate(a),nt=a.filter(r=>r.tail).length
   const runs=mode===3?[]:Array.from({length:500},()=>estimate(draw()))
   const avg=runs.length?runs.reduce((x,y)=>x+y,0)/runs.length:v
   const sd=runs.length?Math.sqrt(runs.reduce((x,y)=>x+(y-avg)**2,0)/runs.length):null
   const bar=(name,x,c)=>'<p>'+name+' · <b>'+percent(x)+'</b></p><div style="background:#dde8ed"><div style="height:13px;background:'+c+';width:'+100*x+'%"></div></div>'
   view.innerHTML=bar('Full population',.72,ink)+bar('Selected runs',mean(a),amber)+(mode===0?bar('Weighted estimate',v,teal):'')
   report.textContent=(n-nt)+' ordinary and '+nt+' tail draws. Cost at 7 core-hours per run · '+7*n+' core-hours. '+(sd===null?'Fixed ranking. No resampling spread. Gap from population · '+(100*(v-.72)).toFixed(1)+' points.':'500 repeats · mean '+percent(avg)+', bias '+(100*(avg-.72)).toFixed(1)+' points, standard deviation '+(100*sd).toFixed(1)+' points.')+(mode>=2?' This selection cannot estimate overall survival on its own.':'')
 })
}
