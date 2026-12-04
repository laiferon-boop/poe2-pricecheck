// Замена канала EE2 «окно ↔ главный процесс»: у нас главный процесс — app.py (HTTP на localhost).
import { shallowRef } from "vue";
type Handler = (payload: any) => void;
const bus = new EventTarget();
export const Host = {
  logs: shallowRef(""),
  version: shallowRef("0.1.0"),
  updateInfo: shallowRef({ state: "initial" } as any),
  async init() {},
  selfDispatch(event: { name: string; payload: any }) {
    bus.dispatchEvent(new CustomEvent(event.name, { detail: event.payload }));
  },
  sendEvent(_event: any) {},
  onEvent(name: string, cb: Handler) {
    const c = new AbortController();
    bus.addEventListener(name, (e) => cb((e as CustomEvent).detail), { signal: c.signal });
    return c;
  },
  async getConfig(): Promise<string | null> { return null; },
  proxy: (async (url: string, init?: RequestInit) =>
    (globalThis as any).__ee2proxy(url, init)) as typeof fetch,
  get isElectron() { return false; },
};
export const MainProcess = Host;
