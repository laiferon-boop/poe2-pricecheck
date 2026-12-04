// Сборка ядра EE2 в один модуль для окна прайсчекера: node core/build.mjs
import { build } from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const ee2 = path.join(here, "ee2");
const stub = (p) => path.join(here, "stubs", p);
const alias = {
  "@/web/background/IPC": stub("IPC.ts"),
  "@/web/overlay/widget-registry": stub("widget-registry.ts"),
  "vue-i18n": stub("vue-i18n.ts"),
};
await build({
  entryPoints: [path.join(here, "entry.ts")],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  outfile: path.join(here, "..", "ui", "js", "core.js"),
  define: { "import.meta.env.BASE_URL": '"/"', "process.env.NODE_ENV": '"production"', __VUE_OPTIONS_API__: "false", __VUE_PROD_DEVTOOLS__: "false", __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false" },
  logLevel: "warning",
  legalComments: "none",
  plugins: [{
    name: "ee2-paths",
    setup(b) {
      b.onResolve({ filter: /^@\// }, async (a) => {
        const key = a.path.replace(/\.(js|ts)$/, "");
        if (alias[key]) return { path: alias[key] };
        const r = await b.resolve("./" + a.path.slice(2), { resolveDir: ee2, kind: a.kind });
        return r;
      });
      b.onResolve({ filter: /^vue-i18n$/ }, () => ({ path: alias["vue-i18n"] }));
      b.onResolve({ filter: /^@ipc\// }, (a) => ({ path: path.join(here, "ee2-ipc", a.path.slice(5) + ".ts") }));
      b.onResolve({ filter: /^\.\/overlay\/widget-registry/ }, () => ({ path: alias["@/web/overlay/widget-registry"] }));
    },
  }],
});
console.log("ok: ui/js/core.js");
