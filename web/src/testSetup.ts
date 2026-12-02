// Node 25+ defines its own Web Storage globals, so Vitest's jsdom environment
// leaves them in place instead of exposing jsdom's. Node's `localStorage` is
// undefined without `--localstorage-file`, and its `Storage` is a different
// class from the one behind `window.localStorage`. Point all three at jsdom so
// tests see the same browser storage on every supported Node version.
type JsdomGlobal = typeof globalThis & { jsdom?: { window: Window & typeof globalThis } };

const jsdomWindow = (globalThis as JsdomGlobal).jsdom?.window;

if (jsdomWindow) {
  for (const name of ["localStorage", "sessionStorage", "Storage"] as const) {
    Object.defineProperty(globalThis, name, {
      configurable: true,
      get: () => jsdomWindow[name]
    });
  }
}
