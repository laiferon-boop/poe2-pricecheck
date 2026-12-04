// Окно цен наград камня рун. Сервер присылает готовую разметку строк и их высоту (центр строки в пикселях окна);
// рисуем таблетки и сообщаем их границы — окно обрезается по ним, остальное прозрачно и не мешает игре.
const OVERLAY = new URLSearchParams(location.search).has("overlay");
const action = (a) => fetch("/action", { method: "POST", body: JSON.stringify(a) }).catch(() => {});
const col = document.getElementById("col");

function frame() {
  if (!OVERLAY) return;
  const side = Math.max(0, (window.outerWidth - window.innerWidth) / 2);
  const top = window.outerHeight - window.innerHeight - side;
  action({ type: "runes-frame", top: Math.round(top * devicePixelRatio), side: Math.round(side * devicePixelRatio) });
}

let cur = 0;
function render(d) {
  const seq = d.seq;
  cur = seq;
  const dpr = devicePixelRatio;
  col.innerHTML = (d.rows || []).map((r, i) => d.ys[i] == null ? "" :
    `<div class="rp ${r.tier}${r.best ? " best" : ""}" style="top:${d.ys[i] / dpr}px">${r.html}</div>`).join("");
  // меряем после загрузки шрифта и картинок валют — иначе таблетка потом сужается и справа остаётся полоса
  Promise.all([document.fonts.ready, ...[...col.querySelectorAll("img")].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))]).then(() => requestAnimationFrame(() => {
    const W = d.w || col.clientWidth * dpr;
    const pills = [...col.children].map((el) => {
      const b = el.getBoundingClientRect();
      return [Math.round(b.left * dpr), Math.round(b.top * dpr), Math.min(Math.ceil(b.width * dpr), W), Math.ceil(b.height * dpr)];
    });
    if (seq !== cur) return;     // пока ждали шрифт и картинки, пришла новая раскладка
    action({ type: "runes-pills", pills, seq });
  }));
}

frame();
window.addEventListener("resize", frame);
const test = new URLSearchParams(location.search).get("test");   // проверка вёрстки без игры: runes.html?test=1
if (test) render({ ys: [40, 87, 134], w: 170, rows: [
  { html: '<span class="rp-v">2 ex</span>', tier: "junk" },
  { html: '<span class="rp-v">1,5 div</span><span class="rp-u">0,5 div/шт</span>', tier: "rich", best: true },
  { html: '<span class="rp-none">?</span>', tier: "none" }] });
const ev = new EventSource("/events");
ev.onmessage = (m) => {
  let d;
  try { d = JSON.parse(m.data); } catch { return; }
  if (d.name === "rune-render") render(d.payload);
  else if (d.name === "hello") frame();
};
