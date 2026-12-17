function bars307(rows,max){
 view.innerHTML=rows.map(([label,n,color])=>`<p>${label} · <strong>${n}</strong></p><div style="background:#e6edef"><div style="height:17px;width:${100*n/max}%;background:${color}"></div></div>`).join('')
}
if(key==='beat307'){
 init('16.1 · Phase drift',range('ratio','Outer / inner period',1240,1260,1255),()=>{
  const r=+$('#ratio').value/1000,d=5/r-4
  $('#ratioVal').textContent=r.toFixed(3)
  let s=txt(42,18,'Accumulated phase (turns)')
  for(let i=-4;i<=4;i++)s+=line(40,124-i*23,290,124-i*23,i? pale:ink)+txt(32,129-i*23,i,'end')
  for(let i=0;i<=100;i+=25)s+=txt(40+i*2.5,239,i,'middle')
  view.innerHTML=svg(310,270,s+line(40,124,290,124-2300*d,teal,4)+txt(165,263,'Inner orbits','middle'))
  report.textContent=d?'After 100 orbits, phase changes by '+(100*d).toFixed(2)+' turns. One turn takes '+(1/Math.abs(d)).toFixed(2)+' inner periods.':'No drift at 5:4 in this fixed-period model.'
 })
}
if(key==='cut307'){
 init('16.2 · Best possible filter',range('reject','Hypothetical rejections',0,533,74),()=>{
  const k=+$('#reject').value
  $('#rejectVal').textContent=k
  bars307([['Encounters caught',k,teal],['Encounters accepted',533-k,amber]],533)
  report.textContent='Minimum false positive rate '+(100*(533-k)/533).toFixed(1)+'% if every rejection catches an encounter. Published rate ≈ 87%. '+(k>74?'This budget exceeds the published bound.':'At most 74 draws were rejected.')
 })
}
if(key==='bins307'){
 init('16.3 · Illustrative bins',range('transfer','Predicted survivors moved',0,300,100),()=>{
  const k=+$('#transfer').value
  $('#transferVal').textContent=k
  bars307([['Small · integrated',650,teal],['Small · predicted',650-k,amber],['Large · integrated',317,teal],['Large · predicted',317+k,amber]],750)
  report.textContent='Both totals stay at 967. Large-eccentricity share among survivors · 32.8% integrated, '+(100*(317+k)/967).toFixed(1)+'% predicted. Invented counts.'
 })
}
