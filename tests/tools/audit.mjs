// Аудит советов и умного поиска на реальных предметах без запросов к трейду:
//   node tests/tools/audit.mjs [фильтр по базе]  — печатает выбранные свойства (с весами), шаги и советы
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { core as C, setup, ROOT } from "../harness.mjs";

const T = await import(pathToFileURL(path.join(ROOT, "ui", "js", "tips.js")).href);
const Smart = await import(pathToFileURL(path.join(ROOT, "ui", "js", "smart.js")).href);
await setup("ru");
const NINJA = { rates: { exalted: 400, chaos: 12.4 }, items: { "Exalted Orb": { v: 0.0025 }, "Regal Orb": { v: 0.004 }, "Orb of Augmentation": { v: 0.0005 }, "Armourer's Scrap": { v: 0.0008 }, "Blacksmith's Whetstone": { v: 0.0009 } } };
const items = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "fixtures", "ru_items.json"), "utf8"));
const extra = fs.existsSync(path.join(ROOT, "cache", "items")) ? fs.readdirSync(path.join(ROOT, "cache", "items")).map((f) => ({ base: "игра:" + f, text: fs.readFileSync(path.join(ROOT, "cache", "items", f), "utf8") })) : [];
const want = process.argv[2];
for (const s of [...items, ...extra]) {
  if (want && !s.base?.includes(want)) continue;
  const r = C.parseClipboard(s.text);
  if (r.isErr()) { console.log("!! не разобран", s.base, r.error); continue; }
  const item = r.value;
  const pr = C.createPresets(item, { league: "Standard", collapseListings: "api", activateStockFilter: false, searchStatRange: 10, useEn: false, defaultAllSelected: false });
  const p = pr.presets[0];
  const picked = Smart.pickStats(p.stats, item);
  const all = p.stats.filter((f) => !f.hidden).map((f) => `${f.tag}:${f.statRef}=${Smart.weightOf(f, item)}`);
  const tips = T.buildTips({ item, ninja: NINJA, toEx: () => null, names: () => null });
  const head = s.text.split("\n").slice(2, 4).join(" / ");
  console.log(`\n=== ${head} [${item.rarity}, ${item.category}, ilvl ${item.itemLevel}${item.isCorrupted ? ", оскв." : ""}]`);
  console.log("  все:", all.join(" | "));
  console.log("  берём:", picked.map((x) => `${x.f.statRef}(${x.w}, v=${x.f.roll?.value})`).join(" | ") || "—");
  console.log("  советы:", tips.map((t) => t.title).join(" | ") || "—");
}
