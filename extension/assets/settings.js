import {
  I as e,
  N as t,
  P as n,
  c as r,
  d as i,
  l as a,
  n as o,
  p as s,
  r as c,
  s as l,
  t as u,
  v as d,
  x as f,
} from "./ui.js";
var p = [
    { id: `look`, icon: `sun`, label: `Внешний вид` },
    { id: `serp`, icon: `search`, label: `Поисковая выдача` },
    { id: `highlight`, icon: `eye`, label: `Подсветка` },
    { id: `gsc`, icon: `search`, label: `Search Console` },
    { id: `template`, icon: `copy`, label: `Шаблон копирования` },
    { id: `about`, icon: `info`, label: `О расширении` },
  ],
  m = d(`span`, {
    class: `saved`,
    children: [d(a, { name: `check` }), `Сохранено`],
  });
function h({ settings: h, set: g }) {
  let [_, v] = e(`look`),
    y = n(null),
    b = n({}),
    x = chrome.runtime.getManifest().version;
  t(() => {
    let e = y.current;
    if (!e) return;
    let t = () => {
      let t = e.getBoundingClientRect().top + 24,
        n = p[0].id;
      for (let e of p) {
        let r = b.current[e.id];
        r && r.getBoundingClientRect().top <= t && (n = e.id);
      }
      (e.scrollTop + e.clientHeight >= e.scrollHeight - 2 &&
        (n = p[p.length - 1]?.id ?? n),
        v(n));
    };
    return (
      e.addEventListener(`scroll`, t),
      () => e.removeEventListener(`scroll`, t)
    );
  }, []);
  let S = (e) => {
      (v(e),
        b.current[e]?.scrollIntoView({ block: `start`, behavior: `smooth` }));
    },
    C = (e) => (t) => {
      b.current[e] = t;
    };
  return d(`div`, {
    class: `set`,
    children: [
      d(u, {
        class: `set-nav`,
        children: p.map((e) =>
          d(
            `a`,
            {
              class: _ === e.id ? `on` : ``,
              onClick: () => S(e.id),
              children: [d(a, { name: e.icon }), e.label],
            },
            e.id,
          ),
        ),
      }),
      d(`div`, {
        class: `stack set-body`,
        ref: y,
        children: [
          d(`div`, {
            ref: C(`look`),
            children: d(u, {
              children: [
                d(o, { title: `Внешний вид`, children: [d(r, {}), m] }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(`div`, {
                      class: `grow`,
                      children: [
                        d(`div`, { class: `t`, children: `Тема` }),
                        d(`div`, {
                          class: `d`,
                          children: `По умолчанию — тёмная`,
                        }),
                      ],
                    }),
                    d(i, {
                      value: h.theme,
                      onChange: (e) => g({ theme: e }),
                      options: [
                        { id: `dark`, label: `Тёмная` },
                        { id: `light`, label: `Светлая` },
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          d(`div`, {
            ref: C(`serp`),
            children: d(u, {
              children: [
                d(o, { title: `Поисковая выдача` }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(l, { kind: `g`, title: `Google` }),
                    d(`div`, {
                      class: `grow t`,
                      children: `Нумерация результатов в выдаче Google`,
                    }),
                    d(s, {
                      on: h.serpGoogle,
                      onChange: (e) => g({ serpGoogle: e }),
                      label: `Нумерация Google`,
                    }),
                  ],
                }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(l, { kind: `y`, title: `Яндекс` }),
                    d(`div`, {
                      class: `grow t`,
                      children: `Нумерация результатов в выдаче Яндекса`,
                    }),
                    d(s, {
                      on: h.serpYandex,
                      onChange: (e) => g({ serpYandex: e }),
                      label: `Нумерация Яндекса`,
                    }),
                  ],
                }),
              ],
            }),
          }),
          d(`div`, {
            ref: C(`highlight`),
            children: d(u, {
              children: [
                d(o, { title: `Подсветка` }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(`div`, {
                      class: `grow`,
                      children: d(`div`, {
                        class: `t`,
                        children: `Всегда подсвечивать внешние ссылки`,
                      }),
                    }),
                    d(s, {
                      on: h.alwaysExternal,
                      onChange: (e) => g({ alwaysExternal: e }),
                      label: `Внешние ссылки`,
                    }),
                  ],
                }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(`div`, {
                      class: `grow`,
                      children: [
                        d(`div`, {
                          class: `t`,
                          children: `Всегда подсвечивать noindex и nofollow`,
                        }),
                        d(`div`, {
                          class: `d`,
                          children: `Кроме сайтов из списка исключений`,
                        }),
                      ],
                    }),
                    d(s, {
                      on: h.alwaysNoindex,
                      onChange: (e) => g({ alwaysNoindex: e }),
                      label: `noindex и nofollow`,
                    }),
                  ],
                }),
                d(`textarea`, {
                  class: `ta`,
                  rows: 3,
                  placeholder: `Сайты-исключения, по одному в строке: example.com`,
                  value: h.exclusions,
                  spellcheck: !1,
                  onInput: (e) => g({ exclusions: e.target.value }),
                }),
              ],
            }),
          }),
          d(`div`, {
            ref: C(`gsc`),
            children: d(u, {
              children: [
                d(o, { title: `Search Console`, children: [d(r, {}), m] }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(`div`, {
                      class: `grow`,
                      children: [
                        d(`div`, { class: `t`, children: `Тип ресурса` }),
                        d(`div`, {
                          class: `d`,
                          children: `Авто — расширение само найдёт, как сайт добавлен в ваш Search Console. Вручную: доменный — sc-domain:site.com, префикс — https://www.site.com/`,
                        }),
                      ],
                    }),
                    d(i, {
                      value: h.gscMode,
                      onChange: (e) => g({ gscMode: e }),
                      options: [
                        { id: `auto`, label: `Авто` },
                        { id: `domain`, label: `Доменный` },
                        { id: `prefix`, label: `Префикс URL` },
                      ],
                    }),
                  ],
                }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(`div`, {
                      class: `grow`,
                      children: [
                        d(`div`, {
                          class: `t`,
                          children: `Номер аккаунта Google`,
                        }),
                        d(`div`, {
                          class: `d`,
                          children: `Если в браузере несколько аккаунтов Google: 0 — первый, 1 — второй и т. д. (как /u/1/ в адресе Gmail). Пусто — определить автоматически`,
                        }),
                      ],
                    }),
                    d(`input`, {
                      class: `ta`,
                      style: { width: `64px`, textAlign: `center` },
                      inputmode: `numeric`,
                      placeholder: `—`,
                      value: h.gscAuthuser,
                      onInput: (e) =>
                        g({ gscAuthuser: e.target.value.replace(/\D/g, ``) }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          d(`div`, {
            ref: C(`template`),
            children: d(u, {
              children: [
                d(o, {
                  title: `Шаблон копирования метатегов и заголовков`,
                  children: [d(r, {}), m],
                }),
                d(`div`, {
                  class: `srow`,
                  children: d(`div`, {
                    class: `d`,
                    children: `Используется кнопкой «По шаблону» на вкладке «Обзор»`,
                  }),
                }),
                d(`textarea`, {
                  class: `ta`,
                  value: h.template,
                  spellcheck: !1,
                  rows: 5,
                  onInput: (e) => g({ template: e.target.value }),
                }),
                d(`div`, {
                  class: `vars`,
                  children: [
                    [
                      `{title}`,
                      `{h1}`,
                      `{description}`,
                      `{keywords}`,
                      `{url}`,
                    ].map((e) => d(c, { kind: `acc`, children: e }, e)),
                    d(r, {}),
                    d(`button`, {
                      class: `btn ghost`,
                      onClick: () => g({ template: f }),
                      children: `Сбросить`,
                    }),
                  ],
                }),
              ],
            }),
          }),
          d(`div`, {
            ref: C(`about`),
            children: d(u, {
              children: [
                d(o, { title: `О расширении` }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(`span`, {
                      class: `logo`,
                      style: { margin: 0 },
                      children: d(a, { name: `search` }),
                    }),
                    d(`div`, {
                      class: `grow`,
                      children: [
                        d(`div`, {
                          class: `t`,
                          children: [
                            `SEO Lupa `,
                            d(`span`, { class: `mono muted`, children: x }),
                          ],
                        }),
                        d(`div`, {
                          class: `d`,
                          children: `Бесплатно, без рекламы и телеметрии`,
                        }),
                      ],
                    }),
                    d(`a`, {
                      class: `btn`,
                      href: chrome.runtime.getURL(`whatsnew/index.html`),
                      target: `_blank`,
                      rel: `noopener noreferrer`,
                      children: `Что нового`,
                    }),
                  ],
                }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(a, { name: `lock` }),
                    d(`div`, {
                      class: `grow`,
                      children: [
                        d(`div`, {
                          class: `t`,
                          children: `Всё работает локально`,
                        }),
                        d(`div`, {
                          class: `d`,
                          children: `Страница, robots.txt, sitemap и коды ответа проверяются прямо из браузера. Внешние сервисы открываются только по вашему клику.`,
                        }),
                      ],
                    }),
                  ],
                }),
                d(`div`, {
                  class: `srow`,
                  children: [
                    d(a, { name: `mouse-pointer-click` }),
                    d(`div`, {
                      class: `grow`,
                      children: [
                        d(`div`, {
                          class: `t`,
                          children: `Быстрые действия в меню правой кнопки мыши`,
                        }),
                        d(`div`, {
                          class: `d`,
                          children: `Подсветки, JS/CSS, статистика выделенного текста, поиск фразы`,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
export { h as t };
