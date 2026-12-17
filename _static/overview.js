// Keep native media controls for keyboard, mobile and script-free playback.
function mountOverview() {
 const audio=document.querySelector('.listening-guide audio')
 if(!audio || audio.dataset.ready)return
 audio.dataset.ready='yes'
 const panel=document.createElement('div')
 panel.className='overview-tools'
 panel.setAttribute('role','group')
 panel.setAttribute('aria-label','Introduction playback options')
 for(const seconds of [-10,10]){
  const button=document.createElement('button')
  button.type='button'
  button.textContent=seconds<0?'Back 10 s':'Forward 10 s'
  button.setAttribute('aria-label',(seconds<0?'Rewind':'Skip forward')+' ten seconds')
  button.onclick=()=>{
   const seek=()=>{audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+seconds))}
   if(Number.isFinite(audio.duration))seek()
   else {
    audio.addEventListener('loadedmetadata',seek,{once:true})
    if(audio.networkState===audio.NETWORK_EMPTY || audio.networkState===audio.NETWORK_IDLE)audio.load()
   }
  }
  panel.append(button)
 }
 const label=document.createElement('label'),rate=document.createElement('select')
 label.textContent='Speed '
 for(const value of [.75,1,1.25,1.5,2])rate.add(new Option(value+'×',value,value===1,value===1))
 rate.onchange=()=>{audio.defaultPlaybackRate=audio.playbackRate=Number(rate.value)}
 audio.addEventListener('ratechange',()=>{rate.value=String(audio.playbackRate)})
 label.append(rate)
 panel.append(label)
 audio.after(panel)
 audio.addEventListener('error',()=>{
  panel.textContent='Playback failed. Download the recording or open the transcript below.'
 })
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountOverview)
else mountOverview()
