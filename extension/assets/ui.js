var e,
  t,
  n,
  r,
  i,
  a,
  o,
  s,
  c,
  l,
  u = {},
  d = [],
  f = /^m(i|n|o|s|text|space)$/,
  p = Array.isArray,
  m = d.slice,
  h = Object.assign;
function g(e) {
  e && e.parentNode && e.remove();
}
function _(n, r, i, a, o) {
  var s = {
    type: n,
    props: r,
    key: i,
    ref: a,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: void 0,
    __v: o || ++t,
    __i: -1,
    __u: 0,
  };
  return (!o && e.vnode && e.vnode(s), s);
}
function v(e) {
  return e.children;
}
function y(e, t) {
  ((this.props = e), (this.context = t), (this.__g = 0));
}
function b(e, t) {
  if (t == null) return e.__ ? b(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) && n.__e) return n.__e;
  return typeof e.type != `function` || e.props.__P ? null : b(e);
}
function x(e) {
  if ((e = e.__) && e.__c && !e.props.__P)
    return (
      (e.__e = null),
      e.__k.some(function (t) {
        return t && (e.__e = t.__e);
      }),
      x(e)
    );
}
function S(t) {
  ((8 & t.__g || !(t.__g |= 8) || !n.push(t) || i++) &&
    r == e.debounceRendering) ||
    ((r = e.debounceRendering) || queueMicrotask)(C);
}
function C() {
  var t, r, o, s, c, l, u, d, f;
  try {
    for (r = 1; n.length;)
      (n.length > r && n.sort(a),
        (t = n.shift()),
        (r = n.length),
        8 & t.__g &&
          ((s = void 0),
          (c = void 0),
          (l = (c = (o = t).__v).__e),
          (u = []),
          (d = []),
          (f = o.__P) &&
            (((s = h({ constructor: void 0 }, c)).__v = c.__v + 1),
            e.vnode && e.vnode(s),
            A(
              f,
              s,
              c,
              o.__n,
              f.namespaceURI,
              32 & c.__u ? [l] : null,
              u,
              l || b(c),
              32 & c.__u,
              d,
            ),
            (s.__v = c.__v),
            (s.__.__k[s.__i] = s),
            j(u, s, d),
            (c.__ = c.__e = null),
            s.__e != l && x(s))));
  } finally {
    n.length = i = 0;
  }
}
function ee(e, t, n, r, i, a, o, s, c, l, f) {
  var p,
    m,
    h,
    g,
    _,
    v,
    y = r.__k || d,
    b = t.length;
  for (c = w(n, t, y, c, b), p = 0; p < b; p++)
    (h = n.__k[p]) != null &&
      ((m = (~h.__i && y[h.__i]) || u),
      (h.__i = p),
      (v = A(e, h, m, i, a, o, s, c, l, f)),
      (g = h.__e),
      (m.ref != h.ref || 8 & m.__u) &&
        (m.ref && M(m.ref, null, h, m), h.ref && f.push(h.ref, h.__c || g, h)),
      (_ ||= g),
      4 & h.__u
        ? ((c = T(h, c, e, !m.__v)), m.__e && (m.__e = null))
        : typeof h.type == `function` && v !== void 0
          ? (c = v)
          : g && (c = g.nextSibling),
      (h.__u &= -7));
  return ((n.__e = _), c);
}
function w(e, t, n, r, i) {
  var a,
    o,
    s,
    c,
    l,
    u,
    d,
    f,
    m,
    h,
    g = n.length,
    y = g,
    x = 0,
    S = !1,
    C = (e.__k = Array(i));
  for (a = 0; a < i; a++)
    (o = t[a]) != null && typeof o != `boolean` && typeof o != `function`
      ? (typeof o != `object` || o.constructor == String
          ? (o = C[a] = _(null, o))
          : p(o)
            ? (o = C[a] = _(v, { children: o }))
            : o.constructor === void 0 && o.__b
              ? (o = C[a] = _(o.type, o.props, o.key, o.ref, o.__v))
              : (C[a] = o),
        (c = a + x),
        (o.__ = e),
        (o.__b = e.__b + 1),
        (s = null),
        ~(l = o.__i = E(o, n, c, y)) && (y--, (s = n[l]) && (s.__u |= 2)),
        s && s.__v
          ? ((o.__u |= 2),
            l == c - 1
              ? x--
              : l == c + 1
                ? x++
                : l != c && (l > c ? x-- : x++, (S = !0)))
          : (~l || (i > g ? x-- : i < g && x++),
            typeof o.type != `function` && (o.__u |= 4)))
      : (C[a] = null);
  if (S) {
    for (u = [], d = [], a = 0; a < i; a++)
      if ((o = C[a]) && 2 & o.__u) {
        for (f = 0, m = u.length; f < m;)
          u[(h = (f + m) >> 1)] < o.__i ? (f = h + 1) : (m = h);
        ((u[f] = o.__i), (d[a] = f + 1));
      }
    for (x = u.length; a--;) d[a] && (d[a] == x ? x-- : (C[a].__u |= 4));
  }
  if (y)
    for (a = 0; a < g; a++)
      !(s = n[a]) || 2 & s.__u || (s.__e == r && (r = b(s)), N(s, s));
  return r;
}
function T(e, t, n, r) {
  var i, a, o;
  if (typeof e.type == `function`) {
    if (e.props.__P) return t;
    if ((i = e.__k))
      for (a = 0; a < i.length; a++)
        i[a] && ((i[a].__ = e), (t = T(i[a], t, n, !1)));
    return t;
  }
  for (
    t && !t.parentNode && (t = b(e)) && !t.parentNode && (t = null), o = t;
    o && o.nodeType == 8;
  )
    o = o.nextSibling;
  for (
    e.__e != o &&
      (!r && n.moveBefore && e.__e.parentNode
        ? n.moveBefore(e.__e, t)
        : n.insertBefore(e.__e, t || null)),
      t = e.__e;
    (t &&= t.nextSibling) && t.nodeType == 8;
  );
  return t;
}
function E(e, t, n, r) {
  var i,
    a,
    o,
    s = e.key,
    c = e.type,
    l = t[n],
    u = l && !(2 & l.__u);
  if ((l === null && s == null) || (u && s == l.key && c == l.type)) return n;
  if (r > +!!u) {
    for (i = n - 1, a = n + 1; i >= 0 || a < t.length;)
      if (
        (l = t[(o = i >= 0 ? i-- : a++)]) &&
        !(2 & l.__u) &&
        s == l.key &&
        c == l.type
      )
        return o;
  }
  return -1;
}
function D(e, t, n) {
  ((n ??= ``), t[0] == `-` ? e.setProperty(t, n) : (e[t] = n));
}
function O(e, t, n, r, i) {
  var a, o;
  n: if (t == `style`) {
    if (typeof n == `string`) e.style.cssText = n;
    else {
      if ((typeof r == `string` && (e.style.cssText = r = ``), r))
        for (t in r) (n && t in n) || D(e.style, t, ``);
      if (n) for (t in n) (r && n[t] == r[t]) || D(e.style, t, n[t]);
    }
  } else if (t[0] == `o` && t[1] == `n`)
    (((e.__e ||= {})[t] = n),
      (n && r) ||
        ((o = l[t] || (l[t] = k(t))),
        ((e.__a ||= {})[t] = c),
        (a = t != (t = t.replace(s, `$1`))),
        (t = t.slice(2))[0] < `a` && (t = t.toLowerCase()),
        n ? e.addEventListener(t, o, a) : e.removeEventListener(t, o, a)));
  else {
    if (i == `http://www.w3.org/2000/svg`)
      t = t.replace(/xlink(H|:h)/, `h`).replace(/sName$/, `s`);
    else if (
      t != `width` &&
      t != `height` &&
      t != `href` &&
      t != `list` &&
      t != `form` &&
      t != `tabIndex` &&
      t != `download` &&
      t != `rowSpan` &&
      t != `colSpan` &&
      t != `role` &&
      t != `popover` &&
      t in e
    )
      try {
        e[t] = n ?? ``;
        break n;
      } catch {}
    typeof n == `function` ||
      (n == null || (!1 === n && t[4] != `-`)
        ? e.removeAttribute(t)
        : e.setAttribute(t, t == `popover` && n == 1 ? `` : n));
  }
}
function k(t) {
  return function (n) {
    if (this.__e) {
      var r = this.__e[t];
      if (n[o] == null) n[o] = c++;
      else if (n[o] < this.__a[t]) return;
      return r(e.event ? e.event(n) : n);
    }
  };
}
function A(t, n, r, i, a, o, s, c, l, u) {
  var f,
    m,
    _,
    x,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    P,
    F,
    I,
    L,
    R,
    z = n.type;
  if (n.constructor !== void 0) return null;
  if (128 & r.__u && ((l = 32 & r.__u), (f = r.__c.__z))) {
    if (((n.__u |= l), (m = o = []), f.nodeType == 8))
      for (_ = 1, x = f.nextSibling; x; x = x.nextSibling) {
        if (x.nodeType == 8) {
          if (x.data.startsWith(`$s`)) _++;
          else if (x.data.startsWith(`/$s`) && !--_) break;
        }
        o.push(x);
      }
    else o.push(f);
    c = o[0];
  }
  (f = e.__b) && f(n);
  n: if (typeof z == `function`) {
    S = s.length;
    try {
      if (
        ((D = n.props),
        (O = (f = z.prototype) && f.render),
        (k = (f = z.contextType) && i[f.__c]),
        (A = f ? (k ? k.props.value : f.__) : i),
        r.__c
          ? 2 & (C = n.__c = r.__c).__g && (C.__g |= 1)
          : (O
              ? (n.__c = C = new z(D, A))
              : ((n.__c = C = new y(D, A)),
                (C.constructor = z),
                (C.render = re)),
            k && k.sub(C),
            C.state || (C.state = {}),
            (C.__n = i),
            (C.__g |= 8),
            (C.__h = []),
            (C.__k = [])),
        O &&
          (C.__s || (C.__s = C.state),
          z.getDerivedStateFromProps &&
            (C.__s == C.state && (C.__s = h({}, C.__s)),
            h(C.__s, z.getDerivedStateFromProps(D, C.__s)))),
        (w = C.props),
        (T = C.state),
        (C.__v = n),
        r.__c)
      ) {
        if (
          (O &&
            !z.getDerivedStateFromProps &&
            D !== w &&
            C.componentWillReceiveProps &&
            C.componentWillReceiveProps(D, A),
          (n.__v == r.__v && !(8 & C.__g)) ||
            (!(4 & C.__g) &&
              C.shouldComponentUpdate &&
              !1 === C.shouldComponentUpdate(D, C.__s, A)))
        ) {
          (n.__v != r.__v && ((C.props = D), (C.state = C.__s), (C.__g &= -9)),
            (n.__e = r.__e),
            (n.__k = r.__k),
            n.__k.some(function (e) {
              e && (e.__ = n);
            }),
            d.push.apply(C.__h, C.__k),
            (C.__k = []),
            C.__h.length && s.push(C),
            (c = b(r)));
          break n;
        }
        (C.componentWillUpdate && C.componentWillUpdate(D, C.__s, A),
          O &&
            C.componentDidUpdate &&
            C.__h.push(function () {
              C.componentDidUpdate(w, T, E);
            }));
      } else
        (O &&
          !z.getDerivedStateFromProps &&
          C.componentWillMount &&
          C.componentWillMount(),
          O && C.componentDidMount && C.__h.push(C.componentDidMount));
      if (
        ((C.context = A),
        (C.props = D),
        (C.__P = t),
        (C.__g &= -5),
        (j = e.__r),
        (M = 0),
        O)
      )
        ((C.state = C.__s),
          (C.__g &= -9),
          j && j(n),
          (f = C.render(C.props, C.state, C.context)),
          d.push.apply(C.__h, C.__k),
          (C.__k = []));
      else
        do
          ((C.__g &= -9),
            j && j(n),
            (f = C.render(C.props, C.state, C.context)),
            (C.state = C.__s));
        while (8 & C.__g && ++M < 25);
      ((C.state = C.__s),
        C.getChildContext && (i = h({}, i, C.getChildContext())),
        O &&
          r.__c &&
          C.getSnapshotBeforeUpdate &&
          (E = C.getSnapshotBeforeUpdate(w, T)),
        (P = f && f.type === v && f.key == null ? f.props.children : f),
        D.__P &&
          ((f = c),
          (a = (t = D.__P).namespaceURI),
          (l = o = null),
          r.props &&
            r.props.__P != t &&
            (r.__k.some(function (e) {
              e && N(e, e);
            }),
            (r.__k = null)),
          (c = r.__k ? b(r, 0) : null)),
        (c = ee(t, p(P) ? P : [P], n, r, i, a, o, s, c, l, u)),
        D.__P && ((n.__e = null), (c = f)),
        (n.__u &= -161),
        128 & r.__u && (C.__z = null),
        m && m.some(g),
        C.__h.length && s.push(C),
        1 & C.__g && (C.__g &= -4));
    } catch (t) {
      if (((s.length = S), (n.__v = null), l || o)) {
        if (t.then) {
          if (((F = 0), (n.__u |= l ? 160 : 128), o)) {
            for (
              ~(L = o.indexOf(c || void 0)) || (L = o.length);
              (R = o[L - 1]) && R.nodeType == 8;
            )
              L--;
            for (; L < o.length; L++)
              if ((R = o[L])) {
                if (((o[L] = null), R.nodeType == 8)) {
                  if (R.data.startsWith(`$s`)) F++ || (I = R);
                  else if (F && R.data.startsWith(`/$s`) && !--F) {
                    c = R;
                    break;
                  }
                } else if (!F) break;
              }
          }
          if (!I) {
            for (; c && c.nodeType == 8 && c.nextSibling;) c = c.nextSibling;
            I = c;
          }
          (n.__c.__z || (n.__c.__z = I), (n.__e = c));
        } else o && o.some(g);
      } else n.__e = r.__e;
      ((n.__k ||= r.__k || []), t.then || te(n), e.__e(t, n, r));
    }
  } else c = n.__e = ne(r.__e, n, r, i, a, o, s, l, u, t);
  return ((f = e.diffed) && f(n), 128 & n.__u ? void 0 : c);
}
function te(e) {
  e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(te));
}
function j(t, n, r) {
  for (var i = 0; i < r.length;) M(r[i++], r[i++], r[i++]);
  (e.__c && e.__c(n, t),
    t.some(function (n) {
      try {
        ((t = n.__h),
          (n.__h = []),
          t.some(function (e) {
            e.call(n);
          }));
      } catch (t) {
        e.__e(t, n.__v);
      }
    }));
}
function ne(t, n, r, i, a, o, s, c, l, d) {
  var h,
    _,
    v,
    y,
    x,
    S,
    C,
    w,
    T,
    E = r.props || u,
    D = n.props,
    k = n.type;
  if (
    (k == `svg`
      ? (a = `http://www.w3.org/2000/svg`)
      : k == `math`
        ? (a = `http://www.w3.org/1998/Math/MathML`)
        : (a ||= `http://www.w3.org/1999/xhtml`),
    o)
  ) {
    for (h = 0; h < o.length; h++)
      if ((x = o[h]) && (k ? x.localName == k : x.nodeType == 3)) {
        ((t = x), (o[h] = null));
        break;
      }
  }
  if (!t) {
    if (((w = d.ownerDocument || document), !k)) return w.createTextNode(D);
    ((t = w.createElementNS(a, k, D.is && D)),
      (c &&= (e.__m && e.__m(n, o), !1)),
      (o = null));
  }
  if (k) {
    if (
      ((d = k == `template` ? t.content : t),
      (o =
        k == `textarea` && D.defaultValue != null
          ? null
          : o && m.call(d.childNodes)),
      !c && o)
    )
      for (E = {}, h = 0; h < t.attributes.length; h++)
        E[(x = t.attributes[h]).name] = x.value;
    for (h in E)
      ((x = E[h]),
        h == `dangerouslySetInnerHTML`
          ? (v = x)
          : h == `children` ||
            h in D ||
            (h == `value` && `defaultValue` in D) ||
            (h == `checked` && `defaultChecked` in D) ||
            O(t, h, null, x, a));
    for (h in ((T = 1 & r.__u), D))
      ((x = D[h]),
        h == `children`
          ? (y = x)
          : h == `dangerouslySetInnerHTML`
            ? (_ = x)
            : h == `value`
              ? (S = x)
              : h == `checked`
                ? (C = x)
                : (c && typeof x != `function`) ||
                  !(E[h] !== x || (T && x != null)) ||
                  O(t, h, x, E[h], a));
    (_
      ? (c ||
          (v && (_.__html == v.__html || _.__html == t.innerHTML)) ||
          (t.innerHTML = _.__html),
        (n.__k = []))
      : (v && (t.textContent = ``),
        (k == `foreignObject` ||
          (a == `http://www.w3.org/1998/Math/MathML` && f.test(k))) &&
          (a = `http://www.w3.org/1999/xhtml`),
        ee(
          d,
          p(y) ? y : [y],
          n,
          r,
          i,
          a,
          o,
          s,
          o ? o[0] : r.__k && b(r, 0),
          c,
          l,
        ),
        o && o.some(g)),
      (c && k != `textarea`) ||
        ((h = `value`),
        k == `progress` && S == null
          ? t.removeAttribute(h)
          : S == null ||
            (S === t[h] && (k != `progress` || S)) ||
            O(t, h, S, E[h], a),
        (h = `checked`),
        C != null && C != t[h] && O(t, h, C, E[h], a)));
  } else E === D || (c && t.data == D) || (t.data = D);
  return t;
}
function M(t, n, r, i) {
  try {
    typeof t == `function`
      ? n
        ? (n.__x = t(n) || 1)
        : (i &&= i.__c || i.__e) &&
          (n = i.__x) &&
          ((i.__x = null), typeof n == `function` ? n() : t(null))
      : (t.current = n);
  } catch (t) {
    e.__e(t, r);
  }
}
function N(t, n, r) {
  var i, a;
  if (
    (e.unmount && e.unmount(t),
    !(i = t.ref) || (i.current && i.current != t.__e) || M(i, null, n, t),
    (i = t.__c))
  ) {
    if (i.componentWillUnmount)
      try {
        i.componentWillUnmount();
      } catch (t) {
        e.__e(t, n);
      }
    i.__P = i.__n = null;
  }
  if ((i = t.__k))
    for (a = 0; a < i.length; a++)
      i[a] && N(i[a], n, typeof t.type != `function` || (r && !t.props.__P));
  ((i = t.__e) && (r || g(i), i.__e && (i.__e = null)),
    (t.__e = t.__c = t.__ = null));
}
function re(e, t, n) {
  return this.constructor(e, n);
}
function P(t, n) {
  var r, i, a, o;
  (e.__ && e.__(t, n),
    n.nodeType == 9 && (n = n.documentElement),
    (i = (r = t && 32 & t.__u) ? null : n.__k),
    (n.__k = _(v, { children: [t] })),
    (a = []),
    (o = []),
    A(
      n,
      n.__k,
      i || u,
      u,
      n.namespaceURI,
      i ? null : n.firstChild ? m.call(n.childNodes) : null,
      a,
      i ? i.__e : n.firstChild,
      r,
      o,
    ),
    j(a, n.__k, o),
    (n.__k.props.children = null));
}
((e = {
  __e: function (e, t, n, r) {
    for (var a, o, s; (t = t.__);)
      if ((a = t.__c) && !(1 & a.__g)) {
        a.__g |= 4;
        try {
          if (
            ((o = a.constructor) &&
              o.getDerivedStateFromError &&
              (a.setState(o.getDerivedStateFromError(e)), (s = 8 & a.__g)),
            a.componentDidCatch &&
              (a.componentDidCatch(e, r || {}), (s = 8 & a.__g)),
            s)
          )
            return void (a.__g |= 2);
        } catch (t) {
          ((e = t), (s = 0));
        }
      }
    throw ((i = 0), e);
  },
}),
  (t = 0),
  (y.prototype.setState = function (e, t) {
    var n = this.__s;
    ((n && n != this.state) || (n = this.__s = h({}, this.state)),
      typeof e == `function` && (e = e(h({}, n), this.props)),
      e && (h(n, e), this.__v && (t && this.__k.push(t), S(this))));
  }),
  (y.prototype.forceUpdate = function (e) {
    this.__v && ((this.__g |= 4), e && this.__h.push(e), S(this));
  }),
  (y.prototype.render = v),
  (n = []),
  (i = 0),
  (a = function (e, t) {
    return e.__v.__b - t.__v.__b;
  }),
  (o = Symbol()),
  (s = /(PointerCapture)$|Capture$/i),
  (c = 0),
  (l = {}));
var F,
  I,
  L,
  R,
  z = Object.is,
  B = 0,
  ie = [],
  V = [],
  H = e,
  ae = H.__b,
  oe = H.__r,
  se = H.diffed,
  ce = H.__c,
  le = H.unmount,
  ue = H.__;
function U(e, t) {
  (H.__h && H.__h(I, e, B || t), (B = 0));
  var n = I.__H || (I.__H = { __: [], __h: [] });
  return (e >= n.__.length && n.__.push({}), n.__[e]);
}
function W(e) {
  return ((B = 1), de(ve, e));
}
function de(e, t, n) {
  var r = U(F++, 2);
  if (
    ((r.t = e),
    !r.__c &&
      ((r.__ = [
        n ? n(t) : ve(void 0, t),
        function (e) {
          var t = r.__N ? r.__N[0] : r.__[0],
            n = r.t(t, e);
          z(t, n) || ((r.__N = [n, r.__[1]]), r.__c.setState({}));
        },
      ]),
      (r.__c = I),
      !I.__f))
  ) {
    I.__f = !0;
    var i = I.shouldComponentUpdate;
    I.shouldComponentUpdate = function (e, t, n) {
      var r = this.__H;
      if (!r) return !0;
      var a = !1,
        o = this.props != e;
      if (
        (r.__.some(function (e) {
          e.__N && ((a = !0), z(e.__[0], e.__N[0]) || (o = !0));
        }),
        i)
      ) {
        var s = i.call(this, e, t, n);
        return a ? s || o : s;
      }
      return !a || o;
    };
  }
  return r.__;
}
function G(e, t) {
  var n = U(F++, 3);
  !H.__s &&
    _e(n.__H, t) &&
    ((n.__P = !0), (n.__ = e), (n.u = t), I.__H.__h.push(n));
}
function K(e) {
  return (
    (B = 5),
    fe(function () {
      return { current: e };
    }, [])
  );
}
function fe(e, t) {
  var n = U(F++, 7);
  return (_e(n.__H, t) && ((n.__ = e()), (n.__H = t)), n.__);
}
function pe() {
  var e;
  do {
    for (; (e = V.shift());)
      try {
        q(e);
      } catch (t) {
        H.__e(t, { __: (e = e.__P) && e.__v });
      }
    for (; (e = ie.shift());) {
      var t = e.__H;
      if (e.__P && t)
        try {
          (t.__h.some(q), t.__h.some(J), (t.__h = []));
        } catch (n) {
          ((t.__h = []), H.__e(n, e.__v));
        }
    }
  } while (V.length);
}
((H.__b = function (e) {
  ((I = null), ae && ae(e));
}),
  (H.__ = function (e, t) {
    (e && t.__k && t.__k.__m && (e.__m = t.__k.__m), ue && ue(e, t));
  }),
  (H.__r = function (e) {
    (oe && oe(e), (F = 0));
    var t = (I = e.__c).__H;
    (t &&
      (L == I ? (I.__h = []) : (t.__h.some(q), t.__h.some(J), (F = 0)),
      (t.__h = []),
      t.__.some(function (e) {
        (e.__N && (e.__ = e.__N), (e.u = e.__N = void 0));
      })),
      (L = I));
  }),
  (H.diffed = function (e) {
    se && se(e);
    var t = e.__c;
    (t &&
      t.__H &&
      (t.__H.__h.length && ge(ie.push(t)),
      t.__H.__.some(function (e) {
        e.u && (e.__H = e.u);
      })),
      (L = I = null));
  }),
  (H.__c = function (e, t) {
    (t.some(function (e) {
      try {
        (e.__h.some(q),
          (e.__h = e.__h.filter(function (e) {
            return !e.__ || J(e);
          })));
      } catch (n) {
        (t.some(function (e) {
          e.__h &&= [];
        }),
          (t = []),
          H.__e(n, e.__v));
      }
    }),
      ce && ce(e, t));
  }),
  (H.unmount = function (e) {
    le && le(e);
    var t,
      n,
      r = e.__c;
    r &&
      r.__H &&
      (r.__H.__.some(function (r) {
        try {
          if (r.__P && r.__c) {
            if (n === void 0) {
              for (n = e.__; n && (!n.__c || !n.__c.__P);) n = n.__;
              n &&= n.__c;
            }
            ((r.__P = n), ge(V.push(r)));
          } else q(r);
        } catch (e) {
          t = e;
        }
      }),
      (r.__H = void 0),
      t && H.__e(t, r.__v));
  }));
var me = typeof requestAnimationFrame == `function`;
function he(e) {
  var t,
    n = function () {
      (clearTimeout(r), me && cancelAnimationFrame(t), setTimeout(e));
    },
    r = setTimeout(n, 35);
  me && (t = requestAnimationFrame(n));
}
function ge(e) {
  (e != 1 && R == H.requestAnimationFrame) ||
    ((R = H.requestAnimationFrame) || he)(pe);
}
function q(e) {
  var t = I,
    n = e.__c;
  (typeof n == `function` && ((e.__c = void 0), n()), (I = t));
}
function J(e) {
  var t = I;
  ((e.__c = e.__()), (I = t));
}
function _e(e, t) {
  return (
    !e ||
    e.length != t.length ||
    t.some(function (t, n) {
      return !z(t, e[n]);
    })
  );
}
function ve(e, t) {
  return typeof t == `function` ? t(e) : t;
}
var ye = {
  200: `OK`,
  201: `Created`,
  204: `No Content`,
  206: `Partial Content`,
  301: `Moved Permanently`,
  302: `Found`,
  303: `See Other`,
  307: `Temporary Redirect`,
  308: `Permanent Redirect`,
  400: `Bad Request`,
  401: `Unauthorized`,
  403: `Forbidden`,
  404: `Not Found`,
  405: `Method Not Allowed`,
  410: `Gone`,
  429: `Too Many Requests`,
  451: `Unavailable For Legal Reasons`,
  500: `Internal Server Error`,
  501: `Not Implemented`,
  502: `Bad Gateway`,
  503: `Service Unavailable`,
  504: `Gateway Timeout`,
};
function be(e, t) {
  return t?.replace(/^HTTP\/[\d.]+\s+\d+\s*/i, ``).trim() || ye[e] || ``;
}
function xe(e) {
  return e === null
    ? `neutral`
    : e >= 200 && e < 300
      ? `ok`
      : e >= 300 && e < 400
        ? `warn`
        : e >= 400 && e < 500
          ? `err`
          : e >= 500 && e < 600
            ? `crit`
            : `neutral`;
}
function Se(e) {
  let t = e.hops[0];
  return t ? (e.hops.length >= 2 ? `${t.status}+` : String(t.status)) : null;
}
function Ce(e, t, n, r) {
  let i = be(n, r),
    a,
    o;
  try {
    ((a = new URL(e)), (o = new URL(t)));
  } catch {
    return i;
  }
  let s = [];
  if (
    (a.protocol !== o.protocol &&
      s.push(`${a.protocol.replace(`:`, ``)} → ${o.protocol.replace(`:`, ``)}`),
    a.host !== o.host &&
      (a.host.replace(/^www\./, ``) === o.host.replace(/^www\./, ``)
        ? s.push(a.host.startsWith(`www.`) ? `убран www` : `добавлен www`)
        : s.push(`${a.host} → ${o.host}`)),
    a.pathname !== o.pathname)
  ) {
    let e = a.pathname.replace(/\/$/, ``),
      t = o.pathname.replace(/\/$/, ``);
    s.push(
      e === t
        ? o.pathname.endsWith(`/`)
          ? `добавлен /`
          : `убран /`
        : `новый путь`,
    );
  } else a.search !== o.search && s.push(`изменены параметры`);
  return [i, ...s].filter(Boolean).join(` · `);
}
function we(e) {
  let t = e.hops.map((e) => `${e.status} ${e.url} (${e.ms} мс)`),
    n = e.status === null ? `ERR ${e.url}` : `${e.status} ${e.url}`;
  return [...t, n].join(`
`);
}
function Y(e, t) {
  try {
    return new URL(e, t);
  } catch {
    return null;
  }
}
function Te(e) {
  if (!e) return !1;
  let t = Y(e);
  return !!t && (t.protocol === `http:` || t.protocol === `https:`);
}
function Ee(e) {
  return e.replace(/^www\./i, ``);
}
function De(e) {
  let t = e.indexOf(`#`);
  return t === -1 ? e : e.slice(0, t);
}
function Oe(e, t) {
  let n = Y(e),
    r = Y(t);
  return !n || !r
    ? e
    : n.origin === r.origin
      ? n.pathname + n.search + n.hash
      : e;
}
function ke(e) {
  let t = Y(e);
  return t
    ? { host: t.host, path: t.pathname + t.search + t.hash }
    : { host: e, path: `` };
}
var Ae = new Set(
  `com.ru,org.ru,net.ru,msk.ru,spb.ru,pp.ru,co.uk,org.uk,me.uk,com.ua,org.ua,kiev.ua,com.br,com.au,co.jp,co.nz,co.za,com.tr,com.cn,com.hk,com.mx,co.in,co.il,com.by,com.kz,org.kz`.split(
    `,`,
  ),
);
function je(e) {
  let t = Ee(e.toLowerCase()),
    n = t.split(`.`);
  if (n.length <= 2 || /^\d+(\.\d+){3}$/.test(t) || t.includes(`:`)) return t;
  let r = n.slice(-2).join(`.`);
  return Ae.has(r) ? n.slice(-3).join(`.`) : r;
}
function X(e) {
  return chrome.runtime.sendMessage(e);
}
async function Me(e) {
  try {
    await chrome.tabs.sendMessage(e, { t: `ping` });
  } catch {
    await chrome.scripting.executeScript({
      target: { tabId: e },
      files: [`content.js`],
    });
  }
}
async function Ne(e, t) {
  return (await Me(e), await chrome.tabs.sendMessage(e, t));
}
function Pe(e) {
  let t = [],
    n = [],
    r = null,
    i = !1;
  return (
    e.split(/\r?\n/).forEach((e, a) => {
      let o = e.replace(/#.*$/, ``).trim();
      if (!o) return;
      let s = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(o);
      if (!s) return;
      let c = (s[1] ?? ``).toLowerCase(),
        l = (s[2] ?? ``).trim();
      c === `sitemap`
        ? l && n.push(l)
        : c === `user-agent`
          ? ((!r || !i) && ((r = { agents: [], rules: [] }), t.push(r)),
            (i = !0),
            r.agents.push(l.toLowerCase()))
          : (c === `allow` || c === `disallow`) &&
            ((i = !1), r && r.rules.push({ type: c, path: l, line: a + 1 }));
    }),
    { groups: t, sitemaps: n }
  );
}
function Fe(e) {
  let t = e.endsWith(`$`),
    n = (t ? e.slice(0, -1) : e)
      .replace(/[.+?^${}()|[\]\\]/g, `\\$&`)
      .replace(/\*/g, `.*`);
  return RegExp(`^` + n + (t ? `$` : ``));
}
function Ie(e, t) {
  let n = e.groups.filter((e) =>
    e.agents.some((e) => e !== `*` && t.includes(e)),
  );
  if (n.length) return { group: Le(n), agent: t };
  let r = e.groups.filter((e) => e.agents.includes(`*`));
  return r.length ? { group: Le(r), agent: `*` } : { group: null, agent: `*` };
}
function Le(e) {
  return {
    agents: e.flatMap((e) => e.agents),
    rules: e.flatMap((e) => e.rules),
  };
}
function Re(e, t, n) {
  let { group: r, agent: i } = Ie(e, n);
  if (!r) return { allowed: !0, agent: i, rule: null, groupFound: !1 };
  let a = null;
  for (let e of r.rules)
    e.path &&
      Fe(e.path).test(t) &&
      (!a ||
        e.path.length > a.path.length ||
        (e.path.length === a.path.length &&
          e.type === `allow` &&
          a.type === `disallow`)) &&
      (a = e);
  return {
    allowed: !a || a.type === `allow`,
    agent: i,
    rule: a,
    groupFound: !0,
  };
}
function ze(e, t) {
  let n = Pe(e),
    r = `/`;
  try {
    let e = new URL(t);
    r = e.pathname + e.search;
  } catch {}
  let i = [`googlebot`, `yandex`].map((e) => Re(n, r, e));
  return i.find((e) => !e.allowed) ?? i.find((e) => e.rule) ?? i[0];
}
function Be(e, t) {
  let n = [];
  for (let r of Pe(e).sitemaps)
    try {
      n.push(new URL(r, t).href);
    } catch {}
  return Array.from(new Set(n));
}
function Ve(e) {
  let t = e.slice(0, 2e3).toLowerCase();
  return t.includes(`<sitemapindex`)
    ? { kind: `index`, count: (e.match(/<sitemap[\s>]/gi) || []).length }
    : t.includes(`<urlset`)
      ? { kind: `urlset`, count: (e.match(/<url[\s>]/gi) || []).length }
      : { kind: `unknown`, count: 0 };
}
var He = `Title: {title}
Description: {description}
H1: {h1}
Keywords: {keywords}
URL: {url}`,
  Ue = {
    theme: `dark`,
    serpGoogle: !0,
    serpYandex: !0,
    alwaysExternal: !1,
    alwaysNoindex: !1,
    exclusions: ``,
    template: He,
    ipService: `rdap`,
    gscMode: `auto`,
    gscAuthuser: ``,
  },
  Z = `settings`;
async function We() {
  let e = (await chrome.storage.local.get(Z))[Z];
  return { ...Ue, ...(e ?? {}) };
}
async function Ge(e) {
  let t = { ...(await We()), ...e };
  return (await chrome.storage.local.set({ [Z]: t }), t);
}
function Ke(e) {
  let t = (t, n) => {
    n === `local` && t[Z] && e({ ...Ue, ...t[Z].newValue });
  };
  return (
    chrome.storage.onChanged.addListener(t),
    () => chrome.storage.onChanged.removeListener(t)
  );
}
var qe = {
  status: `loading`,
  tabId: null,
  tabUrl: ``,
  tabTitle: ``,
  page: null,
  nav: void 0,
  robots: void 0,
  sitemap: void 0,
  highlight: null,
  jsDisabled: !1,
};
async function Je() {
  let e = Number(new URLSearchParams(location.search).get(`tab`));
  if (e) return chrome.tabs.get(e);
  let [t] = await chrome.tabs.query({ active: !0, currentWindow: !0 });
  return t;
}
async function Ye(e, t) {
  let n = new URL(e).origin,
    r = await X({ t: `fetchText`, url: `${n}/robots.txt`, maxBytes: 6e5 }),
    i,
    a = [];
  if (
    (r.ok && !/^\s*<(!doctype|html)/i.test(r.text)
      ? ((i = { kind: `ok`, verdict: ze(r.text, e) }), (a = Be(r.text, n)))
      : (i =
          r.status === 404 || r.status === 410 || (r.ok && r.status === 200)
            ? { kind: `missing` }
            : { kind: `error`, message: r.error ?? `HTTP ${r.status}` }),
    t({ robots: i }),
    a.length)
  ) {
    t({ sitemap: { found: a, source: `robots` } });
    return;
  }
  let o = await X({ t: `fetchText`, url: `${n}/sitemap.xml`, maxBytes: 3e5 });
  o.ok && Ve(o.text).kind !== `unknown`
    ? t({ sitemap: { found: [`${n}/sitemap.xml`], source: `default` } })
    : t({ sitemap: { found: [], source: `none` } });
}
function Xe() {
  let [e, t] = W(qe);
  return (
    G(() => {
      let e = !1,
        n = (n) => !e && t((e) => ({ ...e, ...n }));
      return (
        (async () => {
          let e = await Je();
          if (!e || e.id === void 0) return n({ status: `unavailable` });
          let t = e.url ?? e.pendingUrl ?? ``;
          if ((n({ tabId: e.id, tabUrl: t, tabTitle: e.title ?? `` }), !Te(t)))
            return n({ status: `unavailable` });
          try {
            let t = await Ne(e.id, { t: `collect` });
            n({ page: t, status: `ready` });
          } catch (e) {
            return n({ status: `unavailable`, error: String(e) });
          }
          (X({ t: `nav`, tabId: e.id, url: t }).then(
            (e) => n({ nav: e ?? null }),
            () => n({ nav: null }),
          ),
            Ye(t, n).catch(() =>
              n({
                robots: { kind: `error`, message: `нет ответа` },
                sitemap: { found: [], source: `none` },
              }),
            ),
            Ne(e.id, { t: `getState` }).then(
              (e) => n({ highlight: e }),
              () => void 0,
            ),
            X({ t: `jsState`, url: t }).then(
              (e) => n({ jsDisabled: e }),
              () => void 0,
            ));
        })(),
        () => {
          e = !0;
        }
      );
    }, []),
    {
      a: e,
      setHighlight: (e) => t((t) => ({ ...t, highlight: e })),
      setJs: (e) => t((t) => ({ ...t, jsDisabled: e })),
    }
  );
}
function Ze() {
  let [e, t] = W(Ue),
    [n, r] = W(!1);
  return (
    G(
      () => (
        We().then((e) => {
          (t(e), r(!0));
        }),
        Ke(t)
      ),
      [],
    ),
    [
      e,
      (e) => {
        (t((t) => ({ ...t, ...e })), Ge(e));
      },
      n,
    ]
  );
}
var Qe = {
    archive: `<rect width="20" height="5" x="2" y="3" rx="1" /> <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /> <path d="M10 12h4" />`,
    ban: `<circle cx="12" cy="12" r="10" /> <path d="m4.9 4.9 14.2 14.2" />`,
    braces: `<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" /> <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />`,
    check: `<path d="M20 6 9 17l-5-5" />`,
    "chevron-down": `<path d="m6 9 6 6 6-6" />`,
    "chevron-right": `<path d="m9 18 6-6-6-6" />`,
    "chevron-up": `<path d="m18 15-6-6-6 6" />`,
    "circle-check": `<circle cx="12" cy="12" r="10" /> <path d="m9 12 2 2 4-4" />`,
    "circle-help": `<circle cx="12" cy="12" r="10" /> <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /> <path d="M12 17h.01" />`,
    "circle-x": `<circle cx="12" cy="12" r="10" /> <path d="m15 9-6 6" /> <path d="m9 9 6 6" />`,
    "clipboard-check": `<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /> <path d="m9 14 2 2 4-4" />`,
    "code-xml": `<path d="m18 16 4-4-4-4" /> <path d="m6 8-4 4 4 4" /> <path d="m14.5 4-5 16" />`,
    copy: `<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />`,
    download: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <polyline points="7 10 12 15 17 10" /> <line x1="12" x2="12" y1="15" y2="3" />`,
    "external-link": `<path d="M15 3h6v6" /> <path d="M10 14 21 3" /> <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />`,
    eye: `<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />`,
    "file-search": `<path d="M14 2v4a2 2 0 0 0 2 2h4" /> <path d="M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3" /> <path d="m9 18-1.5-1.5" /> <circle cx="5" cy="14" r="3" />`,
    "file-text": `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" />`,
    gauge: `<path d="m12 14 4-4" /> <path d="M3.34 19a10 10 0 1 1 17.32 0" />`,
    globe: `<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />`,
    hash: `<line x1="4" x2="20" y1="9" y2="9" /> <line x1="4" x2="20" y1="15" y2="15" /> <line x1="10" x2="8" y1="3" y2="21" /> <line x1="16" x2="14" y1="3" y2="21" />`,
    heading: `<path d="M6 12h12" /> <path d="M6 20V4" /> <path d="M18 20V4" />`,
    image: `<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />`,
    info: `<circle cx="12" cy="12" r="10" /> <path d="M12 16v-4" /> <path d="M12 8h.01" />`,
    languages: `<path d="m5 8 6 6" /> <path d="m4 14 6-6 2-3" /> <path d="M2 5h12" /> <path d="M7 2h1" /> <path d="m22 22-5-10-5 10" /> <path d="M14 18h6" />`,
    link: `<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /> <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />`,
    "list-tree": `<path d="M21 12h-8" /> <path d="M21 6H8" /> <path d="M21 18h-8" /> <path d="M3 6v4c0 1.1.9 2 2 2h3" /> <path d="M3 10v6c0 1.1.9 2 2 2h3" />`,
    "loader-circle": `<path d="M21 12a9 9 0 1 1-6.219-8.56" />`,
    lock: `<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" />`,
    map: `<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" /> <path d="M15 5.764v15" /> <path d="M9 3.236v15" />`,
    "map-pin": `<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />`,
    "mouse-pointer-click": `<path d="M14 4.1 12 6" /> <path d="m5.1 8-2.9-.8" /> <path d="m6 12-1.9 2" /> <path d="M7.2 2.2 8 5.1" /> <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />`,
    play: `<polygon points="6 3 20 12 6 21 6 3" />`,
    "plug-zap": `<path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" /> <path d="m2 22 3-3" /> <path d="M7.5 13.5 10 11" /> <path d="M10.5 16.5 13 14" /> <path d="m18 3-4 4h6l-4 4" />`,
    "refresh-cw": `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" />`,
    "scan-text": `<path d="M3 7V5a2 2 0 0 1 2-2h2" /> <path d="M17 3h2a2 2 0 0 1 2 2v2" /> <path d="M21 17v2a2 2 0 0 1-2 2h-2" /> <path d="M7 21H5a2 2 0 0 1-2-2v-2" /> <path d="M7 8h8" /> <path d="M7 12h10" /> <path d="M7 16h6" />`,
    search: `<circle cx="11" cy="11" r="8" /> <path d="m21 21-4.3-4.3" />`,
    server: `<rect width="20" height="8" x="2" y="2" rx="2" ry="2" /> <rect width="20" height="8" x="2" y="14" rx="2" ry="2" /> <line x1="6" x2="6.01" y1="6" y2="6" /> <line x1="6" x2="6.01" y1="18" y2="18" />`,
    settings: `<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /> <circle cx="12" cy="12" r="3" />`,
    "shield-check": `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" />`,
    smartphone: `<rect width="14" height="20" x="5" y="2" rx="2" ry="2" /> <path d="M12 18h.01" />`,
    sparkles: `<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /> <path d="M20 3v4" /> <path d="M22 5h-4" /> <path d="M4 17v2" /> <path d="M5 18H3" />`,
    sun: `<path d="M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.9 4.9 1.4 1.4" /> <path d="m17.7 17.7 1.4 1.4" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.3 17.7-1.4 1.4" /> <path d="m19.1 4.9-1.4 1.4" />`,
    "text-select": `<path d="M5 3a2 2 0 0 0-2 2" /> <path d="M19 3a2 2 0 0 1 2 2" /> <path d="M21 19a2 2 0 0 1-2 2" /> <path d="M5 21a2 2 0 0 1-2-2" /> <path d="M9 3h1" /> <path d="M9 21h1" /> <path d="M14 3h1" /> <path d="M14 21h1" /> <path d="M3 9v1" /> <path d="M21 9v1" /> <path d="M3 14v1" /> <path d="M21 14v1" /> <line x1="7" x2="15" y1="8" y2="8" /> <line x1="7" x2="17" y1="12" y2="12" /> <line x1="7" x2="13" y1="16" y2="16" />`,
    "triangle-alert": `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" />`,
    type: `<polyline points="4 7 4 4 20 4 20 7" /> <line x1="9" x2="15" y1="20" y2="20" /> <line x1="12" x2="12" y1="4" y2="20" />`,
    wrench: `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />`,
    x: `<path d="M18 6 6 18" /> <path d="m6 6 12 12" />`,
  },
  $e = 0;
Array.isArray;
function Q(t, n, r, i, a, o) {
  n ||= {};
  var s,
    c,
    l = n;
  if (`ref` in l && typeof t != `function`)
    for (c in ((l = {}), n)) c == `ref` ? (s = n[c]) : (l[c] = n[c]);
  var u = {
    type: t,
    props: l,
    key: r,
    ref: s,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: void 0,
    __v: --$e,
    __i: -1,
    __u: 0,
  };
  return (
    (a || o) && ((u.__source = a), (u.__self = o)),
    e.vnode && e.vnode(u),
    u
  );
}
function $({ name: e, class: t, spin: n }) {
  return Q(`span`, {
    class: `ic ${t ?? ``}${n ? ` spin` : ``}`,
    dangerouslySetInnerHTML: {
      __html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${Qe[e] ?? ``}</svg>`,
    },
  });
}
function et({ class: e, children: t, style: n }) {
  return Q(`div`, { class: `card ${e ?? ``}`, style: n, children: t });
}
function tt({ title: e, children: t, noBorder: n, onClick: r, class: i }) {
  return Q(`div`, {
    class: `card-h ${r ? `click` : ``} ${i ?? ``}`,
    style: n ? { borderBottom: 0 } : void 0,
    onClick: r,
    children: [e, t],
  });
}
var nt = () => Q(`span`, { class: `grow` });
function rt({ code: e, label: t }) {
  let n = t === `ERR` ? `err` : xe(typeof e == `number` ? e : null);
  return Q(`span`, {
    class: `code ${n === `neutral` ? `` : n}`,
    children: t ?? (e === null ? `—` : String(e)),
  });
}
function it({ kind: e, children: t }) {
  return Q(`span`, { class: `chip ${e ?? ``}`, children: t });
}
function at({ on: e, onChange: t, label: n }) {
  return Q(`button`, {
    type: `button`,
    role: `switch`,
    "aria-checked": e,
    "aria-label": n,
    class: `sw ${e ? `on` : ``}`,
    onClick: () => t(!e),
  });
}
function ot({ value: e, options: t, onChange: n }) {
  return Q(`div`, {
    class: `seg`,
    children: t.map((t) =>
      Q(
        `button`,
        {
          type: `button`,
          class: `${e === t.id ? `on` : ``} ${t.disabled ? `dis` : ``}`,
          onClick: () => !t.disabled && n(t.id),
          children: [
            t.label,
            t.count !== void 0 && Q(`b`, { children: t.count }),
          ],
        },
        t.id,
      ),
    ),
  });
}
function st({ kind: e, href: t, title: n, onClick: r }) {
  let i = e === `g` ? `G` : `Я`;
  return t
    ? Q(`a`, {
        class: `eng ${e}`,
        href: t,
        target: `_blank`,
        rel: `noopener noreferrer`,
        title: n,
        onClick: r,
        children: i,
      })
    : Q(`span`, { class: `eng ${e}`, style: { opacity: 0.4 }, children: i });
}
function ct({ children: e }) {
  return Q(`div`, {
    class: `note`,
    children: [Q($, { name: `info` }), Q(`span`, { children: e })],
  });
}
function lt({ icon: e, title: t, children: n, action: r }) {
  return Q(`div`, {
    class: `empty`,
    children: [
      Q(`span`, { class: `badge`, children: Q($, { name: e }) }),
      Q(`h3`, { children: t }),
      n && Q(`div`, { style: { maxWidth: `380px` }, children: n }),
      r && Q(`div`, { class: `row`, style: { marginTop: `4px` }, children: r }),
    ],
  });
}
function ut({ w: e, mt: t }) {
  return Q(`div`, { class: `sk`, style: { width: e, marginTop: t } });
}
function dt(e, t) {
  let n = K(null),
    r = K(t);
  r.current = t;
  let i = K((e) => {
    n.current = e;
  }).current;
  return (
    G(() => {
      if (!e) return;
      let t = (e) => {
          let t = n.current;
          t && !t.contains(e.target) && r.current();
        },
        i = (e) => e.key === `Escape` && r.current();
      return (
        document.addEventListener(`mousedown`, t),
        document.addEventListener(`keydown`, i),
        () => {
          (document.removeEventListener(`mousedown`, t),
            document.removeEventListener(`keydown`, i));
        }
      );
    }, [e]),
    i
  );
}
var ft = () => void 0;
function pt(e) {
  ft(e);
}
function mt() {
  let [e, t] = W(null);
  return (
    G(() => {
      let e;
      return (
        (ft = (n) => {
          (t(n),
            window.clearTimeout(e),
            (e = window.setTimeout(() => t(null), 2200)));
        }),
        () => {
          ((ft = () => void 0), window.clearTimeout(e));
        }
      );
    }, []),
    e
      ? Q(`div`, {
          class: `toast`,
          role: `status`,
          children: [Q($, { name: `clipboard-check` }), e],
        })
      : null
  );
}
async function ht(e, t = `Скопировано`) {
  try {
    await navigator.clipboard.writeText(e);
  } catch {
    let t = document.createElement(`textarea`);
    ((t.value = e),
      (t.style.cssText = `position:fixed;opacity:0`),
      document.body.append(t),
      t.select(),
      document.execCommand(`copy`),
      t.remove());
  }
  pt(t);
}
function gt({
  text: e,
  message: t,
  title: n = `Скопировать`,
  disabled: r = !1,
}) {
  return Q(`button`, {
    type: `button`,
    class: `cp ib`,
    style: {
      width: `18px`,
      height: `18px`,
      background: `none`,
      opacity: r ? 0.35 : void 0,
    },
    title: n,
    disabled: r || !e,
    onClick: (n) => {
      (n.stopPropagation(), e && ht(e, t));
    },
    children: Q($, { name: `copy` }),
  });
}
export {
  Ce as A,
  Ne as C,
  De as D,
  ke as E,
  fe as F,
  W as I,
  P as L,
  be as M,
  G as N,
  Se as O,
  K as P,
  v as R,
  X as S,
  Oe as T,
  dt as _,
  gt as a,
  Ze as b,
  nt as c,
  ot as d,
  ut as f,
  pt as g,
  ht as h,
  rt as i,
  we as j,
  xe as k,
  $ as l,
  mt as m,
  tt as n,
  lt as o,
  at as p,
  it as r,
  st as s,
  et as t,
  ct as u,
  Q as v,
  je as w,
  He as x,
  Xe as y,
};
