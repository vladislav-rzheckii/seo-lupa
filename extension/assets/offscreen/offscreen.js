import "../modulepreload-polyfill.js";
var e = window.matchMedia(`(prefers-color-scheme: dark)`),
  t = () =>
    void chrome.runtime.sendMessage({ t: `toolbarTheme`, dark: e.matches });
(e.addEventListener(`change`, t), t());
