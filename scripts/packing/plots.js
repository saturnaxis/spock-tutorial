const rulers = LAB_KIND === "rulers";
const get = id => document.getElementById(id);
const phases = Object.keys(lab.phases);
const fields = rulers ? [
  ["Outer orbit (AU)",Array.from({length:18},(_,i)=>(103+i)/100),1.08],
  ["Total mass (millionths of stellar mass)",Array.from({length:31},(_,i)=>3*(i+2)),24],
  ["Emphasize",["Mutual","Eq. 1"],"Mutual"]
] : [["Initial spacing Δ",lab.spacings,4],["Phase",phases,"A"]];
get("controls").innerHTML = fields.map(([name,values],i)=>'<label>'+name+' <output></output><input type="range" min="0" max="'+(values.length-1)+'" id="s'+i+'"></label>').join("");
get("buttons").innerHTML = "<button>Restore defaults</button>";
const teal="#006b70", rust="#bf450d", ink="#173349";
function draw(){
  const [a,b,c]=fields.map(([,options],i)=>{
    const input=get("s"+i), v=options[input.value];
    input.previousElementSibling.textContent=v;
    input.setAttribute("aria-valuetext",v);
    return v;
  });
  let svg="";
  const line=(x,y,u,v,color=ink,w=1,d="")=>svg+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>';
  const label=(x,y,t,anchor="middle")=>svg+='<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+ink+'">'+t+'</text>';
  const dot=(x,y,r,color)=>svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
  if(rulers){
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
    for(const r of lab.survey){
      if(r.status==="failed")continue;
      const u=x(r.delta+.036*(phases.indexOf(r.phase)-1.5)),v=y(r.end);
      if(r.status==="encounter")dot(u,v,4,rust);
      else svg+='<path transform="translate('+u+' '+v+')" d="M0 -5 L-4 3 H4 Z" stroke="'+teal+'" fill="white" stroke-width="1.6"/>';
      if(match(r))svg+='<circle cx="'+u+'" cy="'+v+'" r="10" stroke="'+ink+'" stroke-width="2" fill="none"/>';
    }
    const desc=r=>r.status==="failed"?"integration failed":r.status==="encounter"?"planets "+r.pair+" at "+r.end.toFixed(2)+" orbits":"no encounter through "+lab.horizon+" orbits (t_max reached)";
    const check=lab.checks.find(match);
    get("readout").innerHTML="<b>Δ = "+a+", phase "+b+"</b> ("+lab.phases[b].join("°, ")+"°)<br>50 steps/orbit — "+desc(lab.survey.find(match))+(check?"<br>100 steps/orbit — "+desc(check):"");
    get("key").textContent="Orange dots mark encounters. Open triangles mean t_max reached without an encounter. The purple line gives the two-planet limit. Small horizontal offsets separate phases A–D. Failed runs omitted — "+lab.survey.filter(r=>r.status==="failed").length+".";
  }
  get("panels").innerHTML='<svg role="img" aria-label="'+document.title+'" viewBox="0 0 480 '+(rulers?275:370)+'" font-size="17">'+svg+'</svg>';
}
function reset(){fields.forEach(([,values,v],i)=>get("s"+i).value=values.indexOf(v));draw()}
get("controls").oninput=draw;
get("buttons").firstChild.onclick=reset;
reset();
if(window.parent!==window)new ResizeObserver(()=>window.parent.postMessage({kind:"scaling-height",height:document.querySelector("main").offsetHeight+12},"*")).observe(document.querySelector("main"));
