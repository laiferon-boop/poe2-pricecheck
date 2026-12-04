// Запросы к трейду: фильтры собираются, id свойств существуют на трейде, продажа — мгновенный выкуп.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { core as C, setup, ROOT } from "./harness.mjs";

const FIX = path.join(ROOT, "tests", "fixtures");
const tradeIds = new Set();
for (const g of JSON.parse(fs.readFileSync(path.join(FIX, "trade-stats.json"), "utf8")).result)
  for (const e of g.entries) tradeIds.add(e.id);

function presets(item) {
  return C.createPresets(item, { league: "Standard", collapseListings: "api", activateStockFilter: false, searchStatRange: 10, useEn: false, defaultAllSelected: false });
}

function checkRequest(item, label) {
  const p = presets(item);
  for (const pr of p.presets) {
    // в программе всё, что не опт, ищется только среди мгновенного выкупа
    const api = C.apiToSatisfySearch(item, pr.stats, pr.filters);
    if (api === "bulk") {
      assert.ok(C.tradeTag(item), `${label}: опт без тега обмена`);
      continue;
    }
    for (const s of pr.stats) s.disabled = false;
    const q = C.trade.createTradeRequest(pr.filters, pr.stats, item);
    assert.equal(q.query.status.option, "securable", `${label}: не мгновенный выкуп`);
    const json = JSON.stringify(q);
    for (const [, id] of json.matchAll(/"id":"([a-z_]+\.[a-z0-9_.|]+)"/g)) {
      if (id.startsWith("pseudo.") || id.startsWith("item.")) continue;
      assert.ok(tradeIds.has(id), `${label}: на трейде нет свойства ${id}`);
    }
  }
}

test("запросы для эталонных английских предметов", async () => {
  await setup("en");
  const src = fs.readFileSync(path.join(FIX, "ee2_items_en.ts"), "utf8");
  let n = 0;
  for (const m of src.matchAll(/export const (\w+) = new TestItem\(`([\s\S]*?)`\);/g)) {
    const r = C.parseClipboard(m[2]);
    if (r.isErr()) continue;
    checkRequest(r.value, m[1]);
    n++;
  }
  assert.ok(n >= 20);
});

test("запросы для русских предметов", async (t) => {
  const file = path.join(FIX, "ru_items.json");
  if (!fs.existsSync(file)) return t.skip("нет ru_items.json");
  await setup("ru");
  for (const s of JSON.parse(fs.readFileSync(file, "utf8"))) {
    const r = C.parseClipboard(s.text);
    if (r.isOk()) checkRequest(r.value, s.base);
  }
});

test("редкий лук: псевдо-ДПС и категория в запросе", async () => {
  await setup("en");
  const src = fs.readFileSync(path.join(FIX, "ee2_items_en.ts"), "utf8");
  const text = /export const RareItem = new TestItem\(`([\s\S]*?)`\);/.exec(src)[1];
  const item = C.parseClipboard(text).value;
  const p = presets(item).presets[0];
  const q = C.trade.createTradeRequest(p.filters, p.stats, item);
  assert.equal(q.query.filters.type_filters.filters.category.option, "weapon.bow");
  assert.ok(q.query.filters.equipment_filters.filters.dps.min > 100);
  assert.equal(q.sort.price, "asc");
});
