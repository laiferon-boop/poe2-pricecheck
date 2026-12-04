// Советы: на реальных и собранных вручную предметах проверяем, что подсказки появляются там, где нужны, и молчат, где не нужны.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { core as C, setup, ROOT } from "./harness.mjs";

const T = await import(pathToFileURL(path.join(ROOT, "ui", "js", "tips.js")).href);
await setup("ru");

const NINJA = {
  rates: { exalted: 400, chaos: 12.4 },
  items: {
    "Exalted Orb": { v: 0.0025 }, "Regal Orb": { v: 0.004 }, "Orb of Augmentation": { v: 0.0005 },
    "Reaver Catalyst": { v: 0.7 }, "Armourer's Scrap": { v: 0.0008 }, "Blacksmith's Whetstone": { v: 0.0009 },
    "Chaos Orb": { v: 0.08 }, "Divine Orb": { v: 1 },
  },
};
const toEx = (amt, cur) => ({ exalted: 1, divine: 400, chaos: 32, regal: 1.6, aug: 0.2 })[cur] * amt;

function ctx(item, extra = {}) {
  return { item, ninja: NINJA, ninjaRef: null, bulk: null, search: null, toEx, names: (r) => C.ITEM_BY_REF("ITEM", r)?.[0]?.name, ...extra };
}
function parse(text) {
  const r = C.parseClipboard(text);
  assert.ok(r.isOk(), "не разобран: " + (r.isErr() && r.error));
  return r.value;
}
const titles = (tips) => tips.map((t) => t.title);
const has = (tips, re) => tips.some((t) => re.test(t.title + " " + t.text));

test("валюта: курс, мелочь и выбор валюты для продажи", () => {
  const item = parse(`Класс предмета: Стопки валюты\nРедкость: Валюта\nРазбойничий катализатор\n--------\nРазмер стопки: 5/20\n`);
  const bulk = [
    { haveTag: "exalted", listed: [{ exchangeAmount: 250, itemAmount: 1, accountStatus: "online" }, { exchangeAmount: 260, itemAmount: 1, accountStatus: "online" }, { exchangeAmount: 270, itemAmount: 1, accountStatus: "online" }] },
    { haveTag: "divine", listed: [{ exchangeAmount: 1, itemAmount: 1, accountStatus: "online" }, { exchangeAmount: 1, itemAmount: 1, accountStatus: "online" }] },
  ];
  const tips = T.buildTips(ctx(item, { ninjaRef: "Reaver Catalyst", bulk }));
  assert.ok(has(tips, /Продавай за божественные/), titles(tips).join(" | "));
  assert.ok(has(tips, /1 div = 400 ex/));
  assert.ok(has(tips, /Стопка тянет на божественные/), "5 шт по 280 ex = 3,5 div");
  // и наоборот: дешёвая мелочь
  const cheap = T.buildTips(ctx(item, { ninjaRef: "Orb of Augmentation" }));
  assert.ok(has(cheap, /пачкой/));
});

test("продавцы не в сети не влияют на выбор валюты", () => {
  const bulk = [
    { haveTag: "exalted", listed: [{ exchangeAmount: 1, itemAmount: 1, accountStatus: "offline" }, { exchangeAmount: 2, itemAmount: 1, accountStatus: "offline" }] },
    { haveTag: "divine", listed: [{ exchangeAmount: 1, itemAmount: 1, accountStatus: "online" }, { exchangeAmount: 1, itemAmount: 1, accountStatus: "online" }] },
  ];
  assert.equal(T.bestSellCurrency({ ninja: NINJA, bulk }), null);
});

test("волшебный предмет со свойством 1-го яруса: совет кинуть сферу царей", () => {
  const item = parse(`Класс предмета: Сапоги
Редкость: Волшебный
Сыромятные сапоги скорости
--------
Уклонение: 30
--------
Уровень предмета: 82
--------
{ Суффикс "скорости" (Уровень: 1) }
35(30-35)% повышение скорости передвижения
`);
  const tips = T.buildTips(ctx(item));
  assert.ok(has(tips, /сферу царей/i), titles(tips).join(" | "));
  assert.ok(has(tips, /скорость передвижения/), "ключевое свойство сапог");
  const key = tips.find((t) => t.action?.id === "search-mod");
  assert.ok(key && /Movement Speed/.test(key.action.ref));
});

test("чистая база высокого уровня: совет для крафта и качество", () => {
  const item = parse(`Класс предмета: Сапоги
Редкость: Обычный
Сыромятные сапоги
--------
Качество: +5% (augmented)
Уклонение: 30
--------
Уровень предмета: 82
`);
  const tips = T.buildTips(ctx(item));
  assert.ok(has(tips, /База ilvl 82/), titles(tips).join(" | "));
  assert.ok(has(tips, /качество до 20%/));
});

test("редкий со свободными местами: совет докрафтить", () => {
  const items = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "fixtures", "ru_items.json"), "utf8"));
  let found = 0;
  for (const s of items.filter((x) => x.rarity === "rare")) {
    const item = parse(s.text);
    const af = T.affixes(item);
    const tips = T.buildTips(ctx(item));
    const open = !item.isCorrupted && (af.freePre || af.freeSuf);
    // докрафт советуем, только если есть ради чего: ключевое свойство или 2+ свойства высших ярусов
    const worth = T.keyMods(item).length || item.newMods.filter((m) => m.info.type === "explicit" && m.info.tier && m.info.tier <= 2).length >= 2;
    assert.equal(has(tips, /Можно докрафтить/), Boolean(open && item.info.craftable && worth), s.base);
    if (open) found++;
    assert.ok(af.pre <= 3 && af.suf <= 3, "больше трёх префиксов/суффиксов у " + s.base);
  }
  assert.ok(found > 5, "среди образцов должны быть недокрафченные");
});

test("выдача: дешёвый предмет, быстрая цена, приманка, сговор", () => {
  const item = parse(JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "fixtures", "ru_items.json"), "utf8"))[0].text);
  const mk = (n, cur, st = "online") => ({ priceAmount: n, priceCurrency: cur, accountStatus: st });
  // дёшево
  let tips = T.buildTips(ctx(item, { search: { total: 500, results: [mk(1, "regal"), mk(1, "regal"), mk(1, "exalted"), mk(2, "exalted")] } }));
  assert.ok(has(tips, /Почти ничего не стоит/));
  // дорого: совет по цене, одиночная приманка отбрасывается
  tips = T.buildTips(ctx(item, { search: { total: 40, results: [mk(10, "exalted"), mk(60, "exalted"), mk(65, "exalted"), mk(70, "exalted"), mk(1, "divine")] } }));
  const quick = tips.find((t) => /продать быстро/.test(t.title));
  assert.ok(quick && /57/.test(quick.text) && /приманка/.test(quick.text), quick?.text);
  // обычные цены в ходовой валюте — не сговор
  const many = Array.from({ length: 20 }, (_, i) => mk(1, i < 10 ? "regal" : "exalted"));
  assert.ok(!has(T.buildTips(ctx(item, { search: { total: 900, results: many } })), /сговор/));
  // первые лоты в редкой валюте — подозрение
  const odd = Array.from({ length: 20 }, () => mk(3, "annul"));
  assert.ok(has(T.buildTips(ctx(item, { search: { total: 900, results: odd } })), /сговор/));
  // пусто
  assert.ok(has(T.buildTips(ctx(item, { search: { total: 0, results: [] } })), /Похожих нет/));
});

test("уник: оценка роллов", () => {
  const item = parse(`Класс предмета: Шлемы
Редкость: Уникальный
Золотой колпак
Войлочная шляпа
--------
Уклонение: 120
--------
Уровень предмета: 60
--------
{ Уникальное свойство }
+49(30-50) к уклонению
`);
  const tips = T.buildTips(ctx(item));
  assert.ok(has(tips, /Роллы уника: \d+%/), titles(tips).join(" | "));
});

test("осквернённый предмет не получает советов по крафту", () => {
  const item = parse(`Класс предмета: Сапоги
Редкость: Обычный
Сыромятные сапоги
--------
Качество: +5% (augmented)
Уклонение: 30
--------
Уровень предмета: 82
--------
Осквернено
`);
  const tips = T.buildTips(ctx(item));
  assert.ok(has(tips, /Осквернён/));
  assert.ok(!has(tips, /База ilvl|качество до 20|докрафтить/), titles(tips).join(" | "));
});

test("ключевые свойства — одним советом, слабые ярусы не хвалим", () => {
  const item = parse(`Класс предмета: Шлемы
Редкость: Редкий
Тестовый бастион
Чародейская тиара
--------
Энергетический щит: 300
--------
Уровень предмета: 80
--------
{ Префикс "Тест" (Уровень: 1) }
+2(2-3) к уровню всех камней умений приспешников
{ Префикс "Тест" (Уровень: 1) }
+40(36-40) к духу
{ Суффикс "Тест" (Уровень: 6) }
12(10-12)% повышение редкости найденных предметов
`);
  const tips = T.buildTips(ctx(item));
  const key = tips.filter((t) => /делае?ю?т цену/.test(t.title));
  assert.equal(key.length, 1, titles(tips).join(" | "));
  assert.ok(/приспешников/.test(key[0].text) && !/редкости/.test(key[0].text), key[0].text);
});

test("poe2scout: расхождение с poe.ninja и с трейдом, запасной источник цен валюты", () => {
  const cur = parse(`Класс предмета: Стопки валюты\nРедкость: Валюта\nРазбойничий катализатор\n--------\nРазмер стопки: 1/20\n`);
  // poe.ninja 0.7 div = 280 ex, poe2scout 342 ex — расходятся на 22%: молчим; 400 ex — уже совет
  assert.ok(!has(T.buildTips(ctx(cur, { ninjaRef: "Reaver Catalyst", scoutEx: 300 })), /Кому верить по цене/));
  assert.ok(has(T.buildTips(ctx(cur, { ninjaRef: "Reaver Catalyst", scoutEx: 400 })), /Кому верить по цене/));
  const uni = parse(`Класс предмета: Шлемы\nРедкость: Уникальный\nЗолотой колпак\nВойлочная шляпа\n--------\nУклонение: 120\n--------\nУровень предмета: 60\n--------\n{ Уникальное свойство }\n+49(30-50) к уклонению\n`);
  assert.ok(has(T.buildTips(ctx(uni, { scoutEx: 28 })), /Цена по poe2scout/));
  const mk = (n) => ({ priceAmount: n, priceCurrency: "exalted", accountStatus: "online" });
  const far = T.buildTips(ctx(uni, { scoutEx: 500, search: { total: 50, results: [mk(30), mk(32), mk(35), mk(36)] } }));
  assert.ok(has(far, /poe2scout расходится с трейдом/), titles(far).join(" | "));
  const near = T.buildTips(ctx(uni, { scoutEx: 30, search: { total: 50, results: [mk(30), mk(32), mk(35), mk(36)] } }));
  assert.ok(!has(near, /расходится/));
  // валюта для советов: нет у poe.ninja — берём у poe2scout
  assert.equal(T.exValue({ ninja: { rates: { exalted: 400 }, items: {} }, scout: { items: { "Regal Orb": { ex: 2.5 } } } }, "Regal Orb"), 2.5);
});
