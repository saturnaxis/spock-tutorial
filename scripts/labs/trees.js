const $=id=>document.getElementById(id),mode=location.search.slice(1);
const {fields,ids,X,y}=data;
const teal='#006b70', rust='#b74413', purple='#7144ad', ink='#19374a', gray='#8b9ca6';
const layouts={
 split:['11.1 · Move the first cut',['field','Feature',fields,0],['rank','Cut after rank',1,8,1,6]],
 path:['11.2 · Follow a decision',['system','System',ids,3],['priority','Tie priority',fields,0],['depth','Max depth',0,2,1,2]],
 validation:['11.3 · Fit and hold out',['depth','Max depth',0,3,1,2],['minimum','Min. per leaf',1,4,1,1],['threshold','Threshold',.1,.9,.1,.5]]
};
const [title,...options]=layouts[mode];
document.querySelector('h2').textContent=title;
$('controls').classList.toggle('three',options.length===3);
for(const [id,label,a,b,step,value] of options){
 const control=Array.isArray(a)?'<select id="'+id+'">'+a.map((v,i)=>'<option value="'+i+'" '+(i===b?'selected':'')+'>'+v+'</option>').join('')+'</select>':
 '<output for="'+id+'"></output><input aria-label="'+label+'" type="range" id="'+id+'" min="'+a+'" max="'+b+'" step="'+step+'" value="'+value+'">';
 $('controls').insertAdjacentHTML('beforeend','<label>'+label+control+'</label>');
}
function preset(label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{fn();draw()};$('buttons').append(b);
}
const txt=(x,y,s,c=ink,size=14,anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+s+'</text>';
const line=(a,b,x,y,c=gray,w=1)=>'<line x1="'+a+'" y1="'+b+'" x2="'+x+'" y2="'+y+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const rect=(x,y,w,h,c,border='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+border+'" stroke-width="1.6"/>';
const circle=(x,y,r,c,s='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="2"/>';
const marker=(x,y,label)=>label?circle(x,y,5.2,teal):line(x-5,y-5,x+5,y+5,rust,2.8)+line(x-5,y+5,x+5,y-5,rust,2.8);
const svg=(w,h,g,title)=>'<svg role="img" aria-label="'+title+'" viewBox="0 0 '+w+' '+h+'">'+g+'</svg>';
const sum=a=>a.reduce((v,i)=>v+y[i],0);
const outcome=v=>v?'Survive':'Encounter';
function split(){
 const field=fields[+$('field').value],rank=+$('rank').value,all=data.splits[field],node=all[rank-1];
 const order=[...ids].sort((a,b)=>X[a][field]-X[b][field]);
 const pos=i=>22+i*42;
 let g=txt(9,19,'System ID by increasing '+field,ink,14,'start');
 g+=rect(1,29,rank*42,58,'#f1edf9')+line(pos(rank)-21,25,pos(rank)-21,91,purple,2.5);
 order.forEach((id,i)=>g+=marker(pos(i),50,y[id])+txt(pos(i),77,id.slice(-2)));
 g+=txt(9,114,'Gini gain',ink,14,'start');
 all.forEach((s,i)=>{
    const x=pos(i)+21,h=Math.max(1,s.gain*790),col=i===rank-1?purple:teal;
    g+=rect(x-13,233-h,26,h,col)+txt(x,226-h,s.gain.toFixed(3),col,12)+txt(x,251,i+1,col);
 });
 g+=line(20,234,362,234)+txt(190,276,'Cut after rank');
 $('charts').innerHTML='<article>'+svg(380,285,g,'Sorted observations and gains at eight cuts')+'</article>';
 $('details').innerHTML=['left','right'].map((side,j)=>{
    const a=node[side],n=sum(a),p=n/a.length;
    return '<article>'+(j?'Right · &gt; ':'Left · ≤ ')+node.cut.toFixed(5)+'<strong>'+n+'/'+a.length+' survive</strong>Gini '+(2*p*(1-p)).toFixed(4)+'</article>';
 }).join('');
 $('readout').textContent='Gini gain '+node.gain.toFixed(4)+' · Weighted impurity '+(4/9-node.gain).toFixed(4);
 $('key').textContent='Teal circles survived. Orange crosses encountered. Purple marks the selected cut. The horizontal scale shows rank, so equal horizontal steps can span different physical intervals.';
}
function path(){
 const id=ids[+$('system').value],depth=+$('depth').value;
 const root=data.trees[+$('priority').value][depth];
 const px=v=>51+(v-1.7)*301/2.65,py=v=>239-v*211/.83;
 let tree='',plane='',borders='',steps=[],score=0;
 function walk(node,level,x,dx,box){
    const [a,b,c,d]=box,z=34+level*95,active=node.ids.includes(id),col=active?purple:gray;
    const n=sum(node.ids),total=node.ids.length;
    const width=node.field?158:92;
    if(node.field){
        const t=node.cut,vertical=node.field===fields[0],goLeft=X[id][node.field]<=t;
        const regions=vertical?[[a,t,c,d],[t,b,c,d]]:[[a,b,c,t],[a,b,t,d]];
        borders+=vertical?line(px(t),py(c),px(t),py(d),col,2):line(px(a),py(t),px(b),py(t),col,2);
        if(active)steps.push(node.field+' '+X[id][node.field].toFixed(5)+(goLeft?' ≤ ':' > ')+t.toFixed(5));
        ['left','right'].forEach((k,i)=>{
            const next=x+(i?dx:-dx),highlight=node[k].ids.includes(id);
            tree+=line(x,z+23,next,z+72,highlight?purple:gray,highlight?3:1.3);
            tree+=txt((x+next)/2+(i?17:-17),z+52,i?'No':'Yes',ink,14);
            walk(node[k],level+1,next,dx/2,regions[i]);
        });
    }else{
        if(active)score=node.score;
        plane+=rect(px(a),py(d),px(b)-px(a),py(c)-py(d),node.score>.5?'#d8efeb':'#ffecdf');
    }
    tree+=rect(x-width/2,z-24,width,48,active?'#f1ebfb':'white',col,7);
    tree+=txt(x,z-4,node.field?node.field+' ≤ '+node.cut.toFixed(5)+'?':outcome(node.score>.5),node.field?ink:node.score>.5?teal:rust,13);
    tree+=txt(x,z+15,n+'/'+total+' survive',ink,13);
 }
 walk(root,0,202,101,[1.7,4.35,0,.83]);
 plane+=borders+line(51,28,51,239,ink)+line(51,239,352,239,ink);
 for(const t of [2,2.5,3,3.5,4])plane+=txt(px(t),258,t);
 for(const t of [0,.2,.4,.6,.8])plane+=txt(43,py(t)+5,t,ink,14,'end');
 plane+=txt(10,17,'MEGNOstd',ink,14,'start')+txt(200,278,'MEGNO');
 for(const i of ids){
    const x=px(X[i].MEGNO),v=py(X[i].MEGNOstd);
    plane+=marker(x,v,y[i]);
    if(i===id)plane+=circle(x,v,10,'none',purple);
 }
 $('charts').className='linked';
 $('charts').innerHTML='<article class="tree"><h3>Training rows at each node</h3>'+svg(404,67+95*depth,tree,'Decision path for '+id)+'</article><article class="plane"><h3>Regions and observations</h3>'+svg(365,288,plane,'Regions in the two measured features')+'</article>';
 $('readout').textContent=id+' · '+(steps.length?steps.join(' → '):'Root only')+' → '+outcome(score>.5)+' · Observed '+outcome(y[id]).toLowerCase();
 $('key').textContent='Purple follows the selected system. Regions show the predicted class. Teal circles mark actual survivors and orange crosses mark encounters. Cuts use full precision. Leaf scores above 0.5 predict survival.';
}
function validate(){
 const d=+$('depth').value,m=+$('minimum').value,t=Math.round(10*+$('threshold').value);
 const results=data.tests[[d,m,t].join('-')];
 $('details').innerHTML=results.map((pred,j)=>{
    const hits=ids.filter((i,k)=>pred[k]===y[i]).length,tp=ids.filter((i,k)=>y[i]&&pred[k]).length;
    const fp=ids.filter((i,k)=>!y[i]&&pred[k]).length;
    return '<article>'+(j?'Held out':'Fitted')+'<strong>'+hits+'/9 correct</strong>TP '+tp+' · FP '+fp+'<br>FN '+(3-tp)+' · TN '+(6-fp)+'</article>';
 }).join('');
 $('charts').innerHTML='<table><thead><tr><th>System</th><th>Observed</th><th>Fitted</th><th>Held out</th></tr></thead><tbody>'+ids.map((i,k)=>'<tr><th>'+i+'</th><td>'+outcome(y[i])+'</td>'+results.map(row=>'<td class="'+(row[k]!==y[i]?'wrong':'')+'">'+outcome(row[k])+(row[k]!==y[i]?' *':'')+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const correct=results[1].filter((v,k)=>v===y[ids[k]]).length;
 $('readout').textContent='Held out · '+correct+' correct versus 6 for always predicting an encounter.';
 $('key').textContent='* Incorrect decision. A positive prediction means survival. Each held-out prediction uses a separate tree fitted to eight systems. A score equal to the threshold predicts an encounter.';
}
if(mode==='split')preset('Best cut for this feature',()=>{
 const cuts=data.splits[fields[+$('field').value]];
 const best=Math.max(...cuts.map(s=>s.gain));
 $('rank').value=1+cuts.findIndex(s=>best-s.gain<1e-12);
});
if(mode==='validation')for(const [name,d,m] of [['Root only',0,1],['Single split',1,1],['Two per leaf',2,2]])preset(name,()=>{$('depth').value=d;$('minimum').value=m;$('threshold').value=.5});
function draw(){
 for(const item of document.querySelectorAll('input'))item.previousElementSibling.value=item.value;
 ({split,path,validation:validate})[mode]();
}
$('reset').onclick=()=>{$('controls').reset();draw()};
$('controls').oninput=draw;
draw();
