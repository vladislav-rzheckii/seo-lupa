(function () {
  function e(e) {
    return e == null ? [] : Array.isArray(e) ? e : [e];
  }
  function t(t) {
    return e(t[`@type`]).filter((e) => typeof e == `string`);
  }
  function n(e) {
    for (let t of [`name`, `headline`, `title`, `@id`]) {
      let n = e[t];
      if (typeof n == `string` && n.trim()) return n.trim();
    }
    return null;
  }
  function r(e, n) {
    if (Array.isArray(e)) for (let t of e) r(t, n);
    else if (e && typeof e == `object`) {
      let i = e;
      if (Array.isArray(i[`@graph`])) {
        r(i[`@graph`], n);
        let e = { ...i };
        (delete e[`@graph`], t(e).length && n.push(e));
        return;
      }
      n.push(i);
    }
  }
  function i(e) {
    let i = [];
    return (
      e
        .querySelectorAll(`script[type="application/ld+json" i]`)
        .forEach((e) => {
          let a = (e.textContent || ``).trim();
          if (!a) return;
          let o;
          try {
            o = JSON.parse(a);
          } catch {
            i.push({
              types: [`Ошибка JSON`],
              name: null,
              json: a.slice(0, 4e3),
            });
            return;
          }
          let s = [];
          r(o, s);
          for (let e of s)
            i.push({
              types: t(e),
              name: n(e),
              json: JSON.stringify(e, null, 2).slice(0, 6e3),
            });
        }),
      i
    );
  }
  function a(e) {
    return (e.getAttribute(`itemtype`) || ``)
      .split(/\s+/)
      .filter(Boolean)
      .map((e) =>
        e.replace(/^https?:\/\/schema\.org\//i, ``).replace(/^.*[/#]/, ``),
      );
  }
  function o(e) {
    let t = e.tagName.toLowerCase();
    return e.hasAttribute(`content`) || t === `meta`
      ? e.getAttribute(`content`) || ``
      : t === `a` || t === `link` || t === `area`
        ? e.getAttribute(`href`) || ``
        : t === `img` ||
            t === `source` ||
            t === `iframe` ||
            t === `audio` ||
            t === `video`
          ? e.getAttribute(`src`) || ``
          : t === `time`
            ? e.getAttribute(`datetime`) || (e.textContent || ``).trim()
            : t === `data` || t === `meter`
              ? e.getAttribute(`value`) || (e.textContent || ``).trim()
              : (e.textContent || ``).replace(/\s+/g, ` `).trim();
  }
  function s(t) {
    let n = {},
      r = (t) => {
        for (let i of Array.from(t.children)) {
          let t = (i.getAttribute(`itemprop`) || ``)
              .split(/\s+/)
              .filter(Boolean),
            s = i.hasAttribute(`itemscope`);
          for (let r of t) {
            let t = s ? `{${a(i).join(`, `) || `Item`}}` : o(i).slice(0, 300),
              c = n[r];
            c === void 0 ? (n[r] = t) : (n[r] = [...e(c), t]);
          }
          s || r(i);
        }
      };
    return (r(t), n);
  }
  function c(e) {
    let t = [];
    return (
      e.querySelectorAll(`[itemscope]`).forEach((e) => {
        let n = s(e),
          r = n.name ?? n.headline,
          i = Array.isArray(r) ? (r[0] ?? null) : (r ?? null);
        t.push({ types: a(e), name: i || null, props: n });
      }),
      t
    );
  }
  function l(e, t) {
    try {
      return new URL(e, t);
    } catch {
      return null;
    }
  }
  function u(e) {
    return e.replace(/^www\./i, ``);
  }
  function d(e, t) {
    return u(e.toLowerCase()) === u(t.toLowerCase());
  }
  function ee(e, t) {
    let n = l(e),
      r = l(t);
    return !n || !r
      ? e
      : n.origin === r.origin
        ? n.pathname + n.search + n.hash
        : e;
  }
  var f = (e) => (e || ``).replace(/\s+/g, ` `).trim();
  function p(e, t) {
    let n = e.querySelector(t);
    return n ? n.getAttribute(`content`) : null;
  }
  function m(e) {
    return Array.from(e.querySelectorAll(`h1,h2,h3,h4,h5,h6`)).map((e) => ({
      level: Number(e.tagName[1]),
      text: f(e.textContent),
    }));
  }
  function h(e) {
    return e
      ? e.protocol === `https:`
        ? `https`
        : e.protocol === `http:`
          ? `http`
          : `other`
      : `other`;
  }
  var g = new Set([`noopener`, `noreferrer`, `opener`, `external`, `nofollow`]);
  function _(e) {
    let t = e.toLowerCase().split(/\s+/).filter(Boolean);
    return t.includes(`nofollow`)
      ? `nofollow`
      : t.some((e) => !g.has(e))
        ? `other`
        : `follow`;
  }
  function v(e, t) {
    let n = l(t),
      r = [];
    return (
      e.querySelectorAll(`a[href]`).forEach((e) => {
        let i = e.getAttribute(`href`) || ``,
          a = l(i, t),
          o = f(e.textContent),
          s = e.querySelector(`img`),
          c = !o && !!s,
          u = c
            ? `[img] ${f(s?.getAttribute(`alt`)) || f(s?.getAttribute(`title`)) || ``}`.trim()
            : o ||
              f(e.getAttribute(`title`)) ||
              f(e.getAttribute(`aria-label`)),
          p = f(e.getAttribute(`rel`)),
          m = a ? a.href : i,
          g = h(a),
          v = !!(a && n && g !== `other` && d(a.hostname, n.hostname));
        r.push({
          anchor: u,
          href: m,
          shortHref: ee(m, t),
          rel: p,
          type:
            v || (g === `other` && i.startsWith(`#`)) ? `internal` : `external`,
          protocol: g,
          relKind: _(p),
          imageOnly: c,
        });
      }),
      r
    );
  }
  function y(e) {
    return e === null ? `missing` : e.trim() === `` ? `empty` : `filled`;
  }
  function b(e, t, n = {}) {
    return Array.from(e.querySelectorAll(`img`)).map((e) => {
      let r = e,
        i = r.currentSrc || r.getAttribute(`src`) || ``,
        a = i.startsWith(`data:`) ? i : l(i, t)?.href || ``,
        o = r.getAttribute(`alt`),
        s = a && n[a] && n[a] > 0 ? n[a] : null;
      return {
        src: a,
        alt: o,
        altState: y(o),
        title: r.getAttribute(`title`) || null,
        width: r.naturalWidth || 0,
        height: r.naturalHeight || 0,
        weight: s,
      };
    });
  }
  function x(e, t) {
    let n = [];
    return (
      e.querySelectorAll(`link[rel~="alternate" i][hreflang]`).forEach((e) => {
        let r = f(e.getAttribute(`hreflang`)),
          i = l(e.getAttribute(`href`) || ``, t)?.href;
        r && i && n.push({ lang: r, href: i });
      }),
      n
    );
  }
  function S(e, t) {
    let n = [];
    return (
      e.querySelectorAll(`link[rel~="canonical" i]`).forEach((e) => {
        let r = e.getAttribute(`href`);
        r !== null && n.push(l(r, t)?.href || r);
      }),
      n
    );
  }
  function te(e) {
    if (!e || e.toLowerCase() === `any`) return 40;
    let t = 0;
    for (let n of e.toLowerCase().split(/\s+/)) {
      let e = /^(\d+)x(\d+)$/.exec(n);
      if (!e) continue;
      let r = Number(e[1]) * Number(e[2]),
        i = 1e3 - Math.abs(Math.sqrt(r) - 32) * 10 + Math.min(r, 256);
      i > t && (t = i);
    }
    return t;
  }
  function ne(e, t) {
    let n = l(t);
    if (!n || (n.protocol !== `http:` && n.protocol !== `https:`)) return null;
    let r = [];
    if (
      (e.querySelectorAll(`link[rel][href]`).forEach((e) => {
        let n = (e.getAttribute(`rel`) || ``).trim().toLowerCase();
        if (/\bmask-icon\b/.test(n)) return;
        let i = /\bapple-touch-icon(-precomposed)?\b/.test(n),
          a = /\bicon\b/.test(n) && !i;
        if (!a && !i) return;
        let o = l(e.getAttribute(`href`) || ``, t)?.href;
        if (!o || o.startsWith(`data:`)) return;
        let s = e.getAttribute(`type`),
          c = e.getAttribute(`sizes`),
          u = (a ? 1e4 : 1e3) + te(c);
        r.push({
          href: o,
          rel: i ? `apple-touch-icon` : `icon`,
          type: s,
          sizes: c,
          score: u,
        });
      }),
      r.sort((e, t) => t.score - e.score),
      r[0])
    ) {
      let { score: e, ...t } = r[0];
      return t;
    }
    return {
      href: new URL(`/favicon.ico`, n.origin).href,
      rel: `fallback`,
      type: null,
      sizes: null,
    };
  }
  function C(e, t, n) {
    let r = [];
    return (
      e.querySelectorAll(`meta`).forEach((e) => {
        for (let i of n) {
          let n = e.getAttribute(i);
          if (n && n.toLowerCase().startsWith(t)) {
            r.push([n, e.getAttribute(`content`) || ``]);
            break;
          }
        }
      }),
      r
    );
  }
  function re(e, t, n = {}) {
    let r = m(e),
      a = [];
    return (
      e.querySelectorAll(`meta[name]`).forEach((e) => {
        let t = (e.getAttribute(`name`) || ``).toLowerCase();
        [`robots`, `googlebot`, `yandex`, `yandexbot`, `bingbot`].includes(t) &&
          a.push({ name: t, content: e.getAttribute(`content`) || `` });
      }),
      {
        url: t,
        title: (e.title && e.title.trim()) || null,
        h1: r.filter((e) => e.level === 1).map((e) => e.text),
        description: p(e, `meta[name="description" i]`),
        keywords: p(e, `meta[name="keywords" i]`),
        lang: e.documentElement.getAttribute(`lang`) || null,
        canonicals: S(e, t),
        favicon: ne(e, t),
        robotsMeta: a,
        headings: r,
        links: v(e, t),
        images: b(e, t, n),
        hreflang: x(e, t),
        og: C(e, `og:`, [`property`, `name`]),
        twitter: C(e, `twitter:`, [`name`, `property`]),
        jsonld: i(e),
        microdata: c(e),
      }
    );
  }
  var ie = new Set([
    `SCRIPT`,
    `STYLE`,
    `NOSCRIPT`,
    `TEMPLATE`,
    `SVG`,
    `IFRAME`,
    `HEAD`,
  ]);
  function w(e, t) {
    let n = e.ownerDocument.createTreeWalker(e, 4),
      r = [];
    for (let i = n.nextNode(); i; i = n.nextNode()) {
      let n = !1;
      for (let r = i.parentElement; r; r = r.parentElement) {
        if (ie.has(r.tagName.toUpperCase()) || (t && r.tagName === `A`)) {
          n = !0;
          break;
        }
        if (r === e) break;
      }
      if (n) continue;
      let a = f(i.nodeValue);
      a && r.push(a);
    }
    return r.join(` `);
  }
  function T(e, t) {
    let n = e.body,
      r = [];
    n.querySelectorAll(`img[alt],[title]`).forEach((e) => {
      let t = e.tagName === `IMG` ? e.getAttribute(`alt`) : null,
        n = e.getAttribute(`title`);
      (t && r.push(t), n && r.push(n));
    });
    let i = l(t),
      a = [];
    n.querySelectorAll(`a[href]`).forEach((e) => {
      let n = e.getAttribute(`href`) || ``,
        r = l(n, t);
      if (
        !r ||
        !i ||
        !/^https?:$/.test(r.protocol) ||
        !d(r.hostname, i.hostname) ||
        n.startsWith(`#`)
      )
        return;
      let o = f(e.textContent);
      o && a.push(o);
    });
    let o = w(n, !1);
    return {
      body: o,
      bodyWithoutAnchors: w(n, !0),
      altTitle: [o, ...r].join(` `),
      internalAnchors: a,
    };
  }
  var E = [`вшись`, `вши`, `в`],
    D = [`ившись`, `ывшись`, `ивши`, `ывши`, `ив`, `ыв`],
    O = [`ся`, `сь`],
    k =
      `ими.ыми.его.ого.ему.ому.ее.ие.ые.ое.ей.ий.ый.ой.ем.им.ым.ом.их.ых.ую.юю.ая.яя.ою.ею`.split(
        `.`,
      ),
    A = [`ем`, `нн`, `вш`, `ющ`, `щ`],
    j = [`ивш`, `ывш`, `ующ`],
    M = [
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
    N =
      `ила.ыла.ена.ите.или.ыли.ило.ыло.ено.ует.уют.ены.ить.ыть.ишь.ей.уй.ил.ыл.им.ым.ен.ят.ит.ыт.ую.ю`.split(
        `.`,
      ),
    P =
      `иями.иях.ями.ами.ией.иям.ием.ией.ией.ев.ов.ие.ье.еи.ии.ей.ой.ий.ям.ем.ам.ом.ах.ях.ию.ью.ия.ья.а.е.и.й.о.у.ы.ь.ю.я`.split(
        `.`,
      ),
    F = [`ейше`, `ейш`],
    I = [`ость`, `ост`],
    L = (e) => [...new Set(e)].sort((e, t) => t.length - e.length);
  (L(E),
    L(D),
    L(O),
    L(k),
    L(A),
    L(j),
    L(M),
    L(N),
    L(P),
    L(F),
    L(I),
    new Set(
      `и в во не что он на я с со как а то все она так его но да ты к у же вы за бы по только ее мне было вот от меня еще нет о из ему теперь когда даже ну вдруг ли если уже или ни быть был него до вас нибудь опять уж вам ведь там потом себя ничего ей может они тут где есть надо ней для мы тебя их чем была сам чтоб без будто чего раз тоже себе под будет ж тогда кто этот того потому этого какой совсем ним здесь этом один почти мой тем чтобы нее сейчас были куда зачем всех никогда можно при два об другой хоть после над больше тот через эти нас про всего них какая много разве три эту моя впрочем свою этой перед иногда лучше чуть том нельзя такой им более всегда конечно всю между это наш ваш также либо этих эта эти или`.split(
        ` `,
      ),
    ));
  var R = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
  function z(e) {
    return (e.match(R) ?? []).length;
  }
  function B(e) {
    let t = e.trim();
    return {
      words: z(t),
      charsWithSpaces: [...t].length,
      charsNoSpaces: [...t.replace(/\s+/g, ``)].length,
    };
  }
  var V = {
      theme: `dark`,
      serpGoogle: !0,
      serpYandex: !0,
      alwaysExternal: !1,
      alwaysNoindex: !1,
      exclusions: ``,
      template: `Title: {title}
Description: {description}
H1: {h1}
Keywords: {keywords}
URL: {url}`,
      ipService: `rdap`,
    },
    H = `settings`;
  async function U() {
    let e = (await chrome.storage.local.get(H))[H];
    return { ...V, ...(e ?? {}) };
  }
  function ae(e) {
    let t = (t, n) => {
      n === `local` && t[H] && e({ ...V, ...t[H].newValue });
    };
    return (
      chrome.storage.onChanged.addListener(t),
      () => chrome.storage.onChanged.removeListener(t)
    );
  }
  function W(e) {
    return e
      .split(/[\s,;]+/)
      .map((e) =>
        e
          .trim()
          .toLowerCase()
          .replace(/^https?:\/\//, ``)
          .replace(/\/.*$/, ``)
          .replace(/^www\./, ``),
      )
      .filter(Boolean);
  }
  function G(e, t) {
    let n = e.toLowerCase().replace(/^www\./, ``);
    return W(t).some((e) => n === e || n.endsWith(`.` + e));
  }
  var K = {
    dark: {
      "--bg": `#0d1014`,
      "--surface": `#141920`,
      "--surface-2": `#1a2029`,
      "--surface-3": `#212833`,
      "--border": `#232a33`,
      "--border-strong": `#2f3843`,
      "--text": `#e6edf3`,
      "--text-2": `#c2cad3`,
      "--muted": `#8b949e`,
      "--faint": `#5d6672`,
      "--accent": `#a3e635`,
      "--on-accent": `#0d1014`,
      "--accent-soft": `rgba(163,230,53,.12)`,
      "--ok": `#3fb950`,
      "--warn": `#d29922`,
      "--err": `#f85149`,
      "--info": `#22d3ee`,
      "--info-soft": `rgba(34,211,238,.12)`,
      "--shadow-pop": `0 12px 32px rgba(0,0,0,.5), 0 0 0 1px #2f3843`,
    },
    light: {
      "--bg": `#fafaf9`,
      "--surface": `#ffffff`,
      "--surface-2": `#f4f4f2`,
      "--surface-3": `#ebebe8`,
      "--border": `#e4e4e0`,
      "--border-strong": `#d4d4cf`,
      "--text": `#1c1917`,
      "--text-2": `#44403c`,
      "--muted": `#78716c`,
      "--faint": `#a8a29e`,
      "--accent": `#4d7c0f`,
      "--on-accent": `#ffffff`,
      "--accent-soft": `#ecfccb`,
      "--ok": `#15803d`,
      "--warn": `#b45309`,
      "--err": `#b91c1c`,
      "--info": `#0e7490`,
      "--info-soft": `#cffafe`,
      "--shadow-pop": `0 12px 32px rgba(28,25,23,.16), 0 0 0 1px #d4d4cf`,
    },
  };
  function q(e) {
    return Object.entries(K[e])
      .map(([e, t]) => `${e}:${t}`)
      .join(`;`);
  }
  var J = `
:host { all: initial; }
* { box-sizing: border-box; }
.root { font: 12px/1.4 Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; color: var(--text); }
.mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }
.layer { position: absolute; left: 0; top: 0; width: 0; height: 0; pointer-events: none; z-index: 2147483640; }
.tag { position: absolute; font: 600 10px/1.3 'JetBrains Mono', ui-monospace, Menlo, monospace; padding: 1px 4px; border-radius: 3px; background: var(--accent); color: var(--on-accent); white-space: nowrap; }
.alt { position: absolute; font: 10px/1.4 'JetBrains Mono', ui-monospace, Menlo, monospace; padding: 2px 5px; border-radius: 3px; background: rgba(13,16,20,.86); color: #e6edf3; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.alt.miss { background: var(--err); color: #fff; }
.alt.empty { background: var(--warn); color: #0d1014; }
.noindex { position: absolute; font: 10px/1.3 'JetBrains Mono', ui-monospace, Menlo, monospace; color: var(--warn); background: var(--surface); padding: 0 3px; border-radius: 2px; }
.num { position: absolute; width: 28px; height: 22px; border-radius: 4px; display: grid; place-items: center; font: 600 11.5px 'JetBrains Mono', ui-monospace, Menlo, monospace; background: var(--accent); color: var(--on-accent); }
.fixed { position: fixed; z-index: 2147483647; }
.legend { right: 12px; bottom: 12px; display: flex; flex-direction: column; gap: 5px; padding: 9px 11px; background: var(--surface); border: 1px solid var(--border-strong); border-radius: 6px; box-shadow: var(--shadow-pop); color: var(--text); font-size: 11.5px; }
.legend .row { display: flex; align-items: center; gap: 7px; }
.legend .sq { width: 14px; height: 9px; border-radius: 2px; flex: none; }
.banner { left: 0; right: 0; top: 0; display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 12px; background: var(--surface); border-bottom: 1px solid var(--border-strong); color: var(--text); font-size: 12px; box-shadow: var(--shadow-pop); }
.banner .grow { flex: 1; min-width: 0; }
.btn { height: 24px; padding: 0 10px; border-radius: 4px; border: 1px solid var(--accent); background: var(--accent); color: var(--on-accent); font: 600 11.5px Inter, system-ui, sans-serif; cursor: pointer; }
.ibtn { width: 24px; height: 24px; border-radius: 4px; border: 0; background: transparent; color: var(--muted); font-size: 16px; line-height: 1; cursor: pointer; }
.ibtn:hover { background: var(--surface-2); color: var(--text); }
.warn-ic { color: var(--warn); font-size: 14px; }
.pop { top: 56px; right: 24px; width: 300px; background: var(--surface); border: 1px solid var(--border-strong); border-radius: 6px; box-shadow: var(--shadow-pop); }
.pop-h { display: flex; align-items: center; gap: 8px; height: 30px; padding: 0 10px; border-bottom: 1px solid var(--border); font-size: 10.5px; font-weight: 600; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
.pop-h .sw { width: 16px; height: 16px; border-radius: 4px; background: var(--accent); display: inline-block; }
.pop-h .grow { flex: 1; }
.pop-row { display: flex; justify-content: space-between; gap: 12px; padding: 6px 10px; border-top: 1px solid var(--border); }
.pop-h + .pop-row { border-top: 0; }
.pop-row span:first-child { color: var(--muted); font-size: 11px; }
.toast { left: 50%; bottom: 14px; transform: translateX(-50%); display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 12px; background: var(--surface-3); border: 1px solid var(--border-strong); border-radius: 6px; box-shadow: var(--shadow-pop); font-weight: 500; white-space: nowrap; color: var(--text); }
`;
  function Y(e, t = V.theme) {
    document.getElementById(e)?.remove();
    let n = document.createElement(`div`);
    ((n.id = e), (n.style.cssText = `all:initial;position:static;`));
    let r = n.attachShadow({ mode: `open` }),
      i = document.createElement(`style`);
    i.textContent = J;
    let a = document.createElement(`div`);
    ((a.className = `root`), a.setAttribute(`style`, q(t)));
    let o = document.createElement(`div`);
    return (
      (o.className = `layer`),
      a.append(o),
      r.append(i, a),
      document.documentElement.append(n),
      {
        root: a,
        layer: o,
        setTheme(e) {
          a.setAttribute(`style`, q(e));
        },
        add(e) {
          return (a.append(e), e);
        },
      }
    );
  }
  function X(e, t = {}, ...n) {
    let r = document.createElement(e);
    (t.class && (r.className = t.class),
      t.text !== void 0 && (r.textContent = t.text),
      t.style && r.setAttribute(`style`, t.style),
      t.title && (r.title = t.title));
    for (let e of n) r.append(e);
    return r;
  }
  var Z = `seo-lens-page-style`,
    oe = [`data-sl-h`, `data-sl-ni`, `data-sl-nf`, `data-sl-ext`],
    se = class {
      state = { headings: !1, alt: !1, noindex: !1, external: !1, css: !1 };
      theme = `dark`;
      widget = null;
      legend = null;
      observer = null;
      timer;
      disabledSheets = [];
      inlineStyles = new Map();
      setTheme(e) {
        ((this.theme = e), this.widget?.setTheme(e), this.injectStyle());
      }
      ensureWidget() {
        return (
          (!this.widget || !this.widget.root.isConnected) &&
            ((this.widget = Y(`seo-lens-highlights`, this.theme)),
            (this.legend = null)),
          this.widget
        );
      }
      injectStyle() {
        let e = K[this.theme],
          t = document.getElementById(Z);
        (t ||
          ((t = document.createElement(`style`)),
          (t.id = Z),
          (document.head || document.documentElement).append(t)),
          (t.textContent = `
[data-sl-h]{outline:2px solid ${e[`--accent`]} !important;outline-offset:2px !important}
[data-sl-ni]{outline:2px dashed ${e[`--warn`]} !important;outline-offset:4px !important}
[data-sl-nf]{outline:2px dashed ${e[`--err`]} !important;outline-offset:1px !important}
[data-sl-ext]{background:${e[`--info-soft`]} !important;outline:1px solid ${e[`--info`]} !important;border-radius:2px}`));
      }
      toggle(e, t) {
        let n = t ?? !this.state[e];
        return (
          (this.state[e] = n),
          e === `css` ? this.applyCss(n) : this.apply(),
          { ...this.state }
        );
      }
      get() {
        return { ...this.state };
      }
      anyOverlay() {
        let e = this.state;
        return e.headings || e.alt || e.noindex || e.external;
      }
      apply() {
        (this.injectStyle(), this.clearAttrs());
        let e = this.state;
        (e.headings &&
          document
            .querySelectorAll(`h1,h2,h3,h4,h5,h6`)
            .forEach((e) => e.setAttribute(`data-sl-h`, e.tagName)),
          e.noindex &&
            (document
              .querySelectorAll(`noindex`)
              .forEach((e) => e.setAttribute(`data-sl-ni`, ``)),
            document
              .querySelectorAll(`a[rel~="nofollow" i]`)
              .forEach((e) => e.setAttribute(`data-sl-nf`, ``))),
          e.external &&
            document.querySelectorAll(`a[href]`).forEach((e) => {
              try {
                let t = new URL(e.href);
                /^https?:$/.test(t.protocol) &&
                  !d(t.hostname, location.hostname) &&
                  e.setAttribute(`data-sl-ext`, ``);
              } catch {}
            }),
          this.renderOverlay(),
          this.renderLegend(),
          this.watch());
      }
      clearAttrs() {
        for (let e of oe)
          document
            .querySelectorAll(`[${e}]`)
            .forEach((t) => t.removeAttribute(e));
      }
      watch() {
        this.anyOverlay()
          ? this.observer ||
            ((this.observer = new MutationObserver(this.schedule)),
            this.observer.observe(document.body, {
              childList: !0,
              subtree: !0,
            }),
            window.addEventListener(`resize`, this.schedule))
          : (this.observer?.disconnect(),
            (this.observer = null),
            window.removeEventListener(`resize`, this.schedule),
            this.widget?.layer.replaceChildren());
      }
      schedule = () => {
        (window.clearTimeout(this.timer),
          (this.timer = window.setTimeout(() => this.apply(), 250)));
      };
      renderOverlay() {
        if (!this.anyOverlay()) return;
        let e = this.ensureWidget().layer;
        e.replaceChildren();
        let t = window.scrollX,
          n = window.scrollY,
          r = (r, i, a, o = 0) => {
            let s = r.getBoundingClientRect();
            (s.width !== 0 || s.height !== 0) &&
              ((i.style.maxWidth = Math.max(60, s.width - 8) + `px`),
              a === `tl`
                ? ((i.style.left = Math.max(0, s.left + t - 2 + o) + `px`),
                  (i.style.top = Math.max(0, s.top + n - 18) + `px`))
                : a === `tr`
                  ? ((i.style.left = Math.max(0, s.right + t - 52) + `px`),
                    (i.style.top = Math.max(0, s.top + n - 18) + `px`))
                  : ((i.style.left = s.left + t + 4 + `px`),
                    (i.style.top = s.bottom + n - 24 + `px`)),
              e.append(i));
          };
        (this.state.headings &&
          document
            .querySelectorAll(`h1,h2,h3,h4,h5,h6`)
            .forEach((e) =>
              r(e, X(`span`, { class: `tag`, text: e.tagName }), `tl`),
            ),
          this.state.alt &&
            document.querySelectorAll(`img`).forEach((e) => {
              let t = e.getAttribute(`alt`),
                n = t === null ? `miss` : t.trim() === `` ? `empty` : ``,
                i =
                  t === null
                    ? `alt отсутствует`
                    : t.trim() === ``
                      ? `alt пустой`
                      : `alt: ${t}`;
              r(e, X(`span`, { class: `alt ${n}`.trim(), text: i }), `bl`);
            }),
          this.state.noindex &&
            document
              .querySelectorAll(`noindex`)
              .forEach((e) =>
                r(e, X(`span`, { class: `noindex`, text: `noindex` }), `tr`),
              ));
      }
      renderLegend() {
        let e = this.state,
          t = [
            [`Заголовки H1–H6`, `border:2px solid var(--accent)`, e.headings],
            [`alt изображений`, `background:rgba(13,16,20,.86)`, e.alt],
            [`noindex`, `border:2px dashed var(--warn)`, e.noindex],
            [`nofollow`, `border:2px dashed var(--err)`, e.noindex],
            [
              `Внешние ссылки`,
              `background:var(--info-soft);border:1px solid var(--info)`,
              e.external,
            ],
          ].filter((e) => e[2]);
        if ((this.legend?.remove(), (this.legend = null), !t.length)) return;
        let n = this.ensureWidget(),
          r = X(
            `div`,
            { class: `fixed legend` },
            ...t.map(([e, t]) =>
              X(
                `div`,
                { class: `row` },
                X(`span`, { class: `sq`, style: t }),
                e,
              ),
            ),
          );
        this.legend = n.add(r);
      }
      applyCss(e) {
        if (e) {
          this.disabledSheets = [];
          for (let e of Array.from(document.styleSheets))
            e.ownerNode?.id !== Z &&
              (e.disabled || ((e.disabled = !0), this.disabledSheets.push(e)));
          document.querySelectorAll(`[style]`).forEach((e) => {
            e.closest(`#seo-lens-highlights`) ||
              (this.inlineStyles.set(e, e.getAttribute(`style`) ?? ``),
              e.removeAttribute(`style`));
          });
        } else {
          for (let e of this.disabledSheets) e.disabled = !1;
          this.disabledSheets = [];
          for (let [e, t] of this.inlineStyles) e.setAttribute(`style`, t);
          this.inlineStyles.clear();
        }
        this.renderOverlay();
      }
    };
  function ce(e) {
    let t = e.toLowerCase().replace(/^www\./, ``);
    return !!(
      /^google\.[a-z.]+$/.test(t) ||
      /^(yandex\.[a-z.]+|ya\.ru)$/.test(t) ||
      t === `bing.com` ||
      t.endsWith(`.bing.com`) ||
      t === `duckduckgo.com` ||
      t.endsWith(`.duckduckgo.com`) ||
      t === `ecosia.org` ||
      t.endsWith(`.ecosia.org`) ||
      t === `search.yahoo.com` ||
      /^search\.yahoo\.[a-z.]+$/.test(t)
    );
  }
  function le(e) {
    let t;
    try {
      t = new URL(e);
    } catch {
      return null;
    }
    let n = t.hostname.toLowerCase();
    return /^(www\.)?google\.[a-z.]+$/.test(n) && t.pathname === `/search`
      ? `google`
      : /^(www\.)?(yandex\.[a-z.]+|ya\.ru)$/.test(n) &&
          /^\/(search|yandsearch)/.test(t.pathname)
        ? `yandex`
        : null;
  }
  var ue = `#tads, #tadsb, #bottomads, #tvcap, [data-text-ad], [data-ad-slot], .commercial, .ads-ad, [aria-label="Реклама"], [aria-label="Ads"]`,
    Q = `.serp-adv-item, [data-fast-name="companies"], [data-fast-name="images"], [data-fast-name="video"], [data-fast-name="market"]`,
    de = `.Label_type_advertisement, .Label_theme_direct, .organic__advLabel, .OrganicAdvLabel, [class*="AdvLabel"]`;
  function fe(e) {
    let t = [],
      n = new Set();
    return (
      e.querySelectorAll(`#search a[href] h3, #rso a[href] h3`).forEach((e) => {
        let r = e.closest(`a`);
        if (!r || r.closest(ue)) return;
        let i = r.href;
        if (!/^https?:/.test(i) || n.has(i)) return;
        try {
          let e = new URL(i);
          if (
            /^(www\.)?google\./.test(e.hostname) &&
            (e.pathname === `/search` || e.pathname.startsWith(`/imgres`))
          )
            return;
        } catch {
          return;
        }
        n.add(i);
        let a =
          r.closest(`[data-hveid], .g, [data-sokoban-container]`) ??
          r.parentElement ??
          r;
        t.push({ anchor: r, block: a });
      }),
      t
    );
  }
  function pe(e) {
    let t = [];
    return (
      e.querySelectorAll(`li.serp-item, .serp-item`).forEach((e) => {
        if (
          e.matches(Q) ||
          e.querySelector(de) ||
          e.parentElement?.closest(`.serp-item`)
        )
          return;
        let n =
          e.querySelector(`a.OrganicTitle-Link[href]`) ??
          e.querySelector(`a.organic__url[href]`) ??
          e.querySelector(`h2 a[href]`);
        n && /^https?:/.test(n.href) && t.push({ anchor: n, block: e });
      }),
      t
    );
  }
  function me(e, t) {
    return t === `google` ? fe(e) : pe(e);
  }
  function he(e, t) {
    let n = le(t);
    return n
      ? { engine: n, urls: me(e, n).map((e) => e.anchor.href) }
      : { engine: null, urls: [] };
  }
  new Intl.NumberFormat(`ru-RU`, {
    maximumFractionDigits: 1,
    minimumFractionDigits: 0,
  });
  function $(e) {
    return new Intl.NumberFormat(`ru-RU`).format(e);
  }
  !window.__seoLensLoaded &&
    window === window.top &&
    ((window.__seoLensLoaded = !0), ge());
  function ge() {
    let e = new se(),
      t = V.theme,
      n = null,
      r = () => ((!n || !n.root.isConnected) && (n = Y(`seo-lens-ui`, t)), n),
      i = () => {
        let e = {};
        for (let t of performance.getEntriesByType(`resource`))
          t.encodedBodySize > 0 && (e[t.name] = t.encodedBodySize);
        return e;
      },
      a = (e) => {
        let t = r().add(X(`div`, { class: `fixed toast`, text: e }));
        window.setTimeout(() => t.remove(), 2600);
      },
      o = (e) => {
        let t = r(),
          n = B(e),
          i = X(`button`, { class: `ibtn`, text: `×`, title: `Закрыть` }),
          a = X(
            `div`,
            { class: `fixed pop` },
            X(
              `div`,
              { class: `pop-h` },
              X(`span`, { class: `sw` }),
              `Выделенный текст`,
              X(`span`, { class: `grow` }),
              i,
            ),
            X(
              `div`,
              { class: `pop-row` },
              X(`span`, { text: `Слов` }),
              X(`span`, { class: `mono`, text: $(n.words) }),
            ),
            X(
              `div`,
              { class: `pop-row` },
              X(`span`, { text: `Символов с пробелами` }),
              X(`span`, { class: `mono`, text: $(n.charsWithSpaces) }),
            ),
            X(
              `div`,
              { class: `pop-row` },
              X(`span`, { text: `Символов без пробелов` }),
              X(`span`, { class: `mono`, text: $(n.charsNoSpaces) }),
            ),
          );
        (t.add(a),
          i.addEventListener(`click`, () => a.remove()),
          window.setTimeout(() => a.remove(), 12e3));
      },
      s = () => {
        let e = r(),
          t = X(`button`, { class: `btn`, text: `Включить` }),
          n = X(`button`, { class: `ibtn`, text: `×`, title: `Закрыть` }),
          i = X(
            `div`,
            { class: `fixed banner` },
            X(`span`, { class: `warn-ic`, text: `⚠` }),
            X(`span`, {
              class: `grow`,
              text: `На этом сайте отключён JavaScript — так страницу видит робот без рендеринга`,
            }),
            t,
            n,
          );
        (e.add(i),
          t.addEventListener(
            `click`,
            () => void chrome.runtime.sendMessage({ t: `enableJs` }),
          ),
          n.addEventListener(`click`, () => i.remove()));
      };
    (chrome.runtime.onMessage.addListener((t, n, r) => {
      let s = (e) => r(e);
      switch (t?.t) {
        case `ping`:
          s(!0);
          break;
        case `collect`:
          s(re(document, location.href, i()));
          break;
        case `text`:
          s(T(document, location.href));
          break;
        case `getState`:
          s(e.get());
          break;
        case `toggle`:
          s(e.toggle(t.key, t.on));
          break;
        case `serpUrls`:
          s(he(document, location.href));
          break;
        case `toast`:
          (a(t.text), s(!0));
          break;
        case `selectionStats`:
          (o(t.text), s(!0));
          break;
        default:
          return !1;
      }
      return !1;
    }),
      (async () => {
        let r = await U();
        ((t = r.theme), e.setTheme(t));
        let i = (t) => {
          let n = ce(location.hostname);
          (t.alwaysExternal && e.toggle(`external`, !n),
            t.alwaysNoindex &&
              e.toggle(`noindex`, !n && !G(location.hostname, t.exclusions)));
        };
        if (
          (i(r),
          ae((r) => {
            ((t = r.theme), e.setTheme(t), n?.setTheme(t), i(r));
          }),
          /^https?:$/.test(location.protocol))
        )
          try {
            (await chrome.runtime.sendMessage({ t: `isJsDisabled` })) === !0 &&
              s();
          } catch {}
      })());
  }
})();
