// Умный поиск похожих: сам выбирает важные свойства и ослабляет условия шагами, пока не найдётся достаточно лотов.
// Чистые функции: решают, ЧТО искать; запросы к трейду делает app.js.
import { KEY_STATS } from "./tips.js";

/** Мелочь, которая почти не влияет на цену: в сравнение берём в последнюю очередь. */
const MINOR = /Light Radius|Accuracy Rating$|Thorns|Stun Threshold|Stun Recovery|Mana Regeneration Rate|Life Regeneration Rate|Mana per enemy killed|Life per Enemy|per enemy killed|Item Rarity|Flask|Charm|Reload Time|Strength$|Dexterity$|Intelligence$|on [Yy]ou$|Duration on you|Projectile Speed/i;
/** Свойства-минусы: по ним похожие не ищем. */
const DOWNSIDE = /increased Attribute Requirements|reduced (Movement|Attack|Cast) Speed/i;

/** Суммы с маленьким значением почти ничего не стоят — понижаем вес (порог: значение, ниже которого «слабо»). */
const WEAK_PSEUDO = [
  [/total Elemental Resistance/, 25, 15], [/total to Chaos Resistance/, 13, 8], [/total maximum Life/, 70, 40],
  [/total maximum Mana/, 70, 45], [/total maximum Energy Shield$/, 40, 20], [/total increased maximum Energy Shield/, 25, 12],
  [/total to (Strength|Dexterity|Intelligence)$/, 25, 15], [/total to all Attributes/, 8, 5],
];
/** Свойства базы, которые есть у любого такого предмета — по ним искать бессмысленно. */
const BASE_PROPS = /^(Spirit|Attacks per Second|Critical Hit Chance|Block|Base Percentile|Reload Time|Runic Ward)/;
const GOOD_PROPS = /^(Total DPS|Physical DPS|Elemental DPS|Armour|Evasion Rating|Energy Shield): /;
const SKIP_TAGS = new Set(["rune", "added-rune", "enchant", "skill", "variant"]);

/** Ярус свойства, из которого взят фильтр (1 — лучший), если известен. */
function tierOf(f) {
  let best = null;
  for (const s of f.sources || []) {
    const t = s.modifier?.info?.tier;
    if (t && (best == null || t < best)) best = t;
  }
  return best;
}

/** Насколько свойство важно для цены. 0 — не брать в сравнение. */
/** Выученная на рынке важность свойств текущего класса вещей: { statRef: эффект на log цены } (ui/data/model.json). */
let LEARNED = null;
export function setLearned(map) { LEARNED = map || null; }

export function weightOf(f, item) {
  const w = baseWeight(f, item);
  if (w <= 0 || !LEARNED) return w;
  const imp = LEARNED[f.statRef || f.text || ""];
  if (imp == null) return w * 0.6;          // модель этого свойства не видела — доверяем правилам, но меньше
  // рынок показал, сколько свойство реально двигает цену; ярус — небольшая добавка (сильный ролл)
  const t = tierOf(f);
  return Math.max(0.1, 1 + imp * 12 + (t && t <= 2 ? 1 : 0));
}

function baseWeight(f, item) {
  if (f.hidden || !f.tradeId?.length) return 0;
  if (f.statRef === "# Empty Modifier") return 0;
  if (SKIP_TAGS.has(f.tag)) return 0;        // руны вынимаются, зачарования — не про сам предмет
  const ref = f.statRef || f.text || "";
  if (f.tag === "property") {
    if (BASE_PROPS.test(ref)) return 0;
    if (!GOOD_PROPS.test(ref)) return 0;
    // для оружия главное — общий ДПС; для брони — сумма защиты
    if (/^Total DPS/.test(ref)) return 6;
    if (/DPS/.test(ref)) return 0;
    return 3;
  }
  if (DOWNSIDE.test(ref)) return 0;
  if (!f.roll && !f.option) return f.tag === "implicit" ? 0 : 1;
  let w = 2;
  const t = tierOf(f);
  if (t) w += t === 1 ? 3 : t === 2 ? 2 : t === 3 ? 1 : 0;
  const v = typeof f.roll?.value === "number" ? Math.abs(f.roll.value) : null;
  // «дорогое» свойство считается дорогим, только если значение не мелкое (редкость 9% — не 18%)
  const key = KEY_STATS.find((k) => k.re.test(ref));
  if (key && (v == null || v >= (key.min || 0) || (t && t <= 2))) w += 4;
  if (f.tag === "pseudo") {
    w += 2;            // суммы (сопротивления, здоровье) — то, что ищут покупатели
    const weak = WEAK_PSEUDO.find(([re]) => re.test(ref));
    if (weak && v != null) w -= v < weak[2] ? 4 : v < weak[1] ? 2 : 0;
  }
  if (f.tag === "implicit") w -= 1;
  if (f.tag === "fractured") w += 1;
  if (MINOR.test(ref)) w -= 3;
  if (item?.rarity === "Unique" && f.roll && f.roll.min === f.roll.max) return 0;
  return Math.max(0, w);
}

/** Свойства для сравнения — самые важные, не больше max. */
export function pickStats(stats, item, max = 6) {
  return stats
    .map((f) => ({ f, w: weightOf(f, item) }))
    .filter((x) => x.w > 0)
    .sort((a, b) => b.w - a.w)
    .slice(0, max);
}

/** Какой стороной фильтр «лучше»: больше значение (min) или меньше (max) — как решило ядро EE2. */
export function side(f) {
  const r = f.roll;
  if (!r) return null;
  if (typeof r.default?.min === "number" || typeof r.min === "number") return "min";
  if (typeof r.default?.max === "number" || typeof r.max === "number") return "max";
  return "min";
}

function round(v, dp) {
  return dp ? Math.floor(v * 10) / 10 : Math.floor(v);
}

/** Поставить порог на lvl от значения предмета: 1 — как у предмета, 0.85 — на 15% хуже и т.д. */
export function applyLevel(f, lvl) {
  const r = f.roll;
  if (!r || typeof r.value !== "number") return;
  if (side(f) === "max") {
    r.min = "";
    r.max = r.dp ? Math.ceil(r.value * (2 - lvl) * 10) / 10 : Math.ceil(r.value * (2 - lvl));
  } else {
    r.max = "";
    r.min = round(r.value * lvl, r.dp);
  }
}

/** План шагов: [{level, keep}] — keep = сколько самых важных свойств оставить. */
export function plan(nPicked, cap = 6) {
  const steps = [];
  const levels = [1, 0.85, 0.7];
  for (let keep = nPicked; keep >= 1 && steps.length < cap; keep--) {
    for (const level of keep === nPicked ? levels : levels.slice(1)) {
      if (steps.length >= cap) break;
      steps.push({ level, keep });
    }
  }
  return steps;
}

/** Применить шаг к фильтрам набора: включить keep самых важных с порогом level, остальное выключить. */
export function applyStep(stats, picked, step) {
  const on = new Set(picked.slice(0, step.keep).map((x) => x.f));
  for (const f of stats) {
    if (on.has(f)) {
      f.disabled = false;
      applyLevel(f, step.level);
    } else {
      f.disabled = true;
    }
  }
}

/** Подпись шага для полосы прогресса. */
export function stepLabel(step, nPicked, picked) {
  const pct = Math.round((1 - step.level) * 100);
  const lvl = pct ? `−${pct}%` : "точно";
  if (step.keep === nPicked) return lvl;
  const dropped = picked.slice(step.keep).map((x) => x.f);
  return `${lvl}, без ${dropped.length} св.`;
}
