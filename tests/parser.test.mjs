// Разбор предметов: эталоны EE2 (английский клиент) и реальные предметы с ru-трейда (русский клиент).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { core as C, setup, ROOT } from "./harness.mjs";

const FIX = path.join(ROOT, "tests", "fixtures");
// поля, которые сверяют интеграционные тесты EE2 (остальные присваивания в эталонах — служебные)
// (так же, как в integration.test.ts EE2: сверяются свойства четырёх предметов, остальные должны просто разбираться)
const CHECKED = {
  RareItem: ["category", "rarity", "itemLevel", "weaponPHYSICAL", "weaponELEMENTAL", "weaponAS", "weaponCRIT"],
  SpectreIncSpirit: ["weaponSPIRIT"],
  NormalItem: ["category", "rarity", "itemLevel", "armourAR", "armourEV", "armourES", "quality"],
  CharmQuality: ["quality"],
};
// базы, которых нет в данных этой версии EE2 (эталоны новее/старее данных)
const KNOWN_MISSING = new Set(["TwoLineOneImplicitItem"]);

/** Эталоны из репозитория EE2: текст предмета и ожидаемые свойства (простые присваивания X.prop = значение). */
function loadEe2Fixtures() {
  const src = fs.readFileSync(path.join(FIX, "ee2_items_en.ts"), "utf8");
  const items = {};
  for (const m of src.matchAll(/export const (\w+) = new TestItem\(`([\s\S]*?)`\);/g)) items[m[1]] = { text: m[2], expect: {} };
  for (const m of src.matchAll(/^(\w+)\.(\w+) = ([^;\n]+);/gm)) {
    const it = items[m[1]];
    if (!it) continue;
    let v = m[3].trim();
    if (/^-?\d+(\.\d+)?$/.test(v)) v = Number(v);
    else if (v === "true" || v === "false") v = v === "true";
    else if (/^ItemCategory\.\w+$/.test(v)) v = C.ItemCategory[v.split(".")[1]];
    else if (/^ItemRarity\.\w+$/.test(v)) v = C.ItemRarity[v.split(".")[1]];
    else continue;
    it.expect[m[2]] = v;
  }
  return items;
}

test("английский клиент: эталонные предметы EE2", async (t) => {
  await setup("en");
  const items = loadEe2Fixtures();
  assert.ok(Object.keys(items).length >= 20, "эталонов слишком мало");
  for (const [name, { text, expect }] of Object.entries(items)) {
    await t.test(name, () => {
      const r = C.parseClipboard(text);
      if (KNOWN_MISSING.has(name) && r.isErr()) return;
      assert.ok(r.isOk(), `не разобран: ${r.isErr() && r.error}`);
      const it = r.value;
      for (const [k, v] of Object.entries(expect)) {
        if (!(CHECKED[name] || []).includes(k)) continue;
        if (typeof v === "number") assert.ok(Math.abs((it[k] ?? NaN) - v) < 0.01, `${k}: ${it[k]} ≠ ${v}`);
        else assert.equal(it[k], v, k);
      }
    });
  }
});

test("русский клиент: реальные предметы с ru.pathofexile.com", async (t) => {
  const file = path.join(FIX, "ru_items.json");
  if (!fs.existsSync(file)) return t.skip("нет tests/fixtures/ru_items.json — запустите tests/tools/ru_samples.py");
  await setup("ru");
  const items = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!items.length) return t.skip("ru_items.json пуст");
  let ok = 0, lines = 0, unknown = 0;
  const bad = [];
  for (const s of items) {
    const r = C.parseClipboard(s.text);
    if (r.isErr()) { bad.push(`${s.base}: ${r.error}`); continue; }
    ok++;
    const it = r.value;
    lines += s.explicit + s.implicit + s.rune;
    unknown += it.unknownModifiers.length;
    if (it.unknownModifiers.length) bad.push(`${s.base}: не распознано «${it.unknownModifiers.map((u) => u.text).join("», «")}»`);
    assert.ok(it.info, "нет базы");
    assert.ok(it.category, `${s.base}: не определён класс`);
  }
  if (bad.length) console.log("  замечания:\n   " + bad.slice(0, 30).join("\n   "));
  console.log(`  разобрано ${ok}/${items.length}, нераспознанных строк ${unknown}/${lines}`);
  assert.ok(ok / items.length >= 0.97, "разобрано меньше 97% предметов");
  assert.ok(unknown / Math.max(1, lines) <= 0.03, "нераспознанных свойств больше 3%");
});
