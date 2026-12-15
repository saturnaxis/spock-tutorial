(() => {
 const head=document.querySelector('.lab-head');
 const reset=[...document.querySelectorAll('button')].find(b=>b.id==='reset'||b.textContent==='Restore defaults');
 if(reset){reset.classList.add('reset');reset.textContent='Reset';reset.title='Restore defaults';head.append(reset)}
 const panel=document.querySelector('#panels');
 if(panel){
   const wrap=()=>panel.querySelectorAll(':scope > svg').forEach(svg=>{
     const div=document.createElement('div');div.className='plot';svg.replaceWith(div);div.append(svg);
   });
   wrap();new MutationObserver(wrap).observe(panel,{childList:true});
   const controls=document.querySelector('#controls');
   const count=controls.children.length;
   if(count===3||count===6)controls.classList.add('three');
   if(count===7)controls.classList.add('four');
 }
 const root=panel?document.querySelector('main'):document.body;
 if(parent!==window)new ResizeObserver(()=>parent.postMessage({kind:'scaling-height',height:root.offsetHeight},'*')).observe(root);
})();
