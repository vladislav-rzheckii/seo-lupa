import "../modulepreload-polyfill.js";
import { L as e, N as t, b as n, m as r, v as i } from "../ui.js";
import { t as a } from "../settings.js";
function o() {
  let [e, o, s] = n();
  return (
    t(() => {
      document.documentElement.dataset.mode = e.theme;
    }, [e.theme]),
    s
      ? i(`div`, {
          class: `page-wrap`,
          children: [
            i(`h1`, { children: `SEO Lupa — настройки` }),
            i(a, { settings: e, set: o }),
            i(r, {}),
          ],
        })
      : null
  );
}
e(i(o, {}), document.getElementById(`root`));
