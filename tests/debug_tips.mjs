// отладка: связь ДПС и цены у луков в наборе рынка
import fs from "node:fs";
import path from "node:path";
import { core as C, setup, ROOT } from "./harness.mjs";
await setup("ru");
const rows = fs.readFileSync(path.join(ROOT, "cache", "market", "dataset.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
const pts = [];
for (const row of rows.filter((r) => r.cat === "weapon.bow")) {
  const it = C.parseClipboard(row.text).value;
  const dps = (it.weaponPHYSICAL || 0) * (it.weaponAS || 0) + (it.weaponELEMENTAL || 0) * (it.weaponAS || 0);
  pts.push({ dps, ex: row.ex, cor: it.isCorrupted, b: row.bucket, il: row.ilvl, n: it.newMods.length, cur: row.currency, amt: row.amount });
}
const rank = (a) => { const s = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]); const r = []; s.forEach(([, i], k) => (r[i] = k)); return r; };
const corr = (a, b) => { const n = a.length, ma = a.reduce((s, v) => s + v, 0) / n, mb = b.reduce((s, v) => s + v, 0) / n; let c = 0, va = 0, vb = 0; for (let i = 0; i < n; i++) { c += (a[i] - ma) * (b[i] - mb); va += (a[i] - ma) ** 2; vb += (b[i] - mb) ** 2; } return c / Math.sqrt(va * vb); };
console.log("луков", pts.length, "ранговая связь ДПС↔цена:", corr(rank(pts.map((p) => p.dps)), rank(pts.map((p) => p.ex))).toFixed(2));
const byB = {};
for (const p of pts) (byB[p.b] ||= []).push(p);
for (const [b, a] of Object.entries(byB)) { a.sort((x, y) => x.dps - y.dps); console.log("ступень", b, "ДПС мин/мед/макс", Math.round(a[0].dps), Math.round(a[a.length >> 1].dps), Math.round(a[a.length - 1].dps), "оскв.", a.filter((x) => x.cor).length, "валюты", [...new Set(a.map((x) => x.cur))].join(",")); }
process.exit(0);
