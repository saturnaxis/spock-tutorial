const mode=location.search.slice(1).split('&')[0];
const $=id=>document.getElementById(id);
const teal='#006b70',rust='#bd491b',purple='#7444b7',ink='#173349';
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const names=['Period ratio','Semimajor axis (AU)','Period (yr)','Mutual Hill spacing'];
const seed=['seed','Seed',1,100,1,42];
const specs={
 coordinates:['8.3 · Sampling coordinates',['draw','Uniform in',names],['mass','Pair mass (10⁻⁶ M☉)',2,60,2,6],['star','Star (M☉)',.2,2,.1,1],['count','Systems',100,5000,100,1000],seed],
 families:['8.4 · Keep families together',['split','Split by',['Rows','Families','Independent']],['percent','Training share (%)',10,90,5,80],seed],
 flyby:['9.3 · Between samples',['method','Detector',['Chords','Points','Reference']],['dt','Timestep',.1,1,.1,.8],['speed','Relative speed',.5,3,.25,2],['impact','Impact parameter',.1,1.5,.05,.7],['radius','Each Hill radius',.25,.75,.05,.5],['frame','Sample index',0,9,1,4]],
 survival:['9.4 · Incomplete observations',['count','Systems',50,500,50,200],['limit','Max orbits',100,600,50,500],['early','Early limit chance (%)',0,100,5,60],['horizon','Horizon (orbits)',10,600,10,300]],
 planner:['9.5 · Measured survey cost',['source','Stopping times',['Compact 50','Compact 100','Survey 50']],['copies','Batches',1,100,1,10],['horizon','Horizon (orbits)',10,500,10,500],['steps','Steps per orbit',10,200,10,50],['workers','Workers',1,64,1,8],['cost','µs per step',1,20,1,2],['kib','KiB per record',1,100,1,1]]
};
const [title,...fields]=specs[mode];
document.querySelector('h2').textContent=title;
for(const [id,name,lo,hi,step,v] of fields){
 const item=Array.isArray(lo)?'<select id="'+id+'">'+lo.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select>':
 '<output for="'+id+'"></output><input type="range" aria-label="'+name+'" id="'+id+'" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+v+'">';
 $('controls').insertAdjacentHTML('beforeend','<label>'+name+item+'</label>');
}
function button(name,fn){
 const b=document.createElement('button');b.textContent=name;b.onclick=fn;$('buttons').append(b);return b;
}
function random(seed){
 let s=seed;
 return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296};
}
const line=(x,y,a,b,c,width=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+width+'"/>';
const circle=(x,y,r,c,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>';
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const text=(x,y,s,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+ink+'" font-size="14">'+s+'</text>';
const path=(points,c,w=2)=>'<polyline fill="none" stroke="'+c+'" stroke-width="'+w+'" points="'+points.join(' ')+'"/>';
const svg=(w,h,s,label)=>'<svg role="img" aria-label="'+label+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>';
const pct=x=>x===null?'—':(100*x).toFixed(1)+'%';
function result(chart,msg,key,style=''){
 $('charts').className=style+' '+mode;$('charts').innerHTML=chart;$('readout').textContent=msg;$('key').textContent=key;
}
function coordinates({draw,mass,star,count,seed}){
 const h=Math.cbrt(mass*1e-6/(3*star)),next=random(seed);
 function z(x,i){const u=x**(2/3);return [x,u,x/Math.sqrt(star),2*(u-1)/(h*(1+u))][i]}
 function inv(v,i){return [()=>v,()=>v**1.5,()=>v*Math.sqrt(star),()=>((1+h*v/2)/(1-h*v/2))**1.5][i]()}
 const a=z(1.2,draw),b=z(1.8,draw),samples=seq(count,()=>inv(a+next()*(b-a),draw));
 const bins=names.map((title,i)=>{
    const l=z(1.2,i),r=z(1.8,i),dx=(r-l)/12,f=j=>z(inv(l+j*dx,i),draw);
    const obs=Array(12).fill(0),exp=seq(12,j=>count*(f(j+1)-f(j))/(b-a));
    samples.forEach(x=>obs[Math.max(0,Math.min(11,Math.floor((z(x,i)-l)/dx)))]++);
    return {l,r,obs,exp};
 });
 const max=Math.ceil(Math.max(...bins.flatMap(d=>d.obs.concat(d.exp)))/10)*10;
 const chart=bins.map(({l,r,obs,exp},i)=>{
    const height=n=>114*n/max;
    let body=text(30,18,max,'end')+text(30,135,0,'end')+line(35,16,275,16,'#cedee5');
    obs.forEach((n,j)=>body+=rect(36+j*20,130-height(n),18,height(n),teal));
    body+=path(exp.map((n,j)=>[45+j*20,130-height(n)]),rust,3);
    for(let j=0;j<=2;j++)body+=text(35+120*j,151,(l+j*(r-l)/2).toFixed(2));
    return '<article><b>'+names[i]+'</b>'+svg(305,159,body,names[i]+' histogram')+'</article>';
 }).join('');
 result(chart,'First and last period-ratio bins · '+bins[0].obs[0]+' and '+bins[0].obs[11]+' of '+count,'Teal bars count systems. Orange lines connect the expected bin counts. All four panels use the same vertical scale.','grid');
}
function families({split,percent,seed}){
 const next=random(seed),f=percent/100;
 let shared=0,train=0,g='';
 for(let i=0;i<100;i++){
    const a=split===2?i<percent:next()<f,other=next()<f,b=split===0?other:a;
    const x=19+38*(i%10),y=15+24*Math.floor(i/10);
    train+=Number(a)+Number(b);shared+=a!==b;
    g+=line(x-8,y,x+8,y,a===b?'#adc3cd':rust,a===b?2:4);
    for(const [offset,flag] of [[-8,a],[8,b]])g+=flag?circle(x+offset,y,5,teal):rect(x+offset-5,y-5,10,10,purple);
 }
 $('seed').disabled=split===2;
 result('<article>'+svg(380,245,g,'One linked pair per family')+'</article>',train+' training · '+(200-train)+' test · '+shared+' shared families of 100 · Expected '+(split?0:+(200*f*(1-f)).toFixed(1)),
 'Circles train, squares test. Orange links cross the split. '+(split===2?'Separate populations use disjoint identifiers. The seed has no effect.':'Each link connects one broad and one focused row.'));
}
let timer,play,position;
function stop(){clearInterval(timer);timer=null;if(play)play.textContent='Play'}
function flyby({method,dt,speed,impact,radius,frame}){
 const point=t=>[t*speed,impact+.4*t*t];
 const pts=seq(10,i=>point((i-4.5)*dt));
 const norm=p=>Math.hypot(...p)/(2*radius);
 const chord=pts.slice(1).map(([x,y],j)=>{
    const [a,b]=pts[j],dx=x-a,dy=y-b;
    const u=Math.max(0,Math.min(1,-(a*dx+b*dy)/(dx*dx+dy*dy)));
    return [a+u*dx,b+u*dy];
 });
 const dense=seq(1801,i=>point((i/200-4.5)*dt));
 const d=[chord,pts,dense].map(ps=>Math.min(...ps.map(norm)));
 const scale=170/Math.max(2.6,1.5*dt*speed+radius,1.5*(impact+.4*(1.5*dt)**2+radius));
 const xy=([x,y])=>[215+x*scale,194-y*scale];
 const phase=position??frame;
 $('charts').setAttribute('aria-label','Minimum distances for the entire pass');
 const now=point((phase-4.5)*dt);
 const projected=xy(now);
 let g=line(0,194,430,194,'#b4c8d5')+line(215,0,215,282,'#b4c8d5');
 g+=path(dense.map(xy),purple,method===2?3:1.5);
 if(method===0)g+=path(pts.map(xy),teal,2.5);
 pts.forEach(p=>g+=circle(...xy(p),method===1?5:3,teal));
 for(const [p,col] of [[[215,194],teal],[projected,rust]]){
    g+=circle(...p,radius*scale,col,.24)+circle(...p,4,col);
 }
 g+=text(11,19,'Relative y','start')+text(418,217,'x','end');
 const status=['Chords','Points','Reference'].map((m,i)=>'<article>'+m+'<strong style="color:'+(d[i]<=1?rust:teal)+'">'+d[i].toFixed(3)+'</strong>'+(d[i]<=1?'Overlap':'Clear')+'</article>').join('');
 const outside=projected[0]<0||projected[0]>430||projected[1]<0;
 result(status+'<article>'+svg(430,282,g,'Relative trajectory and Hill disks near closest approach')+'</article>',
 'D now = '+norm(now).toFixed(3)+' · '+(outside?'Outside the conjunction view': 'Time '+((phase-4.5)*dt).toFixed(2)),
 'Each card gives minimum D over the full pass. Purple shows the prescribed path. Teal dots are samples. The orange disk follows the true path. Lengths and times use local units.','stats');
}
function survival({count,limit,early,horizon}){
 const next=random(917);
 let alive=0,events=0,truth=0,km=1;
 const records=seq(count,()=>{
    const t=-300*Math.log1p(-next()),short=next()<early/100,f=.05+.9*next(),end=short?limit*f:limit;
    const observed=Math.min(t,end),event=t<=end && t<=horizon;
    if(event)events++;else if(observed>=horizon)alive++;
    if(t>horizon)truth++;
    return {observed,event};
 }).sort((a,b)=>a.observed-b.observed);
 for(let i=0;i<count;){
    let j=i,d=0;
    while(j<count && records[j].observed===records[i].observed)d+=records[j++].event;
    km*=1-d/(count-i);i=j;
 }
 if(horizon>records[count-1].observed && km>0)km=null;
 const values=[alive/count,1-events/count,alive+events?alive/(alive+events):null,km,truth/count];
 const bars=['Unknown → 0','Unknown → 1','Known only','Kaplan–Meier','Full simulation'].map((title,i)=>
    '<div class="row"><span>'+title+'</span><div class="track"><div style="width:'+100*(values[i]??0)+'%;background:'+ [rust,rust,purple,teal,ink][i]+'"></div></div><b>'+pct(values[i])+'</b></div>').join('');
 const risk=records.filter(r=>r.observed>=horizon).length;
 result('<article>'+bars+'</article>',alive+' survive · '+events+' events · '+(count-events-alive)+' unknown of '+count+' · At risk just before H · '+risk,
 'Bars show survival through orbit '+horizon+'. A dash marks an unsupported estimate. Full simulation reveals the hidden synthetic times.');
}
function planner({source,copies,horizon,steps,workers,cost,kib}){
 const times=durations[source],jobs=times.length*copies,loads=Array(workers).fill(0);
 let total=0,full=0;
 for(let i=0;i<jobs;i++){
    const [t,hit]=times[i%times.length];
    const updates=Math.ceil(Math.min(t,horizon)*steps-1e-8);
    loads[loads.indexOf(Math.min(...loads))]+=updates;
    total+=updates;if(!hit||t>horizon)full+=updates;
 }
 const fmt=n=>Number(n.toPrecision(6)).toLocaleString('en-US',{maximumSignificantDigits:6});
 const cards=[['Core-hours',fmt(total*cost/3.6e9)],['Elapsed seconds',fmt(Math.max(...loads)*cost/1e6)],['Storage (MiB)',fmt(jobs*kib/1024)],['Completed labels',jobs],['Work on survivors',pct(full/total)]];
 result(cards.map(([title,value])=>'<article>'+title+'<strong>'+value+'</strong></article>').join('')+'<article>Share of work by stopping reason<div class="track" style="background:'+rust+';margin-top:8px"><div style="background:'+teal+';width:'+100*full/total+'%"></div></div></article>',
    copies+' × '+times.length+' runs · '+fmt(total)+' updates · Ideal elapsed '+fmt(total*cost/workers/1e6)+' s',
    'Teal marks survivors and rust marks encounters. Source numbers are measured steps per orbit. Changing the cost model reuses the same stopping times. Copies repeat work, adding no independent systems.','stats');
}
function draw(){
 const v={};
 for(const [id] of fields){
    const input=$(id);v[id]=+input.value;
    if(input.type==='range')input.previousElementSibling.value=input.value;
 }
 ({coordinates,families,flyby,survival,planner})[mode](v);
}
if(mode==='flyby'){
 $('readout').setAttribute('aria-live','off');
 play=button('Play',()=>{
    if(timer){stop();return}
    position=position??+$('frame').value;
    if(position>=9)position=0;
    play.textContent='Pause';
    timer=setInterval(()=>{
        position=Math.min(9,Math.round((position+.05)*20)/20);
        $('frame').value=Math.floor(position);draw();
        if(position>=9)stop();
    },40);
 });
 button('Next sample',()=>{stop();position=null;$('frame').value=(+$('frame').value+1)%10;draw()});
 button('Restart',()=>{stop();position=null;$('frame').value=0;draw()});
}
if(location.search.includes('from=budget'))button('Return to Chapter 2 assumptions',()=>location.replace('scaling/budget.html'));
$('controls').oninput=()=>{stop();position=null;draw()};
$('reset').onclick=()=>{stop();position=null;$('controls').reset();draw()};
draw();
