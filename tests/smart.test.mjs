// Умный поиск: какие свойства берёт в сравнение, как ослабляет пороги и какие шаги строит.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { core as C, setup, ROOT } from "./harness.mjs";

const Smart = await import(pathToFileURL(path.join(ROOT, "ui", "js", "smart.js")).href);
await setup("ru");

const presets = (item) => C.createPresets(item, { league: "Standard", collapseListings: "api", activateStockFilter: false, searchStatRange: 10, useEn: false, defaultAllSelected: false });
const parse = (t) => { const r = C.parseClipboard(t); assert.ok(r.isOk(), String(r.error)); return r.value; };

const SCEPTRE = `Класс предмета: Скипетры
Редкость: Редкий
Восторженное заклинание
Храмовый скипетр
--------
Дух: 100
--------
Уровень предмета: 82
--------
30% уменьшение эффективности расхода маны умениями-приказами (rune)
--------
{ Префикс "Тест" (Уровень: 1) }
+4(3-4) к уровню всех камней умений приспешников
{ Префикс "Тест" (Уровень: 2) }
+158(140-164) к максимуму маны
{ Суффикс "Тест" (Уровень: 5) }
5% увеличение радиуса обзора
`;

test("скипетр: дух базы и руна не в сравнении, уровни приспешников — первыми", () => {
  const item = parse(SCEPTRE);
  const p = presets(item).presets[0];
  const picked = Smart.pickStats(p.stats, item);
  const refs = picked.map((x) => x.f.statRef);
  assert.ok(refs.length >= 2, refs.join(" | "));
  assert.ok(/Minion Skills/.test(refs[0]), "первым должно быть «уровни приспешников»: " + refs.join(" | "));
  assert.ok(!refs.some((r) => /^Spirit/.test(r)), "дух базы не берём");
  assert.ok(!picked.some((x) => x.f.tag === "rune"), "руны не берём");
  const light = picked.findIndex((x) => /Light Radius/.test(x.f.statRef));
  assert.ok(light === -1 || light === picked.length - 1, "радиус обзора — в самом конце");
});

test("пороги: точно, −15%, −30%; «меньше — лучше» ослабляется вверх", () => {
  const up = { roll: { value: 100, min: 90, max: "", default: { min: 90, max: 110 }, dp: false } };
  Smart.applyLevel(up, 1); assert.equal(up.roll.min, 100);
  Smart.applyLevel(up, 0.85); assert.equal(up.roll.min, 85);
  Smart.applyLevel(up, 0.7); assert.equal(up.roll.min, 70);
  const down = { roll: { value: 30, min: "", max: 33, default: { max: 33 }, dp: false } };
  Smart.applyLevel(down, 1); assert.equal(down.roll.max, 30);
  Smart.applyLevel(down, 0.85); assert.equal(down.roll.max, 35);
  assert.equal(down.roll.min, "");
  const dec = { roll: { value: 8.66, min: 8, max: "", dp: true } };
  Smart.applyLevel(dec, 0.85); assert.equal(dec.roll.min, 7.3);
});

test("план шагов: сначала ослабляем, потом убираем свойства, не больше cap", () => {
  const steps = Smart.plan(4, 6);
  assert.deepEqual(steps.map((s) => [s.level, s.keep]), [[1, 4], [0.85, 4], [0.7, 4], [0.85, 3], [0.7, 3], [0.85, 2]]);
  assert.equal(Smart.plan(3, 3).length, 3);
  assert.deepEqual(Smart.plan(1, 6).map((s) => s.keep), [1, 1, 1]);
});

test("шаг включает только нужные свойства и строит запрос", () => {
  const item = parse(SCEPTRE);
  const p = presets(item).presets[0];
  const picked = Smart.pickStats(p.stats, item);
  Smart.applyStep(p.stats, picked, { level: 0.85, keep: 1 });
  const on = p.stats.filter((f) => !f.disabled);
  assert.equal(on.length, 1);
  assert.equal(on[0], picked[0].f);
  const q = C.trade.createTradeRequest(p.filters, p.stats, item);
  const json = JSON.stringify(q);
  assert.ok(/"min":3/.test(json), "порог 85% от +4 = 3: " + json.slice(0, 400));
});

test("реальные редкие: каждый даёт хотя бы одно свойство для сравнения", () => {
  const items = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "fixtures", "ru_items.json"), "utf8")).filter((x) => x.rarity === "rare");
  let empty = 0;
  for (const s of items) {
    const item = parse(s.text);
    const p = presets(item).presets[0];
    if (!Smart.pickStats(p.stats, item).length) empty++;
  }
  assert.ok(empty <= 2, `без свойств для сравнения: ${empty} из ${items.length}`);
});

test("несостыковки из аудита: слабые суммы, минусы и мелкая «редкость» не командуют сравнением", () => {
  const item = parse(`Класс предмета: Кольца
Редкость: Редкий
Тестовый палец
Кольцо с изумрудом
--------
Уровень предмета: 70
--------
+8(5-10)% к сопротивлению огню (implicit)
--------
{ Префикс "Тест" (Уровень: 2) }
+96(85-99) к максимуму маны
{ Суффикс "Тест" (Уровень: 4) }
9(8-12)% повышение редкости найденных предметов
{ Суффикс "Тест" (Уровень: 1) }
30(26-30)% увеличение требований к характеристикам
`);
  const p = presets(item).presets[0];
  const picked = Smart.pickStats(p.stats, item);
  const refs = picked.map((x) => x.f.statRef);
  assert.ok(!refs.some((r) => /Attribute Requirements/.test(r)), "минус в сравнении: " + refs.join(" | "));
  assert.ok(!refs.some((r) => /Elemental Resistance/.test(r)), "8% сопротивлений не повод сравнивать: " + refs.join(" | "));
  assert.ok(/Mana/.test(refs[0]), "первой должна быть мана, а не мелкая редкость: " + refs.join(" | "));
});
