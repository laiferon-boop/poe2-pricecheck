// Окно гайда по кампании: зона из журнала игры → что сделать и какие награды.
// Главный процесс сообщает зону событием «area»; размер окна подгоняем по содержимому.
const $ = (s) => document.querySelector(s);
const OVERLAY = new URLSearchParams(location.search).has("overlay");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let G = null, area = null, folded = localStorage.getItem("guideFold") === "1", ver = null;

function action(a) { return fetch("/action", { method: "POST", body: JSON.stringify(a) }).catch(() => {}); }

function zoneOf(id) {
  if (!G || !id) return null;
  const k = G.zones[id] ? id : G.alias?.[id];
  return k ? { id: k, ...G.zones[k] } : null;
}

/** Штраф опыта PoE 2: без штрафа, пока |ур. персонажа − ур. зоны| ≤ 3 + ⌊ур. персонажа / 16⌋. */
function safe(L, A) { return Math.abs(L - A) <= 3 + Math.floor(L / 16); }
function safeRange(A) {
  let lo = null, hi = null;
  for (let L = 1; L <= 100; L++) if (safe(L, A)) { lo ??= L; hi = L; }
  return lo == null ? null : [lo, hi];
}

function xpHtml() {
  const A = area?.level;
  if (!A) return "";
  const r = safeRange(A);
  const c = area.char;
  let me = "";
  if (c?.level) {
    const ok = safe(c.level, A);
    const how = ok ? "опыт полный" : c.level > A ? "штраф: зона слишком лёгкая" : "штраф: зона слишком сложная";
    me = `<span class="${ok ? "ok" : "bad"}">${esc(c.name)} ${c.level} ур. — ${how}</span>`;
  }
  return `<div class="xp">без штрафа опыта: персонаж <b>${r[0]}–${r[1]}</b> ур.${me ? "<br>" + me : ""}</div>`;
}

/** Награда по частям, цветом как в игре: камни — бирюзовые, постоянные бонусы — золотые, вещи и валюта — песочные. */
function rewardHtml(s) {
  const parts = s.r.split(/,\s*(?![^()]*\))/);
  return parts.map((p) => {
    const cls = /камень|камни/i.test(p) ? "gem"
      : /^[+\d]|очк|сопротивл|дух|здоров|ячейк|восхожден|татуир|урок|выбор|\d+%/i.test(p) ? "perm"
      : /кольц|амулет|рун|валют|золот|предмет|флакон|оруж|сфер|украшен|предзнамен|карт|станок|барья|ультиматум/i.test(p) ? "loot" : "";
    return `<span class="rw ${cls}">${cls === "perm" ? "★ " : ""}${esc(p)}</span>`;
  }).join('<span class="sep"> · </span>');
}

function render() {
  const z = zoneOf(area?.id);
  document.body.classList.toggle("folded", folded);
  $("#fold").textContent = folded ? "▸" : "▾";
  if (!z) {
    $("#act").textContent = "Гайд по актам";
    $("#lvl").textContent = "";
    $("#zone").textContent = area?.id ? "вне кампании" : "ждём зону из журнала игры";
    $("#steps").innerHTML = "";
    $("#xp").innerHTML = "";
    $("#next").textContent = "";
    return fit();
  }
  $("#act").textContent = z.act;
  $("#lvl").textContent = area?.level ? ` · ур. зоны ${area.level}` : "";
  $("#zone").textContent = z.name;
  $("#xp").innerHTML = xpHtml();
  $("#steps").innerHTML = z.steps.length
    ? z.steps.map((s) => `<li class="${s.key ? "key" : ""}${s.opt ? " opt" : ""}">
        <span class="t">${esc(s.t)}</span>${s.r ? `<span class="r">${rewardHtml(s)}</span>` : ""}${s.opt ? `<span class="o">по желанию</span>` : ""}</li>`).join("")
    : `<li class="opt"><span class="t">Здесь ничего обязательного — идём дальше</span></li>`;
  $("#next").innerHTML = "";   // переход в следующую зону — последним шагом, порядок зон по уровням ненадёжен
  fit();
}

function fit() {
  if (!OVERLAY) return;
  requestAnimationFrame(() => {
    const h = Math.ceil($("#g").offsetHeight * devicePixelRatio) + 2;
    action({ type: "guide-resize", height: h });
  });
}

function frame() {
  if (!OVERLAY) return;
  const side = Math.max(0, (window.outerWidth - window.innerWidth) / 2);
  const top = window.outerHeight - window.innerHeight - side;
  action({ type: "guide-frame", top: Math.round(top * devicePixelRatio), side: Math.round(side * devicePixelRatio) });
}

async function boot() {
  G = await (await fetch("/data/guide.json")).json();
  area = await (await fetch("/api/area")).json().catch(() => null);
  const test = new URLSearchParams(location.search).get("zone");   // проверка вёрстки без игры: guide.html?zone=G1_12
  if (test) area = { id: test, level: +(new URLSearchParams(location.search).get("lvl") || 12), char: { name: "Тест", level: 14 } };
  ver = (await (await fetch("/config")).json()).ver;
  frame();
  window.addEventListener("resize", frame);
  render();
  // окно подгоняется по содержимому: первый размер может прийти раньше, чем хост создал окно, — повторяем
  new ResizeObserver(() => fit()).observe($("#g"));
  setTimeout(fit, 1500);
  setTimeout(fit, 5000);
  $("#fold").onclick = () => { folded = !folded; localStorage.setItem("guideFold", folded ? "1" : "0"); render(); };
  $("#x").onclick = () => action({ type: "guide-hide" });
  // перетаскивание за заголовок: шлём сдвиг от начала (в пикселях экрана), не чаще кадра
  const head = $("header");
  let start = null, pend = null;
  head.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || e.button !== 0) return;
    head.setPointerCapture(e.pointerId);
    start = { x: e.screenX, y: e.screenY };
    document.body.classList.add("drag");
    action({ type: "guide-drag", phase: "start" });
  });
  const send = (phase, e) => action({ type: "guide-drag", phase, dx: Math.round((e.screenX - start.x) * devicePixelRatio), dy: Math.round((e.screenY - start.y) * devicePixelRatio) });
  head.addEventListener("pointermove", (e) => {
    if (!start || pend) return;
    pend = requestAnimationFrame(() => { pend = null; if (start) send("move", e); });
  });
  const end = (e) => { if (!start) return; send("end", e); start = null; document.body.classList.remove("drag"); };
  head.addEventListener("pointerup", end);
  head.addEventListener("pointercancel", end);
  const ev = new EventSource("/events");
  ev.onmessage = (m) => {
    let d;
    try { d = JSON.parse(m.data); } catch { return; }
    if (d.name === "area") { area = d.payload; render(); }
    else if (d.name === "hello" && ver && d.payload?.ver && d.payload.ver !== ver) location.reload();
  };
}
boot();
