// Оценка цены по выдаче: свежесть, выбросы, место нашей вещи, выбор валюты.
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT } from "./harness.mjs";

const P = await import(pathToFileURL(path.join(ROOT, "ui", "js", "pricing.js")).href);
const NOW = Date.parse("2026-12-04T12:00:00Z");
const ago = (d) => new Date(NOW - d * 864e5).toISOString();
const RATE = { exalted: 1, divine: 400, chaos: 32 };
const toEx = (a, c) => (RATE[c] ?? NaN) * a;
const lot = (amount, cur, days, st = "online") => ({ priceAmount: amount, priceCurrency: cur, indexed: ago(days), accountStatus: st });

test("свежесть: старые лоты весят меньше", () => {
  assert.equal(P.freshness(ago(1), NOW).w, 1);
  assert.ok(P.freshness(ago(20), NOW).w < 0.5);
  assert.ok(P.freshness(ago(60), NOW).w < P.freshness(ago(20), NOW).w);
  assert.equal(P.freshness(null, NOW).days, null);
});

test("случай со скрина: дешёвые лоты висят месяцами — оценка не по ним", () => {
  // 8–10 ex висят 24 дня и 2 месяца; свежие и не очень — 55–170 ex и 1 div
  const res = [lot(8, "exalted", 24), lot(10, "exalted", 60), lot(10, "exalted", 60), lot(55, "exalted", 60),
    lot(3, "chaos", 60), lot(4, "chaos", 60), lot(5, "chaos", 60), lot(1, "divine", 30), lot(1, "divine", 60),
    lot(90, "exalted", 3), lot(110, "exalted", 2), lot(120, "exalted", 5)];
  const a = P.analyze(res, { toEx, level: 1, now: NOW });
  assert.ok(a.est > 50, "оценка не должна падать до дешёвых зависших лотов: " + a.est);
  assert.ok(a.low <= a.est && a.est <= a.high);
  assert.ok(a.cheapStale > 0.5, "дешёвые лоты помечены как зависшие");
});

test("выбросы: одинокая приманка и одинокая мечта отбрасываются", () => {
  const res = [lot(1, "exalted", 1), lot(50, "exalted", 1), lot(55, "exalted", 1), lot(60, "exalted", 2), lot(62, "exalted", 1), lot(5000, "exalted", 1)];
  const a = P.analyze(res, { toEx, now: NOW });
  assert.equal(a.outliers, 2);
  assert.ok(a.low >= 50 && a.high <= 62, `${a.low}–${a.high}`);
  assert.equal(a.confidence, "high");
});

test("место нашей вещи: точно — ниже, ослабленный поиск — выше", () => {
  const res = [20, 30, 40, 50, 60, 70, 80].map((v) => lot(v, "exalted", 1));
  const exact = P.analyze(res, { toEx, level: 1, now: NOW });
  const relaxed = P.analyze(res, { toEx, level: 0.7, dropped: 1, now: NOW });
  assert.ok(exact.est < relaxed.est, `${exact.est} < ${relaxed.est}`);
});

test("валюта: где за то же просят больше в пересчёте", () => {
  const res = [lot(2, "chaos", 1), lot(2, "chaos", 1), lot(2.5, "chaos", 1), lot(50, "exalted", 1), lot(52, "exalted", 1), lot(55, "exalted", 1)];
  const a = P.analyze(res, { toEx, now: NOW });
  assert.equal(a.bestCur, "chaos", JSON.stringify(a.byCur));
  assert.ok(a.gain > 0.1);
  const even = P.analyze([lot(64, "exalted", 1), lot(2, "chaos", 1), lot(65, "exalted", 1), lot(2, "chaos", 1), lot(66, "exalted", 1), lot(2, "chaos", 1)], { toEx, now: NOW });
  assert.equal(even.bestCur, null, "равные цены — без совета");
});

test("уверенность: мало лотов или большой разброс — низкая", () => {
  assert.equal(P.analyze([lot(10, "exalted", 1), lot(100, "exalted", 1)], { toEx, now: NOW }).confidence, "low");
  assert.equal(P.analyze([], { toEx }), null);
});

test("красивые числа для выставления", () => {
  assert.equal(P.niceRound(0.876), 0.88);
  assert.equal(P.niceRound(3.3), 3.5);
  assert.equal(P.niceRound(47), 45);
  assert.equal(P.niceRound(238), 240);
  assert.equal(P.niceRound(1234), 1250);
});

test("валюта: разница в разы — это разные вещи, а не выгода валюты", () => {
  // дешёвые за ex, дорогие за div: «на 505% больше» советовать нельзя
  const res = [lot(100, "exalted", 1), lot(110, "exalted", 1), lot(120, "exalted", 2), lot(2, "divine", 1), lot(1.5, "divine", 1), lot(1.75, "divine", 1)];
  const a = P.analyze(res, { toEx, now: NOW });
  assert.equal(a.bestCur, null, "gain " + a.gain);
});
