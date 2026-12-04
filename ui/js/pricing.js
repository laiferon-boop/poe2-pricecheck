// Оценка настоящей цены по выдаче трейда — для дорогих вещей, где «самый дешёвый лот» врёт.
//
// Идея: лот, который висит неделями, никто не покупает — это не цена; одиночные лоты в разы дешевле или дороже
// остальных — приманки и мечты; если умный поиск нашёл похожие «точно», они не хуже нашей вещи, и наша цена
// ближе к низу их диапазона, а если условия ослабляли — среди найденных есть вещи хуже, и цена выше середины.
// Чистые функции: на вход лоты и курс, на выход диапазон, рекомендация и уверенность.

const DAY = 864e5;

/** Вес лота по свежести: свежие — рынок сейчас, старые — то, что не продаётся. */
export function freshness(indexed, now = Date.now()) {
  const t = indexed ? Date.parse(indexed) : NaN;
  if (!isFinite(t)) return { w: 0.6, days: null };
  const days = Math.max(0, (now - t) / DAY);
  const w = days <= 2 ? 1 : days <= 7 ? 0.8 : days <= 14 ? 0.55 : days <= 30 ? 0.35 : 0.2;
  return { w, days };
}

function quantile(sorted, q) {
  if (!sorted.length) return NaN;
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

/** Взвешенный квантиль: точки {v, w}, отсортированные по v. */
export function wquantile(points, q) {
  const total = points.reduce((s, p) => s + p.w, 0);
  if (!total) return NaN;
  let acc = 0;
  const target = q * total;
  for (let i = 0; i < points.length; i++) {
    const next = acc + points[i].w;
    if (next >= target) {
      // плавно между соседями, чтобы оценка не прыгала на одну точку
      const prev = points[i - 1];
      if (!prev || points[i].w === 0) return points[i].v;
      const f = (target - acc) / points[i].w;
      return prev.v + (points[i].v - prev.v) * Math.min(1, Math.max(0, f + 0.5));
    }
    acc = next;
  }
  return points[points.length - 1].v;
}

/** Где наша вещь среди найденных: точное совпадение — у нижней границы, ослабленный поиск — выше середины. */
/** Места в диапазоне по умолчанию; обучение на проданных лотах подбирает свои (ui/data/model.json → params.anchors). */
export const DEFAULT_ANCHORS = { none: 0.5, exact: 0.3, mid: 0.45, loose: 0.55, drop: 0.1 };
let ANCHORS = DEFAULT_ANCHORS;
export function setAnchors(a) { ANCHORS = a ? { ...DEFAULT_ANCHORS, ...a } : DEFAULT_ANCHORS; }

export function anchorFor(level, dropped = 0, A = ANCHORS) {
  if (level == null) return A.none;
  let pos = level >= 1 ? A.exact : level >= 0.85 ? A.mid : A.loose;
  if (dropped) pos += A.drop * Math.min(2, dropped);
  return Math.max(0.05, Math.min(0.85, pos));
}

/** «Красивое» число для цены: так выставляют люди, и так покупатель быстрее найдёт лот. */
export function niceRound(v) {
  if (!(v > 0)) return v;
  if (v < 1) return Math.round(v * 100) / 100;
  if (v < 5) return Math.round(v * 2) / 2;
  if (v < 20) return Math.round(v);
  if (v < 100) return Math.round(v / 5) * 5;
  if (v < 500) return Math.round(v / 10) * 10;
  return Math.round(v / 50) * 50;
}

/**
 * Разбор выдачи.
 * results — лоты (priceAmount, priceCurrency, indexed, accountStatus, listedTimes), уже склеенные по продавцу;
 * toEx(amount, currency) — цена в возвышениях; level/dropped — шаг умного поиска (если был).
 */
export function analyze(results, { toEx, level = null, dropped = 0, now = Date.now(), anchors } = {}) {
  const pts = [];
  for (const r of results || []) {
    const ex = toEx(r.priceAmount, r.priceCurrency);
    if (!(ex > 0)) continue;
    const f = freshness(r.indexed, now);
    const w = f.w * (r.accountStatus === "offline" ? 0.7 : 1);
    pts.push({ ex, w, days: f.days, cur: r.priceCurrency, amount: r.priceAmount, out: false });
  }
  if (!pts.length) return null;
  // выбросы — по логарифму цены (цены растут «во столько раз», а не «на столько»)
  // медианное отклонение устойчиво к самим выбросам (размах квартилей на 5–6 лотах раздувается одним из них)
  const logs = pts.map((p) => Math.log(p.ex)).sort((a, b) => a - b);
  const med = quantile(logs, 0.5);
  const mad = quantile(logs.map((l) => Math.abs(l - med)).sort((a, b) => a - b), 0.5);
  const fence = Math.max(3 * 1.4826 * mad, Math.log(1.6));
  if (pts.length >= 4) for (const p of pts) p.out = Math.abs(Math.log(p.ex) - med) > fence;
  const inl = pts.filter((p) => !p.out).map((p) => ({ v: p.ex, w: p.w, p })).sort((a, b) => a.v - b.v);
  const low = wquantile(inl, 0.25), mid = wquantile(inl, 0.5), high = wquantile(inl, 0.75);
  const anchor = anchorFor(level, dropped, anchors ? { ...DEFAULT_ANCHORS, ...anchors } : ANCHORS);
  const est = wquantile(inl, anchor);
  const neff = inl.reduce((s, x) => s + x.w, 0);
  const spread = low > 0 ? high / low : Infinity;
  const confidence = neff >= 4 && spread <= 2.2 ? "high" : neff >= 2.5 && spread <= 4 ? "mid" : "low";
  const stale = inl.filter((x) => x.p.days != null && x.p.days > 14);
  // дешёвые лоты, которые висят давно, — главный обман «самого дешёвого»
  const cheapest = inl.slice(0, Math.max(1, Math.ceil(inl.length / 4)));
  const cheapStale = cheapest.filter((x) => x.p.days != null && x.p.days > 14).length / cheapest.length;

  // валюта: в какой выставлено больше всего похожих и где просят больше в пересчёте
  const byCur = {};
  for (const x of inl) {
    const c = (byCur[x.p.cur] ||= { n: 0, pts: [] });
    c.n++;
    c.pts.push({ v: x.v, w: x.w });
  }
  for (const c of Object.values(byCur)) c.median = wquantile(c.pts.sort((a, b) => a.v - b.v), 0.5);
  const mainCur = Object.entries(byCur).sort((a, b) => b[1].n - a[1].n)[0]?.[0] || null;
  const solid = Object.entries(byCur).filter(([, c]) => c.n >= 3).sort((a, b) => b[1].median - a[1].median);
  let bestCur = null, gain = 0;
  if (solid.length >= 2) {
    const [top, next] = solid;
    gain = top[1].median / next[1].median - 1;
    // разница больше 60% — это уже разные по качеству вещи (дорогие выставляют за div), а не выгода валюты
    if (gain > 0.1 && gain <= 0.6) bestCur = top[0];
    else gain = 0;
  }
  return {
    n: pts.length, used: inl.length, outliers: pts.length - inl.length, neff,
    low, mid, high, est, list: niceRound(est * 0.97), spread, confidence, anchor,
    staleShare: inl.length ? stale.length / inl.length : 0, cheapStale,
    byCur, mainCur, bestCur, gain, points: pts,
  };
}

export const CONFIDENCE_RU = { high: "высокая", mid: "средняя", low: "низкая" };
