document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("details.lesson-video").forEach(panel => {
    const select = panel.querySelector("select");
    const slot = panel.querySelector(".video-slot");
    function update() {
      slot.replaceChildren();
      if (select) panel.querySelector("summary").textContent = "Watch here · " + select.selectedOptions[0].text;
      if (!panel.open) return;
      const frame = document.createElement("iframe");
      frame.title = panel.dataset.title;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allow = "encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.src = select ? select.value : panel.dataset.url;
      slot.appendChild(frame);
    }
    panel.addEventListener("toggle", update);
    select?.addEventListener("change", update);
  });
});
