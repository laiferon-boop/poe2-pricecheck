// Модель цены и выученная важность свойств.
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { core as C, setup, ROOT } from "./harness.mjs";

const Model = await import(pathToFileURL(path.join(ROOT, "ui", "js", "model.js")).href);
const Smart = await import(pathToFileURL(path.join(ROOT, "ui", "js", "smart.js")).href);
await setup("ru");
const parse = (t) => C.parseClipboard(t).value;
const presets = (item) => C.createPresets(item, { league: "Standard", collapseListings: "api", activateStockFilter: false, searchStatRange: 10, useEn: false, defaultAllSelected: false });
const RING = `Класс предмета: Кольца
Редкость: Редкий
Тестовый палец
Кольцо с изумрудом
--------
Уровень предмета: 80
--------
{ Префикс "Тест" (Уровень: 2) }
+96(85-99) к максимуму маны
{ Суффикс "Тест" (Уровень: 1) }
18(16-19)% повышение редкости найденных предметов
`;

test("модель: предсказание по свойствам, корректный учёт масштаба", () => {
  const item = parse(RING);
  const values = Model.statValues(presets(item));
  assert.ok(values.size >= 2);
  const mana = [...values.keys()].find((k) => /Mana/.test(k));
  const gm = { feats: [mana], scale: { [mana]: 100 }, w: [Math.log(10), Math.log(4), 0, 0] };
  // 10 ex база, мана 96 из 100 → ×4^0.96
  const p = Model.predict(gm, item, values);
  assert.ok(Math.abs(p - 10 * Math.pow(4, 0.96)) < 0.01, String(p));
  assert.equal(Model.predict(null, item, values), null);
});

test("модель: смешивание с рынком по уверенности", () => {
  const W = { high: 0.8, mid: 0.6, low: 0.4 };
  assert.equal(Model.blend(100, null, "high", W), 100);
  assert.equal(Model.blend(null, 50, "high", W), 50);
  const hi = Model.blend(100, 25, "high", W), lo = Model.blend(100, 25, "low", W);
  assert.ok(hi > lo && hi < 100 && lo > 25, `${hi} ${lo}`);
});

test("группа модели: уник по имени, остальное по классу трейда", () => {
  assert.equal(Model.groupOf({ rarity: "Unique", info: { refName: "Goldrim" } }, "armour.helmet"), "u:Goldrim");
  assert.equal(Model.groupOf({ rarity: "Rare", info: { refName: "x" } }, "accessory.ring"), "accessory.ring");
});

test("выученная важность меняет порядок свойств в умном поиске", () => {
  const item = parse(RING);
  const p = presets(item).presets[0];
  Smart.setLearned(null);
  const before = Smart.pickStats(p.stats, item).map((x) => x.f.statRef);
  const mana = before.find((r) => /Mana/.test(r)), rarity = before.find((r) => /Rarity/.test(r));
  // рынок говорит: редкость почти не влияет, мана — сильно
  Smart.setLearned({ [mana]: 0.9, [rarity]: 0.01 });
  const after = Smart.pickStats(p.stats, item).map((x) => x.f.statRef);
  assert.equal(after[0], mana, after.join(" | "));
  Smart.setLearned(null);
});
