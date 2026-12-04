// Запуск ядра (ui/js/core.js) под node: файлы данных читаются с диска вместо HTTP.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const UI = path.join(ROOT, "ui");
const realFetch = globalThis.fetch;

globalThis.document ??= { documentElement: { style: {} } };
globalThis.__ee2import = (url) => import(pathToFileURL(path.join(UI, url)).href);
globalThis.fetch = async (url, init) => {
  if (typeof url === "string" && url.startsWith("/")) {
    const file = path.join(UI, url.split("?")[0]);
    const buf = fs.readFileSync(file);
    return new Response(buf, { status: 200 });
  }
  return realFetch(url, init);
};
// трейд в тестах по умолчанию не трогаем: подменяется в отдельных проверках
globalThis.__ee2proxy = async (url) => {
  const m = /api\/trade2\/data\/(items|stats)$/.exec(url);
  if (m) return new Response(fs.readFileSync(path.join(ROOT, "tests", "fixtures", `trade-${m[1]}.json`)), { status: 200 });
  throw new Error("сеть в тестах отключена: " + url);
};

export const core = await import(pathToFileURL(path.join(UI, "js", "core.js")).href);

export async function setup(lang = "ru", over = {}) {
  const cfg = core.defaultConfig();
  cfg.language = lang;
  cfg.widgets = [priceCheckWidget(), { wmId: 2, wmType: "item-check", wmFlags: [] }];
  Object.assign(cfg, over);
  core.updateConfig(cfg);
  await core.init(lang);
  return core;
}

export function priceCheckWidget() {
  return {
    wmId: 1, wmType: "price-check", wmTitle: "", wmWants: "hide", wmZorder: "exclusive",
    wmFlags: ["hide-on-blur", "menu::skip"], showRateLimitState: false, apiLatencySeconds: 2,
    collapseListings: "api", smartInitialSearch: true, lockedInitialSearch: true,
    activateStockFilter: false, builtinBrowser: false, hotkey: "D", hotkeyHold: "Ctrl",
    hotkeyLocked: "Ctrl + Alt + D", showSeller: false, searchStatRange: 10, showCursor: true,
    requestPricePrediction: false, rememberCurrency: false, defaultAllSelected: false,
    itemHoverTooltip: "keybind", alwaysShowTier: false, coreCurrency: "exalted",
    currencyVolume: "both", rememberListingType: false, initialDelay: 48, savedAugments: {},
  };
}
