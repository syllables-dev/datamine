import {
  S as ke,
  q as be,
  t as ve,
  az as Y,
  aq as Z,
  u as R,
  v as Ne,
  x as H,
  y as I,
  aA as we,
  z as le,
  aB as ye,
  aC as Re,
  B as oe,
  aD as C,
  F as z,
  H as T,
  aE as ie,
  I as j,
  aF as Ke,
  J as L,
  K as E,
  N as B,
  O as ee,
  Q as V,
  R as te,
  at as Je,
  aG as Ce,
  aH as re,
  aI as Ie,
  au as g,
  aJ as Se,
  aK as He,
  aL as Pe,
  aM as Le,
  aN as Qe,
  aO as A,
  aP as Me,
  X as Ee,
  Y as Ve,
  Z as ze,
  _ as Fe,
  aQ as Ye,
  aR as ae,
  aS as Ze,
  a3 as We,
} from "./main.js";
import { s as ce } from "./splitIntoChunks.js";
function ue(o, t, l) {
  const e = o.slice();
  ((e[38] = t[l]), (e[41] = l));
  const n = (e[3] + e[41]) * e[4] + e[1];
  return ((e[39] = n), e);
}
function he(o, t, l) {
  const e = o.slice();
  return ((e[42] = t[l]), e);
}
const Xe = (o) => ({ item: o[0] & 128 }),
  fe = (o) => ({ item: o[45] }),
  je = (o) => ({ item: o[0] & 1 }),
  _e = (o) => ({ item: o[45] });
function xe(o) {
  return { c: g, l: g, m: g, p: g, i: g, o: g, d: g };
}
function $e(o) {
  let t;
  const l = o[29].itemComponent,
    e = Se(l, o, o[28], _e);
  return {
    c() {
      e && e.c();
    },
    l(n) {
      e && e.l(n);
    },
    m(n, s) {
      (e && e.m(n, s), (t = !0));
    },
    p(n, s) {
      e && e.p && (!t || s[0] & 268435457) && He(e, l, n, n[28], t ? Le(l, n[28], s, je) : Pe(n[28]), _e);
    },
    i(n) {
      t || (I(e, n), (t = !0));
    },
    o(n) {
      (H(e, n), (t = !1));
    },
    d(n) {
      e && e.d(n);
    },
  };
}
function et(o) {
  return { c: g, l: g, m: g, p: g, i: g, o: g, d: g };
}
function tt(o) {
  let t,
    l =
      '<div data-testid="placeholder-artwork" class="placeholder-artwork svelte-42hu87"></div> <div class="placeholder-details svelte-42hu87"></div>';
  return {
    c() {
      ((t = V("div")), (t.innerHTML = l));
    },
    l(e) {
      ((t = E(e, "DIV", { "data-svelte-h": !0 })), Me(t) !== "svelte-1alm0pv" && (t.innerHTML = l));
    },
    m(e, n) {
      z(e, t, n);
    },
    p: g,
    i: g,
    o: g,
    d(e) {
      e && R(t);
    },
  };
}
function lt(o) {
  let t,
    l,
    e = o[45] && me(o);
  return {
    c() {
      (e && e.c(), (t = A()));
    },
    l(n) {
      (e && e.l(n), (t = A()));
    },
    m(n, s) {
      (e && e.m(n, s), z(n, t, s), (l = !0));
    },
    p(n, s) {
      n[45]
        ? e
          ? (e.p(n, s), s[0] & 128 && I(e, 1))
          : ((e = me(n)), e.c(), I(e, 1), e.m(t.parentNode, t))
        : e &&
          (le(),
          H(e, 1, 1, () => {
            e = null;
          }),
          oe());
    },
    i(n) {
      l || (I(e), (l = !0));
    },
    o(n) {
      (H(e), (l = !1));
    },
    d(n) {
      (n && R(t), e && e.d(n));
    },
  };
}
function me(o) {
  let t;
  const l = o[29].itemComponent,
    e = Se(l, o, o[28], fe);
  return {
    c() {
      e && e.c();
    },
    l(n) {
      e && e.l(n);
    },
    m(n, s) {
      (e && e.m(n, s), (t = !0));
    },
    p(n, s) {
      e && e.p && (!t || s[0] & 268435584) && He(e, l, n, n[28], t ? Le(l, n[28], s, Xe) : Pe(n[28]), fe);
    },
    i(n) {
      t || (I(e, n), (t = !0));
    },
    o(n) {
      (H(e, n), (t = !1));
    },
    d(n) {
      e && e.d(n);
    },
  };
}
function ot(o) {
  let t,
    l =
      '<div data-testid="placeholder-artwork" class="placeholder-artwork svelte-42hu87"></div> <div class="placeholder-details svelte-42hu87"></div>';
  return {
    c() {
      ((t = V("div")), (t.innerHTML = l));
    },
    l(e) {
      ((t = E(e, "DIV", { "data-svelte-h": !0 })), Me(t) !== "svelte-1alm0pv" && (t.innerHTML = l));
    },
    m(e, n) {
      z(e, t, n);
    },
    p: g,
    i: g,
    o: g,
    d(e) {
      e && R(t);
    },
  };
}
function de(o, t) {
  let l,
    e,
    n,
    s,
    a = {
      ctx: t,
      current: null,
      token: null,
      hasCatch: !0,
      pending: ot,
      then: lt,
      catch: tt,
      value: 45,
      blocks: [, , ,],
    };
  return (
    Y((n = t[42]), a),
    {
      key: o,
      first: null,
      c() {
        ((l = A()), (e = A()), a.block.c(), this.h());
      },
      l(f) {
        ((l = A()), (e = A()), a.block.l(f), this.h());
      },
      h() {
        this.first = l;
      },
      m(f, i) {
        (z(f, l, i),
          z(f, e, i),
          a.block.m(f, (a.anchor = i)),
          (a.mount = () => e.parentNode),
          (a.anchor = e),
          (s = !0));
      },
      p(f, i) {
        ((t = f), (a.ctx = t), (i[0] & 128 && n !== (n = t[42]) && Y(n, a)) || we(a, t, i));
      },
      i(f) {
        s || (I(a.block), (s = !0));
      },
      o(f) {
        for (let i = 0; i < 3; i += 1) {
          const b = a.blocks[i];
          H(b);
        }
        s = !1;
      },
      d(f) {
        (f && (R(l), R(e)), a.block.d(f), (a.token = null), (a = null));
      },
    }
  );
}
function ge(o, t) {
  let l,
    e = [],
    n = new Map(),
    s,
    a = `${t[39]}px`,
    f = `${t[2]}px`,
    i,
    b = Z(t[38].rowItems);
  const y = (h) => h[42];
  for (let h = 0; h < b.length; h += 1) {
    let c = he(t, b, h),
      d = y(c);
    n.set(d, (e[h] = de(d, c)));
  }
  return {
    key: o,
    first: null,
    c() {
      l = V("div");
      for (let h = 0; h < e.length; h += 1) e[h].c();
      ((s = te()), this.h());
    },
    l(h) {
      l = E(h, "DIV", { class: !0, "data-testid": !0 });
      var c = B(l);
      for (let d = 0; d < e.length; d += 1) e[d].l(c);
      ((s = ee(c)), c.forEach(R), this.h());
    },
    h() {
      (L(l, "class", "virtual-row svelte-42hu87"),
        L(l, "data-testid", "lockup-virtual-scrolling-row"),
        C(l, "contain", "strict"),
        C(l, "top", a),
        C(l, "height", f),
        (this.first = l));
    },
    m(h, c) {
      z(h, l, c);
      for (let d = 0; d < e.length; d += 1) e[d] && e[d].m(l, null);
      (T(l, s), (i = !0));
    },
    p(h, c) {
      ((t = h),
        c[0] & 268435584 && ((b = Z(t[38].rowItems)), le(), (e = ye(e, c, y, 1, t, b, n, l, Re, de, s, he)), oe()),
        c[0] & 154 && a !== (a = `${t[39]}px`) && C(l, "top", a),
        c[0] & 4 && f !== (f = `${t[2]}px`) && C(l, "height", f));
    },
    i(h) {
      if (!i) {
        for (let c = 0; c < b.length; c += 1) I(e[c]);
        i = !0;
      }
    },
    o(h) {
      for (let c = 0; c < e.length; c += 1) H(e[c]);
      i = !1;
    },
    d(h) {
      h && R(l);
      for (let c = 0; c < e.length; c += 1) e[c].d();
    },
  };
}
function nt(o) {
  let t,
    l,
    e,
    n,
    s,
    a,
    f,
    i = [],
    b = new Map(),
    y = `${o[5]}px`,
    h = `${o[1]}px`,
    c,
    d,
    U,
    p = {
      ctx: o,
      current: null,
      token: null,
      hasCatch: !1,
      pending: et,
      then: $e,
      catch: xe,
      value: 45,
      blocks: [, , ,],
    };
  Y((a = o[0][0] ?? o[8](0)), p);
  let w = Z(o[7]);
  const P = (m) => m[38].id;
  for (let m = 0; m < w.length; m += 1) {
    let u = ue(o, w, m),
      k = P(u);
    b.set(k, (i[m] = ge(k, u)));
  }
  return {
    c() {
      ((t = V("div")), (l = V("div")), (e = V("div")), (n = te()), (s = V("div")), p.block.c(), (f = te()));
      for (let m = 0; m < i.length; m += 1) i[m].c();
      this.h();
    },
    l(m) {
      t = E(m, "DIV", { "data-testid": !0, class: !0, id: !0 });
      var u = B(t);
      l = E(u, "DIV", { "data-testid": !0, class: !0 });
      var k = B(l);
      ((e = E(k, "DIV", { class: !0 })), B(e).forEach(R), (n = ee(k)), (s = E(k, "DIV", { class: !0 })));
      var F = B(s);
      (p.block.l(F), F.forEach(R), (f = ee(k)));
      for (let M = 0; M < i.length; M += 1) i[M].l(k);
      (k.forEach(R), u.forEach(R), this.h());
    },
    h() {
      (L(e, "class", "spacer svelte-42hu87"),
        L(s, "class", "virtual-row svelte-42hu87"),
        C(s, "visibility", "hidden"),
        C(s, "contain", "content"),
        L(l, "data-testid", "virtual-rows"),
        L(l, "class", "virtual-rows svelte-42hu87"),
        C(l, "min-height", y),
        L(t, "data-testid", "lockup-virtual-scrolling-component"),
        L(t, "class", "scrollable-container svelte-42hu87"),
        L(t, "id", "scrollable-page-override"),
        C(t, "--topSpacerHeight", h));
    },
    m(m, u) {
      (z(m, t, u),
        T(t, l),
        T(l, e),
        T(l, n),
        T(l, s),
        p.block.m(s, (p.anchor = null)),
        (p.mount = () => s),
        (p.anchor = null),
        T(l, f));
      for (let k = 0; k < i.length; k += 1) i[k] && i[k].m(l, null);
      (o[30](t),
        (c = !0),
        d ||
          ((U = [
            ie(o[9].call(null, s)),
            j(s, "virtualScrollResize", o[12]),
            j(t, "scroll", Ke(o[10], 10)),
            ie(o[9].call(null, t)),
            j(t, "virtualScrollResize", o[11]),
          ]),
          (d = !0)));
    },
    p(m, u) {
      ((o = m),
        (p.ctx = o),
        (u[0] & 1 && a !== (a = o[0][0] ?? o[8](0)) && Y(a, p)) || we(p, o, u),
        u[0] & 268435614 && ((w = Z(o[7])), le(), (i = ye(i, u, P, 1, o, w, b, l, Re, ge, null, ue)), oe()),
        u[0] & 32 && y !== (y = `${o[5]}px`) && C(l, "min-height", y),
        u[0] & 2 && h !== (h = `${o[1]}px`) && C(t, "--topSpacerHeight", h));
    },
    i(m) {
      if (!c) {
        I(p.block);
        for (let u = 0; u < w.length; u += 1) I(i[u]);
        c = !0;
      }
    },
    o(m) {
      for (let u = 0; u < 3; u += 1) {
        const k = p.blocks[u];
        H(k);
      }
      for (let u = 0; u < i.length; u += 1) H(i[u]);
      c = !1;
    },
    d(m) {
      (m && R(t), p.block.d(), (p.token = null), (p = null));
      for (let u = 0; u < i.length; u += 1) i[u].d();
      (o[30](null), (d = !1), Ne(U));
    },
  };
}
const x =
    typeof window < "u" && window.ResizeObserver
      ? new window.ResizeObserver((o) => {
          for (const t of o) {
            const l = t?.borderBoxSize[0].blockSize ?? t.contentRect.height,
              e = window.getComputedStyle(t.target),
              n = parseInt(e.getPropertyValue("--virtualRowColumns")),
              s = parseInt(e.getPropertyValue("--virtualRowGridGap")),
              a = new CustomEvent("virtualScrollResize", { detail: { height: l, columns: n, gap: s } });
            t.target.dispatchEvent(a);
          }
        })
      : null,
  O = 100,
  pe = 500,
  $ = 2e3;
function st(o, t, l) {
  let e,
    n,
    s,
    a,
    f,
    i,
    b,
    y,
    h,
    c,
    d,
    { $$slots: U = {}, $$scope: p } = t,
    { items: w = [] } = t,
    { total: P = 0 } = t,
    { getPage: m } = t,
    { log: u } = t;
  const k = Je();
  let { topSpacerHeight: F = 32 } = t,
    M,
    N = 0,
    K = 0,
    W = 0,
    X = 0,
    J = 0,
    ne = [],
    G;
  const se = (r) => {
      r.forEach((_) => {
        _.forEach((v) => {
          w[v] || q(v);
        });
      });
    },
    Q = (r, _, v) => (r === "top" ? Math.floor : Math.ceil)(_ / v),
    De = (r, _) => {
      try {
        return ce(r, _);
      } catch {
        return [[]];
      }
    },
    Oe = (r) => r.map((_, v) => ({ rowItems: _.map((S) => w[S] ?? q(S)), id: `row-${b + v}` })),
    q = async (r) => {
      const _ = Math.floor(r / O),
        v = r % O;
      if (!G[_]) {
        const S = _ * O;
        G[_] = (async () => {
          const { items: D } = await Te(S);
          return (k("pageUpdate", D), D);
        })();
      }
      try {
        const D = (await G[_])[v];
        return (D && l(0, (w[r] = D), w), D);
      } catch {
        return (delete G[_], null);
      }
    },
    Te = async (r) => {
      try {
        const { items: _, next: v, total: S } = (await m({ offset: r, limit: O })) || {};
        return { items: _, next: v, total: S };
      } catch (_) {
        return (u.error("Loading Library Items Failed", _), {});
      }
    },
    Ae = (r) => {
      if (x)
        return (
          x.observe(r, { box: "border-box" }),
          {
            destroy: () => {
              x.unobserve(r);
            },
          }
        );
    },
    Ge = () => {
      l(17, (K = M?.scrollTop));
    },
    qe = (r) => {
      const { height: _, gap: v, columns: S } = r.detail;
      (l(16, (N = _)), l(19, (X = v)), l(18, (W = S)));
    },
    Be = (r) => {
      l(2, (J = r.detail.height));
    };
  (Ce(() => {
    re.set(!0);
    const r = O;
    if (!(P <= r))
      if (P <= pe) {
        const _ = Math.min(P, pe);
        for (let v = r; v < _; v++) q(v);
      } else q(r);
  }),
    Ie(() => {
      re.set(!1);
    }));
  function Ue(r) {
    Qe[r ? "unshift" : "push"](() => {
      ((M = r), l(6, M));
    });
  }
  return (
    (o.$$set = (r) => {
      ("items" in r && l(0, (w = r.items)),
        "total" in r && l(13, (P = r.total)),
        "getPage" in r && l(14, (m = r.getPage)),
        "log" in r && l(15, (u = r.log)),
        "topSpacerHeight" in r && l(1, (F = r.topSpacerHeight)),
        "$$scope" in r && l(28, (p = r.$$scope)));
    }),
    (o.$$.update = () => {
      (o.$$.dirty[0] & 1 &&
        (G = ce(w, O).map((r) => {
          if (!r.some((_) => _ === null)) return new Promise((_) => _(r));
        })),
        o.$$.dirty[0] & 8193 && l(27, (e = [...Array(Math.max(w.length, P)).keys()])),
        o.$$.dirty[0] & 134479872 && l(22, (n = De(e, W))),
        o.$$.dirty[0] & 524292 && l(4, (s = J > 0 ? J + X : null)),
        o.$$.dirty[0] & 4194322 && l(5, (a = s * n.length + F)),
        o.$$.dirty[0] & 131072 && l(26, (f = Math.max(0, K - $))),
        o.$$.dirty[0] & 196640 && l(25, (i = Math.min(K + N + $, a))),
        o.$$.dirty[0] & 67108880 && l(3, (b = Q("top", f, s))),
        o.$$.dirty[0] & 33554448 && l(21, (y = Q("bottom", i, s))),
        o.$$.dirty[0] & 6291464 && l(7, (ne = Oe(n.slice(b, y)))),
        o.$$.dirty[0] & 65536 && l(24, (h = N + 2 * $)),
        o.$$.dirty[0] & 83886096 && l(23, (c = Q("top", Math.max(0, f - h), s))),
        o.$$.dirty[0] & 50331696 && l(20, (d = Q("bottom", Math.min(i + h, a), s))),
        o.$$.dirty[0] & 15728648 && c > 0 && d > 0 && (se(n.slice(c, b)), se(n.slice(y, d))));
    }),
    [w, F, J, b, s, a, M, ne, q, Ae, Ge, qe, Be, P, m, u, N, K, W, X, d, y, n, c, h, i, f, e, p, U, Ue]
  );
}
class it extends ke {
  constructor(t) {
    (super(),
      be(this, t, st, nt, ve, { items: 0, total: 13, getPage: 14, log: 15, topSpacerHeight: 1 }, null, [-1, -1]));
  }
}
function rt(o) {
  let t, l;
  return (
    (t = new Ze({ props: { item: o[5] } })),
    {
      c() {
        Fe(t.$$.fragment);
      },
      l(e) {
        ze(t.$$.fragment, e);
      },
      m(e, n) {
        (Ve(t, e, n), (l = !0));
      },
      p(e, n) {
        const s = {};
        (n & 32 && (s.item = e[5]), t.$set(s));
      },
      i(e) {
        l || (I(t.$$.fragment, e), (l = !0));
      },
      o(e) {
        (H(t.$$.fragment, e), (l = !1));
      },
      d(e) {
        Ee(t, e);
      },
    }
  );
}
function at(o) {
  let t, l;
  return (
    (t = new it({
      props: {
        items: o[0],
        getPage: o[1],
        total: o[2],
        log: o[3],
        topSpacerHeight: 10,
        $$slots: { itemComponent: [rt, ({ item: e }) => ({ 5: e }), ({ item: e }) => (e ? 32 : 0)] },
        $$scope: { ctx: o },
      },
    })),
    t.$on("pageUpdate", o[4]),
    {
      c() {
        Fe(t.$$.fragment);
      },
      l(e) {
        ze(t.$$.fragment, e);
      },
      m(e, n) {
        (Ve(t, e, n), (l = !0));
      },
      p(e, [n]) {
        const s = {};
        (n & 1 && (s.items = e[0]),
          n & 2 && (s.getPage = e[1]),
          n & 4 && (s.total = e[2]),
          n & 96 && (s.$$scope = { dirty: n, ctx: e }),
          t.$set(s));
      },
      i(e) {
        l || (I(t.$$.fragment, e), (l = !0));
      },
      o(e) {
        (H(t.$$.fragment, e), (l = !1));
      },
      d(e) {
        Ee(t, e);
      },
    }
  );
}
function ct(o, t, l) {
  const e = Ye("<LockupVirtualScroll>");
  let { items: n } = t,
    { getPage: s } = t,
    { total: a } = t;
  (Ce(() => {
    ae.set(!0);
  }),
    Ie(() => {
      ae.set(!1);
    }));
  function f(i) {
    We.call(this, o, i);
  }
  return (
    (o.$$set = (i) => {
      ("items" in i && l(0, (n = i.items)),
        "getPage" in i && l(1, (s = i.getPage)),
        "total" in i && l(2, (a = i.total)));
    }),
    [n, s, a, e, f]
  );
}
class ft extends ke {
  constructor(t) {
    (super(), be(this, t, ct, at, ve, { items: 0, getPage: 1, total: 2 }));
  }
}
export { ft as default };
