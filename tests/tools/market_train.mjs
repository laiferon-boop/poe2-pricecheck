// Обучение и проверка оценщика на собранном рынке.
//
//   node tests/tools/market_train.mjs [--export]
//
// Данные: cache/market/dataset.jsonl (лоты: текст предмета, цена) и cache/market/outcomes.jsonl (перепроверка:
// sold — лот исчез, т.е. продан по своей цене; repriced — цену меняли; listed — висит).
// Правда — цена ПРОДАННЫХ лотов: на них считается точность. Запрошенная цена висящего лота — лишь верхняя граница.
//
// 1) Симулятор: для каждого проданного лота «как будто это моя вещь» повторяет умный поиск по всем лотам рынка того же
//    класса (кроме него самого) и оценку прайсчекера; ошибка — относительно цены, за которую лот ушёл.
// 2) Модель цены по свойствам на класс (гребневая регрессия log цены), веса лотов: проданные 1, подешевевшие — по
//    новой цене 0.6, висящие 0.25. Оценка модели — только на вещах, которых она не видела (перекрёстная проверка).
// 3) Подбор: место в диапазоне похожих, где реально продают; вес рынка и модели; сколько свойств брать; цель поиска.
// 4) --export пишет ui/data/model.json.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { core as C, setup, ROOT } from "../harness.mjs";

const Smart = await import(pathToFileURL(path.join(ROOT, "ui", "js", "smart.js")).href);
const Pricing = await import(pathToFileURL(path.join(ROOT, "ui", "js", "pricing.js")).href);
await setup("ru");
const M = path.join(ROOT, "cache", "market");
const EXPORT = process.argv.includes("--export");
const rows = fs.readFileSync(path.join(M, "dataset.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
const rates = JSON.parse(fs.readFileSync(path.join(M, "rates.json"), "utf8"));
const outcome = new Map();
if (fs.existsSync(path.join(M, "outcomes.jsonl")))
  for (const l of fs.readFileSync(path.join(M, "outcomes.jsonl"), "utf8").split("\n").filter(Boolean)) { const o = JSON.parse(l); outcome.set(o.id, o); }
const HAVE_OUTCOMES = outcome.size > 0;
const NOW = Date.now();

// ---------- признаки: всё, что видит прайсчекер ----------
function features(row) {
  const r = C.parseClipboard(row.text);
  if (r.isErr()) return null;
  const item = r.value;
  const pr = C.createPresets(item, { league: "Standard", collapseListings: "api", activateStockFilter: false, searchStatRange: 10, useEn: false, defaultAllSelected: false });
  const stats = new Map();
  for (const p of pr.presets) for (const f of p.stats) {
    if (!f.statRef || stats.has(f.statRef)) continue;
    const v = f.roll?.value ?? f.option?.value;
    if (typeof v === "number") stats.set(f.statRef, { v, f });
  }
  const group = row.rarity === "unique" ? "u:" + item.info.refName : row.cat;
  const o = outcome.get(row.id);
  let truth = null, weight = HAVE_OUTCOMES ? 0.25 : 1, status = o?.status || "unknown";
  if (status === "sold") { truth = row.ex; weight = 1; }
  if (status === "repriced" && o.new_price?.amount && rates[o.new_price.currency]) {
    const nx = o.new_price.amount * rates[o.new_price.currency];
    weight = nx < row.ex ? 0.6 : 0.25;
    row.target = nx;
  }
  return { row, item, presets: pr, stats, group, tier: item.mapTier ?? null, corrupted: item.isCorrupted, truth, weight, status, y: Math.log(row.target || row.ex) };
}

const items = [];
let fail = 0;
for (const row of rows) { const f = features(row); if (f) items.push(f); else fail++; }
const byGroup = new Map();
for (const it of items) (byGroup.get(it.group) || byGroup.set(it.group, []).get(it.group)).push(it);
const sold = items.filter((x) => x.truth != null);
console.log(`лотов ${items.length} (не разобрано ${fail}), групп ${byGroup.size}; перепроверено ${outcome.size}, продано ${sold.length}`);
// без перепроверки правды нет: оцениваем по запрошенной цене, но предупреждаем
const EVAL = HAVE_OUTCOMES ? sold : items;
if (!HAVE_OUTCOMES) console.log("ВНИМАНИЕ: перепроверки ещё не было — точность считается по запрошенным ценам (шумно, завышено).");

// ---------- модель цены по свойствам ----------
function solve(A, b) {
  const n = b.length, m = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(m[r][c]) > Math.abs(m[p][c])) p = r;
    [m[c], m[p]] = [m[p], m[c]];
    const d = m[c][c] || 1e-9;
    for (let k = c; k <= n; k++) m[c][k] /= d;
    for (let r = 0; r < n; r++) if (r !== c) { const t = m[r][c]; for (let k = c; k <= n; k++) m[r][k] -= t * m[c][k]; }
  }
  return m.map((r) => r[n]);
}
function quant(a, q) { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.max(0, Math.floor(q * (s.length - 1))))]; }
const vec = (m, it) => [1, ...m.feats.map((ref) => Math.min(2, (it.stats.get(ref)?.v || 0) / m.scale[ref])), it.corrupted ? 1 : 0, (it.row.ilvl || 0) / 80];

function fitModel(train, lambda = 3) {
  const cnt = new Map();
  for (const it of train) for (const [ref, s] of it.stats) if (s.v > 0) cnt.set(ref, (cnt.get(ref) || 0) + 1);
  const feats = [...cnt].filter(([, c]) => c >= Math.max(4, train.length * 0.08)).map(([ref]) => ref);
  const scale = Object.fromEntries(feats.map((ref) => [ref, quant(train.map((it) => it.stats.get(ref)?.v).filter((v) => v > 0), 0.9) || 1]));
  const m = { feats, scale };
  const X = train.map((it) => vec(m, it)), y = train.map((it) => it.y), wt = train.map((it) => it.weight);
  const k = X[0].length;
  const A = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => X.reduce((s, r, n) => s + wt[n] * r[i] * r[j], 0) + (i === j && i > 0 ? lambda : 0)));
  const b = Array.from({ length: k }, (_, i) => X.reduce((s, r, n) => s + wt[n] * r[i] * y[n], 0));
  m.w = solve(A, b);
  return m;
}
const predictModel = (m, it) => Math.exp(vec(m, it).reduce((s, v, i) => s + v * m.w[i], 0));

const cvPred = new Map(), models = {};
for (const [g, list] of byGroup) {
  if (list.length < 30) continue;
  const K = 5;
  for (let k = 0; k < K; k++) {
    const m = fitModel(list.filter((_, i) => i % K !== k));
    for (const it of list.filter((_, i) => i % K === k)) cvPred.set(it, predictModel(m, it));
  }
  models[g] = fitModel(list);
}
const learned = Object.fromEntries(Object.entries(models).map(([g, m]) => [g, Object.fromEntries(m.feats.map((ref, i) => [ref, Math.max(0, m.w[i + 1])]))]));

// ---------- симулятор умного поиска ----------
function matches(x, y, filters) {
  for (const { f, min, max } of filters) {
    const s = y.stats.get(f.statRef);
    if (!s) return false;
    if (min !== "" && min != null && s.v < min) return false;
    if (max !== "" && max != null && s.v > max) return false;
  }
  if (!x.corrupted && y.corrupted) return false;
  if (x.tier != null && y.tier !== x.tier) return false;
  return true;
}

const simCache = new Map();
function simulate(x, opts) {
  const key = `${opts.learned}|${opts.maxPick}|${opts.cap}|${opts.target}`;
  let per = simCache.get(key);
  if (!per) simCache.set(key, (per = new Map()));
  if (!per.has(x)) {
    const pool = byGroup.get(x.group).filter((y) => y !== x);
    const p = x.presets.presets[0];
    Smart.setLearned(opts.learned ? learned[x.group] : null);
    const picked = Smart.pickStats(p.stats, x.item, opts.maxPick);
    let res = null;
    if (picked.length) {
      let best = null, chosen = null;
      for (const st of Smart.plan(picked.length, opts.cap)) {
        const on = picked.slice(0, st.keep).map(({ f }) => { const c = { ...f, roll: f.roll ? { ...f.roll } : f.roll }; Smart.applyLevel(c, st.level); return { f, min: c.roll?.min, max: c.roll?.max }; });
        const m = pool.filter((y) => matches(x, y, on));
        const rec = { st, m, dropped: picked.length - st.keep };
        if (!best || m.length > best.m.length) best = rec;
        if (m.length >= opts.target) { chosen = rec; break; }
      }
      res = chosen || (best?.m.length ? best : null);
    }
    per.set(x, res);
  }
  return per.get(x);
}

function estimate(x, opts) {
  const s = simulate(x, opts);
  let market = null, conf = "low", naiveMin = null, naiveMed = null;
  if (s) {
    const lots = s.m.map((y) => ({ priceAmount: y.row.ex, priceCurrency: "exalted", indexed: y.row.indexed, accountStatus: y.row.online ? "online" : "offline" }));
    const a = Pricing.analyze(lots, { toEx: (v) => v, level: s.st.level, dropped: s.dropped, now: NOW, anchors: opts.anchors });
    if (a) { market = a.est; conf = a.confidence; }
    const ps = s.m.map((y) => y.row.ex).sort((a, b) => a - b);
    naiveMin = ps[0]; naiveMed = ps[ps.length >> 1];
  }
  const model = opts.useModel ? cvPred.get(x) : null;
  let est = market;
  if (opts.mode === "min") est = naiveMin;
  else if (opts.mode === "median") est = naiveMed;
  else if (opts.useModel) est = market == null ? model : model == null ? market : Math.exp(opts.W[conf] * Math.log(market) + (1 - opts.W[conf]) * Math.log(model));
  return est;
}

function stat(a) {
  return { n: a.length, med: Math.round((Math.exp(quant(a, 0.5)) - 1) * 100), in25: Math.round((a.filter((e) => e < Math.log(1.25)).length / a.length) * 100), in50: Math.round((a.filter((e) => e < Math.log(1.5)).length / a.length) * 100) };
}
function evaluate(opts, label, detail = false) {
  const errs = [], seg = {};
  for (const x of EVAL) {
    if (!x.presets.presets[0]) continue;
    const est = estimate(x, opts);
    if (!(est > 0)) continue;
    const truth = x.truth ?? x.row.ex;
    const e = Math.abs(Math.log(est / truth));
    errs.push(e);
    const nm = x.item.newMods.filter((m) => m.info.type === "explicit").length;
    const keys = [
      x.row.cat.startsWith("weapon") ? "оружие" : x.row.cat.startsWith("map.tablet") ? "плитки" : x.row.cat.startsWith("map.waystone") ? "путевые камни" : x.row.rarity === "unique" ? "уники" : x.row.cat.split(".")[0],
      nm >= 5 ? "тяжёлые (5+ свойств)" : "до 4 свойств",
      truth >= 400 ? "дороже 1 div" : truth >= 40 ? "40–400 ex" : "до 40 ex",
    ];
    for (const k of keys) (seg[k] ||= []).push(e);
  }
  if (!errs.length) return { med: 1e9, in25: 0 };
  const all = stat(errs);
  console.log(`${label.padEnd(58)} n=${String(all.n).padStart(4)}  ошибка ±${String(all.med).padStart(3)}%  в ±25%: ${String(all.in25).padStart(2)}%  в ±50%: ${all.in50}%`);
  if (detail) for (const [k, a] of Object.entries(seg).sort()) if (a.length >= 10) { const s = stat(a); console.log(`      ${k.padEnd(24)} n=${String(s.n).padStart(4)}  ошибка ±${s.med}%  в ±25%: ${s.in25}%  в ±50%: ${s.in50}%`); }
  return all;
}

const base = { target: 6, cap: 6, maxPick: 6, learned: false, useModel: false, anchors: Pricing.DEFAULT_ANCHORS };
console.log("\n— эталоны —");
evaluate({ ...base, mode: "min" }, "самый дешёвый похожий");
evaluate({ ...base, mode: "median" }, "медиана похожих");
evaluate(base, "сейчас в прайсчекере (правила + оценка)", true);
evaluate({ ...base, useModel: true, W: { high: 0, mid: 0, low: 0 } }, "только модель по свойствам (без поиска)", true);

console.log("\n— подбор —");
let best = null;
const tryOpt = (o, label) => { const r = evaluate(o, label); if (!best || r.med < best.r.med || (r.med === best.r.med && r.in25 > best.r.in25)) best = { o, r, label }; };
for (const learnedOpt of [false, true]) for (const maxPick of [4, 6]) for (const target of [4, 8])
  tryOpt({ ...base, learned: learnedOpt, maxPick, target }, `поиск: ${learnedOpt ? "выученные" : "ручные"} веса, ${maxPick} св., цель ${target}`);
const bs = best.o;
for (const exact of [0.15, 0.25, 0.35, 0.5]) for (const loose of [0.35, 0.5, 0.65])
  tryOpt({ ...bs, anchors: { ...Pricing.DEFAULT_ANCHORS, exact, mid: (exact + loose) / 2, loose } }, `место в диапазоне: точно ${exact}, ослаблено ${loose}`);
const ba = best.o;
for (const W of [{ high: 0.9, mid: 0.75, low: 0.5 }, { high: 0.75, mid: 0.55, low: 0.35 }, { high: 0.6, mid: 0.4, low: 0.2 }])
  tryOpt({ ...ba, useModel: true, W }, `+ модель, вес рынка ${W.high}/${W.mid}/${W.low}`);
console.log(`\nЛУЧШЕЕ: ${best.label}`);
evaluate(best.o, "итог по сегментам", true);

if (EXPORT) {
  const o = best.o;
  const out = {
    trainedAt: new Date().toISOString(), league: "Forbidden Rites", items: items.length, sold: sold.length,
    accuracy: best.r,
    params: { maxPick: o.maxPick, learned: o.learned, anchors: o.anchors, W: o.useModel ? o.W : null },
    groups: Object.fromEntries(Object.entries(models).map(([g, m]) => [g, { feats: m.feats, scale: m.scale, w: m.w.map((v) => Math.round(v * 1e4) / 1e4), importance: o.learned ? learned[g] : null }])),
  };
  fs.writeFileSync(path.join(ROOT, "ui", "data", "model.json"), JSON.stringify(out));
  console.log("записано ui/data/model.json:", Object.keys(out.groups).length, "групп");
}
process.exit(0);
