const mode=location.search.slice(1), cal=mode==='calibration', rank=mode==='rank';
const $=id=>document.getElementById(id), fmt=x=>x==null?'undefined':x.toFixed(3);
const titles={decision:'13.1 · The shortlist',rank:'13.2 · Ranking systems',calibration:'13.3 · Score reliability'};
document.querySelector('h2').textContent=titles[mode];
const options=cal?['Original','Squared']:['ROC','Precision–recall'];
$('controls').innerHTML=(cal||rank?'<label>'+(cal?'Scores':'Curve')+'<select id="view">'+options.map(t=>'<option>'+t+'</option>').join('')+'</select></label>':'')+
 '<label>'+(cal?'Equal-width bins':'Survival threshold')+'<output id="value"></output><input id="slider" type="range" min="'+(cal?3:0)+'" max="'+(cal?10:100)+'"></label>';
for(const k of cal?[3,5,10]:[0,50,90,99,100]){
 const b=document.createElement('button');
 b.textContent=cal?k+' bins':(k/100).toFixed(2);
 b.onclick=()=>{$('slider').value=k;draw()};$('buttons').append(b);
}
const X=u=>56+298*u,Y=v=>325-298*v;
const line=(x,y,u,v,c='#d7e2ea',d='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-dasharray="${d}"/>`;
const label=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#19384c">${s}</text>`;
const marker=(u,v,r,c)=>`<circle cx="${X(u)}" cy="${Y(v)}" r="${r}" fill="${c}" stroke="white" stroke-width="1.5"/>`;
function draw(){
 const k=Number($('slider').value),d=validation.states[k],view=$('view')?.value;
 $('value').textContent=cal?k:(k/100).toFixed(2);
 if(!cal&&!rank){
  $('chart').innerHTML=`<table id="matrix"><caption>Prediction by observed outcome</caption><tr><th>Observed</th><th>Keep</th><th>Reject</th></tr>
  <tr><th>Survival</th><td>TP<strong>${d.TP}</strong></td><td class="error">FN<strong>${d.FN}</strong></td></tr>
  <tr><th>Encounter</th><td class="error">FP<strong>${d.FP}</strong></td><td>TN<strong>${d.TN}</strong></td></tr></table>`;
  $('legend').textContent='Kept '+(d.TP+d.FP)+' of 73 · Correct '+(d.TP+d.TN)+' of 73';
  $('readout').textContent='Recall '+fmt(d.recall)+' · Precision '+fmt(d.precision)+' · False positive rate '+fmt(d.fpr);
  return;
 }
 const roc=view==='ROC', xName=cal?'Mean survival score':roc?'False positive rate':'Recall';
 const yName=cal?'Observed survivor fraction':roc?'Recall':'Precision';
 let s='<svg viewBox="0 0 390 392" role="img" aria-label="'+yName+' versus '+xName+'" font-size="16">'+label(205,17,yName)+label(205,381,xName);
 for(let j=0;j<=4;j++){
  const q=j/4;
  s+=line(X(q),27,X(q),325)+line(56,Y(q),354,Y(q))+label(X(q),351,q)+label(26,Y(q)+5,q);
 }
 const diagonal=cal||roc;
 s+=line(X(0),Y(diagonal?0:validation.prior),X(1),Y(diagonal?1:validation.prior),'#614395','6 4');
 if(cal){
  const data=validation.calibration[view],groups=data.bins[k];
  for(const [j,n,u,w] of groups){
   s+=marker(u,w,5+Math.sqrt(n),'#006967')+label(X(u),Y(w)+(w>.88?28:-17),n);
  }
  $('legend').textContent='Dashed line · exact agreement. Labels count systems.';
  $('readout').textContent='Brier score '+data.brier.toFixed(4)+' · '+groups.length+' populated bins out of '+k+'.';
  $('bins').innerHTML='<table><tr><th>Bin starts at</th><th>Count</th><th>Score</th><th>Survived</th></tr>'+groups.map(([j,n,u,w])=>`<tr><td>${(j/k).toFixed(2)}</td><td>${n}</td><td>${fmt(u)}</td><td>${fmt(w)}</td></tr>`).join('')+'</table>';
 }else{
  const a=roc?'fpr':'recall',b=roc?'recall':'precision';
  const pts=validation.curve.filter(t=>t[b]!=null).map(t=>X(t[a])+','+Y(t[b]));
  s+='<polyline points="'+pts.join(' ')+'" stroke="#006967" stroke-width="3" fill="none"/>';
  if(d[b]!=null)s+=marker(d[a],d[b],7,'#b34c0d');
  $('legend').textContent=roc?'Dashed diagonal · random ranking':'Dashed line · survivor fraction '+fmt(validation.prior);
  $('readout').textContent=(roc?'ROC area '+validation.auc.toFixed(4):'Average precision '+validation.ap.toFixed(4))+' · '+xName+' '+fmt(d[a])+' · '+yName+' '+fmt(d[b]);
 }
 $('chart').innerHTML=s+'</svg>';
}
function reset(){
 if($('view'))$('view').selectedIndex=0;
 $('slider').value=cal?5:rank?90:50;draw();
}
$('controls').oninput=$('controls').onchange=draw;$('reset').onclick=reset;reset();
