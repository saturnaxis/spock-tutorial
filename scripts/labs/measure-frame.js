;(() => {
  if(parent===window)return
  let last=0
  const measure=()=>{
    const body=document.body
    const height=Math.ceil(body.getBoundingClientRect().bottom+parseFloat(getComputedStyle(body).marginBottom))
    if(height>0 && height!==last){
      parent.postMessage({kind:'book-content-height',height},'*')
      last=height
    }
  }
  new ResizeObserver(measure).observe(document.body)
  addEventListener('resize',measure)
  addEventListener('load',measure)
  document.fonts.ready.then(measure)
  measure()
})()
