const $ = query => document.querySelector(query);
const mapping = location.search === '?map';
$('h2').textContent = mapping ? '8.2 · Coverage near 3:2' : '8.1 · Chance of missing 3:2';
if (mapping) {
    $('fieldset').remove();
    $('section').remove();
    const switches = document.createElement("div");
    switches.id="layers";
    const labels=["First order","Second order","Inner pair","Outer pair","Nonadjacent","Broad","Focused"];
    labels.forEach((name,i)=>{
        switches.insertAdjacentHTML("beforeend",'<label><input type="checkbox" id="layer'+i+'" '+([1,4].includes(i)?'':'checked')+'> '+name+'</label>');
    });
    $("form").append(switches);
    for (const name of ['Broad', 'Focused']) {
        $('#maps').insertAdjacentHTML('beforeend', '<figure><b>'+name+'</b><canvas role="img" aria-label="'+name+' sample of inner and outer period ratios"></canvas><figcaption></figcaption></figure>');
    }
}

function panel(canvas, data, color, width) {
    const size = canvas.clientWidth, dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const side = size - 70, left = 50, bottom = side + 12;
    const x = ratio => left + (ratio - 1.2) * side / .6;
    const y = ratio => bottom - (ratio - 1.2) * side / .6;
    ctx.font = '13px system-ui,sans-serif';
    ctx.fillStyle = '#18354a';
    ctx.strokeStyle = '#bac9d5';
    for (const ratio of [1.2, 1.4, 1.6, 1.8]) {
        ctx.textAlign = 'center';
        ctx.fillText(ratio, x(ratio), bottom + 18);
        ctx.textAlign = 'right';
        ctx.fillText(ratio, left - 6, y(ratio) + 4);
    }
    ctx.textAlign = 'center';
    ctx.fillText('Inner ratio P₂/P₁', x(1.5), size - 10);
    ctx.save();
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Outer ratio P₃/P₂', -y(1.5), 12);
    ctx.restore();
    ctx.strokeRect(left, 12, side, side);
    ctx.fillStyle = '#7444b745';
    ctx.fillRect(x(1.5-width), 12, 2*width*side/.6, side);
    ctx.fillRect(left, y(1.5+width), side, 2*width*side/.6);
    const enabled=i=>$("#layer"+i).checked;
    ctx.save();
    ctx.beginPath();ctx.rect(left,12,side,side);ctx.clip();
    for(const k of [1,2]){
        if(!enabled(k-1)) continue;
        ctx.setLineDash(k===1?[]:[5,4]);
        for(let j=k+1;j<=13;j++){
            if(k===2 && j%2===0) continue;
            const ratio=j/(j-k);
            if(ratio<1.2 || ratio>3.24) continue;
            ctx.strokeStyle="#64748b";
            ctx.beginPath();
            if(enabled(2)){ctx.moveTo(x(ratio),12);ctx.lineTo(x(ratio),bottom)}
            if(enabled(3)){ctx.moveTo(left,y(ratio));ctx.lineTo(left+side,y(ratio))}
            ctx.stroke();
            if(enabled(4)){
                ctx.strokeStyle="#7444b7";
                ctx.beginPath();
                for(let i=0;i<=200;i++){
                    const value=1.2+.6*i/200;
                    ctx.lineTo(x(value),y(ratio/value));
                }
                ctx.stroke();
            }
        }
    }
    ctx.restore();
    ctx.fillStyle = color;
    const visible=enabled(canvas===document.querySelector("canvas")?5:6);
    let inner = 0, outer = 0, both = 0;
    for (const [a,b] of data) {
        ctx.beginPath();
        ctx.arc(x(a), y(b), 2.25, 0, 2*Math.PI);
        if(visible) ctx.fill();
        const i = Math.abs(a-1.5) <= width, j = Math.abs(b-1.5) <= width;
        inner += i;
        outer += j;
        both += i && j;
    }
    canvas.nextElementSibling.textContent = 'Inner '+inner+' · Outer '+outer+' · Both '+both;
    return inner + outer - both;
}

function draw() {
    const n = +$('#n').value, w = $('#w').value / 1000;
    $('#n').previousElementSibling.value = n;
    $('#w').previousElementSibling.value = w.toFixed(3);
    $('#w').setAttribute('aria-valuetext',w.toFixed(3));
    if (mapping) {
        const [a,b] = document.querySelectorAll('canvas');
        const broad = panel(a, samples.broad.slice(0,n), '#006b70bf', w);
        const focused = panel(b, samples.focused.slice(0,n), '#bd491bbf', w);
        $('#readout').textContent = 'At least one pair in the shaded bands · Broad '+broad+'/'+n+' · Focused '+focused+'/'+n;
    } else {
        const p = (2*w/.6) ** Number($('input:checked').value);
        const miss = Math.exp(n*Math.log1p(-p));
        const required = Math.ceil(Math.log(.05)/Math.log1p(-p));
        $('#miss').style.width = (miss*100)+'%';
        $('#legend').innerHTML = '<span style="color:#a33b17">Miss '+(miss*100).toFixed(3)+'%</span><b>At least one hit '+((1-miss)*100).toFixed(3)+'%</b>';
        $('#readout').textContent = 'Expected hits '+Number((n*p).toPrecision(4))+' · For a 95% chance of a hit, draw '+required.toLocaleString('en-US')+' systems.';
    }
}
$('form').oninput = draw;
$('#reset').onclick = () => { $('form').reset(); draw(); };
window.addEventListener('resize', draw);
draw();
