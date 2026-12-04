// Советы и лайфхаки к проверенному предмету: где выгоднее продать, что докрафтить, на что смотрит покупатель.
// Чистые функции: на вход — предмет и цены, на выход — список подсказок. Действия (поиск по свойству и т.п.) выполняет app.js.

/** Свойства, которые делают цену. ref — как в базе свойств EE2 (английский шаблон). */
export const KEY_STATS = [
  { re: /^# to Level of all (Spell|Projectile|Melee|Minion|Attack|Elemental|Fire|Cold|Lightning|Chaos|Physical Spell|Fire Spell|Cold Spell|Lightning Spell|Chaos Spell)? ?Skills$|^# to Level of all Skills$/, why: "уровни умений — одно из самых дорогих свойств, его ищут первым", min: 1 },
  { re: /^#% increased Movement Speed$/, why: "скорость передвижения — главное в цене сапог", min: 20, cats: ["Boots"] },
  { re: /^# to Spirit$/, why: "дух нужен билдам с аурами и приспешниками", min: 30 },
  { re: /^#% increased Critical Damage Bonus$/, why: "бонус крит. урона ценят крит-билды", min: 20 },
  { re: /^#% increased Critical Hit Chance$/, why: "шанс крит. удара — ключевое для крит-билдов", min: 20 },
  { re: /^#% increased Physical Damage$/, why: "повышение физ. урона — основа цены оружия", min: 100, cats: ["weapon"] },
  { re: /^#% increased Attack Speed$/, why: "скорость атаки на оружии и перчатках ценится", min: 10 },
  { re: /^#% increased Cast Speed$/, why: "скорость сотворения чар — для кастеров", min: 15 },
  { re: /^#% increased Spell Damage$/, why: "урон от чар — для кастеров", min: 60 },
  { re: /^# to maximum Energy Shield$|^#% increased Energy Shield$/, why: "энергощит — основа защиты у ЭЩ-билдов", min: 50 },
  { re: /^# to maximum Life$/, why: "здоровье нужно почти всем — повышает спрос", min: 80 },
  { re: /^#% increased Rarity of Items found$/, why: "редкость предметов ценят фармеры", min: 15 },
];

const GOOD_ILVL = 80;
const CURRENCY_REF = {
  exalt: "Exalted Orb", regal: "Regal Orb", chaos: "Chaos Orb", aug: "Orb of Augmentation", transmute: "Orb of Transmutation",
  annul: "Orb of Annulment", divine: "Divine Orb", whetstone: "Blacksmith's Whetstone", scrap: "Armourer's Scrap",
  bauble: "Glassblower's Bauble", gemcutter: "Gemcutter's Prism", alch: "Orb of Alchemy",
};

/** Цена в возвышениях по poe.ninja (null, если нет данных). */
export function exValue(ctx, ref) {
  const n = ctx.ninja?.items?.[ref];
  const r = ctx.ninja?.rates?.exalted;
  if (n && r) return n.v * r;
  const sc = ctx.scout?.items?.[ref];
  return sc?.ex != null ? sc.ex : null;
}

function fmt(n) {
  if (n == null || !isFinite(n)) return "—";
  if (n >= 100) return String(Math.round(n));
  if (n >= 10) return String(Math.round(n * 10) / 10).replace(".", ",");
  return String(Math.round(n * 100) / 100).replace(".", ",");
}

/** Удобная запись суммы в возвышениях: от 1 божественной — в божественных. */
export function money(ctx, ex) {
  const div = ctx.ninja?.rates?.exalted;
  if (ex == null) return "—";
  if (div && ex >= div * 0.95) return `${fmt(ex / div)} div`;
  return `${fmt(ex)} ex`;
}

function curName(ctx, key) {
  return ctx.names?.(CURRENCY_REF[key]) || CURRENCY_REF[key];
}

/** Префиксы/суффиксы предмета и сколько мест свободно. */
export function affixes(item) {
  const ex = (item.newMods || []).filter((m) => m.info.type === "explicit" || m.info.type === "fractured" || m.info.type === "desecrated");
  const pre = ex.filter((m) => m.info.generation === "prefix").length;
  const suf = ex.filter((m) => m.info.generation === "suffix").length;
  let max = item.rarity === "Magic" ? 1 : item.rarity === "Rare" ? 3 : 0;
  if (item.rarity === "Rare" && /Jewel/.test(item.category || "")) max = 2;
  return { pre, suf, max, freePre: Math.max(0, max - pre), freeSuf: Math.max(0, max - suf), known: pre + suf === ex.length };
}

/** Строка свойства со значениями предмета: «+86 к максимуму маны». */
export function statLine(st) {
  const r = st.roll;
  let s = st.translation?.string || st.stat?.ref || "";
  return s.replace(/#/, r ? fmt(r.value) : "#").replace(/#/g, "…");
}

/** Ключевые свойства предмета с ярусами. */
export function keyMods(item) {
  const out = [];
  const isWeapon = WEAPON.test(item.category || "");
  for (const m of item.newMods || []) {
    if (m.info.type !== "explicit" && m.info.type !== "fractured" && m.info.type !== "desecrated") continue;
    for (const st of m.stats) {
      const k = KEY_STATS.find((k) => k.re.test(st.stat.ref));
      if (!k) continue;
      if (k.cats && !k.cats.some((c) => (c === "weapon" ? isWeapon : (item.category || "").includes(c)))) continue;
      const v = st.roll?.value ?? 0;
      const t = m.info.tier;
      const strong = t ? t <= 3 || (t <= 4 && v >= (k.min || 0) * 1.3) : v >= (k.min || 0) * 1.3;
      if (!strong || (v < (k.min || 0) && !(t && t <= 2))) continue;
      if (out.some((o) => o.ref === st.stat.ref)) continue;
      out.push({ ref: st.stat.ref, text: statLine(st), tier: t, why: k.why, value: v });
    }
  }
  return out;
}

function topTierCount(item) {
  return (item.newMods || []).filter((m) => m.info.type === "explicit" && m.info.tier && m.info.tier <= 2).length;
}

/** Насколько хорошо выпали значения уникального предмета (0..1) — по свойствам с диапазоном. */
export function uniqueRoll(item) {
  const pcts = [];
  for (const m of item.newMods || []) {
    for (const st of m.stats) {
      const r = st.roll;
      if (!r || r.max === r.min) continue;
      pcts.push((r.value - r.min) / (r.max - r.min));
    }
  }
  if (!pcts.length) return null;
  return pcts.reduce((a, b) => a + b, 0) / pcts.length;
}

/** Где выгоднее продавать валюту: сравнение запрашиваемых курсов за возвышения и за божественные. */
export function bestSellCurrency(ctx) {
  const divEx = ctx.ninja?.rates?.exalted;
  if (!ctx.bulk || !divEx) return null;
  const best = {};
  for (const g of ctx.bulk) {
    if (!g?.listed?.length) continue;
    // не в сети — старые цены; в разы дальше курса poe.ninja — тролли и приманки
    const fair = ctx.ninjaRef ? exValue(ctx, ctx.ninjaRef) : null;
    const sane = (r) => {
      if (!fair) return true;
      const ex = (r.exchangeAmount / r.itemAmount) * (g.haveTag === "divine" ? divEx : g.haveTag === "exalted" ? 1 : NaN);
      return !(ex > fair * 2.5 || ex < fair * 0.4);
    };
    const online = g.listed.filter((r) => r.accountStatus !== "offline" && sane(r));
    const pool = online.length >= 2 ? online : null;
    if (!pool) continue;
    // берём медиану трёх самых дешёвых: одиночные демпинги не в счёт
    const rates = pool.map((r) => r.exchangeAmount / r.itemAmount).sort((a, b) => a - b).slice(0, 3);
    const rate = rates[Math.floor((rates.length - 1) / 2)];
    best[g.haveTag] = { rate, ex: g.haveTag === "divine" ? rate * divEx : g.haveTag === "exalted" ? rate : null };
  }
  if (!best.exalted?.ex || !best.divine?.ex) return null;
  const hi = best.exalted.ex >= best.divine.ex ? "exalted" : "divine";
  const lo = hi === "exalted" ? "divine" : "exalted";
  const gain = best[hi].ex / best[lo].ex - 1;
  return { hi, lo, gain, hiEx: best[hi].ex, loEx: best[lo].ex, hiRate: best[hi].rate };
}

/** Сводка по выдаче трейда: цена «быстро продать», валюта, подозрения на фиксинг. */
export function listingAdvice(ctx) {
  const s = ctx.search;
  if (!s?.results?.length) return null;
  const toEx = (r) => ctx.toEx(r.priceAmount, r.priceCurrency);
  const online = s.results.filter((r) => r.accountStatus !== "offline" && toEx(r) != null);
  const pool = online.length >= 3 ? online : s.results.filter((r) => toEx(r) != null);
  if (!pool.length) return null;
  const sorted = pool.map(toEx).sort((a, b) => a - b);
  const cheapest = sorted[0];
  const second = sorted[1] ?? cheapest;
  // одинокий лот сильно дешевле остальных — чаще приманка или ошибка продавца
  const lonely = sorted.length >= 4 && cheapest < second * 0.6;
  const base = lonely ? second : cheapest;
  const counts = {};
  for (const r of s.results.slice(0, 10)) counts[r.priceCurrency] = (counts[r.priceCurrency] || 0) + 1;
  const mainCur = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
  // как в EE2: если среди первых лотов почти нет цен в ходовой валюте — их выставили «для вида», чтобы задрать рынок
  const common = s.results.filter((r) => /chaos|exalted|divine/i.test(r.priceCurrency) || (/^(aug|regal|transmute)$/.test(r.priceCurrency) && r.priceAmount < 30));
  const fixed = s.results.length > 15 && common.length < 5;
  return { quick: base * 0.95, cheapest, lonely, mainCur, fixed, total: s.total, typical: sorted[Math.floor((Math.min(sorted.length, 10) - 1) / 2)] };
}

const ARMOUR = /Helmet|Gloves|Boots|BodyArmour|Body Armour|Shield|Buckler|Focus/;
const WEAPON = /Bow|Crossbow|Wand|Staff|Sceptre|Mace|Spear|Quarterstaff|Flail|Axe|Sword|Dagger|Claw|Weapon/i;

/** То же в другой валюте: « = 3 chaos» или « = 1 200 ex» — чтобы не считать в уме. */
function alt(ctx, ex) {
  const div = ctx.ninja?.rates?.exalted, chaos = ctx.ninja?.rates?.chaos;
  if (!div) return "";
  if (ex >= div * 0.95) return ` (= ${fmt(ex)} ex)`;
  if (chaos && ex >= div / chaos) return ` (= ${fmt(ex / (div / chaos))} chaos)`;
  return "";
}

/** Главная функция: список советов к предмету. */
export function buildTips(ctx) {
  const tips = [];
  const item = ctx.item;
  if (!item) return tips;
  const add = (t) => tips.push(t);
  const cat = item.category || "";
  // цена одной штуки: по парам, где штуку можно продать саму (div не делится — см. app.js unitInfo)
  const ninjaEx = ctx.unitEx ?? (ctx.ninjaRef ? exValue(ctx, ctx.ninjaRef) : null);
  const divEx = ctx.ninja?.rates?.exalted;

  // ---- два источника цен: poe.ninja и poe2scout ----
  if (ninjaEx != null && ctx.scoutEx != null && ninjaEx > 0) {
    const r = ctx.scoutEx / ninjaEx;
    if (r > 1.25 || r < 0.8) {
      // кому верить: poe.ninja считает по сделкам биржи в игре (есть объём), poe2scout — среднее за сутки, сайт трейда для валюты почти пуст
      const vol = ctx.ninja?.items?.[ctx.ninjaRef]?.vol;
      const live = vol != null && vol >= 5;
      add({ tone: "info", icon: "≠", title: "Кому верить по цене", text: `poe.ninja: 1 шт. ≈ ${money(ctx, ninjaEx)}${vol != null ? ` (оборот ≈ ${fmt(vol)} div в сутки)` : ""}, poe2scout: ${money(ctx, ctx.scoutEx)}. ${live ? "Верь poe.ninja: он считает по сделкам биржи в игре, poe2scout — среднее за сутки, запаздывает." : "Сделок мало — цена неустойчива; смотри рыночный курс в окне «Обмен валют» с пустыми полями."} Лоты на сайте трейда для валюты — приманки, их не слушай.` });
    }
  }
  if (item.rarity === "Unique" && ctx.scoutEx != null) {
    const la0 = listingAdvice(ctx);
    if (la0?.typical != null && la0.typical > 0) {
      const r = ctx.scoutEx / la0.typical;
      if (r > 3 || r < 1 / 3) add({ tone: "warn", icon: "≠", title: "poe2scout расходится с трейдом", text: `poe2scout: ${money(ctx, ctx.scoutEx)}, а похожие на трейде сейчас ≈ ${money(ctx, la0.typical)}. poe2scout считает по средним за сутки и по всем роллам — верь трейду.` });
    } else {
      add({ tone: "info", icon: "◈", title: "Цена по poe2scout", text: `≈ ${money(ctx, ctx.scoutEx)} — среднее за сутки по всем роллам. Точнее — по похожим на трейде.` });
    }
  }

  // ---- валюта и всё, что продаётся пачками ----
  if (ninjaEx != null) {
    const qty = item.stackSize?.value || 1;
    const sell = bestSellCurrency(ctx);
    if (sell && sell.gain > 0.06) {
      add({ tone: "money", icon: "⇄", title: `Продавай за ${sell.hi === "divine" ? "божественные" : "возвышения"}`,
        text: `Сейчас за ${sell.hi === "divine" ? "div" : "ex"} просят ≈ ${money(ctx, sell.hiEx)} за штуку, за ${sell.lo === "divine" ? "div" : "ex"} — ${money(ctx, sell.loEx)}. Разница ${Math.round(sell.gain * 100)}%.` });
    }
    if (divEx) {
      const chaos = ctx.ninja.rates.chaos;
      add({ tone: "info", icon: "◈", title: "Курс сейчас", text: `1 div = ${fmt(divEx)} ex${chaos ? ` = ${fmt(chaos)} chaos; 1 chaos ≈ ${fmt(divEx / chaos)} ex` : ""}.` });
    }
    if (qty > 1 && ninjaEx * qty >= (divEx || 1e9)) {
      add({ tone: "money", icon: "◆", title: "Стопка тянет на божественные", text: `${qty} шт. ≈ ${money(ctx, ninjaEx * qty)} — выставляй всю пачку в div, так покупателю проще.` });
    } else if (ninjaEx < 1) {
      add({ tone: "info", icon: "▤", title: "Мелочь — продавай пачкой", text: `Штука стоит ${fmt(ninjaEx)} ex: по одной её не купят. Копи и продавай пачками на бирже валюты.` });
    }
    return tips;
  }

  // ---- снаряжение ----
  if (item.isCorrupted) add({ tone: "warn", icon: "✕", title: "Осквернён", text: "Изменить сферами нельзя — цена только по тому, что есть. Не трать на него валюту." });
  if (item.isUnidentified) add({ tone: "info", icon: "?", title: "Сначала опознай", text: "Неопознанные продаются плохо: свиток мудрости ничего не стоит, а свойства могут оказаться дорогими." });

  const keys = keyMods(item);
  keys.sort((a, b) => (a.tier || 9) - (b.tier || 9));
  if (keys.length) {
    const k = keys[0];
    const mp = ctx.modPrice?.[k.ref];
    let extra = "";
    let tone = "money";
    let title = keys.length > 1 ? "Свойства делают цену" : `Свойство делает цену${k.tier ? ` (ярус ${k.tier})` : ""}`;
    if (mp?.loading) extra = " Смотрю, сколько стоят редкие с ним…";
    else if (mp?.typicalEx != null) {
      extra = ` Редкие с ним на трейде: обычно ≈ ${money(ctx, mp.typicalEx)}${alt(ctx, mp.typicalEx)} (лотов: ${mp.total}).`;
      // база дешёвая, а с этим свойством вещи дорогие — «кинь пару сфер»
      if (ctx.priceEx != null && mp.typicalEx > Math.max(ctx.priceEx * 3, 10) && !item.isCorrupted && item.rarity !== "Unique") {
        title = "Выгодно докрафтить";
        tone = "craft";
        extra += ` Это в ${fmt(mp.typicalEx / Math.max(ctx.priceEx, 0.5))} раз дороже твоего предмета — пара сфер может окупиться.`;
      }
    } else if (mp?.total === 0) extra = " Редких с ним на трейде сейчас нет.";
    const list = keys.slice(0, 3).map((x) => `«${x.text}»${x.tier ? ` (ярус ${x.tier})` : ""} — ${x.why}`).join("; ");
    add({ tone, icon: "★", title, text: `${list}.${extra}`, action: { id: "search-mod", ref: k.ref, label: keys.length > 1 ? "Цена редких с первым из них" : "Цена редких с этим свойством" } });
  }

  const modifiable = !item.isCorrupted && !item.isMirrored && !item.isSanctified && item.info?.craftable;
  const af = affixes(item);
  if (modifiable && item.rarity === "Magic") {
    const best = (item.newMods || []).filter((m) => m.info.type === "explicit").sort((a, b) => (a.info.tier || 9) - (b.info.tier || 9))[0];
    if (best && best.info.tier && best.info.tier <= 2) {
      const regal = exValue(ctx, CURRENCY_REF.regal);
      add({ tone: "craft", icon: "⚒", title: "Кинь сферу царей", text: `У волшебного предмета свойство ${best.info.tier}-го яруса. ${curName(ctx, "regal")}${regal ? ` (≈ ${money(ctx, regal)})` : ""} сделает его редким с сохранением свойства, дальше — сферы возвышения.`,
        action: keys[0] ? { id: "search-mod", ref: keys[0].ref, label: "Сколько стоят редкие с ним" } : null });
    } else if (af.pre + af.suf === 1) {
      add({ tone: "craft", icon: "⚒", title: "Есть место ещё под одно свойство", text: `${curName(ctx, "aug")} добавит второе свойство почти даром.` });
    }
  }
  if (modifiable && item.rarity === "Rare" && af.max && (af.freePre || af.freeSuf) && (keys.length || topTierCount(item) >= 2)) {
    const exalt = exValue(ctx, CURRENCY_REF.exalt) ?? 1;
    const parts = [];
    if (af.freePre) parts.push(`${af.freePre} префикс${af.freePre > 1 ? "а" : ""}`);
    if (af.freeSuf) parts.push(`${af.freeSuf} суффикс${af.freeSuf > 1 ? "а" : ""}`);
    add({ tone: "craft", icon: "✚", title: "Можно докрафтить", text: `Свободно: ${parts.join(" и ")}. ${curName(ctx, "exalt")} (≈ ${money(ctx, exalt)}) добавит свойство — удачный бросок может поднять цену в разы. Сначала проверь цену как есть.` });
  }

  if (item.isVeiled) {
    add({ tone: "craft", icon: "◐", title: "Неизвестное очернённое свойство", text: "Сначала раскрой его — до раскрытия покупатель платит как за пустое место, а после может выпасть дорогое свойство." });
  }
  const frac = (item.newMods || []).find((m) => m.info.type === "fractured");
  if (frac && item.rarity === "Rare" && !item.isCorrupted) {
    const st = frac.stats[0];
    add({ tone: "money", icon: "⛓", title: "Расколотое свойство", text: `«${st ? statLine(st) : "свойство"}» закреплено навсегда — крафтеры берут такие предметы как основу${frac.info.tier && frac.info.tier <= 2 ? ", а с высоким ярусом особенно" : ""}. Проверь цену по нему отдельно.`,
      action: st ? { id: "search-mod", ref: st.stat.ref, label: "Цена по расколотому свойству" } : null });
  }

  const tops = topTierCount(item);
  if (item.rarity === "Rare" && tops >= 3) {
    add({ tone: "money", icon: "▲", title: `${tops} свойства высших ярусов`, text: "Сильная вещь. Сравни с лотами по точным свойствам — «Псевдо» может занизить цену.", action: { id: "preset", label: "Искать по свойствам как есть" } });
  }

  if (modifiable && (item.rarity === "Normal" || item.rarity === "Magic") && item.itemLevel >= GOOD_ILVL && (ARMOUR.test(cat) || WEAPON.test(cat) || /Ring|Amulet|Belt/.test(cat))) {
    add({ tone: "craft", icon: "◇", title: `База ilvl ${item.itemLevel} — для крафта`, text: "На высоком уровне предмета доступны лучшие ярусы свойств. Чистые базы ilvl 80+ берут крафтеры — проверь цену такой же базы.",
      action: { id: "search-base", label: "Цена такой базы" } });
  }

  if (modifiable && item.quality != null && item.quality < 20 && (ARMOUR.test(cat) || WEAPON.test(cat))) {
    const ref = WEAPON.test(cat) ? CURRENCY_REF.whetstone : CURRENCY_REF.scrap;
    const cost = exValue(ctx, ref);
    add({ tone: "craft", icon: "↑", title: `Подними качество до 20%`, text: `Сейчас ${item.quality}%. ${ctx.names?.(ref) || ref}${cost != null ? ` (≈ ${money(ctx, cost)} за штуку)` : ""} добавляет качество — ${WEAPON.test(cat) ? "физ. урон" : "защита"} выше, продаётся дороже.` });
  }

  if (item.rarity === "Unique") {
    const roll = uniqueRoll(item);
    if (roll != null) {
      const pct = Math.round(roll * 100);
      add({ tone: roll >= 0.7 ? "money" : "info", icon: "✦", title: `Роллы уника: ${pct}% от максимума`,
        text: roll >= 0.7 ? "Хорошие значения — ставь цену выше дешёвых лотов, их обычно продают со слабыми роллами." : roll <= 0.3 ? "Значения слабые — продавай по минимальной цене, дороже не уйдёт." : "Средние значения — цена около средней по рынку." });
    }
  }

  // ---- по выдаче трейда ----
  const an = ctx.analysis;
  const la = an ? null : listingAdvice(ctx);
  if (an) {
    const conf = { high: "высокая", mid: "средняя", low: "низкая" }[an.confidence];
    if (an.est < 2) {
      const open = modifiable && item.rarity === "Rare" && (af.freePre || af.freeSuf);
      add({ tone: "warn", icon: "⌀", title: "Почти ничего не стоит", text: `Оценка ≈ ${money(ctx, an.est)}. ${open ? "Как есть — не продать; либо докрафти, либо отдай торговцу за золото." : "Не трать время на продажу — отдай торговцу за золото."}` });
    } else {
      add({ tone: "money", icon: "⚡", title: "Сколько ставить", text: `≈ ${money(ctx, an.list)}${alt(ctx, an.list)} — у нижней части диапазона ${money(ctx, an.low)}–${money(ctx, an.high)}, продастся быстро. Уверенность ${conf}${an.confidence === "low" ? ": цена сильно зависит от роллов, сравни лоты наведением" : ""}.` });
    }
    if (an.cheapStale > 0.5) add({ tone: "info", icon: "⌛", title: "Самые дешёвые — зависшие", text: "Дешёвые лоты висят неделями: их не покупают — это не цена твоей вещи. Оценка считает свежие лоты важнее." });
    if (an.outliers) add({ tone: "info", icon: "✂", title: `Отброшено выбросов: ${an.outliers}`, text: "Лоты в разы дешевле или дороже остальных — приманки, ошибки и «мечты» продавцов. В оценку не идут." });
  }
  if (la) {
    if (la.typical != null && la.typical < 2) {
      const open = modifiable && item.rarity === "Rare" && (af.freePre || af.freeSuf);
      add({ tone: "warn", icon: "⌀", title: "Почти ничего не стоит", text: `Обычно ≈ ${money(ctx, la.typical)}. ${open ? "Как есть — не продать; либо докрафти, либо отдай торговцу за золото." : "Не трать время на продажу — отдай торговцу за золото."}` });
    } else {
      add({ tone: "money", icon: "⚡", title: "Чтобы продать быстро", text: `Ставь ≈ ${money(ctx, la.quick)}${alt(ctx, la.quick)}${la.lonely ? " (один лот заметно дешевле остальных — скорее приманка, его не считаю)" : ""}. ${la.mainCur ? `Большинство похожих выставлено в ${la.mainCur === "divine" ? "div" : la.mainCur === "exalted" ? "ex" : ctx.curLabel?.(la.mainCur) || la.mainCur}.` : ""}` });
    }
    if (la.fixed) add({ tone: "warn", icon: "!", title: "Похоже на сговор цен", text: "Первые лоты по одной цене от разных продавцов — их часто выставляют, чтобы задрать рынок. Смотри цены дальше по списку." });
    if (la.total < 5) add({ tone: "info", icon: "…", title: "Мало предложений", text: "Цена условная: похожих почти нет. Можно выставить дороже и снижать раз в день." });
  } else if (ctx.search && ctx.search.total === 0) {
    add({ tone: "info", icon: "∅", title: "Похожих нет", text: "Сними часть галочек или понизь минимумы. Если и так пусто — вещь редкая: выставь дорого и снижай." });
  }

  return tips;
}
