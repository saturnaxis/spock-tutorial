if (["?loss","?path"].includes(location.search)) {
const $=id=>document.getElementById(id), loss=location.search==='?loss';
const select=$('item'), slider=$('step'), teal='#006967', orange='#b34c0d', purple='#60469a';
document.querySelector('h2').textContent=loss?'12.3 · Learning curves':'12.4 · Follow the odds';
$('choice').textContent=loss?'Learning rate':'System';
for(const id of loss?['0.3','0.1','0.03']:training.ids)
  select.add(new Option(loss?Number(id).toFixed(2):id,id));
const last=loss?80:training.paths[0].length-1;
slider.max=last;
function button(label,action){
  const b=document.createElement('button'); b.textContent=label;
  b.onclick=()=>{action();draw()}; $('buttons').append(b);
}
if(loss) button('Lowest development loss',()=>{
  const dev=training.curves[select.value].dev;
  slider.value=dev.indexOf(Math.min(...dev));
});
else button('Next error',()=>{
  do {select.selectedIndex=(select.selectedIndex+1)%training.ids.length}
  while((training.paths[select.selectedIndex][last]>=0)===Boolean(training.labels[select.selectedIndex]));
  slider.value=last;
});
button('Final round',()=>slider.value=last);
const fmt=x=>x.toFixed(3), prob=z=>1/(1+Math.exp(-z));
function draw(){
  const k=+slider.value,i=select.selectedIndex, z=training.paths[i], c=training.curves[select.value];
  $('round').textContent=k;
  const x=j=>50+328*j/last, y=p=>218-190*p/(loss?.8:1), ref=loss?training.spacing:.5;
  let s='<svg viewBox="0 0 410 277" role="img" aria-label="'+(loss?'Fit and development log loss':'Survival score')+' by round"><g fill="#19384c" font-size="15" text-anchor="middle">';
  s+='<text x="205" y="17">'+(loss?'Mean log loss':'Survival score')+'</text>';
  for(let j=0;j<=(loss?4:5);j++){
    const h=y(j/5);
    s+='<path stroke="#d3dfe5" d="M50 '+h+'H378"/><text x="28" y="'+(h+5)+'">'+(j/5).toFixed(1)+'</text>';
  }
  for(let j=0;j<=last;j+=loss?20:5)s+='<text x="'+x(j)+'" y="240">'+j+'</text>';
  s+='<text x="214" y="266">Trees added</text><path stroke="'+purple+'" stroke-width="2" stroke-dasharray="6 5" d="M50 '+y(ref)+'H378"/><path stroke="#526a7a" d="M'+x(k)+' 28V218"/>';
  function line(a,color,square){
    s+='<polyline fill="none" stroke="'+color+'" stroke-width="2.8" points="'+a.map((p,j)=>x(j)+','+y(p)).join(' ')+'"/>';
    s+=square?'<rect width="10" height="10" x="'+(x(k)-5)+'" y="'+(y(a[k])-5)+'" fill="'+color+'"/>':'<circle cx="'+x(k)+'" cy="'+y(a[k])+'" r="5" fill="'+color+'"/>';
  }
  line(loss?c.fit:z.map(prob),teal,false);
  if(loss)line(c.dev,orange,true);
  $('graph').innerHTML=s+'</g></svg>';
  $('legend').innerHTML='<span style="color:'+teal+'">● '+(loss?'Fit':'Score')+'</span>'+(loss?'<span style="color:'+orange+'">■ Development</span>':'')+'<span style="color:'+purple+'">┄ '+(loss?'Spacing':'Decision at 0.5')+'</span>';
  $('readout').textContent=loss?'Round '+k+' · Fit '+fmt(c.fit[k])+' · Development '+fmt(c.dev[k])+' · Spacing '+fmt(ref)+'. Lowest development loss at round '+c.dev.indexOf(Math.min(...c.dev))+'.':
    select.value+' · Margin '+fmt(z[k])+' · Change '+fmt(k?z[k]-z[k-1]:0)+' · Score '+fmt(prob(z[k]))+'. Predicted '+(z[k]>=0?'survival':'encounter')+'. Observed '+(training.labels[i]?'survival':'encounter')+'.';
}
function reset(){select.selectedIndex=0;slider.value=loss?30:4;draw()}
select.onchange=slider.oninput=draw;$('reset').onclick=reset;reset();
}
