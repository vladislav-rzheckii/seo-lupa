//#region src/shared/badge.ts
var e = {
  dark: {
    "3xx": {
      bg: "#D29922",
      fg: "#0D1014",
    },
    "4xx": {
      bg: "#F85149",
      fg: "#0D1014",
    },
    "5xx": {
      bg: "#BC8CFF",
      fg: "#0D1014",
    },
    err: {
      bg: "#8B949E",
      fg: "#0D1014",
    },
  },
  light: {
    "3xx": {
      bg: "#B45309",
      fg: "#FFFFFF",
    },
    "4xx": {
      bg: "#B91C1C",
      fg: "#FFFFFF",
    },
    "5xx": {
      bg: "#7C3AED",
      fg: "#FFFFFF",
    },
    err: {
      bg: "#57534E",
      fg: "#FFFFFF",
    },
  },
};
function t(t, n) {
  return e[t ?? "light"][n];
}
//#endregion
//#region src/shared/redirects.ts
function n(e) {
  if (e.error && e.status === null)
    return {
      text: "ERR",
      kind: "err",
    };
  if (e.status === null) return null;
  let t = e.status;
  if (t >= 500)
    return {
      text: String(t),
      kind: "5xx",
    };
  if (t >= 400)
    return {
      text: String(t),
      kind: "4xx",
    };
  let n = e.hops[0];
  return n
    ? {
        text: e.hops.length >= 2 ? `${n.status}+` : String(n.status),
        kind: "3xx",
      }
    : t >= 300
      ? {
          text: String(t),
          kind: "3xx",
        }
      : null;
}
function r(e) {
  return (e ?? [])
    .filter((e) => e.name.toLowerCase() === "x-robots-tag" && e.value)
    .map((e) => e.value.trim());
}
//#endregion
//#region src/shared/url.ts
function i(e, t) {
  try {
    return new URL(e, t);
  } catch {
    return null;
  }
}
function a(e) {
  if (!e) return !1;
  let t = i(e);
  return !!t && (t.protocol === "http:" || t.protocol === "https:");
}
//#endregion
//#region src/shared/services.ts
var o = encodeURIComponent,
  s = (e) => `https://www.google.com/search?q=${o(e)}`,
  c = (e) => `https://yandex.ru/search/?text=${o(e)}`,
  l = (e) => `https://wordstat.yandex.ru/#!/?words=${o(e)}`,
  u = s,
  d = c,
  f = [
    {
      id: "headings",
      title: "Подсветить заголовки H1–H6",
      key: "headings",
    },
    {
      id: "noindex",
      title: "Подсветить noindex/nofollow",
      key: "noindex",
    },
    {
      id: "external",
      title: "Подсветить внешние ссылки",
      key: "external",
    },
    {
      id: "alt",
      title: "Показать alt изображений",
      key: "alt",
    },
    {
      id: "js",
      title: "Отключить/включить JS",
    },
    {
      id: "css",
      title: "Отключить/включить CSS",
      key: "css",
    },
  ];
function p() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "lens",
      title: "SEO Lupa",
      contexts: ["page", "selection"],
    });
    for (let e of f)
      chrome.contextMenus.create({
        id: `lens:${e.id}`,
        parentId: "lens",
        title: e.title,
        contexts: ["page"],
      });
    (chrome.contextMenus.create({
      id: "lens:sep1",
      parentId: "lens",
      type: "separator",
      contexts: ["page"],
    }),
      chrome.contextMenus.create({
        id: "lens:sel-stats",
        parentId: "lens",
        title: "Статистика выделенного текста",
        contexts: ["selection"],
      }),
      chrome.contextMenus.create({
        id: "lens:sel-google",
        parentId: "lens",
        title: "Искать фрагмент в Google",
        contexts: ["selection"],
      }),
      chrome.contextMenus.create({
        id: "lens:sel-yandex",
        parentId: "lens",
        title: "Искать фрагмент в Яндексе",
        contexts: ["selection"],
      }),
      chrome.contextMenus.create({
        id: "lens:sel-wordstat",
        parentId: "lens",
        title: "Частотность фразы в Вордстате",
        contexts: ["selection"],
      }),
      chrome.contextMenus.create({
        id: "lens:sep2",
        parentId: "lens",
        type: "separator",
        contexts: ["selection"],
      }),
      chrome.contextMenus.create({
        id: "lens:features",
        parentId: "lens",
        title: "Возможности расширения",
        contexts: ["page", "selection"],
      }),
      chrome.contextMenus.create({
        id: "lens:settings",
        parentId: "lens",
        title: "Настройки расширения",
        contexts: ["page"],
      }));
  });
}
async function m(e, t, n) {
  let r = String(e.menuItemId).replace(/^lens:/, ""),
    i = t?.id,
    a = e.selectionText ?? "";
  switch (r) {
    case "features":
      await chrome.tabs.create({
        url: chrome.runtime.getURL("whatsnew/index.html"),
      });
      return;
    case "settings":
      await chrome.runtime.openOptionsPage();
      return;
    case "sel-google":
      await chrome.tabs.create({ url: n.urls.google(a) });
      return;
    case "sel-yandex":
      await chrome.tabs.create({ url: n.urls.yandex(a) });
      return;
    case "sel-wordstat":
      await chrome.tabs.create({ url: n.urls.wordstat(a) });
      return;
  }
  if (i === void 0) return;
  if (r === "sel-stats") {
    await n.send(i, {
      t: "selectionStats",
      text: a,
    });
    return;
  }
  if (r === "js" && t?.url) {
    await n.setJs(t.url, !(await n.jsDisabledFor(t.url)), i);
    return;
  }
  let o = f.find((e) => e.id === r);
  o?.key &&
    (await n.send(i, {
      t: "toggle",
      key: o.key,
    }));
}
//#endregion
//#region src/background/images.ts
var h = 26214400;
function g(e) {
  let t = e.indexOf(",");
  if (t === -1) return 0;
  let n = e.slice(0, t),
    r = e.slice(t + 1);
  if (/;base64$/i.test(n)) {
    let e = r.endsWith("==") ? 2 : +!!r.endsWith("=");
    return Math.max(0, Math.floor((r.length * 3) / 4) - e);
  }
  try {
    return new TextEncoder().encode(decodeURIComponent(r)).length;
  } catch {
    return r.length;
  }
}
async function _(e, t) {
  return fetch(e, {
    method: t,
    redirect: "follow",
    credentials: "omit",
    signal: AbortSignal.timeout(15e3),
  });
}
async function v(e) {
  if (e.startsWith("data:")) return g(e);
  if (!/^https?:/i.test(e)) return null;
  try {
    let t = await _(e, "HEAD"),
      n = Number(t.headers.get("content-length"));
    if (t.ok && Number.isFinite(n) && n > 0) return n;
  } catch {}
  try {
    let t = await _(e, "GET");
    if (!t.ok || !t.body) return null;
    let n = t.body.getReader(),
      r = 0;
    for (;;) {
      let { done: e, value: t } = await n.read();
      if (e) break;
      if (((r += t.byteLength), r > h)) {
        n.cancel();
        break;
      }
    }
    return r || null;
  } catch {
    return null;
  }
}
//#endregion
//#region src/background/links.ts
var y = /* @__PURE__ */ new Map();
async function b(e, t) {
  let n = new AbortController(),
    r = setTimeout(() => n.abort(), 15e3);
  try {
    return await fetch(e, {
      method: t,
      redirect: "manual",
      cache: "no-store",
      credentials: "omit",
      signal: n.signal,
    });
  } finally {
    clearTimeout(r);
  }
}
async function x(e) {
  for (let t = 0; t < 20; t++) {
    let t = y.get(e);
    if (t) return (y.delete(e), t);
    await new Promise((e) => setTimeout(e, 25));
  }
  return null;
}
async function S(e, t) {
  if (e.type === "opaqueredirect") {
    let e = await x(t);
    return e
      ? {
          code: e,
          label: String(e),
        }
      : {
          code: 301,
          label: "3xx",
        };
  }
  return {
    code: e.status,
    label: String(e.status),
  };
}
async function C(e) {
  if (!a(e))
    return {
      code: null,
      label: "—",
    };
  try {
    let t = await b(e, "HEAD");
    if (t.status >= 400 || (t.status === 0 && t.type !== "opaqueredirect")) {
      let n = await b(e, "GET");
      (n.body?.cancel(), (t = n));
    }
    return await S(t, e);
  } catch {
    return {
      code: null,
      label: "ERR",
    };
  }
}
//#endregion
//#region src/background/index.ts
var w = /* @__PURE__ */ new Map(),
  T = (e) => `nav:${e}`,
  E = "toolbarTheme";
async function D() {
  let e = (await chrome.storage.local.get(E))[E];
  return e === "dark" || e === "light" ? e : null;
}
async function O(e) {
  let r = e.fromCache ? null : n(e),
    i = e.tabId;
  if (!r) {
    await chrome.action
      .setBadgeText({
        tabId: i,
        text: "",
      })
      .catch(() => void 0);
    return;
  }
  let a = t(await D(), r.kind);
  (await chrome.action
    .setBadgeText({
      tabId: i,
      text: r.text,
    })
    .catch(() => void 0),
    await chrome.action
      .setBadgeBackgroundColor({
        tabId: i,
        color: a.bg,
      })
      .catch(() => void 0),
    await chrome.action
      .setBadgeTextColor({
        tabId: i,
        color: a.fg,
      })
      .catch(() => void 0));
}
async function k(e, t) {
  (await chrome.storage.session.set({ [T(e)]: t }), await O(t));
}
(chrome.webRequest.onBeforeRequest.addListener(
  (e) => {
    if (e.type !== "main_frame" || e.tabId < 0) return;
    let t = w.get(e.tabId);
    (t && t.requestId === e.requestId) ||
      (w.set(e.tabId, {
        requestId: e.requestId,
        startTs: e.timeStamp,
        lastTs: e.timeStamp,
        hops: [],
      }),
      chrome.action
        .setBadgeText({
          tabId: e.tabId,
          text: "",
        })
        .catch(() => void 0));
  },
  {
    urls: ["<all_urls>"],
    types: ["main_frame"],
  },
),
  chrome.webRequest.onBeforeRedirect.addListener(
    (e) => {
      if (e.tabId === -1 && e.type !== "main_frame") {
        y.set(e.url, e.statusCode);
        return;
      }
      if (e.type !== "main_frame") return;
      let t = w.get(e.tabId);
      t &&
        t.requestId === e.requestId &&
        (t.hops.push({
          url: e.url,
          status: e.statusCode,
          statusLine: e.statusLine,
          ms: Math.max(0, Math.round(e.timeStamp - t.lastTs)),
        }),
        (t.lastTs = e.timeStamp));
    },
    { urls: ["<all_urls>"] },
  ),
  chrome.webRequest.onCompleted.addListener(
    (e) => {
      if (e.type !== "main_frame" || e.tabId < 0) return;
      let t = w.get(e.tabId);
      t &&
        t.requestId === e.requestId &&
        (w.delete(e.tabId),
        k(e.tabId, {
          tabId: e.tabId,
          url: e.url,
          status: e.statusCode,
          statusLine: e.statusLine,
          ip: e.ip ?? null,
          fromCache: e.fromCache,
          error: null,
          hops: t.hops,
          totalMs: Math.max(0, Math.round(e.timeStamp - t.startTs)),
          xRobotsTag: r(e.responseHeaders),
          source: "webRequest",
        }));
    },
    {
      urls: ["<all_urls>"],
      types: ["main_frame"],
    },
    ["responseHeaders"],
  ),
  chrome.webRequest.onErrorOccurred.addListener(
    (e) => {
      if (e.type !== "main_frame" || e.tabId < 0) return;
      let t = w.get(e.tabId);
      t &&
        t.requestId === e.requestId &&
        (w.delete(e.tabId),
        e.error !== "net::ERR_ABORTED" &&
          k(e.tabId, {
            tabId: e.tabId,
            url: e.url,
            status: null,
            statusLine: "",
            ip: e.ip ?? null,
            fromCache: !1,
            error: e.error,
            hops: t.hops,
            totalMs: Math.max(0, Math.round(e.timeStamp - t.startTs)),
            xRobotsTag: [],
            source: "webRequest",
          }));
    },
    {
      urls: ["<all_urls>"],
      types: ["main_frame"],
    },
  ),
  chrome.tabs.onUpdated.addListener((e, t, n) => {
    t.status === "complete" &&
      (async () => {
        let t = (await chrome.storage.session.get(T(e)))[T(e)];
        !t || (n.url && !A(t.url, n.url)) || (await O(t));
      })();
  }),
  chrome.tabs.onRemoved.addListener((e) => {
    (w.delete(e), chrome.storage.session.remove(T(e)));
  }));
var A = (e, t) => {
  try {
    let n = new URL(e),
      r = new URL(t);
    return ((n.hash = ""), (r.hash = ""), n.href === r.href);
  } catch {
    return e === t;
  }
};
async function j(e, t) {
  if (!a(t)) return null;
  let n = performance.now();
  try {
    let r = await fetch(t, {
        redirect: "follow",
        cache: "no-store",
        credentials: "omit",
        signal: AbortSignal.timeout(15e3),
      }),
      i = [];
    return (
      r.redirected &&
        i.push({
          url: t,
          status: 301,
          statusLine: "",
          ms: 0,
        }),
      r.body?.cancel(),
      {
        tabId: e,
        url: r.url || t,
        status: r.status,
        statusLine: r.statusText,
        ip: null,
        fromCache: !1,
        error: null,
        hops: i,
        totalMs: Math.round(performance.now() - n),
        xRobotsTag: r.headers.get("x-robots-tag")
          ? [r.headers.get("x-robots-tag")]
          : [],
        source: "fetch",
      }
    );
  } catch (n) {
    return {
      tabId: e,
      url: t,
      status: null,
      statusLine: "",
      ip: null,
      fromCache: !1,
      error: String(n),
      hops: [],
      totalMs: 0,
      xRobotsTag: [],
      source: "fetch",
    };
  }
}
async function M(e, t) {
  let n = (await chrome.storage.session.get(T(e)))[T(e)];
  return n && A(n.url, t) ? n : j(e, t);
}
async function N(e, t = 2e6) {
  try {
    let n = await fetch(e, {
        redirect: "follow",
        cache: "no-store",
        credentials: "omit",
        signal: AbortSignal.timeout(12e3),
      }),
      r = await n.arrayBuffer(),
      i = new TextDecoder("utf-8").decode(r.byteLength > t ? r.slice(0, t) : r);
    return {
      ok: n.ok,
      status: n.status,
      text: i,
    };
  } catch (e) {
    return {
      ok: !1,
      status: 0,
      text: "",
      error: String(e),
    };
  }
}
var P = /* @__PURE__ */ new Map();
async function F(e, t, n) {
  let r = P.get(e);
  r && (r.stop = !0);
  let i = {
    state: {
      running: !0,
      total: t.length,
      done: 0,
      results: {},
    },
    stop: !1,
  };
  P.set(e, i);
  let a = [...t],
    o = async () => {
      for (let e = a.shift(); e !== void 0 && !i.stop; e = a.shift())
        ((i.state.results[e] = await C(e)),
          i.state.done++,
          n > 0 && (await new Promise((e) => setTimeout(e, n))));
    },
    s = n > 0 ? 1 : 6;
  (await Promise.all(Array.from({ length: s }, o)), (i.state.running = !1));
}
async function I(e) {
  try {
    return (
      (await chrome.contentSettings.javascript.get({ primaryUrl: e }))
        .setting === "block"
    );
  } catch {
    return !1;
  }
}
async function L(e, t, n) {
  let r = new URL(e);
  (await chrome.contentSettings.javascript.set({
    primaryPattern: `${r.protocol}//${r.host}/*`,
    setting: t ? "block" : "allow",
  }),
    n !== void 0 && (await chrome.tabs.reload(n)));
}
//#region Search Console: автоопределение ресурса
// Пользователь может добавить сайт в Search Console как доменный ресурс
// (sc-domain:site.com) или как ресурс с префиксом URL (https://www.site.com/),
// и может быть залогинен в несколько аккаунтов Google. Узнать это заранее нельзя,
// поэтому перебираем варианты: запрашиваем страницу ресурса с куками пользователя
// и берём первый, который открывается (Search Console отдаёт 404 на чужие ресурсы).
var GSC_CACHE = "gscCache",
  GSC_TTL = 30 * 864e5,
  GSC_MAX_ACCOUNTS = 5;
function gscCandidates(pageUrl) {
  let u = new URL(pageUrl),
    host = u.hostname.toLowerCase(),
    port = u.port ? `:${u.port}` : "",
    other = u.protocol === "https:" ? "http:" : "https:",
    alt = host.startsWith("www.") ? host.slice(4) : `www.${host}`,
    list = [
      `${u.protocol}//${host}${port}/`,
      `${u.protocol}//${alt}${port}/`,
      `${other}//${host}${port}/`,
      `${other}//${alt}${port}/`,
    ],
    parts = host.replace(/^www\./, "").split(".");
  // Доменные ресурсы: от полного хоста до домена второго уровня
  if (!/^\d+(\.\d+){3}$/.test(host))
    for (let i = 0; i <= parts.length - 2; i++)
      list.push(`sc-domain:${parts.slice(i).join(".")}`);
  return [...new Set(list)];
}
// Открываем обзор ресурса, а не «Проверку URL»: прямая ссылка
// /search-console/inspect?resource_id=…&id=… отдаёт 404 (проверено на практике).
// Адрес страницы popup кладёт в буфер — его вставляют в строку «Проверить URL».
function gscInspectUrl(resource, pageUrl, authuser) {
  let enc = encodeURIComponent;
  return `https://search.google.com/search-console?resource_id=${enc(resource)}${authuser != null ? `&authuser=${authuser}` : ""}`;
}
// "ok" — ресурс доступен, "login" — этот аккаунт не залогинен, "no" — нет доступа
async function gscProbe(resource, authuser) {
  try {
    let r = await fetch(
        `https://search.google.com/search-console?resource_id=${encodeURIComponent(resource)}&authuser=${authuser}`,
        {
          credentials: "include",
          redirect: "follow",
          cache: "no-store",
          signal: AbortSignal.timeout(15e3),
        },
      ),
      finalHost = new URL(r.url).hostname;
    if (finalHost !== "search.google.com") return (r.body?.cancel(), "login");
    if (!r.ok) return (r.body?.cancel(), "no");
    let text = await r.text();
    return /<title>Error 404/i.test(text) ? "no" : "ok";
  } catch {
    return "no";
  }
}
async function gscResolve(pageUrl, forcedAuthuser) {
  let key = new URL(pageUrl).host.replace(/^www\./, ""),
    cache = (await chrome.storage.local.get(GSC_CACHE))[GSC_CACHE] ?? {},
    hit = cache[key];
  if (
    hit &&
    Date.now() - hit.ts < GSC_TTL &&
    (forcedAuthuser == null || hit.authuser === forcedAuthuser)
  )
    return hit;
  let candidates = gscCandidates(pageUrl),
    accounts =
      forcedAuthuser != null
        ? [forcedAuthuser]
        : Array.from({ length: GSC_MAX_ACCOUNTS }, (e, i) => i);
  for (let authuser of accounts) {
    let res = await Promise.all(candidates.map((c) => gscProbe(c, authuser))),
      i = res.indexOf("ok");
    if (i !== -1) {
      let found = { resource: candidates[i], authuser, ts: Date.now() };
      cache[key] = found;
      await chrome.storage.local.set({ [GSC_CACHE]: cache });
      return found;
    }
    if (res.every((r) => r === "login")) break; // аккаунты закончились
  }
  return null;
}
// Открывает «Проверку URL» в Search Console. Ручные настройки имеют приоритет.
async function gscOpen({ url: pageUrl, property, authuser }) {
  let forced = /^\d+$/.test(String(authuser ?? "")) ? Number(authuser) : null,
    target;
  if (property === "domain" || property === "prefix") {
    let u = new URL(pageUrl),
      resource =
        property === "prefix"
          ? `${u.origin}/`
          : `sc-domain:${u.hostname.replace(/^www\./, "")}`;
    target = gscInspectUrl(resource, pageUrl, forced);
  } else {
    let found = await gscResolve(pageUrl, forced);
    target = found
      ? gscInspectUrl(found.resource, pageUrl, found.authuser)
      : `https://search.google.com/search-console${forced != null ? `?authuser=${forced}` : ""}`;
    if (!found) {
      await chrome.tabs.create({ url: target });
      return { found: !1 };
    }
  }
  await chrome.tabs.create({ url: target });
  return { found: !0 };
}
//#endregion
var R = {
  gscOpen: (e) => gscOpen(e),
  nav: (e) => M(e.tabId, e.url),
  fetchText: (e) => N(e.url, e.maxBytes),
  linksStart: (e) => (F(e.key, e.urls, e.delay), !0),
  linksState: (e) =>
    P.get(e.key)?.state ?? {
      running: !1,
      total: 0,
      done: 0,
      results: {},
    },
  linksStop: (e) => {
    let t = P.get(e.key);
    return (t && (t.stop = !0), !0);
  },
  imageWeights: async (e) => {
    let t = await Promise.all(e.urls.map(async (e) => [e, await v(e)]));
    return Object.fromEntries(t);
  },
  jsState: (e) => I(e.url),
  setJs: async (e) => (await L(e.url, e.disabled, e.tabId), !0),
  isJsDisabled: (e, t) => (t.tab?.url ? I(t.tab.url) : !1),
  enableJs: async (e, t) => (
    t.tab?.url && (await L(t.tab.url, !1, t.tab.id)),
    !0
  ),
  toolbarTheme: async (e) => (
    await chrome.storage.local.set({ [E]: e.dark ? "dark" : "light" }),
    !0
  ),
};
chrome.runtime.onMessage.addListener((e, t, n) => {
  let r = R[e?.t];
  return r
    ? (Promise.resolve(r(e, t)).then(n, (e) => n({ error: String(e) })), !0)
    : !1;
});
async function z() {
  try {
    if (await chrome.offscreen.hasDocument()) return;
    await chrome.offscreen.createDocument({
      url: "offscreen/index.html",
      reasons: [chrome.offscreen.Reason.MATCH_MEDIA],
      justification:
        "Определение светлой или тёмной темы Chrome для цвета бейджа на иконке",
    });
  } catch {}
}
(chrome.runtime.onInstalled.addListener(() => {
  (p(), z());
}),
  chrome.runtime.onStartup.addListener(() => void z()),
  z(),
  chrome.contextMenus.onClicked.addListener((e, t) => {
    m(e, t, {
      send: async (e, t) => {
        try {
          await chrome.tabs.sendMessage(e, { t: "ping" });
        } catch {
          await chrome.scripting.executeScript({
            target: { tabId: e },
            files: ["content.js"],
          });
        }
        return chrome.tabs.sendMessage(e, t);
      },
      setJs: L,
      jsDisabledFor: I,
      urls: {
        google: u,
        yandex: d,
        wordstat: l,
      },
    });
  }));
//#endregion
