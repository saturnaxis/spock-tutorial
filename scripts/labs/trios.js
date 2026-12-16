// Saved, fully integrated four-planet systems. No interpolation between trials.
const trials=traceData.records, columns=Object.keys(trials[4].rows[0])
init('Which trio decides?',select('ratio','P₄ / P₃',[1.28,1.07,1.15,1.20,1.24,1.32,1.38].map(r=>r.toFixed(2)))+
 select('feature','Inspect',columns),()=>{
 const r=trials.find(t=>t.ratio===Number($('#ratio').value)), k=$('#feature').value
 const names=['123','234'],fast=r.clocks.indexOf(Math.min(...r.clocks))
 const slow=r.scores.indexOf(r.prediction), n=Math.floor(Math.min(...r.clocks)*80/10000)
 const planet=[34,112,190,268]
 let chart=line(34,64,268,64,ink,2)
 planet.forEach((x,i)=>{chart+=dot(x,64,ink,14)+txt(x,69,i+1,'middle')})
 chart+=line(34,32,190,32,teal,4)+line(112,96,268,96,amber,4)
 chart+=txt(112,20,'Inner trio','middle')+txt(190,116,'Outer trio','middle')
 view.innerHTML=svg(302,126,chart.replaceAll('y="69"','y="69" style="fill:white"'))+
 '<table><thead><tr><th>Trio</th><th>Clock (P₁)</th><th>Score</th></tr></thead><tbody>'+
 names.map((v,i)=>'<tr><th>'+v+'</th><td>'+r.clocks[i].toFixed(1)+'</td><td>'+(r.complete?r.scores[i].toFixed(4):'—')+'</td></tr>').join('')+
 '</tbody></table><p>Near pairs · '+r.pairs.map(p=>p[0].slice(1).join('–')).join(' and ')+'</p>'
 $('#feature').disabled=!r.complete
 view.querySelector("svg").style.maxHeight="210px"
 report.innerHTML='<strong>Clock · '+names[fast]+'</strong> · '+n+' requested samples.<br>'+(r.complete?
 k+' in trio order · '+r.rows.map(row=>row[k]===null?'missing':row[k].toPrecision(5)).join(' and ')+'.<br><strong>Score · '+names[slow]+' → '+r.prediction.toFixed(4)+'</strong>':
 '<strong>Stopped early → 0</strong>. The short run failed the survival check. No completed feature rows to compare.')
})
new ResizeObserver(() => {
    parent.postMessage({kind:'scaling-height',height:document.body.offsetHeight}, '*')
}).observe(document.body)
