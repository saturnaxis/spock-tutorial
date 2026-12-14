const $=id=>document.getElementById(id);
const colors=["#006b70","#bd491b","#7444b7"], dash=["","8 5","9 4 2 4"];
const text=(x,y,t,a="middle")=>`<text x="${x}" y="${y}" fill="#173349" font-size="15" text-anchor="${a}">${t}</text>`;
const line=(points,color="#c9d4db",width=1,d="")=>`<polyline fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${d}" points="${points.map(p=>p.join(",")).join(" ")}"/>`;
const svg=(content,w,h)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab.title}">${content}</svg>`;
function button(label,action){
  const b=document.createElement("button"); b.textContent=label;b.onclick=action;$("buttons").append(b);
}
if(lab.track){
  $("controls").innerHTML='<label>Elapsed time <output id="date"></output><input type="range" min="0" max="125" value="25" id="day"></label>';
  function motion(j){
    $("day").value=j;
    const row=lab.track[j], date=row[0].toFixed(1)+" days";
    $("date").value=date;$("day").setAttribute("aria-valuetext",date);
    const x=v=>212+900*v, y=v=>180-900*v;
    let g="",info=[];
    for(const t of [-.15,-.1,-.05,0,.05,.1,.15]){
      g+=line([[x(t),13],[x(t),347]])+line([[46,y(t)],[378,y(t)]])+text(x(t),366,t)+text(42,y(t)+5,t,"end");
    }
    g+=text(212,391,"Star-centered x (AU)")+'<text transform="translate(15,180) rotate(-90)" text-anchor="middle" font-size="15" fill="#173349">y (AU)</text>';
    for(let i=0;i<3;i++){
      const a=1+i*2,b=a+1;
      g+=line(lab.track.map(p=>[x(p[a]),y(p[b])]),colors[i],2.1,dash[i]);
      const markers=['<circle r="6"/>','<rect x="-6" y="-6" width="12" height="12"/>','<polygon points="0,-8 -7,6 7,6"/>'];
      g+=`<g transform="translate(${x(row[a])},${y(row[b])})" fill="${colors[i]}">${markers[i]}</g>`;
      info.push("P"+(i+1)+" · "+Math.hypot(row[a],row[b]).toFixed(5)+" AU");
    }
    $("panels").innerHTML=svg(g+'<circle cx="212" cy="180" r="6" fill="#edac25" stroke="#795719"/>',392,403);
    $("key").textContent="Star in gold · P1 circle · P2 square · P3 triangle. One snapshot every 0.4 days.";
    $("readout").textContent=info.join("   /   ");
  }
  $("day").oninput=e=>motion(+e.target.value);
  for(const j of [0,25,50,125])button("Day "+j*.4,()=>motion(j));
  button("Restore defaults",()=>motion(25));motion(25);
}else{
  function accuracy(s){
    let g="";
    const x=v=>65+344*Math.log10(v/2)/3,y=v=>27+88*(-Math.log10(v)-7);
    for(const t of [2,10,100,1000,2000])g+=text(x(t),319,t===1000?"1k":t===2000?"2k":t);
    for(let i=7;i<=10;i++)g+=text(58,y(10**-i)+5,"1e-"+i,"end")+line([[65,y(10**-i)],[409,y(10**-i)]]);
    g+=text(235,346,"Elapsed inner orbits")+text(230,17,"Peak relative energy error");
    [25,50,100].forEach((r,i)=>{
      let pts=[],last;
      for(const [t,e] of lab.curves[r].peaks){
        if(last)pts.push([x(t),y(last)]);
        pts.push([x(t),y(e)]);last=e;
      }
      g+=line(pts,colors[i],r===s?4:1.6,dash[i]);
    });
    const c=lab.curves[s];
    const X=f=>65+344*Math.log(f/.008)/Math.log(.05/.008);
    const Y=e=>27+132*(-Math.log10(e)-7);
    const anchor=lab.curves[25].peaks.at(-1)[1];
    let h=text(230,17,"Peak error at 2,000 orbits")+text(230,346,"Timestep fraction Δt / P₁");
    for(let i=7;i<=9;i++)h+=text(58,Y(10**-i)+5,"1e-"+i,"end")+line([[65,Y(10**-i)],[409,Y(10**-i)]]);
    for(const f of [.01,.02,.04])h+=text(X(f),319,f);
    h+=line([.008,.05].map(f=>[X(f),Y(anchor*(f/.04)**2)]),"#414959",2,"7 4");
    h+=line([[76,50],[110,50]],"#414959",2,"7 4")+text(118,55,"Slope 2","start");
    const shapes=['<circle r="6"/>','<rect x="-6" y="-6" width="12" height="12"/>','<polygon points="0,-8 -7,6 7,6"/>'];
    [25,50,100].forEach((r,i)=>{
      const peak=lab.curves[r].peaks.at(-1)[1];
      h+=`<g transform="translate(${X(1/r)},${Y(peak)}) scale(${r===s?1.4:1})" fill="${colors[i]}" stroke="${r===s?"#173349":"white"}">${shapes[i]}</g>`;
    });
    $("panels").innerHTML=svg(g,436,358)+svg(h,436,358).replace("Resolution and energy conservation","Peak error versus timestep");

    $("key").textContent="25 solid / circle · 50 dashed / square · 100 dash-dot / triangle. The selected point is outlined. The slope-2 line uses the 25-step peak as its reference.";
    $("readout").innerHTML="<b>"+s+" steps/orbit</b> · "+(2000*s).toLocaleString("en-US")+" updates · peak error "+c.peaks.at(-1)[1].toExponential(2)+" · maximum eccentricity difference from 100 steps/orbit: "+c.difference.toExponential(2);
    document.querySelectorAll("button[data-value]").forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.value)===s));
  }
  for(const s of [25,50,100]){button(s+" steps/orbit",()=>accuracy(s));$("buttons").lastChild.dataset.value=s}
  button("Restore defaults",()=>accuracy(25));accuracy(25);
}
if(window.parent!==window)new ResizeObserver(()=>window.parent.postMessage({kind:"scaling-height",height:document.querySelector("main").offsetHeight+12},"*")).observe(document.querySelector("main"));
