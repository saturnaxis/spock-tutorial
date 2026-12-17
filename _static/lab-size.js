// Messages work in downloaded file:// previews as well as on the hosted book.
window.addEventListener('message', event => {
  const msg=event.data
  if(msg?.kind!=='book-content-height'||!Number.isFinite(msg.height)||msg.height<=0)return
  for(const frame of document.querySelectorAll('iframe.scaling-lab')){
    if(frame.contentWindow!==event.source)continue
    const height=Math.ceil(msg.height)+2
    if(height<8000 && Math.abs(frame.offsetHeight-height)>1)frame.style.height=height+'px'
    break
  }
})
