const $ = id => document.getElementById(id);
const teal="#006b70",rust="#bd491b",purple="#7444b7",ink="#173349";
const fmt=x=>x.toLocaleString("en-US",{maximumFractionDigits:4});
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const log=Math.log10, pow=x=>Math.round(10**x);
const number=x=>x===1024?1024:x>=1e9 || x<.001 && x>0 ? x.toExponential(0).replace("+","") : x>=1e6 ? +(x/1e6).toPrecision(3)+"M" : x>=1e3 ? +(x/1e3).toPrecision(3)+"k" : +x.toPrecision(3);
function text(x,y,label,anchor="middle",color=ink,size=16){
  return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="'+color+'">'+label+'</text>';
}
function path(points,color,dash="",width=2.6){
  return '<polyline points="'+points.map(p=>p.join(",")).join(" ")+'" stroke="'+color+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'" fill="none"/>';
}
function dot(x,y,color,r=5){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>'}
function panel(title,body,w=370,h=315){
  return '<svg role="img" aria-label="'+title+'" viewBox="0 0 '+w+' '+h+'">'+text(w/2,24,title,"middle",ink,18)+body+'</svg>';
}
function graph(title,xlabel,xlim,ylim,xt,yt,series,markers=[],lx=false,ly=false){
  const scale=(range,a,b,islog)=>{const t=islog?log:v=>v;return v=>a+(b-a)*(t(v)-t(range[0]))/(t(range[1])-t(range[0]))};
  const x=scale(xlim,70,342,lx),y=scale(ylim,246,45,ly);
  let g=text(206,303,xlabel);
  for(const v of yt)g+=path([[70,y(v)],[342,y(v)]],"#d6e1e8","",1)+text(61,y(v)+5,number(v),"end",ink,15);
  for(const v of xt)g+=text(x(v),269,number(v),"middle",ink,15);
  g+=path([[70,45],[70,246],[342,246]],ink,"",1.4);
  for(const [pts,col,dash] of series)g+=path(pts.map(([a,b])=>[x(a),y(b)]),col,dash);
  for(const [a,b,col] of markers)g+=dot(x(a),y(b),col,5.5);
  return panel(title,g);
}
function orbit(axes,ecc,periods,dt,highlight,show){
  const scale=129/Math.max(...axes.map((a,i)=>a*(1+ecc[i])));
  const colors=[teal,rust,purple]; let g="";
  axes.forEach((a,i)=>{
    const e=ecc[i],r=a*scale;
    const xy=E=>[185+r*(Math.cos(E)-e),166-r*Math.sqrt(1-e*e)*Math.sin(E)];
    g+=path(seq(301,j=>xy(2*Math.PI*j/300)),colors[i],["","8 4","3 3"][i],i===highlight?3.3:2);
    const count=Math.ceil(periods[i]/dt),stride=Math.max(1,Math.ceil(count/80));
    if(show)for(let j=0;j<count;j+=stride){
      const M=2*Math.PI*j*dt/periods[i];let E=e>.8?Math.PI:M;
      for(let k=0;k<14;k++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
      g+=dot(...xy(E),colors[i],3.6);
    }
    if(axes.length>1)g+=text(xy(0)[0],171,"◆","middle",colors[i],14);
  });
  return panel(axes.length===1?"One circular orbit":"Keplerian paths",g+dot(185,166,"#de9500",7));
}
const range=lab.controls;
for(const [id,title,lo,hi,step,initial] of range){
  $("controls").insertAdjacentHTML("beforeend",'<label>'+title+' <output id="out-'+id+'"></output><input aria-label="'+title+'" type="range" id="'+id+'" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+initial+'"></label>');
}
if(lab.key==="periapse")$("controls").insertAdjacentHTML("beforeend",'<label><input type="checkbox" id="marks" checked> Show time samples</label><label><input type="checkbox" id="norm" checked> Relative cost</label>');
if(lab.key==="workload")$("controls").insertAdjacentHTML("beforeend",'<label>Early times <select id="distribution"><option>Single time</option><option>Spread over two decades</option></select></label>');
for(const [title,settings] of Object.entries({...lab.presets,"Restore defaults":null})){
  const btn=document.createElement("button");btn.textContent=title;
  btn.onclick=()=>{
    for(const [id,,,,,initial] of range)$(id).value=settings?.[id]??initial;
    if($("marks"))$("marks").checked=$("norm").checked=true;
    if($("distribution"))$("distribution").selectedIndex=0;
    draw();
  };
  $("buttons").append(btn);
}
function draw(){
  const v={};
  for(const [id,,,,,,mode] of range){
    const raw=Number($(id).value);
    v[id]=mode==="log"?pow(raw):raw;
    $("out-"+id).value=fmt(v[id]);$(id).setAttribute("aria-valuetext",fmt(v[id]));
  }
  let svg="",key="",msg="";
  const {h,f,p,k,n,q,d,t,u}=v;
  if(lab.key==="steps"){
    const steps=Math.ceil(h/f), stride=Math.ceil(Math.ceil(1/f)/80);
    svg=orbit([1],[0],[p],f*p,0,true)+graph("Updates · log scale","Step / period · log scale",[.001,.1],[h*10,h*1000],[.001,.01,.1],[h*10,h*100,h*1000],[[[[.001,h*1000],[.1,h*10]],teal]],[[f,steps,rust]],true,true);
    key="Gold marks the star. Dots show every "+(stride===1?"step":"step interval of "+stride+" updates")+" on the first orbit. The rust point marks your setting. M = million.";
    msg="<b>"+fmt(steps)+" updates</b> · "+fmt(1/f)+" steps per orbit on average · "+fmt(p*f)+" days per step · "+fmt(h*p/365.25)+" years.";
  }
  if(lab.key==="periapse"){
    const es=[v.e1,v.e2,v.e3],ps=[10,16,25],cost=e=>Math.sqrt(1+e)/(1-e)**1.5;
    const dt=ps.map((p,i)=>.05*p/cost(es[i])),step=Math.min(...dt),i=dt.indexOf(step),norm=$("norm").checked;
    const y=c=>norm?c:1/(20*c);
    svg=orbit(ps.map(p=>(p/10)**(2/3)),es,ps,step,i,$("marks").checked)+graph(norm?"Per-orbit cost / circular cost":"Step / own period","Eccentricity of limiting planet",[0,.95],norm?[1,150]:[.0003,.05],[0,.25,.5,.75,.95],norm?[1,10,100]:[.0005,.005,.05],[[lab.curve.map(([e,c])=>[e,y(c)]),teal]],[[es[i],y(cost(es[i])),rust]],false,true);
    key="Periods: 10 days (solid), 16 (dashed), 25 (dotted). Diamonds mark periapses. Up to 80 time samples per path. The curve isolates one orbit. The system uses the smallest step.";
    msg="<b>Planet "+(i+1)+" sets the step</b> · "+fmt(step)+" days · "+fmt(.5/step)+"× the updates of the all-circular system. Geometry only, no stability prediction.";
  }
  if(lab.key==="secular"){
    const w=Math.min(v.a,v.b,v.cap);
    const rows=[["2020",1e4,teal],["Updated",w,rust],["Trio 1",v.a,purple],["Trio 2",v.b,purple],["Full target",1e9,ink]];
    let g="";
    rows.forEach(([name,value,color],i)=>{
      const y=62+43*i;
      g+=text(93,y+5,name,"end")+path([[103,y],[103+235*log(value)/9,y]],color,"",12)+text(103+235*log(value)/9,y-11,fmt(value),"end",ink,14);
    });
    for(const l of [0,3,6,9])g+=text(103+235*l/9,275,["1","1k","1M","1B"][l/3]);
    svg=panel("Inner orbits",g+text(212,302,"Log scale · B = billion"));
    key="Each bar starts at one orbit. Trio estimates are inputs. Only the updated window is capped.";
    msg="<b>"+fmt(w)+" orbits</b> · "+fmt(Math.ceil(w/f))+" updates · full / short duration = "+fmt(1e9/w)+"×. "+(w<Math.min(v.a,v.b)?"Cap reached.":v.a===v.b?"Equal trio times.":"Trio "+(v.a<v.b?1:2)+" sets the window.");
  }
  if(lab.key==="budget"){
    const early=Math.round(n*q/100),full=n-early,cost=o=>Math.ceil(o/f)*u/3.6e9;
    const work=early*cost(t)+full*cost(1e9),longest=cost(full?1e9:t);
    const bound=j=>Math.max(work/j,Math.ceil(full/j)*cost(1e9),longest);
    const low=Math.floor(log(Math.min(work/1024,d))),high=Math.ceil(log(Math.max(work,d)));
    const count=high-low,yt=seq(Math.floor(count/Math.ceil(count/4))+1,j=>10**(low+j*Math.ceil(count/4)));
    const curve=seq(1024,i=>[i+1,bound(i+1)]);
    svg=graph("Hours · log scale","Workers · log scale",[1,1024],[10**low,10**high],[1,4,16,64,256,1024],yt,[[[[1,work],[1024,work/1024]],teal,"7 4"],[[[1,longest],[1024,longest]],"#718094","2 4"],[[[1,d],[1024,d]],purple,"8 4"],[curve,rust]],[[k,bound(k),ink]],true,true);
    key="Rust: whole-job lower bound. Teal dashes: work / workers. Gray dots: longest job. Purple: deadline. Black point: selected workers. Counts round to whole runs.";
    msg="<b>"+fmt(work)+" core-hours · at least "+fmt(bound(k))+" hours</b> · "+(bound(k)>d?"Deadline impossible.":"Lower bound fits. Actual time may exceed it.")+"<br>"+full+" full runs · ideal share "+fmt(work/k)+" h · longest job "+fmt(longest)+" h. Short-window work alone (ideal minutes): 2020 "+fmt(n*cost(1e4)*60/k)+", 40,000 orbits "+fmt(n*cost(4e4)*60/k)+".";
  }
  if(lab.key==="workload"){
    const full=Math.round(v.s*10),early=1000-full,spread=$("distribution").selectedIndex,top=Math.min(t,h);
    const times=seq(1000,i=>i<full?h:top*(spread?10**(-2*(i-full)/Math.max(early-1,1)):1));
    const sum=times.reduce((a,b)=>a+b,0);
    let total=0;const curve=[[0,0]],bins=Array(9).fill(0);
    times.forEach((x,i)=>{total+=x;curve.push([(i+1)/10,100*total/sum]);bins[Math.floor(log(x))-1]++});
    const share=curve[full][1];
    let g="";
    bins.forEach((value,i)=>{const x=62+34*i;g+=path([[x,241],[x,241-value*.18]],teal,"",22)+text(x,262,i+1);if(value)g+=text(x,232-value*.18,value,"middle",ink,13)});
    svg=panel("Runs by duration",g+text(190,297,"log₁₀ duration (lower bin edge)"))+graph("Cumulative work (%)","Longest runs first (%)",[0,100],[0,100],[0,25,50,75,100],[0,25,50,75,100],[[[[0,0],[100,100]],rust,"6 4"],[curve,teal]],[[v.s,share,purple]]);
    key="1,000 runs at equal cost per orbit. The dashed line assumes equal work. Purple marks the designated full runs. Early times stop at the horizon. Spread uses log-spaced times ending at the smaller of the two durations.";
    msg="<b>"+full+(full===1?" designated full run accounts for ":" designated full runs account for ")+share.toFixed(2)+"% of the work.</b> Effective early upper limit: "+fmt(top)+" orbits.";
  }
  $("panels").innerHTML=svg;$("key").textContent=key;$("readout").innerHTML=msg;
}
$("controls").addEventListener("input",draw);
draw();
if(lab.key==="budget"){
    const switchMode=document.createElement("button");
    switchMode.textContent="Use Chapter 9 stopping times";
    switchMode.onclick=()=>location.replace("../unit3.html?planner&from=budget");
    $("buttons").append(switchMode);
}
