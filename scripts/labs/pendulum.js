const $=id=>document.getElementById(id), tau=2*Math.PI, dt=tau/800;
const teal='#006967',ink='#19384c',orange='#b34c0d',purple='#6240a0',grid='#cddce4';
let track,launch,lo,hi,frame=null;
function trajectory(u){
 const result=[];
 let q=0,v=u;
 for(let i=0;i<=2400;i++){
  if(u===2){q=4*Math.atan(Math.exp(i*dt))-Math.PI;v=2/Math.cosh(i*dt)}
  result.push([q,v]);
  const a=-Math.sin(q),b=-Math.sin(q+dt*v/2),c=-Math.sin(q+dt*(v+dt*a/2)/2),d=-Math.sin(q+dt*(v+dt*b/2));
  q+=dt*(6*v+dt*(a+b+c))/6;
  v+=dt*(a+2*b+2*c+d)/6;
 }
 return result;
}
const svg=(w,h,title,body)=>`<svg role="img" aria-label="${title}" viewBox="0 0 ${w} ${h}" font-size="15" fill="${ink}">${body}</svg>`;
const text=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
const line=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${grid}"/>`;
const dot=id=>`<circle id="${id}" r="6" fill="${purple}" stroke="white" stroke-width="1.5"/>`;
const path=(d,color,dash='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-dasharray="${dash}"/>`;
const wrap=q=>Math.atan2(Math.sin(q),Math.cos(q));
const px=q=>185+138*q/Math.PI, py=v=>126-30*v;
const tx=t=>57+414*t/3,ty=t=>157-121*(t-lo)/(hi-lo);
function setup(){
 launch=+$('speed').value;track=trajectory(launch);
 $('speedVal').textContent=launch.toFixed(2);
 $('status').textContent=(launch===0?'At rest':launch<2?'Libration':launch===2?'Separatrix':'Circulation')+' · h = '+(launch**2/2).toFixed(3);
 for(const b of document.querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',Number(b.dataset.v)===launch);
 $('rod').innerHTML=svg(270,242,'Rigid pendulum',text(135,20,'Pendulum angle ψ')+
 '<circle cx="135" cy="128" r="84" stroke="#b9cbd4" fill="none" stroke-dasharray="4 4"/>'+line(135,44,135,212)+
 '<g id="arm"><path d="M135 128V212" stroke="#006967" stroke-width="4"/><circle cx="135" cy="212" r="10" fill="#6240a0"/></g><circle cx="135" cy="128" r="5"/>'+text(135,236,'Stable center · 0°'));
 let s=text(185,19,'Scaled momentum v');
 for(const v of [-2,-1,0,1,2])s+=line(47,py(v),323,py(v))+text(26,py(v)+5,v);
 for(const a of [-180,-90,0,90,180])s+=line(px(a*tau/360),36,px(a*tau/360),216)+text(px(a*tau/360),234,a+'°');
 for(const sign of [-1,1])s+=path(Array.from({length:201},(_,j)=>{
  const a=(j/200-.5)*tau;return (j?'L':'M')+px(a)+' '+py(sign*2*Math.cos(a/2))
 }).join(''),orange,'5 4');
 let last=0,curve='';
 track.forEach(([q,v],i)=>{
  const a=wrap(q);curve+=(!i||Math.abs(a-last)>Math.PI?'M':'L')+px(a).toFixed(2)+' '+py(v).toFixed(2);last=a;
 });
 $('phase').innerHTML=svg(360,264,'Phase portrait of the resonant angle and momentum',s+path(curve,teal)+dot('state')+text(185,256,'Wrapped angle ψ'));
 const turns=track.map(([q])=>q/tau);
 lo=-.5;hi=Math.ceil(2*Math.max(.5,...turns))/2;
 let h=text(260,20,'Continuous angle (turns)');
 for(let j=0;j<5;j++){
  const a=lo+(hi-lo)*j/4;h+=line(57,ty(a),471,ty(a))+text(29,ty(a)+5,+a.toFixed(2));
 }
 for(let j=0;j<=3;j++)h+=line(tx(j),36,tx(j),157)+text(tx(j),176,j);
 function trace(fn,col,dash){return path(turns.map((v,i)=>(i?'L':'M')+tx(i/800).toFixed(2)+' '+ty(fn(v,i)).toFixed(2)).join(''),col,dash)}
 h+=trace(v=>v,teal);
 if($('harmonic').checked)h+=trace((v,i)=>launch*Math.sin(i*dt)/tau,orange,'6 4');
 $('plot').innerHTML=svg(500,205,'Unwrapped angle versus time',h+dot('point')+text(263,197,'Time / T₀'));
 show();
}
function show(){
 const i=Math.round(+$('time').value*800),[q,v]=track[i],a=wrap(q);
 $('timeVal').textContent=(i/800).toFixed(3);
 $('arm').setAttribute('transform','rotate('+(-q*360/tau)+' 135 128)');
 for(const [id,x,y] of [['state',px(a),py(v)],['point',tx(i/800),ty(q/tau)]]){
  $(id).setAttribute('cx',x);$(id).setAttribute('cy',y);
 }
 $('readout').textContent='ψ = '+(a*360/tau).toFixed(1)+'° · v = '+v.toFixed(3)+' · '+(q/tau).toFixed(3)+' turns'+($('harmonic').checked?' · Harmonic (dashed) '+(launch*Math.sin(i*dt)/tau).toFixed(3)+' turns':'');
}
function pause(){cancelAnimationFrame(frame);frame=null;$('play').textContent='Play'}
function start(u){
 pause();$('time').value=0;$('speed').value=u;setup();
}
$('play').onclick=()=>{
 if(frame!==null){pause();return}
 if(+$('time').value>=3)$('time').value=0;
 const startTime=performance.now()-4000*Number($('time').value);
 $('play').textContent='Pause';
 function tick(t){
  const u=Math.min(3,(t-startTime)/4000);
  $('time').value=u;show();
  if(u<3)frame=requestAnimationFrame(tick);else pause();
 }
 frame=requestAnimationFrame(tick);
};
$('time').oninput=()=>{pause();show()};
$('speed').oninput=()=>start($('speed').value);
$('harmonic').onchange=setup;
$('reset').onclick=()=>{$('harmonic').checked=false;start(1.95)};
for(const b of document.querySelectorAll('[data-v]'))b.onclick=()=>start(b.dataset.v);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
setup();
