/* ---- Visitor stats --------------------------------------------------
   Paste your GoatCounter code between the quotes (e.g. "alihamza") to turn
   on visitor counts. Leave it empty to turn them off. */
const GOATCOUNTER = "";
if (GOATCOUNTER && !/^(localhost|127\.)/.test(location.hostname)) {
  const g = document.createElement("script");
  g.async = true; g.src = "https://gc.zgo.at/count.js";
  g.dataset.goatcounter = `https://${GOATCOUNTER}.goatcounter.com/count`;
  document.head.appendChild(g);
}
/* --------------------------------------------------------------------- */

/* shared helpers: escaping + lightbox */
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

(function(){
  const lb = document.createElement("div");
  lb.id = "lb";
  lb.innerHTML = `<div class="bar"><span class="t" id="lbT"></span><span id="lbN"></span><button id="lbC">Close</button></div>
    <div class="stage"><button class="arw" id="lbP" aria-label="Previous">←</button><img id="lbI" alt=""><button class="arw" id="lbX" aria-label="Next">→</button></div>
    <div class="cap" id="lbCap"></div>`;
  document.body.appendChild(lb);
  let items = [], i = 0;
  const $ = id => document.getElementById(id);
  function show(){
    const it = items[i];
    $("lbI").src = it.src; $("lbI").alt = it.caption || "";
    $("lbCap").textContent = it.caption || "";
    $("lbN").textContent = items.length > 1 ? `${i+1} / ${items.length}` : "";
    $("lbP").style.visibility = $("lbX").style.visibility = items.length > 1 ? "visible" : "hidden";
  }
  window.openLightbox = (list, title, start = 0) => {
    items = list.map(x => typeof x === "string" ? {src:x} : x);
    i = start; $("lbT").textContent = title || ""; show();
    lb.classList.add("on"); document.body.style.overflow = "hidden";
  };
  const close = () => { lb.classList.remove("on"); document.body.style.overflow = ""; };
  $("lbC").onclick = close;
  $("lbP").onclick = () => { i = (i - 1 + items.length) % items.length; show(); };
  $("lbX").onclick = () => { i = (i + 1) % items.length; show(); };
  lb.addEventListener("click", e => { if (e.target.classList.contains("stage")) close(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") $("lbP").click();
    if (e.key === "ArrowRight") $("lbX").click();
  });
})();
