import "../modulepreload-polyfill.js";
import {
  A as e,
  C as t,
  D as n,
  E as r,
  F as i,
  I as a,
  L as o,
  M as s,
  N as c,
  O as l,
  P as u,
  R as d,
  S as f,
  T as p,
  _ as m,
  a as h,
  b as g,
  c as _,
  d as v,
  f as y,
  g as b,
  h as x,
  i as ee,
  j as S,
  k as C,
  l as w,
  m as T,
  n as E,
  o as D,
  p as O,
  r as k,
  s as A,
  t as j,
  u as te,
  v as M,
  w as N,
  y as P,
} from "../ui.js";
import { t as ne } from "../settings.js";
function re(e) {
  try {
    let t = new URL(e.href).pathname.split(`/`).filter(Boolean).pop();
    if (t && /\.[a-z0-9]{2,5}$/i.test(t)) return t;
  } catch {}
  let t = ie(e).toLowerCase();
  return t === `ico` ? `favicon.ico` : `favicon.${t === `jpeg` ? `jpg` : t}`;
}
function ie(e, t) {
  let n = (t || e.type || ``).toLowerCase();
  if (n.includes(`svg`)) return `SVG`;
  if (n.includes(`png`)) return `PNG`;
  if (n.includes(`webp`)) return `WEBP`;
  if (n.includes(`gif`)) return `GIF`;
  if (n.includes(`jpeg`) || n.includes(`jpg`)) return `JPEG`;
  if (n.includes(`icon`) || n.includes(`ico`)) return `ICO`;
  try {
    let t = new URL(e.href).pathname.toLowerCase();
    if (t.endsWith(`.svg`)) return `SVG`;
    if (t.endsWith(`.png`)) return `PNG`;
    if (t.endsWith(`.webp`)) return `WEBP`;
    if (t.endsWith(`.gif`)) return `GIF`;
    if (t.endsWith(`.jpg`) || t.endsWith(`.jpeg`)) return `JPEG`;
    if (t.endsWith(`.ico`)) return `ICO`;
  } catch {}
  return `ICO`;
}
function ae(e, t, n) {
  return [
    ie(e, n),
    t && t.w > 0 && t.h > 0
      ? `${t.w}×${t.h}`
      : e.sizes && e.sizes.toLowerCase() !== `any`
        ? e.sizes.replace(/x/gi, `×`)
        : null,
  ]
    .filter(Boolean)
    .join(` · `);
}
async function oe(e, t) {
  try {
    let n = await fetch(e);
    if (!n.ok) return !1;
    let r = await n.blob(),
      i = URL.createObjectURL(r),
      a = document.createElement(`a`);
    return (
      (a.href = i),
      (a.download = t),
      (a.rel = `noopener`),
      document.body.append(a),
      a.click(),
      a.remove(),
      window.setTimeout(() => URL.revokeObjectURL(i), 2e3),
      !0
    );
  } catch {
    return !1;
  }
}
var F = encodeURIComponent;
function I(e, t) {
  let n = ``,
    r = ``,
    i = e;
  try {
    let t = new URL(e);
    ((n = t.host), (r = t.origin), (i = t.host + t.pathname + t.search));
  } catch {}
  return {
    url: e,
    host: n,
    origin: r,
    pathUrl: i,
    title: (t || ``).trim().slice(0, 300),
  };
}
var L = (e) => `https://www.google.com/search?q=${F(e)}`,
  R = (e) => `https://yandex.ru/search/?text=${F(e)}`;
function se(e) {
  let t = e.host,
    n = t.replace(/^www\./, ``),
    r = `url:${n}/* | url:www.${n}/* | url:${n} | url:www.${n}`,
    i = e.title ? `site:${t} intitle:"${e.title}"` : ``,
    a = e.title ? `title:("${e.title}") site:${t}` : ``;
  return {
    index: [
      {
        id: `page`,
        title: `Проверить индексацию текущей страницы`,
        hint: `site:${e.pathUrl}`,
        google: L(`site:${e.pathUrl}`),
        yandex: R(`site:${e.pathUrl}`),
      },
      {
        id: `site`,
        title: `Проверить по оператору site:`,
        hint: `site:${t}`,
        google: L(`site:${t}`),
        yandex: R(`site:${t}`),
      },
      {
        id: `url`,
        title: `Проверить по оператору url:`,
        hint: r,
        yandex: R(r),
      },
      {
        id: `host`,
        title: `Проверить по оператору host:`,
        hint: `host:${t}`,
        yandex: R(`host:${t}`),
      },
    ],
    dupes: {
      id: `dupes`,
      title: `Проверить страницу на дубли`,
      hint: e.title
        ? `site:${t} intitle:"${ce(e.title, 36)}" · Я: title:("…") site:`
        : `Нет title — проверять нечего`,
      google: i ? L(i) : void 0,
      yandex: a ? R(a) : void 0,
    },
    maps: {
      id: `maps`,
      title: `Искать организацию на картах`,
      hint: n,
      google: `https://www.google.com/maps/search/${F(n)}`,
      yandex: `https://yandex.ru/maps/?text=${F(n)}`,
    },
  };
}
function ce(e, t) {
  return e.length > t ? e.slice(0, t).trimEnd() + `…` : e;
}
var le = [
    {
      id: `archive`,
      icon: `archive`,
      title: `Искать страницу в Web Archive`,
      host: `web.archive.org`,
      popular: !0,
      url: (e) => `https://web.archive.org/web/*/${e.url}`,
    },
    {
      id: `bw-redirects`,
      icon: `refresh-cw`,
      title: `Редиректы BuiltWith`,
      host: `builtwith.com`,
      popular: !0,
      url: (e) =>
        `https://builtwith.com/redirects/${F(e.host.replace(/^www\./, ``))}`,
    },
    {
      id: `whois`,
      icon: `globe`,
      title: `Смотреть WHOIS домена`,
      host: `who.is`,
      popular: !0,
      url: (e) => `https://who.is/whois/${F(e.host.replace(/^www\./, ``))}`,
    },
    {
      id: `ssl`,
      icon: `lock`,
      title: `Проверить SSL-сертификат`,
      host: `sslshopper.com`,
      url: (e) =>
        `https://www.sslshopper.com/ssl-checker.html#hostname=${F(e.host)}`,
    },
    {
      id: `cms`,
      icon: `server`,
      title: `Определить CMS сайта`,
      host: `be1.ru`,
      url: (e) => `https://be1.ru/stat/${F(e.host.replace(/^www\./, ``))}`,
    },
    {
      id: `trust`,
      icon: `shield-check`,
      title: `Траст и спам сайта`,
      host: `checktrust.ru`,
      url: (e) =>
        `https://checktrust.ru/?domain=${F(e.host.replace(/^www\./, ``))}`,
    },
  ],
  ue = [
    {
      id: `publicwww-title`,
      icon: `search`,
      title: `PublicWWW по title`,
      host: `publicwww.com`,
      popular: !0,
      url: (e) => `https://publicwww.com/websites/${F(`"${e.title}"`)}/`,
    },
    {
      id: `server`,
      icon: `plug-zap`,
      title: `Проверить ответ сервера`,
      host: `bertal.ru`,
      url: (e) => `https://bertal.ru/index.php?${F(e.url)}`,
    },
    {
      id: `dupes`,
      icon: `file-search`,
      title: `Проверить дубли страницы`,
      host: `be1.ru`,
      url: (e) => `https://be1.ru/dublikat/?url=${F(e.url)}`,
    },
    {
      id: `html`,
      icon: `code-xml`,
      title: `Валидатор HTML`,
      host: `validator.w3.org`,
      url: (e) => `https://validator.w3.org/nu/?doc=${F(e.url)}`,
    },
    {
      id: `css`,
      icon: `braces`,
      title: `Валидатор CSS`,
      host: `jigsaw.w3.org`,
      url: (e) =>
        `https://jigsaw.w3.org/css-validator/validator?uri=${F(e.url)}&profile=css3svg&lang=ru`,
    },
    {
      id: `spell`,
      icon: `text-select`,
      title: `Проверить орфографию`,
      host: `websiteplanet.com`,
      url: (e) =>
        `https://www.websiteplanet.com/ru/webtools/spell-checker/?url=${F(e.url)}`,
    },
  ],
  de = (e, t) =>
    `https://pagespeed.web.dev/analysis?url=${F(e.url)}${t ? `&form_factor=mobile` : `&form_factor=desktop`}`,
  fe = (e) => `https://search.google.com/test/rich-results?url=${F(e.url)}`,
  pe = (e) => `https://validator.schema.org/#url=${F(e.url)}`;
// Кнопка «G» в блоке «Search Console и Вебмастер».
// Ресурс и аккаунт определяет background (gscOpen), ссылка здесь — запасная
// для «открыть в новой вкладке» средней кнопкой мыши.
function me(e) {
  return `https://search.google.com/search-console`;
}
function he(e, t) {
  if (t === `server`)
    return `https://webmaster.yandex.ru/tools/server-response/?url=${F(e.url)}`;
  let n = `https`,
    r = `443`;
  try {
    let t = new URL(e.url);
    ((n = t.protocol.replace(`:`, ``)),
      (r = t.port || (n === `http` ? `80` : `443`)));
  } catch {}
  return `https://webmaster.yandex.ru/site/${n}:${e.host.replace(/:\d+$/, ``)}:${r}/indexing/reindex/`;
}
function ge(e) {
  try {
    let t = new URL(e).hostname.toLowerCase();
    return !t ||
      t === `localhost` ||
      /^\d{1,3}(\.\d{1,3}){3}$/.test(t) ||
      t.includes(`:`)
      ? null
      : t.replace(/^www\./, ``);
  } catch {
    return null;
  }
}
var z = {
  rdap: {
    label: `RDAP`,
    host: `client.rdap.org`,
    url: (e) => `https://client.rdap.org/?type=domain&object=${F(e)}`,
  },
  whois: {
    label: `Whois`,
    host: `whois.com`,
    url: (e) => `https://www.whois.com/whois/${F(e)}`,
  },
};
function _e(e) {
  return e.map((e) => `${`  `.repeat(e.level - 1)}<H${e.level}> ${e.text}`)
    .join(`
`);
}
function ve({ headings: e, level: t, onClose: n }) {
  let r = t === null ? e : e.filter((e) => e.level === t),
    i = t === null ? `Структура заголовков` : `Заголовки H${t}`,
    a = t === null ? `· ${r.length} в порядке на странице` : `· ${r.length}`;
  return M(d, {
    children: [
      M(`div`, { class: `scrim`, onClick: n }),
      M(`div`, {
        class: `sheet`,
        style: { top: `56px`, bottom: `66px` },
        children: [
          M(`div`, {
            class: `card-h`,
            children: [
              i,
              M(`span`, { class: `x`, children: a }),
              M(`span`, { class: `grow` }),
              M(`button`, {
                class: `btn`,
                onClick: () => void x(_e(r), `Структура скопирована`),
                children: [M(w, { name: `copy` }), `Скопировать`],
              }),
              M(`button`, {
                class: `ib`,
                title: `Закрыть`,
                onClick: n,
                children: M(w, { name: `x` }),
              }),
            ],
          }),
          M(`div`, {
            class: `tree scrollable`,
            style: { overflowY: `auto` },
            children: [
              r.length === 0 &&
                M(`div`, {
                  class: `faint`,
                  style: { padding: `12px` },
                  children: `Заголовков такого уровня нет`,
                }),
              r.map((e, n) => {
                let r = Math.min(e.level, 4),
                  i = 10 + (e.level - 1) * 18;
                return M(
                  `div`,
                  {
                    class: `h l${r}`,
                    style: { paddingLeft: `${t === null ? i : 10}px` },
                    children: [
                      M(`span`, { class: `lv`, children: [`H`, e.level] }),
                      M(`span`, {
                        class: `ell`,
                        children:
                          e.text ||
                          M(`span`, { class: `faint`, children: `(пусто)` }),
                      }),
                    ],
                  },
                  n,
                );
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var ye = (e) => {
  let t = n(e.trim());
  try {
    let e = new URL(t);
    return e.protocol + `//` + e.host.toLowerCase() + e.pathname + e.search;
  } catch {
    return t;
  }
};
function be(e, t) {
  let n = Array.from(new Set(e.map((e) => ye(e)).filter(Boolean)));
  if (e.length === 0)
    return { id: `canonical`, level: `warn`, verdict: `Canonical не указан` };
  if (n.length === 0)
    return {
      id: `canonical`,
      level: `warn`,
      verdict: `Canonical указан пустым`,
    };
  if (n.length > 1)
    return {
      id: `canonical`,
      level: `err`,
      verdict: `Найдено несколько разных canonical: ${n.length}`,
      detail: n.join(` | `),
    };
  let r = n[0],
    i = e.find((e) => ye(e) === r) ?? r;
  if (r === ye(t)) {
    let t = e.length > 1 ? ` (тег повторяется)` : ``;
    return {
      id: `canonical`,
      level: e.length > 1 ? `warn` : `ok`,
      verdict: `Текущая страница является канонической` + t,
      detail: i,
    };
  }
  return {
    id: `canonical`,
    level: `warn`,
    verdict: `Канонической является другая страница`,
    detail: i,
  };
}
function xe(e) {
  let t = e
      .toLowerCase()
      .split(/[,\s]+/)
      .filter(Boolean),
    n = t.includes(`none`);
  return {
    noindex: n || t.includes(`noindex`),
    nofollow: n || t.includes(`nofollow`),
    other: t.filter(
      (e) =>
        ![`noindex`, `nofollow`, `none`, `index`, `follow`, `all`].includes(e),
    ),
  };
}
function Se(e) {
  if (e.length === 0)
    return {
      id: `meta-robots`,
      level: `ok`,
      verdict: `Мета-тег robots не указан, индексирование разрешено`,
    };
  let t = e
      .map((e) => (e.name === `robots` ? e.content : `${e.name}: ${e.content}`))
      .join(` · `),
    n = e.map((e) => ({ meta: e, d: xe(e.content) })),
    r = n.filter((e) => e.d.noindex);
  if (r.length) {
    let e = r.some((e) => e.meta.name === `robots`),
      n = r.map((e) => e.meta.name).join(`, `);
    return {
      id: `meta-robots`,
      level: `err`,
      verdict: e
        ? `Индексирование страницы запрещено (noindex)`
        : `Индексирование запрещено для: ${n}`,
      detail: t,
    };
  }
  return n.some((e) => e.d.nofollow)
    ? {
        id: `meta-robots`,
        level: `warn`,
        verdict: `Индексирование разрешено, ссылки не учитываются (nofollow)`,
        detail: t,
      }
    : {
        id: `meta-robots`,
        level: `ok`,
        verdict: `Индексирование страницы разрешено`,
        detail: t,
      };
}
function Ce(e) {
  if (e.length === 0)
    return { id: `x-robots`, level: `ok`, verdict: `Заголовок отсутствует` };
  let t = e.join(` · `),
    n = e.map((e) => {
      let t = /^\s*([a-z0-9_-]+)\s*:\s*(.*)$/i.exec(e),
        n =
          t &&
          !/^(noindex|nofollow|none|all|noarchive|nosnippet|index|follow|noimageindex|unavailable_after|max-)/i.test(
            e,
          );
      return { bot: n ? (t?.[1] ?? ``) : ``, d: xe(n ? (t?.[2] ?? ``) : e) };
    }),
    r = n.filter((e) => e.d.noindex);
  return r.length
    ? {
        id: `x-robots`,
        level: `err`,
        verdict: r.every((e) => e.bot)
          ? `Индексирование запрещено для: ${r.map((e) => e.bot).join(`, `)}`
          : `Индексирование запрещено заголовком (noindex)`,
        detail: t,
      }
    : n.some((e) => e.d.nofollow)
      ? {
          id: `x-robots`,
          level: `warn`,
          verdict: `Заголовок содержит nofollow`,
          detail: t,
        }
      : {
          id: `x-robots`,
          level: `ok`,
          verdict: `Заголовок не запрещает индексирование`,
          detail: t,
        };
}
function we(e) {
  if (e.kind === `missing`)
    return {
      id: `robots-txt`,
      level: `ok`,
      verdict: `robots.txt не найден — сканирование разрешено`,
    };
  if (e.kind === `error`)
    return {
      id: `robots-txt`,
      level: `warn`,
      verdict: `Не удалось загрузить robots.txt`,
      detail: e.message,
    };
  let t = e.verdict,
    n = t.agent === `*` ? `*` : t.agent;
  return t.groupFound
    ? !t.allowed && t.rule
      ? {
          id: `robots-txt`,
          level: `err`,
          verdict: `Сканирование страницы запрещено`,
          detail: `User-agent: ${n} · строка ${t.rule.line} · Disallow: ${t.rule.path}`,
        }
      : {
          id: `robots-txt`,
          level: `ok`,
          verdict: `Сканирование страницы разрешено`,
          detail: t.rule
            ? `User-agent: ${n} · строка ${t.rule.line}`
            : `User-agent: ${n} · подходящих запретов нет`,
        }
    : {
        id: `robots-txt`,
        level: `ok`,
        verdict: `Для робота нет правил — сканирование разрешено`,
        detail: `User-agent: *`,
      };
}
function Te(e) {
  return e.some((e) => e.level === `err` && e.id !== `canonical`)
    ? { level: `err`, label: `запрещена` }
    : e.some((e) => e.level === `err`)
      ? { level: `err`, label: `есть конфликты` }
      : e.some((e) => e.level === `warn`)
        ? { level: `warn`, label: `есть замечания` }
        : { level: `ok`, label: `разрешена` };
}
var Ee = new Intl.NumberFormat(`ru-RU`, {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});
function B(e) {
  return new Intl.NumberFormat(`ru-RU`).format(e);
}
function De(e) {
  if (e == null) return `—`;
  if (e < 1024) return `${e} Б`;
  let t = e / 1024;
  if (t < 1024)
    return `${t < 10 ? Ee.format(Math.round(t * 10) / 10) : Math.round(t)} КБ`;
  let n = t / 1024;
  return `${Ee.format(Math.round(n * 10) / 10)} МБ`;
}
function Oe(e, t, n, r) {
  let i = Math.abs(e) % 100,
    a = i % 10;
  return i > 10 && i < 20 ? r : a > 1 && a < 5 ? n : a === 1 ? t : r;
}
function ke(e, t) {
  return e.replace(
    /\{(title|h1|description|keywords|url)\}/g,
    (e, n) => t[n] ?? ``,
  );
}
function Ae(e) {
  return /[";\n\r]/.test(e) ? `"${e.replace(/"/g, `""`)}"` : e;
}
function je(e) {
  return (
    `﻿` +
    e.map((e) => e.map(Ae).join(`;`)).join(`\r
`)
  );
}
function Me({ ctx: e }) {
  let { page: t } = e.a;
  if (!t) return null;
  let n = [
      { key: `title`, value: t.title, count: !0 },
      {
        key: `h1`,
        value: t.h1.length ? (t.h1[0] ?? ``) : null,
        note: t.h1.length > 1 ? `×${t.h1.length}` : void 0,
      },
      { key: `description`, value: t.description, count: !0 },
      { key: `keywords`, value: t.keywords },
    ],
    r = () =>
      ke(e.settings.template, {
        title: t.title ?? ``,
        h1: t.h1[0] ?? ``,
        description: t.description ?? ``,
        keywords: t.keywords ?? ``,
        url: t.url,
      });
  return M(j, {
    children: [
      M(E, {
        title: `Метатеги и заголовки`,
        children: [
          M(_, {}),
          M(`button`, {
            class: `btn`,
            onClick: () => void x(r(), `Скопировано по шаблону`),
            children: [M(w, { name: `copy` }), `По шаблону`],
          }),
        ],
      }),
      n.map((e) => {
        let t = !!e.value && e.value.trim() !== ``;
        return M(
          `div`,
          {
            class: `kv`,
            children: [
              M(`div`, {
                class: `k`,
                children: [
                  e.key,
                  t &&
                    e.count &&
                    M(`small`, { children: [[...e.value].length, ` симв.`] }),
                  e.note && M(`small`, { children: e.note }),
                ],
              }),
              t
                ? M(`div`, { children: e.value })
                : M(`div`, {
                    class: `faint`,
                    children: e.value === `` ? `Пусто` : `Отсутствует`,
                  }),
              t
                ? M(h, { text: e.value, message: `${e.key} скопирован` })
                : M(`span`, {}),
            ],
          },
          e.key,
        );
      }),
    ],
  });
}
function Ne({ nav: t }) {
  let [n, r] = a(!1);
  if (t.hops.length === 0) return null;
  let i = t.hops.reduce((e, t) => e + t.ms, 0),
    o = Math.max(0, t.totalMs - i),
    c = Math.max(t.totalMs, 1),
    l = (e) => {
      let t = C(e);
      return t === `neutral` ? `` : t;
    },
    u = M(d, {
      children: [
        t.hops.map((e, t) =>
          M(d, {
            children: [
              M(
                `span`,
                { class: `code ${l(e.status)}`, children: e.status },
                `c${t}`,
              ),
              M(`span`, { class: `arr`, children: `→` }),
            ],
          }),
        ),
        M(`span`, {
          class: `code ${t.status === null ? `err` : l(t.status)}`,
          children: t.status ?? `ERR`,
        }),
      ],
    });
  return M(j, {
    class: `rd-card ${n ? `` : `collapsed`}`,
    children: [
      M(E, {
        title: `Редиректы`,
        onClick: () => r(!n),
        children: [
          M(`span`, {
            class: `x`,
            style: { color: `var(--text)` },
            children: t.hops.length,
          }),
          M(_, {}),
          u,
          M(`span`, {
            class: `x mono`,
            style: { color: `var(--text)`, marginLeft: `4px` },
            children: [t.totalMs, ` мс`],
          }),
          M(w, { name: n ? `chevron-up` : `chevron-down` }),
        ],
      }),
      n &&
        M(d, {
          children: [
            t.hops.map((n, r) => {
              let i = t.hops[r + 1]?.url ?? t.url;
              return M(
                `div`,
                {
                  class: `rd-hop`,
                  children: [
                    M(`span`, {
                      class: `code ${l(n.status)}`,
                      children: n.status,
                    }),
                    M(`div`, {
                      class: `u`,
                      children: [
                        M(`span`, {
                          class: `mono`,
                          title: n.url,
                          children: n.url,
                        }),
                        M(`small`, {
                          children: e(n.url, i, n.status, n.statusLine),
                        }),
                      ],
                    }),
                    M(`div`, {
                      class: `t`,
                      children: [
                        n.ms,
                        ` мс`,
                        M(`div`, {
                          class: `rd-bar`,
                          children: M(`i`, {
                            style: {
                              width: `${Math.max(2, (n.ms / c) * 100)}%`,
                            },
                          }),
                        }),
                      ],
                    }),
                  ],
                },
                r,
              );
            }),
            M(`div`, {
              class: `rd-hop final`,
              children: [
                M(`span`, {
                  class: `code ${t.status === null ? `err` : l(t.status)}`,
                  children: t.status ?? `ERR`,
                }),
                M(`div`, {
                  class: `u`,
                  children: [
                    M(`span`, {
                      class: `mono lnk`,
                      title: t.url,
                      children: t.url,
                    }),
                    M(`small`, {
                      children:
                        t.status === null
                          ? t.error
                          : `${s(t.status, t.statusLine)} · итоговая страница`,
                    }),
                  ],
                }),
                M(`div`, {
                  class: `t`,
                  children: [
                    o,
                    ` мс`,
                    M(`div`, {
                      class: `rd-bar`,
                      children: M(`i`, {
                        style: { width: `${Math.max(2, (o / c) * 100)}%` },
                      }),
                    }),
                  ],
                }),
              ],
            }),
            M(`div`, {
              class: `rd-foot`,
              children: [
                `Итого `,
                M(`b`, { children: [t.totalMs, ` мс`] }),
                ` · `,
                t.hops.length + 1,
                ` `,
                Oe(t.hops.length + 1, `запрос`, `запроса`, `запросов`),
                M(_, {}),
                M(`button`, {
                  class: `btn ghost`,
                  onClick: () => void x(S(t), `Цепочка скопирована`),
                  children: [M(w, { name: `copy` }), `Копировать цепочку`],
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function Pe({ ip: e, span: t }) {
  return M(`div`, {
    class: `fact`,
    style: t
      ? { gridColumn: `span 2`, borderLeft: 0 }
      : { borderLeft: `1px solid var(--border)` },
    children: [
      M(`div`, { class: `k`, children: `IP сайта` }),
      M(`div`, {
        class: `val`,
        children: [
          e ?? M(`span`, { class: `faint`, children: `—` }),
          M(_, {}),
          e
            ? M(h, {
                text: e,
                message: `IP скопирован`,
                title: `Скопировать IP`,
              })
            : null,
        ],
      }),
    ],
  });
}
function Fe({ ctx: e }) {
  let { a: t } = e,
    n = t.nav,
    r = !!n && n.hops.length > 0,
    i;
  if (n === void 0) i = M(`span`, { class: `faint`, children: `…` });
  else if (n === null) i = M(`span`, { class: `faint`, children: `—` });
  else if (n.status === null)
    i = M(d, { children: [M(`span`, { class: `dot err` }), `ERR`] });
  else {
    let e = C(n.status);
    i = M(d, {
      children: [
        M(`span`, {
          class: `dot ${e === `crit` ? `err` : e === `neutral` ? `off` : e}`,
        }),
        n.status,
        ` `,
        s(n.status, n.statusLine),
      ],
    });
  }
  let a = t.page?.lang ?? null;
  return M(j, {
    children: M(`div`, {
      class: `facts`,
      style: { gridTemplateColumns: `repeat(2,minmax(0,1fr))` },
      children: [
        M(`div`, {
          class: `fact`,
          style: { borderTop: 0 },
          children: [
            M(`div`, { class: `k`, children: `Код ответа` }),
            M(`div`, { class: `val`, title: n?.error ?? void 0, children: i }),
          ],
        }),
        r
          ? M(`div`, {
              class: `fact`,
              style: { borderTop: 0, borderLeft: `1px solid var(--border)` },
              children: [
                M(`div`, { class: `k`, children: `lang` }),
                M(`div`, {
                  class: `val ${a ? `` : `faint`}`,
                  children: a ?? `не указан`,
                }),
              ],
            })
          : M(`div`, {
              class: `fact`,
              style: { borderTop: 0, borderLeft: `1px solid var(--border)` },
              children: [
                M(`div`, { class: `k`, children: `Редирект` }),
                M(`div`, { class: `val faint`, children: `нет` }),
              ],
            }),
        !r &&
          M(`div`, {
            class: `fact`,
            style: { borderLeft: 0 },
            children: [
              M(`div`, { class: `k`, children: `lang` }),
              M(`div`, {
                class: `val ${a ? `` : `faint`}`,
                children: a ?? `не указан`,
              }),
            ],
          }),
        M(Pe, { ip: n?.ip ?? null, span: r }),
      ],
    }),
  });
}
function V(e) {
  let t = e.split(`/`);
  return t.map((e, n) =>
    M(d, { children: [e, n < t.length - 1 ? `/` : ``, M(`wbr`, {})] }),
  );
}
function Ie(e) {
  if (e.level === `ok`) return { kind: `ok`, label: `совпадает`, check: !0 };
  let t = e.verdict.toLowerCase();
  return t.includes(`канонической является другая`)
    ? { kind: `warn`, label: `не совпадает` }
    : t.includes(`не указан`) || t.includes(`пустым`)
      ? { kind: `warn`, label: `не указан` }
      : e.level === `err`
        ? { kind: `err`, label: `конфликт` }
        : e.level === `warn`
          ? { kind: `warn`, label: `не совпадает` }
          : null;
}
function Le({ label: e, url: t, count: n, badge: r }) {
  let i = !!t && t.trim() !== ``;
  return M(`div`, {
    class: `uc-stack`,
    children: [
      M(`div`, {
        class: `uc-lab`,
        children: [
          e,
          i && n ? M(`small`, { children: [[...t].length, ` симв.`] }) : null,
          r &&
            M(`span`, {
              class: `uc-match ${r.kind}`,
              children: [r.check ? M(w, { name: `check` }) : null, r.label],
            }),
        ],
      }),
      M(`div`, {
        class: `uc-val`,
        children: i
          ? M(d, {
              children: [
                M(`div`, { class: `furl lnk`, title: t, children: V(t) }),
                M(h, {
                  text: t,
                  message: `URL скопирован`,
                  title: `Скопировать URL`,
                }),
              ],
            })
          : M(`div`, {
              class: `faint`,
              children: t === `` ? `Пусто` : `Отсутствует`,
            }),
      }),
    ],
  });
}
function Re({ ctx: e }) {
  let { page: t, nav: n, robots: r } = e.a;
  if (!t) return null;
  let i = be(t.canonicals, t.url),
    a = [
      Se(t.robotsMeta),
      n === void 0 ? { id: `x-robots`, loading: !0 } : Ce(n?.xRobotsTag ?? []),
      r === void 0 ? { id: `robots-txt`, loading: !0 } : we(r),
    ],
    o = {
      "meta-robots": `meta robots`,
      "x-robots": `X-Robots-Tag`,
      "robots-txt": `robots.txt`,
    },
    s = [i, ...a.filter((e) => !(`loading` in e))],
    c = a.every((e) => !(`loading` in e)) ? Te(s) : null,
    l = `${new URL(t.url).origin}/robots.txt`,
    u = Ie(i),
    f = i.detail?.includes(` | `) ? null : (i.detail ?? null);
  return M(j, {
    children: [
      M(E, {
        title: `Индексация страницы`,
        children: [
          M(_, {}),
          c
            ? M(k, {
                kind: c.level === `off` ? void 0 : c.level,
                children: c.label,
              })
            : M(`span`, { class: `x faint`, children: `проверяем…` }),
        ],
      }),
      M(`div`, {
        class: `ix-compare`,
        children: [
          M(Le, { label: `URL страницы`, url: t.url, count: !0 }),
          f === null && i.detail
            ? M(`div`, {
                class: `uc-stack`,
                children: [
                  M(`div`, {
                    class: `uc-lab`,
                    children: [
                      `rel canonical`,
                      u &&
                        M(`span`, {
                          class: `uc-match ${u.kind}`,
                          children: u.label,
                        }),
                    ],
                  }),
                  M(`div`, {
                    class: `uc-val`,
                    children: [
                      M(`div`, {
                        class: `furl lnk`,
                        title: i.detail,
                        children: V(i.detail),
                      }),
                      M(h, {
                        text: i.detail,
                        message: `URL скопирован`,
                        title: `Скопировать URL`,
                      }),
                    ],
                  }),
                ],
              })
            : M(Le, { label: `rel canonical`, url: f, badge: u }),
        ],
      }),
      a.map((e) =>
        M(
          `div`,
          {
            class: `ixrow`,
            children: [
              M(`span`, { class: `dot ${`loading` in e ? `off` : e.level}` }),
              M(`span`, {
                class: `n`,
                children: [
                  o[e.id],
                  e.id === `robots-txt` &&
                    M(d, {
                      children: [
                        ` `,
                        M(`a`, {
                          class: `lnk`,
                          href: l,
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          title: `Открыть robots.txt`,
                          children: `↗`,
                        }),
                      ],
                    }),
                ],
              }),
              `loading` in e
                ? M(y, { w: `60%`, mt: `3px` })
                : M(`div`, {
                    children: [
                      M(`div`, { children: e.verdict }),
                      e.detail &&
                        M(`div`, {
                          class: `r`,
                          title: e.detail,
                          children: e.detail,
                        }),
                    ],
                  }),
            ],
          },
          e.id,
        ),
      ),
    ],
  });
}
function ze({ ctx: e }) {
  let [t, n] = a(!1),
    r = e.a.sitemap;
  if (!r)
    return M(j, {
      children: M(E, {
        title: `sitemap.xml`,
        noBorder: !0,
        children: [
          M(_, {}),
          M(`span`, { class: `x faint`, children: `ищем в robots.txt…` }),
        ],
      }),
    });
  let i = r.found.length,
    o = i > 0;
  return M(j, {
    children: [
      M(E, {
        title: `sitemap.xml`,
        noBorder: !t || !o,
        onClick: o ? () => n(!t) : void 0,
        children: [
          i > 0
            ? M(`span`, {
                class: `x`,
                style: { color: `var(--text)` },
                children: [`Найдено: `, i],
              })
            : M(`span`, { class: `x faint`, children: `Не найден` }),
          M(_, {}),
          r.source !== `none` &&
            M(`span`, {
              class: `x faint`,
              children:
                r.source === `robots`
                  ? `из robots.txt`
                  : `по умолчанию /sitemap.xml`,
            }),
          o && M(w, { name: t ? `chevron-up` : `chevron-down` }),
        ],
      }),
      t &&
        M(`div`, {
          class: `sitemap`,
          style: { paddingTop: `6px`, paddingLeft: `10px` },
          children: r.found.map((e) =>
            M(
              `div`,
              {
                children: M(`a`, {
                  href: e,
                  target: `_blank`,
                  rel: `noopener noreferrer`,
                  children: e,
                }),
              },
              e,
            ),
          ),
        }),
    ],
  });
}
var H = 5;
function Be({ ctx: e }) {
  let [t, n] = a(!1),
    r = e.a.page?.hreflang ?? [],
    i = new Set(
      r.map((e) => {
        try {
          return new URL(e.href).host;
        } catch {
          return e.href;
        }
      }),
    ).size;
  if (r.length === 0)
    return M(j, {
      children: M(E, {
        title: `hreflang`,
        noBorder: !0,
        children: M(`span`, { class: `x faint`, children: `Не найден` }),
      }),
    });
  let o = t || r.length <= H ? r : r.slice(0, H);
  return M(j, {
    class: `hl-card`,
    children: [
      M(E, {
        title: `hreflang`,
        children: [
          M(`span`, {
            class: `x`,
            style: { color: `var(--text)` },
            children: [`Найдено: `, r.length],
          }),
          M(`span`, {
            class: `x faint`,
            children: [`· `, i, ` `, Oe(i, `домен`, `домена`, `доменов`)],
          }),
          M(_, {}),
          M(`button`, {
            class: `ib`,
            title: `Копировать все (полные URL)`,
            onClick: () =>
              void x(
                r.map((e) => `${e.lang} ${e.href}`).join(`
`),
                `hreflang скопирован`,
              ),
            children: M(w, { name: `copy` }),
          }),
        ],
      }),
      o.map((e, t) =>
        M(
          `div`,
          {
            class: `hl-row`,
            title: `Клик по строке — скопировать полный URL`,
            onClick: () => void x(e.href, `URL скопирован`),
            children: [
              M(`span`, { class: `chip acc`, children: e.lang }),
              M(`span`, { class: `furl lnk`, children: V(e.href) }),
              M(w, { name: `copy`, class: `cp` }),
            ],
          },
          `${e.lang}${t}`,
        ),
      ),
      r.length > H &&
        M(`div`, {
          class: `hl-foot`,
          children: [
            M(`button`, {
              class: `btn ghost`,
              onClick: () => n(!t),
              children: [
                M(w, { name: t ? `chevron-up` : `chevron-down` }),
                t ? `Свернуть` : `Показать все (${r.length})`,
              ],
            }),
            M(_, {}),
            M(`span`, {
              class: `x faint`,
              children: [`показано `, o.length, ` из `, r.length],
            }),
          ],
        }),
    ],
  });
}
function Ve({ ctx: e }) {
  let { page: t } = e.a,
    n = t?.headings ?? [],
    r = (e) => n.filter((t) => t.level === e).length,
    i = e.sheet,
    a = (e, t, n, r, i = !1) =>
      M(
        `div`,
        {
          class: `${i ? `on` : ``} ${n === 0 && e !== `all` ? `z` : ``}`,
          onClick: r,
          children: [
            M(`div`, { class: `k`, children: t }),
            M(`div`, { class: `n`, children: n }),
          ],
        },
        e,
      );
  return M(`div`, {
    class: `counters`,
    children: [
      [1, 2, 3, 4, 5, 6].map((t) =>
        a(`h${t}`, `H${t}`, r(t), () => e.openHeadings(t), i?.level === t),
      ),
      a(
        `all`,
        `H1–H6`,
        n.length,
        () => e.openHeadings(null),
        i?.level === null,
      ),
      M(`span`, {}),
      a(`links`, `Ссылки`, t?.links.length ?? 0, () => e.go(`links`)),
      a(`images`, `Изобр.`, t?.images.length ?? 0, () => e.go(`images`)),
    ],
  });
}
function He() {
  return M(`div`, {
    class: `ov`,
    children: [
      M(`div`, {
        class: `stack`,
        children: M(j, {
          children: [
            M(E, { title: `Метатеги и заголовки` }),
            [
              [`title`, [`92%`, `60%`]],
              [`h1`, [`40%`]],
              [`description`, [`96%`, `88%`, `50%`]],
              [`keywords`, [`30%`]],
            ].map(([e, t]) =>
              M(
                `div`,
                {
                  class: `kv`,
                  children: [
                    M(`div`, { class: `k`, children: e }),
                    M(`div`, {
                      class: `stack`,
                      style: { gap: `6px` },
                      children: t.map((e, t) => M(y, { w: e }, t)),
                    }),
                    M(`span`, {}),
                  ],
                },
                e,
              ),
            ),
          ],
        }),
      }),
      M(`div`, {
        class: `stack`,
        children: [
          M(j, {
            children: [
              M(E, {
                title: `Индексация страницы`,
                children: [
                  M(_, {}),
                  M(`span`, { class: `x faint`, children: `проверяем…` }),
                ],
              }),
              M(`div`, {
                class: `ix-compare`,
                children: [`URL страницы`, `rel canonical`].map((e) =>
                  M(
                    `div`,
                    {
                      class: `uc-stack`,
                      children: [
                        M(`div`, { class: `uc-lab`, children: e }),
                        M(`div`, {
                          class: `uc-val`,
                          children: [M(y, { w: `88%` }), M(`span`, {})],
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
              [`meta robots`, `X-Robots-Tag`, `robots.txt`].map((e, t) =>
                M(
                  `div`,
                  {
                    class: `ixrow`,
                    children: [
                      M(`span`, { class: `dot off` }),
                      M(`span`, { class: `n`, children: e }),
                      M(y, { w: `${[60, 45, 65][t]}%`, mt: `3px` }),
                    ],
                  },
                  e,
                ),
              ),
            ],
          }),
          M(j, {
            children: M(E, {
              title: `sitemap.xml`,
              children: [
                M(_, {}),
                M(`span`, { class: `x faint`, children: `ищем в robots.txt…` }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function Ue({ ctx: e }) {
  let { a: t } = e;
  return t.status === `loading` || !t.page
    ? M(He, {})
    : M(d, {
        children: [
          M(`div`, {
            class: `ov`,
            children: [
              M(`div`, {
                class: `stack`,
                children: [
                  t.nav && M(Ne, { nav: t.nav }),
                  M(Me, { ctx: e }),
                  M(Fe, { ctx: e }),
                ],
              }),
              M(`div`, {
                class: `stack`,
                children: [
                  M(Re, { ctx: e }),
                  M(ze, { ctx: e }),
                  M(Be, { ctx: e }),
                ],
              }),
            ],
          }),
          M(Ve, { ctx: e }),
        ],
      });
}
function U({ a: e }) {
  let t = e.id === `url` || e.id === `host`;
  return M(`div`, {
    class: `lrow`,
    children: [
      M(`div`, {
        class: `grow`,
        children: [
          M(`div`, { class: `t`, children: e.title }),
          M(`div`, { class: `hint ell`, title: e.hint, children: e.hint }),
        ],
      }),
      !t && M(A, { kind: `g`, href: e.google, title: `Открыть в Google` }),
      M(A, { kind: `y`, href: e.yandex, title: `Открыть в Яндексе` }),
    ],
  });
}
function We({ ctx: e }) {
  let { a: n } = e,
    r = se(I(n.tabUrl, n.page?.title ?? n.tabTitle)),
    [i, o] = a(null);
  c(() => {
    n.tabId !== null && t(n.tabId, { t: `serpUrls` }).then(o, () => o(null));
  }, [n.tabId]);
  let s = async () => {
      if (!i || !i.urls.length || n.tabId === null) return;
      let e = i.engine === `google` ? `Google` : `Яндекса`,
        r = i.urls.length;
      (await x(
        i.urls.join(`
`),
        `Скопировано адресов из выдачи ${e}: ${r}`,
      ),
        t(n.tabId, {
          t: `toast`,
          text: `Скопировано адресов из выдачи ${e}: ${r}`,
        }).catch(() => void 0));
    },
    l = !!i?.engine && i.urls.length > 0;
  return M(d, {
    children: [
      M(j, {
        children: [
          M(E, {
            title: `Индексация`,
            children: [
              M(_, {}),
              M(`span`, {
                class: `x faint`,
                children: `открывается в новой вкладке`,
              }),
            ],
          }),
          r.index.map((e) => M(U, { a: e }, e.id)),
        ],
      }),
      M(j, {
        children: [
          M(E, { title: `Дубли и выдача` }),
          M(U, { a: r.dupes }),
          M(`div`, {
            class: `lrow`,
            children: [
              M(`div`, {
                class: `grow`,
                children: [
                  M(`div`, {
                    class: `t`,
                    children: `Скопировать все адреса из результатов поиска`,
                  }),
                  M(`div`, {
                    class: `d`,
                    children: `Работает только на странице выдачи Google и Яндекса`,
                  }),
                ],
              }),
              M(`button`, {
                class: `btn`,
                disabled: !l,
                onClick: () => void s(),
                title: l ? `` : `Откройте страницу выдачи Google или Яндекса`,
                children: [M(w, { name: `copy` }), `Копировать`],
              }),
            ],
          }),
          M(U, { a: r.maps }),
        ],
      }),
    ],
  });
}
var Ge = `аеиоуыэюя`,
  Ke = [`вшись`, `вши`, `в`],
  qe = [`ившись`, `ывшись`, `ивши`, `ывши`, `ив`, `ыв`],
  Je = [`ся`, `сь`],
  Ye =
    `ими.ыми.его.ого.ему.ому.ее.ие.ые.ое.ей.ий.ый.ой.ем.им.ым.ом.их.ых.ую.юю.ая.яя.ою.ею`.split(
      `.`,
    ),
  Xe = [`ем`, `нн`, `вш`, `ющ`, `щ`],
  Ze = [`ивш`, `ывш`, `ующ`],
  Qe = [
    `ейте`,
    `уйте`,
    `ете`,
    `йте`,
    `ешь`,
    `нно`,
    `ла`,
    `на`,
    `ли`,
    `ем`,
    `ло`,
    `но`,
    `ет`,
    `ют`,
    `ны`,
    `ть`,
    `й`,
    `л`,
    `н`,
  ],
  $e =
    `ила.ыла.ена.ите.или.ыли.ило.ыло.ено.ует.уют.ены.ить.ыть.ишь.ей.уй.ил.ыл.им.ым.ен.ят.ит.ыт.ую.ю`.split(
      `.`,
    ),
  et =
    `иями.иях.ями.ами.ией.иям.ием.ией.ией.ев.ов.ие.ье.еи.ии.ей.ой.ий.ям.ем.ам.ом.ах.ях.ию.ью.ия.ья.а.е.и.й.о.у.ы.ь.ю.я`.split(
      `.`,
    ),
  tt = [`ейше`, `ейш`],
  nt = [`ость`, `ост`],
  W = (e) => [...new Set(e)].sort((e, t) => t.length - e.length),
  G = {
    p1: W(Ke),
    p2: W(qe),
    refl: W(Je),
    adj: W(Ye),
    part1: W(Xe),
    part2: W(Ze),
    verb1: W(Qe),
    verb2: W($e),
    noun: W(et),
    sup: W(tt),
    der: W(nt),
  },
  K = (e) => !!e && Ge.includes(e);
function rt(e) {
  let t = e.length;
  for (let n = 0; n < e.length; n++)
    if (K(e[n])) {
      t = n + 1;
      break;
    }
  let n = e.length;
  for (let t = 1; t < e.length; t++)
    if (!K(e[t]) && K(e[t - 1])) {
      n = t + 1;
      break;
    }
  let r = e.length;
  for (let t = n + 1; t < e.length; t++)
    if (!K(e[t]) && K(e[t - 1])) {
      r = t + 1;
      break;
    }
  return { rv: t, r2: r };
}
function q(e, t, n) {
  for (let r of t) if (e.length - r.length >= n && e.endsWith(r)) return r;
  return null;
}
function J(e, t, n) {
  for (let r of t)
    if (e.endsWith(r) && e.length - r.length - 1 >= n) {
      let t = e[e.length - r.length - 1];
      if (t === `а` || t === `я`) return e.slice(0, -r.length);
    }
  return null;
}
function Y(e, t, n) {
  let r = q(e, t, n);
  return r ? e.slice(0, e.length - r.length) : null;
}
function it(e, t) {
  return J(e, G.p1, t) ?? Y(e, G.p2, t);
}
function at(e, t) {
  let n = Y(e, G.adj, t);
  return n === null ? null : (J(n, G.part1, t) ?? Y(n, G.part2, t) ?? n);
}
function ot(e, t) {
  return J(e, G.verb1, t) ?? Y(e, G.verb2, t);
}
function st(e) {
  let t = e.toLowerCase().replace(/ё/g, `е`);
  if (t.length < 3 || !/^[а-я]+$/.test(t)) return t;
  let { rv: n, r2: r } = rt(t);
  if (n >= t.length) return t;
  let i = it(t, n);
  if (i !== null) t = i;
  else {
    let e = Y(t, G.refl, n);
    e !== null && (t = e);
    let r = at(t, n);
    if (r !== null) t = r;
    else {
      let e = ot(t, n);
      if (e !== null) t = e;
      else {
        let e = Y(t, G.noun, n);
        e !== null && (t = e);
      }
    }
  }
  t.length > n && t.endsWith(`и`) && (t = t.slice(0, -1));
  let a = q(t, G.der, r);
  a && (t = t.slice(0, t.length - a.length));
  let o = q(t, G.sup, n);
  return (
    o
      ? ((t = t.slice(0, t.length - o.length)),
        t.endsWith(`нн`) && (t = t.slice(0, -1)))
      : (t.endsWith(`нн`) || t.endsWith(`ь`)) && (t = t.slice(0, -1)),
    t
  );
}
var ct = new Set(
    `и в во не что он на я с со как а то все она так его но да ты к у же вы за бы по только ее мне было вот от меня еще нет о из ему теперь когда даже ну вдруг ли если уже или ни быть был него до вас нибудь опять уж вам ведь там потом себя ничего ей может они тут где есть надо ней для мы тебя их чем была сам чтоб без будто чего раз тоже себе под будет ж тогда кто этот того потому этого какой совсем ним здесь этом один почти мой тем чтобы нее сейчас были куда зачем всех никогда можно при два об другой хоть после над больше тот через эти нас про всего них какая много разве три эту моя впрочем свою этой перед иногда лучше чуть том нельзя такой им более всегда конечно всю между это наш ваш также либо этих эта эти или`.split(
      ` `,
    ),
  ),
  lt = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
function ut(e) {
  return (e.toLowerCase().replace(/ё/g, `е`).match(lt) ?? []).filter(Boolean);
}
function dt(e) {
  return (e.match(lt) ?? []).length;
}
function ft(e) {
  return ct.has(e) || e.length < 2 ? !1 : /\p{L}/u.test(e);
}
function X(e, t, n = 10, r) {
  return [...e.entries()]
    .sort((e, t) => t[1] - e[1] || e[0].localeCompare(t[0], `ru`))
    .slice(0, n)
    .map(([e, n]) => ({
      term: r ? r(e) : e,
      count: n,
      share: t ? (n / t) * 100 : 0,
    }));
}
function pt(e, t = 10) {
  let n = ut(e),
    r = new Map(),
    i = 0;
  for (let e of n) ft(e) && (i++, r.set(e, (r.get(e) ?? 0) + 1));
  return X(r, i, t);
}
function mt(e, t = 10) {
  let n = ut(e).filter(ft),
    r = new Map(),
    i = new Map();
  for (let e of n) {
    let t = /^[а-я]+$/.test(e) ? st(e) : e;
    r.set(t, (r.get(t) ?? 0) + 1);
    let n = i.get(t) ?? new Map();
    (n.set(e, (n.get(e) ?? 0) + 1), i.set(t, n));
  }
  return X(r, n.length, t, (e) => {
    let t = i.get(e);
    return t
      ? ([...t.entries()].sort(
          (e, t) => t[1] - e[1] || e[0].length - t[0].length,
        )[0]?.[0] ?? e)
      : e;
  });
}
function ht(e, t = 10) {
  let n = ut(e).filter(ft),
    r = new Map();
  for (let e = 0; e < n.length - 1; e++) {
    let t = `${n[e]} ${n[e + 1]}`;
    r.set(t, (r.get(t) ?? 0) + 1);
  }
  return X(r, Math.max(n.length - 1, 0), t);
}
function gt(e, t = 10) {
  let n = new Map();
  for (let t of e) {
    let e = t.toLowerCase().replace(/\s+/g, ` `).trim();
    e && n.set(e, (n.get(e) ?? 0) + 1);
  }
  return X(
    n,
    [...n.values()].reduce((e, t) => e + t, 0),
    t,
  );
}
function _t(e) {
  let t = e.trim();
  return {
    words: dt(t),
    charsWithSpaces: [...t].length,
    charsNoSpaces: [...t.replace(/\s+/g, ``)].length,
  };
}
function vt(e) {
  return {
    ..._t(e.body),
    plain: pt(e.bodyWithoutAnchors),
    stems: mt(e.body),
    bigrams: ht(e.body),
    altTitle: pt(e.altTitle),
    anchors: gt(e.internalAnchors),
  };
}
function yt(e) {
  let t = (e, t) =>
    `${e}\n` +
    t.map((e, t) => `${t + 1}. ${e.term}\t${e.count}\t${e.share.toFixed(1)}%`)
      .join(`
`);
  return [
    `Всего слов: ${e.words}`,
    `Символов с пробелами: ${e.charsWithSpaces}`,
    `Символов без пробелов: ${e.charsNoSpaces}`,
    ``,
    t(`ТОП-10 без анкоров`, e.plain),
    ``,
    t(`ТОП-10 по основам слов`, e.stems),
    ``,
    t(`ТОП-10 биграмм`, e.bigrams),
    ``,
    t(`ТОП-10 с alt и title`, e.altTitle),
    ``,
    t(`ТОП-10 анкоров (внутр.)`, e.anchors),
  ].join(`
`);
}
function Z({ title: e, rows: t, head: n }) {
  return M(j, {
    children: [
      M(E, {
        title: e,
        children:
          n &&
          M(d, {
            children: [M(_, {}), M(`span`, { class: `x faint`, children: n })],
          }),
      }),
      M(`div`, {
        class: `wl`,
        children: [
          t.length === 0 &&
            M(`div`, {
              style: { gridTemplateColumns: `1fr` },
              children: M(`span`, { class: `faint`, children: `Нет данных` }),
            }),
          t.map((e, t) =>
            M(
              `div`,
              {
                children: [
                  M(`i`, { children: t + 1 }),
                  M(`span`, { title: e.term, children: e.term }),
                  M(`b`, { children: e.count }),
                  M(`em`, {
                    children: [e.share.toFixed(1).replace(`.`, `,`), `%`],
                  }),
                ],
              },
              e.term,
            ),
          ),
        ],
      }),
    ],
  });
}
function bt({ ctx: e, onBack: n }) {
  let [r, i] = a(null),
    [o, s] = a(!1);
  return (
    c(() => {
      e.a.tabId !== null &&
        t(e.a.tabId, { t: `text` }).then(
          (e) => i(vt(e)),
          () => s(!0),
        );
    }, [e.a.tabId]),
    o
      ? M(D, { icon: `ban`, title: `Не удалось получить текст страницы` })
      : M(d, {
          children: [
            M(`div`, {
              class: `row`,
              children: [
                M(`button`, {
                  class: `btn ghost`,
                  style: { paddingLeft: `2px` },
                  onClick: n,
                  children: `← Страница`,
                }),
                M(`span`, { class: `muted`, children: `/` }),
                M(`b`, { children: `Статистика текста` }),
                M(_, {}),
                M(k, {
                  kind: `local`,
                  children: [M(w, { name: `lock` }), `посчитано локально`],
                }),
                M(`button`, {
                  class: `btn`,
                  disabled: !r,
                  onClick: () => r && void x(yt(r), `Статистика скопирована`),
                  children: [M(w, { name: `copy` }), `Копировать`],
                }),
              ],
            }),
            r
              ? M(`div`, {
                  class: `tgrid`,
                  children: [
                    M(j, {
                      children: [
                        M(E, { title: `Объём` }),
                        M(`div`, {
                          class: `card-b stack`,
                          style: { gap: `10px` },
                          children: [
                            M(`div`, {
                              children: [
                                M(`div`, {
                                  class: `muted`,
                                  style: { fontSize: `var(--fs-sm)` },
                                  children: `Всего слов`,
                                }),
                                M(`div`, {
                                  class: `big`,
                                  children: B(r.words),
                                }),
                              ],
                            }),
                            M(`div`, {
                              children: [
                                M(`div`, {
                                  class: `muted`,
                                  style: { fontSize: `var(--fs-sm)` },
                                  children: `Символов без пробелов`,
                                }),
                                M(`div`, {
                                  class: `big`,
                                  children: B(r.charsNoSpaces),
                                }),
                              ],
                            }),
                            M(`div`, {
                              children: [
                                M(`div`, {
                                  class: `muted`,
                                  style: { fontSize: `var(--fs-sm)` },
                                  children: `Символов с пробелами`,
                                }),
                                M(`div`, {
                                  class: `big`,
                                  children: B(r.charsWithSpaces),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    M(Z, {
                      title: `ТОП-10 без анкоров`,
                      rows: r.plain,
                      head: `вх. / %`,
                    }),
                    M(Z, { title: `ТОП-10 по основам слов`, rows: r.stems }),
                    M(Z, { title: `ТОП-10 биграмм`, rows: r.bigrams }),
                    M(Z, { title: `ТОП-10 с alt и title`, rows: r.altTitle }),
                    M(Z, { title: `ТОП-10 анкоров (внутр.)`, rows: r.anchors }),
                  ],
                })
              : M(`div`, {
                  class: `empty load`,
                  children: [
                    M(w, { name: `loader-circle`, spin: !0 }),
                    `Считаем…`,
                  ],
                }),
          ],
        })
  );
}
function Q({ title: e, hint: t, on: n, onChange: r }) {
  return M(`div`, {
    class: `lrow`,
    children: [
      M(`div`, {
        class: `grow`,
        children: [
          M(`div`, { class: `t`, children: e }),
          t && M(`div`, { class: `d`, children: t }),
        ],
      }),
      M(O, { on: n, onChange: r, label: e }),
    ],
  });
}
function xt({
  ctx: e,
  settings: g2,
  setHighlight: n,
  setJs: r,
  statsOpen: i,
  setStatsOpen: o,
}) {
  let { a: s } = e,
    [l, u] = a(!1),
    d = s.highlight ?? {
      headings: !1,
      alt: !1,
      noindex: !1,
      external: !1,
      css: !1,
    },
    p = I(s.tabUrl, s.page?.title ?? s.tabTitle);
  if (
    (c(() => {
      s.tabId !== null &&
        s.highlight === null &&
        t(s.tabId, { t: `getState` }).then(n, () => void 0);
    }, [s.tabId]),
    i)
  )
    return M(bt, { ctx: e, onBack: () => o(!1) });
  let m = async (e, r) => {
      s.tabId !== null &&
        (n({ ...d, [e]: r }),
        n(await t(s.tabId, { t: `toggle`, key: e, on: r })));
    },
    h = async (e) => {
      s.tabId === null ||
        l ||
        (u(!0),
        r(e),
        await f({
          t: `setJs`,
          url: s.tabUrl,
          disabled: e,
          tabId: s.tabId,
        }).catch(() => r(!e)),
        u(!1));
    },
    g = (e) => () => void x(e, `Адрес страницы скопирован`),
    gsc = (e) => async (ev) => {
      (ev.preventDefault(),
        x(
          e,
          `Адрес скопирован. Вставьте его в строку «Проверить URL» вверху Search Console`,
        ));
      let res = await chrome.runtime
        .sendMessage({
          t: `gscOpen`,
          url: e,
          property: g2?.gscMode,
          authuser: g2?.gscAuthuser,
        })
        .catch(() => null);
      res?.found === !1 &&
        x(
          e,
          `Сайт не найден в ваших ресурсах Search Console. Адрес скопирован — вставьте его в «Проверку URL»`,
        );
    };
  return M(`div`, {
    class: `ov`,
    style: { flex: `1 0 auto` },
    children: [
      M(`div`, {
        class: `stack`,
        children: [
          M(j, {
            children: [
              M(E, { title: `Подсветка на странице` }),
              M(Q, {
                title: `Подсветить заголовки H1–H6`,
                on: d.headings,
                onChange: (e) => void m(`headings`, e),
              }),
              M(Q, {
                title: `Показать alt изображений`,
                on: d.alt,
                onChange: (e) => void m(`alt`, e),
              }),
              M(Q, {
                title: `Подсветить noindex и ссылки nofollow`,
                hint: `По умолчанию выключено · можно включить навсегда в настройках`,
                on: d.noindex,
                onChange: (e) => void m(`noindex`, e),
              }),
              M(Q, {
                title: `Подсветить внешние ссылки`,
                hint: `По умолчанию выключено`,
                on: d.external,
                onChange: (e) => void m(`external`, e),
              }),
            ],
          }),
          M(j, {
            children: [
              M(E, { title: `Отображение` }),
              M(Q, {
                title: `Отключить JavaScript`,
                hint: `Страница перезагрузится · включить обратно нужно вручную`,
                on: s.jsDisabled,
                onChange: (e) => void h(e),
              }),
              M(Q, {
                title: `Отключить CSS`,
                on: d.css,
                onChange: (e) => void m(`css`, e),
              }),
            ],
          }),
        ],
      }),
      M(`div`, {
        class: `stack`,
        children: [
          M(j, {
            children: [
              M(E, { title: `Google` }),
              M(`a`, {
                class: `lrow act`,
                href: de(p, !1),
                target: `_blank`,
                rel: `noopener noreferrer`,
                children: [
                  M(A, { kind: `g`, title: `Google` }),
                  M(`div`, {
                    class: `grow`,
                    children: [
                      M(`div`, {
                        class: `t`,
                        children: `Проверить скорость загрузки страницы`,
                      }),
                      M(`div`, {
                        class: `hint`,
                        children: `pagespeed.web.dev`,
                      }),
                    ],
                  }),
                  M(w, { name: `external-link`, class: `ext` }),
                ],
              }),
              M(`a`, {
                class: `lrow act`,
                href: de(p, !0),
                target: `_blank`,
                rel: `noopener noreferrer`,
                children: [
                  M(A, { kind: `g`, title: `Google` }),
                  M(`div`, {
                    class: `grow`,
                    children: [
                      M(`div`, {
                        class: `t`,
                        children: `Проверить оптимизацию для мобильных`,
                      }),
                      M(`div`, {
                        class: `hint`,
                        children: `pagespeed.web.dev · mobile`,
                      }),
                    ],
                  }),
                  M(w, { name: `external-link`, class: `ext` }),
                ],
              }),
            ],
          }),
          M(j, {
            children: [
              M(E, { title: `Search Console и Вебмастер` }),
              M(`div`, {
                class: `lrow`,
                children: [
                  M(`div`, {
                    class: `grow`,
                    children: [
                      M(`div`, {
                        class: `t`,
                        children: `Отправить страницу на переобход`,
                      }),
                      M(`div`, {
                        class: `hint`,
                        children: `G: вставьте адрес в «Проверить URL» → Запросить индексирование · Я: Переобход`,
                      }),
                    ],
                  }),
                  M(A, {
                    kind: `g`,
                    href: me(p),
                    title: `Search Console: Проверка URL`,
                    onClick: gsc(p.url),
                  }),
                  M(A, {
                    kind: `y`,
                    href: he(p, `reindex`),
                    title: `Яндекс Вебмастер: Переобход`,
                    onClick: g(p.url),
                  }),
                ],
              }),
              M(`div`, {
                class: `lrow`,
                style: { minHeight: 0, paddingTop: 0 },
                children: M(`div`, {
                  class: `d`,
                  children: `Адрес страницы копируется в буфер. Нужный ресурс и аккаунт Google в Search Console определяются автоматически`,
                }),
              }),
            ],
          }),
          M(j, {
            children: M(`div`, {
              class: `lrow`,
              children: [
                M(w, { name: `scan-text` }),
                M(`div`, {
                  class: `grow`,
                  children: [
                    M(`div`, {
                      class: `t`,
                      children: `Статистика текста страницы`,
                    }),
                    M(`div`, {
                      class: `d`,
                      children: `Слова, символы, ТОП-10 · считается локально`,
                    }),
                  ],
                }),
                M(`button`, {
                  class: `btn`,
                  onClick: () => o(!0),
                  children: [`Показать`, M(w, { name: `chevron-right` })],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
var St = {
    type: `all`,
    proto: `all`,
    rel: `all`,
    status: `all`,
    delay: 200,
    limit: 300,
    results: {},
    checked: !1,
  },
  $ = (e) => n(e.href);
function Ct(e) {
  return !e || e.code === null
    ? `other`
    : e.code >= 200 && e.code < 300
      ? `2xx`
      : e.code >= 300 && e.code < 400
        ? `3xx`
        : e.code >= 400 && e.code < 500
          ? `4xx`
          : e.code >= 500 && e.code < 600
            ? `5xx`
            : `other`;
}
function wt(e) {
  return e.rel
    ? M(d, {
        children: e.rel
          .split(/\s+/)
          .map((e) =>
            [`nofollow`, `sponsored`, `ugc`].includes(e.toLowerCase())
              ? M(`span`, { class: `chip acc`, children: e }, e)
              : M(`span`, { class: `mono`, children: [e, ` `] }, e),
          ),
      })
    : M(`span`, { class: `faint`, children: `—` });
}
function Tt({ ctx: e, ui: t, setUi: n }) {
  let r = e.a.page?.links ?? [],
    o = `${e.a.tabId}:${e.a.tabUrl}`,
    [s, l] = a(!1),
    [p, m] = a({ done: 0, total: 0 }),
    g = u(t);
  ((g.current = t),
    c(() => {
      f({ t: `linksState`, key: o }).then((e) => {
        e.total > 0 &&
          (n({ ...g.current, results: e.results, checked: !0 }),
          l(e.running),
          m({ done: e.done, total: e.total }));
      });
    }, [o]),
    c(() => {
      if (!s) return;
      let e = window.setInterval(async () => {
        let e = await f({ t: `linksState`, key: o });
        (n({ ...g.current, results: e.results, checked: !0 }),
          m({ done: e.done, total: e.total }),
          e.running || l(!1));
      }, 350);
      return () => window.clearInterval(e);
    }, [s, o]));
  let y = i(() => {
      let e = {
        internal: 0,
        external: 0,
        https: 0,
        http: 0,
        pother: 0,
        follow: 0,
        nofollow: 0,
        rother: 0,
      };
      for (let t of r)
        (e[t.type]++,
          t.protocol === `https`
            ? e.https++
            : t.protocol === `http`
              ? e.http++
              : e.pother++,
          t.relKind === `follow`
            ? e.follow++
            : t.relKind === `nofollow`
              ? e.nofollow++
              : e.rother++);
      return e;
    }, [r]),
    b = i(() => {
      let e = { all: 0, "2xx": 0, "3xx": 0, "4xx": 0, "5xx": 0, other: 0 };
      for (let n of r) {
        if (n.protocol === `other`) continue;
        let r = t.results[$(n)];
        r && e[Ct(r)]++;
      }
      return e;
    }, [r, t.results]),
    S = i(
      () =>
        r.filter((e) => {
          if (
            (t.type !== `all` && e.type !== t.type) ||
            (t.proto !== `all` &&
              (t.proto === `other`
                ? e.protocol !== `other`
                : e.protocol !== t.proto)) ||
            (t.rel !== `all` && e.relKind !== t.rel)
          )
            return !1;
          if (t.status !== `all`) {
            let n = t.results[$(e)];
            if (!n || Ct(n) !== t.status) return !1;
          }
          return !0;
        }),
      [r, t],
    ),
    C = async () => {
      let e = Array.from(
        new Set(r.filter((e) => e.protocol !== `other`).map($)),
      );
      (n({ ...t, results: {}, checked: !0, status: `all` }),
        m({ done: 0, total: e.length }),
        l(!0),
        await f({
          t: `linksStart`,
          key: o,
          urls: e,
          delay: Math.max(0, t.delay),
        }));
    },
    T = async () => {
      (await f({ t: `linksStop`, key: o }), l(!1));
    },
    E = (e) => n({ ...t, ...e, limit: 300 }),
    D = () => E({ type: `all`, proto: `all`, rel: `all`, status: `all` }),
    O = (e) => t.results[$(e)],
    k = () => {
      let t = [[`Анкор`, `Href`, `Тип`, `Протокол`, `Rel`, `Код`]].concat(
          S.map((e) => [
            e.anchor,
            e.href,
            e.type === `internal` ? `внутренняя` : `внешняя`,
            e.protocol,
            e.rel,
            O(e)?.label ?? ``,
          ]),
        ),
        n = new Blob([je(t)], { type: `text/csv;charset=utf-8` }),
        r = document.createElement(`a`),
        i = `page`;
      try {
        i = new URL(e.a.tabUrl).hostname;
      } catch {}
      ((r.href = URL.createObjectURL(n)),
        (r.download = `links-${i}-${new Date().toISOString().slice(0, 10)}.csv`),
        document.body.append(r),
        r.click(),
        r.remove(),
        setTimeout(() => URL.revokeObjectURL(r.href), 2e3));
    },
    A = t.checked && Object.keys(t.results).length > 0,
    te = r.filter((e) => e.protocol !== `other`).length,
    N = b[`2xx`] + b[`3xx`] + b[`4xx`] + b[`5xx`] + b.other,
    P = (e) => (N ? (e / N) * 100 : 0);
  return M(d, {
    children: [
      M(j, {
        class: `card-b stack`,
        style: { gap: `6px`, padding: `8px var(--pad)` },
        children: [
          M(`div`, {
            class: `row`,
            children: [
              M(`span`, { class: `flabel`, children: `Тип` }),
              M(v, {
                value: t.type,
                onChange: (e) => E({ type: e }),
                options: [
                  { id: `all`, label: `Все`, count: r.length },
                  { id: `internal`, label: `Внутренние`, count: y.internal },
                  { id: `external`, label: `Внешние`, count: y.external },
                ],
              }),
            ],
          }),
          M(`div`, {
            class: `row`,
            children: [
              M(`span`, { class: `flabel`, children: `Протокол` }),
              M(v, {
                value: t.proto,
                onChange: (e) => E({ proto: e }),
                options: [
                  { id: `all`, label: `Все` },
                  { id: `https`, label: `https`, count: y.https },
                  { id: `http`, label: `http`, count: y.http },
                  { id: `other`, label: `Другой`, count: y.pother },
                ],
              }),
            ],
          }),
          M(`div`, {
            class: `row`,
            children: [
              M(`span`, { class: `flabel`, children: `rel` }),
              M(v, {
                value: t.rel,
                onChange: (e) => E({ rel: e }),
                options: [
                  { id: `all`, label: `Все` },
                  { id: `follow`, label: `follow`, count: y.follow },
                  { id: `nofollow`, label: `nofollow`, count: y.nofollow },
                  { id: `other`, label: `Другой`, count: y.rother },
                ],
              }),
            ],
          }),
          A &&
            M(`div`, {
              class: `row`,
              children: [
                M(`span`, { class: `flabel`, children: `Статус` }),
                M(v, {
                  value: t.status,
                  onChange: (e) => E({ status: e }),
                  options: [
                    { id: `all`, label: `Все` },
                    { id: `2xx`, label: `2xx`, count: b[`2xx`] },
                    { id: `3xx`, label: `3xx`, count: b[`3xx`] },
                    { id: `4xx`, label: `4xx`, count: b[`4xx`] },
                    { id: `5xx`, label: `5xx`, count: b[`5xx`] },
                    { id: `other`, label: `Другой`, count: b.other },
                  ],
                }),
              ],
            }),
        ],
      }),
      M(`div`, {
        class: `row`,
        children: [
          s
            ? M(`button`, {
                class: `btn primary`,
                onClick: () => void T(),
                children: [
                  M(w, { name: `x` }),
                  `Остановить `,
                  p.done,
                  `/`,
                  p.total,
                ],
              })
            : A
              ? M(`button`, {
                  class: `btn`,
                  onClick: () => void C(),
                  children: [M(w, { name: `refresh-cw` }), `Проверить заново`],
                })
              : M(`button`, {
                  class: `btn primary`,
                  disabled: te === 0,
                  onClick: () => void C(),
                  children: [M(w, { name: `play` }), `Проверить`],
                }),
          M(`span`, { class: `muted`, children: `с задержкой` }),
          M(`input`, {
            class: `input`,
            type: `number`,
            min: 0,
            step: 50,
            value: t.delay,
            "aria-label": `Задержка между запросами, мс`,
            onInput: (e) => n({ ...t, delay: Number(e.target.value) || 0 }),
          }),
          M(`span`, { class: `muted`, children: `мс` }),
          M(_, {}),
          M(`button`, {
            class: `btn`,
            disabled: S.length === 0,
            onClick: k,
            children: [M(w, { name: `download` }), `Экспорт CSV`],
          }),
          M(`button`, {
            class: `btn`,
            disabled: S.length === 0,
            title: `Скопировать все видимые URL (с учётом фильтра)`,
            onClick: () =>
              void x(
                S.map((e) => e.href).join(`
`),
                `Скопировано ссылок: ${S.length}`,
              ),
            children: [M(w, { name: `copy` }), `Копировать`],
          }),
          M(`button`, {
            class: `btn ghost`,
            onClick: D,
            children: `Сбросить фильтр`,
          }),
        ],
      }),
      M(j, {
        class: `tbl-card`,
        children: [
          M(`div`, {
            class: `tscroll`,
            children: M(`table`, {
              class: `table`,
              children: [
                M(`colgroup`, {
                  children: [
                    M(`col`, { style: `width:30%` }),
                    M(`col`, {}),
                    M(`col`, { style: `width:96px` }),
                    M(`col`, { style: `width:60px` }),
                    M(`col`, { style: `width:28px` }),
                  ],
                }),
                M(`thead`, {
                  children: M(`tr`, {
                    children: [
                      M(`th`, { children: `Анкор` }),
                      M(`th`, { children: `Href` }),
                      M(`th`, { children: `Rel` }),
                      M(`th`, { children: `Код` }),
                      M(`th`, {}),
                    ],
                  }),
                }),
                M(`tbody`, {
                  children: [
                    S.slice(0, t.limit).map((e, t) => {
                      let n = O(e);
                      return M(
                        `tr`,
                        {
                          children: [
                            M(`td`, {
                              title: e.anchor,
                              children: e.imageOnly
                                ? M(`span`, {
                                    class: `faint`,
                                    children: e.anchor,
                                  })
                                : e.anchor ||
                                  M(`span`, { class: `faint`, children: `—` }),
                            }),
                            M(`td`, {
                              class: `u`,
                              title: e.href,
                              children: e.shortHref,
                            }),
                            M(`td`, { class: `m`, children: wt(e) }),
                            M(`td`, {
                              children:
                                e.protocol === `other`
                                  ? M(`span`, { class: `code`, children: `—` })
                                  : n
                                    ? M(ee, { code: n.code, label: n.label })
                                    : M(`span`, {
                                        class: `code`,
                                        children: `—`,
                                      }),
                            }),
                            M(`td`, {
                              class: `cp-cell`,
                              children: M(h, {
                                text: e.href,
                                message: `URL скопирован`,
                                title: `Скопировать URL`,
                                disabled: !e.href,
                              }),
                            }),
                          ],
                        },
                        t,
                      );
                    }),
                    S.length === 0 &&
                      M(`tr`, {
                        children: M(`td`, {
                          colSpan: 5,
                          class: `faint`,
                          style: { textAlign: `center`, height: `60px` },
                          children: r.length
                            ? `Нет ссылок под выбранный фильтр`
                            : `На странице нет ссылок`,
                        }),
                      }),
                  ],
                }),
              ],
            }),
          }),
          M(`div`, {
            class: `tbl-foot`,
            children: [
              A
                ? M(d, {
                    children: [
                      M(`span`, {
                        class: `statbar`,
                        children: [
                          M(`i`, {
                            style: {
                              width: `${P(b[`2xx`])}%`,
                              background: `var(--ok)`,
                            },
                          }),
                          M(`i`, {
                            style: {
                              width: `${P(b[`3xx`])}%`,
                              background: `var(--warn)`,
                            },
                          }),
                          M(`i`, {
                            style: {
                              width: `${P(b[`4xx`])}%`,
                              background: `var(--err)`,
                            },
                          }),
                          M(`i`, {
                            style: {
                              width: `${P(b[`5xx`])}%`,
                              background: `var(--crit)`,
                            },
                          }),
                          M(`i`, {
                            style: {
                              width: `${P(b.other)}%`,
                              background: `var(--faint)`,
                            },
                          }),
                        ],
                      }),
                      M(`span`, { children: [`Проверено `, N, ` из `, te] }),
                      M(_, {}),
                      M(`span`, {
                        children: [
                          `2xx `,
                          b[`2xx`],
                          ` · 3xx `,
                          b[`3xx`],
                          ` · 4xx `,
                          b[`4xx`],
                          b[`5xx`] ? ` · 5xx ${b[`5xx`]}` : ``,
                          ` · другой `,
                          b.other,
                        ],
                      }),
                    ],
                  })
                : M(d, {
                    children: [
                      M(`span`, {
                        children: `Статусы не проверялись · ссылки собраны после выполнения JS`,
                      }),
                      M(_, {}),
                    ],
                  }),
              S.length > t.limit
                ? M(`button`, {
                    class: `btn ghost`,
                    style: { height: `22px` },
                    onClick: () => n({ ...t, limit: t.limit + 300 }),
                    children: `Показать ещё`,
                  })
                : null,
              M(`span`, {
                children: [
                  `Показано `,
                  Math.min(S.length, t.limit),
                  S.length > t.limit ? ` из ${S.length}` : ``,
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Et = {
  filter: `all`,
  sort: `weight`,
  dir: `desc`,
  weights: {},
  limit: 300,
};
function Dt({ src: e }) {
  let [t, n] = a(!e);
  return t
    ? M(`span`, { class: `thumb bad`, style: { display: `block` } })
    : M(`img`, {
        class: `thumb`,
        src: e,
        loading: `lazy`,
        decoding: `async`,
        alt: ``,
        onError: () => n(!0),
      });
}
function Ot({ ctx: e, ui: t, setUi: n }) {
  let r = e.a.page?.images ?? [],
    o = e.a.tabUrl,
    s = u(t);
  s.current = t;
  let [l, m] = a(!1),
    g = (e) => (e.src ? (e.weight ?? t.weights[e.src] ?? null) : null);
  c(() => {
    let e = Array.from(
      new Set(
        r
          .filter(
            (e) => e.src && e.weight === null && !(e.src in s.current.weights),
          )
          .map((e) => e.src),
      ),
    );
    if (!e.length) return;
    let t = !1;
    return (
      m(!0),
      (async () => {
        for (let r = 0; r < e.length && !t; r += 8) {
          let i = e.slice(r, r + 8),
            a = await f({ t: `imageWeights`, urls: i }).catch(() => ({}));
          if (t) return;
          n({ ...s.current, weights: { ...s.current.weights, ...a } });
        }
        m(!1);
      })(),
      () => {
        t = !0;
      }
    );
  }, [e.a.page]);
  let y = i(() => {
      let e = { missing: 0, empty: 0, filled: 0 };
      for (let t of r) e[t.altState]++;
      return e;
    }, [r]),
    b = i(() => {
      let e = r.filter((e) => t.filter === `all` || e.altState === t.filter),
        n = t.dir === `asc` ? 1 : -1,
        i = (e) => {
          switch (t.sort) {
            case `weight`:
              return g(e);
            case `size`:
              return e.width && e.height ? e.width * e.height : null;
            case `alt`:
              return e.alt ? e.alt.toLowerCase() : null;
            case `title`:
              return e.title ? e.title.toLowerCase() : null;
            default:
              return e.src.toLowerCase() || null;
          }
        };
      return [...e].sort((e, t) => {
        let r = i(e),
          a = i(t);
        return r === null && a === null
          ? 0
          : r === null
            ? 1
            : a === null
              ? -1
              : typeof r == `string` || typeof a == `string`
                ? String(r).localeCompare(String(a), `ru`) * n
                : (r - a) * n;
      });
    }, [r, t]),
    ee = (e) =>
      n({
        ...t,
        sort: e,
        dir:
          t.sort === e
            ? t.dir === `asc`
              ? `desc`
              : `asc`
            : e === `weight` || e === `size`
              ? `desc`
              : `asc`,
        limit: 300,
      }),
    S = i(() => {
      let e = new Set(),
        t = 0;
      for (let n of r) {
        let r = g(n);
        n.src && !e.has(n.src) && r !== null && (e.add(n.src), (t += r));
      }
      return t;
    }, [r, t.weights]),
    C = (e, n, r = !1) =>
      M(`th`, {
        class: `sortable ${r ? `r` : ``} ${t.sort === e ? `sorted` : ``}`,
        onClick: () => ee(e),
        children: [
          n,
          t.sort === e &&
            M(w, { name: t.dir === `asc` ? `chevron-up` : `chevron-down` }),
        ],
      }),
    T = i(() => {
      let e = [],
        t = new Set();
      for (let n of b) n.src && !t.has(n.src) && (t.add(n.src), e.push(n.src));
      return e;
    }, [b]);
  return M(d, {
    children: [
      M(`div`, {
        class: `row`,
        children: [
          M(v, {
            value: t.filter,
            onChange: (e) => n({ ...t, filter: e, limit: 300 }),
            options: [
              { id: `all`, label: `Все изображения`, count: r.length },
              { id: `empty`, label: `Пустой alt`, count: y.empty },
              { id: `missing`, label: `Отсутствует alt`, count: y.missing },
              { id: `filled`, label: `Заполнен alt`, count: y.filled },
            ],
          }),
          M(_, {}),
          M(`button`, {
            class: `btn`,
            disabled: T.length === 0,
            title: `Скопировать все видимые URL изображений (с учётом фильтра)`,
            onClick: () =>
              void x(
                T.join(`
`),
                `Скопировано адресов: ${T.length}`,
              ),
            children: [M(w, { name: `copy` }), `Копировать`],
          }),
          M(`button`, {
            class: `btn ghost`,
            onClick: () => n({ ...t, filter: `all` }),
            children: `Сбросить фильтр`,
          }),
        ],
      }),
      M(j, {
        class: `tbl-card`,
        children: [
          M(`div`, {
            class: `tscroll`,
            children: M(`table`, {
              class: `table`,
              children: [
                M(`colgroup`, {
                  children: [
                    M(`col`, { style: `width:48px` }),
                    M(`col`, { style: `width:22%` }),
                    M(`col`, {}),
                    M(`col`, { style: `width:96px` }),
                    M(`col`, { style: `width:76px` }),
                    M(`col`, { style: `width:68px` }),
                    M(`col`, { style: `width:28px` }),
                  ],
                }),
                M(`thead`, {
                  children: M(`tr`, {
                    children: [
                      M(`th`, {}),
                      ` `,
                      C(`alt`, `Alt`),
                      ` `,
                      C(`src`, `Src`),
                      ` `,
                      C(`title`, `Title`),
                      ` `,
                      C(`size`, `Размер`),
                      ` `,
                      C(`weight`, `Вес`, !0),
                      M(`th`, {}),
                    ],
                  }),
                }),
                M(`tbody`, {
                  children: [
                    b.slice(0, t.limit).map((e, t) => {
                      let n = g(e);
                      return M(
                        `tr`,
                        {
                          children: [
                            M(`td`, { children: M(Dt, { src: e.src }) }),
                            M(`td`, {
                              title: e.alt ?? ``,
                              children:
                                e.altState === `missing`
                                  ? M(k, {
                                      kind: `err`,
                                      children: `Отсутствует`,
                                    })
                                  : e.altState === `empty`
                                    ? M(k, { kind: `warn`, children: `Пустой` })
                                    : e.alt,
                            }),
                            M(`td`, {
                              class: e.src ? `u` : `faint`,
                              title: e.src,
                              children: e.src
                                ? e.src.startsWith(`data:`)
                                  ? `${e.src.slice(0, 40)}…`
                                  : p(e.src, o)
                                : `Ссылка пустая или не обнаружена`,
                            }),
                            M(`td`, {
                              class: e.title ? `` : `faint`,
                              title: e.title ?? ``,
                              children: e.title ?? `Отсутствует`,
                            }),
                            M(`td`, {
                              class: `m ${e.width ? `` : `faint`}`,
                              children:
                                e.width && e.height
                                  ? `${e.width}×${e.height}`
                                  : `—`,
                            }),
                            M(`td`, {
                              class: `w ${n === null ? `faint` : ``}`,
                              children: n === null && l && e.src ? `…` : De(n),
                            }),
                            M(`td`, {
                              class: `cp-cell`,
                              children: M(h, {
                                text: e.src,
                                message: `URL скопирован`,
                                title: `Скопировать URL`,
                                disabled: !e.src,
                              }),
                            }),
                          ],
                        },
                        t,
                      );
                    }),
                    b.length === 0 &&
                      M(`tr`, {
                        children: M(`td`, {
                          colSpan: 7,
                          class: `faint`,
                          style: { textAlign: `center`, height: `60px` },
                          children: r.length
                            ? `Нет изображений под выбранный фильтр`
                            : `На странице нет изображений`,
                        }),
                      }),
                  ],
                }),
              ],
            }),
          }),
          M(`div`, {
            class: `tbl-foot`,
            children: [
              M(`span`, {
                children: [
                  `Пустой alt `,
                  y.empty,
                  ` · без alt `,
                  y.missing,
                  ` · заполнен `,
                  y.filled,
                ],
              }),
              M(_, {}),
              M(`span`, { children: [`Вес всех: `, l ? `…` : De(S)] }),
              b.length > t.limit &&
                M(`button`, {
                  class: `btn ghost`,
                  style: { height: `22px` },
                  onClick: () => n({ ...t, limit: t.limit + 300 }),
                  children: `Показать ещё`,
                }),
              M(`span`, {
                children: [`Показано `, Math.min(b.length, t.limit)],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function kt({ title: e, rows: t, emptyTitle: n }) {
  return t.length === 0
    ? M(j, {
        children: M(`div`, {
          class: `kv`,
          style: { gridTemplateColumns: `150px 1fr` },
          children: [
            M(`div`, {
              class: `k`,
              style: {
                fontFamily: `var(--font)`,
                fontSize: `var(--fs-xs)`,
                textTransform: `uppercase`,
                letterSpacing: `.08em`,
                fontWeight: 600,
              },
              children: n,
            }),
            M(`div`, { class: `faint`, children: `Отсутствует` }),
          ],
        }),
      })
    : M(j, {
        children: [
          M(E, {
            title: e,
            children: [
              M(`span`, { class: `x`, children: [`· `, t.length] }),
              M(_, {}),
              M(h, {
                text: t.map(([e, t]) => `${e}: ${t}`).join(`
`),
                message: `${e} скопирована`,
                title: `Скопировать всё`,
              }),
            ],
          }),
          t.map(([e, t], n) =>
            M(
              `div`,
              {
                class: `kv`,
                style: { gridTemplateColumns: `110px minmax(0,1fr) 0` },
                children: [
                  M(`div`, { class: `k`, children: e }),
                  M(`div`, {
                    class: /^https?:\/\//.test(t)
                      ? `mono lnk`
                      : e.endsWith(`:card`) || e.endsWith(`:type`)
                        ? `mono`
                        : ``,
                    children: t,
                  }),
                  M(`span`, {}),
                ],
              },
              `${e}${n}`,
            ),
          ),
        ],
      });
}
function At({ items: e }) {
  let [t, n] = a(null);
  return M(j, {
    children: [
      M(E, {
        title: `JSON-LD`,
        children: M(`span`, { class: `x`, children: [`· `, e.length] }),
      }),
      e.map((e, r) =>
        M(
          `div`,
          {
            children: [
              M(`div`, {
                class: `lrow act`,
                style: { minHeight: `32px` },
                onClick: () => n(t === r ? null : r),
                children: [
                  M(`div`, {
                    class: `chips`,
                    children: e.types.length
                      ? e.types.map((e) =>
                          M(k, { kind: `acc`, children: e }, e),
                        )
                      : M(k, { children: `без @type` }),
                  }),
                  M(`div`, {
                    class: `grow ell`,
                    children:
                      e.name ??
                      M(`span`, { class: `faint`, children: `без названия` }),
                  }),
                  M(w, { name: t === r ? `chevron-up` : `chevron-down` }),
                ],
              }),
              t === r && M(`pre`, { class: `json`, children: e.json }),
            ],
          },
          r,
        ),
      ),
    ],
  });
}
function jt({ ctx: e }) {
  let { page: t, tabUrl: n } = e.a,
    r = I(n, t?.title ?? null);
  return M(d, {
    children: [
      M(j, {
        children: [
          M(`a`, {
            class: `lrow act`,
            href: fe(r),
            target: `_blank`,
            rel: `noopener noreferrer`,
            children: [
              M(A, { kind: `g`, title: `Google` }),
              M(`div`, {
                class: `grow`,
                children: [
                  M(`div`, {
                    class: `t`,
                    children: `Проверка расширенных результатов Google Rich Results`,
                  }),
                  M(`div`, {
                    class: `hint`,
                    children: `search.google.com/test/rich-results`,
                  }),
                ],
              }),
              M(w, { name: `external-link`, class: `ext` }),
            ],
          }),
          M(`a`, {
            class: `lrow act`,
            href: pe(r),
            target: `_blank`,
            rel: `noopener noreferrer`,
            children: [
              M(w, { name: `code-xml` }),
              M(`div`, {
                class: `grow`,
                children: [
                  M(`div`, {
                    class: `t`,
                    children: `Проверить страницу в валидаторе разметки schema.org`,
                  }),
                  M(`div`, { class: `hint`, children: `validator.schema.org` }),
                ],
              }),
              M(w, { name: `external-link`, class: `ext` }),
            ],
          }),
        ],
      }),
      M(kt, {
        title: `Разметка Open Graph`,
        emptyTitle: `Разметка Open Graph`,
        rows: t?.og ?? [],
      }),
      M(kt, {
        title: `Разметка Twitter`,
        emptyTitle: `Разметка Twitter`,
        rows: t?.twitter ?? [],
      }),
      t && t.jsonld.length > 0 && M(At, { items: t.jsonld }),
      t &&
        t.microdata.length > 0 &&
        M(j, {
          children: [
            M(E, {
              title: `Microdata`,
              children: M(`span`, {
                class: `x`,
                children: [`· `, t.microdata.length],
              }),
            }),
            t.microdata.map((e, t) =>
              M(
                `div`,
                {
                  class: `kv`,
                  style: { gridTemplateColumns: `110px minmax(0,1fr) 0` },
                  children: [
                    M(`div`, {
                      class: `k`,
                      children: e.types.join(`, `) || `itemscope`,
                    }),
                    M(`div`, {
                      children: [
                        e.name && M(`div`, { children: e.name }),
                        M(`div`, {
                          class: `mono muted`,
                          style: { overflowWrap: `anywhere` },
                          children: Object.entries(e.props)
                            .slice(0, 8)
                            .map(
                              ([e, t]) =>
                                `${e}: ${Array.isArray(t) ? t.join(`, `) : t}`,
                            )
                            .join(` · `),
                        }),
                      ],
                    }),
                    M(`span`, {}),
                  ],
                },
                t,
              ),
            ),
          ],
        }),
    ],
  });
}
function Mt({ tool: e, url: t }) {
  return M(`a`, {
    class: `lrow act ${e.popular ? `popular` : ``}`,
    href: t,
    target: `_blank`,
    rel: `noopener noreferrer`,
    children: [
      M(w, { name: e.icon }),
      M(`div`, {
        class: `grow`,
        children: [
          M(`div`, { class: `t`, children: e.title }),
          M(`div`, { class: `hint`, children: e.host }),
        ],
      }),
      M(w, { name: `external-link`, class: `ext` }),
    ],
  });
}
function Nt(e) {
  return [...e].sort((e, t) => Number(!!t.popular) - Number(!!e.popular));
}
function Pt({ ctx: e }) {
  let t = I(e.a.tabUrl, e.a.page?.title ?? null),
    n = Nt(le),
    r = Nt(ue);
  return M(d, {
    children: [
      M(te, {
        children: `Это внешние сервисы. Адрес страницы передаётся сервису только при вашем клике, в новой вкладке. Само расширение никуда данные не отправляет.`,
      }),
      M(`div`, {
        class: `ov`,
        style: { flex: `1 0 auto` },
        children: [
          M(`div`, {
            class: `stack`,
            children: M(j, {
              children: [
                M(E, { title: `Сайт и домен` }),
                n.map((e) => M(Mt, { tool: e, url: e.url(t) }, e.id)),
              ],
            }),
          }),
          M(`div`, {
            class: `stack`,
            children: M(j, {
              children: [
                M(E, { title: `Страница` }),
                r.map((e) => M(Mt, { tool: e, url: e.url(t) }, e.id)),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
var Ft = [
  { id: `overview`, icon: `gauge`, label: `Обзор`, title: `Обзор` },
  { id: `search`, icon: `search`, label: `Поиск`, title: `Поиск` },
  { id: `page`, icon: `file-text`, label: `Страница`, title: `Страница` },
  { id: `links`, icon: `link`, label: `Ссылки`, title: `Ссылки` },
  { id: `images`, icon: `image`, label: `Изобр.`, title: `Изображения` },
  { id: `markup`, icon: `braces`, label: `Разметка`, title: `Микроразметка` },
  { id: `tools`, icon: `wrench`, label: `Инстр.`, title: `Инструменты` },
];
function It({ domain: e, service: t, setService: n }) {
  let [r, i] = a(!1),
    o = m(r, () => i(!1)),
    s = (t) => {
      window.open(z[t].url(e), `_blank`, `noopener`);
    };
  return M(`div`, {
    class: `domain-lookup`,
    ref: o,
    children: [
      M(`span`, {
        class: `splt splt-top ${r ? `open` : ``}`,
        children: [
          M(`span`, {
            title: `Открыть ${z[t].label} для ${e}`,
            onClick: () => s(t),
            children: z[t].label,
          }),
          M(`span`, {
            title: `RDAP или Whois`,
            onClick: () => i(!r),
            children: M(w, { name: `chevron-down` }),
          }),
        ],
      }),
      r &&
        M(`div`, {
          class: `menu menu-top`,
          children: [
            Object.keys(z).map((e) =>
              M(
                `div`,
                {
                  class: `mi ${t === e ? `on` : ``}`,
                  onClick: () => {
                    (n(e), i(!1), s(e));
                  },
                  children: [
                    t === e
                      ? M(w, { name: `check`, class: `ok` })
                      : M(`span`, {}),
                    M(`div`, {
                      children: [
                        M(`div`, { class: `t`, children: z[e].label }),
                        M(`small`, { children: z[e].host }),
                      ],
                    }),
                    M(w, { name: `external-link`, class: `ext` }),
                  ],
                },
                e,
              ),
            ),
            M(`div`, {
              class: `mf`,
              children: `Откроется в новой вкладке. Сервису передаётся только домен. Выбранный вариант станет основным для кнопки.`,
            }),
          ],
        }),
    ],
  });
}
function Lt({ info: e }) {
  let [t, n] = a(!1),
    [r, i] = a(!1),
    [o, s] = a(null),
    l = m(t, () => n(!1));
  c(() => {
    (i(!1), s(null));
  }, [e.href]);
  let u = ae(e, o),
    d = async () => {
      (await oe(e.href, re(e)))
        ? b(`Фавикон скачан`)
        : b(`Не удалось скачать фавикон`);
    };
  return M(`div`, {
    class: `fico-wrap ${t ? `open` : ``}`,
    ref: l,
    children: [
      M(`button`, {
        type: `button`,
        class: `fico-btn`,
        title: `Фавикон сайта`,
        onClick: () => n(!t),
        children: [
          r
            ? M(`span`, { class: `fico fico-16 fico-ph` })
            : M(`img`, {
                class: `fico fico-16`,
                src: e.href,
                alt: ``,
                width: 16,
                height: 16,
                onError: () => i(!0),
                onLoad: (e) => {
                  let t = e.currentTarget;
                  t.naturalWidth > 0 &&
                    s({ w: t.naturalWidth, h: t.naturalHeight });
                },
              }),
          M(`span`, {
            class: `fico-chev`,
            children: M(w, { name: `chevron-down` }),
          }),
        ],
      }),
      t &&
        M(`div`, {
          class: `fico-pop`,
          children: [
            M(`div`, {
              class: `fico-pop-h`,
              children: [
                r
                  ? M(`span`, { class: `fico fico-32 fico-ph` })
                  : M(`img`, {
                      class: `fico fico-32`,
                      src: e.href,
                      alt: ``,
                      width: 32,
                      height: 32,
                      onError: () => i(!0),
                      onLoad: (e) => {
                        let t = e.currentTarget;
                        t.naturalWidth > 0 &&
                          s({ w: t.naturalWidth, h: t.naturalHeight });
                      },
                    }),
                M(`div`, {
                  class: `grow`,
                  children: [
                    M(`div`, { class: `t`, children: `Фавикон сайта` }),
                    M(`div`, { class: `h`, children: u }),
                  ],
                }),
              ],
            }),
            M(`div`, {
              class: `fico-pop-a`,
              children: [
                M(`button`, {
                  type: `button`,
                  class: `btn`,
                  onClick: () => void x(e.href, `URL фавикона скопирован`),
                  children: [M(w, { name: `copy` }), `Копировать URL`],
                }),
                M(`button`, {
                  type: `button`,
                  class: `btn primary`,
                  onClick: () => void d(),
                  children: [M(w, { name: `download` }), `Скачать`],
                }),
              ],
            }),
            M(`div`, {
              class: `fico-pop-u mono lnk`,
              title: e.href,
              children: e.href,
            }),
          ],
        }),
    ],
  });
}
function Rt({ a: e, service: t, setService: n }) {
  let { host: i } = r(e.tabUrl || ``),
    a = ge(e.tabUrl || e.page?.url || ``),
    o = e.status === `unavailable` ? null : (e.page?.favicon ?? null),
    s = e.nav,
    c = s ? l(s) : null,
    u = s?.status ?? null,
    f = (e) => {
      let t = C(e);
      return t === `neutral` ? `` : t;
    },
    p =
      e.status === `unavailable`
        ? `—`
        : s === void 0
          ? `…`
          : s === null
            ? `—`
            : s.status === null
              ? `ERR`
              : String(s.status);
  return M(`header`, {
    class: `top`,
    children: M(`div`, {
      class: `url`,
      children: [
        a && e.status !== `unavailable`
          ? M(It, { domain: a, service: t, setService: n })
          : null,
        o
          ? M(Lt, { info: o })
          : !a || e.status === `unavailable`
            ? M(`span`, { class: `fav` })
            : null,
        M(`span`, {
          class: `host`,
          title: e.tabUrl || void 0,
          children: i || e.tabUrl || `—`,
        }),
        c &&
          M(d, {
            children: [
              M(`span`, {
                class: `code ${f(s?.hops[0]?.status ?? null)}`,
                children: c,
              }),
              M(`span`, { class: `arr`, children: `→` }),
            ],
          }),
        M(`span`, {
          class: `code ${s?.status === null ? `err` : f(u)}`,
          children: p,
        }),
      ],
    }),
  });
}
function zt() {
  let { a: e, setHighlight: t, setJs: n } = P(),
    [r, i, o] = g(),
    s = new URLSearchParams(location.search).get(`screen`) ?? `overview`,
    [l, u] = a(s),
    [d, f] = a(null),
    [p, m] = a(St),
    [h, _] = a(Et),
    [v, y] = a(new URLSearchParams(location.search).get(`stats`) === `1`);
  c(() => {
    document.documentElement.dataset.mode = r.theme;
  }, [r.theme]);
  let b = e.status === `unavailable`,
    x = {
      a: e,
      settings: r,
      setSettings: i,
      go: (e) => {
        (u(e), f(null));
      },
      openHeadings: (e) => f({ level: e }),
      sheet: d,
    },
    ee = e.page?.headings ?? [],
    S = `content ${[`overview`, `search`, `page`, `markup`, `tools`, `settings`].includes(l) ? `scroll` : ``}`;
  if (!o) return M(`div`, { class: `app` });
  let C;
  return (
    (C =
      l === `settings`
        ? M(ne, { settings: r, set: i })
        : b
          ? M(D, {
              icon: `ban`,
              title: `Эту страницу нельзя проанализировать`,
              action: M(`button`, {
                class: `btn`,
                onClick: () => u(`settings`),
                children: `Открыть настройки`,
              }),
              children: `Chrome не даёт расширениям работать на служебных страницах (chrome://, настройки, Интернет-магазин Chrome) и на локальных файлах без разрешения.`,
            })
          : l === `overview`
            ? M(Ue, { ctx: x })
            : l === `search`
              ? M(We, { ctx: x })
              : l === `page`
                ? M(xt, {
                    ctx: x,
                    settings: r,
                    setHighlight: t,
                    setJs: n,
                    statsOpen: v,
                    setStatsOpen: y,
                  })
                : l === `links`
                  ? M(Tt, { ctx: x, ui: p, setUi: m })
                  : l === `images`
                    ? M(Ot, { ctx: x, ui: h, setUi: _ })
                    : M(l === `markup` ? jt : Pt, { ctx: x })),
    M(`div`, {
      class: `app ${b ? `is-disabled` : ``}`,
      children: [
        M(`nav`, {
          class: `rail`,
          children: [
            M(`span`, {
              class: `logo`,
              title: `SEO Lupa`,
              children: M(w, { name: `search` }),
            }),
            Ft.map((e) =>
              M(
                `button`,
                {
                  class: `tab ${l === e.id ? `active` : ``}`,
                  title: e.title,
                  onClick: () => x.go(e.id),
                  children: [
                    M(w, { name: e.icon }),
                    M(`span`, { class: `tl`, children: e.label }),
                  ],
                },
                e.id,
              ),
            ),
            M(`button`, {
              class: `tab tab-settings ${l === `settings` ? `active` : ``}`,
              title: `Настройки`,
              onClick: () => x.go(`settings`),
              children: [
                M(w, { name: `settings` }),
                M(`span`, { class: `tl`, children: `Настройки` }),
              ],
            }),
          ],
        }),
        M(Rt, {
          a: e,
          service: r.ipService,
          setService: (e) => i({ ipService: e }),
        }),
        M(`main`, { class: S, children: C }),
        d &&
          !b &&
          l === `overview` &&
          M(ve, { headings: ee, level: d.level, onClose: () => f(null) }),
        M(T, {}),
      ],
    })
  );
}
o(M(zt, {}), document.getElementById(`root`));
