const el=id=>document.getElementById(id), mode=location.search.slice(1);
const teal='#006b70',rust='#b44212',purple='#7043ad',ink='#18354a',grid='#d7e3ea';
const stems=['EMcross','EMfracstd','EPstd','MMRstrength'];
const features=['near','far'].flatMap(side=>stems.map(stem=>stem+side)).concat(['MEGNO','MEGNOstd']);
const cases=['Broad · 10000','Focused · 10000','Broad · 100','Focused · 100','Gap in search · 100','Demo 00 · 100','Demo 19 · 100','Demo 20 · 100'];
const ids=['broad-long','focused-long','s2020-0000-broad','s2020-0000-focused','s2020-0003-broad','demo-00','demo-19','demo-20'];
const layouts={
 geometry:['10.1 · Eccentricity vectors',['e1','Inner eccentricity',0,.05,.001,.02],['e2','Outer eccentricity',0,.05,.001,.02],['angle','Periapse angle (°)',0,180,1,90],['q','Outer / inner mass',.25,4,.25,1]],
 history:['10.2 · From samples to features',['case','History · inner orbits',cases,1],['feature','Feature',features,7],['count','Outputs used',10,80,1,80],['exclude','Exclude largest observation',null]],
 audit:['10.3 · Which rows qualify?',['group','Population',['Survey','Compact examples'],0],['finite','Require ten finite values',null]]
};
const [title,...fields]=layouts[mode];
document.querySelector('h2').textContent=title;
for(const [id,name,a,b,step,value] of fields){
 let html;
 if(a===null)html='<input type="checkbox" id="'+id+'">'+name;
 else if(Array.isArray(a))html=name+'<select id="'+id+'">'+a.map((label,i)=>'<option value="'+i+'" '+(i===b?'selected':'')+'>'+label+'</option>').join('')+'</select>';
 else html=name+'<output for="'+id+'"></output><input type="range" id="'+id+'" aria-label="'+name+'" min="'+a+'" max="'+b+'" step="'+step+'" value="'+value+'">';
 el('controls').insertAdjacentHTML('beforeend','<label>'+html+'</label>');
}
function button(title,fn){
 const b=document.createElement('button');b.textContent=title;b.onclick=()=>{fn();draw()};el('actions').append(b);
}
const svg=(h,body,label)=>'<svg role="img" aria-label="'+label+'" viewBox="0 0 390 '+h+'">'+body+'</svg>';
const text=(x,y,s,anchor='middle',c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="14" fill="'+c+'">'+s+'</text>';
const line=(a,b,c=grid,w=1,dash='')=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
const dot=([x,y],r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="white" stroke-width="1"/>';
const fmt=x=>Number.isFinite(x)?String(+x.toPrecision(5)):'—';
function geometry(){
 const theta=+el('angle').value*Math.PI/180,q=+el('q').value;
 const i=+el('e1').value,u=+el('e2').value*Math.cos(theta),v=+el('e2').value*Math.sin(theta);
 const wx=(i+q*u)/(1+q),wy=q*v/(1+q);
 const xy=(x,y)=>[200+3100*x,187-3100*y];
 const origin=xy(0,0),a=xy(i,0),b=xy(u,v),center=xy(wx,wy);
 let body='';
 for(let k=-2;k<=2;k++){
    const x=xy(.02*k,0)[0];
    body+=line([x,20],[x,193])+text(x,211,String(.02*k));
 }
 for(const y of [.02,.04])body+=line(xy(-.055,y),xy(.055,y))+text(29,xy(0,y)[1]-4,y,'start');
 body+=line([25,187],[374,187],ink)+text(200,232,'Real component')+text(12,14,'Imaginary component','start');
 body+=line(origin,a,teal,4)+line(origin,b,rust,4)+line(a,b,purple,2.5,'5 4')+dot(a,7,teal)+dot(b,6,rust)+dot(center,4.5,ink);
 body+=text(42,258,'● Inner','middle',teal)+text(126,258,'● Outer','middle',rust)+text(242,258,'● Weighted point')+text(353,258,'– – E−','middle',purple);
 el('figure').innerHTML=svg(268,body,'Inner and outer eccentricity vectors with their weighted point');
 el('readout').textContent='E− = '+Math.hypot(u-i,v).toFixed(5)+'  ·  E+ = '+Math.hypot(wx,wy).toFixed(5);
 el('key').textContent='The dashed segment measures E−. The distance from the origin to the dark point measures E+. Coincident points overlap.';
}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
function statistic(a,median){
 if(!a.length||!a.every(Number.isFinite))return null;
 if(median){
    const b=[...a].sort((a,b)=>a-b),k=Math.floor(b.length/2);
    return b.length%2?b[k]:(b[k]+b[k-1])/2;
 }
 const mu=mean(a);return Math.sqrt(mean(a.map(x=>(x-mu)**2)));
}
function series(run,count,key){
 const side=key.endsWith('near')?'near':'far',gap=run.gaps[run.order[side]];
 if(key.startsWith('EMcross'))return {value:gap,values:[gap],start:0,field:'Initial gap'};
 let field='Y',start=0,scale=1,median=false,axis='Averaged MEGNO';
 if(key.startsWith('MMR')){field='S'+side;start=1;median=true;axis='Strength'}
 else if(key.startsWith('EM')){field='EM'+side;scale=gap;axis='E− / initial gap'}
 else if(key.startsWith('EP')){field='EP'+side;axis='E+'}
 else if(key==='MEGNO'){start=count-Math.floor(count/10);median=true}
 else start=Math.floor(count/5);
 const values=run.samples.slice(0,count).map(row=>Number.isFinite(row[field])?row[field]/scale:null);
 return {value:statistic(values.slice(start),median),values,start,median,axis};
}
function describe(a){
 if(!a.length || !a.every(Number.isFinite))return null;
 const sorted=[...a].sort((x,y)=>x-y);
 const quantile=p=>{
    const pos=(a.length-1)*p,i=Math.floor(pos);
    return sorted[i]+(pos-i)*(sorted[Math.ceil(pos)]-sorted[i]);
 };
 const middle=quantile(.5);
 return [mean(a),middle,statistic(a,false),quantile(.75)-quantile(.25),statistic(a.map(v=>Math.abs(v-middle)),true)];
}
function comparison(values,start,exclude){
 const selected=values.slice(start);
 const original=describe(selected);
 if(!original)return null;
 const omitted=exclude && selected.length>1?selected.indexOf(Math.max(...selected)):-1;
 const active=selected.filter((_,i)=>i!==omitted);
 return {original,active,current:describe(active),removed:omitted<0?-1:start+omitted};
}
function linkedPlot(values,times,start,axis,stats){
 const n=values.length;
 const finite=values.filter(Number.isFinite),selected=values.slice(start);
 const log=axis==='Strength' && finite.every(v=>v>0);
 const unit=v=>log?Math.log10(v):v;
 const bounds=a=>{
    const lo=unit(Math.min(...a)),hi=unit(Math.max(...a)),pad=.05*(hi-lo)||.001;
    return [lo-pad,hi+pad];
 };
 const [lo,hi]=bounds(finite),[bottom,top]=bounds(selected);
 const x=i=>69+200*times[i]/times[n-1],y=z=>197-160*(z-lo)/(hi-lo);
 const bins=Array(12).fill(0);
 for(const v of stats.active)bins[Math.max(0,Math.min(11,Math.floor(12*(unit(v)-bottom)/(top-bottom))))]++;
 const peak=Math.max(...bins);
 let g='<rect x="'+x(start)+'" y="37" width="'+(269-x(start))+'" height="160" fill="#e1f3f0"/>';
 g+=text(5,19,log?'Strength · log scale':axis,'start')+text(336,19,'Count');
 for(const frac of [0,.25,.5,.75,1]){
    const tick=lo+frac*(hi-lo),v=log?10**tick:tick;
    g+=line([69,y(tick)],[381,y(tick)])+text(64,y(tick)+4,String(+v.toPrecision(3)),'end');
 }
 for(const f of [0,.5,1])g+=text(69+200*f,216,String(+(times[n-1]*f).toFixed(2)),f===1?'end':'middle');
 g+=text(165,237,'Time (inner orbits)')+text(292,216,0)+text(381,216,peak,'end');
 bins.forEach((count,j)=>{
    const step=(top-bottom)/12,t=y(bottom+(j+1)*step),h=y(bottom+j*step)-t;
    g+='<rect x="292" y="'+t+'" width="'+(89*count/peak)+'" height="'+Math.max(.5,h-.7)+'" fill="'+teal+'"><title>'+count+' outputs</title></rect>';
 });
 values.forEach((v,i)=>{
    if(!Number.isFinite(v))return;
    const c=i<start?'#8594a0':teal;
    if(i && Number.isFinite(values[i-1]))g+=line([x(i-1),y(unit(values[i-1]))],[x(i),y(unit(v))],c,1.4);
    if(i!==stats.removed)g+=dot([x(i),y(unit(v))],n>40?1.6:3,c);
 });
 for(const [k,col,dash] of [[0,purple,'2 3'],[1,rust,'7 4']]){
    const yy=y(unit(stats.current[k]));
    g+=line([x(start),yy],[381,yy],col,2.2,dash);
 }
 if(stats.removed>=0){
    const i=stats.removed,a=x(i),b=y(unit(values[i]));
    g+=line([a-4,b-4],[a+4,b+4],rust,2.5)+line([a-4,b+4],[a+4,b-4],rust,2.5);
 }
 g+=line([58,258],[88,258],purple,2.5,'2 3')+text(93,263,'Mean','start',purple);
 g+=line([209,258],[239,258],rust,2.5,'7 4')+text(244,263,'Median','start',rust);
 const names=['Mean','Median','Standard deviation','Interquartile range','Median absolute deviation'];
 const table='<table aria-label="Descriptive statistics"><thead><tr><th>Statistic</th><th>All ('+selected.length+')</th><th>Selected ('+stats.active.length+')</th></tr></thead><tbody>'+names.map((label,i)=>'<tr><th>'+label+'</th><td>'+fmt(stats.original[i])+'</td><td>'+fmt(stats.current[i])+'</td></tr>').join('')+'</tbody></table>';
 const note=stats.removed>=0?'Output '+(stats.removed+1)+' excluded from the comparison.':selected.length===1?'Only one value is available.':'All included outputs are shown.';
 return svg(273,g,axis+' over time with a horizontal histogram')+'<p aria-live="polite">'+note+'</p>'+table;
}

function historyView(){
 el("exclude").disabled=true;
 const run=archive.histories[ids[+el('case').value]],n=+el('count').value,key=features[+el('feature').value];
 const pair=run.order.near===0?'Near 1–2 · Far 2–3':'Near 2–3 · Far 1–2';
 if(n>run.samples.length){
    el('figure').innerHTML='<p>'+run.system_id+' · '+run.status+'</p>';
    el('readout').textContent=run.samples.length+' of '+n+' requested outputs available. No feature row.';
    el('key').textContent='The detector ended this integration before the requested measurement. Choose another case.';
    el('extra').replaceChildren();return;
 }
 const {values,start,value,median,axis}=series(run,n,key);
 const times=run.times.slice(0,n),finite=values.filter(Number.isFinite);
 const selected=values.slice(start),excluded=selected.filter(x=>!Number.isFinite(x)).length;
 if(values.length===1){
    el('figure').innerHTML='<p>'+pair+' · Gap fixed at the initial epoch</p>';
 }else if(excluded || !finite.length){
    el('figure').innerHTML='<p>Incomplete measurements. No statistical comparison.</p>';
 }else{
    el('exclude').disabled=selected.length<2;
    const stats=comparison(values,start,el('exclude').checked);
    el('figure').innerHTML='<p><b>'+pair+'</b></p>'+linkedPlot(values,times,start,axis,stats);
 }
 const note=values.length===1?'Initial value':(median?'Median':'Standard deviation')+' · outputs '+(start+1)+'–'+n;
 el('readout').textContent='Original row · '+key+' = '+fmt(value)+' · '+note+(excluded?' · '+excluded+' unavailable':'');
 function cell(k){return '<td class="'+(key===k?'chosen':'')+'">'+fmt(series(run,n,k).value)+'</td>'}
 el('extra').innerHTML='<table><thead><tr><th>Pair feature</th><th>Near</th><th>Far</th></tr></thead><tbody>'+stems.map(s=>'<tr><th>'+s+'</th>'+cell(s+'near')+cell(s+'far')+'</tr>').join('')+'</tbody></table><table><tr><th>MEGNO</th>'+cell('MEGNO')+'<th>MEGNOstd</th>'+cell('MEGNOstd')+'</tr></table>';
 el('key').textContent='The comparison uses the shaded outputs. An orange cross marks the omitted peak. The ten features above always use the original samples. A dash means unavailable.';
}
function audit(){
 const group=+el('group').value?'demo':'survey',strict=el('finite').checked;
 const rows=archive.audit.filter(r=>r[0]===group),n=rows.length;
 const count=s=>rows.filter(r=>r[1]===s).length;
 const complete=count('complete'),missing=count('missing statistic'),early=count('early encounter');
 const parts=[['Ten finite values',complete,teal],['Missing statistic',missing,purple],['Early encounter',early,rust],['Other exclusions',n-complete-missing-early,ink]];
 el('figure').innerHTML='<div class="bar">'+parts.map(([label,v,c])=>'<i style="width:'+100*v/n+'%;background:'+c+'"></i>').join('')+'</div>'+parts.slice(0,parts[3][1]?4:3).map(([label,v,c])=>'<div class="row"><span style="color:'+c+'">● '+label+'</span><b>'+v+'</b></div>').join('');
 const accepted=complete+(strict?0:missing);
 el('readout').textContent=accepted+' of '+n+' eligible ('+(100*accepted/n).toFixed(1)+'%) · '+(n-accepted)+' excluded';
 el('key').textContent=group==='demo'?'The early encounters remain in the run history. The nine complete windows belong to the demonstration sample.':'Requiring finite values removes some fully observed histories. Inspect the missing_fields column in audit.csv before choosing a policy.';
}
if(mode==='geometry')for(const [s,v] of [['Aligned',0],['Right angle',90],['Opposed',180]])button(s,()=>el('angle').value=v);
if(mode==='history')for(const n of [20,40,60,80])button(n+' outputs',()=>el('count').value=n);
function draw(){
 for(const input of document.querySelectorAll('input[type=range]'))input.previousElementSibling.value=input.value;
 ({geometry,history:historyView,audit})[mode]();
}
el('reset').onclick=()=>{el('controls').reset();draw()};
el('controls').oninput=draw;
draw();
