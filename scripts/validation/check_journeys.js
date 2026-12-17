// Run from the book root with Node after building HTML. Exercise the actual
// shipped scripts with small stand-ins for the controls and document.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const load=name=>fs.readFileSync('_build/html/_static/labs/'+name+'.js','utf8')
for (const key of ['journey','reservedJourney','splits']){
 const validation=key==='reservedJourney'
 const fields={},get=k=>fields[k]??={querySelectorAll:()=>[]}
 const context={location:{search:'?'+key},window:{},document:{
  querySelector:get,createElement:()=>({}),head:{append(el){
   assert.equal(el.src,validation?'labs/experiments.js':'labs/development.js')
   vm.runInContext(load(validation?'experiments':'development'),context)
   const rows=vm.runInContext('survey.base',context)
   assert.equal(rows.length,90)
   assert.equal(rows.filter(r=>r.score!==null).length,validation?73:74)
   assert(rows.every(r=>validation?r.family>=78&&r.family<96:r.family>=60&&r.family<78))
   get('#system').value=validation?'f78-4':'f60-1'
   get('#feature').value='EMcrossnear'
   get('#step').value=validation?6:1
   get('#split').selectedIndex=0
   get('#family').value=0
   el.onload()
   if(key==='splits'){
    assert(!get('form').innerHTML.includes('Reserved'))
    for(const i of [0,1]){
     get('#split').selectedIndex=i
     get('form').oninput()
     assert(get('output').innerHTML.includes(i?'74 of 90':'222 of 300'))
    }
    return
   }
   for(const row of rows){
    get('#system').value=row.id
    for(let j=1;j<=6;j++){
     get('#step').value=j
     get('form').oninput()
     const html=get('#viz').innerHTML
     assert(!/undefined|NaN/.test(html))
     assert(get('output').textContent.startsWith(row.id+' ·'))
     if(j===2)assert(html.includes(row.y?'Reached 500':row.time.toFixed(2)))
     if(j===6)assert(html.includes(row.score===null?'no score':((row.score-row.y)**2).toFixed(5)))
    }
   }
  }}
 }}
 vm.createContext(context)
 vm.runInContext(load('explore'),context)
 console.log(key,'passed')
}
