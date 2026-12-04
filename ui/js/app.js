// Окно прайсчекера. Разбор предмета, фильтры и запросы к трейду — ядро EE2 (core.js), остальное — здесь.
import * as C from "./core.js";
import { buildTips } from "./tips.js";
import * as Smart from "./smart.js";
import * as Pricing from "./pricing.js";
import * as Model from "./model.js";

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const OVERLAY = new URLSearchParams(location.search).has("overlay");

// запросы ядра к pathofexile.com / poe.ninja идут через наш прокси в app.py
globalThis.__ee2proxy = (url, init) => fetch("/proxy/" + url, init);

const S = {
  cfg: null,
  lang: "ru",
  ninja: null,          // {rates, items: {refName: {v, img, id, url}}}
  ninjaById: {},
  item: null,
  mode: "price",
  presets: null,
  bulk: null,
  search: null,         // {id, total, results[], error, loading}
  history: [],
  searchToken: 0,
};

const TAG_RU = {
  pseudo: "псевдо", explicit: "", implicit: "собств.", crafted: "ремесл.", enchant: "зачар.", fractured: "раскол",
  corrupted: "оскв.", rune: "руна", "added-rune": "руна+", desecrated: "очерн.", skill: "умение", property: "свойство",
  variant: "вариант", mutated: "мутир.",
};
const PRESET_RU = { "filters.preset_pseudo": "Псевдо (суммы)", "filters.preset_base_item": "Свойства как есть", "filters.preset_exact": "Точно" };
const RARITY_RU = { Normal: "Обычный", Magic: "Волшебный", Rare: "Редкий", Unique: "Уникальный" };

// ---------------- запуск ----------------
async function boot() {
  C.LuxonSettings.defaultLocale = "ru";
  S.cfg = await (await fetch("/config")).json();
  S.lang = S.cfg.lang || "ru";
  document.body.classList.toggle("theme-smoke", (S.cfg.theme || "smoke") === "smoke");
  applyCoreConfig();
  await C.init(S.lang);
  if (!OVERLAY) $("#dev").hidden = false;
  // сколько окна Edge занимают его заголовок и рамки (их обрезает главный процесс)
  const frame = () => {
    if (!OVERLAY) return;
    const side = Math.max(0, (window.outerWidth - window.innerWidth) / 2);
    const top = window.outerHeight - window.innerHeight - side;
    action({ type: "frame", top: Math.round(top * devicePixelRatio), side: Math.round(side * devicePixelRatio) });
  };
  frame();
  window.addEventListener("resize", frame);
  bindUi();
  listen();
  // модель цены, выученная на рынке (может отсутствовать — тогда работают правила и рынок)
  fetch("/data/model.json").then((r) => (r.ok ? r.json() : null)).then((m) => { S.model = m; }).catch(() => {});
  await loadLeagues();
  loadNinja();
  renderHistory();
  renderSettings();
  $("#view-price").innerHTML = `<div class="loading">Наведите мышь на предмет в игре и нажмите <span class="kbd">${esc(S.cfg.hotkeys.price)}</span></div>`;
  $("#view-info").innerHTML = `<div class="loading">Свойства предмета: <span class="kbd">${esc(S.cfg.hotkeys.itemInfo)}</span></div>`;
}

function applyCoreConfig() {
  const cfg = C.defaultConfig();
  cfg.language = S.lang;
  cfg.preferredTradeSite = S.cfg.tradeSite === "www" ? "www" : "default";
  cfg.leagueId = S.cfg.league || undefined;
  cfg.widgets = [priceWidget(), { wmId: 2, wmType: "item-check", wmFlags: [] }];
  C.updateConfig(cfg);
}

function priceWidget() {
  return {
    wmId: 1, wmType: "price-check", wmTitle: "", wmWants: "hide", wmZorder: "exclusive", wmFlags: [],
    showRateLimitState: false, apiLatencySeconds: 2, collapseListings: "api", smartInitialSearch: S.cfg.smartInitialSearch !== false,
    lockedInitialSearch: true, activateStockFilter: false, builtinBrowser: false, hotkey: "D", hotkeyHold: "Ctrl",
    hotkeyLocked: "Ctrl + Alt + D", showSeller: true, searchStatRange: S.cfg.searchStatRange ?? 10, showCursor: false,
    requestPricePrediction: false, rememberCurrency: false, defaultAllSelected: false, itemHoverTooltip: "keybind",
    alwaysShowTier: true, coreCurrency: "exalted", currencyVolume: "both", rememberListingType: false, initialDelay: 48,
    savedAugments: {},
  };
}

async function loadLeagues() {
  const L = C.useLeagues();
  await L.load();
  if (L.error.value) notice("Не удалось загрузить лиги: " + L.error.value);
  S.leagues = L.list.value.map((l) => l.id);
  if (!S.cfg.league || !S.leagues.includes(S.cfg.league)) {
    // первая в списке трейда — текущая основная лига (софткор)
    S.cfg.league = S.leagues.find((l) => !/^(HC |Hardcore|Standard)/.test(l)) || S.leagues[0] || "Standard";
    C.AppConfig().leagueId = S.cfg.league;
  }
  $("#league").textContent = S.cfg.league;
}

async function loadScout() {
  try {
    const d = await (await fetch("/api/scout?league=" + encodeURIComponent(S.cfg.league))).json();
    if (!d.ok) return;
    S.scout = d;
    S.scoutById = {};
    for (const [name, it] of Object.entries(d.items || {})) if (it.id) S.scoutById[it.id] = { ...it, name };
    if (S.item) S.mode === "quick" ? renderQuick() : render();
  } catch { /* poe2scout недоступен — работаем с poe.ninja */ }
}

async function loadNinja() {
  loadScout();
  try {
    const d = await (await fetch("/api/ninja?league=" + encodeURIComponent(S.cfg.league))).json();
    S.ninja = d;
    S.ninjaById = {};
    for (const [name, it] of Object.entries(d.items || {})) S.ninjaById[it.id] = { ...it, name };
    if (S.item) render();
  } catch (e) {
    notice("poe.ninja недоступен: " + e.message);
  }
}

function listen() {
  const ev = new EventSource("/events");
  ev.onmessage = (m) => {
    const { name, payload } = JSON.parse(m.data);
    if (name === "item") onItem(payload.text, payload.mode);
    else if (name === "notice") notice(payload.text);
    else if (name === "ground") groundFromScreen(payload);
    else if (name === "runes") { if (payload.rows?.length) runePrices(payload.rows, payload.seq); else runeToken++; }
    else if (name === "hello") { if (S.cfg?.ver && payload.ver !== S.cfg.ver) location.reload(); }
    else if (name === "open") { document.body.classList.remove("quick", "ground"); S.mode = "open"; show(payload.view); }
    else if (name === "config") { S.cfg.poesessid = payload.poesessid; S.cfg.sessionSource = payload.sessionSource; renderSettings(); gauge(); }
  };
}

function bindUi() {
  for (const b of document.querySelectorAll("#tabs button")) b.onclick = () => show(b.dataset.view);
  $("#close").onclick = () => hide();
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
  $("#devPrice").onclick = () => onItem($("#devText").value, "price");
  $("#devInfo").onclick = () => onItem($("#devText").value, "info");
}

function hide() { if (OVERLAY) action({ type: "hide" }); }
function action(a) { return fetch("/action", { method: "POST", body: JSON.stringify(a) }); }
function openUrl(url) { OVERLAY ? action({ type: "open-url", url }) : window.open(url, "_blank"); }

let noticeTimer;
function notice(text) {
  const n = $("#notice");
  n.textContent = text;
  n.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => (n.hidden = true), 6000);
}

function show(view) {
  if (view === "welcome") {
    const hk = S.cfg.hotkeys;
    $("#view-price").innerHTML = `<div class="item-head"><div class="name r-Unique">Прайсчекер запущен</div>
      <div class="dim" style="margin-top:6px">Работает в фоне. В игре наведите мышь на предмет:</div></div>
      <div class="mod"><span class="kbd">${esc(hk.price)}</span> — быстрая цена: окно под мышью, исчезает, когда уводишь мышь<br>
      <span class="kbd">${esc(hk.priceFull)}</span> — полная оценка с фильтрами и советами, до кнопки ✕<br>
      <span class="kbd">${esc(hk.itemInfo)}</span> — свойства, ярусы, диапазоны<br>
      <span class="kbd">${esc(hk.settings)}</span> — открыть это окно<br>
      ${hk.guide ? `<span class="kbd">${esc(hk.guide)}</span> — гайд по актам (в кампании появляется сам)<br>` : ""}
      ${S.cfg.commands.filter((c) => c.hotkey).map((c) => `<span class="kbd">${esc(c.hotkey)}</span> — ${esc(c.text)}`).join("<br>")}</div>
      <div class="dim small">Лига: ${esc(S.cfg.league)}. Закрыть окно — Esc или ✕.</div>`;
    view = "price";
  }
  for (const b of document.querySelectorAll("#tabs button")) b.classList.toggle("on", b.dataset.view === view);
  for (const v of document.querySelectorAll(".view")) v.classList.toggle("on", v.id === "view-" + view);
  if (view === "settings") renderSettings();
  if (view === "history") renderHistory();
}

// ---------------- предмет ----------------
function detectLang(text) {
  if (/^(Item Class|Rarity): /m.test(text)) return "en";
  if (/^(Класс предмета|Редкость): /m.test(text)) return "ru";
  return null;
}

export async function onItem(text, mode = "full") {
  if (mode === "price" || mode === "locked") mode = "full";
  document.body.classList.toggle("quick", mode === "quick" || mode === "ground");
  if (mode !== "ground") document.body.classList.remove("ground");
  if (!text || !text.trim()) return;
  const lang = detectLang(text);
  if (lang && lang !== S.lang) {
    S.lang = lang;
    C.AppConfig().language = lang;
    await C.loadForLang(lang);
  }
  const r = C.parseClipboard(text);
  if (r.isErr()) {
    S.item = null;
    const v = mode === "info" ? "info" : "price";
    $("#view-" + v).innerHTML = `<div class="error">Не удалось разобрать предмет: ${esc(r.error)}</div><pre class="small dim">${esc(text)}</pre>`;
    show(v);
    return;
  }
  const item = r.value;
  if (mode === "ground") return renderGround(item);   // Alt над предметом на земле: только плашка цены, текущий разбор не трогаем
  S.item = item;
  S.mode = mode;
  loadPairs(item);
  if (S.cfg.saveItems) fetch("/save-item", { method: "POST", body: JSON.stringify({ text }) }).catch(() => {});
  if (mode === "info") {
    preparePrice(item, false, true);   // фильтры готовы — кнопки советов сразу ищут
    renderInfo();
    show("info");
  } else {
    if (mode === "quick") {
      preparePrice(item, false, true);
      renderQuick();
      show("quick");
      quickSearch();
    } else {
      preparePrice(item, true);
      show("price");
    }
  }
  // окно отрисовано — главный процесс покажет его уже с новым предметом
  const app = $("#app");
  app.classList.remove("appear"); void app.offsetWidth; app.classList.add("appear");
  requestAnimationFrame(() => action({ type: "ready" }));
  const h = { text, title: itemTitle(item), rarity: item.rarity, time: Date.now(), price: null };
  S.history = [h, ...S.history.filter((x) => x.text !== text)].slice(0, 40);
  S.current = h;
}

function headerLines(item) {
  const lines = item.rawText.split(/\r?\n/).filter((l) => l && !l.startsWith("--------"));
  const start = lines.findIndex((l) => /^(Rarity|Редкость): /.test(l));
  return lines.slice(start + 1, start + 3);
}

function itemTitle(item) {
  if (item.rarity === "Rare" || item.rarity === "Unique") {
    const [n] = headerLines(item);
    return n || item.info.name;
  }
  return item.info.name;
}

function headHtml(item) {
  const rar = item.rarity || (item.info.namespace === "GEM" ? "Gem" : "Currency");
  const [l1, l2] = headerLines(item);
  const two = (item.rarity === "Rare" || item.rarity === "Unique") && l2;
  const badges = [];
  if (item.itemLevel) badges.push(`ур. предмета ${item.itemLevel}`);
  if (item.gemLevel) badges.push(`уровень ${item.gemLevel}`);
  if (item.quality) badges.push(`качество ${item.quality}%`);
  if (item.mapTier) badges.push(`ранг ${item.mapTier}`);
  if (item.stackSize) badges.push(`в стопке ${item.stackSize.value}`);
  if (item.augmentSockets?.current) badges.push(`гнёзд ${item.augmentSockets.current}`);
  const red = [];
  if (item.isCorrupted) red.push("осквернён");
  if (item.isMirrored) red.push("отражён");
  if (item.isSanctified) red.push("освящён");
  if (item.isFractured) red.push("расколот");
  if (item.isUnidentified) red.push("не опознан");
  return `<div class="item-head">
    <div class="name r-${rar}">${esc(two ? l1 : item.info.name)}</div>
    ${two ? `<div class="base r-${rar}">${esc(l2)}</div>` : ""}
    <div class="badges">${badges.map((b) => `<span class="badge">${esc(b)}</span>`).join("")}${red.map((b) => `<span class="badge red">${esc(b)}</span>`).join("")}</div>
  </div>`;
}

// ---------------- цены poe.ninja ----------------
/** Цена poe2scout в возвышениях за штуку (null — нет данных). */
function scoutFor(item) {
  const items = S.scout?.items;
  if (!items || !item?.info) return null;
  let rec = null;
  if (item.rarity && item.rarity !== "Unique") return null;
  if (item.rarity === "Unique") {
    const base = item.info.unique?.base;
    rec = (base && items[`${item.info.refName} ${base}`]) || Object.entries(items).find(([k, v]) => k.startsWith(item.info.refName + " ") && ["armour", "weapon", "accessory", "jewel", "flask", "map", "sanctum"].includes(v.cat))?.[1];
  } else rec = items[item.info.refName];
  return rec?.ex != null ? rec : null;
}

function ninjaFor(item) {
  if (!S.ninja?.items) return null;
  return S.ninja.items[item.info.refName] || null;
}

function fmtNum(n) {
  if (n == null || !isFinite(n)) return "—";
  if (n >= 100) return Math.round(n).toLocaleString("ru-RU");
  if (n >= 10) return (Math.round(n * 10) / 10).toLocaleString("ru-RU");
  if (n >= 1) return (Math.round(n * 100) / 100).toLocaleString("ru-RU");
  return (Math.round(n * 1000) / 1000).toLocaleString("ru-RU");
}

const CUR_IMG = { divine: "images/divine.png", exalted: "images/exa.png", chaos: "images/chaos.png", annul: "images/annul.png" };
function curImg(id) {
  const n = S.ninjaById[id];
  if (n?.img) return n.img.startsWith("http") ? n.img : "https://web.poecdn.com" + n.img;
  return CUR_IMG[id] || "";
}
function curHtml(id) {
  const src = curImg(id);
  const name = S.ninjaById[id]?.name || id;
  return src ? `<img class="cur" src="${esc(src)}" title="${esc(name)}">` : `<span class="dim">${esc(id)}</span>`;
}

/** Цена в божественных сферах по курсу poe.ninja (для сравнения разных валют). */
function toDivine(amount, curId) {
  if (curId === "divine") return amount;
  const n = S.ninjaById[curId];
  if (n?.v) return amount * n.v;
  const sc = S.scoutById?.[curId];
  const div = S.scout?.divine;
  return sc?.ex != null && div ? (amount * sc.ex) / div : null;
}

/** Удобная запись стоимости: меньше одной божественной — в возвышениях. */
function valueHtml(div) {
  if (div == null) return "—";
  const exRate = S.ninja?.rates?.exalted;
  if (div < 1 && exRate) return `${fmtNum(div * exRate)} ${curHtml("exalted")}`;
  return `${fmtNum(div)} ${curHtml("divine")}`;
}

/** Цена за штуку в божественных по poe2scout. */
function scoutDiv(item) {
  const sc = scoutFor(item), div = S.scout?.divine || S.ninja?.rates?.exalted;
  return sc && div ? sc.ex / div : null;
}

// ---------------- пары обмена ----------------
// У предмета на бирже несколько рынков (за div, за chaos, за ex), и цены в них расходятся в разы.
// Божественная сфера не делится: дешёвую вещь за div по одной не продать — только стопкой (5 шт. за 1 div).
// Поэтому цена «за 1 шт.» — по парам, где штука стоит хотя бы одну целую сферу, а div-пара — отдельный совет про стопку.
async function loadPairs(item) {
  const n = ninjaFor(item);
  if (!n || S.pairs?.[n.id]) return;
  S.pairs ||= {};
  try {
    const q = new URLSearchParams({ league: S.cfg.league, type: n.cat, id: n.id });
    const d = await (await fetch("/api/ninja-pairs?" + q)).json();
    S.pairs[n.id] = d.pairs || [];
  } catch { return; }
  if (S.item !== item) return;
  if (S.mode === "quick") renderQuick();
  for (const el of document.querySelectorAll(".ninja-wrap")) el.outerHTML = ninjaHtml(item);
  if (S.mode !== "quick" && $("#tips")) renderTips($("#tips"));
}

/**
 * Цена одной штуки и совет про стопку.
 * unit — пара, где одна штука продаётся сама (≥ 1 целой сферы), с живым оборотом и лучшей ценой;
 * alt — остальные такие пары; stack — div-пара, если продавать стопкой выгоднее.
 */
export function unitInfo(item) {
  const n = ninjaFor(item), list = n && S.pairs?.[n.id];
  const exRate = S.ninja?.rates?.exalted;
  if (!list?.length || !exRate) return null;
  const rows = list.map((p) => {
    const d = toDivine(p.rate, p.cur);
    return { ...p, ex: d == null ? null : d * exRate, thin: p.vol < 2 };
  }).filter((r) => r.ex > 0);
  const singles = rows.filter((r) => r.rate >= 1).sort((x, y) => (x.thin - y.thin) || (y.ex - x.ex));
  const unit = singles[0] || null;
  if (!unit) return null;    // дороже всех пар меньше одной сферы — пусть считает poe.ninja целиком
  const alt = singles.slice(1);
  const dv = rows.find((r) => r.cur === "divine" && r.rate < 1 && !r.thin);
  let stack = null;
  if (dv && dv.ex > unit.ex * 1.15) {
    const per = 1 / dv.rate, lo = Math.floor(per), hi = Math.ceil(per);
    stack = { per, label: lo === hi || per - lo < 0.15 ? `${lo}` : `${lo}–${hi}`, ex: dv.ex, gain: dv.ex / unit.ex, need: hi };
  }
  return { unit, alt, stack, rows };
}

function unitWhere(u) {
  return `${fmtNum(u.rate)} ${curHtml(u.cur)}`;
}

function stackHtml(U, qty, cls) {
  const st = U.stack;
  if (!st) return "";
  const have = qty >= st.need ? `У тебя ${qty} шт. — хватает.` : `У тебя ${qty} шт. — накопи до ${st.need}.`;
  return `<div class="${cls}">Стопкой за ${curHtml("divine")} выгоднее: ${esc(st.label)} шт. = 1 div, это ≈ ${fmtNum(st.ex)} ex за штуку — в ${fmtNum(st.gain)} раза больше. ${have}</div>`;
}

function ninjaHtml(item) {
  const n = ninjaFor(item);
  const sd = scoutDiv(item);
  if (!n && sd == null) return "";
  const qty = item.stackSize?.value || 1;
  const U = n ? unitInfo(item) : null;
  const rate = S.ninja?.rates?.exalted;
  const mainDiv = U && rate ? U.unit.ex / rate : n ? n.v : sd;
  const srcImg = n?.img || scoutFor(item)?.img || "";
  const img = srcImg ? (srcImg.startsWith("http") ? srcImg : "https://web.poecdn.com" + srcImg) : "";
  const both = n && sd != null;
  const sub = U
    ? `за 1 шт. — ${unitWhere(U.unit)} на бирже${U.unit.thin ? " (сделок мало)" : ""}${qty > 1 ? ` · ${qty} шт. ≈ ${valueHtml(mainDiv * qty)}` : ""}`
    : `за 1 шт. по ${n ? "poe.ninja" : "poe2scout"}${qty > 1 ? ` · стопка ${qty} ≈ ${valueHtml(mainDiv * qty)}` : ""}`;
  const alt = U?.alt.length ? `<div class="dim small">или ${U.alt.map((r) => `${unitWhere(r)} ≈ ${fmtNum(r.ex)} ex${r.thin ? " (сделок мало)" : ""}`).join(", ")}</div>` : "";
  return `<div class="ninja-wrap"><div class="ninja">
    ${img ? `<img src="${esc(img)}">` : ""}
    <div class="grow"><div class="big">${valueHtml(mainDiv)}</div>
      <div class="dim small">${sub}</div>${alt}
      ${both ? `<div class="dim small">poe2scout: ${valueHtml(sd)}</div>` : ""}</div>
    <div class="src-links">${n ? `<a data-url="${esc(n.url)}">poe.ninja</a>` : ""}${sd != null ? `<a data-url="${esc(S.scout.url)}">poe2scout</a>` : ""}</div>
  </div>${U ? stackHtml(U, qty, "pair-tip") : ""}</div>`;
}

// ---------------- предмет на земле (зажатый Alt) ----------------
// Плашка над подписью предмета: цена стопки крупно, за штуку мелко; цвет — ценность (мусор / средне / ценно).
// Только цены poe.ninja и poe2scout — запросы к трейду не тратим. Нет цены — плашки нет (не мешаем).
let groundItem = null;
let groundIndex = null;

const normName = (s) => String(s || "").toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9]+/g, "");
function lev(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; }
  }
  return d[b.length];
}

/** Всё, у чего есть цена (poe.ninja, poe2scout кроме уников), по русскому и английскому названию. */
function buildGroundIndex() {
  const idx = new Map();
  const add = (en) => {
    if (!en) return;
    idx.set(normName(en), en);
    const ru = C.ITEM_BY_REF("ITEM", en)?.[0]?.name;
    if (ru) idx.set(normName(ru), en);
  };
  for (const en of Object.keys(S.ninja?.items || {})) add(en);
  for (const [en, v] of Object.entries(S.scout?.items || {})) if (!["armour", "weapon", "accessory", "jewel", "flask", "map", "sanctum"].includes(v.cat)) add(en);
  return idx;
}

/** Подпись предмета с земли, распознанная с экрана: ищем предмет по названию (OCR ошибается в буквах — берём ближайшее). */
/** Английское название предмета с ценой по распознанному тексту (ближайшее по буквам) или null. */
function matchName(name) {
  if (!groundIndex || groundIndex.size < 50) groundIndex = buildGroundIndex();
  const q = normName(name);
  if (q.length < 3) return null;
  let en = groundIndex.get(q), best = en ? 0 : 1e9;
  if (!en) for (const [k, v] of groundIndex) {
    if (Math.abs(k.length - q.length) > 4) continue;
    const d = lev(q, k);
    if (d < best) { best = d; en = v; }
  }
  return en && best <= Math.max(2, q.length * 0.15) ? en : null;
}

export function groundFromScreen(g) {
  const en = matchName(g.name);
  if (!en) return;
  const title = C.ITEM_BY_REF("ITEM", en)?.[0]?.name || en;
  const item = { info: { refName: en, name: title }, stackSize: g.stack ? { value: g.stack, max: g.max } : null };
  renderGround(item, title);
}

// ---------------- награды камня рун (панель «Рунотворческие комбинации») ----------------
// Сервер присылает распознанные строки «название × кол-во»; считаем цену каждой строки по poe.ninja / poe2scout
// и отдаём готовую разметку окну цен, которое стоит справа от панели.
// Редкие руны: на poe.ninja по ним пара сделок в день, и пары обмена расходятся в разы (у «Руны цветения»: 2 div в паре
// за div и 0,18 div в паре за возвышения). Настоящий рынок — «Обмен валют» в игре, его API нет. Поэтому при маленьком
// обороте берём самую НИЗКУЮ цену из пар обмена poe.ninja — ближе к тому, за сколько руну реально заберут,
// и помечаем «≈». Трейд-сайт не используем: там висят старые лоты, которые никто не покупает.
const runeLow = new Map();             // англ. название -> { ex, t } самая низкая цена из пар, держим 10 минут
let runeToken = 0;

function runeEstimate(en, rate) {
  const n = S.ninja?.items?.[en];
  const sc = S.scout?.items?.[en]?.ex ?? null;
  const nx = n && rate ? n.v * rate : null;
  const sure = n && n.vol >= 20 && (sc == null || (Math.max(sc, nx) / Math.min(sc, nx) < 1.5));
  if (sure) return { ex: nx, sure: true };
  const low = runeLow.get(en);
  if (low && Date.now() - low.t < 10 * 60e3) return { ex: low.ex, sure: false };
  return { ex: nx ?? sc, sure: false };
}

/** Самая низкая цена за штуку среди пар обмена poe.ninja (за div, ex, chaos), в ex. */
async function runeLowest(en) {
  const n = S.ninja?.items?.[en];
  const rate = S.ninja?.rates?.exalted;
  if (!n || !rate) return null;
  const q = new URLSearchParams({ league: S.cfg.league, type: n.cat, id: n.id });
  const pairs = (await (await fetch("/api/ninja-pairs?" + q)).json()).pairs || [];
  const vals = pairs.map((p) => toDivine(p.rate, p.cur)).filter((d) => d > 0).map((d) => d * rate);
  const sc = S.scout?.items?.[en]?.ex;
  if (sc) vals.push(sc);
  return vals.length ? Math.min(...vals) : null;
}

export async function runePrices(rows, seq) {
  if (!OVERLAY) return;          // считает только окно программы
  const token = ++runeToken;
  const rate = S.ninja?.rates?.exalted || S.scout?.divine;
  const ens = rows.map((r) => matchName(r.name));
  const send = () => {
    const out = rows.map((r, i) => {
      const en = ens[i];
      const e = en ? runeEstimate(en, rate) : null;
      if (!e || e.ex == null || !rate) return { html: `<span class="rp-none">${en ? "нет цены" : "?"}</span>`, tier: "none" };
      const total = e.ex * (r.qty || 1);
      const tier = total >= rate ? "rich" : total >= 5 ? "mid" : "junk";
      // мало сделок — «≈» и бледнее: цена примерная, проверьте в «Обмене валют»
      return { html: `<span class="rp-v">${exHtml(total)}</span>`, tier };
    });
    action({ type: "runes-html", rows: out, seq });
  };
  const todo = [...new Set(ens.filter((en) => en && !runeEstimate(en, rate).sure && !(Date.now() - (runeLow.get(en)?.t || 0) < 10 * 60e3)))];
  // пары poe.ninja — без лимитов трейда, берём все сразу и рисуем один раз
  await Promise.all(todo.map(async (en) => {
    try { const ex = await runeLowest(en); if (ex != null) runeLow.set(en, { ex, t: Date.now() }); } catch {}
  }));
  if (token === runeToken) send();
}

async function renderGround(item, title = null) {
  groundItem = item;
  const n = ninjaFor(item);
  const rate = S.ninja?.rates?.exalted || S.scout?.divine;
  let unitEx = null, src = "";
  if (n) {
    if (!S.pairs?.[n.id]) {
      S.pairs ||= {};
      try {
        const q = new URLSearchParams({ league: S.cfg.league, type: n.cat, id: n.id });
        S.pairs[n.id] = (await (await fetch("/api/ninja-pairs?" + q)).json()).pairs || [];
      } catch { S.pairs[n.id] = []; }
      if (groundItem !== item) return;
    }
    const U = unitInfo(item);
    unitEx = U ? U.unit.ex : rate ? n.v * rate : null;
    src = U?.stack ? `стопкой за div ×${fmtNum(U.stack.gain)}` : "";
  } else {
    const sc = scoutFor(item);
    if (sc) { unitEx = sc.ex; src = item.rarity === "Unique" ? "уник · средняя по poe2scout" : "poe2scout"; }
  }
  if (unitEx == null || !rate) return;
  const qty = item.stackSize?.value || 1;
  const total = unitEx * qty;
  const tier = total >= rate ? "rich" : total >= 5 ? "mid" : "junk";
  const el = $("#view-ground");
  const again = document.body.classList.contains("ground") && el.firstElementChild;   // плашка уже на экране — без анимации появления
  const html = `<div class="gp ${tier}${again ? " still" : ""}">
    <div class="gp-v">${qty > 1 ? `<span class="gp-q">${qty}×</span>` : ""}${exHtml(total)}</div>
    <div class="gp-s">${qty > 1 ? `${exHtml(unitEx)} за шт.` : "за шт."}${src ? ` · ${esc(src)}` : n ? " · poe.ninja" : ""}</div>
  </div>`;
  if (!(again && el.dataset.html === html.replace(" still", ""))) {   // то же самое — не перерисовываем, только показываем
    el.dataset.html = html.replace(" still", "");
    el.innerHTML = html;
  }
  document.body.classList.add("quick", "ground");
  show("ground");
  requestAnimationFrame(() => {
    const g = $(".gp", el);
    if (g) g.style.minHeight = "0";
    const h = Math.ceil((g?.offsetHeight || 50) * devicePixelRatio);
    if (g) g.style.minHeight = "";
    action({ type: "ground", height: h });
  });
}

// ---------------- оценка ----------------
function preparePrice(item, locked, silent = false) {
  S.searchToken++;
  S.modPrice = {};
  S.search = null;
  S.bulk = null;
  S.presets = C.createPresets(item, {
    league: S.cfg.league,
    collapseListings: "api",
    activateStockFilter: false,
    searchStatRange: S.cfg.searchStatRange ?? 10,
    useEn: S.cfg.tradeSite === "www",
    currency: undefined,
    listingType: undefined,
    defaultAllSelected: false,
  });
  const p = active();
  // заказчику нужен только мгновенный выкуп
  if (p.filters.trade.listingType !== "online") p.filters.trade.listingType = "securable";
  S.api = C.apiToSatisfySearch(item, p.stats, p.filters);
  const auto = S.api === "bulk" || locked || item.rarity === "Unique" || item.isUnidentified ||
    !C.trade.CATEGORY_TO_TRADE_ID.has(item.category) || item.category === "Charm" || S.cfg.smartInitialSearch === false;
  S.smart = null;
  if (silent) return;
  render(true);
  if (S.api === "bulk") { if (auto) runBulk(); return; }
  if (auto || S.cfg.autoSearchWhenFree !== false) {
    // ищем сразу: умный поиск сам подберёт похожие (редкие — только если лимит трейда свободен)
    const tok = S.searchToken;
    if (auto) smartSearch();
    else budget().then((b) => { if (b.ok && tok === S.searchToken && !S.search) smartSearch(); });
  }
}

function active() {
  return S.presets.presets.find((p) => p.id === S.presets.active);
}

// служебные фильтры ядра EE2 приходят по-английски
const PROP_RU = {
  "Armour: #": "Броня: #", "Attacks per Second: #": "Атак в секунду: #", "Base Percentile: #%": "База: #% от максимума",
  "Block: #%": "Шанс блока: #%", "Critical Hit Chance: #%": "Шанс крит. удара: #%", "Elemental DPS: #": "ДПС стихий: #",
  "Energy Shield: #": "Энергетический щит: #", "Evasion Rating: #": "Уклонение: #", "Gold Found: #%": "Найдено золота: #%",
  "Magic Monsters: #": "Волшебные монстры: #", "Map Item Rarity: #%": "Редкость предметов: #%", "Monster Effectiveness: #%": "Эффективность монстров: #%",
  "Monster Pack Size: #": "Размер групп монстров: #", "Monster Rarity: #%": "Редкость монстров: #%", "Physical DPS: #": "Физ. ДПС: #",
  "Rare Monsters: #": "Редкие монстры: #", "Reload Time: #": "Перезарядка: #", "Revives Available: #": "Возрождений: #",
  "Runic Ward: #": "Рунический барьер: #", "Spirit: #%": "Дух: #%", "Total DPS: #": "Общий ДПС: #",
  "Waystone Drop Chance: #%": "Шанс выпадения путевого камня: #%", "# Empty Modifier": "Свободных мест под свойства: #",
  "Rarity: Magic": "Редкость: волшебный",
};

function statText(f) {
  if (PROP_RU[f.text]) f = { ...f, text: PROP_RU[f.text] };
  // значения берём из строки самого предмета («от 14 до 26»), а не из шаблона с одним средним числом
  const src = f.sources?.[0];
  const holes = (f.text.match(/#/g) || []).length;
  if (holes > 1 && src?.stat?.roll && f.sources.length === 1) {
    const line = src.stat.translation?.string || f.text;
    const raw = rawLineValues(src.modifier, line);
    if (raw && raw.length === holes) {
      let i = 0;
      return esc(f.text).replace(/#/g, () => `<b>${fmtNum(raw[i++])}</b>`) + (f.roll ? ` <span class="dim small">(ср. ${fmtNum(f.roll.value)})</span>` : "");
    }
  }
  let i = 0;
  const vals = [];
  if (f.roll) vals.push(f.roll.value);
  if (f.option) vals.push(f.option.value);
  const out = esc(f.text).replace(/#/g, () => {
    const v = vals[i++];
    return v == null ? "…" : `<b>${fmtNum(v)}</b>`;
  });
  return holes > 1 && f.roll ? out + ` <span class="dim small">(в среднем)</span>` : out;
}

/** Числа из исходной строки предмета, соответствующей шаблону свойства. */
function rawLineValues(_mod, template) {
  if (!S.item) return null;
  const pat = template.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/#/g, "([+-]?\\d+(?:\\.\\d+)?)(?:\\([^)]*\\))?");
  const re = new RegExp("^" + pat + "$");
  for (const line of S.item.rawText.split(/\r?\n/)) {
    const m = re.exec(line.replace(/ \((implicit|rune|fractured|desecrated|crafted|enchant)\)$/, ""));
    if (m) return m.slice(1).map(Number);
  }
  return null;
}

function filtersHtml(p) {
  const rows = p.stats.filter((f) => !f.hidden).map((f, idx) => {
    const tag = TAG_RU[f.tag] ?? f.tag;
    const r = f.roll;
    return `<div class="frow ${f.disabled ? "off" : ""}" data-i="${p.stats.indexOf(f)}">
      <input type="checkbox" data-k="on" ${f.disabled ? "" : "checked"}>
      <div class="ftext">${tag ? `<span class="ftag ${esc(f.tag)}">${esc(tag)}</span>` : ""}${statText(f)}</div>
      ${r ? `<input type="number" step="any" data-k="min" value="${r.min ?? ""}" placeholder="мин"><input type="number" step="any" data-k="max" value="${r.max ?? ""}" placeholder="макс">` : "<span></span><span></span>"}
    </div>`;
  });
  return `<div class="filters">${rows.join("") || '<div class="loading">Свойств для фильтра нет</div>'}</div>`;
}

function miscHtml(fl) {
  const num = (key, label) => fl[key] ? `<label><input type="checkbox" data-m="${key}" ${fl[key].disabled ? "" : "checked"}>${label} <input type="number" data-mv="${key}" value="${fl[key].value ?? ""}"></label>` : "";
  const out = [
    num("itemLevel", "Ур. предмета от"),
    num("quality", "Качество от"),
    num("gemLevel", "Уровень от"),
    num("mapTier", "Ранг"),
    num("augmentSockets", "Гнёзд от"),
    num("stackSize", "Стопка от"),
    num("areaLevel", "Ур. области"),
  ];
  if (fl.corrupted) out.push(`<label><input type="checkbox" data-c="corrupted" ${fl.corrupted.value ? "checked" : ""}>осквернён</label>`);
  if (fl.searchRelaxed) out.push(`<label title="искать любую базу этого класса, а не только ${esc(fl.searchExact.baseType || "")}"><input type="checkbox" data-c="relaxed" ${fl.searchRelaxed.disabled ? "" : "checked"}>любая база</label>`);
  if (fl.rarity) out.push(`<label>редкость <select data-c="rarity">${["", "nonunique", "unique", "normal", "magic", "rare"].map((v) => `<option value="${v}" ${fl.rarity.value === v ? "selected" : ""}>${{ "": "любая", nonunique: "не уник.", unique: "уник.", normal: "обычный", magic: "волшебный", rare: "редкий" }[v]}</option>`).join("")}</select></label>`);
  out.push(`<label>продажа <select data-c="listing">${[["securable", "мгновенный выкуп"], ["online", "в сети"], ["available", "любые"]].map(([v, t]) => `<option value="${v}" ${fl.trade.listingType === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>`);
  return `<div class="misc">${out.filter(Boolean).join("")}</div>`;
}

/** Полная перерисовка оценки (новый предмет, смена набора фильтров). anim — проиграть появление. */
function render(anim = false) {
  const item = S.item;
  if (!item) return;
  const el = $("#view-price");
  let html = headHtml(item) + ninjaHtml(item);
  if (S.api === "bulk") {
    html += `<div id="res"></div>`;
  } else {
    const p = active();
    html += `<div id="estBox"></div>`;
    html += `<details class="flt" id="flt" ${S.fltOpen ? "open" : ""}><summary><span class="flt-k">Фильтры</span><span id="fltSum" class="flt-sum"></span><span class="grow"></span><span id="rlGauge" class="dim small"></span></summary>`;
    html += smartBarHtml();
    html += `<div class="presets">${S.presets.presets.map((x) => `<button data-p="${esc(x.id)}" class="${x.id === S.presets.active ? "on" : ""}">${esc(PRESET_RU[x.id] || x.id)}</button>`).join("")}</div>`;
    html += filtersHtml(p) + miscHtml(p.filters);
    html += `<div class="actions"><button class="main" id="doSearch">Искать по фильтрам</button><a id="openTrade">Открыть на сайте трейда</a></div></details>`;
    html += `<div id="res"></div>`;
  }
  if (item.unknownModifiers?.length) {
    html += `<div class="small dim" style="margin-top:6px">Не распознано: ${item.unknownModifiers.map((m) => esc(m.text)).join("; ")}</div>`;
  }
  el.innerHTML = `<div class="pc ${anim ? "enter" : ""}"><div class="pc-main">${html}</div><aside id="tips" class="tips"></aside></div>`;
  S.shownRows = anim ? 0 : S.shownRows;
  bindPrice(el);
  bindSmartBar();
  const flt = $("#flt", el);
  if (flt) flt.ontoggle = () => { S.fltOpen = flt.open; };
  renderResults();
  gauge();
}

/** Обновить только выдачу и советы — без перерисовки фильтров (плавно, без мигания). */
function renderResults() {
  if (S.mode === "quick") return renderQuick();
  const box = $("#res");
  if (!box || !S.item) return;
  box.innerHTML = S.api === "bulk" ? bulkHtml() : resultsHtml();
  const eb = $("#estBox");
  if (eb) eb.innerHTML = estBoxHtml();
  const fs = $("#fltSum");
  if (fs) fs.textContent = fltSummary();
  const el = $("#view-price");
  for (const b of box.querySelectorAll("[data-more]")) b.onclick = () => fetchMore();
  const s = $("#doSearch", box);
  if (s) s.onclick = () => runSearch();
  for (const inp of box.querySelectorAll("[data-c=listing]")) inp.onchange = () => { active().filters.trade.listingType = inp.value; runBulk(); };
  for (const a of box.querySelectorAll("a[data-url]")) a.onclick = () => openUrl(a.dataset.url);
  renderTips($("#tips", el));
}

function tipsCtx() {
  const item = S.item;
  const rate = S.ninja?.rates?.exalted;
  return {
    item,
    ninja: S.ninja,
    ninjaRef: ninjaFor(item) ? item.info.refName : null,
    unitEx: unitInfo(item)?.unit.ex ?? null,
    bulk: S.bulk?.res || null,
    search: S.search?.ids ? { total: S.search.total, results: grouped(S.search.results) } : S.search?.total === 0 ? { total: 0, results: [] } : null,
    toEx: (amt, cur) => { const d = toDivine(amt, cur); return d != null && rate ? d * rate : null; },
    names: (ref) => C.ITEM_BY_REF("ITEM", ref)?.[0]?.name,
    modPrice: S.modPrice || {},
    analysis: analysisNow(),
    scout: S.scout,
    scoutEx: scoutFor(item)?.ex ?? null,
    priceEx: (() => { const sm = S.search?.results?.length ? summary(S.search.results) : null; return sm && rate ? sm.typical * rate : null; })(),
    curLabel: (id) => { const n = S.ninjaById[id]?.name; return (n && C.ITEM_BY_REF("ITEM", n)?.[0]?.name) || n || id; },
  };
}

const TONE_ICON = { money: "money", craft: "craft", warn: "warn", info: "info" };
// значки советов — рисованные, одним штрихом (монета, молот, треугольник, точка)
const TONE_SVG = {
  money: '<svg viewBox="0 0 12 12" width="10" height="10"><circle cx="6" cy="6" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 3.6v4.8" stroke="currentColor" stroke-width="1.4"/></svg>',
  craft: '<svg viewBox="0 0 12 12" width="10" height="10"><path d="M2.5 9.5l5-5M6 2.5l3.5 3.5M5.2 3.3l2.2-1.2 2.5 2.5-1.2 2.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  warn: '<svg viewBox="0 0 12 12" width="10" height="10"><path d="M6 2v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="6" cy="9.6" r="1" fill="currentColor"/></svg>',
  info: '<svg viewBox="0 0 12 12" width="10" height="10"><circle cx="6" cy="3" r="1" fill="currentColor"/><path d="M6 5.4v4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};
function renderTips(box) {
  if (!box) return;
  let tips = [];
  try { tips = buildTips(tipsCtx()); } catch (e) { console.error(e); }
  const seen = S.tipsSeen || (S.tipsSeen = new Set());
  tips = tips.slice(0, 3);
  box.innerHTML = tips.length
    ? tips.map((t, i) => {
        const key = t.title + t.text;
        const fresh = !seen.has(key);
        seen.add(key);
        return `<div class="tip ${TONE_ICON[t.tone] || "info"} ${fresh ? "fresh" : ""}" style="--d:${i * 50}ms" title="${esc(t.text)}">
          <div class="tip-t"><span class="tip-i">${TONE_SVG[t.tone] || TONE_SVG.info}</span>${esc(t.title)}</div>
          <div class="tip-x">${esc(shortText(t.text))}</div>
          ${t.action ? `<a class="tip-a" data-tip="${i}">${esc(t.action.label)} →</a>` : ""}
        </div>`;
      }).join("")
    : "";
  box.classList.toggle("empty", !tips.length);
  for (const b of box.querySelectorAll("[data-tip]")) b.onclick = () => tipAction(tips[+b.dataset.tip].action);
}

/** Первая фраза совета, не длиннее ~90 знаков: остальное — в подсказке при наведении. */
function shortText(t) {
  const first = String(t).split(/(?<=[.!?])\s/)[0];
  return first.length > 95 ? first.slice(0, 92).replace(/\s+\S*$/, "") + "…" : first;
}

/** Блок цены под названием: идёт поиск / блок / ошибка / оценка. */
function estBoxHtml() {
  const s = S.search, sm = S.smart;
  if (!s) return "";
  const mp0 = modelPrice();
  const modelLine = mp0 != null ? `<div class="est"><div class="est-top"><span class="est-v">≈ ${exHtml(mp0)}</span><span class="conf mid">по модели</span></div><div class="est-sub">оценка по свойствам, выученная на рынке — без запроса к трейду</div></div>` : "";
  if (s.blocked) return modelLine + waitHtml(s.blocked);
  if (s.error) return `<div class="error">${esc(s.error)}</div>`;
  const steps = sm?.steps?.length ? sm.steps.map((r) => `${esc(r.label)}: ${r.total >= 10000 ? "10000+" : r.total}`).join(" › ") : "";
  if (!s.ids || (s.loading && !s.results?.length)) return `<div class="est est-wait"><div class="skel"><i></i></div><div class="est-sub">ищу похожие${steps ? " · " + steps : "…"}</div></div>`;
  if (!s.total) return modelLine || `<div class="est"><div class="est-v">похожих нет</div><div class="est-sub">раскрой фильтры и ослабь условия</div></div>`;
  const an = analysisNow();
  return an ? estimateHtml(an, s.total) : `<div class="est est-wait"><div class="skel"><i></i></div></div>`;
}

/** Одна строка вместо панели фильтров: как сравнивали и сколько нашли. */
function fltSummary() {
  const ch = S.smart?.chosen, s = S.search;
  const parts = [];
  if (ch) parts.push(`${ch.label}, по ${ch.keep} св.`);
  else if (S.smart?.running) parts.push("подбираю…");
  if (s?.total != null) parts.push(`${s.total >= 10000 ? "10000+" : s.total} лотов`);
  return parts.length ? "· " + parts.join(" · ") : "";
}

/** Фоновая проверка «сколько стоят редкие с этим свойством» — без смены фильтров на экране. */
async function maybeModCheck(token) {
  if (!S.item || S.api === "bulk" || S.item.rarity === "Unique") return;
  let tips = [];
  try { tips = buildTips(tipsCtx()); } catch { return; }
  const t = tips.find((x) => x.action?.id === "search-mod" && !(S.modPrice || {})[x.action.ref]);
  if (!t) return;
  const b = await budget();
  if (!b.ok || b.left < 4 || token !== S.searchToken) return;
  const ref = t.action.ref;
  S.modPrice = S.modPrice || {};
  S.modPrice[ref] = { loading: true };
  renderTips($("#tips"));
  try {
    const exact = S.presets.presets.find((p) => p.id === "filters.preset_base_item") || active();
    const stats = exact.stats.map((x) => x.statRef === ref
      ? { ...x, disabled: false, roll: x.roll ? { ...x.roll, min: Math.floor(x.roll.value * 0.9), max: "" } : x.roll }
      : { ...x, disabled: true });
    const f = exact.filters;
    const filters = { ...f, trade: { ...f.trade }, rarity: f.rarity ? { value: "nonunique" } : f.rarity,
      searchRelaxed: f.searchRelaxed ? { ...f.searchRelaxed, disabled: false } : f.searchRelaxed,
      itemLevel: f.itemLevel ? { ...f.itemLevel, disabled: true } : f.itemLevel,
      corrupted: f.corrupted ? { ...f.corrupted, value: false } : f.corrupted };
    const req = C.trade.createTradeRequest(filters, stats, S.item);
    const list = await C.trade.requestTradeResultList(req, filters.trade.league);
    const res = list.result.length ? await C.trade.requestResults(list.id, list.result.slice(0, 10), { accountName: "" }) : [];
    const sum = summary(res);
    const rate = S.ninja?.rates?.exalted;
    S.modPrice[ref] = { total: list.total, typicalEx: sum && rate ? sum.typical * rate : null, minEx: sum && rate ? sum.min * rate : null, id: list.id };
  } catch (e) {
    S.modPrice[ref] = { error: errText(e) };
  }
  if (token === S.searchToken) { renderTips($("#tips")); gauge(); }
}

/** Кнопки в советах: перенастроить фильтры и сразу искать. */
function tipAction(a) {
  if (!a || !S.presets) return;
  show("price");
  const exact = S.presets.presets.find((p) => p.id === "filters.preset_base_item") || active();
  S.presets.active = exact.id;
  const f = exact.filters;
  if (a.id === "search-mod") {
    for (const s of exact.stats) s.disabled = true;
    const st = exact.stats.find((s) => s.statRef === a.ref);
    if (st) {
      st.disabled = false;
      if (st.roll && typeof st.roll.value === "number") st.roll.min = Math.floor(st.roll.value * 0.9);
      st.roll && (st.roll.max = "");
    }
    if (f.rarity) f.rarity.value = "nonunique";
    if (f.searchRelaxed) f.searchRelaxed.disabled = false;
    if (f.itemLevel) f.itemLevel.disabled = true;
  } else if (a.id === "preset") {
    for (const s of exact.stats) if (!s.hidden) s.disabled = false;
  } else if (a.id === "search-base") {
    for (const s of exact.stats) s.disabled = true;
    if (f.rarity) f.rarity.value = "normal";
    if (f.searchRelaxed) f.searchRelaxed.disabled = true;
    if (f.itemLevel) { f.itemLevel.value = S.item.itemLevel; f.itemLevel.disabled = false; }
  }
  S.search = null;
  render();
  runSearch();
}

function bindPrice(el) {
  for (const a of el.querySelectorAll("a[data-url]")) a.onclick = () => openUrl(a.dataset.url);
  for (const b of el.querySelectorAll("[data-p]")) b.onclick = () => { S.presets.active = b.dataset.p; S.search = null; render(); };
  const p = active();
  for (const row of el.querySelectorAll(".frow")) {
    const f = p.stats[+row.dataset.i];
    for (const inp of row.querySelectorAll("input")) {
      inp.onchange = () => {
        const k = inp.dataset.k;
        if (k === "on") f.disabled = !inp.checked;
        else if (f.roll) f.roll[k] = inp.value === "" ? "" : Number(inp.value);
        if (k !== "on" && inp.value !== "") f.disabled = false;
        S.search = null;
        render();
      };
    }
  }
  for (const inp of el.querySelectorAll("[data-m]")) inp.onchange = () => { p.filters[inp.dataset.m].disabled = !inp.checked; S.search = null; render(); };
  for (const inp of el.querySelectorAll("[data-mv]")) inp.onchange = () => { const x = p.filters[inp.dataset.mv]; x.value = Number(inp.value); x.disabled = false; S.search = null; render(); };
  for (const inp of el.querySelectorAll("[data-c]")) inp.onchange = () => {
    const k = inp.dataset.c;
    if (k === "corrupted") p.filters.corrupted.value = inp.checked;
    if (k === "relaxed") p.filters.searchRelaxed.disabled = !inp.checked;
    if (k === "rarity") p.filters.rarity.value = inp.value;
    if (k === "listing") p.filters.trade.listingType = inp.value;
    S.search = null;
    if (S.api === "bulk") return runBulk();
    render();
  };
  const s = $("#doSearch", el);
  if (s) s.onclick = () => runSearch();
  const o = $("#openTrade", el);
  if (o) o.onclick = () => openUrl(tradeLink());
  for (const b of el.querySelectorAll("[data-more]")) b.onclick = () => fetchMore();
  for (const tr of el.querySelectorAll("tr[data-whisper]")) tr.ondblclick = () => copyText(tr.dataset.whisper);
}

function tradeLink() {
  const p = active();
  const ep = C.getTradeEndpoint();
  const league = encodeURIComponent(p.filters.trade.league);
  if (S.search?.id) return `https://${ep}/trade2/search/poe2/${league}/${S.search.id}`;
  const q = C.trade.createTradeRequest(p.filters, p.stats, S.item);
  return `https://${ep}/trade2/search/poe2/${league}?q=${encodeURIComponent(JSON.stringify(q))}`;
}

async function runSearch() {
  if (S.api === "bulk") return runBulk();
  const token = ++S.searchToken;
  const p = active();
  const blocked = await blockedUntil();
  if (blocked) { S.search = { blocked }; renderResults(); return; }
  S.search = { loading: true, results: [] };
  S.shownRows = 0;
  renderResults();
  try {
    const req = C.trade.createTradeRequest(p.filters, p.stats, S.item);
    const list = await tradeCall(() => C.trade.requestTradeResultList(req, p.filters.trade.league));
    if (token !== S.searchToken) return;
    S.search = { id: list.id, total: list.total, ids: list.result, results: [], fetched: 0, loading: true };
    renderResults();
    await fetchMore(token, 20);
  } catch (e) {
    if (token !== S.searchToken) return;
    const blocked = await blockedUntil();
    S.search = blocked ? { blocked } : { error: errText(e) };
    renderResults();
  }
}

async function fetchMore(token = S.searchToken, count = 10) {
  const s = S.search;
  if (!s?.ids) return;
  s.loading = true;
  try {
    while (count > 0 && s.fetched < s.ids.length && s.fetched < 100) {
      const ids = s.ids.slice(s.fetched, s.fetched + 10);
      const res = await tradeCall(() => C.trade.requestResults(s.id, ids, { accountName: "" }));
      if (token !== S.searchToken) return;
      s.results.push(...res);
      s.fetched += ids.length;
      count -= ids.length;
      renderResults();
    }
  } catch (e) {
    s.error = errText(e);
  }
  s.loading = false;
  renderResults();
  gauge();
  maybeModCheck(token);
  if (S.current) { const an = analysisNow(); const rate = S.ninja?.rates?.exalted || S.scout?.divine; S.current.price = an && rate ? an.est / rate : summary(s.results)?.typical ?? null; }
}

// ---------------- быстрая цена (Alt+D): только название и цена ----------------
async function quickSearch() {
  if (ninjaFor(S.item) || S.api === "bulk") return;   // валюта и прочее оптом — хватает цены poe.ninja
  await smartSearch({ cap: 3, target: 5 });
}

// ---------------- умный поиск похожих ----------------
/** Ищет похожие: сначала почти точно, потом ослабляет пороги на 15% и убирает наименее важные свойства,
 *  пока лотов не станет target. Каждый шаг — один поиск; выдача грузится только для выбранного шага. */
async function smartSearch({ cap = 6, target = 8 } = {}) {
  if (!S.item || !S.presets) return;
  if (S.api === "bulk") return runBulk();
  const p = S.presets.presets[0];
  S.presets.active = p.id;
  Smart.setLearned(groupModel()?.importance);
  const picked = Smart.pickStats(p.stats, S.item, S.model?.params?.maxPick || 6);
  if (!picked.length) return runSearch();
  const token = ++S.searchToken;
  const blocked = await blockedUntil();
  if (blocked) { S.search = { blocked }; S.mode === "quick" ? renderQuick() : render(); return; }
  if (S.item.rarity !== "Unique" && p.filters.searchRelaxed) p.filters.searchRelaxed.disabled = false;   // любая база этого класса
  if (p.filters.itemLevel) p.filters.itemLevel.disabled = true;
  const steps = Smart.plan(picked.length, cap);
  S.smart = { picked, steps: [], running: true, target };
  S.search = { loading: true, results: [] };
  S.shownRows = 0;
  S.mode === "quick" ? renderQuick() : render();
  let chosen = null, best = null;
  for (const st of steps) {
    Smart.applyStep(p.stats, picked, st);
    let list;
    try {
      const req = C.trade.createTradeRequest(p.filters, p.stats, S.item);
      list = await tradeCall(() => C.trade.requestTradeResultList(req, p.filters.trade.league));
    } catch (e) {
      if (token !== S.searchToken) return;
      const bl = await blockedUntil();
      S.smart.running = false;
      if (!best) { S.search = bl ? { blocked: bl } : { error: errText(e) }; S.mode === "quick" ? renderQuick() : render(); return; }
      break;
    }
    if (token !== S.searchToken) return;
    const rec = { ...st, total: list.total, list, label: Smart.stepLabel(st, picked.length, picked) };
    S.smart.steps.push(rec);
    renderSmartBar();
    if (!best || list.total > best.total) best = rec;
    if (list.total >= target) { chosen = rec; break; }
    const b = await budget();
    if (b.longLeft != null && b.longLeft < 3) break;   // длинные окна лимита на исходе — берём лучшее из найденного
  }
  chosen = chosen || (best?.total ? best : null);
  S.smart.running = false;
  S.smart.chosen = chosen;
  showSmartStep(chosen, token);
}

/** Показать выдачу шага (без нового поиска — id и список уже есть). */
async function showSmartStep(rec, token = S.searchToken) {
  const p = S.presets.presets[0];
  if (rec) Smart.applyStep(p.stats, S.smart.picked, rec);
  S.smart.chosen = rec;
  if (!rec) {
    S.search = { id: null, total: 0, ids: [], results: [], fetched: 0 };
    S.mode === "quick" ? renderQuick() : render();
    return;
  }
  S.search = { id: rec.list.id, total: rec.list.total, ids: rec.list.result, results: [], fetched: 0, loading: true };
  S.shownRows = 0;
  S.mode === "quick" ? renderQuick() : render();
  await fetchMore(token, 20);   // оценке нужно не меньше 20 лотов — иначе быстрое и полное окно расходятся
}

function smartBarHtml() {
  const sm = S.smart;
  const parts = [`<button class="main" id="doSmart" title="Сам подберёт похожие: сначала почти точно, потом ослабит условия">Умный поиск</button>`];
  if (sm) {
    parts.push(`<span class="sm-steps">${sm.steps.map((r, i) => `<button class="sm-step ${sm.chosen === r ? "on" : ""} ${r.total ? "" : "zero"}" data-step="${i}" title="${r.keep} св., порог ${Math.round(r.level * 100)}% от значений предмета">${esc(r.label)}: <b>${r.total >= 10000 ? "10000+" : r.total}</b></button>`).join('<span class="sm-arrow">›</span>')}${sm.running ? '<span class="sm-run">…</span>' : ""}</span>`);
  } else parts.push(`<span class="dim small">сравнит с похожими сам — без кучи галочек</span>`);
  return `<div class="smart" id="smartBar">${parts.join("")}</div>`;
}

function renderSmartBar() {
  const bar = $("#smartBar");
  if (!bar) return;
  bar.outerHTML = smartBarHtml();
  bindSmartBar();
}

function bindSmartBar() {
  const b = $("#doSmart");
  if (b) b.onclick = () => smartSearch();
  for (const s of document.querySelectorAll("[data-step]")) s.onclick = () => { if (!S.smart.running) showSmartStep(S.smart.steps[+s.dataset.step]); };
}

function renderQuick() {
  const item = S.item;
  const el = $("#view-quick");
  if (!item || !el) return;
  const rar = item.rarity || (item.info.namespace === "GEM" ? "Gem" : "Currency");
  const n = ninjaFor(item);
  let price = "";
  if (n) {
    const qty = item.stackSize?.value || 1;
    const U = unitInfo(item), rate = S.ninja?.rates?.exalted;
    const v = U && rate ? U.unit.ex / rate : n.v;
    price = `<div class="q-price">${valueHtml(v)}</div><div class="q-sub">за 1 шт.${U ? ` — ${unitWhere(U.unit)}` : " · poe.ninja"}${qty > 1 ? ` · ${qty} шт. ≈ ${valueHtml(v * qty)}` : ""}</div>${U ? stackHtml(U, qty, "q-decide q-stack") : ""}`;
  } else if (S.api === "bulk" && scoutDiv(item) != null) {
    const sd0 = scoutDiv(item), qty = item.stackSize?.value || 1;
    price = `<div class="q-price">${valueHtml(sd0)}</div><div class="q-sub">за штуку · poe2scout${qty > 1 ? ` · стопка ${qty} ≈ ${valueHtml(sd0 * qty)}` : ""}</div>`;
  } else if (S.api === "bulk") {
    price = `<div class="q-sub">Цены poe.ninja и poe2scout нет — ${esc(S.cfg.hotkeys.priceFull || "Alt + S")} покажет предложения обмена</div>`;
  } else {
    const s = S.search;
    if (!s || s.loading && !s.ids) price = `<div class="skel"><i></i><i></i></div>`;
    else if (s.blocked) price = waitHtml(s.blocked);
    else if (s.error) price = `<div class="error">${esc(s.error)}</div>`;
    else if (!s.total) price = `<div class="q-sub">На трейде похожих нет</div>`;
    else {
      const an = analysisNow();
      if (!an) price = `<div class="skel"><i></i><i></i></div>`;
      else {
        const g = grouped(s.results).slice(0, 6);
        S.lots = g;
        price = `<div class="q-price ignite">≈ ${exHtml(an.est)}</div>
          <div class="q-range">${exHtml(an.low)} – ${exHtml(an.high)} <span class="conf ${an.confidence}">${Pricing.CONFIDENCE_RU[an.confidence]}</span></div>
          ${an.bestCur ? `<div class="q-decide">выгоднее за ${esc(curWord(an.bestCur))} · +${Math.round(an.gain * 100)}%</div>` : ""}
          <div class="q-sub">найдено ${s.total}${s.total >= 10000 ? "+" : ""}${S.smart?.chosen ? ` · по ${S.smart.chosen.keep} главн. св., ${esc(S.smart.chosen.label.split(",")[0])}` : ""}</div>
          <div class="q-list">${g.map((r, i) => `<span class="q-chip st-${r.accountStatus}" data-lot="${i}">${fmtNum(r.priceAmount)} ${curHtml(r.priceCurrency)}</span>`).join("")}</div>`;
      }
    }
  }
  const sd = !n && S.api !== "bulk" ? scoutDiv(item) : null;
  el.innerHTML = `<div class="q ${S.quickShown === item ? "" : "enter"}">
    <div class="q-name r-${rar}">${esc(itemTitle(item))}</div>
    ${price}
    ${sd != null ? `<div class="q-sub">poe2scout: ≈ ${valueHtml(sd)} за сутки</div>` : ""}
    <div class="q-hint">${esc(S.cfg.hotkeys.priceFull || "Alt + S")} — подробно и советы</div>
  </div>`;
  S.quickShown = item;
  // окно по высоте содержимого
  requestAnimationFrame(() => {
    const h = Math.ceil(($(".q", el)?.offsetHeight || 120) * devicePixelRatio) + 4;
    action({ type: "resize", height: h });
  });
}

// ---------------- подсказка с предметом из лота (наведение на строку выдачи) ----------------
const LINE_SECTIONS = [
  ["itemProps", "prop"], ["enchantMods", "enchant"], ["runeMods", "rune"], ["implicitMods", "implicit"],
  ["fracturedMods", "fractured"], ["explicitMods", "explicit"], ["desecratedMods", "desecrated"], ["mutatedMods", "explicit"], ["veiledMods", "desecrated"],
];

/** Текст трейда без разметки: [Ключ|Текст] -> Текст, варианты по роду <if:MS>{А}… -> А. */
const TRADE_KEYS = {
  "item.item_level": "Уровень предмета", "item.unidentified": "Не опознан", "item.aps": "Атак в секунду", "item.armour": "Броня",
  "item.block": "Шанс блока", "item.crit": "Шанс крит. удара", "item.elemental_dps": "ДПС стихий", "item.energy_shield": "Энергетический щит",
  "item.evasion_rating": "Уклонение", "item.physical_dps": "Физ. ДПС", "item.total_dps": "Общий ДПС", "item.spirit": "Дух",
  "item.map_tier": "Ранг", "item.map_pack_size": "Размер групп", "item.map_item_rarity": "Редкость предметов", "item.map_revives": "Возрождений",
  "item.map_drop_chance": "Шанс выпадения камня", "item.map_magic_monsters": "Волшебные монстры", "item.map_rare_monsters": "Редкие монстры",
  "item.map_gold": "Золото", "item.map_item_quantity": "Количество предметов", "item.reload_time": "Перезарядка", "item.runic_ward": "Рунический барьер",
  "item.duplicates": "Отражён", "item.rarity_magic": "Волшебный", "item.has_empty_modifier": "Свободные места",
};

function cleanTrade(s) {
  s = String(s ?? "");
  s = s.replace(/item\.[a-z_]+/g, (k) => TRADE_KEYS[k] || k);
  return s
    .replace(/<<set:[A-Z]+>>/g, "")
    .replace(/<if:[A-Z]+>\{([^}]*)\}(?:<elif:[A-Z]+>\{[^}]*\})*/g, "$1")
    .replace(/\[(?:[^|\]]+\|)?([^\]]+)\]/g, "$1");
}

function lotHtml(r) {
  const d = r.displayItem;
  const rar = d?.rarity || "Rare";
  let h = `<div class="lot-head r-${esc(rar)}">${(d?.title || ["?"]).map((t) => `<div>${esc(cleanTrade(t))}</div>`).join("")}</div>`;
  const sec = [];
  for (const [key, cls] of LINE_SECTIONS) {
    const lines = d?.[key];
    if (!lines?.length) continue;
    sec.push(`<div class="lot-sec">${lines.map((l) => {
      const best = Math.min(...String(l.tier || "").match(/\d+/g)?.map(Number) || [99]);
      const tier = l.tier ? `<span class="lot-tier ${best === 1 ? "t1" : best === 2 ? "t2" : ""}" title="ярус (P — префикс, S — суффикс)">${esc(String(l.tier).replace(/ \+ /g, "+"))}</span>` : "";
      if (cls === "prop") {
        // «Уровень предмета: 81» — подпись серым, значение белым
        const text = cleanTrade(l.text);
        const m = /^(.*?):\s*(.*)$/.exec(text);
        const val = l.value != null && !text.includes(String(l.value)) ? String(l.value) : m ? m[2] : "";
        let label = (m ? m[1] : text).trim();
        // требования трейд присылает как «Уровень: 64, 12 Сила» — показываем как в игре
        if (/^(Уровень|Level)$/.test(label)) return `<div class="lot-line prop">Требуется: <b>Уровень ${esc(val)}</b></div>`;
        return `<div class="lot-line prop">${esc(label)}${val ? `: <b>${esc(val)}</b>` : ""}</div>`;
      }
      return `<div class="lot-line ${cls} ${l.color === 2 ? "unmet" : ""}"><span>${esc(cleanTrade(l.text))}</span>${tier || "<span></span>"}</div>`;
    }).join("")}</div>`);
  }
  if (d?.itemTags?.length) sec.push(`<div class="lot-sec">${d.itemTags.map((l) => `<div class="lot-line tag ${l.color === 2 ? "unmet" : ""}">${esc(cleanTrade(l.text))}</div>`).join("")}</div>`);
  h += sec.join("");
  const st = r.accountStatus === "online" ? "в сети" : r.accountStatus === "afk" ? "отошёл" : "не в сети";
  const d2 = toDivine(r.priceAmount, r.priceCurrency);
  h += `<div class="lot-foot"><span class="price">${fmtNum(r.priceAmount)} ${curHtml(r.priceCurrency)}${r.priceCurrency !== "divine" && r.priceCurrency !== "exalted" && d2 != null ? ` <span class="dim small">≈ ${valueHtml(d2)}</span>` : ""}</span>
    <span class="who"><span class="st-${r.accountStatus}">${esc(r.accountName)} · ${st}</span><br>
    <span class="dim">${esc(r.relativeDate || "")}${r.listedTimes > 1 ? ` · выставлено ${r.listedTimes} шт.` : ""}</span></span></div>`;
  if (!d) h += `<div class="dim small">Сайт не прислал описание предмета</div>`;
  return h;
}

function lotPop() {
  let el = $("#lotPop");
  if (!el) { el = document.createElement("div"); el.id = "lotPop"; document.body.appendChild(el); }
  return el;
}

function placePop(el, x, y) {
  const pad = 12, W = innerWidth, H = innerHeight;
  const r = el.getBoundingClientRect();
  let left = x + 16, top = y - 20;
  if (left + r.width > W - pad) left = x - r.width - 16;
  if (left < pad) left = pad;
  if (top + r.height > H - pad) top = H - r.height - pad;
  if (top < pad) top = pad;
  el.style.left = left + "px";
  el.style.top = top + "px";
}

// одна подсказка на всё окно: следит за наведением на строки и фишки с ценами
document.addEventListener("mouseover", (e) => {
  const row = e.target.closest?.("[data-lot]");
  const el = lotPop();
  if (!row || !S.lots?.[+row.dataset.lot]) { el.classList.remove("on"); return; }
  if (el.dataset.lot !== row.dataset.lot || !el.classList.contains("on")) {
    el.innerHTML = lotHtml(S.lots[+row.dataset.lot]);
    el.dataset.lot = row.dataset.lot;
    el.classList.add("on");
  }
  placePop(el, e.clientX, e.clientY);
});
document.addEventListener("mousemove", (e) => {
  const el = $("#lotPop");
  if (el?.classList.contains("on") && e.target.closest?.("[data-lot]")) placePop(el, e.clientX, e.clientY);
});
document.addEventListener("mouseleave", () => $("#lotPop")?.classList.remove("on"));

// ---------------- оценка цены по выдаче (ui/js/pricing.js) ----------------
function groupModel() {
  if (!S.model || !S.item) return null;
  return S.model.groups?.[Model.groupOf(S.item, C.trade.CATEGORY_TO_TRADE_ID.get(S.item.category))] || null;
}

/** Цена по модели (без трейда) — в возвышениях. */
function modelPrice() {
  const gm = groupModel();
  return gm ? Model.predict(gm, S.item, Model.statValues(S.presets)) : null;
}

function analysisNow() {
  const s = S.search;
  if (!s?.results?.length) return null;
  const rate = S.ninja?.rates?.exalted || S.scout?.divine;
  if (!rate) return null;
  const ch = S.smart?.chosen;
  const a = Pricing.analyze(grouped(s.results), {
    toEx: (a, c) => { const d = toDivine(a, c); return d == null ? null : d * rate; },
    level: ch ? ch.level : null,
    dropped: ch ? S.smart.picked.length - ch.keep : 0,
  });
  if (!a) return null;
  // итог — рынок, поправленный моделью: чем увереннее рынок, тем меньше вес модели (веса подобраны на обучении)
  const mp = modelPrice();
  a.market = a.est;
  a.model = mp;
  if (mp != null && S.model?.params?.W) {
    a.est = Model.blend(a.market, mp, a.confidence, S.model.params.W);
    a.list = Pricing.niceRound(a.est * 0.97);
  }
  return a;
}

/** Сумма в возвышениях — в удобной валюте. */
function exHtml(ex) {
  const rate = S.ninja?.rates?.exalted || S.scout?.divine;
  return rate ? valueHtml(ex / rate) : `${fmtNum(ex)} ${curHtml("exalted")}`;
}

/** Цена для выставления — «красивым» числом уже в той валюте, в которой её ставить. */
function listHtml(ex) {
  const rate = S.ninja?.rates?.exalted || S.scout?.divine;
  if (rate && ex >= rate * 0.95) {
    const d = ex / rate, v = d < 10 ? Math.round(d * 4) / 4 : Math.round(d);
    return `${fmtNum(v)} ${curHtml("divine")}`;
  }
  return `${fmtNum(Pricing.niceRound(ex))} ${curHtml("exalted")}`;
}

function curWord(id) {
  return { exalted: "возвышения", divine: "божественные", chaos: "хаосы" }[id] || (S.ninjaById[id]?.name ? (C.ITEM_BY_REF("ITEM", S.ninjaById[id].name)?.[0]?.name || id) : id);
}

/** Полоска рынка: все лоты точками на логарифмической шкале, диапазон оценки и сама оценка. */
function stripHtml(a) {
  const xs = a.points.map((p) => p.ex);
  let lo = Math.min(...xs), hi = Math.max(...xs);
  if (hi / lo < 1.5) { lo /= 1.25; hi *= 1.25; }
  const L = Math.log(lo), H = Math.log(hi);
  const pos = (v) => Math.max(0, Math.min(100, ((Math.log(v) - L) / (H - L)) * 100));
  const dots = a.points.map((p, i) => {
    const age = p.days == null ? "" : p.days <= 7 ? "fresh" : p.days <= 30 ? "aging" : "stale";
    return `<i class="dot ${age} ${p.out ? "out" : ""}" style="left:${pos(p.ex).toFixed(1)}%;--d:${i * 18}ms" title="${fmtNum(p.amount)} ${esc(p.cur)}${p.days != null ? ` · ${Math.round(p.days)} дн.` : ""}${p.out ? " · выброс" : ""}"></i>`;
  }).join("");
  return `<div class="strip" aria-hidden="true">
    <span class="band" style="left:${pos(a.low).toFixed(1)}%;width:${Math.max(1.5, pos(a.high) - pos(a.low)).toFixed(1)}%"></span>
    ${dots}
    <span class="mark" style="left:${pos(a.est).toFixed(1)}%"></span>
    <span class="axis l">${exHtml(lo)}</span><span class="axis r">${exHtml(hi)}</span>
  </div>`;
}

function estimateHtml(a, total) {
  const conf = { high: "точно", mid: "примерно", low: "разброс большой" }[a.confidence];
  const why = `${a.model != null ? `Рынок ≈ ${fmtNum(a.market)} ex, модель по свойствам ≈ ${fmtNum(a.model)} ex. ` : ""}В расчёте ${a.used} из ${a.n} лотов${a.outliers ? `, выбросов отброшено: ${a.outliers}` : ""}${a.cheapStale > 0.5 ? "; дешёвые лоты висят неделями — их не берут" : ""}.`;
  let html = `<div class="est" title="${esc(why)}">
    <div class="est-top">
      <span class="est-v ignite">≈ ${exHtml(a.est)}</span>
      <span class="conf ${a.confidence}">${conf}</span>
    </div>
    <div class="est-r">${exHtml(a.low)} – ${exHtml(a.high)}</div>
    ${stripHtml(a)}`;
  if (a.bestCur) html += `<div class="decide">Ставь <b>${listHtml(a.list)}</b>, лучше за ${esc(curWord(a.bestCur))} <span class="dim">(+${Math.round(a.gain * 100)}%)</span></div>`;
  else html += `<div class="decide quiet">Ставь <b>${listHtml(a.list)}</b></div>`;
  return html + `</div>`;
}

// ---------------- лимиты трейда ----------------
/** Запрос к трейду с ожиданием коротких лимитов: «Retry after 2 seconds» / «подождать 3 с» — ждём и повторяем. */
async function tradeCall(fn, tries = 4) {
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (e) {
      const m = /Retry after (\d+)|подождать (\d+) с/i.exec(e?.message || "");
      const sec = m ? Number(m[1] || m[2]) : null;
      if (sec == null || sec > 12 || i >= tries) throw e;
      await new Promise((r) => setTimeout(r, sec * 1000 + 300));
    }
  }
}

/** Сколько поисков ещё можно сделать без риска блока (по последним заголовкам трейда). */
async function budget() {
  try {
    const d = await (await fetch("/api/ratelimit")).json();
    if (d.until > d.now + 1) return { ok: false, left: 0, logged: d.logged, wait: Math.ceil(d.until - d.now) };
    const pol = Object.entries(d.pol || {}).find(([k]) => /search/.test(k))?.[1];
    if (!pol) return { ok: true, left: null, logged: d.logged };
    let left = Infinity, max = Infinity, longLeft = Infinity;
    for (const kind of Object.keys(pol.rules)) {
      const rules = pol.rules[kind].split(",").map((x) => x.split(":").map(Number));
      const st = (pol.state[kind] || "").split(",").map((x) => x.split(":").map(Number));
      rules.forEach(([hits, per], i) => {
        const cur = d.now - pol.at > per ? 0 : (st[i]?.[0] || 0);
        if (hits - cur < left) { left = hits - cur; max = hits; }
        if (per >= 60) longLeft = Math.min(longLeft, hits - cur);   // короткие окна (5–10 с) просто переждём
      });
    }
    return { ok: longLeft >= 3, left, max, longLeft, logged: d.logged };
  } catch { return { ok: true, left: null }; }
}

async function gauge() {
  const el = $("#rlGauge");
  if (!el) return;
  const b = await budget();
  if (!b.ok && b.left === 0 && b.longLeft == null) {
    const w = b.wait || 0;
    el.textContent = w ? `лимит трейда · ещё ${w >= 120 ? Math.ceil(w / 60) + " мин" : w + " с"}` : "трейд закрыл запросы";
    el.title = "GGG ограничивает частоту поисков. Пока блок не снят, программа не шлёт запросы, чтобы его не продлить; цены poe.ninja работают.";
    el.className = "dim small out"; return;
  }
  if (b.left == null) { el.textContent = b.logged ? "вход ✓" : ""; return; }
  // короткое окно (3 поиска за 5 с) освобождается само за секунды — показываем запас длинных окон (минута и больше)
  const left = Math.max(0, b.longLeft ?? b.left);
  el.textContent = `поисков в запасе: ${left}${b.logged ? " · вход ✓" : ""}`;
  el.title = "Сколько поисков осталось в лимитах GGG на минуту, 5 минут и 3 часа. Короткое ограничение «3 за 5 секунд» программа пережидает сама.";
  el.classList.toggle("low", left < 3 && left > 0);
  el.classList.toggle("out", left <= 0);
}
setInterval(() => { if ($("#rlGauge") && !document.hidden) gauge(); }, 4000);
async function blockedUntil() {
  try {
    const d = await (await fetch("/api/ratelimit")).json();
    return d.until > d.now + 1 ? Date.now() + (d.until - d.now) * 1000 : 0;
  } catch { return 0; }
}

function waitHtml(until) {
  const t = new Date(until).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  return `<div class="wait">Трейд временно закрыл запросы (лимит GGG) до <b>${t}</b> — осталось <b data-cd="${until}">${cd(until)}</b>.<br><span class="small dim">Программа сама не шлёт запросы, пока блок не снимется, чтобы его не продлить. Цены poe.ninja работают.</span></div>`;
}

function cd(until) {
  const s = Math.max(0, Math.round((until - Date.now()) / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return h ? `${h} ч ${m} мин` : m ? `${m} мин ${x} с` : `${x} с`;
}

setInterval(() => {
  for (const el of document.querySelectorAll("[data-cd]")) {
    const u = +el.dataset.cd;
    if (u <= Date.now()) { el.closest(".wait").innerHTML = "Блок снят — можно искать."; S.blocked = 0; }
    else el.textContent = cd(u);
  }
}, 1000);

function errText(e) {
  const m = e?.message || String(e);
  if (/rate limit|подождать|429/i.test(m)) return "Трейд временно ограничил запросы. Подождите немного и повторите. (" + m + ")";
  if (/too complex/i.test(m)) return "Запрос слишком сложный: снимите часть галочек.";
  return m;
}

/** Склейка повторов одного продавца (как в EE2) и сводка по цене. */
function grouped(results) {
  const out = [];
  for (const r of results) {
    const same = out.find((a, i) => a.accountName === r.accountName && ((a.priceCurrency === r.priceCurrency && a.priceAmount === r.priceAmount) || out.length - i <= 2));
    if (same) same.listedTimes++;
    else out.push({ ...r, listedTimes: 1 });
  }
  return out;
}

function summary(results) {
  const vals = grouped(results).map((r) => toDivine(r.priceAmount, r.priceCurrency)).filter((v) => v != null && v > 0);
  if (!vals.length) return null;
  const first = vals.slice(0, 10).sort((a, b) => a - b);
  // «типичная» цена — медиана самых дешёвых предложений, без единичных демпингов и наживок
  const typical = first[Math.floor((first.length - 1) / 2)];
  return { min: Math.min(...vals), typical, n: vals.length };
}

function ago(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (!isFinite(s)) return "";
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + " мин";
  if (s < 86400) return Math.round(s / 3600) + " ч";
  return Math.round(s / 86400) + " дн";
}

function resultsHtml() {
  const s = S.search;
  if (!s) return `<div class="loading dim">Настройте фильтры и нажмите «Искать»</div>`;
  if (s.blocked || s.error) return "";
  if (!s.ids) return `<div class="skel"><i></i><i></i><i></i><i></i></div>`;
  if (!s.total) return "";
  const g = grouped(s.results);
  let html = "";
  html += `<table class="res"><tr><th>Цена</th><th>≈</th><th>Ур.</th><th>Продавец</th><th>Выставлен</th></tr>`;
  const shown = S.shownRows || 0;
  g.slice(0, 20).forEach((r, idx) => {
    const d = toDivine(r.priceAmount, r.priceCurrency);
    const st = r.accountStatus === "online" ? "в сети" : r.accountStatus === "afk" ? "отошёл" : "не в сети";
    const fresh = idx >= shown ? ` class="new" style="--d:${(idx - shown) * 28}ms"` : "";
    html += `<tr${fresh} data-lot="${idx}">
      <td class="price">${fmtNum(r.priceAmount)} ${curHtml(r.priceCurrency)}${r.listedTimes > 1 ? ` <span class="dim">×${r.listedTimes}</span>` : ""}</td>
      <td class="dim">${r.priceCurrency === "divine" || d == null ? "" : valueHtml(d)}</td>
      <td>${esc(r.itemLevel ?? "")}${r.quality ? ` <span class="dim">${esc(r.quality)}</span>` : ""}</td>
      <td class="acc st-${r.accountStatus}" title="${esc(st)}: ${esc(r.accountName)}">${r.isInstantBuyout ? "⚡ " : ""}${esc(r.accountName)}</td>
      <td class="dim">${esc(r.relativeDate || "")}</td></tr>`;
  });
  S.shownRows = Math.min(g.length, 20);
  S.lots = g.slice(0, 20);
  html += `</table>`;
  if (s.loading) html += `<div class="loading">Загружаю…</div>`;
  else if (s.fetched < Math.min(s.ids.length, 100)) html += `<div class="actions"><button data-more>Ещё 10</button></div>`;
  return html;
}

// ---------------- оптом (валюта, руны, эссенции…) ----------------
async function runBulk() {
  const token = ++S.searchToken;
  const p = active();
  if (!["online", "any", "onlineleague"].includes(p.filters.trade.listingType)) p.filters.trade.listingType = "online";
  const blocked = await blockedUntil();
  if (blocked) { S.bulk = { blocked }; renderResults(); return; }
  S.bulk = { loading: true };
  renderResults();
  try {
    const res = await C.bulk.execBulkSearch(S.item, p.filters, ["exalted", "divine"], { accountName: "" });
    if (token !== S.searchToken) return;
    S.bulk = { res };
  } catch (e) {
    if (token !== S.searchToken) return;
    const blocked = await blockedUntil();
    S.bulk = blocked ? { blocked } : { error: errText(e) };
  }
  renderResults();
}

function bulkHtml() {
  const b = S.bulk;
  const lt = active().filters.trade.listingType;
  let html = `<div class="actions"><button class="main" id="doSearch">Обновить предложения</button>
    <label class="small">обмен оптом: <select data-c="listing">${[["online", "продавцы в сети"], ["any", "все продавцы"]].map(([v, t]) => `<option value="${v}" ${lt === v ? "selected" : ""}>${t}</option>`).join("")}</select></label></div>`;
  if (!b) return html;
  if (b.blocked) return html + waitHtml(b.blocked);
  if (b.loading) return html + `<div class="loading">Смотрю обмен…</div>`;
  if (b.error) return html + `<div class="error">${esc(b.error)}</div>`;
  for (const grp of b.res || []) {
    if (!grp) continue;
    html += `<div class="summary"><span>За ${curHtml(grp.haveTag)}</span><span class="dim small">предложений: ${grp.total}</span></div>`;
    if (!grp.listed.length) { html += `<div class="dim small">нет</div>`; continue; }
    html += `<table class="res"><tr><th>Курс</th><th>Есть у продавца</th><th>Продавец</th></tr>`;
    // продавцы не в сети часто держат старые цены-приманки — в конец списка и бледнее
    const rows = [...grp.listed].sort((a, b) => (a.accountStatus === "offline") - (b.accountStatus === "offline"));
    for (const r of rows) {
      const rate = r.exchangeAmount / r.itemAmount;
      const off = r.accountStatus === "offline";
      // сравнение с курсом poe.ninja: лоты в разы дороже или дешевле — тролли и приманки
      const n = ninjaFor(S.item), ex = S.ninja?.rates?.exalted;
      const offerDiv = grp.haveTag === "divine" ? rate : grp.haveTag === "exalted" && ex ? rate / ex : null;
      const ratio = n?.v && offerDiv ? offerDiv / n.v : null;
      const odd = ratio != null && (ratio > 2.5 || ratio < 0.4);
      const note = off ? "не в сети" : odd ? (ratio > 1 ? `в ${fmtNum(ratio)} раза дороже рынка` : "сильно дешевле рынка") : "";
      html += `<tr style="${off || odd ? "opacity:.5" : ""}" title="${off ? "продавец не в сети — цена может быть устаревшей" : odd ? "цена далеко от курса poe.ninja — вероятно, тролль или приманка" : ""}"><td class="price">${rate >= 1 ? fmtNum(rate) + " " + curHtml(grp.haveTag) + " за 1" : "1 " + curHtml(grp.haveTag) + " = " + fmtNum(1 / rate) + " шт."}</td>
        <td>${fmtNum(r.stock)}</td><td class="acc st-${r.accountStatus}">${esc(r.accountName)}${note ? ` <span class="dim">· ${note}</span>` : ""}</td></tr>`;
    }
    html += `</table>`;
  }
  return html;
}

// ---------------- свойства предмета (Alt+D) ----------------
const GEN_RU = { prefix: "префикс", suffix: "суффикс", corrupted: "осквернение", eldritch: "древнее", mutated: "мутация" };
const TYPE_CLASS = { implicit: "implicit", fractured: "fractured", desecrated: "desecrated", rune: "rune", enchant: "enchant" };

function renderInfo() {
  const item = S.item;
  const el = $("#view-info");
  let html = headHtml(item) + ninjaHtml(item);
  const props = [];
  if (item.weaponPHYSICAL) props.push(`Физ. урон (среднее): ${fmtNum(item.weaponPHYSICAL)}`);
  if (item.weaponELEMENTAL) props.push(`Урон стихий (среднее): ${fmtNum(item.weaponELEMENTAL)}`);
  if (item.weaponAS) {
    const pdps = (item.weaponPHYSICAL || 0) * item.weaponAS, edps = (item.weaponELEMENTAL || 0) * item.weaponAS;
    props.push(`ДПС: <b>${fmtNum(pdps + edps)}</b> (физ. ${fmtNum(pdps)}, стихии ${fmtNum(edps)})`);
  }
  if (item.armourAR) props.push(`Броня: ${item.armourAR}`);
  if (item.armourEV) props.push(`Уклонение: ${item.armourEV}`);
  if (item.armourES) props.push(`Энергощит: ${item.armourES}`);
  if (item.basePercentile != null) props.push(`База: ${Math.round(item.basePercentile)}% от максимума`);
  if (props.length) html += `<div class="mod">${props.join("<br>")}</div>`;
  const mods = item.newMods || [];
  if (!mods.length) html += `<div class="dim">Свойств нет (или предмет не опознан).</div>`;
  for (const m of mods) {
    const info = m.info;
    const head = [];
    if (info.generation) head.push(GEN_RU[info.generation] || info.generation);
    else if (info.type && info.type !== "explicit") head.push(TAG_RU[info.type] || info.type);
    if (info.name) head.push(`«${esc(info.name)}»`);
    const tier = info.tier ? `<span class="tier ${info.tier === 1 ? "t1" : ""}">ярус ${info.tier}</span>` : info.rank ? `<span class="tier">ранг ${info.rank}</span>` : "";
    html += `<div class="mod"><div class="mh">${tier}<span>${head.join(" · ")}</span><span class="grow"></span><span>${esc((info.tags || []).join(", "))}</span></div>`;
    for (const st of m.stats) {
      const roll = st.roll;
      const holes = (st.translation.string.match(/#/g) || []).length;
      const raw = holes > 1 ? rawLineValues(null, st.translation.string) : null;
      let k = 0;
      const txt = esc(st.translation.string).replace(/#/g, () => raw && raw.length === holes ? `<b>${fmtNum(raw[k++])}</b>` : roll ? `<b>${fmtNum(roll.value)}</b>` : "#");
      const range = roll && roll.min !== roll.max ? ` <span class="dim small">(${fmtNum(roll.min)}–${fmtNum(roll.max)})</span>` : "";
      const pct = roll && roll.max !== roll.min ? Math.max(0, Math.min(100, ((roll.value - roll.min) / (roll.max - roll.min)) * 100)) : null;
      html += `<div class="line ${TYPE_CLASS[info.type] || ""}">${txt}${range}</div>${pct != null ? `<div class="bar" title="${Math.round(pct)}% от лучшего значения"><i style="width:${pct}%"></i></div>` : ""}`;
    }
    html += `</div>`;
  }
  const q = encodeURIComponent(item.info.refName);
  html += `<div class="links">
    <a data-url="https://poe2db.tw/ru/search?q=${q}">poe2db</a>
    <a data-url="https://www.poe2wiki.net/index.php?search=${q}">вики</a>
    <a id="infoPrice">Оценить этот предмет</a></div>`;
  el.innerHTML = `<div class="pc enter"><div class="pc-main">${html}</div><aside class="tips" id="infoTips"></aside></div>`;
  renderTips($("#infoTips", el));
  for (const a of el.querySelectorAll("a[data-url]")) a.onclick = () => openUrl(a.dataset.url);
  $("#infoPrice", el).onclick = () => { preparePrice(item, true); show("price"); };
}

// ---------------- история ----------------
function renderHistory() {
  const el = $("#view-history");
  if (!S.history.length) { el.innerHTML = `<div class="loading">Здесь появятся проверенные предметы</div>`; return; }
  el.innerHTML = S.history.map((h, i) => `<div class="hist" data-h="${i}">
    <span class="grow r-${h.rarity || "Currency"}">${esc(h.title)}</span>
    <span>${h.price != null ? valueHtml(h.price) : ""}</span>
    <span class="dim small">${new Date(h.time).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</span></div>`).join("");
  for (const d of el.querySelectorAll("[data-h]")) d.onclick = () => onItem(S.history[+d.dataset.h].text, "price");
}

// ---------------- настройки ----------------
const HK_RU = { price: "Быстрая цена (под мышью)", priceFull: "Полная оценка и советы", itemInfo: "Свойства предмета", settings: "Открыть окно / настройки", guide: "Гайд по актам: показать / спрятать" };

function renderSettings() {
  const c = S.cfg;
  if (!c) return;
  const el = $("#view-settings");
  el.innerHTML = `<div class="set">
    <h3>Лига и трейд</h3>
    <div class="field"><span>Лига</span><select id="sLeague">${(S.leagues || [c.league]).map((l) => `<option ${l === c.league ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></div>
    <div class="field"><span>Сайт трейда</span><select id="sSite"><option value="ru" ${c.tradeSite !== "www" ? "selected" : ""}>ru.pathofexile.com (русский)</option><option value="www" ${c.tradeSite === "www" ? "selected" : ""}>www.pathofexile.com</option></select></div>
    <div class="field"><span>Разброс значений, %</span><input type="number" id="sRange" value="${c.searchStatRange ?? 10}"></div>
    <div class="field"><span>Искать сразу</span><label><input type="checkbox" id="sSmart" ${c.smartInitialSearch === false ? "checked" : ""}> и для редких предметов (тратит лимит трейда)</label></div>
    <div class="field"><span>Вход на трейд</span><span class="row">${c.poesessid ? `<span class="good">вход выполнен ✓${c.sessionSource === "chrome" ? " (из Chrome)" : c.sessionSource === "site" ? " (через сайт)" : ""}</span><button id="sLogout">Выйти</button>` : `<span class="bad">нет входа</span>`}<button id="sLogin" ${c.poesessid ? "" : 'class="main"'}>${c.poesessid ? "Войти заново" : "Войти через pathofexile.com"}</button></span></div>
    <div class="dim small" style="margin:-2px 0 6px">Откроется окно сайта pathofexile.com — войдите паролем или через Steam, окно закроется само. Пароль программа не видит, сохраняется только сессия. С входом трейд считает лимиты ещё и по аккаунту. <a id="sChrome">Взять вход из моего Chrome</a> — запасной способ через расширение.</div>
    <div class="field"><span>POESESSID вручную</span><input type="password" id="sSess" value="${esc(c.poesessid || "")}" placeholder="не обязательно"></div>
    <h3>Горячие клавиши</h3>
    ${Object.entries(c.hotkeys).map(([k, v]) => `<div class="field"><span>${esc(HK_RU[k] || k)}</span><input data-hk="${k}" value="${esc(v)}"></div>`).join("")}
    <h3>Команды чата</h3>
    <div class="dim small" style="margin-bottom:4px">Текст · клавиша · отправить сразу. «@last» — последний, кто писал вам.</div>
    <div id="sCmds">${c.commands.map((x, i) => cmdRow(x, i)).join("")}</div>
    <button id="sAddCmd">+ команда</button>
    <h3>Поиск в тайнике</h3>
    <div class="dim small" style="margin-bottom:4px">Строка поиска (можно регулярное выражение) · клавиша. Окно тайника должно быть открыто.</div>
    <div id="sStash">${(c.stashSearches || []).map((x, i) => stashRow(x, i)).join("")}</div>
    <button id="sAddStash">+ поиск</button>
    <h3>Окно</h3>
    <div class="field"><span>Оформление</span><select id="sTheme"><option value="smoke" ${(c.theme || "smoke") === "smoke" ? "selected" : ""}>Дымчатое стекло</option><option value="stone" ${c.theme === "stone" ? "selected" : ""}>Светлая плита</option></select></div>
    <div class="field"><span>Непрозрачность</span><span class="row"><input type="range" id="sOp" min="40" max="100" value="${Math.round((c.opacity ?? 0.9) * 100)}"><span id="sOpV">${Math.round((c.opacity ?? 0.9) * 100)}%</span></span></div>
    <div class="field"><span>Ширина × высота</span><span><input type="number" id="sW" value="${c.width}"> × <input type="number" id="sH" value="${c.height}"></span></div>
    <div class="field"><span>Буфер обмена</span><label><input type="checkbox" id="sClip" ${c.restoreClipboard ? "checked" : ""}> возвращать прежнее содержимое</label></div>
    <div class="actions" style="margin-top:12px"><button class="main" id="sSave">Сохранить</button><span class="grow"></span><button id="sQuit">Выйти из программы</button></div>
  </div>`;
  $("#sAddCmd").onclick = () => { collectSettings(); c.commands.push({ text: "", hotkey: "", send: true }); renderSettings(); };
  $("#sAddStash").onclick = () => { collectSettings(); (c.stashSearches ||= []).push({ text: "", hotkey: "" }); renderSettings(); };
  for (const b of el.querySelectorAll("[data-delcmd]")) b.onclick = () => { collectSettings(); c.commands.splice(+b.dataset.delcmd, 1); renderSettings(); };
  for (const b of el.querySelectorAll("[data-delst]")) b.onclick = () => { collectSettings(); c.stashSearches.splice(+b.dataset.delst, 1); renderSettings(); };
  $("#sSave").onclick = saveSettings;
  $("#sTheme").onchange = (e) => { c.theme = e.target.value; document.body.classList.toggle("theme-smoke", c.theme === "smoke"); };
  if ($("#sChrome")) $("#sChrome").onclick = () => action({ type: "chrome-ext" });
  if ($("#sLogin")) $("#sLogin").onclick = () => action({ type: "login" });
  if ($("#sLogout")) $("#sLogout").onclick = () => action({ type: "logout" });
  $("#sOp").oninput = (e) => { $("#sOpV").textContent = e.target.value + "%"; c.opacity = e.target.value / 100; action({ type: "opacity", value: c.opacity }); };
  $("#sQuit").onclick = () => action({ type: "quit" });
}

function cmdRow(x, i) {
  return `<div class="cmd" data-cmd="${i}"><input data-f="text" value="${esc(x.text)}" placeholder="/hideout"><input data-f="hotkey" value="${esc(x.hotkey || "")}" placeholder="клавиша"><label><input type="checkbox" data-f="send" ${x.send ? "checked" : ""}>сразу</label><button data-delcmd="${i}">✕</button></div>`;
}
function stashRow(x, i) {
  return `<div class="cmd" data-st="${i}"><input data-f="text" value="${esc(x.text)}" placeholder='"ярус: 1"|сопрот'><input data-f="hotkey" value="${esc(x.hotkey || "")}" placeholder="клавиша"><span></span><button data-delst="${i}">✕</button></div>`;
}

function collectSettings() {
  const c = S.cfg;
  const v = (id) => $("#" + id)?.value;
  c.league = v("sLeague") || c.league;
  c.tradeSite = v("sSite");
  c.searchStatRange = Number(v("sRange")) || 0;
  c.smartInitialSearch = !$("#sSmart").checked;
  c.poesessid = v("sSess").trim();
  c.width = Number(v("sW")) || 470;
  c.height = Number(v("sH")) || 780;
  c.restoreClipboard = $("#sClip").checked;
  c.opacity = Number($("#sOp").value) / 100;
  c.theme = $("#sTheme").value;
  for (const i of document.querySelectorAll("[data-hk]")) c.hotkeys[i.dataset.hk] = i.value.trim();
  c.commands = [...document.querySelectorAll("[data-cmd]")].map((r) => ({ text: $("[data-f=text]", r).value, hotkey: $("[data-f=hotkey]", r).value.trim(), send: $("[data-f=send]", r).checked }));
  c.stashSearches = [...document.querySelectorAll("[data-st]")].map((r) => ({ text: $("[data-f=text]", r).value, hotkey: $("[data-f=hotkey]", r).value.trim() }));
}

async function saveSettings() {
  const oldLeague = C.AppConfig().leagueId;
  collectSettings();
  await fetch("/config", { method: "POST", body: JSON.stringify(S.cfg) });
  C.AppConfig().leagueId = S.cfg.league;
  C.AppConfig().preferredTradeSite = S.cfg.tradeSite === "www" ? "www" : "default";
  C.AppConfig().widgets[0].searchStatRange = S.cfg.searchStatRange;
  $("#league").textContent = S.cfg.league;
  if (oldLeague !== S.cfg.league) loadNinja();
  notice("Настройки сохранены");
}

function copyText(t) { navigator.clipboard?.writeText(t); notice("Скопировано"); }

window.__pc = { S, C, onItem };   // для отладки и тестов в браузере
boot().catch((e) => { document.body.innerHTML = `<div class="error">Ошибка запуска: ${esc(e.stack || e)}</div>`; });

/** Отладка: как распознанное название сопоставилось и какие цены у него в источниках. */
export function debugMatch(name) {
  const en = matchName(name);
  return { en, ru: en && C.ITEM_BY_REF("ITEM", en)?.[0]?.name, ninja: en && S.ninja?.items?.[en], scout: en && S.scout?.items?.[en], rate: S.ninja?.rates?.exalted, scoutDiv: S.scout?.divine };
}
export const debugRuneLowest = (en) => runeLowest(en);
