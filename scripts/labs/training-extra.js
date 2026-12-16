(() => {
 const mode=location.search.slice(1);
 const titles={cost:'12.1 · The cost of a mistake',leaf:'12.2 · Update one leaf',compare:'12.5 · Four predictions'};
 if(!titles[mode])return;
 const $=id=>document.getElementById(id), teal='#006967', rust='#ae4709', violet='#60469a';
 document.querySelector('h2').textContent=titles[mode];
 const fmt=x=>x.toFixed(3), sign=x=>(x>0?'+':'')+fmt(x);
 const scoreLoss=(p,y)=>y?-Math.log(p):-Math.log1p(-p);
 const range=(id,title,a,b,d,v)=>'<label>'+title+'<output id="'+id+'Out"></output><input type="range" id="'+id+'" min="'+a+'" max="'+b+'" step="'+d+'" value="'+v+'"></label>';
 const menu=(label,opts)=>'<label>'+label+'<select id="choice">'+opts.map(t=>'<option>'+t+'</option>').join('')+'</select></label>';
 const controls=$('controls');
 function action(title,fn){
   const b=document.createElement('button');b.textContent=title;b.onclick=()=>{fn();draw()};$('buttons').append(b);
 }
 function reset(){
   $('buttons').replaceChildren();
   if(mode==='cost'){
     controls.innerHTML=menu('Observed outcome',['Encounter','Survival'])+range('score','Survival score',.001,.999,.000001,.9);
     action('f73-0',()=>{$('score').value=training.predictions[training.ids.indexOf('f73-0')][3];$('choice').selectedIndex=0});
     action('Even odds',()=>{$('score').value=.5});
     action('Confident survival',()=>{$('score').value=.9});
   }else if(mode==='leaf'){
     controls.innerHTML=range('s','Survivors',0,12,1,3)+range('e','Encounters',0,12,1,1)+range('p','Initial score',.05,.95,.05,.5)+range('penalty','Penalty λ',0,5,.25,1)+range('eta','Learning rate η',0,1,.05,.3);
     action('Balanced leaf',()=>{$('s').value=$('e').value=2;$('p').value=.5});
     action('Full step',()=>{$('eta').value=1});
   }else{
     controls.innerHTML=menu('Development system',training.ids);
     $('choice').value='f73-0';
     for(const id of ['f73-0','f73-1'])action(id,()=>{$('choice').value=id});
     action('Next system',()=>{$('choice').selectedIndex=($('choice').selectedIndex+1)%training.ids.length});
   }
   draw();
 }
 const text=(x,y,t,anchor='middle',color='#19384c')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}">${t}</text>`;
 const line=(x,y,X,Y,color='#d6e1e7',dash='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" stroke-dasharray="${dash}"/>`;
 const dot=(x,y,col)=>`<circle cx="${x}" cy="${y}" r="5" fill="${col}" stroke="white"/>`;
 function chart(a,b,lo,hi,label,vertical,series,points){
   const x=t=>62+322*(t-a)/(b-a), y=t=>218-184*(t-lo)/(hi-lo);
   let svg=text(222,19,vertical)+text(222,270,label);
   for(let i=0;i<=4;i++){
     const u=a+(b-a)*i/4,v=lo+(hi-lo)*i/4;
     svg+=line(62,y(v),384,y(v))+text(55,y(v)+5,Number(v.toPrecision(3)),'end')+text(x(u),241,Number(u.toPrecision(3)));
   }
   svg+=line(62,y(0),384,y(0),'#506979');
   for(const [fn,col,dash] of series){
     const path=Array.from({length:501},(_,j)=>{const t=a+(b-a)*j/500;return x(t)+','+y(fn(t))});
     svg+='<polyline fill="none" stroke="'+col+'" stroke-width="2.6" stroke-dasharray="'+dash+'" points="'+path.join(' ')+'"/>';
   }
   for(const [u,v,col,square] of points){
     svg+=line(x(u),218,x(u),y(v),col,'4 3');
     svg+=square?`<rect x="${x(u)-7}" y="${y(v)-7}" width="14" height="14" fill="${col}"/>`:dot(x(u),y(v),col);
   }
   return svg;
 }
 function draw(){
   let svg='',legend='',read='';
   const values={};
   for(const el of controls.querySelectorAll('input')){
     values[el.id]=Number(el.value);
     $(el.id+'Out').textContent=el.id==='score'?values[el.id].toFixed(4):el.value;
   }
   if(mode==='cost'){
     const p=values.score, y=$('choice').selectedIndex, L=scoreLoss(p,y);
     legend='Survival (solid) · Encounter (dashed)';
     svg=chart(0,1,0,7,'Survival score','Log loss',[[u=>-Math.log(Math.max(.001,u)),teal,''],[u=>-Math.log(Math.max(.001,1-u)),rust,'6 4']],[[p,L,violet]]);
     read='Probability of the observed outcome '+(y?p:1-p).toFixed(4)+' · Log loss '+fmt(L)+'.';
   }else if(mode==='leaf'){
     const {s,e,p,penalty,eta}=values, n=s+e;
     if(!n){read='Add at least one system to calculate a correction.'}
     else{
       const G=n*p-s,H=n*p*(1-p),w=-G/(H+penalty),step=eta*w,Q=u=>G*u+.5*(H+penalty)*u*u;
       const after=1/(1+Math.exp(-step)*(1-p)/p), pad=.45*Math.max(.5,1.35*Math.abs(w));
       const a=Math.min(0,w)-pad,b=Math.max(0,w)+pad,top=Math.max(Q(a),Q(b)),bottom=Q(w),margin=.09*(top-bottom);
       svg=chart(a,b,bottom-margin,top+margin,'Change in log odds','Quadratic loss change',[[Q,teal,'']],[[w,Q(w),violet,true],[step,Q(step),rust]]);
       legend='<span style="color:'+violet+'">■ Minimum</span><span style="color:'+rust+'">● Applied step</span>';
       read='G = '+fmt(G)+' · H = '+fmt(H)+' · Optimum '+sign(w)+' · Step '+sign(step)+' · Survival score '+fmt(p)+' → '+fmt(after)+'.';
     }
   }else{
     const i=$('choice').selectedIndex,y=training.labels[i],pred=training.predictions[i];
     legend=training.ids[i]+' · Observed '+(y?'survival':'encounter');
     svg=text(302,22,'Score')+text(372,22,'Loss');
     pred.forEach((p,j)=>{
       const h=49+43*j;
       svg+=text(5,h+5,training.names[j],'start')+`<rect x="101" y="${h-10}" width="162" height="20" fill="#edf2f6"/><rect x="101" y="${h-10}" width="${162*p}" height="20" fill="${j<2?'#526e83':teal}"/>`+text(302,h+5,fmt(p))+text(372,h+5,fmt(scoreLoss(p,y)));
     });
     svg+=line(182,29,182,199,violet,'4 3')+text(101,218,'0')+text(182,218,'0.5')+text(263,218,'1')+text(182,245,'Survival score');
     read='At 0.5, '+pred.filter(p=>Number(p>=.5)===y).length+' of 4 predictions match the outcome. The dashed line marks the decision threshold.';
   }
   $('legend').innerHTML=legend;
   $('graph').innerHTML=svg?'<svg viewBox="0 0 410 282" font-size="15" role="img" aria-label="'+titles[mode]+'">'+svg+'</svg>':'';
   $('readout').textContent=read;
 }
 controls.oninput=controls.onchange=draw;
 $('reset').onclick=reset;reset();
})();
