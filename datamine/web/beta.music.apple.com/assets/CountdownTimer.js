import {
  S as he,
  q as Ie,
  t as De,
  au as ce,
  u as r,
  F as J,
  aO as ve,
  at as Ee,
  T as Te,
  V as pe,
  aG as ke,
  aT as Me,
  $ as T,
  H as a,
  J as d,
  K as f,
  N as m,
  a0 as p,
  O as N,
  Q as _,
  a1 as k,
  R as H,
} from "./main.js";
const fe = 36e5,
  me = 6e4,
  _e = 1e3,
  we = 864e5;
function be(l) {
  let n,
    e,
    t,
    s = l[1].days + "",
    V,
    R,
    c,
    W,
    b,
    M,
    w = l[1].hours + "",
    h,
    g,
    C,
    O,
    I,
    S,
    q = l[1].minutes + "",
    o,
    v,
    y,
    L = l[2].t("ASE.Web.Music.CountdownTimer.Minutes") + "",
    U,
    $,
    A,
    F,
    K = l[1].seconds + "",
    Q,
    ee,
    G,
    P = l[2].t("ASE.Web.Music.CountdownTimer.Seconds") + "",
    Y;
  function te(i, u) {
    return i[1].days === 1 ? Se : Ce;
  }
  let j = te(l),
    D = j(l);
  function ne(i, u) {
    return i[1].hours === 1 ? ge : Ae;
  }
  let z = ne(l),
    E = z(l);
  return {
    c() {
      ((n = _("div")),
        (e = _("div")),
        (t = _("div")),
        (V = k(s)),
        (R = H()),
        (c = _("div")),
        D.c(),
        (W = H()),
        (b = _("div")),
        (M = _("div")),
        (h = k(w)),
        (g = H()),
        (C = _("div")),
        E.c(),
        (O = H()),
        (I = _("div")),
        (S = _("div")),
        (o = k(q)),
        (v = H()),
        (y = _("div")),
        (U = k(L)),
        ($ = H()),
        (A = _("div")),
        (F = _("div")),
        (Q = k(K)),
        (ee = H()),
        (G = _("div")),
        (Y = k(P)),
        this.h());
    },
    l(i) {
      n = f(i, "DIV", { class: !0, "data-testid": !0 });
      var u = m(n);
      e = f(u, "DIV", { class: !0, "data-testid": !0 });
      var B = m(e);
      t = f(B, "DIV", { class: !0 });
      var se = m(t);
      ((V = p(se, s)), se.forEach(r), (R = N(B)), (c = f(B, "DIV", { class: !0 })));
      var le = m(c);
      (D.l(le), le.forEach(r), B.forEach(r), (W = N(u)), (b = f(u, "DIV", { class: !0, "data-testid": !0 })));
      var X = m(b);
      M = f(X, "DIV", { class: !0 });
      var oe = m(M);
      ((h = p(oe, w)), oe.forEach(r), (g = N(X)), (C = f(X, "DIV", { class: !0 })));
      var ae = m(C);
      (E.l(ae), ae.forEach(r), X.forEach(r), (O = N(u)), (I = f(u, "DIV", { class: !0, "data-testid": !0 })));
      var Z = m(I);
      S = f(Z, "DIV", { class: !0 });
      var ie = m(S);
      ((o = p(ie, q)), ie.forEach(r), (v = N(Z)), (y = f(Z, "DIV", { class: !0 })));
      var ue = m(y);
      ((U = p(ue, L)), ue.forEach(r), Z.forEach(r), ($ = N(u)), (A = f(u, "DIV", { class: !0, "data-testid": !0 })));
      var x = m(A);
      F = f(x, "DIV", { class: !0 });
      var re = m(F);
      ((Q = p(re, K)), re.forEach(r), (ee = N(x)), (G = f(x, "DIV", { class: !0 })));
      var de = m(G);
      ((Y = p(de, P)), de.forEach(r), x.forEach(r), u.forEach(r), this.h());
    },
    h() {
      (d(t, "class", "countdown-segment--ordinal svelte-1k3xqc5"),
        d(c, "class", "countdown-segment--duration svelte-1k3xqc5"),
        d(e, "class", "countdown-segment svelte-1k3xqc5"),
        d(e, "data-testid", "countdown-timer-days"),
        d(M, "class", "countdown-segment--ordinal svelte-1k3xqc5"),
        d(C, "class", "countdown-segment--duration svelte-1k3xqc5"),
        d(b, "class", "countdown-segment svelte-1k3xqc5"),
        d(b, "data-testid", "countdown-timer-hours"),
        d(S, "class", "countdown-segment--ordinal svelte-1k3xqc5"),
        d(y, "class", "countdown-segment--duration svelte-1k3xqc5"),
        d(I, "class", "countdown-segment svelte-1k3xqc5"),
        d(I, "data-testid", "countdown-timer-minutes"),
        d(F, "class", "countdown-segment--ordinal svelte-1k3xqc5"),
        d(G, "class", "countdown-segment--duration svelte-1k3xqc5"),
        d(A, "class", "countdown-segment svelte-1k3xqc5"),
        d(A, "data-testid", "countdown-timer-seconds"),
        d(n, "class", "countdown-timer svelte-1k3xqc5"),
        d(n, "data-testid", "countdown-timer"));
    },
    m(i, u) {
      (J(i, n, u),
        a(n, e),
        a(e, t),
        a(t, V),
        a(e, R),
        a(e, c),
        D.m(c, null),
        a(n, W),
        a(n, b),
        a(b, M),
        a(M, h),
        a(b, g),
        a(b, C),
        E.m(C, null),
        a(n, O),
        a(n, I),
        a(I, S),
        a(S, o),
        a(I, v),
        a(I, y),
        a(y, U),
        a(n, $),
        a(n, A),
        a(A, F),
        a(F, Q),
        a(A, ee),
        a(A, G),
        a(G, Y));
    },
    p(i, u) {
      (u & 2 && s !== (s = i[1].days + "") && T(V, s),
        j === (j = te(i)) && D ? D.p(i, u) : (D.d(1), (D = j(i)), D && (D.c(), D.m(c, null))),
        u & 2 && w !== (w = i[1].hours + "") && T(h, w),
        z === (z = ne(i)) && E ? E.p(i, u) : (E.d(1), (E = z(i)), E && (E.c(), E.m(C, null))),
        u & 2 && q !== (q = i[1].minutes + "") && T(o, q),
        u & 4 && L !== (L = i[2].t("ASE.Web.Music.CountdownTimer.Minutes") + "") && T(U, L),
        u & 2 && K !== (K = i[1].seconds + "") && T(Q, K),
        u & 4 && P !== (P = i[2].t("ASE.Web.Music.CountdownTimer.Seconds") + "") && T(Y, P));
    },
    d(i) {
      (i && r(n), D.d(), E.d());
    },
  };
}
function Ce(l) {
  let n = l[2].t("ASE.Web.Music.CountdownTimer.Days") + "",
    e;
  return {
    c() {
      e = k(n);
    },
    l(t) {
      e = p(t, n);
    },
    m(t, s) {
      J(t, e, s);
    },
    p(t, s) {
      s & 4 && n !== (n = t[2].t("ASE.Web.Music.CountdownTimer.Days") + "") && T(e, n);
    },
    d(t) {
      t && r(e);
    },
  };
}
function Se(l) {
  let n = l[2].t("ASE.Web.Music.CountdownTimer.Day") + "",
    e;
  return {
    c() {
      e = k(n);
    },
    l(t) {
      e = p(t, n);
    },
    m(t, s) {
      J(t, e, s);
    },
    p(t, s) {
      s & 4 && n !== (n = t[2].t("ASE.Web.Music.CountdownTimer.Day") + "") && T(e, n);
    },
    d(t) {
      t && r(e);
    },
  };
}
function Ae(l) {
  let n = l[2].t("ASE.Web.Music.CountdownTimer.Hours") + "",
    e;
  return {
    c() {
      e = k(n);
    },
    l(t) {
      e = p(t, n);
    },
    m(t, s) {
      J(t, e, s);
    },
    p(t, s) {
      s & 4 && n !== (n = t[2].t("ASE.Web.Music.CountdownTimer.Hours") + "") && T(e, n);
    },
    d(t) {
      t && r(e);
    },
  };
}
function ge(l) {
  let n = l[2].t("ASE.Web.Music.CountdownTimer.Hour") + "",
    e;
  return {
    c() {
      e = k(n);
    },
    l(t) {
      e = p(t, n);
    },
    m(t, s) {
      J(t, e, s);
    },
    p(t, s) {
      s & 4 && n !== (n = t[2].t("ASE.Web.Music.CountdownTimer.Hour") + "") && T(e, n);
    },
    d(t) {
      t && r(e);
    },
  };
}
function qe(l) {
  let n,
    e = l[0] && !!l[1] && be(l);
  return {
    c() {
      (e && e.c(), (n = ve()));
    },
    l(t) {
      (e && e.l(t), (n = ve()));
    },
    m(t, s) {
      (e && e.m(t, s), J(t, n, s));
    },
    p(t, [s]) {
      t[0] && t[1] ? (e ? e.p(t, s) : ((e = be(t)), e.c(), e.m(n.parentNode, n))) : e && (e.d(1), (e = null));
    },
    i: ce,
    o: ce,
    d(t) {
      (t && r(n), e && e.d(t));
    },
  };
}
function ye(l, n, e) {
  let t,
    s,
    V,
    R,
    { expectedAvailableDateTime: c = null } = n,
    { isReleaseCountdownEnabled: W = !1 } = n;
  const b = Ee(),
    M = Te();
  pe(l, M, (o) => e(2, (R = o)));
  let w = 0,
    h = null,
    g = null;
  function C(o) {
    if (o <= 0) return null;
    const v = Math.floor(o / we),
      y = Math.floor((o % we) / fe),
      L = Math.floor((o % fe) / me),
      U = Math.floor((o % me) / _e);
    return { days: v, hours: y, minutes: L, seconds: U };
  }
  function O(o) {
    return o <= 0 ? null : _e;
  }
  function I() {
    if (!c) {
      e(6, (w = 0));
      return;
    }
    const o = s - Date.now(),
      v = O(o);
    (v !== g && v !== null && ((g = v), S(v)), e(6, (w = o)));
  }
  function S(o) {
    (h !== null && clearInterval(h),
      c &&
        (e(6, (w = s - Date.now())),
        (h = setInterval(() => {
          (I(), w <= 0 && (q(), b("countdownFinished")));
        }, o))));
  }
  function q() {
    h !== null && (clearInterval(h), (h = null), (g = null));
  }
  return (
    ke(() => {
      if (t && c) {
        const o = s - Date.now(),
          v = O(o);
        v !== null && ((g = v), S(v));
      }
      return () => {
        q();
      };
    }),
    (l.$$set = (o) => {
      ("expectedAvailableDateTime" in o && e(4, (c = o.expectedAvailableDateTime)),
        "isReleaseCountdownEnabled" in o && e(5, (W = o.isReleaseCountdownEnabled)));
    }),
    (l.$$.update = () => {
      (l.$$.dirty & 48 && e(0, (t = Me(c, W, Date.now()))),
        l.$$.dirty & 16 && (s = c ? new Date(c).getTime() : 0),
        l.$$.dirty & 64 && e(1, (V = C(w))));
    }),
    [t, V, R, M, c, W, w]
  );
}
class We extends he {
  constructor(n) {
    (super(), Ie(this, n, ye, qe, De, { expectedAvailableDateTime: 4, isReleaseCountdownEnabled: 5 }));
  }
}
export { We as default };
