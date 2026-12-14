const kind=LAB_KIND, get=id=>document.getElementById(id);
const teal="#006b70", rust="#bf450d", ink="#173349", purple="#7043ad", colors=[teal,rust,purple];
const phases=Object.keys(lab.phases), limit=Math.sqrt(12);
const range=(lo,hi,step=1)=>Array.from({length:Math.round((hi-lo)/step)+1},(_,i)=>+(lo+i*step).toFixed(5));
const toggle=["On","Off"];
const fields={
 rulers:[["Outer orbit (AU)",range(1.03,1.2,.01),1.08],["Pair mass (millionths of stellar mass)",range(6,96,3),24],["Emphasize",["Mutual","Eq. 1"],"Mutual"],["Show individual Hill radii",toggle,"On"]],
 sandbox:[["Planets",range(2,10),4],["Mass per planet (Earths)",[.1,.3,1,3,5,10,20,30,50,100],5],["Star (solar masses)",range(.1,2,.1),1],["Inner orbit (AU)",range(.05,1,.05),.1],["Mutual spacing Δ",range(3,20,.1),6],["Show individual Hill radii",toggle,"On"]],
 replay:[["Phase",phases,"A"],["Step",[0],0],["View",["System","Pair"],"System"],["Show individual Hill radii",toggle,"On"],["Speed (steps/s)",[2,5,10,25,50,100],25]],
 encounters:[["Initial spacing Δ",lab.spacings,4],["Phase",phases,"A"],["Steps per orbit",[50,100],50]],
 features:[["Middle orbit (AU)",[...range(.095,.165,.001),lab.middle,Math.sqrt(lab.inner*lab.outer)].sort((x,y)=>x-y),lab.middle]]
}[kind];
const replay=kind==="replay";
get("controls").innerHTML=fields.map(([name],i)=>'<label>'+name+' <output></output><input type="range" min="0" id="s'+i+'"></label>').join("");
get("buttons").innerHTML=(replay?'<button id="play">Play</button><button id="back">Restart</button><button id="last">Final orbit</button><button id="contact">Inspect encounter</button>':'')+'<button id="reset">Restore defaults</button>';
const slider=i=>get("s"+i), value=i=>fields[i][1][+slider(i).value];
function setup(i){
 const [,opts,v]=fields[i];slider(i).max=opts.length-1;slider(i).value=opts.indexOf(v);
}
function changePhase(){
 fields[1][1]=range(0,lab.replays[value(0)].frames.length-1);setup(1);
}
let svg="",timer;
const line=(x,y,u,v,color=ink,w=1,d="")=>svg+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>';
const label=(x,y,t,anchor="middle",color=ink)=>svg+='<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color+'">'+t+'</text>';
const dot=(x,y,r,color,stroke="none",width=1.5)=>svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
const curve=(points,color,w=2.5)=>svg+='<polyline fill="none" stroke="'+color+'" stroke-width="'+w+'" points="'+points.join(" ")+'"/>';
function panel(title,h=370){
 get("panels").innerHTML+='<svg role="img" aria-label="'+title+'" viewBox="0 0 480 '+h+'" font-size="18">'+svg+'</svg>';svg="";
}
function architecture(axes,hills,show){
 const k=146/axes.at(-1);
 dot(240,164,7,"#e3a124");
 axes.forEach((a,i)=>{
  const t=i*2.4+.45,x=240+a*k*Math.cos(t), y=164-a*k*Math.sin(t);
  dot(240,164,a*k,"none",colors[i%3]);
  if(show)dot(x,y,k*hills[i],"#ffc34d60","#955000",1.8);
  dot(x,y,show?1.4:3,colors[i%3]);
 });
 label(240,349,"Outer radius "+axes.at(-1).toPrecision(4)+" AU");
 if(kind==="features"){panel("Circular orbits viewed from above");return}
 const radius=hills.at(-1), zoom=Math.max(2,Math.floor(50/(radius*k))), size=radius*k*zoom;
 line(25,369,455,369,"#cbd9e2");
 if(show){
   dot(84,435,size,"#ffc34d60","#955000",2);
   line(84,435,84+size,435,ink,2);
   label(157,410,"Outer planet · "+zoom+"× detail","start");
   label(157,442,"Hill radius = "+radius.toPrecision(4)+" AU","start");
   label(157,474,"Line runs from center to edge.","start");
 }else{
   label(157,427,"Hill radii hidden","start");
   label(157,458,"The orbits have not changed.","start");
 }
 dot(84,435,4,colors[(axes.length-1)%3]);
 panel("Circular orbits and outer planet detail",505);
}
function draw(){
 get("panels").innerHTML="";
 const [a,b,c,d,e,f]=fields.map(([,opts],i)=>{
  const input=slider(i),v=opts[input.value],display=typeof v==="number"?+v.toFixed(7):v;
  input.previousElementSibling.textContent=display;input.setAttribute("aria-valuetext",display);return v;
 });
 if(kind==="rulers"){
  architecture([1,a],[1,a].map(r=>r*Math.cbrt(b/6e6)),d==="On");
    const gap=a-1, mutual=(1+a)/2*Math.cbrt(b/3e6), paper=Math.cbrt(b/1e6);
    line(80,40,80+1800*gap,40,ink,2);
    dot(80,40,6,ink);dot(80+1800*gap,40,6,ink);
    label(70,46,"Orbits","end");
    [mutual,paper].forEach((radius,i)=>{
      const y=104+i*63, end=80+1800*radius, color=i?rust:teal, name=i?"Eq. 1":"Mutual";
      label(70,y+6,name,"end");line(80,y,end,y,color,c===name?6:2);
      for(const x of [80,end])line(x,y-9,x,y+9,color,2);
      label(end+12,y+6,radius.toFixed(4)+" AU","start");
    });
    line(80,205,440,205);
    for(let i=0;i<=4;i++){line(80+i*90,205,80+i*90,211);label(80+i*90,231,(1+i*.05).toFixed(2))}
    label(260,261,"Distance from star (AU)");
    get("key").textContent="Each colored segment spans one radius. The thicker segment marks your choice.";
    get("readout").innerHTML="The "+gap.toFixed(2)+" AU gap spans <b>"+(gap/mutual).toFixed(2)+" mutual Hill radii</b> or <b>"+(gap/paper).toFixed(2)+" Eq. 1 radii</b>.";
  panel("One gap in two units",275);
  get("key").textContent+=" Equal planet masses. The amber disks are centered on the planets. Only the detail below the orbits is magnified.";
 }else if(kind==="sandbox"){
  const mu=b*3.003e-6/c, beta=e*Math.cbrt(2*mu/3)/2;
  if(beta>=1){
    get("key").textContent="";get("readout").textContent="No finite outer orbit. Reduce spacing or mass.";return;
  }
  const q=(1+beta)/(1-beta), axes=range(0,a-1).map(i=>d*q**i);
  architecture(axes,axes.map(r=>r*Math.cbrt(mu/3)),f==="On");
  label(240,38,"Adjacent spacing in mutual Hill radii");
  const x=t=>45+(t-3)*23;
  line(x(3),104,x(20),104);line(x(limit),59,x(limit),125,purple,3,"5 4");
  dot(x(e),104,8,teal);
  for(const t of [3,5,10,15,20])label(x(t),149,t);
  label(240,190,"Two-planet reference at Δ = 3.464","middle",purple);
  label(240,246,"Orbital radii (AU, log scale)");
  line(45,284,436,284);
  axes.forEach((r,i)=>dot(45+391*i/(a-1),284,6,colors[i%3]));
  label(45,324,d,"start");label(436,324,axes.at(-1).toPrecision(4),"end");
  panel("Spacing and radial extent");
  get("key").textContent="The isolated pair criterion "+(e>limit?"is satisfied to leading order":"is inconclusive")+". "+(a>2?"It cannot certify a chain of planets.":"")+" The amber disks show individual Hill radii. The detail follows the outer planet.";
  get("readout").innerHTML="<b>Period ratio "+(q**1.5).toPrecision(5)+"</b> · radial span "+(axes.at(-1)-d).toPrecision(4)+" AU<br>Orbital radii in AU — "+axes.map(v=>v.toPrecision(4)).join(", ");
 }else if(kind==="features"){
  const {inner:l,outer:r}=lab, pivot=Math.sqrt(l*r), g=a/l-1,h=r/a-1;
  architecture([l,a,r],[0,0,0],false);
  const x=v=>55+385*(v-l)/(r-l),y=v=>300-290*v;
  label(50,28,"Fractional gap","start");
  for(const t of [0,.2,.4,.6,.8]){line(55,y(t),440,y(t),"#d3dfe5");label(46,y(t)+6,t,"end")}
  for(const t of [.10,.12,.14,.16])label(x(t),326,t.toFixed(2));
  label(240,358,"Middle semimajor axis (AU)");
  line(x(pivot),42,x(pivot),300,purple,2,"5 5");line(x(a),42,x(a),300);
  curve(range(0,100).map(i=>{const t=l+(r-l)*i/100;return [x(t),y(t/l-1)]}),teal);
  curve(range(0,100).map(i=>{const t=l+(r-l)*i/100;return [x(t),y(r/t-1)]}),rust);
  dot(x(a),y(g),6,teal);dot(x(a),y(h),6,rust);
  panel("Crossing features as the middle orbit moves");
  get("key").textContent="Rising teal line · 1–2. Falling orange curve · 2–3. Purple dashes mark equal fractional gaps.";
  const tie=a===pivot;
  get("readout").innerHTML="<b>EMcrossnear</b> "+Math.min(g,h).toFixed(5)+" ("+(tie?"tie":g<h?"1–2":"2–3")+") · <b>EMcrossfar</b> "+Math.max(g,h).toFixed(5)+" ("+(tie?"tie":g<h?"2–3":"1–2")+")<br>Physical gaps "+(a-l).toFixed(5)+" and "+(r-a).toFixed(5)+" AU.";
 }else if(replay){
  const {frames,pair:[i,j],hill}=lab.replays[a],row=frames[b],last=frames.length-1;
  const pair=c==="Pair",cx=pair?(row[1+2*i]+row[1+2*j])/2:0,cy=pair?(row[2+2*i]+row[2+2*j])/2:0;
  const scale=145/(pair?Math.max(3*(hill[i]+hill[j]),row[7]*(hill[i]+hill[j])*.7):.124);
  const X=(r,n)=>240+(r[1+2*n]-cx)*scale,Y=(r,n)=>165-(r[2+2*n]-cy)*scale;
  if(!pair)dot(240,165,7,"#e3a124");
  for(const n of pair?[i,j]:[0,1,2]){
   curve(frames.slice(Math.max(0,b-32),b+1).map(r=>[X(r,n),Y(r,n)]),colors[n],1.7);
   if(d==="On")dot(X(row,n),Y(row,n),hill[n]*scale,"#ffc34d60","#955000",2);
   dot(X(row,n),Y(row,n),d==="On"&&!pair?1.4:4,colors[n]);label(X(row,n)+12,Y(row,n)-5,n+1);
  }
  label(240,353,(pair?"Pair center":"Star")+" · view width "+(480/scale).toPrecision(3)+" AU");
  panel("Positions and recent tracks");
  const lo=Math.max(0,b-50),hi=Math.min(last,lo+50),start=hi-50,chunk=frames.slice(start,hi+1);
  const peak=Math.ceil(Math.max(...chunk.map(r=>r[7]))),x=t=>60+380*(t-start)/50,y=v=>291-224*v/peak;
  label(60,31,"Separation / sum of Hill radii","start");
  line(60,291,440,291);line(60,67,60,291);label(49,73,peak,"end");
  line(60,y(1),440,y(1),rust,2,"5 3");label(49,y(1)+5,1,"end",rust);
  curve(chunk.map((r,n)=>[x(n+start),y(r[7])]),teal);
  line(x(b),57,x(b),291);dot(x(b),y(row[7]),6,ink);
  for(const n of [start,start+25,hi])label(x(n),320,frames[n][0].toFixed(2));
  label(240,357,"Elapsed inner orbits");
  panel("One orbit of separation for the encounter pair");
  get("key").textContent="Initial longitudes "+lab.phases[a].join("°, ")+"°. The dashed line marks first contact of the detection circles. Choose Inspect encounter to see the two amber disks overlap. Hiding them leaves the detection rule unchanged.";
  get("readout").innerHTML="<b>Planets "+(i+1)+"–"+(j+1)+" · "+row[0].toFixed(2)+" inner orbits</b> · D = "+row[7].toFixed(3)+(b===last?" · Encounter":"");
 }else{
    const x=d=>70+(d-2.85)*119, y=t=>25+280*Math.log(3200/t)/Math.log(640);
    label(65,19,"Elapsed inner orbits","start");
    for(const t of [10,100,1000,lab.horizon]){
      label(59,y(t)+6,t,"end");line(65,y(t),465,y(t),t===lab.horizon?teal:"#d3dfe5",1,"5 3");
    }
    for(const d of [3,3.4,3.8,4.2,4.5,5,5.5,6])label(x(d),328,d);
    line(65,305,465,305);line(65,25,65,305);
    label(265,356,"Initial mutual Hill spacing Δ");
    line(x(2*Math.sqrt(3)),25,x(2*Math.sqrt(3)),305,"#7545ad",2,"4 4");
    const match=r=>r.delta===a && r.phase===b;
    const records=c===50?lab.survey:lab.checks;for(const r of records){
      if(r.status==="failed")continue;
      const u=x(r.delta+.036*(phases.indexOf(r.phase)-1.5)),v=y(r.end);
      if(r.status==="encounter")dot(u,v,4,rust);
      else svg+='<path transform="translate('+u+' '+v+')" d="M0 -5 L-4 3 H4 Z" stroke="'+teal+'" fill="white" stroke-width="1.6"/>';
      if(match(r))svg+='<circle cx="'+u+'" cy="'+v+'" r="10" stroke="'+ink+'" stroke-width="2" fill="none"/>';
    }
    const desc=r=>r.status==="failed"?"integration failed":r.status==="encounter"?"planets "+r.pair+" at "+r.end.toFixed(2)+" orbits":"no encounter through "+lab.horizon+" orbits (t_max reached)";
    const check=lab.checks.find(match);
    get("readout").innerHTML="<b>Δ = "+a+", phase "+b+"</b> ("+lab.phases[b].join("°, ")+"°)<br>50 steps/orbit — "+desc(lab.survey.find(match))+(check?"<br>100 steps/orbit — "+desc(check):"");
    get("key").textContent="Orange dots mark encounters. Open triangles mean t_max reached without an encounter. The purple line gives the two-planet limit. Small horizontal offsets separate phases A–D. Failed runs omitted — "+records.filter(r=>r.status==="failed").length+".";
    panel("Time to first encounter");
    const rows=records.filter(r=>r.delta===a), count=rows.filter(r=>r.status==="encounter").length;
    get("readout").innerHTML+="<br><b>"+count+" of "+rows.length+" phases encountered at "+c+" steps/orbit.</b>";
    if(check){
      const changes=lab.checks.filter(r=>r.delta===a && r.status!==lab.survey.find(s=>s.delta===a&&s.phase===r.phase).status);
      get("readout").innerHTML+="<br>Changed outcomes when doubling resolution — "+(changes.map(r=>r.phase).join(", ")||"none");
    }
 }
}
function stop(){clearInterval(timer);timer=null;if(replay)get("play").textContent="Play"}
function reset(){
 stop();fields.forEach((_,i)=>setup(i));
 if(replay)changePhase();draw();
}
get("controls").oninput=event=>{
 if(replay){
  if(event.target===slider(0)){stop();changePhase()}
  if(event.target===slider(1))stop();
  if(event.target===slider(4)&&timer){stop();get("play").click()}
 }
 if(kind==="encounters" && event.target===slider(2)){
   const old=value(0),choices=value(2)===50?lab.spacings:[...new Set(lab.checks.map(r=>r.delta))];
   fields[0][1]=choices;setup(0);if(choices.includes(old))slider(0).value=choices.indexOf(old);
 }
 draw();
};
if(replay){
 get("contact").onclick=()=>{stop();slider(1).value=slider(1).max;slider(2).value=1;slider(3).value=0;draw()};
 get("back").onclick=()=>{stop();slider(1).value=0;draw()};
 get("last").onclick=()=>{stop();slider(1).value=+slider(1).max-50;draw()};
 get("play").onclick=()=>{
   if(timer){stop();return}
   if(slider(1).value===slider(1).max)slider(1).value=0;
   get("play").textContent="Pause";
   timer=setInterval(()=>{slider(1).stepUp();draw();if(slider(1).value===slider(1).max)stop()},1000/value(4));
 };
}
get("reset").onclick=()=>{if(kind==="encounters")fields[0][1]=lab.spacings;reset()};
if(kind==="features"){
 const equal=document.createElement("button");equal.textContent="Equal gaps in fractional units";
 equal.onclick=()=>{slider(0).value=fields[0][1].indexOf(Math.sqrt(lab.inner*lab.outer));draw()};
 get("buttons").append(equal);
}
reset();
if(window.parent!==window)new ResizeObserver(()=>window.parent.postMessage({kind:"scaling-height",height:document.querySelector("main").offsetHeight+12},"*")).observe(document.querySelector("main"));
