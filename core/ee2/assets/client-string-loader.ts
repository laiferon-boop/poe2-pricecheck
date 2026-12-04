import { TranslationDict } from "./data/interfaces";

// В node-тестах динамический import по пути «/data/…» не работает — даём подменить загрузчик.
export async function loadClientStrings(lang: string): Promise<TranslationDict> {
  const url = `${import.meta.env.BASE_URL}data/${lang}/client_strings.js`;
  const hook = (globalThis as any).__ee2import;
  return (hook ? await hook(url) : await import(/* @vite-ignore */ url)).default;
}
