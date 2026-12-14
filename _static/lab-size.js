window.addEventListener("message", e => {
  if (e.data?.kind !== "scaling-height" || !Number.isFinite(e.data.height)) return;
  for (const frame of document.querySelectorAll("iframe.scaling-lab")) {
    if (frame.contentWindow === e.source) frame.style.height = Math.min(2400,Math.max(300,e.data.height+10))+"px";
  }
});
