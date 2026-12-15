const el = selector => document.querySelector(selector);
const pairs = location.search === '?pairs';
const h = el('#h');
el('h2').textContent = pairs ? '9.2 · Compare matched runs' : '9.1 · Survival in 24 compact systems';
if (pairs) {
    el('fieldset').remove();
    el('canvas').remove();
    h.defaultValue = 500;
    h.max = 500;
} else {
    el('#choose').remove();
    el('table').remove();
}
for (const value of pairs ? [100,300,500] : [10,100,500,501]) {
    const button = document.createElement('button');
    button.textContent = value+' orbits';
    button.onclick = () => { h.value = value; draw(); };
    el('#quick').append(button);
}
function label(r,t) {
    if (r.status === 'encounter') return Number(r.elapsed_orbits > t);
    if (r.status === 't_max reached' && t <= r.t_max_orbits) return 1;
    return null;
}
function compare(t) {
    let changed=0, known=0;
    el('tbody').replaceChildren();
    for (const row of records) {
        const a=label(row[50],t), b=label(row[100],t);
        const valid=a!==null && b!==null;
        known+=valid;
        changed+=valid && a!==b;
        if (row.ratio !== Number(el('#ratio').value)) continue;
        const tr=document.createElement('tr');
        const different=valid && a!==b;
        if (different) tr.className='changed';
        tr.insertCell().textContent=row.phase+'°'+(different?' *':'');
        for (const steps of [50,100]) {
            const r=row[steps], y=label(r,t);
            tr.insertCell().textContent=y===0?'Event '+r.elapsed_orbits.toFixed(2):y===1?'Survives':'Unknown';
        }
        el('tbody').append(tr);
    }
    el('#readout').textContent='All ratios · '+changed+' changed labels among '+known+' comparable systems';
    el('#notes').textContent='* Different labels at this horizon. Event times are in inner orbits. Phase is the middle planet’s initial mean longitude.';
}
function curve(t) {
    const runs=records.map(row=>row[el('input:checked').value]);
    const tally=time=>{
        const y=runs.map(r=>label(r,time));
        return [1,0,null].map(v=>y.filter(item=>item===v).length);
    };
    const [a,b,u]=tally(t);
    el('#readout').textContent='Survive '+a+' · Encounter '+b+' · Unknown '+u+' · Total '+runs.length;
    el('#notes').textContent=u ? 'Beyond the time limit, the survival fraction is between '+(a/24).toFixed(3)+' and '+((a+u)/24).toFixed(3)+'.' : 'Surviving fraction at orbit '+t+' = '+a+'/24 = '+(a/24).toFixed(3)+'. The dashed line marks the selected horizon.';
    const canvas=el('canvas'), ctx=canvas.getContext('2d'), dpr=window.devicePixelRatio||1;
    const w=canvas.clientWidth;
    canvas.width=w*dpr; canvas.height=280*dpr; ctx.scale(dpr,dpr);
    const x=i=>49+(w-72)*i/510, y=f=>222-182*f;
    ctx.font='14px system-ui,sans-serif'; ctx.fillStyle='#18354a';
    ctx.fillText('Surviving fraction',12,21);
    ctx.textAlign='right';
    for (const f of [0,.25,.5,.75,1]) {
        ctx.fillText(f,41,y(f)+5);
        ctx.fillStyle='#dae4ea';ctx.fillRect(49,y(f),w-72,1);ctx.fillStyle='#18354a';
    }
    ctx.textAlign='center';
    for (const i of [0,100,200,300,400,500]) ctx.fillText(i,x(i),243);
    ctx.fillText('Horizon (inner orbits)',w/2,267);
    ctx.beginPath(); ctx.strokeStyle='#006b70'; ctx.lineWidth=2.7;
    let previous=1;
    for(let i=0;i<=500;i++) {
        const [alive,,unknown]=tally(i);
        if (unknown) break;
        ctx.lineTo(x(i),y(previous));
        previous=alive/runs.length;
        ctx.lineTo(x(i),y(previous));
    }
    ctx.stroke();
    ctx.strokeStyle='#bd491b';ctx.setLineDash([5,4]);ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(x(t),33);ctx.lineTo(x(t),224);ctx.stroke();
    if (!u) {
        ctx.fillStyle='#bd491b';ctx.beginPath();ctx.arc(x(t),y(a/24),5,0,2*Math.PI);ctx.fill();
    }
}
function draw() {
    el('output').value=h.value;
    document.querySelectorAll('#quick button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===h.value+' orbits'));
    if (pairs) compare(+h.value); else curve(+h.value);
}
el('form').oninput=draw;
el('#reset').onclick=()=>{el('form').reset();draw();};
window.addEventListener('resize',draw);
draw();
