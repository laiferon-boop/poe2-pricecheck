// Передаёт прайсчекеру (только 127.0.0.1:8768 — сам компьютер) cookie входа pathofexile.com из этого Chrome.
const APP = "http://127.0.0.1:8768/session";

async function sync(reason) {
  const c = await chrome.cookies.get({ url: "https://www.pathofexile.com/", name: "POESESSID" });
  let status = "нет входа на pathofexile.com в этом Chrome";
  if (c?.value) {
    try {
      const r = await fetch(APP, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ poesessid: c.value, source: "chrome", reason }),
      });
      const d = await r.json();
      status = d.status || "передано";
    } catch {
      status = "прайсчекер не запущен — передам, когда запустится";
    }
  }
  return status;
}

chrome.runtime.onInstalled.addListener(() => { chrome.alarms.create("sync", { periodInMinutes: 1 }); sync("install"); });
chrome.runtime.onStartup.addListener(() => { chrome.alarms.create("sync", { periodInMinutes: 1 }); sync("startup"); });
chrome.alarms.onAlarm.addListener(() => sync("alarm"));
chrome.cookies.onChanged.addListener(({ cookie, removed }) => {
  if (!removed && cookie.name === "POESESSID" && cookie.domain.includes("pathofexile.com")) sync("changed");
});
chrome.runtime.onMessage.addListener((msg, _s, reply) => {
  if (msg === "sync") { sync("popup").then(reply); return true; }
});
