document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("move-the-horizon");
  if (!section || document.getElementById("horizon-lab")) return;
  const runs = [["A",3000,true],["B",2000000,true],["C",40000000,false],["D",600000000,true],["E",1e9,false],["F",1e9,false]];
  const lab = document.createElement("div");
  lab.id = "horizon-lab";
  lab.setAttribute("role","group");
  lab.setAttribute("aria-label","Six integrations at a chosen survival horizon");
  lab.innerHTML = `
    <div class="horizon-heading"><label for="horizon-slider"><strong>Survival horizon</strong></label> · <output id="orbit-number"></output> orbits <button data-value="1000000000" class="restart">↺ Reset</button></div>
    <input id="horizon-slider" type="range" min="3" max="9" step="any" value="9">
    <button data-value="1000000">1 million</button><button data-value="40000000">C endpoint</button>
    <button data-value="40000001">C + 1 orbit</button><button data-value="1000000000">1 billion</button>
    <div class="tracks"></div>
    <p>Inner orbits (log scale) · <b>×</b> encounter · <b>○</b> last observation</p>
    <div class="summary" aria-live="polite"></div>`;
  const tracks = lab.querySelector(".tracks");
  const position = n => 100 * (Math.log10(n) - 3) / 6;
  for (const [name,end,hit] of runs) {
    tracks.insertAdjacentHTML("beforeend", `<strong>${name}</strong><div class="rail" role="img" aria-label="${hit ? "Encounter at" : "Last observation at"} ${end.toLocaleString("en-US")} inner orbits"><div class="record" style="width:${position(end)}%"><b>${hit ? "×" : "○"}</b></div></div><small></small>`);
  }
  const labels = tracks.querySelectorAll("small");
  tracks.insertAdjacentHTML("beforeend", '<span></span><div class="scale"><span>10³</span><span>10⁵</span><span>10⁷</span><span>10⁹</span></div>');
  const slider = lab.querySelector("input");
  function update(h) {
    lab.querySelectorAll("button:not(.restart)").forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.value)===h));
    slider.setAttribute("aria-valuetext",h.toLocaleString("en-US")+" inner orbits");
    tracks.style.setProperty("--target", position(h) + "%");
    const number = h.toLocaleString("en-US");
    lab.querySelector("output").textContent = number;
    let survived = 0, unknown = 0;
    runs.forEach(([,end,hit],i) => {
      if (hit && end <= h) labels[i].textContent = "Encounter";
      else if (end >= h) { labels[i].textContent = "Survived"; survived++; }
      else { labels[i].textContent = "Unknown"; unknown++; }
    });
    const pct = n => (100*n/runs.length).toFixed(1) + "%";
    lab.querySelector(".summary").textContent = `${survived} survived · ${runs.length-survived-unknown} encounter${runs.length-survived-unknown === 1 ? "" : "s"} · ${unknown} unknown. C: ${labels[2].textContent}. Survival fraction: ${pct(survived)}${unknown ? "–" + pct(survived+unknown) : ""}.`;
  }
  slider.oninput = () => update(Math.round(10 ** slider.value));
  for (const button of lab.querySelectorAll("button")) button.onclick = () => {
    const h = Number(button.dataset.value);
    slider.value = Math.log10(h);
    update(h);
  };
  section.querySelector("p").after(lab);
  update(1e9);
});
