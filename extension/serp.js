(function () {
  var e = {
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
    t = `settings`;
  async function n() {
    let n = (await chrome.storage.local.get(t))[t];
    return { ...e, ...(n ?? {}) };
  }
  function r(n) {
    let r = (r, i) => {
      i === `local` && r[t] && n({ ...e, ...r[t].newValue });
    };
    return (
      chrome.storage.onChanged.addListener(r),
      () => chrome.storage.onChanged.removeListener(r)
    );
  }
  function i(e) {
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
  var a = `#tads, #tadsb, #bottomads, #tvcap, [data-text-ad], [data-ad-slot], .commercial, .ads-ad, [aria-label="Реклама"], [aria-label="Ads"]`,
    o = `.serp-adv-item, [data-fast-name="companies"], [data-fast-name="images"], [data-fast-name="video"], [data-fast-name="market"]`,
    s = `.Label_type_advertisement, .Label_theme_direct, .organic__advLabel, .OrganicAdvLabel, [class*="AdvLabel"]`;
  function c(e) {
    let t = [],
      n = new Set();
    return (
      e.querySelectorAll(`#search a[href] h3, #rso a[href] h3`).forEach((e) => {
        let r = e.closest(`a`);
        if (!r || r.closest(a)) return;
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
        let o =
          r.closest(`[data-hveid], .g, [data-sokoban-container]`) ??
          r.parentElement ??
          r;
        t.push({ anchor: r, block: o });
      }),
      t
    );
  }
  function l(e) {
    let t = [];
    return (
      e.querySelectorAll(`li.serp-item, .serp-item`).forEach((e) => {
        if (
          e.matches(o) ||
          e.querySelector(s) ||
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
  function u(e, t) {
    return t === `google` ? c(e) : l(e);
  }
  function d(e, t) {
    try {
      let n = new URL(e);
      return t === `google`
        ? Math.max(0, parseInt(n.searchParams.get(`start`) ?? `0`, 10) || 0)
        : Math.max(0, parseInt(n.searchParams.get(`p`) ?? `0`, 10) || 0) * 10;
    } catch {
      return 0;
    }
  }
  var f = {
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
  function p(e) {
    return Object.entries(f[e])
      .map(([e, t]) => `${e}:${t}`)
      .join(`;`);
  }
  var m = `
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
  function h(t, n = e.theme) {
    document.getElementById(t)?.remove();
    let r = document.createElement(`div`);
    ((r.id = t), (r.style.cssText = `all:initial;position:static;`));
    let i = r.attachShadow({ mode: `open` }),
      a = document.createElement(`style`);
    a.textContent = m;
    let o = document.createElement(`div`);
    ((o.className = `root`), o.setAttribute(`style`, p(n)));
    let s = document.createElement(`div`);
    return (
      (s.className = `layer`),
      o.append(s),
      i.append(a, o),
      document.documentElement.append(r),
      {
        root: o,
        layer: s,
        setTheme(e) {
          o.setAttribute(`style`, p(e));
        },
        add(e) {
          return (o.append(e), e);
        },
      }
    );
  }
  function g(e, t = {}, ...n) {
    let r = document.createElement(e);
    (t.class && (r.className = t.class),
      t.text !== void 0 && (r.textContent = t.text),
      t.style && r.setAttribute(`style`, t.style),
      t.title && (r.title = t.title));
    for (let e of n) r.append(e);
    return r;
  }
  !window.__seoLensSerp &&
    window === window.top &&
    ((window.__seoLensSerp = !0), _());
  async function _() {
    let t = i(location.href);
    if (!t) return;
    let a = await n(),
      o = null,
      s,
      c = () => (t === `google` ? a.serpGoogle : a.serpYandex),
      l = () => {
        if (
          ((!o || !o.root.isConnected) &&
            (o = h(`seo-lens-serp`, a.theme ?? e.theme)),
          o.layer.replaceChildren(),
          !c())
        )
          return;
        let n = d(location.href, t),
          r = window.scrollX,
          i = window.scrollY;
        u(document, t).forEach((e, t) => {
          let a = (
              e.anchor.querySelector(`h3, h2`) ?? e.anchor
            ).getBoundingClientRect(),
            s = e.block.getBoundingClientRect();
          if (a.width === 0 && a.height === 0) return;
          let c = Math.max(2, Math.min(a.left, s.left || a.left) + r - 38),
            l = g(`span`, { class: `num`, text: String(n + t + 1) });
          ((l.style.left = c + `px`),
            (l.style.top = a.top + i + `px`),
            o?.layer.append(l));
        });
      },
      f = () => {
        (window.clearTimeout(s), (s = window.setTimeout(l, 200)));
      };
    (l(),
      new MutationObserver(f).observe(document.body, {
        childList: !0,
        subtree: !0,
      }),
      window.addEventListener(`resize`, f),
      r((e) => {
        ((a = e), o?.setTheme(e.theme), l());
      }));
  }
})();
