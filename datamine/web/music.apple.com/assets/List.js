import {
  S as Fe,
  q as Ve,
  t as He,
  aq as We,
  u as d,
  v as mt,
  x as h,
  y as _,
  z as _e,
  aB as lr,
  aC as Br,
  B as he,
  J as f,
  E as V,
  aD as ze,
  F as P,
  H as b,
  I as Me,
  aE as et,
  aF as Or,
  K as I,
  N as v,
  O as Z,
  Q as S,
  R as J,
  at as Et,
  aG as At,
  az as yt,
  aA as nr,
  aN as Ut,
  au as oe,
  aJ as or,
  aK as ar,
  aL as cr,
  aM as ur,
  b8 as Qe,
  b9 as Dt,
  ba as Ke,
  bb as Xe,
  bc as Ct,
  bd as qe,
  be as Ge,
  bf as xe,
  as as ni,
  av as zr,
  X as H,
  Y as B,
  Z as z,
  _ as O,
  bu as Wr,
  bv as ut,
  aI as ft,
  bw as ct,
  $ as ke,
  a0 as we,
  a1 as ye,
  bx as Tt,
  C as It,
  w as Kr,
  by as Ur,
  V as De,
  bz as jr,
  bA as Pt,
  T as Ze,
  aQ as Lt,
  bB as tt,
  bC as _t,
  bD as qr,
  aH as St,
  m as wt,
  aO as Re,
  bE as Gr,
  bF as jt,
  bG as Zr,
  bH as Jr,
  bI as Qr,
  bo as fr,
  aX as dr,
  bi as Mt,
  bJ as mr,
  bK as Ft,
  bL as qt,
  bM as Gt,
  bN as _r,
  bO as Yr,
  bP as hr,
  bQ as Zt,
  bR as gr,
  bS as Wt,
  bT as Xr,
  aR as oi,
  bU as xr,
  bV as pr,
  bW as br,
  bX as es,
  bY as ts,
  bZ as it,
  b_ as Je,
  a3 as vr,
  bk as is,
  b$ as rs,
  c0 as dt,
  c1 as ss,
  c2 as ls,
  c3 as ns,
  c4 as kr,
  c5 as os,
  c6 as as,
  c7 as cs,
  c8 as us,
  ag as fs,
  aj as ds,
  c9 as Kt,
  ca as ms,
  cb as kt,
  cc as _s,
  cd as wr,
  ce as hs,
  cf as ai,
  cg as gs,
  ch as ps,
  ar as Vt,
  ci as bs,
  cj as vs,
  ck as ks,
  cl as ws,
  cm as ys,
  cn as yr,
  co as Is,
  cp as Ss,
  af as Ot,
  cq as Es,
  cr as As,
  cs as Ds,
  ct as Cs,
  cu as Ts,
  cv as Ps,
  cw as ci,
  aw as Ir,
  a2 as Ls,
  b4 as Ms,
  cx as ui,
  cy as Fs,
  cz as Vs,
  cA as $s,
  cB as Ns,
  cC as Rs,
  cD as Ye,
  bg as Hs,
  cE as Bs,
  cF as Os,
  cG as zs,
  cH as Ws,
  cI as fi,
} from "./main.js";
import { s as Ks } from "./splitIntoChunks.js";
function Us(s, e) {
  const t = [];
  if (e)
    for (let i = 0; i < e.length; i++) {
      const r = e[i],
        l = Array.isArray(r) ? r[0] : r;
      Array.isArray(r) && r.length > 1 ? t.push(l(s, r[1])) : t.push(l(s));
    }
  return {
    update(i) {
      if (((i && i.length) || 0) !== t.length) throw new Error("You must not change the length of an actions array.");
      if (i)
        for (let r = 0; r < i.length; r++) {
          const l = t[r];
          if (l && l.update) {
            const n = i[r];
            Array.isArray(n) && n.length > 1 ? l.update(n[1]) : l.update();
          }
        }
    },
    destroy() {
      for (let i = 0; i < t.length; i++) {
        const r = t[i];
        r && r.destroy && r.destroy();
      }
    },
  };
}
function di(s, e, t) {
  const i = s.slice();
  ((i[53] = e[t]), (i[57] = t));
  const r = i[8] + i[57];
  i[54] = r;
  const l = i[54] * i[2];
  return ((i[55] = l), i);
}
const js = (s) => ({
    item: s[0] & 2048,
    itemIdx: s[0] & 2304,
    visibleItems: s[0] & 2048,
    isSelected: s[0] & 2049,
    handleClick: s[0] & 2048,
  }),
  mi = (s) => ({
    item: s[58],
    itemIdx: s[54],
    visibleItems: s[11],
    isSelected: s[0] === s[58]?.id,
    handleClick: s[15](s[57]),
  }),
  qs = (s) => ({ itemIdx: s[0] & 2304 }),
  _i = (s) => ({ itemIdx: s[54] });
function Gs(s) {
  return { c: oe, l: oe, m: oe, p: oe, i: oe, o: oe, d: oe };
}
function Zs(s) {
  let e;
  const t = s[38].itemComponent,
    i = or(t, s, s[37], mi);
  return {
    c() {
      i && i.c();
    },
    l(r) {
      i && i.l(r);
    },
    m(r, l) {
      (i && i.m(r, l), (e = !0));
    },
    p(r, l) {
      i && i.p && (!e || (l[0] & 2305) | (l[1] & 64)) && ar(i, t, r, r[37], e ? ur(t, r[37], l, js) : cr(r[37]), mi);
    },
    i(r) {
      e || (_(i, r), (e = !0));
    },
    o(r) {
      (h(i, r), (e = !1));
    },
    d(r) {
      i && i.d(r);
    },
  };
}
function Js(s) {
  let e;
  const t = s[38].placeholder,
    i = or(t, s, s[37], _i);
  return {
    c() {
      i && i.c();
    },
    l(r) {
      i && i.l(r);
    },
    m(r, l) {
      (i && i.m(r, l), (e = !0));
    },
    p(r, l) {
      i && i.p && (!e || (l[0] & 2304) | (l[1] & 64)) && ar(i, t, r, r[37], e ? ur(t, r[37], l, qs) : cr(r[37]), _i);
    },
    i(r) {
      e || (_(i, r), (e = !0));
    },
    o(r) {
      (h(i, r), (e = !1));
    },
    d(r) {
      i && i.d(r);
    },
  };
}
function hi(s, e) {
  let t,
    i,
    r,
    l,
    n = `${e[55]}px`,
    a = `${e[2]}px`,
    o,
    c = {
      ctx: e,
      current: null,
      token: null,
      hasCatch: !1,
      pending: Js,
      then: Zs,
      catch: Gs,
      value: 58,
      blocks: [, , ,],
    };
  return (
    yt((i = e[53]), c),
    {
      key: s,
      first: null,
      c() {
        ((t = S("div")), c.block.c(), (r = J()), this.h());
      },
      l(u) {
        t = I(u, "DIV", { class: !0, "data-testid": !0, role: !0 });
        var m = v(t);
        (c.block.l(m), (r = Z(m)), m.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "virtual-row svelte-zsv6m4"),
          f(t, "data-testid", "virtual-row"),
          f(t, "role", (l = e[7] ? "rowgroup" : null)),
          ze(t, "contain", "strict"),
          ze(t, "top", n),
          ze(t, "min-height", a),
          (this.first = t));
      },
      m(u, m) {
        (P(u, t, m), c.block.m(t, (c.anchor = null)), (c.mount = () => t), (c.anchor = r), b(t, r), (o = !0));
      },
      p(u, m) {
        ((e = u),
          (c.ctx = e),
          (m[0] & 2048 && i !== (i = e[53]) && yt(i, c)) || nr(c, e, m),
          (!o || (m[0] & 128 && l !== (l = e[7] ? "rowgroup" : null))) && f(t, "role", l),
          m[0] & 2308 && n !== (n = `${e[55]}px`) && ze(t, "top", n),
          m[0] & 4 && a !== (a = `${e[2]}px`) && ze(t, "min-height", a));
      },
      i(u) {
        o || (_(c.block), (o = !0));
      },
      o(u) {
        for (let m = 0; m < 3; m += 1) {
          const k = c.blocks[m];
          h(k);
        }
        o = !1;
      },
      d(u) {
        (u && d(t), c.block.d(), (c.token = null), (c = null));
      },
    }
  );
}
function Qs(s) {
  let e,
    t,
    i,
    r = [],
    l = new Map(),
    n,
    a,
    o = `${s[9]}px`,
    c = `${s[2]}px`,
    u,
    m,
    k,
    E,
    g,
    T,
    w = We(s[11]);
  const A = (y) => y[53];
  for (let y = 0; y < w.length; y += 1) {
    let p = di(s, w, y),
      F = A(p);
    l.set(F, (r[y] = hi(F, p)));
  }
  return {
    c() {
      ((e = S("div")), (t = S("div")), (i = S("div")));
      for (let y = 0; y < r.length; y += 1) r[y].c();
      ((u = J()), (m = S("div")), this.h());
    },
    l(y) {
      e = I(y, "DIV", { class: !0, "data-testid": !0, tabindex: !0 });
      var p = v(e);
      t = I(p, "DIV", { class: !0, id: !0 });
      var F = v(t);
      i = I(F, "DIV", { class: !0, "data-testid": !0, role: !0, "aria-rowcount": !0 });
      var te = v(i);
      for (let N = 0; N < r.length; N += 1) r[N].l(te);
      (te.forEach(d),
        (u = Z(F)),
        (m = I(F, "DIV", { class: !0 })),
        v(m).forEach(d),
        F.forEach(d),
        p.forEach(d),
        this.h());
    },
    h() {
      (f(i, "class", "virtual-rows svelte-zsv6m4"),
        f(i, "data-testid", "virtual-rows"),
        f(i, "role", (n = s[7] ? "grid" : null)),
        f(i, "aria-rowcount", (a = s[7] ? s[1] : null)),
        V(i, "row-zebra-striping", s[5]),
        ze(i, "min-height", o),
        ze(i, "--rowHeight", c),
        f(m, "class", "svelte-zsv6m4"),
        V(m, "bottom-spacer-hidden", s[3]),
        ze(m, "height", "10px"),
        f(t, "class", "scrollable-container svelte-zsv6m4"),
        f(t, "id", "scrollable-page-override"),
        ze(t, "contain", "layout"),
        f(e, "class", "container svelte-zsv6m4"),
        f(e, "data-testid", "container"),
        f(e, "tabindex", "0"),
        V(e, "scrollable-container-constrained-width", s[4]));
    },
    m(y, p) {
      (P(y, e, p), b(e, t), b(t, i));
      for (let F = 0; F < r.length; F += 1) r[F] && r[F].m(i, null);
      (b(t, u),
        b(t, m),
        s[39](t),
        (E = !0),
        g ||
          ((T = [
            Me(t, "scroll", Or(s[14], 10)),
            et(s[12].call(null, t)),
            Me(t, "virtualScrollResize", s[13]),
            Me(e, "keydown", s[17]),
            Me(e, "keyup", s[16]),
            et((k = Us.call(null, e, s[6]))),
          ]),
          (g = !0)));
    },
    p(y, p) {
      ((p[0] & 35205) | (p[1] & 64) &&
        ((w = We(y[11])), _e(), (r = lr(r, p, A, 1, y, w, l, i, Br, hi, null, di)), he()),
        (!E || (p[0] & 128 && n !== (n = y[7] ? "grid" : null))) && f(i, "role", n),
        (!E || (p[0] & 130 && a !== (a = y[7] ? y[1] : null))) && f(i, "aria-rowcount", a),
        (!E || p[0] & 32) && V(i, "row-zebra-striping", y[5]),
        p[0] & 512 && o !== (o = `${y[9]}px`) && ze(i, "min-height", o),
        p[0] & 4 && c !== (c = `${y[2]}px`) && ze(i, "--rowHeight", c),
        (!E || p[0] & 8) && V(m, "bottom-spacer-hidden", y[3]),
        k && Qe(k.update) && p[0] & 64 && k.update.call(null, y[6]),
        (!E || p[0] & 16) && V(e, "scrollable-container-constrained-width", y[4]));
    },
    i(y) {
      if (!E) {
        for (let p = 0; p < w.length; p += 1) _(r[p]);
        E = !0;
      }
    },
    o(y) {
      for (let p = 0; p < r.length; p += 1) h(r[p]);
      E = !1;
    },
    d(y) {
      y && d(e);
      for (let p = 0; p < r.length; p += 1) r[p].d();
      (s[39](null), (g = !1), mt(T));
    },
  };
}
const zt =
    typeof window < "u" && window.ResizeObserver
      ? new window.ResizeObserver((s) => {
          for (const e of s) {
            const t = e?.borderBoxSize[0].blockSize ?? e.contentRect.height,
              i = new CustomEvent("virtualScrollResize", { detail: { height: t } });
            e.target.dispatchEvent(i);
          }
        })
      : null,
  gi = 500;
function Ys(s, e, t) {
  let i,
    r,
    l,
    n,
    a,
    o,
    c,
    u,
    m,
    k,
    E,
    { $$slots: g = {}, $$scope: T } = e;
  const w = Et();
  let { items: A } = e,
    { itemCount: y } = e,
    { itemHeight: p } = e,
    { amountToFetch: F } = e,
    { bottomSpacerHidden: te = !1 } = e,
    { bufferHeight: N } = e,
    { fetchIntentFn: G } = e,
    { selectedItemId: W = null } = e,
    { log: K } = e,
    { jet: ie } = e,
    { overrideKeydown: fe = null } = e,
    { restrainContainerWidth: X = !1 } = e,
    { rowZebraStriping: ae = !1 } = e,
    { use: be = [] } = e,
    { allowCountUpdates: re = !1 } = e,
    { useManualPagination: j = !0 } = e,
    { pageMetadata: le = null } = e,
    { setAriaAttributes: Le = !1 } = e,
    R = 0,
    ce,
    U = 0,
    Y = 0,
    x;
  const q = (D, se, me) => D.slice(se, me).map((Se) => A[Se] ?? de(Se)),
    pe = (D, se, me) => {
      se > 0 &&
        me > 0 &&
        (D.slice(se, o).forEach((Se) => {
          A[Se] || de(Se);
        }),
        D.slice(c, me).forEach((Se) => {
          A[Se] || de(Se);
        }));
    },
    Ce = (D, se, me) => (D === "top" ? Math.floor : Math.ceil)(se / me),
    de = async (D) => {
      const se = Math.floor(D / F),
        me = D % F;
      if (!x[se]) {
        const Se = se * F;
        x[se] = (async () => {
          await x?.[se - 1];
          const { items: Ne } = await Ee(Se);
          return Ne;
        })();
      }
      try {
        const Ne = (await x[se])[me];
        return (Ne && t(18, (A[D] = Ne), A), Ne);
      } catch {
        return (delete x[se], null);
      }
    },
    Ee = async (D) => {
      if (j)
        try {
          const se = G({ offset: D, limit: F }),
            { items: me, next: Se, total: Ne } = await ie.dispatch(se);
          return (w("fetchComplete", { items: me, offset: D }), { items: me, next: Se, total: Ne });
        } catch (se) {
          return (K.error("Loading Paginated Items Failed", se), {});
        }
      else if (i) {
        const se = G({ path: i, limit: F });
        try {
          const me = await ie.dispatch(se);
          i = me.next;
          const { items: Se } = me;
          return (w("fetchComplete", { items: Se, offset: D }), { items: Se, next: i });
        } catch (me) {
          return (K.error("Loading Paginated Items Failed", me), {});
        }
      } else
        re && (K.warn("No more pages to fetch, updating scroll list total count."), w("updateItemsCount", A.length));
    },
    ve = (D) => {
      if (zt)
        return (
          zt.observe(D, { box: "border-box" }),
          {
            destroy: () => {
              zt.unobserve(D);
            },
          }
        );
    },
    ne = (D) => {
      const { height: se } = D.detail;
      t(28, (U = se));
    },
    Q = () => {
      t(29, (Y = ce?.scrollTop));
    };
  function ue(D, se) {
    const { item: me } = D.detail,
      { id: Se } = me;
    (t(0, (W = Se)), (R = se), w("select", { id: W, scrollTop: ce.scrollTop }));
  }
  const C = (D) => (se) => ue(se, D),
    L = { shift: !1, tab: !1 },
    Be = (D, se) => {
      D === "Shift" ? (L.shift = se) : D === "Tab" && (L.tab = se);
    },
    Ie = () => L.shift && L.tab;
  function Te(D) {
    (D.key === "Tab" || D.key === "Shift") && (D.preventDefault(), Be(D.key, !1));
  }
  function Pe(D) {
    if (fe) {
      fe(D);
      return;
    }
    (D.key === "ArrowUp" || D.key === "ArrowDown") && D.preventDefault();
    const se = D.key === "Tab" && D.shiftKey && R === 0,
      me = D.key === "Tab" && !D.shiftKey && R === A.length - 1,
      Se = se || me;
    switch ((D.key === "Tab" && !Se && D.preventDefault(), Be(D.key, !0), D.key)) {
      case "ArrowUp":
        R = Math.max(R - 1, 0);
        break;
      case "ArrowDown":
        R = Math.min(R + 1, A.length - 1);
        break;
      case "Tab":
        Ie() ? (R = Math.max(R - 1, 0)) : (R = Math.min(R + 1, A.length - 1));
        break;
    }
    A[R]?.id && (t(0, (W = A[R].id)), w("select", { id: W, scrollTop: ce.scrollTop }));
  }
  At(() => {
    const D = F;
    if (!(y <= D))
      if (j && y <= gi) {
        const se = Math.min(y, gi);
        for (let me = D; me < se; me++) de(me);
      } else de(D);
  });
  function Oe(D) {
    Ut[D ? "unshift" : "push"](() => {
      ((ce = D), t(10, ce));
    });
  }
  return (
    (s.$$set = (D) => {
      ("items" in D && t(18, (A = D.items)),
        "itemCount" in D && t(1, (y = D.itemCount)),
        "itemHeight" in D && t(2, (p = D.itemHeight)),
        "amountToFetch" in D && t(19, (F = D.amountToFetch)),
        "bottomSpacerHidden" in D && t(3, (te = D.bottomSpacerHidden)),
        "bufferHeight" in D && t(20, (N = D.bufferHeight)),
        "fetchIntentFn" in D && t(21, (G = D.fetchIntentFn)),
        "selectedItemId" in D && t(0, (W = D.selectedItemId)),
        "log" in D && t(22, (K = D.log)),
        "jet" in D && t(23, (ie = D.jet)),
        "overrideKeydown" in D && t(24, (fe = D.overrideKeydown)),
        "restrainContainerWidth" in D && t(4, (X = D.restrainContainerWidth)),
        "rowZebraStriping" in D && t(5, (ae = D.rowZebraStriping)),
        "use" in D && t(6, (be = D.use)),
        "allowCountUpdates" in D && t(25, (re = D.allowCountUpdates)),
        "useManualPagination" in D && t(26, (j = D.useManualPagination)),
        "pageMetadata" in D && t(27, (le = D.pageMetadata)),
        "setAriaAttributes" in D && t(7, (Le = D.setAriaAttributes)),
        "$$scope" in D && t(37, (T = D.$$scope)));
    }),
    (s.$$.update = () => {
      (s.$$.dirty[0] & 134217728 && (i = le?.next),
        s.$$.dirty[0] & 786434 &&
          (x = Ks(A, F).map((D, se) => {
            const Se = (se + 1) * F ? F : y % F;
            if (!(D.length < Se)) return new Promise((Ne) => Ne(D));
          })),
        s.$$.dirty[0] & 2 && t(33, (r = [...Array(y).keys()])),
        (s.$$.dirty[0] & 4) | (s.$$.dirty[1] & 4) && t(9, (l = p * r.length)),
        s.$$.dirty[0] & 537919488 && t(36, (n = Math.max(0, Y - N))),
        s.$$.dirty[0] & 806355456 && t(35, (a = Math.min(Y + U + N, l))),
        (s.$$.dirty[0] & 4) | (s.$$.dirty[1] & 32) && t(8, (o = Ce("top", n, p))),
        (s.$$.dirty[0] & 4) | (s.$$.dirty[1] & 16) && t(30, (c = Ce("bottom", a, p))),
        (s.$$.dirty[0] & 1073742080) | (s.$$.dirty[1] & 4) && t(11, (u = q(r, o, c))),
        s.$$.dirty[0] & 269484032 && t(34, (m = U + 2 * N)),
        (s.$$.dirty[0] & 4) | (s.$$.dirty[1] & 40) && t(32, (k = Ce("top", Math.max(0, n - m), p))),
        (s.$$.dirty[0] & 516) | (s.$$.dirty[1] & 24) && t(31, (E = Ce("bottom", Math.min(a + m, l), p))),
        s.$$.dirty[1] & 7 && pe(r, k, E));
    }),
    [
      W,
      y,
      p,
      te,
      X,
      ae,
      be,
      Le,
      o,
      l,
      ce,
      u,
      ve,
      ne,
      Q,
      C,
      Te,
      Pe,
      A,
      F,
      N,
      G,
      K,
      ie,
      fe,
      re,
      j,
      le,
      U,
      Y,
      c,
      E,
      k,
      r,
      m,
      a,
      n,
      T,
      g,
      Oe,
    ]
  );
}
class Sr extends Fe {
  constructor(e) {
    (super(),
      Ve(
        this,
        e,
        Ys,
        Qs,
        He,
        {
          items: 18,
          itemCount: 1,
          itemHeight: 2,
          amountToFetch: 19,
          bottomSpacerHidden: 3,
          bufferHeight: 20,
          fetchIntentFn: 21,
          selectedItemId: 0,
          log: 22,
          jet: 23,
          overrideKeydown: 24,
          restrainContainerWidth: 4,
          rowZebraStriping: 5,
          use: 6,
          allowCountUpdates: 25,
          useManualPagination: 26,
          pageMetadata: 27,
          setAriaAttributes: 7,
        },
        null,
        [-1, -1],
      ));
  }
}
function pi(s, e) {
  e && s.focus({ preventScroll: !0 });
}
function Xs(s, e) {
  return (
    pi(s, e),
    {
      update(t) {
        pi(s, t);
      },
    }
  );
}
function xs(s) {
  let e,
    t,
    i,
    r,
    l = [{ xmlns: "http://www.w3.org/2000/svg" }, { width: "28" }, { height: "28" }, { viewBox: "0 0 20 22" }, s[0]],
    n = {};
  for (let a = 0; a < l.length; a += 1) n = Ke(n, l[a]);
  return {
    c() {
      ((e = Ge("svg")), (t = Ge("clipPath")), (i = Ge("path")), (r = Ge("path")), this.h());
    },
    l(a) {
      e = qe(a, "svg", { xmlns: !0, width: !0, height: !0, viewBox: !0 });
      var o = v(e);
      t = qe(o, "clipPath", { id: !0 });
      var c = v(t);
      ((i = qe(c, "path", { d: !0 })),
        v(i).forEach(d),
        c.forEach(d),
        (r = qe(o, "path", { d: !0, "clip-path": !0 })),
        v(r).forEach(d),
        o.forEach(d),
        this.h());
    },
    h() {
      (f(
        i,
        "d",
        "m3 16.2.7.8 8.6-8.4c-.2-.1-.3-.3-.5-.4-.2-.2-.3-.3-.4-.5zm8.9-13.6 5.6 5.6c-1.1 1-2.3 1.5-3.6 1.2l-2.7 2.5.1 2.5v6c0 .7-.5 1.2-1.2 1.2s-1.2-.5-1.2-1.2v-6.2l-4.7 4.5c-.3.3-.8.3-1 0L1.5 20c-.2.2-.6.2-.8-.1l-.3-.3c-.2-.3-.2-.6-.1-.8L1.4 17c-.2-.2-.3-.7 0-1l9.2-9.8c-.2-1.3.2-2.6 1.3-3.6m1.3-1.3c1.7-1.7 3.9-1.7 5.6 0s1.6 3.9 0 5.6z",
      ),
        f(t, "id", "a"),
        f(r, "d", "M-5-5h30v31.6H-5z"),
        f(r, "clip-path", "url(#a)"),
        Xe(e, n));
    },
    m(a, o) {
      (P(a, e, o), b(e, t), b(t, i), b(e, r));
    },
    p(a, [o]) {
      Xe(
        e,
        (n = Ct(l, [
          { xmlns: "http://www.w3.org/2000/svg" },
          { width: "28" },
          { height: "28" },
          { viewBox: "0 0 20 22" },
          o & 1 && a[0],
        ])),
      );
    },
    i: oe,
    o: oe,
    d(a) {
      a && d(e);
    },
  };
}
function el(s, e, t) {
  return (
    (s.$$set = (i) => {
      t(0, (e = Ke(Ke({}, e), xe(i))));
    }),
    (e = xe(e)),
    [e]
  );
}
class tl extends Fe {
  constructor(e) {
    (super(), Ve(this, e, el, xs, Dt, {}));
  }
}
function il(s) {
  let e, t;
  return (
    (e = new tl({ props: { "data-testid": "library-general-artist-icon", class: "general-artist-icon" } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p: oe,
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function rl(s) {
  let e, t, i, r, l, n;
  return {
    c() {
      ((e = S("picture")), (t = S("source")), (r = J()), (l = S("img")), this.h());
    },
    l(a) {
      e = I(a, "PICTURE", {});
      var o = v(e);
      ((t = I(o, "SOURCE", { srcset: !0, type: !0 })),
        (r = Z(o)),
        (l = I(o, "IMG", { "data-testid": !0, class: !0, role: !0, src: !0, alt: !0 })),
        o.forEach(d),
        this.h());
    },
    h() {
      (zr(t, (i = s[2])) || f(t, "srcset", i),
        f(t, "type", "image/webp"),
        f(l, "data-testid", "library-artist-image-icon"),
        f(l, "class", "artist-image svelte-1c7s20n"),
        f(l, "role", "presentation"),
        ni(l.src, (n = s[1])) || f(l, "src", n),
        f(l, "alt", ""));
    },
    m(a, o) {
      (P(a, e, o), b(e, t), b(e, r), b(e, l));
    },
    p(a, o) {
      (o & 4 && i !== (i = a[2]) && f(t, "srcset", i), o & 2 && !ni(l.src, (n = a[1])) && f(l, "src", n));
    },
    i: oe,
    o: oe,
    d(a) {
      a && d(e);
    },
  };
}
function sl(s) {
  let e, t, i, r;
  const l = [rl, il],
    n = [];
  function a(o, c) {
    return o[2] && o[1] ? 0 : 1;
  }
  return (
    (t = a(s)),
    (i = n[t] = l[t](s)),
    {
      c() {
        ((e = S("span")), i.c(), this.h());
      },
      l(o) {
        e = I(o, "SPAN", { "data-testid": !0, class: !0 });
        var c = v(e);
        (i.l(c), c.forEach(d), this.h());
      },
      h() {
        (f(e, "data-testid", "library-artist-icon"),
          f(e, "class", "artist-icon svelte-1c7s20n"),
          V(e, "is-selected", s[0]));
      },
      m(o, c) {
        (P(o, e, c), n[t].m(e, null), (r = !0));
      },
      p(o, [c]) {
        let u = t;
        ((t = a(o)),
          t === u
            ? n[t].p(o, c)
            : (_e(),
              h(n[u], 1, 1, () => {
                n[u] = null;
              }),
              he(),
              (i = n[t]),
              i ? i.p(o, c) : ((i = n[t] = l[t](o)), i.c()),
              _(i, 1),
              i.m(e, null)),
          (!r || c & 1) && V(e, "is-selected", o[0]));
      },
      i(o) {
        r || (_(i), (r = !0));
      },
      o(o) {
        (h(i), (r = !1));
      },
      d(o) {
        (o && d(e), n[t].d());
      },
    }
  );
}
const bi = "72";
function ll(s, e, t) {
  let i, r, l;
  var n, a;
  let { artwork: o } = e,
    { isSelected: c = !1 } = e;
  return (
    (s.$$set = (u) => {
      ("artwork" in u && t(3, (o = u.artwork)), "isSelected" in u && t(0, (c = u.isSelected)));
    }),
    (s.$$.update = () => {
      (s.$$.dirty & 56 &&
        t(
          6,
          (i =
            t(5, (a = t(4, (n = o?.dictionary)) === null || n === void 0 ? void 0 : n.url)) === null || a === void 0
              ? void 0
              : a.replace("{w}", bi).replace("{h}", bi)),
        ),
        s.$$.dirty & 64 && t(2, (r = i?.replace("{f}", "webp"))),
        s.$$.dirty & 64 && t(1, (l = i?.replace("{f}", "jpg"))));
    }),
    [c, l, r, o, n, a, i]
  );
}
class Er extends Fe {
  constructor(e) {
    (super(), Ve(this, e, ll, sl, He, { artwork: 3, isSelected: 0 }));
  }
}
function vi(s) {
  let e, t;
  return {
    c() {
      ((e = S("span")), (t = ye(s[4])), this.h());
    },
    l(i) {
      e = I(i, "SPAN", { class: !0 });
      var r = v(e);
      ((t = we(r, s[4])), r.forEach(d), this.h());
    },
    h() {
      f(e, "class", "artist-name svelte-1fzf05r");
    },
    m(i, r) {
      (P(i, e, r), b(e, t));
    },
    p(i, r) {
      r & 16 && ke(t, i[4]);
    },
    d(i) {
      i && d(e);
    },
  };
}
function nl(s) {
  let e, t, i, r, l, n, a, o, c;
  t = new Er({ props: { artwork: s[5], isSelected: s[0] } });
  let u = s[4] && vi(s);
  return (
    (l = new Wr({ props: { inFavorites: s[2] } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), (i = J()), u && u.c(), (r = J()), O(l.$$.fragment), this.h());
      },
      l(m) {
        e = I(m, "DIV", { "data-testid": !0, "aria-selected": !0, role: !0, tabindex: !0, class: !0 });
        var k = v(e);
        (z(t.$$.fragment, k), (i = Z(k)), u && u.l(k), (r = Z(k)), z(l.$$.fragment, k), k.forEach(d), this.h());
      },
      h() {
        (f(e, "data-testid", "library-artists-component"),
          f(e, "aria-selected", s[0]),
          f(e, "role", "option"),
          f(e, "tabindex", "0"),
          f(e, "class", "svelte-1fzf05r"),
          V(e, "is-selected", s[0]));
      },
      m(m, k) {
        (P(m, e, k),
          B(t, e, null),
          b(e, i),
          u && u.m(e, null),
          b(e, r),
          B(l, e, null),
          (a = !0),
          o || ((c = [et((n = Xs.call(null, e, s[0]))), Me(e, "click", s[10])]), (o = !0)));
      },
      p(m, [k]) {
        const E = {};
        (k & 32 && (E.artwork = m[5]),
          k & 1 && (E.isSelected = m[0]),
          t.$set(E),
          m[4] ? (u ? u.p(m, k) : ((u = vi(m)), u.c(), u.m(e, r))) : u && (u.d(1), (u = null)));
        const g = {};
        (k & 4 && (g.inFavorites = m[2]),
          l.$set(g),
          (!a || k & 1) && f(e, "aria-selected", m[0]),
          n && Qe(n.update) && k & 1 && n.update.call(null, m[0]),
          (!a || k & 1) && V(e, "is-selected", m[0]));
      },
      i(m) {
        a || (_(t.$$.fragment, m), _(l.$$.fragment, m), (a = !0));
      },
      o(m) {
        (h(t.$$.fragment, m), h(l.$$.fragment, m), (a = !1));
      },
      d(m) {
        (m && d(e), H(t), u && u.d(), H(l), (o = !1), mt(c));
      },
    }
  );
}
function ol(s, e, t) {
  let i,
    r,
    l,
    n,
    a,
    o,
    c = oe,
    u = () => (c(), (c = Tt(n, (A) => t(9, (o = A)))), n);
  s.$$.on_destroy.push(() => c());
  var m;
  let { isSelected: k = !1 } = e,
    { item: E } = e;
  const g = ut(),
    T = Et();
  ft(() => {
    g.unsubscribeFromUpdates(l);
  });
  const w = () => T("itemClicked", { item: E });
  return (
    (s.$$set = (A) => {
      ("isSelected" in A && t(0, (k = A.isSelected)), "item" in A && t(1, (E = A.item)));
    }),
    (s.$$.update = () => {
      (s.$$.dirty & 2 && t(5, (i = E?.artwork || null)),
        s.$$.dirty & 2 && t(4, (r = E?.name)),
        s.$$.dirty & 2 && t(8, (l = ct(E))),
        s.$$.dirty & 256 && u(t(3, (n = g.subscribeToUpdates(l)))),
        s.$$.dirty & 896 &&
          t(2, (a = o && (t(7, (m = g.get(l, It.Artist))) === null || m === void 0 ? void 0 : m.inFavorites))));
    }),
    [k, E, a, n, r, i, T, m, l, o, w]
  );
}
class al extends Fe {
  constructor(e) {
    (super(), Ve(this, e, ol, nl, He, { isSelected: 0, item: 1 }));
  }
}
function cl(s) {
  let e,
    t,
    i = [{ xmlns: "http://www.w3.org/2000/svg" }, { viewBox: "0 0 13 29" }, s[0]],
    r = {};
  for (let l = 0; l < i.length; l += 1) r = Ke(r, i[l]);
  return {
    c() {
      ((e = Ge("svg")), (t = Ge("path")), this.h());
    },
    l(l) {
      e = qe(l, "svg", { xmlns: !0, viewBox: !0 });
      var n = v(e);
      ((t = qe(n, "path", { d: !0 })), v(t).forEach(d), n.forEach(d), this.h());
    },
    h() {
      (f(t, "d", "m12.716 28.349-.779.651L0 14.5 11.937 0l.779.651L1.303 14.5z"), Xe(e, r));
    },
    m(l, n) {
      (P(l, e, n), b(e, t));
    },
    p(l, [n]) {
      Xe(e, (r = Ct(i, [{ xmlns: "http://www.w3.org/2000/svg" }, { viewBox: "0 0 13 29" }, n & 1 && l[0]])));
    },
    i: oe,
    o: oe,
    d(l) {
      l && d(e);
    },
  };
}
function ul(s, e, t) {
  return (
    (s.$$set = (i) => {
      t(0, (e = Ke(Ke({}, e), xe(i))));
    }),
    (e = xe(e)),
    [e]
  );
}
class fl extends Fe {
  constructor(e) {
    (super(), Ve(this, e, ul, cl, Dt, {}));
  }
}
const ki = Kr(0);
function dl(s) {
  let e, t;
  return (
    (e = new al({ props: { item: s[28], isSelected: s[29] } })),
    e.$on("itemClicked", function () {
      Qe(s[30]) && s[30].apply(this, arguments);
    }),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        s = i;
        const l = {};
        (r[0] & 268435456 && (l.item = s[28]), r[0] & 536870912 && (l.isSelected = s[29]), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function ml(s) {
  let e, t, i;
  return (
    (t = new Er({ props: { artwork: null } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0, slot: !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "artist-placeholder svelte-1rh5vsj"), f(e, "slot", "placeholder"));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p: oe,
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function wi(s) {
  let e,
    t,
    i,
    r = {
      ctx: s,
      current: null,
      token: null,
      hasCatch: !1,
      pending: gl,
      then: hl,
      catch: _l,
      value: 0,
      blocks: [, , ,],
    };
  return (
    yt((t = s[10](s[1])), r),
    {
      c() {
        ((e = Re()), r.block.c());
      },
      l(l) {
        ((e = Re()), r.block.l(l));
      },
      m(l, n) {
        (P(l, e, n), r.block.m(l, (r.anchor = n)), (r.mount = () => e.parentNode), (r.anchor = e), (i = !0));
      },
      p(l, n) {
        ((s = l), (r.ctx = s), (n[0] & 2 && t !== (t = s[10](s[1])) && yt(t, r)) || nr(r, s, n));
      },
      i(l) {
        i || (_(r.block), (i = !0));
      },
      o(l) {
        for (let n = 0; n < 3; n += 1) {
          const a = r.blocks[n];
          h(a);
        }
        i = !1;
      },
      d(l) {
        (l && d(e), r.block.d(l), (r.token = null), (r = null));
      },
    }
  );
}
function _l(s) {
  return { c: oe, l: oe, m: oe, p: oe, i: oe, o: oe, d: oe };
}
function hl(s) {
  let e,
    t,
    i,
    r,
    l,
    n,
    a = s[5].t("ASE.Web.Music.SideBar.Artists") + "",
    o,
    c,
    u,
    m,
    k,
    E;
  return (
    (r = new fl({ props: { class: "chevron-icon" } })),
    (u = new Zr({ props: { section: s[0] } })),
    {
      c() {
        ((e = S("article")),
          (t = S("div")),
          (i = S("button")),
          O(r.$$.fragment),
          (l = J()),
          (n = S("span")),
          (o = ye(a)),
          (c = J()),
          O(u.$$.fragment),
          this.h());
      },
      l(g) {
        e = I(g, "ARTICLE", { "aria-label": !0, class: !0, "data-testid": !0 });
        var T = v(e);
        t = I(T, "DIV", { class: !0, "data-testid": !0 });
        var w = v(t);
        i = I(w, "BUTTON", { class: !0, "data-testid": !0 });
        var A = v(i);
        (z(r.$$.fragment, A), (l = Z(A)), (n = I(A, "SPAN", {})));
        var y = v(n);
        ((o = we(y, a)),
          y.forEach(d),
          A.forEach(d),
          w.forEach(d),
          (c = Z(T)),
          z(u.$$.fragment, T),
          T.forEach(d),
          this.h());
      },
      h() {
        (f(i, "class", "back-to-artists svelte-1rh5vsj"),
          f(i, "data-testid", "back-to-artists-button"),
          f(t, "class", "back-to-artists-container svelte-1rh5vsj"),
          f(t, "data-testid", "back-to-artists-container"),
          f(e, "aria-label", s[3]),
          f(e, "class", "artist-detail-container svelte-1rh5vsj"),
          f(e, "data-testid", "artist-detail-container"));
      },
      m(g, T) {
        (P(g, e, T),
          b(e, t),
          b(t, i),
          B(r, i, null),
          b(i, l),
          b(i, n),
          b(n, o),
          b(e, c),
          B(u, e, null),
          (m = !0),
          k || ((E = Me(i, "click", s[11])), (k = !0)));
      },
      p(g, T) {
        (!m || T[0] & 32) && a !== (a = g[5].t("ASE.Web.Music.SideBar.Artists") + "") && ke(o, a);
        const w = {};
        (T[0] & 2 && (w.section = g[0]), u.$set(w), (!m || T[0] & 8) && f(e, "aria-label", g[3]));
      },
      i(g) {
        m || (_(r.$$.fragment, g), _(u.$$.fragment, g), (m = !0));
      },
      o(g) {
        (h(r.$$.fragment, g), h(u.$$.fragment, g), (m = !1));
      },
      d(g) {
        (g && d(e), H(r), H(u), (k = !1), E());
      },
    }
  );
}
function gl(s) {
  let e, t;
  return (
    (e = new Jr({ props: { delay: 500 } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p: oe,
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function pl(s) {
  let e, t, i, r, l;
  ((i = new Sr({
    props: {
      items: s[2],
      itemCount: s[4],
      amountToFetch: kl,
      itemHeight: bl,
      bufferHeight: vl,
      fetchIntentFn: Ur,
      restrainContainerWidth: !0,
      bottomSpacerHidden: !0,
      rowZebraStriping: !1,
      log: s[8],
      selectedItemId: s[1],
      jet: s[6],
      $$slots: {
        placeholder: [ml],
        itemComponent: [
          dl,
          ({ item: a, isSelected: o, handleClick: c }) => ({ 28: a, 29: o, 30: c }),
          ({ item: a, isSelected: o, handleClick: c }) => [
            (a ? 268435456 : 0) | (o ? 536870912 : 0) | (c ? 1073741824 : 0),
          ],
        ],
      },
      $$scope: { ctx: s },
    },
  })),
    i.$on("select", s[12]),
    i.$on("fetchComplete", s[13]));
  let n = s[1] && wi(s);
  return {
    c() {
      ((e = S("div")), (t = S("div")), O(i.$$.fragment), (r = J()), n && n.c(), this.h());
    },
    l(a) {
      e = I(a, "DIV", { class: !0, "data-testid": !0 });
      var o = v(e);
      t = I(o, "DIV", { class: !0, "data-testid": !0 });
      var c = v(t);
      (z(i.$$.fragment, c), c.forEach(d), (r = Z(o)), n && n.l(o), o.forEach(d), this.h());
    },
    h() {
      (f(t, "class", "artist-list-container svelte-1rh5vsj"),
        f(t, "data-testid", "artist-list-container"),
        f(e, "class", "artists-container svelte-1rh5vsj"),
        f(e, "data-testid", "library-artists-component"));
    },
    m(a, o) {
      (P(a, e, o), b(e, t), B(i, t, null), b(e, r), n && n.m(e, null), (l = !0));
    },
    p(a, o) {
      const c = {};
      (o[0] & 4 && (c.items = a[2]),
        o[0] & 16 && (c.itemCount = a[4]),
        o[0] & 2 && (c.selectedItemId = a[1]),
        (o[0] & 1879048192) | (o[1] & 1) && (c.$$scope = { dirty: o, ctx: a }),
        i.$set(c),
        a[1]
          ? n
            ? (n.p(a, o), o[0] & 2 && _(n, 1))
            : ((n = wi(a)), n.c(), _(n, 1), n.m(e, null))
          : n &&
            (_e(),
            h(n, 1, 1, () => {
              n = null;
            }),
            he()));
    },
    i(a) {
      l || (_(i.$$.fragment, a), _(n), (l = !0));
    },
    o(a) {
      (h(i.$$.fragment, a), h(n), (l = !1));
    },
    d(a) {
      (a && d(e), H(i), n && n.d());
    },
  };
}
const bl = 54,
  vl = 500,
  kl = 100;
function wl(s, e, t) {
  let i, r, l, n, a, o, c, u, m;
  (De(s, ki, (re) => t(23, (c = re))), De(s, jr, (re) => t(24, (u = re))));
  var k, E, g, T;
  let { section: w } = e;
  const A = Pt(),
    y = Ze();
  De(s, y, (re) => t(5, (m = re)));
  const p = Lt("<Artists>"),
    F = ut(),
    te = tt(),
    { state: N } = _t();
  De(s, N, (re) => t(22, (o = re)));
  let G = {},
    W,
    K;
  (qr(() => {
    K && W && (K.scrollTop = W);
  }),
    At(() => {
      ((K = document.getElementById("scrollable-page-override")),
        St.set(!0),
        fe(i, 0),
        !(u === "xsmall" || u === "small") &&
          !l &&
          ((W = 0),
          A.perform(
            wt({ kind: "selectedArtistIdChanged", metadata: { id: i[0].id, historyOperation: "replaceState" } }),
          )));
    }),
    ft(() => {
      St.set(!1);
    }));
  async function ie(re) {
    if (!re) return { items: [] };
    const j = Gr({ id: re });
    return A.dispatch(j);
  }
  function fe(re, j) {
    (re.forEach((le, Le) => {
      const { id: R } = le;
      typeof G[R] > "u" && t(18, (G[R] = { index: Le + j, artist: le }), G);
    }),
      t(18, (G = Object.assign({}, G))));
  }
  function X() {
    A.perform(wt({ kind: "selectedArtistIdChanged", metadata: { id: null, historyOperation: "pushState" } }));
  }
  function ae(re) {
    const { id: j, scrollTop: le } = re.detail;
    (ki.set(le),
      (W = c),
      A.perform(wt({ kind: "selectedArtistIdChanged", metadata: { id: j, historyOperation: "pushState" } })));
  }
  async function be(re) {
    var j;
    const { items: le, offset: Le } = re.detail;
    (fe(le, Le),
      await jt([{ items: le }], (j = o.user) === null || j === void 0 ? void 0 : j.subscriberType, A, p, te, F));
  }
  return (
    (s.$$set = (re) => {
      "section" in re && t(0, (w = re.section));
    }),
    (s.$$.update = () => {
      (s.$$.dirty[0] & 1 && t(2, (i = w?.items)),
        s.$$.dirty[0] & 16385 && t(4, (r = t(14, (k = w?.metadata)) === null || k === void 0 ? void 0 : k.total)),
        s.$$.dirty[0] & 32769 &&
          t(1, (l = (t(15, (E = w.metadata)) === null || E === void 0 ? void 0 : E.selectedId) || null)),
        s.$$.dirty[0] & 458754 &&
          t(
            19,
            (n =
              t(17, (T = t(16, (g = G[l])) === null || g === void 0 ? void 0 : g.artist)) !== null && T !== void 0
                ? T
                : null),
          ),
        s.$$.dirty[0] & 524288 && t(3, (a = n?.name || null)));
    }),
    [w, l, i, a, r, m, A, y, p, N, ie, X, ae, be, k, E, g, T, G, n]
  );
}
class yl extends Fe {
  constructor(e) {
    (super(), Ve(this, e, wl, pl, He, { section: 0 }, null, [-1, -1]));
  }
}
function yi(s, e, t) {
  const i = s.slice();
  return ((i[3] = e[t]), i);
}
function Ii(s, e) {
  let t,
    i,
    r = (e[3].labelKey ? e[0].t(e[3].labelKey) : "Favorited") + "",
    l,
    n;
  return {
    key: s,
    first: null,
    c() {
      ((t = S("div")), (i = S("span")), (l = ye(r)), (n = J()), this.h());
    },
    l(a) {
      t = I(a, "DIV", { role: !0, class: !0 });
      var o = v(t);
      i = I(o, "SPAN", { class: !0, "data-testid": !0 });
      var c = v(i);
      ((l = we(c, r)), c.forEach(d), (n = Z(o)), o.forEach(d), this.h());
    },
    h() {
      (f(i, "class", "library-track__" + e[3].id + "-text svelte-12reoxy"),
        f(i, "data-testid", `library-track__${e[3].id}-text`),
        f(t, "role", "columnheader"),
        f(t, "class", "library-track__" + e[3].id + " svelte-12reoxy"),
        (this.first = t));
    },
    m(a, o) {
      (P(a, t, o), b(t, i), b(i, l), b(t, n));
    },
    p(a, o) {
      ((e = a), o & 1 && r !== (r = (e[3].labelKey ? e[0].t(e[3].labelKey) : "Favorited") + "") && ke(l, r));
    },
    d(a) {
      a && d(t);
    },
  };
}
function Il(s) {
  let e,
    t,
    i = [],
    r = new Map(),
    l = We(s[2]);
  const n = (a) => a[3].id;
  for (let a = 0; a < l.length; a += 1) {
    let o = yi(s, l, a),
      c = n(o);
    r.set(c, (i[a] = Ii(c, o)));
  }
  return {
    c() {
      ((e = S("div")), (t = S("div")));
      for (let a = 0; a < i.length; a += 1) i[a].c();
      this.h();
    },
    l(a) {
      e = I(a, "DIV", { class: !0 });
      var o = v(e);
      t = I(o, "DIV", { class: !0, role: !0, "data-testid": !0 });
      var c = v(t);
      for (let u = 0; u < i.length; u += 1) i[u].l(c);
      (c.forEach(d), o.forEach(d), this.h());
    },
    h() {
      (f(t, "class", "library-track library-track--header svelte-12reoxy"),
        f(t, "role", "row"),
        f(t, "data-testid", "library-track--header"),
        f(e, "class", "library-track-header-container svelte-12reoxy"));
    },
    m(a, o) {
      (P(a, e, o), b(e, t));
      for (let c = 0; c < i.length; c += 1) i[c] && i[c].m(t, null);
    },
    p(a, [o]) {
      o & 5 && ((l = We(a[2])), (i = lr(i, o, n, 1, a, l, r, t, Qr, Ii, null, yi)));
    },
    i: oe,
    o: oe,
    d(a) {
      a && d(e);
      for (let o = 0; o < i.length; o += 1) i[o].d();
    },
  };
}
function Sl(s, e, t) {
  let i;
  const r = Ze();
  return (
    De(s, r, (n) => t(0, (i = n))),
    [
      i,
      r,
      [
        { id: "badge" },
        { id: "song", labelKey: "ASE.Web.Music.Library.Headers.name" },
        { id: "artist", labelKey: "ASE.Web.Music.Library.Headers.artist" },
        { id: "album", labelKey: "ASE.Web.Music.Library.Headers.album" },
        { id: "time", labelKey: "ASE.Web.Music.Library.Headers.time" },
      ],
    ]
  );
}
class El extends Fe {
  constructor(e) {
    (super(), Ve(this, e, Sl, Il, He, {}));
  }
}
function Al(s) {
  let e, t;
  return {
    c() {
      ((e = S("span")), (t = ye(s[14])), this.h());
    },
    l(i) {
      e = I(i, "SPAN", { class: !0 });
      var r = v(e);
      ((t = we(r, s[14])), r.forEach(d), this.h());
    },
    h() {
      f(e, "class", "library-track-name__text svelte-iv5fou");
    },
    m(i, r) {
      (P(i, e, r), b(e, t));
    },
    p(i, r) {
      r[0] & 16384 && ke(t, i[14]);
    },
    i: oe,
    o: oe,
    d(i) {
      i && d(e);
    },
  };
}
function Dl(s) {
  let e, t, i, r, l, n, a;
  return (
    (n = new Yr({ props: { explicitAriaText: s[17].t("ASE.Web.Music.Explicit") } })),
    {
      c() {
        ((e = S("span")), (t = S("span")), (i = ye(s[14])), (r = J()), (l = S("span")), O(n.$$.fragment), this.h());
      },
      l(o) {
        e = I(o, "SPAN", { class: !0 });
        var c = v(e);
        t = I(c, "SPAN", { class: !0 });
        var u = v(t);
        ((i = we(u, s[14])), u.forEach(d), (r = Z(c)), (l = I(c, "SPAN", { class: !0 })));
        var m = v(l);
        (z(n.$$.fragment, m), m.forEach(d), c.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "library-track-name__text svelte-iv5fou"),
          f(l, "class", "explicit-badge svelte-iv5fou"),
          f(e, "class", "library-track-name__explicit-wrapper svelte-iv5fou"));
      },
      m(o, c) {
        (P(o, e, c), b(e, t), b(t, i), b(e, r), b(e, l), B(n, l, null), (a = !0));
      },
      p(o, c) {
        (!a || c[0] & 16384) && ke(i, o[14]);
        const u = {};
        (c[0] & 131072 && (u.explicitAriaText = o[17].t("ASE.Web.Music.Explicit")), n.$set(u));
      },
      i(o) {
        a || (_(n.$$.fragment, o), (a = !0));
      },
      o(o) {
        (h(n.$$.fragment, o), (a = !1));
      },
      d(o) {
        (o && d(e), H(n));
      },
    }
  );
}
function Si(s) {
  let e, t, i;
  return (
    (t = new hr({ props: { item: s[4], isExplicit: s[2] } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0, "data-testid": !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "library-track-name__play-button-wrapper artwork-overlay svelte-iv5fou"),
          f(e, "data-testid", "track-play-button"));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l[0] & 16 && (n.item = r[4]), l[0] & 4 && (n.isExplicit = r[2]), t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Ei(s) {
  let e, t;
  return (
    (e = new Zt({
      props: {
        attachedTo: s[0].contentDescriptor,
        isPlayable: s[0].playAction !== null && !s[1],
        itemProperties: { title: s[0].name, subtitleLinks: [{ title: s[0].artistName }], artwork: s[0].artwork },
        buttonStyle: "non-platter",
      },
    })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r[0] & 1 && (l.attachedTo = i[0].contentDescriptor),
          r[0] & 3 && (l.isPlayable = i[0].playAction !== null && !i[1]),
          r[0] & 1 &&
            (l.itemProperties = {
              title: i[0].name,
              subtitleLinks: [{ title: i[0].artistName }],
              artwork: i[0].artwork,
            }),
          e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function Cl(s) {
  let e, t, i, r, l, n, a, o, c, u, m, k, E, g, T, w, A, y, p, F, te, N, G, W, K, ie, fe, X, ae, be, re;
  ((i = new fr({
    props: { isFavorited: s[6], platter: !1, enabled: !0, title: s[17].t("ASE.Web.Music.VO.FavoriteHelpText") },
  })),
    i.$on("toggle", s[24]));
  const j = [Dl, Al],
    le = [];
  function Le(U, Y) {
    return U[2] ? 0 : 1;
  }
  ((a = Le(s)),
    (o = le[a] = j[a](s)),
    (m = new dr({ props: { artwork: s[15], forceFullWidth: !1, profile: "track-list" } })));
  let R = s[5] && Si(s),
    ce = s[0].contentDescriptor && Ei(s);
  return {
    c() {
      ((e = S("div")),
        (t = S("div")),
        O(i.$$.fragment),
        (r = J()),
        (l = S("div")),
        (n = S("div")),
        o.c(),
        (c = J()),
        (u = S("div")),
        (k = S("div")),
        O(m.$$.fragment),
        (E = J()),
        R && R.c(),
        (g = J()),
        (T = S("div")),
        ce && ce.c(),
        (w = J()),
        (A = S("div")),
        (y = S("div")),
        (p = ye(s[13])),
        (F = J()),
        (te = S("div")),
        (N = S("div")),
        (G = ye(s[12])),
        (W = J()),
        (K = S("div")),
        (ie = S("div")),
        (fe = ye(s[11])),
        this.h());
    },
    l(U) {
      e = I(U, "DIV", { "data-testid": !0, class: !0, "data-current-mouse-target": !0 });
      var Y = v(e);
      t = I(Y, "DIV", { role: !0, class: !0, "data-testid": !0 });
      var x = v(t);
      (z(i.$$.fragment, x), x.forEach(d), (r = Z(Y)), (l = I(Y, "DIV", { role: !0, class: !0, "data-testid": !0 })));
      var q = v(l);
      n = I(q, "DIV", { class: !0 });
      var pe = v(n);
      (o.l(pe), (c = Z(pe)), (u = I(pe, "DIV", { class: !0 })));
      var Ce = v(u);
      k = I(Ce, "DIV", { style: !0 });
      var de = v(k);
      (z(m.$$.fragment, de), (E = Z(Ce)), R && R.l(Ce), Ce.forEach(d), (g = Z(pe)), (T = I(pe, "DIV", { class: !0 })));
      var Ee = v(T);
      (ce && ce.l(Ee),
        Ee.forEach(d),
        pe.forEach(d),
        q.forEach(d),
        (w = Z(Y)),
        (A = I(Y, "DIV", { role: !0, class: !0, "data-testid": !0 })));
      var ve = v(A);
      y = I(ve, "DIV", { class: !0 });
      var ne = v(y);
      ((p = we(ne, s[13])),
        ne.forEach(d),
        ve.forEach(d),
        (F = Z(Y)),
        (te = I(Y, "DIV", { role: !0, class: !0, "data-testid": !0 })));
      var Q = v(te);
      N = I(Q, "DIV", { class: !0 });
      var ue = v(N);
      ((G = we(ue, s[12])),
        ue.forEach(d),
        Q.forEach(d),
        (W = Z(Y)),
        (K = I(Y, "DIV", { role: !0, class: !0, "data-testid": !0 })));
      var C = v(K);
      ie = I(C, "DIV", { class: !0 });
      var L = v(ie);
      ((fe = we(L, s[11])), L.forEach(d), C.forEach(d), Y.forEach(d), this.h());
    },
    h() {
      (f(t, "role", "cell"),
        f(t, "class", "library-track__badge svelte-iv5fou"),
        f(t, "data-testid", "library-track__badge"),
        ze(k, "display", "contents"),
        ze(k, "--override-placeholder-bg-color", "var(--genericJoeColor)"),
        f(u, "class", "library-track-name__artwork svelte-iv5fou"),
        f(T, "class", "action-menu svelte-iv5fou"),
        f(n, "class", "library-track-name svelte-iv5fou"),
        f(l, "role", "cell"),
        f(l, "class", "library-track__song svelte-iv5fou"),
        f(l, "data-testid", "library-track__song"),
        f(y, "class", "svelte-iv5fou"),
        f(A, "role", "cell"),
        f(A, "class", "library-track__artist svelte-iv5fou"),
        f(A, "data-testid", "library-track__artist"),
        f(N, "class", "svelte-iv5fou"),
        f(te, "role", "cell"),
        f(te, "class", "library-track__album svelte-iv5fou"),
        f(te, "data-testid", "library-track__album"),
        f(ie, "class", "svelte-iv5fou"),
        f(K, "role", "cell"),
        f(K, "class", "library-track__time svelte-iv5fou"),
        f(K, "data-testid", "library-track__time"),
        f(e, "data-testid", "library-track"),
        f(e, "class", "library-track svelte-iv5fou"),
        f(e, "data-current-mouse-target", (X = s[3].currentMouseTarget === s[0])),
        V(e, "selected", s[16]),
        V(e, "library-track--disabled", s[1]),
        V(e, "is-playing", s[9]),
        V(e, "is-paused", s[8]),
        V(e, "is-loading", s[10]));
    },
    m(U, Y) {
      (P(U, e, Y),
        b(e, t),
        B(i, t, null),
        b(e, r),
        b(e, l),
        b(l, n),
        le[a].m(n, null),
        b(n, c),
        b(n, u),
        b(u, k),
        B(m, k, null),
        b(u, E),
        R && R.m(u, null),
        b(n, g),
        b(n, T),
        ce && ce.m(T, null),
        b(e, w),
        b(e, A),
        b(A, y),
        b(y, p),
        b(e, F),
        b(e, te),
        b(te, N),
        b(N, G),
        b(e, W),
        b(e, K),
        b(K, ie),
        b(ie, fe),
        (ae = !0),
        be || ((re = [Me(e, "mousedown", s[38]), Me(e, "click", s[23]), Me(e, "dblclick", s[22])]), (be = !0)));
    },
    p(U, Y) {
      const x = {};
      (Y[0] & 64 && (x.isFavorited = U[6]),
        Y[0] & 131072 && (x.title = U[17].t("ASE.Web.Music.VO.FavoriteHelpText")),
        i.$set(x));
      let q = a;
      ((a = Le(U)),
        a === q
          ? le[a].p(U, Y)
          : (_e(),
            h(le[q], 1, 1, () => {
              le[q] = null;
            }),
            he(),
            (o = le[a]),
            o ? o.p(U, Y) : ((o = le[a] = j[a](U)), o.c()),
            _(o, 1),
            o.m(n, c)));
      const pe = {};
      (Y[0] & 32768 && (pe.artwork = U[15]),
        m.$set(pe),
        U[5]
          ? R
            ? (R.p(U, Y), Y[0] & 32 && _(R, 1))
            : ((R = Si(U)), R.c(), _(R, 1), R.m(u, null))
          : R &&
            (_e(),
            h(R, 1, 1, () => {
              R = null;
            }),
            he()),
        U[0].contentDescriptor
          ? ce
            ? (ce.p(U, Y), Y[0] & 1 && _(ce, 1))
            : ((ce = Ei(U)), ce.c(), _(ce, 1), ce.m(T, null))
          : ce &&
            (_e(),
            h(ce, 1, 1, () => {
              ce = null;
            }),
            he()),
        (!ae || Y[0] & 8192) && ke(p, U[13]),
        (!ae || Y[0] & 4096) && ke(G, U[12]),
        (!ae || Y[0] & 2048) && ke(fe, U[11]),
        (!ae || (Y[0] & 9 && X !== (X = U[3].currentMouseTarget === U[0]))) && f(e, "data-current-mouse-target", X),
        (!ae || Y[0] & 65536) && V(e, "selected", U[16]),
        (!ae || Y[0] & 2) && V(e, "library-track--disabled", U[1]),
        (!ae || Y[0] & 512) && V(e, "is-playing", U[9]),
        (!ae || Y[0] & 256) && V(e, "is-paused", U[8]),
        (!ae || Y[0] & 1024) && V(e, "is-loading", U[10]));
    },
    i(U) {
      ae || (_(i.$$.fragment, U), _(o), _(m.$$.fragment, U), _(R), _(ce), (ae = !0));
    },
    o(U) {
      (h(i.$$.fragment, U), h(o), h(m.$$.fragment, U), h(R), h(ce), (ae = !1));
    },
    d(U) {
      (U && d(e), H(i), le[a].d(), H(m), R && R.d(), ce && ce.d(), (be = !1), mt(re));
    },
  };
}
function Tl(s, e, t) {
  let i,
    r,
    l,
    n,
    a,
    o,
    c,
    u,
    m,
    k,
    E,
    g,
    T,
    w,
    A,
    y,
    p,
    F,
    te,
    N,
    G,
    W,
    K,
    ie = oe,
    fe = () => (ie(), (ie = Tt(te, (Q) => t(35, (K = Q)))), te),
    X,
    ae,
    be,
    re;
  s.$$.on_destroy.push(() => ie());
  var j;
  const le = Ze();
  De(s, le, (Q) => t(17, (re = Q)));
  const Le = tt(),
    R = Mt(),
    { queue: ce, isRestricted: U } = mr();
  (De(s, ce, (Q) => t(37, (ae = Q))), De(s, U, (Q) => t(36, (X = Q))));
  const Y = Ft();
  De(s, Y, (Q) => t(3, (be = Q)));
  const x = ut();
  let { item: q } = e,
    { items: pe = [] } = e,
    Ce = [];
  function de() {
    u && R(W.playAction);
  }
  function Ee(Q) {
    Y.handleClick(q, Q);
  }
  const ve = (Q) => {
    gr(E, T, g, !Q.detail, x, !1, !0, R);
  };
  ft(() => {
    x.unsubscribeFromUpdates(E);
  });
  const ne = () => Y.setCurrentMouseTarget(q);
  return (
    (s.$$set = (Q) => {
      ("item" in Q && t(0, (q = Q.item)), "items" in Q && t(25, (pe = Q.items)));
    }),
    (s.$$.update = () => {
      (s.$$.dirty[0] & 9 && t(16, (i = q.id && be.selectedItems.some((Q) => Q.id === q.id))),
        s.$$.dirty[0] & 1 && t(15, (r = q?.artwork || null)),
        s.$$.dirty[0] & 1 && t(14, (l = q?.name || "")),
        s.$$.dirty[0] & 1 && t(13, (n = q?.artistName || "")),
        s.$$.dirty[0] & 1 && t(12, (a = q?.albumName || "")),
        s.$$.dirty[0] & 1 && t(34, (o = Math.trunc(q?.durationInMillis / 1e3) || null)),
        s.$$.dirty[1] & 8 && t(11, (c = qt(o, Le.language) || "")),
        s.$$.dirty[0] & 1 && t(5, (u = q?.playAction || null)),
        s.$$.dirty[0] & 1 && t(2, (m = q?.contentRating === "explicit")),
        s.$$.dirty[0] & 1 && t(33, (k = ct(q))),
        s.$$.dirty[0] & 1 && t(28, (E = Gt(q))),
        s.$$.dirty[0] & 1 && t(29, (g = q?.contentDescriptor)),
        s.$$.dirty[0] & 536870912 && t(30, (T = g?.kind)),
        s.$$.dirty[1] & 68 && t(32, (w = k && ae.nowPlayingItemId === k)),
        s.$$.dirty[1] & 66 && t(10, (A = w && ae.derivedStates.isLoading)),
        s.$$.dirty[1] & 66 && t(9, (y = w && ae.derivedStates.isPlaying)),
        s.$$.dirty[1] & 66 && t(8, (p = w && ae.derivedStates.isPaused)),
        (s.$$.dirty[0] & 5) | (s.$$.dirty[1] & 32) && t(1, (F = q?.isDisabled || (m && X))),
        s.$$.dirty[0] & 268435456 && fe(t(7, (te = x.subscribeToUpdates(E)))),
        (s.$$.dirty[0] & 1409286144) | (s.$$.dirty[1] & 16) &&
          t(6, (N = K && (t(26, (j = x.get(E, T))) === null || j === void 0 ? void 0 : j.inFavorites))),
        s.$$.dirty[0] & 33554432 && Promise.all(pe).then((Q) => t(27, (Ce = Q))),
        s.$$.dirty[0] & 134217728 && t(31, (G = Ce.map((Q) => Q.contentDescriptor))),
        (s.$$.dirty[0] & 3) | (s.$$.dirty[1] & 1) &&
          t(4, (W = Object.assign(Object.assign({}, q), { playAction: !F && q.playAction && _r(q.playAction, G) }))));
    }),
    [
      q,
      F,
      m,
      be,
      W,
      u,
      N,
      te,
      p,
      y,
      A,
      c,
      a,
      n,
      l,
      r,
      i,
      re,
      le,
      ce,
      U,
      Y,
      de,
      Ee,
      ve,
      pe,
      j,
      Ce,
      E,
      g,
      T,
      G,
      w,
      k,
      o,
      K,
      X,
      ae,
      ne,
    ]
  );
}
class Pl extends Fe {
  constructor(e) {
    (super(), Ve(this, e, Tl, Cl, He, { item: 0, items: 25 }, null, [-1, -1]));
  }
}
function Ll(s) {
  let e, t, i, r, l;
  return (
    (e = new Pl({ props: { item: s[16], items: s[17] } })),
    (r = new xr({})),
    {
      c() {
        (O(e.$$.fragment), (t = J()), (i = S("div")), O(r.$$.fragment), this.h());
      },
      l(n) {
        (z(e.$$.fragment, n), (t = Z(n)), (i = I(n, "DIV", { class: !0, slot: !0 })));
        var a = v(i);
        (z(r.$$.fragment, a), a.forEach(d), this.h());
      },
      h() {
        (f(i, "class", "song-placeholder svelte-zg0bwg"), f(i, "slot", "placeholder"));
      },
      m(n, a) {
        (B(e, n, a), P(n, t, a), P(n, i, a), B(r, i, null), (l = !0));
      },
      p(n, a) {
        const o = {};
        (a & 65536 && (o.item = n[16]), a & 131072 && (o.items = n[17]), e.$set(o));
      },
      i(n) {
        l || (_(e.$$.fragment, n), _(r.$$.fragment, n), (l = !0));
      },
      o(n) {
        (h(e.$$.fragment, n), h(r.$$.fragment, n), (l = !1));
      },
      d(n) {
        (n && (d(t), d(i)), H(e, n), H(r));
      },
    }
  );
}
function Ml(s) {
  let e, t, i, r, l;
  return (
    (t = new El({})),
    (r = new Sr({
      props: {
        items: s[0],
        itemCount: s[2],
        amountToFetch: Fl,
        itemHeight: Vl,
        bufferHeight: $l,
        fetchIntentFn: Xr,
        bottomSpacerHidden: !1,
        restrainContainerWidth: !1,
        rowZebraStriping: !0,
        log: s[3],
        jet: s[4],
        overrideKeydown: s[5].handleKeydown,
        use: [
          [
            Wt,
            {
              dragData: { items: s[1] },
              badgeCount: s[1].length,
              dragImage: '[data-current-mouse-target="true"] .artwork-component picture',
            },
          ],
        ],
        $$slots: {
          itemComponent: [
            Ll,
            ({ item: n, visibleItems: a }) => ({ 16: n, 17: a }),
            ({ item: n, visibleItems: a }) => (n ? 65536 : 0) | (a ? 131072 : 0),
          ],
        },
        $$scope: { ctx: s },
      },
    })),
    r.$on("fetchComplete", s[7]),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), (i = J()), O(r.$$.fragment), this.h());
      },
      l(n) {
        e = I(n, "DIV", { class: !0, "data-testid": !0 });
        var a = v(e);
        (z(t.$$.fragment, a), (i = Z(a)), z(r.$$.fragment, a), a.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "songs-container svelte-zg0bwg"), f(e, "data-testid", "library-songs-component"));
      },
      m(n, a) {
        (P(n, e, a), B(t, e, null), b(e, i), B(r, e, null), (l = !0));
      },
      p(n, [a]) {
        const o = {};
        (a & 1 && (o.items = n[0]),
          a & 4 && (o.itemCount = n[2]),
          a & 2 &&
            (o.use = [
              [
                Wt,
                {
                  dragData: { items: n[1] },
                  badgeCount: n[1].length,
                  dragImage: '[data-current-mouse-target="true"] .artwork-component picture',
                },
              ],
            ]),
          a & 458752 && (o.$$scope = { dirty: a, ctx: n }),
          r.$set(o));
      },
      i(n) {
        l || (_(t.$$.fragment, n), _(r.$$.fragment, n), (l = !0));
      },
      o(n) {
        (h(t.$$.fragment, n), h(r.$$.fragment, n), (l = !1));
      },
      d(n) {
        (n && d(e), H(t), H(r));
      },
    }
  );
}
const Fl = 100,
  Vl = 44,
  $l = 1e3;
function Nl(s, e, t) {
  let i, r, l, n, a, o;
  var c;
  const u = Symbol(),
    m = Lt("<Songs>"),
    k = Pt(),
    E = Ft();
  De(s, E, (p) => t(11, (o = p)));
  const g = ut(),
    T = tt(),
    { state: w } = _t();
  De(s, w, (p) => t(12, (a = p)));
  let { section: A } = e;
  async function y(p) {
    var F;
    if (p.detail) {
      const { items: te } = p.detail;
      (E.addItems(u, te),
        await jt([{ items: te }], (F = a.user) === null || F === void 0 ? void 0 : F.subscriberType, k, m, T, g));
    }
  }
  return (
    At(() => {
      (St.set(!0), oi.set(!0));
    }),
    ft(() => {
      (St.set(!1), E.resetItems(u), oi.set(!1));
    }),
    (s.$$set = (p) => {
      "section" in p && t(8, (A = p.section));
    }),
    (s.$$.update = () => {
      (s.$$.dirty & 256 && t(0, (i = A?.items)),
        s.$$.dirty & 768 && t(2, (r = t(9, (c = A?.metadata)) === null || c === void 0 ? void 0 : c.total)),
        s.$$.dirty & 1 && E.addItems(u, i),
        s.$$.dirty & 2048 &&
          t(10, (l = o.selectedItems.includes(o.currentMouseTarget) ? o.selectedItems : [o.currentMouseTarget])),
        s.$$.dirty & 1024 && t(1, (n = l.map((p) => p?.contentDescriptor))));
    }),
    [i, n, r, m, k, E, w, y, A, c, l, o]
  );
}
class Rl extends Fe {
  constructor(e) {
    (super(), Ve(this, e, Nl, Ml, He, { section: 8 }));
  }
}
const Hl = "‪",
  Ai = "‬";
function Di(s) {
  if (typeof document > "u" || !(document.dir === pr.RTL)) return s;
  const t = s.slice(-1);
  return /^[a-z0-9]+$/i.test(t) || t === Ai ? s : s.replace(/.$/, `${Hl}${t}${Ai}`);
}
function Ci(s) {
  let e, t;
  return (
    (e = new ts({ props: { playAction: s[0], playButtonStyle: "non-platter", isStandAlone: !0, isFilled: !1 } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r & 1 && (l.playAction = i[0]), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function Ti(s) {
  let e,
    t,
    i,
    r = s[2] && s[2].length && Pi(s),
    l = s[1] && s[1].length && Li(s);
  return {
    c() {
      ((e = S("div")), r && r.c(), (t = J()), l && l.c(), this.h());
    },
    l(n) {
      e = I(n, "DIV", { class: !0, "data-testid": !0 });
      var a = v(e);
      (r && r.l(a), (t = Z(a)), l && l.l(a), a.forEach(d), this.h());
    },
    h() {
      (f(e, "class", "songs-list-row__by-line songs-list-row__by-line--work svelte-1wqzc4z"),
        f(e, "data-testid", "composer-header-second-row"));
    },
    m(n, a) {
      (P(n, e, a), r && r.m(e, null), b(e, t), l && l.m(e, null), (i = !0));
    },
    p(n, a) {
      (n[2] && n[2].length
        ? r
          ? (r.p(n, a), a & 4 && _(r, 1))
          : ((r = Pi(n)), r.c(), _(r, 1), r.m(e, t))
        : r &&
          (_e(),
          h(r, 1, 1, () => {
            r = null;
          }),
          he()),
        n[1] && n[1].length
          ? l
            ? (l.p(n, a), a & 2 && _(l, 1))
            : ((l = Li(n)), l.c(), _(l, 1), l.m(e, null))
          : l &&
            (_e(),
            h(l, 1, 1, () => {
              l = null;
            }),
            he()));
    },
    i(n) {
      i || (_(r), _(l), (i = !0));
    },
    o(n) {
      (h(r), h(l), (i = !1));
    },
    d(n) {
      (n && d(e), r && r.d(), l && l.d());
    },
  };
}
function Pi(s) {
  let e,
    t = s[9].t("ASE.Web.Music.SongsList.ComposerBy") + "",
    i,
    r,
    l,
    n;
  return (
    (l = new it({
      props: {
        items: s[2],
        translateFn: s[9].t,
        $$slots: { default: [Ol, ({ item: a }) => ({ 18: a }), ({ item: a }) => (a ? 262144 : 0)] },
        $$scope: { ctx: s },
      },
    })),
    {
      c() {
        ((e = S("span")), (i = ye(t)), (r = J()), O(l.$$.fragment), this.h());
      },
      l(a) {
        e = I(a, "SPAN", { class: !0 });
        var o = v(e);
        ((i = we(o, t)), (r = Z(o)), z(l.$$.fragment, o), o.forEach(d), this.h());
      },
      h() {
        f(e, "class", "svelte-1wqzc4z");
      },
      m(a, o) {
        (P(a, e, o), b(e, i), b(e, r), B(l, e, null), (n = !0));
      },
      p(a, o) {
        (!n || o & 512) && t !== (t = a[9].t("ASE.Web.Music.SongsList.ComposerBy") + "") && ke(i, t);
        const c = {};
        (o & 4 && (c.items = a[2]),
          o & 512 && (c.translateFn = a[9].t),
          o & 786432 && (c.$$scope = { dirty: o, ctx: a }),
          l.$set(c));
      },
      i(a) {
        n || (_(l.$$.fragment, a), (n = !0));
      },
      o(a) {
        (h(l.$$.fragment, a), (n = !1));
      },
      d(a) {
        (a && d(e), H(l));
      },
    }
  );
}
function Bl(s) {
  let e = s[18].title + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r & 262144 && e !== (e = i[18].title + "") && ke(t, e);
    },
    d(i) {
      i && d(t);
    },
  };
}
function Ol(s) {
  let e, t, i;
  return (
    (t = new Je({ props: { action: s[18].segue, $$slots: { default: [Bl] }, $$scope: { ctx: s } } })),
    {
      c() {
        ((e = S("span")), O(t.$$.fragment));
      },
      l(r) {
        e = I(r, "SPAN", {});
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l & 262144 && (n.action = r[18].segue), l & 786432 && (n.$$scope = { dirty: l, ctx: r }), t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Li(s) {
  let e, t, i;
  return (
    (t = new it({
      props: {
        items: s[1],
        translateFn: s[9].t,
        $$slots: { default: [Wl, ({ item: r }) => ({ 17: r }), ({ item: r }) => (r ? 131072 : 0)] },
        $$scope: { ctx: s },
      },
    })),
    {
      c() {
        ((e = S("span")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "SPAN", { class: !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        f(e, "class", "svelte-1wqzc4z");
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l & 2 && (n.items = r[1]),
          l & 512 && (n.translateFn = r[9].t),
          l & 655360 && (n.$$scope = { dirty: l, ctx: r }),
          t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function zl(s) {
  let e = s[17].title + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r & 131072 && e !== (e = i[17].title + "") && ke(t, e);
    },
    d(i) {
      i && d(t);
    },
  };
}
function Wl(s) {
  let e, t, i;
  return (
    (t = new Je({ props: { action: s[17].segue, $$slots: { default: [zl] }, $$scope: { ctx: s } } })),
    {
      c() {
        ((e = S("span")), O(t.$$.fragment));
      },
      l(r) {
        e = I(r, "SPAN", {});
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l & 131072 && (n.action = r[17].segue), l & 655360 && (n.$$scope = { dirty: l, ctx: r }), t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Kl(s) {
  let e,
    t,
    i,
    r,
    l,
    n = Di(s[8]) + "",
    a,
    o,
    c,
    u,
    m,
    k,
    E,
    g,
    T,
    w,
    A,
    y,
    p,
    F,
    te,
    N = s[0] && Ci(s),
    G = s[7] && Ti(s);
  return (
    (y = new Zt({
      props: {
        attachedTo: s[3],
        isPlayable: s[6],
        itemProperties: { subtitleLinks: [...s[2], ...s[1]], title: s[8] },
        hasMaterial: !1,
        buttonStyle: "non-platter",
      },
    })),
    {
      c() {
        ((e = S("div")),
          (t = S("div")),
          N && N.c(),
          (i = J()),
          (r = S("div")),
          (l = S("span")),
          (a = ye(n)),
          (o = J()),
          G && G.c(),
          (c = J()),
          (u = S("div")),
          (m = S("div")),
          (k = S("div")),
          (E = J()),
          (g = S("time")),
          (T = ye(s[5])),
          (w = J()),
          (A = S("div")),
          O(y.$$.fragment),
          this.h());
      },
      l(W) {
        e = I(W, "DIV", { class: !0, "data-testid": !0 });
        var K = v(e);
        t = I(K, "DIV", { class: !0 });
        var ie = v(t);
        (N && N.l(ie), ie.forEach(d), (i = Z(K)), (r = I(K, "DIV", { role: !0, class: !0 })));
        var fe = v(r);
        l = I(fe, "SPAN", { class: !0, "data-testid": !0 });
        var X = v(l);
        ((a = we(X, n)),
          X.forEach(d),
          (o = Z(fe)),
          G && G.l(fe),
          fe.forEach(d),
          (c = Z(K)),
          (u = I(K, "DIV", { role: !0, class: !0 })));
        var ae = v(u);
        m = I(ae, "DIV", { class: !0 });
        var be = v(m);
        ((k = I(be, "DIV", { class: !0 })),
          v(k).forEach(d),
          (E = Z(be)),
          (g = I(be, "TIME", { datetime: !0, class: !0, "data-testid": !0 })));
        var re = v(g);
        ((T = we(re, s[5])), re.forEach(d), (w = Z(be)), (A = I(be, "DIV", { class: !0 })));
        var j = v(A);
        (z(y.$$.fragment, j), j.forEach(d), be.forEach(d), ae.forEach(d), K.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "songs-list__col songs-list__col--shim svelte-1wqzc4z"),
          f(l, "class", "composer-header__first-row svelte-1wqzc4z"),
          f(l, "data-testid", "composer-header-first-row"),
          f(r, "role", "columnheader"),
          f(r, "class", "songs-list__col songs-list__col--song songs-list__col--work-header svelte-1wqzc4z"),
          f(k, "class", "songs-list-row__add-to-library"),
          f(g, "datetime", s[4]),
          f(g, "class", "songs-list-row__length svelte-1wqzc4z"),
          f(g, "data-testid", "composer-header-duration"),
          f(A, "class", "songs-list-row__context-menu svelte-1wqzc4z"),
          f(m, "class", "songs-list-row__controls svelte-1wqzc4z"),
          f(u, "role", "columnheader"),
          f(
            u,
            "class",
            "songs-list__col songs-list__col--time songs-list__header-col songs-list__header-col--time svelte-1wqzc4z",
          ),
          f(e, "class", "composer-header songs-list-row songs-list-row--works-list-header svelte-1wqzc4z"),
          f(e, "data-testid", "composer-header"));
      },
      m(W, K) {
        (P(W, e, K),
          b(e, t),
          N && N.m(t, null),
          b(e, i),
          b(e, r),
          b(r, l),
          b(l, a),
          b(r, o),
          G && G.m(r, null),
          b(e, c),
          b(e, u),
          b(u, m),
          b(m, k),
          b(m, E),
          b(m, g),
          b(g, T),
          b(m, w),
          b(m, A),
          B(y, A, null),
          (p = !0),
          F || ((te = Me(e, "dblclick", s[15])), (F = !0)));
      },
      p(W, [K]) {
        (W[0]
          ? N
            ? (N.p(W, K), K & 1 && _(N, 1))
            : ((N = Ci(W)), N.c(), _(N, 1), N.m(t, null))
          : N &&
            (_e(),
            h(N, 1, 1, () => {
              N = null;
            }),
            he()),
          (!p || K & 256) && n !== (n = Di(W[8]) + "") && ke(a, n),
          W[7]
            ? G
              ? (G.p(W, K), K & 128 && _(G, 1))
              : ((G = Ti(W)), G.c(), _(G, 1), G.m(r, null))
            : G &&
              (_e(),
              h(G, 1, 1, () => {
                G = null;
              }),
              he()),
          (!p || K & 32) && ke(T, W[5]),
          (!p || K & 16) && f(g, "datetime", W[4]));
        const ie = {};
        (K & 8 && (ie.attachedTo = W[3]),
          K & 64 && (ie.isPlayable = W[6]),
          K & 262 && (ie.itemProperties = { subtitleLinks: [...W[2], ...W[1]], title: W[8] }),
          y.$set(ie));
      },
      i(W) {
        p || (_(N), _(G), _(y.$$.fragment, W), (p = !0));
      },
      o(W) {
        (h(N), h(G), h(y.$$.fragment, W), (p = !1));
      },
      d(W) {
        (W && d(e), N && N.d(), G && G.d(), H(y), (F = !1), te());
      },
    }
  );
}
function Ul(s, e, t) {
  let i, r, l, n, a, o, c, u, m, k, E;
  var g;
  const T = Ze();
  De(s, T, (F) => t(9, (E = F)));
  const w = tt(),
    A = Mt();
  let { header: y } = e;
  const p = () => A(a);
  return (
    (s.$$set = (F) => {
      "header" in F && t(12, (y = F.header));
    }),
    (s.$$.update = () => {
      (s.$$.dirty & 4096 && t(8, (i = y.firstRowText || "")),
        s.$$.dirty & 12288 && t(2, (r = t(13, (g = y.composerLinks)) !== null && g !== void 0 ? g : [])),
        s.$$.dirty & 4096 && t(1, (l = y.artistLinks)),
        s.$$.dirty & 6 && t(7, (n = r?.length || l?.length)),
        s.$$.dirty & 4096 && t(0, (a = y.playAction)),
        s.$$.dirty & 1 && t(6, (o = !!a)),
        s.$$.dirty & 4096 && t(14, (c = Math.trunc(y.duration / 1e3))),
        s.$$.dirty & 16384 && t(5, (u = qt(c, w.language))),
        s.$$.dirty & 16384 && t(4, (m = br(c))),
        s.$$.dirty & 1 && t(3, (k = es(a) && a.items)));
    }),
    [a, l, r, k, m, u, o, n, i, E, T, A, y, g, c, p]
  );
}
class jl extends Fe {
  constructor(e) {
    (super(), Ve(this, e, Ul, Kl, He, { header: 12 }));
  }
}
function ql(s) {
  let e,
    t,
    i = [{ xmlns: "http://www.w3.org/2000/svg" }, { width: "6" }, { height: "6" }, { viewBox: "0 0 64 64" }, s[0]],
    r = {};
  for (let l = 0; l < i.length; l += 1) r = Ke(r, i[l]);
  return {
    c() {
      ((e = Ge("svg")), (t = Ge("path")), this.h());
    },
    l(l) {
      e = qe(l, "svg", { xmlns: !0, width: !0, height: !0, viewBox: !0 });
      var n = v(e);
      ((t = qe(n, "path", { d: !0 })), v(t).forEach(d), n.forEach(d), this.h());
    },
    h() {
      (f(
        t,
        "d",
        "M31.948 61.587c16.185 0 29.587-13.43 29.587-29.587 0-16.186-13.43-29.587-29.616-29.587C15.762 2.413 2.36 15.814 2.36 32c0 16.157 13.43 29.587 29.587 29.587Z",
      ),
        Xe(e, r));
    },
    m(l, n) {
      (P(l, e, n), b(e, t));
    },
    p(l, [n]) {
      Xe(
        e,
        (r = Ct(i, [
          { xmlns: "http://www.w3.org/2000/svg" },
          { width: "6" },
          { height: "6" },
          { viewBox: "0 0 64 64" },
          n & 1 && l[0],
        ])),
      );
    },
    i: oe,
    o: oe,
    d(l) {
      l && d(e);
    },
  };
}
function Gl(s, e, t) {
  return (
    (s.$$set = (i) => {
      t(0, (e = Ke(Ke({}, e), xe(i))));
    }),
    (e = xe(e)),
    [e]
  );
}
class Zl extends Fe {
  constructor(e) {
    (super(), Ve(this, e, Gl, ql, Dt, {}));
  }
}
function Mi(s) {
  let e, t, i, r;
  return (
    (t = new Zl({})),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(l) {
        e = I(l, "DIV", { class: !0, role: !0, "aria-label": !0, "data-testid": !0 });
        var n = v(e);
        (z(t.$$.fragment, n), n.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "popular svelte-taox9z"),
          f(e, "role", "img"),
          f(e, "aria-label", (i = s[3].t("ASE.Web.Music.PopularTrack"))),
          f(e, "data-testid", "popular-glyph"));
      },
      m(l, n) {
        (P(l, e, n), B(t, e, null), (r = !0));
      },
      p(l, n) {
        (!r || (n & 8 && i !== (i = l[3].t("ASE.Web.Music.PopularTrack")))) && f(e, "aria-label", i);
      },
      i(l) {
        r || (_(t.$$.fragment, l), (r = !0));
      },
      o(l) {
        (h(t.$$.fragment, l), (r = !1));
      },
      d(l) {
        (l && d(e), H(t));
      },
    }
  );
}
function Fi(s) {
  let e, t, i;
  return (
    (t = new fr({
      props: { isFavorited: s[1], platter: !1, enabled: !0, title: s[3].t("ASE.Web.Music.VO.FavoriteHelpText") },
    })),
    t.$on("toggle", s[5]),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "favorite svelte-taox9z"), V(e, "is-favorited", s[1]));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l & 2 && (n.isFavorited = r[1]),
          l & 8 && (n.title = r[3].t("ASE.Web.Music.VO.FavoriteHelpText")),
          t.$set(n),
          (!i || l & 2) && V(e, "is-favorited", r[1]));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Jl(s) {
  let e,
    t,
    i,
    r = s[0] && Mi(s),
    l = s[2] && Fi(s);
  return {
    c() {
      ((e = S("div")), r && r.c(), (t = J()), l && l.c(), this.h());
    },
    l(n) {
      e = I(n, "DIV", { class: !0 });
      var a = v(e);
      (r && r.l(a), (t = Z(a)), l && l.l(a), a.forEach(d), this.h());
    },
    h() {
      f(e, "class", "favorite-or-popular svelte-taox9z");
    },
    m(n, a) {
      (P(n, e, a), r && r.m(e, null), b(e, t), l && l.m(e, null), (i = !0));
    },
    p(n, [a]) {
      (n[0]
        ? r
          ? (r.p(n, a), a & 1 && _(r, 1))
          : ((r = Mi(n)), r.c(), _(r, 1), r.m(e, t))
        : r &&
          (_e(),
          h(r, 1, 1, () => {
            r = null;
          }),
          he()),
        n[2]
          ? l
            ? (l.p(n, a), a & 4 && _(l, 1))
            : ((l = Fi(n)), l.c(), _(l, 1), l.m(e, null))
          : l &&
            (_e(),
            h(l, 1, 1, () => {
              l = null;
            }),
            he()));
    },
    i(n) {
      i || (_(r), _(l), (i = !0));
    },
    o(n) {
      (h(r), h(l), (i = !1));
    },
    d(n) {
      (n && d(e), r && r.d(), l && l.d());
    },
  };
}
function Ql(s, e, t) {
  let i;
  const r = Ze();
  De(s, r, (c) => t(3, (i = c)));
  let { isPopular: l = !1 } = e,
    { inFavorites: n = !1 } = e,
    { showFavoriteButton: a = !0 } = e;
  function o(c) {
    vr.call(this, s, c);
  }
  return (
    (s.$$set = (c) => {
      ("isPopular" in c && t(0, (l = c.isPopular)),
        "inFavorites" in c && t(1, (n = c.inFavorites)),
        "showFavoriteButton" in c && t(2, (a = c.showFavoriteButton)));
    }),
    [l, n, a, i, r, o]
  );
}
class Yl extends Fe {
  constructor(e) {
    (super(), Ve(this, e, Ql, Jl, He, { isPopular: 0, inFavorites: 1, showFavoriteButton: 2 }));
  }
}
function Xl(s) {
  let e,
    t,
    i = [
      { xmlns: "http://www.w3.org/2000/svg" },
      { "xml:space": "preserve" },
      { "fill-rule": "evenodd" },
      { "stroke-linejoin": "round" },
      { "stroke-miterlimit": "2" },
      { "clip-rule": "evenodd" },
      { "data-testid": "track-video-svg" },
      { viewBox: "0 0 19 16" },
      s[0],
    ],
    r = {};
  for (let l = 0; l < i.length; l += 1) r = Ke(r, i[l]);
  return {
    c() {
      ((e = Ge("svg")), (t = Ge("path")), this.h());
    },
    l(l) {
      e = qe(l, "svg", {
        xmlns: !0,
        "xml:space": !0,
        "fill-rule": !0,
        "stroke-linejoin": !0,
        "stroke-miterlimit": !0,
        "clip-rule": !0,
        "data-testid": !0,
        viewBox: !0,
      });
      var n = v(e);
      ((t = qe(n, "path", { "fill-rule": !0, d: !0 })), v(t).forEach(d), n.forEach(d), this.h());
    },
    h() {
      (f(t, "fill-rule", "nonzero"),
        f(
          t,
          "d",
          "M16.747 12.437c1.166 0 1.753-.565 1.753-1.771V2.771C18.5 1.565 17.913 1 16.747 1H2.253C1.087 1 .5 1.565.5 2.771v7.895c0 1.206.587 1.771 1.753 1.771zm-.02-1.109H2.273c-.47 0-.675-.193-.675-.675V2.791c0-.489.205-.682.675-.682h14.454c.47 0 .675.193.675.682v7.862c0 .482-.205.675-.675.675m-8.738-1.296c.976 0 1.637-.709 1.637-1.708V5.961c0-.255.055-.324.205-.359l1.603-.385c.327-.09.429-.159.429-.559v-1.35c0-.262-.095-.379-.457-.289l-1.991.503c-.341.082-.41.151-.41.558v3.107c0 .303-.027.358-.375.455l-.627.165c-.621.165-1.139.537-1.139 1.213 0 .585.436 1.012 1.125 1.012M13.828 15a.636.636 0 0 0 .627-.648.636.636 0 0 0-.627-.647H5.159a.64.64 0 0 0-.635.647c0 .359.287.648.635.648z",
        ),
        Xe(e, r));
    },
    m(l, n) {
      (P(l, e, n), b(e, t));
    },
    p(l, [n]) {
      Xe(
        e,
        (r = Ct(i, [
          { xmlns: "http://www.w3.org/2000/svg" },
          { "xml:space": "preserve" },
          { "fill-rule": "evenodd" },
          { "stroke-linejoin": "round" },
          { "stroke-miterlimit": "2" },
          { "clip-rule": "evenodd" },
          { "data-testid": "track-video-svg" },
          { viewBox: "0 0 19 16" },
          n & 1 && l[0],
        ])),
      );
    },
    i: oe,
    o: oe,
    d(l) {
      l && d(e);
    },
  };
}
function xl(s, e, t) {
  return (
    (s.$$set = (i) => {
      t(0, (e = Ke(Ke({}, e), xe(i))));
    }),
    (e = xe(e)),
    [e]
  );
}
class en extends Fe {
  constructor(e) {
    (super(), Ve(this, e, xl, Xl, Dt, {}));
  }
}
function Vi(s) {
  let e, t, i;
  return (
    (t = new en({})),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        f(e, "class", "songs-list-row__video-glyph svelte-g4oey1");
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function tn(s) {
  let e, t;
  return {
    c() {
      ((e = S("div")), (t = ye(s[46])), this.h());
    },
    l(i) {
      e = I(i, "DIV", { class: !0, "data-testid": !0 });
      var r = v(e);
      ((t = we(r, s[46])), r.forEach(d), this.h());
    },
    h() {
      (f(e, "class", "songs-list-row__column-data svelte-g4oey1"), f(e, "data-testid", "track-number"));
    },
    m(i, r) {
      (P(i, e, r), b(e, t));
    },
    p(i, r) {
      r[1] & 32768 && ke(t, i[46]);
    },
    i: oe,
    o: oe,
    d(i) {
      i && d(e);
    },
  };
}
function rn(s) {
  let e, t, i, r;
  const l = [ln, sn],
    n = [];
  function a(o, c) {
    return o[49] ? 0 : 1;
  }
  return (
    (e = a(s)),
    (t = n[e] = l[e](s)),
    {
      c() {
        (t.c(), (i = Re()));
      },
      l(o) {
        (t.l(o), (i = Re()));
      },
      m(o, c) {
        (n[e].m(o, c), P(o, i, c), (r = !0));
      },
      p(o, c) {
        let u = e;
        ((e = a(o)),
          e === u
            ? n[e].p(o, c)
            : (_e(),
              h(n[u], 1, 1, () => {
                n[u] = null;
              }),
              he(),
              (t = n[e]),
              t ? t.p(o, c) : ((t = n[e] = l[e](o)), t.c()),
              _(t, 1),
              t.m(i.parentNode, i)));
      },
      i(o) {
        r || (_(t), (r = !0));
      },
      o(o) {
        (h(t), (r = !1));
      },
      d(o) {
        (o && d(i), n[e].d(o));
      },
    }
  );
}
function sn(s) {
  let e, t;
  return (
    (e = new Kt({
      props: {
        artwork: s[22],
        artworkProfile: s[44](),
        badgeArtwork: s[19]?.attributes.artwork,
        badgeName: s[19]?.attributes.name,
      },
    })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r[0] & 4194304 && (l.artwork = i[22]),
          r[1] & 8192 && (l.artworkProfile = i[44]()),
          r[0] & 524288 && (l.badgeArtwork = i[19]?.attributes.artwork),
          r[0] & 524288 && (l.badgeName = i[19]?.attributes.name),
          e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function ln(s) {
  let e, t, i, r, l, n;
  return (
    (t = new Kt({
      props: {
        artwork: s[22],
        artworkProfile: s[44](),
        badgeArtwork: s[19]?.attributes.artwork,
        badgeName: s[19]?.attributes.name,
      },
    })),
    (l = new Kt({ props: { artwork: s[22], artworkProfile: s[44](), badgeArtwork: void 0, badgeName: void 0 } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), (i = J()), (r = S("div")), O(l.$$.fragment), this.h());
      },
      l(a) {
        e = I(a, "DIV", { class: !0 });
        var o = v(e);
        (z(t.$$.fragment, o), o.forEach(d), (i = Z(a)), (r = I(a, "DIV", { class: !0 })));
        var c = v(r);
        (z(l.$$.fragment, c), c.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "is-viewport-small"), f(r, "class", "is-viewport-large"));
      },
      m(a, o) {
        (P(a, e, o), B(t, e, null), P(a, i, o), P(a, r, o), B(l, r, null), (n = !0));
      },
      p(a, o) {
        const c = {};
        (o[0] & 4194304 && (c.artwork = a[22]),
          o[1] & 8192 && (c.artworkProfile = a[44]()),
          o[0] & 524288 && (c.badgeArtwork = a[19]?.attributes.artwork),
          o[0] & 524288 && (c.badgeName = a[19]?.attributes.name),
          t.$set(c));
        const u = {};
        (o[0] & 4194304 && (u.artwork = a[22]), o[1] & 8192 && (u.artworkProfile = a[44]()), l.$set(u));
      },
      i(a) {
        n || (_(t.$$.fragment, a), _(l.$$.fragment, a), (n = !0));
      },
      o(a) {
        (h(t.$$.fragment, a), h(l.$$.fragment, a), (n = !1));
      },
      d(a) {
        (a && (d(e), d(i), d(r)), H(t), H(l));
      },
    }
  );
}
function $i(s) {
  let e, t, i;
  return (
    (t = new hr({
      props: {
        ariaLabel: s[26].t("ASE.Web.Music.Album.Track.Play.AriaLabel", {
          songName: s[14],
          artistName: s[0].artistName,
        }),
        item: s[31],
        isExplicit: s[12],
      },
    })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0, "data-testid": !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "songs-list-row__play-button-wrapper svelte-g4oey1"), f(e, "data-testid", "track-play-button"));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l[0] & 67125249 &&
          (n.ariaLabel = r[26].t("ASE.Web.Music.Album.Track.Play.AriaLabel", {
            songName: r[14],
            artistName: r[0].artistName,
          })),
          l[1] & 1 && (n.item = r[31]),
          l[0] & 4096 && (n.isExplicit = r[12]),
          t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function nn(s) {
  let e, t;
  return (
    (e = new Je({ props: { action: s[41], $$slots: { default: [an] }, $$scope: { ctx: s } } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r[1] & 1024 && (l.action = i[41]),
          (r[0] & 16384) | (r[3] & 4096) && (l.$$scope = { dirty: r, ctx: i }),
          e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function on(s) {
  let e, t, i, r, l, n;
  return (
    (t = new Je({ props: { action: s[41], $$slots: { default: [cn] }, $$scope: { ctx: s } } })),
    (l = new us({})),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), (i = J()), (r = S("span")), O(l.$$.fragment), this.h());
      },
      l(a) {
        e = I(a, "DIV", { class: !0, dir: !0 });
        var o = v(e);
        (z(t.$$.fragment, o), (i = Z(o)), (r = I(o, "SPAN", { class: !0 })));
        var c = v(r);
        (z(l.$$.fragment, c), c.forEach(d), o.forEach(d), this.h());
      },
      h() {
        (f(r, "class", "songs-list-row__badge songs-list-row__badge--explicit svelte-g4oey1"),
          f(e, "class", "songs-list-row__explicit-wrapper svelte-g4oey1"),
          f(e, "dir", "auto"));
      },
      m(a, o) {
        (P(a, e, o), B(t, e, null), b(e, i), b(e, r), B(l, r, null), (n = !0));
      },
      p(a, o) {
        const c = {};
        (o[1] & 1024 && (c.action = a[41]),
          (o[0] & 16384) | (o[3] & 4096) && (c.$$scope = { dirty: o, ctx: a }),
          t.$set(c));
      },
      i(a) {
        n || (_(t.$$.fragment, a), _(l.$$.fragment, a), (n = !0));
      },
      o(a) {
        (h(t.$$.fragment, a), h(l.$$.fragment, a), (n = !1));
      },
      d(a) {
        (a && d(e), H(t), H(l));
      },
    }
  );
}
function an(s) {
  let e, t;
  return {
    c() {
      ((e = S("div")), (t = ye(s[14])), this.h());
    },
    l(i) {
      e = I(i, "DIV", { class: !0, "aria-label": !0, tabindex: !0, role: !0, dir: !0, "data-testid": !0 });
      var r = v(e);
      ((t = we(r, s[14])), r.forEach(d), this.h());
    },
    h() {
      (f(e, "class", "songs-list-row__song-name svelte-g4oey1"),
        f(e, "aria-label", s[14]),
        f(e, "tabindex", "-1"),
        f(e, "role", "checkbox"),
        f(e, "dir", "auto"),
        f(e, "data-testid", "track-title"));
    },
    m(i, r) {
      (P(i, e, r), b(e, t));
    },
    p(i, r) {
      (r[0] & 16384 && ke(t, i[14]), r[0] & 16384 && f(e, "aria-label", i[14]));
    },
    d(i) {
      i && d(e);
    },
  };
}
function cn(s) {
  let e, t;
  return {
    c() {
      ((e = S("div")), (t = ye(s[14])), this.h());
    },
    l(i) {
      e = I(i, "DIV", { class: !0, "aria-label": !0, tabindex: !0, role: !0, dir: !0, "data-testid": !0 });
      var r = v(e);
      ((t = we(r, s[14])), r.forEach(d), this.h());
    },
    h() {
      (f(e, "class", "songs-list-row__song-name svelte-g4oey1"),
        f(e, "aria-label", s[14]),
        f(e, "tabindex", "-1"),
        f(e, "role", "checkbox"),
        f(e, "dir", "auto"),
        f(e, "data-testid", "track-title"));
    },
    m(i, r) {
      (P(i, e, r), b(e, t));
    },
    p(i, r) {
      (r[0] & 16384 && ke(t, i[14]), r[0] & 16384 && f(e, "aria-label", i[14]));
    },
    d(i) {
      i && d(e);
    },
  };
}
function Ni(s) {
  let e, t, i, r;
  return (
    (i = new it({
      props: {
        items: s[13],
        translateFn: s[26].t,
        $$slots: { default: [fn, ({ item: l }) => ({ 104: l }), ({ item: l }) => [0, 0, 0, l ? 2048 : 0]] },
        $$scope: { ctx: s },
      },
    })),
    {
      c() {
        ((e = S("div")), (t = S("span")), O(i.$$.fragment), this.h());
      },
      l(l) {
        e = I(l, "DIV", { class: !0, "data-testid": !0, dir: !0 });
        var n = v(e);
        t = I(n, "SPAN", { class: !0 });
        var a = v(t);
        (z(i.$$.fragment, a), a.forEach(d), n.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "svelte-g4oey1"),
          f(e, "class", "songs-list-row__by-line svelte-g4oey1"),
          f(e, "data-testid", "track-title-by-line"),
          f(e, "dir", "auto"),
          V(e, "songs-list-row__by-line__mobile", !s[6] || s[25]));
      },
      m(l, n) {
        (P(l, e, n), b(e, t), B(i, t, null), (r = !0));
      },
      p(l, n) {
        const a = {};
        (n[0] & 8192 && (a.items = l[13]),
          n[0] & 67108864 && (a.translateFn = l[26].t),
          n[3] & 6144 && (a.$$scope = { dirty: n, ctx: l }),
          i.$set(a),
          (!r || n[0] & 33554496) && V(e, "songs-list-row__by-line__mobile", !l[6] || l[25]));
      },
      i(l) {
        r || (_(i.$$.fragment, l), (r = !0));
      },
      o(l) {
        (h(i.$$.fragment, l), (r = !1));
      },
      d(l) {
        (l && d(e), H(i));
      },
    }
  );
}
function un(s) {
  let e = s[104].title + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r[3] & 2048 && e !== (e = i[104].title + "") && ke(t, e);
    },
    d(i) {
      i && d(t);
    },
  };
}
function fn(s) {
  let e, t;
  return (
    (e = new Je({ props: { action: s[104].segue, $$slots: { default: [un] }, $$scope: { ctx: s } } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r[3] & 2048 && (l.action = i[104].segue), r[3] & 6144 && (l.$$scope = { dirty: r, ctx: i }), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function Ri(s) {
  let e, t;
  return {
    c() {
      ((e = S("div")), (t = ye(s[45])), this.h());
    },
    l(i) {
      e = I(i, "DIV", { class: !0, "data-testid": !0 });
      var r = v(e);
      ((t = we(r, s[45])), r.forEach(d), this.h());
    },
    h() {
      (f(e, "class", "songs-list-row__rank svelte-g4oey1"), f(e, "data-testid", "track-ranking"));
    },
    m(i, r) {
      (P(i, e, r), b(e, t));
    },
    p(i, r) {
      r[1] & 16384 && ke(t, i[45]);
    },
    d(i) {
      i && d(e);
    },
  };
}
function Hi(s) {
  let e, t, i, r, l;
  const n = [mn, dn],
    a = [];
  function o(c, u) {
    return c[24] ? 0 : 1;
  }
  return (
    (i = o(s)),
    (r = a[i] = n[i](s)),
    {
      c() {
        ((e = S("div")), (t = S("div")), r.c(), this.h());
      },
      l(c) {
        e = I(c, "DIV", { class: !0, "data-testid": !0 });
        var u = v(e);
        t = I(u, "DIV", { class: !0, dir: !0 });
        var m = v(t);
        (r.l(m), m.forEach(d), u.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "songs-list__song-link-wrapper svelte-g4oey1"),
          f(t, "dir", "auto"),
          f(e, "class", "songs-list__col songs-list__col--secondary svelte-g4oey1"),
          f(e, "data-testid", "track-column-secondary"));
      },
      m(c, u) {
        (P(c, e, u), b(e, t), a[i].m(t, null), (l = !0));
      },
      p(c, u) {
        let m = i;
        ((i = o(c)),
          i === m
            ? a[i].p(c, u)
            : (_e(),
              h(a[m], 1, 1, () => {
                a[m] = null;
              }),
              he(),
              (r = a[i]),
              r ? r.p(c, u) : ((r = a[i] = n[i](c)), r.c()),
              _(r, 1),
              r.m(t, null)));
      },
      i(c) {
        l || (_(r), (l = !0));
      },
      o(c) {
        (h(r), (l = !1));
      },
      d(c) {
        (c && d(e), a[i].d());
      },
    }
  );
}
function dn(s) {
  let e, t;
  return (
    (e = new it({
      props: {
        items: s[13],
        translateFn: s[26].t,
        $$slots: { default: [hn, ({ item: i }) => ({ 104: i }), ({ item: i }) => [0, 0, 0, i ? 2048 : 0]] },
        $$scope: { ctx: s },
      },
    })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r[0] & 8192 && (l.items = i[13]),
          r[0] & 67108864 && (l.translateFn = i[26].t),
          r[3] & 6144 && (l.$$scope = { dirty: r, ctx: i }),
          e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function mn(s) {
  let e, t;
  return (
    (e = new it({
      props: {
        items: s[40],
        translateFn: s[26].t,
        $$slots: { default: [pn, ({ item: i }) => ({ 103: i }), ({ item: i }) => [0, 0, 0, i ? 1024 : 0]] },
        $$scope: { ctx: s },
      },
    })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r[1] & 512 && (l.items = i[40]),
          r[0] & 67108864 && (l.translateFn = i[26].t),
          r[3] & 5120 && (l.$$scope = { dirty: r, ctx: i }),
          e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function _n(s) {
  let e = s[104].title + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r[3] & 2048 && e !== (e = i[104].title + "") && ke(t, e);
    },
    d(i) {
      i && d(t);
    },
  };
}
function hn(s) {
  let e, t, i;
  return (
    (t = new Je({ props: { action: s[104].segue, $$slots: { default: [_n] }, $$scope: { ctx: s } } })),
    {
      c() {
        ((e = S("span")), O(t.$$.fragment));
      },
      l(r) {
        e = I(r, "SPAN", {});
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l[3] & 2048 && (n.action = r[104].segue), l[3] & 6144 && (n.$$scope = { dirty: l, ctx: r }), t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function gn(s) {
  let e = s[103].title + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r[3] & 1024 && e !== (e = i[103].title + "") && ke(t, e);
    },
    d(i) {
      i && d(t);
    },
  };
}
function pn(s) {
  let e, t, i;
  return (
    (t = new Je({ props: { action: s[103].segue, $$slots: { default: [gn] }, $$scope: { ctx: s } } })),
    {
      c() {
        ((e = S("span")), O(t.$$.fragment));
      },
      l(r) {
        e = I(r, "SPAN", {});
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l[3] & 1024 && (n.action = r[103].segue), l[3] & 5120 && (n.$$scope = { dirty: l, ctx: r }), t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Bi(s) {
  let e, t, i, r, l, n;
  const a = [vn, bn],
    o = [];
  function c(u, m) {
    return u[24] ? 0 : 1;
  }
  return (
    (i = c(s)),
    (r = o[i] = a[i](s)),
    {
      c() {
        ((e = S("div")), (t = S("div")), r.c(), this.h());
      },
      l(u) {
        e = I(u, "DIV", { class: !0, "data-testid": !0 });
        var m = v(e);
        t = I(m, "DIV", { class: !0, dir: !0 });
        var k = v(t);
        (r.l(k), k.forEach(d), m.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "songs-list__song-link-wrapper svelte-g4oey1"),
          f(t, "dir", (l = s[24] ? void 0 : "auto")),
          f(e, "class", "songs-list__col songs-list__col--tertiary svelte-g4oey1"),
          f(e, "data-testid", "track-column-tertiary"));
      },
      m(u, m) {
        (P(u, e, m), b(e, t), o[i].m(t, null), (n = !0));
      },
      p(u, m) {
        let k = i;
        ((i = c(u)),
          i === k
            ? o[i].p(u, m)
            : (_e(),
              h(o[k], 1, 1, () => {
                o[k] = null;
              }),
              he(),
              (r = o[i]),
              r ? r.p(u, m) : ((r = o[i] = a[i](u)), r.c()),
              _(r, 1),
              r.m(t, null)),
          (!n || (m[0] & 16777216 && l !== (l = u[24] ? void 0 : "auto"))) && f(t, "dir", l));
      },
      i(u) {
        n || (_(r), (n = !0));
      },
      o(u) {
        (h(r), (n = !1));
      },
      d(u) {
        (u && d(e), o[i].d());
      },
    }
  );
}
function bn(s) {
  let e, t;
  return (
    (e = new it({
      props: {
        items: s[40],
        translateFn: s[26].t,
        $$slots: { default: [wn, ({ item: i }) => ({ 103: i }), ({ item: i }) => [0, 0, 0, i ? 1024 : 0]] },
        $$scope: { ctx: s },
      },
    })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r[1] & 512 && (l.items = i[40]),
          r[0] & 67108864 && (l.translateFn = i[26].t),
          r[3] & 5120 && (l.$$scope = { dirty: r, ctx: i }),
          e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function vn(s) {
  let e,
    t,
    i = s[19] && Oi(s);
  return {
    c() {
      (i && i.c(), (e = Re()));
    },
    l(r) {
      (i && i.l(r), (e = Re()));
    },
    m(r, l) {
      (i && i.m(r, l), P(r, e, l), (t = !0));
    },
    p(r, l) {
      r[19]
        ? i
          ? (i.p(r, l), l[0] & 524288 && _(i, 1))
          : ((i = Oi(r)), i.c(), _(i, 1), i.m(e.parentNode, e))
        : i &&
          (_e(),
          h(i, 1, 1, () => {
            i = null;
          }),
          he());
    },
    i(r) {
      t || (_(i), (t = !0));
    },
    o(r) {
      (h(i), (t = !1));
    },
    d(r) {
      (r && d(e), i && i.d(r));
    },
  };
}
function kn(s) {
  let e = s[103].title + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r[3] & 1024 && e !== (e = i[103].title + "") && ke(t, e);
    },
    d(i) {
      i && d(t);
    },
  };
}
function wn(s) {
  let e, t, i;
  return (
    (t = new Je({ props: { action: s[103].segue, $$slots: { default: [kn] }, $$scope: { ctx: s } } })),
    {
      c() {
        ((e = S("span")), O(t.$$.fragment));
      },
      l(r) {
        e = I(r, "SPAN", {});
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l[3] & 1024 && (n.action = r[103].segue), l[3] & 5120 && (n.$$scope = { dirty: l, ctx: r }), t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Oi(s) {
  let e,
    t,
    i,
    r,
    l = s[19]?.attributes.name + "",
    n,
    a;
  return (
    (t = new wr({ props: { artwork: s[19]?.attributes.artwork, name: s[19]?.attributes.name } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), (i = J()), (r = S("span")), (n = ye(l)), this.h());
      },
      l(o) {
        e = I(o, "DIV", { class: !0 });
        var c = v(e);
        (z(t.$$.fragment, c), (i = Z(c)), (r = I(c, "SPAN", { class: !0 })));
        var u = v(r);
        ((n = we(u, l)), u.forEach(d), c.forEach(d), this.h());
      },
      h() {
        (f(r, "class", "songs-list-row__badge-name"),
          f(e, "class", "songs-list-row__badge__contributor-wrapper svelte-g4oey1"));
      },
      m(o, c) {
        (P(o, e, c), B(t, e, null), b(e, i), b(e, r), b(r, n), (a = !0));
      },
      p(o, c) {
        const u = {};
        (c[0] & 524288 && (u.artwork = o[19]?.attributes.artwork),
          c[0] & 524288 && (u.name = o[19]?.attributes.name),
          t.$set(u),
          (!a || c[0] & 524288) && l !== (l = o[19]?.attributes.name + "") && ke(n, l));
      },
      i(o) {
        a || (_(t.$$.fragment, o), (a = !0));
      },
      o(o) {
        (h(t.$$.fragment, o), (a = !1));
      },
      d(o) {
        (o && d(e), H(t));
      },
    }
  );
}
function zi(s) {
  let e, t, i, r, l, n;
  const a = [In, yn],
    o = [];
  function c(u, m) {
    return u[24] ? 0 : u[19] ? 1 : -1;
  }
  return (
    ~(i = c(s)) && (r = o[i] = a[i](s)),
    {
      c() {
        ((e = S("div")), (t = S("div")), r && r.c(), this.h());
      },
      l(u) {
        e = I(u, "DIV", { class: !0, "data-testid": !0 });
        var m = v(e);
        t = I(m, "DIV", { class: !0, dir: !0 });
        var k = v(t);
        (r && r.l(k), k.forEach(d), m.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "songs-list__song-link-wrapper svelte-g4oey1"),
          f(t, "dir", (l = s[24] ? "auto" : void 0)),
          f(e, "class", "songs-list__col songs-list__col--quaternary svelte-g4oey1"),
          f(e, "data-testid", "track-column-quaternary"),
          V(e, "songs-list__reactions", s[8]));
      },
      m(u, m) {
        (P(u, e, m), b(e, t), ~i && o[i].m(t, null), (n = !0));
      },
      p(u, m) {
        let k = i;
        ((i = c(u)),
          i === k
            ? ~i && o[i].p(u, m)
            : (r &&
                (_e(),
                h(o[k], 1, 1, () => {
                  o[k] = null;
                }),
                he()),
              ~i ? ((r = o[i]), r ? r.p(u, m) : ((r = o[i] = a[i](u)), r.c()), _(r, 1), r.m(t, null)) : (r = null)),
          (!n || (m[0] & 16777216 && l !== (l = u[24] ? "auto" : void 0))) && f(t, "dir", l),
          (!n || m[0] & 256) && V(e, "songs-list__reactions", u[8]));
      },
      i(u) {
        n || (_(r), (n = !0));
      },
      o(u) {
        (h(r), (n = !1));
      },
      d(u) {
        (u && d(e), ~i && o[i].d());
      },
    }
  );
}
function yn(s) {
  let e,
    t,
    i,
    r,
    l = s[19]?.attributes.name + "",
    n,
    a;
  return (
    (t = new wr({ props: { artwork: s[19]?.attributes.artwork, name: s[19]?.attributes.name } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), (i = J()), (r = S("span")), (n = ye(l)), this.h());
      },
      l(o) {
        e = I(o, "DIV", { class: !0 });
        var c = v(e);
        (z(t.$$.fragment, c), (i = Z(c)), (r = I(c, "SPAN", { class: !0 })));
        var u = v(r);
        ((n = we(u, l)), u.forEach(d), c.forEach(d), this.h());
      },
      h() {
        (f(r, "class", "songs-list-row__badge-name"),
          f(e, "class", "songs-list-row__badge__contributor-wrapper svelte-g4oey1"));
      },
      m(o, c) {
        (P(o, e, c), B(t, e, null), b(e, i), b(e, r), b(r, n), (a = !0));
      },
      p(o, c) {
        const u = {};
        (c[0] & 524288 && (u.artwork = o[19]?.attributes.artwork),
          c[0] & 524288 && (u.name = o[19]?.attributes.name),
          t.$set(u),
          (!a || c[0] & 524288) && l !== (l = o[19]?.attributes.name + "") && ke(n, l));
      },
      i(o) {
        a || (_(t.$$.fragment, o), (a = !0));
      },
      o(o) {
        (h(t.$$.fragment, o), (a = !1));
      },
      d(o) {
        (o && d(e), H(t));
      },
    }
  );
}
function In(s) {
  let e, t, i, r, l, n;
  return (
    (t = new ms({ props: { trackId: s[15], popoverPosition: s[27] ? kt.Right : kt.Left, appendPopoverToBody: !0 } })),
    (l = new _s({ props: { trackId: s[15] } })),
    {
      c() {
        ((e = S("span")), O(t.$$.fragment), (i = J()), (r = S("span")), O(l.$$.fragment), this.h());
      },
      l(a) {
        e = I(a, "SPAN", { class: !0 });
        var o = v(e);
        (z(t.$$.fragment, o), o.forEach(d), (i = Z(a)), (r = I(a, "SPAN", { class: !0 })));
        var c = v(r);
        (z(l.$$.fragment, c), c.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "is-viewport-large"), f(r, "class", "is-viewport-small"));
      },
      m(a, o) {
        (P(a, e, o), B(t, e, null), P(a, i, o), P(a, r, o), B(l, r, null), (n = !0));
      },
      p(a, o) {
        const c = {};
        (o[0] & 32768 && (c.trackId = a[15]),
          o[0] & 134217728 && (c.popoverPosition = a[27] ? kt.Right : kt.Left),
          t.$set(c));
        const u = {};
        (o[0] & 32768 && (u.trackId = a[15]), l.$set(u));
      },
      i(a) {
        n || (_(t.$$.fragment, a), _(l.$$.fragment, a), (n = !0));
      },
      o(a) {
        (h(t.$$.fragment, a), h(l.$$.fragment, a), (n = !1));
      },
      d(a) {
        (a && (d(e), d(i), d(r)), H(t), H(l));
      },
    }
  );
}
function Wi(s) {
  let e, t, i;
  return (
    (t = new Je({ props: { action: s[0].playAction, $$slots: { default: [Sn] }, $$scope: { ctx: s } } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0, "data-testid": !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "songs-list-row__preview-button svelte-g4oey1"), f(e, "data-testid", "track-preview"));
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l[0] & 1 && (n.action = r[0].playAction),
          (l[0] & 67108864) | (l[3] & 4096) && (n.$$scope = { dirty: l, ctx: r }),
          t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Sn(s) {
  let e = s[26].t("ASE.Web.Music.Preview.AllCaps") + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r[0] & 67108864 && e !== (e = i[26].t("ASE.Web.Music.Preview.AllCaps") + "") && ke(t, e);
    },
    d(i) {
      i && d(t);
    },
  };
}
function Ki(s) {
  let e, t, i;
  return (
    (t = new hs({ props: { contentDescriptor: s[0].contentDescriptor, iconOnly: !0 } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        f(e, "class", "songs-list-row__add-to-library svelte-g4oey1");
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        const n = {};
        (l[0] & 1 && (n.contentDescriptor = r[0].contentDescriptor), t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Ui(s) {
  let e, t;
  return {
    c() {
      ((e = S("time")), (t = ye(s[39])), this.h());
    },
    l(i) {
      e = I(i, "TIME", { datetime: !0, class: !0, "data-testid": !0 });
      var r = v(e);
      ((t = we(r, s[39])), r.forEach(d), this.h());
    },
    h() {
      (f(e, "datetime", s[38]),
        f(e, "class", "songs-list-row__length svelte-g4oey1"),
        f(e, "data-testid", "track-duration"));
    },
    m(i, r) {
      (P(i, e, r), b(e, t));
    },
    p(i, r) {
      (r[1] & 256 && ke(t, i[39]), r[1] & 128 && f(e, "datetime", i[38]));
    },
    d(i) {
      i && d(e);
    },
  };
}
function ji(s) {
  let e, t, i;
  return (
    (t = new Zt({
      props: {
        attachedTo: s[0].contentDescriptor,
        isPlayable: s[0].playAction !== null && !s[48],
        isMinimalMenu: s[47],
        itemProperties: { subtitleLinks: s[0].subtitleLinks, title: s[14], artwork: s[0]?.artwork || s[11] },
        hasMaterial: !1,
        buttonStyle: "non-platter",
        prependItems: s[10]
          ? [
              {
                action: s[91],
                label: s[26].t("ASE.Web.Music.ContextualMenu.RemoveFromPlaylist"),
                icon: ai.RemoveFromPlaylistIcon,
              },
            ]
          : [],
      },
    })),
    t.$on("actionComplete", function () {
      Qe(s[102]) && s[102].apply(this, arguments);
    }),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        f(e, "class", "songs-list-row__context-menu svelte-g4oey1");
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      p(r, l) {
        s = r;
        const n = {};
        (l[0] & 1 && (n.attachedTo = s[0].contentDescriptor),
          (l[0] & 1) | (l[1] & 131072) && (n.isPlayable = s[0].playAction !== null && !s[48]),
          l[1] & 65536 && (n.isMinimalMenu = s[47]),
          l[0] & 18433 &&
            (n.itemProperties = { subtitleLinks: s[0].subtitleLinks, title: s[14], artwork: s[0]?.artwork || s[11] }),
          l[0] & 68158464 &&
            (n.prependItems = s[10]
              ? [
                  {
                    action: s[91],
                    label: s[26].t("ASE.Web.Music.ContextualMenu.RemoveFromPlaylist"),
                    icon: ai.RemoveFromPlaylistIcon,
                  },
                ]
              : []),
          t.$set(n));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function En(s) {
  let e,
    t,
    i = !s[17] || !0,
    r,
    l,
    n = !s[48] && !s[17] && Ki(s),
    a = !s[17] && Ui(s),
    o = i && ji(s);
  return {
    c() {
      (n && n.c(), (e = J()), a && a.c(), (t = J()), o && o.c(), (r = Re()));
    },
    l(c) {
      (n && n.l(c), (e = Z(c)), a && a.l(c), (t = Z(c)), o && o.l(c), (r = Re()));
    },
    m(c, u) {
      (n && n.m(c, u), P(c, e, u), a && a.m(c, u), P(c, t, u), o && o.m(c, u), P(c, r, u), (l = !0));
    },
    p(c, u) {
      (!c[48] && !c[17]
        ? n
          ? (n.p(c, u), (u[0] & 131072) | (u[1] & 131072) && _(n, 1))
          : ((n = Ki(c)), n.c(), _(n, 1), n.m(e.parentNode, e))
        : n &&
          (_e(),
          h(n, 1, 1, () => {
            n = null;
          }),
          he()),
        c[17] ? a && (a.d(1), (a = null)) : a ? a.p(c, u) : ((a = Ui(c)), a.c(), a.m(t.parentNode, t)),
        u[0] & 131072 && (i = !c[17] || !0),
        i
          ? o
            ? (o.p(c, u), u[0] & 131072 && _(o, 1))
            : ((o = ji(c)), o.c(), _(o, 1), o.m(r.parentNode, r))
          : o &&
            (_e(),
            h(o, 1, 1, () => {
              o = null;
            }),
            he()));
    },
    i(c) {
      l || (_(n), _(o), (l = !0));
    },
    o(c) {
      (h(n), h(o), (l = !1));
    },
    d(c) {
      (c && (d(e), d(t), d(r)), n && n.d(c), a && a.d(c), o && o.d(c));
    },
  };
}
function An(s) {
  let e, t, i, r, l, n, a, o, c, u, m, k, E, g, T, w, A, y, p, F, te, N, G, W, K, ie, fe, X, ae, be, re, j, le, Le;
  ((i = new Yl({ props: { isPopular: s[0].showPopularityIndicator, inFavorites: s[30], showFavoriteButton: s[42] } })),
    i.$on("toggle", s[63]));
  let R = s[16] && !s[43] && Vi();
  const ce = [rn, tn],
    U = [];
  function Y(C, L) {
    return C[43] ? 0 : C[46] || C[46] === 0 ? 1 : -1;
  }
  ~(c = Y(s)) && (u = U[c] = ce[c](s));
  let x = s[0].playAction && !s[17] && $i(s);
  const q = [on, nn],
    pe = [];
  function Ce(C, L) {
    return C[12] ? 0 : 1;
  }
  ((T = Ce(s)), (w = pe[T] = q[T](s)));
  let de = s[13].length && Ni(s),
    Ee = s[45] && Ri(s),
    ve = s[4] && s[21] !== "albumTrackList" && Hi(s),
    ne = s[5] && Bi(s),
    Q = s[6] && zi(s),
    ue = s[48] && Wi(s);
  return (
    (fe = new is({
      props: {
        contentDescriptor: s[0].contentDescriptor,
        isPlayable: s[31].playAction !== null,
        $$slots: {
          default: [
            En,
            ({ onContextMenuActionComplete: C }) => ({ 102: C }),
            ({ onContextMenuActionComplete: C }) => [0, 0, 0, C ? 512 : 0],
          ],
        },
        $$scope: { ctx: s },
      },
    })),
    fe.$on("contextMenuActionComplete", s[92]),
    {
      c() {
        ((e = S("div")),
          (t = S("div")),
          O(i.$$.fragment),
          (r = J()),
          (l = S("div")),
          (n = S("div")),
          R && R.c(),
          (a = J()),
          (o = S("div")),
          u && u.c(),
          (m = J()),
          x && x.c(),
          (k = J()),
          (E = S("div")),
          (g = S("div")),
          w.c(),
          (A = J()),
          de && de.c(),
          (y = J()),
          Ee && Ee.c(),
          (p = J()),
          ve && ve.c(),
          (F = J()),
          ne && ne.c(),
          (te = J()),
          Q && Q.c(),
          (N = J()),
          (G = J()),
          (W = S("div")),
          (K = S("div")),
          ue && ue.c(),
          (ie = J()),
          O(fe.$$.fragment),
          this.h());
      },
      l(C) {
        e = I(C, "DIV", {
          class: !0,
          role: !0,
          tabindex: !0,
          "data-row": !0,
          "data-current-mouse-target": !0,
          "data-testid": !0,
          "aria-label": !0,
        });
        var L = v(e);
        t = I(L, "DIV", { class: !0, "data-testid": !0 });
        var Be = v(t);
        (z(i.$$.fragment, Be), Be.forEach(d), (r = Z(L)), (l = I(L, "DIV", { class: !0, "data-testid": !0 })));
        var Ie = v(l);
        n = I(Ie, "DIV", { class: !0 });
        var Te = v(n);
        (R && R.l(Te), (a = Z(Te)), (o = I(Te, "DIV", { class: !0 })));
        var Pe = v(o);
        (u && u.l(Pe), (m = Z(Pe)), x && x.l(Pe), Pe.forEach(d), (k = Z(Te)), (E = I(Te, "DIV", { class: !0 })));
        var Oe = v(E);
        g = I(Oe, "DIV", { class: !0, "data-testid": !0 });
        var D = v(g);
        (w.l(D),
          (A = Z(D)),
          de && de.l(D),
          D.forEach(d),
          Oe.forEach(d),
          (y = Z(Te)),
          Ee && Ee.l(Te),
          Te.forEach(d),
          Ie.forEach(d),
          (p = Z(L)),
          ve && ve.l(L),
          (F = Z(L)),
          ne && ne.l(L),
          (te = Z(L)),
          Q && Q.l(L),
          (N = Z(L)),
          (G = Z(L)),
          (W = I(L, "DIV", { class: !0, "data-testid": !0 })));
        var se = v(W);
        K = I(se, "DIV", { class: !0 });
        var me = v(K);
        (ue && ue.l(me), (ie = Z(me)), z(fe.$$.fragment, me), me.forEach(d), se.forEach(d), L.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "songs-list__col songs-list__col--favorite-or-popular svelte-g4oey1"),
          f(t, "data-testid", "track-column-favorite-or-popular"),
          f(o, "class", "songs-list-row__song-index svelte-g4oey1"),
          V(o, "songs-list-row__song-index--ranking", s[45]),
          V(o, "songs-list-row--with-collaborators", !s[18]),
          f(g, "class", "songs-list-row__song-name-wrapper svelte-g4oey1"),
          f(g, "data-testid", "song-name-wrapper"),
          V(g, "songs-list-row__song-name-wrapper--explicit", s[12]),
          f(E, "class", "songs-list-row__song-wrapper svelte-g4oey1"),
          f(n, "class", "songs-list-row__song-container svelte-g4oey1"),
          f(l, "class", "songs-list__col songs-list__col--song svelte-g4oey1"),
          f(l, "data-testid", "track-column-song"),
          f(K, "class", "songs-list-row__controls svelte-g4oey1"),
          f(W, "class", "songs-list__col songs-list__col--time svelte-g4oey1"),
          f(W, "data-testid", "track-column-controls"),
          f(e, "class", "songs-list-row drop-reset svelte-g4oey1"),
          f(e, "role", "row"),
          f(e, "tabindex", "0"),
          f(e, "data-row", s[1]),
          f(e, "data-current-mouse-target", (X = s[50].currentMouseTarget === s[0])),
          f(e, "data-testid", "track-list-item"),
          f(e, "aria-label", s[29]),
          V(e, "is-loading", s[37]),
          V(e, "is-playing", s[36]),
          V(e, "is-paused", s[35]),
          V(e, "songs-list-row--disabled", s[17]),
          V(e, "songs-list-row--artwork", s[43]),
          V(e, "songs-list-row--no-artwork", !s[43]),
          V(e, "songs-list-row--decorated", s[43] && s[23]),
          V(e, "songs-list-row--two-lines", s[13].length),
          V(e, "songs-list-row--album", s[21] === "albumTrackList"),
          V(e, "songs-list-row--playlist", s[21] === "playlistTrackList"),
          V(e, "songs-list-row--compilation", s[21] === "compilationTrackList"),
          V(e, "songs-list-row--selected", s[2]),
          V(e, "songs-list-row--preview", s[48]),
          V(e, "disabled", s[17]));
      },
      m(C, L) {
        (P(C, e, L),
          b(e, t),
          B(i, t, null),
          b(e, r),
          b(e, l),
          b(l, n),
          R && R.m(n, null),
          b(n, a),
          b(n, o),
          ~c && U[c].m(o, null),
          b(o, m),
          x && x.m(o, null),
          b(n, k),
          b(n, E),
          b(E, g),
          pe[T].m(g, null),
          b(g, A),
          de && de.m(g, null),
          b(n, y),
          Ee && Ee.m(n, null),
          b(e, p),
          ve && ve.m(e, null),
          b(e, F),
          ne && ne.m(e, null),
          b(e, te),
          Q && Q.m(e, null),
          b(e, N),
          b(e, G),
          b(e, W),
          b(W, K),
          ue && ue.m(K, null),
          b(K, ie),
          B(fe, K, null),
          s[93](e),
          (j = !0),
          le ||
            ((Le = [
              Me(e, "dblclick", s[94]),
              Me(e, "mousedown", s[95]),
              Me(e, "mousedown", s[59]),
              Me(e, "click", s[61]),
              Me(e, "keydown", s[60]),
              Me(e, "focusin", s[62]),
              et((ae = Dn.call(null, e, s[3]))),
              et((be = rs.call(null, e, s[9] && { targets: [dt.Top, dt.Bottom], onDrop: s[96] }))),
              et((re = s[58].call(null, e, { impressionMetrics: s[33], location: s[32] }))),
            ]),
            (le = !0)));
      },
      p(C, L) {
        const Be = {};
        (L[0] & 1 && (Be.isPopular = C[0].showPopularityIndicator),
          L[0] & 1073741824 && (Be.inFavorites = C[30]),
          L[1] & 2048 && (Be.showFavoriteButton = C[42]),
          i.$set(Be),
          C[16] && !C[43]
            ? R
              ? (L[0] & 65536) | (L[1] & 4096) && _(R, 1)
              : ((R = Vi()), R.c(), _(R, 1), R.m(n, a))
            : R &&
              (_e(),
              h(R, 1, 1, () => {
                R = null;
              }),
              he()));
        let Ie = c;
        ((c = Y(C)),
          c === Ie
            ? ~c && U[c].p(C, L)
            : (u &&
                (_e(),
                h(U[Ie], 1, 1, () => {
                  U[Ie] = null;
                }),
                he()),
              ~c ? ((u = U[c]), u ? u.p(C, L) : ((u = U[c] = ce[c](C)), u.c()), _(u, 1), u.m(o, m)) : (u = null)),
          C[0].playAction && !C[17]
            ? x
              ? (x.p(C, L), L[0] & 131073 && _(x, 1))
              : ((x = $i(C)), x.c(), _(x, 1), x.m(o, null))
            : x &&
              (_e(),
              h(x, 1, 1, () => {
                x = null;
              }),
              he()),
          (!j || L[1] & 16384) && V(o, "songs-list-row__song-index--ranking", C[45]),
          (!j || L[0] & 262144) && V(o, "songs-list-row--with-collaborators", !C[18]));
        let Te = T;
        ((T = Ce(C)),
          T === Te
            ? pe[T].p(C, L)
            : (_e(),
              h(pe[Te], 1, 1, () => {
                pe[Te] = null;
              }),
              he(),
              (w = pe[T]),
              w ? w.p(C, L) : ((w = pe[T] = q[T](C)), w.c()),
              _(w, 1),
              w.m(g, A)),
          C[13].length
            ? de
              ? (de.p(C, L), L[0] & 8192 && _(de, 1))
              : ((de = Ni(C)), de.c(), _(de, 1), de.m(g, null))
            : de &&
              (_e(),
              h(de, 1, 1, () => {
                de = null;
              }),
              he()),
          (!j || L[0] & 4096) && V(g, "songs-list-row__song-name-wrapper--explicit", C[12]),
          C[45] ? (Ee ? Ee.p(C, L) : ((Ee = Ri(C)), Ee.c(), Ee.m(n, null))) : Ee && (Ee.d(1), (Ee = null)),
          C[4] && C[21] !== "albumTrackList"
            ? ve
              ? (ve.p(C, L), L[0] & 2097168 && _(ve, 1))
              : ((ve = Hi(C)), ve.c(), _(ve, 1), ve.m(e, F))
            : ve &&
              (_e(),
              h(ve, 1, 1, () => {
                ve = null;
              }),
              he()),
          C[5]
            ? ne
              ? (ne.p(C, L), L[0] & 32 && _(ne, 1))
              : ((ne = Bi(C)), ne.c(), _(ne, 1), ne.m(e, te))
            : ne &&
              (_e(),
              h(ne, 1, 1, () => {
                ne = null;
              }),
              he()),
          C[6]
            ? Q
              ? (Q.p(C, L), L[0] & 64 && _(Q, 1))
              : ((Q = zi(C)), Q.c(), _(Q, 1), Q.m(e, N))
            : Q &&
              (_e(),
              h(Q, 1, 1, () => {
                Q = null;
              }),
              he()),
          C[48]
            ? ue
              ? (ue.p(C, L), L[1] & 131072 && _(ue, 1))
              : ((ue = Wi(C)), ue.c(), _(ue, 1), ue.m(K, ie))
            : ue &&
              (_e(),
              h(ue, 1, 1, () => {
                ue = null;
              }),
              he()));
        const Pe = {};
        (L[0] & 1 && (Pe.contentDescriptor = C[0].contentDescriptor),
          L[1] & 1 && (Pe.isPlayable = C[31].playAction !== null),
          (L[0] & 68307969) | (L[1] & 196992) | (L[3] & 4608) && (Pe.$$scope = { dirty: L, ctx: C }),
          fe.$set(Pe),
          (!j || L[0] & 2) && f(e, "data-row", C[1]),
          (!j || ((L[0] & 1) | (L[1] & 524288) && X !== (X = C[50].currentMouseTarget === C[0]))) &&
            f(e, "data-current-mouse-target", X),
          (!j || L[0] & 536870912) && f(e, "aria-label", C[29]),
          ae && Qe(ae.update) && L[0] & 8 && ae.update.call(null, C[3]),
          be &&
            Qe(be.update) &&
            L[0] & 512 &&
            be.update.call(null, C[9] && { targets: [dt.Top, dt.Bottom], onDrop: C[96] }),
          re && Qe(re.update) && L[1] & 6 && re.update.call(null, { impressionMetrics: C[33], location: C[32] }),
          (!j || L[1] & 64) && V(e, "is-loading", C[37]),
          (!j || L[1] & 32) && V(e, "is-playing", C[36]),
          (!j || L[1] & 16) && V(e, "is-paused", C[35]),
          (!j || L[0] & 131072) && V(e, "songs-list-row--disabled", C[17]),
          (!j || L[1] & 4096) && V(e, "songs-list-row--artwork", C[43]),
          (!j || L[1] & 4096) && V(e, "songs-list-row--no-artwork", !C[43]),
          (!j || (L[0] & 8388608) | (L[1] & 4096)) && V(e, "songs-list-row--decorated", C[43] && C[23]),
          (!j || L[0] & 8192) && V(e, "songs-list-row--two-lines", C[13].length),
          (!j || L[0] & 2097152) && V(e, "songs-list-row--album", C[21] === "albumTrackList"),
          (!j || L[0] & 2097152) && V(e, "songs-list-row--playlist", C[21] === "playlistTrackList"),
          (!j || L[0] & 2097152) && V(e, "songs-list-row--compilation", C[21] === "compilationTrackList"),
          (!j || L[0] & 4) && V(e, "songs-list-row--selected", C[2]),
          (!j || L[1] & 131072) && V(e, "songs-list-row--preview", C[48]),
          (!j || L[0] & 131072) && V(e, "disabled", C[17]));
      },
      i(C) {
        j ||
          (_(i.$$.fragment, C),
          _(R),
          _(u),
          _(x),
          _(w),
          _(de),
          _(ve),
          _(ne),
          _(Q),
          _(ue),
          _(fe.$$.fragment, C),
          (j = !0));
      },
      o(C) {
        (h(i.$$.fragment, C), h(R), h(u), h(x), h(w), h(de), h(ve), h(ne), h(Q), h(ue), h(fe.$$.fragment, C), (j = !1));
      },
      d(C) {
        (C && d(e),
          H(i),
          R && R.d(),
          ~c && U[c].d(),
          x && x.d(),
          pe[T].d(),
          de && de.d(),
          Ee && Ee.d(),
          ve && ve.d(),
          ne && ne.d(),
          Q && Q.d(),
          ue && ue.d(),
          H(fe),
          s[93](null),
          (le = !1),
          mt(Le));
      },
    }
  );
}
function Dn(s, e) {
  return (
    e && s.focus(),
    {
      update(t) {
        t && s.focus();
      },
    }
  );
}
function Cn(s, e, t) {
  let i,
    r,
    l,
    n,
    a,
    o,
    c,
    u,
    m,
    k,
    E,
    g,
    T,
    w,
    A,
    y,
    p,
    F,
    te,
    N,
    G,
    W,
    K,
    ie,
    fe,
    X,
    ae,
    be,
    re,
    j,
    le,
    Le,
    R,
    ce,
    U,
    Y,
    x,
    q,
    pe,
    Ce,
    de,
    Ee,
    ve,
    ne,
    Q,
    ue,
    C,
    L = oe,
    Be = () => (L(), (L = Tt(q, (M) => t(86, (C = M)))), q),
    Ie,
    Te,
    Pe,
    Oe;
  (De(s, ss, (M) => t(98, (Q = M))), De(s, ls, (M) => t(87, (Ie = M))), s.$$.on_destroy.push(() => L()));
  var D, se, me, Se, Ne, rt, st, lt, nt, ot;
  const $ = ut(),
    ee = Ze();
  De(s, ee, (M) => t(26, (ne = M)));
  const Ae = Ft();
  De(s, Ae, (M) => t(50, (ue = M)));
  const $e = tt(),
    Ue = Mt(),
    { queue: ht, isRestricted: Jt } = mr();
  (De(s, ht, (M) => t(88, (Te = M))), De(s, Jt, (M) => t(89, (Pe = M))));
  const { state: Qt } = _t();
  De(s, Qt, (M) => t(90, (Oe = M)));
  const $t = Et(),
    { captureImpressions: Ar } = ns();
  let Yt = !1;
  (At(() => {
    t(27, (Yt = document.dir === pr.RTL));
  }),
    ft(() => {
      $.unsubscribeFromUpdates(m);
    }));
  let { item: ge } = e,
    { containerItemDescriptors: Nt = [] } = e,
    { rowIndex: Xt } = e,
    { isFirst: gt } = e,
    { isLast: pt } = e,
    { isSelected: xt } = e,
    { isLastSelected: ei } = e,
    { showSecondColumn: Rt } = e,
    { showThirdColumn: ti } = e,
    { showFourthColumn: bt } = e,
    { showAttributeColumn: ii = !1 } = e,
    { hasReactions: vt = !1 } = e,
    { socialProfiles: Ht = new Map() } = e,
    { dropEnabled: ri = !1 } = e,
    { shouldShowRemoveFromPlaylist: si = !1 } = e,
    { containerArtwork: li } = e,
    at;
  function Dr(M) {
    let je;
    if ((k ? (je = gs(M)) : (je = ps(M)), je.contentDescriptor.url || je.contentDescriptor.catalogUrl))
      return fs(
        { kind: ds.CatalogPage, intent: je },
        {
          data: [
            {
              excludingFields: [],
              includingFields: ["pageFields", "languages", "impressionsSnapshot", "clickLocation"],
              shouldFlush: !1,
              fields: {
                targetId: ie?.identifiers.storeAdamID,
                actionType: "credits",
                targetType: "button",
                actionContext: "track",
                eventType: "click",
              },
            },
          ],
          custom: {},
        },
      );
  }
  let Bt = !1;
  function Cr(M) {
    M.metaKey && (Bt = !0);
  }
  function Tr(M) {
    if (M.key === "Enter" && M.target === at) Ue(x.playAction);
    else if (M.key === "Tab")
      if (M.shiftKey)
        document.activeElement === at && (gt ? Ae.clearSelection() : (Ae.selectPreviousItem(ge), M.preventDefault()));
      else {
        const je = at.querySelectorAll(
          'a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])',
        );
        document.activeElement === je[je.length - 1] &&
          (pt ? Ae.clearSelection() : (Ae.selectNextItem(ge), M.preventDefault()));
      }
  }
  function Pr(M) {
    Ae.handleClick(ge, M);
  }
  function Lr() {
    const M = ue.selectedItems.length;
    (!Bt && M <= 1 && (gt || pt) && Ae.selectItem(ge), (Bt = !1));
  }
  const Mr = () => {
      gr(m, pe, ge.contentDescriptor, Ce, $, Q, !0, Ue);
    },
    Fr = () => {
      $t("removeFromPlaylist", { itemId: u });
    };
  function Vr(M) {
    vr.call(this, s, M);
  }
  function $r(M) {
    Ut[M ? "unshift" : "push"](() => {
      ((at = M), t(28, at));
    });
  }
  const Nr = () => Ue(x.playAction),
    Rr = (M) => {
      M.metaKey || Ae.setCurrentMouseTarget(ge);
    },
    Hr = (...M) => $t("drop", ...M);
  return (
    (s.$$set = (M) => {
      ("item" in M && t(0, (ge = M.item)),
        "containerItemDescriptors" in M && t(64, (Nt = M.containerItemDescriptors)),
        "rowIndex" in M && t(1, (Xt = M.rowIndex)),
        "isFirst" in M && t(65, (gt = M.isFirst)),
        "isLast" in M && t(66, (pt = M.isLast)),
        "isSelected" in M && t(2, (xt = M.isSelected)),
        "isLastSelected" in M && t(3, (ei = M.isLastSelected)),
        "showSecondColumn" in M && t(4, (Rt = M.showSecondColumn)),
        "showThirdColumn" in M && t(5, (ti = M.showThirdColumn)),
        "showFourthColumn" in M && t(6, (bt = M.showFourthColumn)),
        "showAttributeColumn" in M && t(7, (ii = M.showAttributeColumn)),
        "hasReactions" in M && t(8, (vt = M.hasReactions)),
        "socialProfiles" in M && t(67, (Ht = M.socialProfiles)),
        "dropEnabled" in M && t(9, (ri = M.dropEnabled)),
        "shouldShowRemoveFromPlaylist" in M && t(10, (si = M.shouldShowRemoveFromPlaylist)),
        "containerArtwork" in M && t(11, (li = M.containerArtwork)));
    }),
    (s.$$.update = () => {
      (s.$$.dirty[0] & 1 &&
        t(
          21,
          (i = (() => {
            const M = ge.layoutStyle;
            return typeof M == "string" ? M : M?.kind;
          })()),
        ),
        s.$$.dirty[0] & 320 && t(24, (r = bt && vt)),
        s.$$.dirty[0] & 320 && t(25, (l = bt && !vt)),
        s.$$.dirty[0] & 50331648 && t(18, (n = !r && !l)),
        s.$$.dirty[0] & 50331648 && t(49, (a = l || r)),
        s.$$.dirty[2] & 268435520 &&
          t(84, (o = kr(t(68, (D = Oe?.user)) === null || D === void 0 ? void 0 : D.subscriberType))),
        (s.$$.dirty[0] & 1) | (s.$$.dirty[2] & 128) &&
          t(85, (c = t(69, (se = ge.contentDescriptor)) === null || se === void 0 ? void 0 : se.kind)),
        s.$$.dirty[0] & 1 && t(20, (u = ct(ge))),
        s.$$.dirty[0] & 1 && t(15, (m = Gt(ge))),
        s.$$.dirty[2] & 8388608 && t(16, (k = os.includes(c))),
        s.$$.dirty[0] & 1 && t(48, (E = ge.isPreviewMode)),
        s.$$.dirty[0] & 1 && t(12, (g = ge.showExplicitBadge)),
        (s.$$.dirty[0] & 4097) | (s.$$.dirty[2] & 134217728) && t(17, (T = ge.isDisabled || (g && Pe))),
        s.$$.dirty[0] & 131073 && t(47, (w = T && !!ge.isPrerelease)),
        (s.$$.dirty[0] & 1) | (s.$$.dirty[2] & 1536) &&
          t(
            80,
            (U =
              t(
                72,
                (Ne =
                  t(71, (Se = ge.socialProfileContentDescriptor)) === null || Se === void 0 ? void 0 : Se.identifiers),
              ) === null || Ne === void 0
                ? void 0
                : Ne.socialProfileID),
          ),
        (s.$$.dirty[0] & 262144) | (s.$$.dirty[2] & 33816608) && t(19, (Y = n ? Ht.get(U) : Ie?.get(U))),
        s.$$.dirty[0] & 524288 && t(23, (A = !!Y)),
        s.$$.dirty[0] & 1 && t(46, (y = ge.trackNumber)),
        s.$$.dirty[0] & 1 && t(14, (p = ge.title)),
        s.$$.dirty[0] & 1 && t(45, (F = ge.rankingText)),
        s.$$.dirty[0] & 1 && t(22, (te = ge.artwork)),
        s.$$.dirty[0] & 8454144 &&
          t(44, (N = () => (k ? "music-video-tracklist" : A ? "track-list-decorated" : "track-list"))),
        s.$$.dirty[0] & 6291456 && t(43, (G = !!te || i === "playlistTrackList")),
        (s.$$.dirty[0] & 131072) | (s.$$.dirty[2] & 4194304) && t(42, (W = o && !T)),
        (s.$$.dirty[0] & 1) | (s.$$.dirty[2] & 256) &&
          t(83, (K = t(70, (me = ge.contentDescriptor)) === null || me === void 0 ? void 0 : me.url)),
        (s.$$.dirty[0] & 1) | (s.$$.dirty[2] & 2097152) &&
          t(79, (ie = Object.assign(Object.assign({}, ge.contentDescriptor), { url: as(K) }))),
        (s.$$.dirty[0] & 131072) | (s.$$.dirty[2] & 131072) && t(41, (fe = !!ie && !T && Dr(ie))),
        s.$$.dirty[0] & 1 && t(13, (X = ge.subtitleLinks || [])),
        s.$$.dirty[0] & 1 && t(40, (ae = ge.tertiaryLinks || [])),
        s.$$.dirty[0] & 1 && t(82, (be = Math.trunc(ge.duration / 1e3))),
        s.$$.dirty[2] & 1048576 && t(39, (re = qt(be, $e.language))),
        s.$$.dirty[2] & 1048576 && t(38, (j = br(be))),
        (s.$$.dirty[0] & 1048576) | (s.$$.dirty[2] & 67108864) && t(81, (le = u && Te.nowPlayingItemId === u)),
        s.$$.dirty[2] & 67633152 && t(37, (Le = le && Te.derivedStates.isLoading)),
        s.$$.dirty[2] & 67633152 && t(36, (R = le && Te.derivedStates.isPlaying)),
        s.$$.dirty[2] & 67633152 && t(35, (ce = le && Te.derivedStates.isPaused)),
        (s.$$.dirty[0] & 131073) | (s.$$.dirty[2] & 4) &&
          t(
            31,
            (x = Object.assign(Object.assign({}, ge), { playAction: !T && ge.playAction && _r(ge.playAction, Nt) })),
          ),
        s.$$.dirty[0] & 32768 && Be(t(34, (q = $.subscribeToUpdates(m)))),
        s.$$.dirty[0] & 65536 && t(78, (pe = k ? It.MusicVideo : It.Song)),
        (s.$$.dirty[0] & 32768) | (s.$$.dirty[2] & 16844800) &&
          t(30, (Ce = C && (t(73, (rt = $.get(m, pe))) === null || rt === void 0 ? void 0 : rt.inFavorites))),
        (s.$$.dirty[0] & 1) | (s.$$.dirty[2] & 12288) &&
          t(
            33,
            (de =
              t(75, (lt = t(74, (st = ge?.impressionMetrics)) === null || st === void 0 ? void 0 : st.fields)) !==
                null && lt !== void 0
                ? lt
                : {}),
          ),
        (s.$$.dirty[0] & 1) | (s.$$.dirty[2] & 49152) &&
          t(
            32,
            (Ee =
              t(
                77,
                (ot = t(76, (nt = ge?.impressionMetrics)) === null || nt === void 0 ? void 0 : nt.clickLocationFields),
              ) !== null && ot !== void 0
                ? ot
                : {}),
          ),
        s.$$.dirty[0] & 67137552 &&
          t(
            29,
            (ve = (() => {
              let M = p;
              return (
                Rt &&
                  (M = ne.t("ASE.Web.Music.ContentA.Comma.ContentB", {
                    contentA: M,
                    contentB: cs(
                      X.map((je) => je.title),
                      $e.language,
                      ne.t,
                    ),
                  })),
                g &&
                  (M = ne.t("ASE.Web.Music.ContentA.Comma.ContentB", {
                    contentA: ne.t("ASE.Web.Music.Explicit"),
                    contentB: M,
                  })),
                M
              );
            })()),
          ));
    }),
    [
      ge,
      Xt,
      xt,
      ei,
      Rt,
      ti,
      bt,
      ii,
      vt,
      ri,
      si,
      li,
      g,
      X,
      p,
      m,
      k,
      T,
      n,
      Y,
      u,
      i,
      te,
      A,
      r,
      l,
      ne,
      Yt,
      at,
      ve,
      Ce,
      x,
      Ee,
      de,
      q,
      ce,
      R,
      Le,
      j,
      re,
      ae,
      fe,
      W,
      G,
      N,
      F,
      y,
      w,
      E,
      a,
      ue,
      ee,
      Ae,
      Ue,
      ht,
      Jt,
      Qt,
      $t,
      Ar,
      Cr,
      Tr,
      Pr,
      Lr,
      Mr,
      Nt,
      gt,
      pt,
      Ht,
      D,
      se,
      me,
      Se,
      Ne,
      rt,
      st,
      lt,
      nt,
      ot,
      pe,
      ie,
      U,
      le,
      be,
      K,
      o,
      c,
      C,
      Ie,
      Te,
      Pe,
      Oe,
      Fr,
      Vr,
      $r,
      Nr,
      Rr,
      Hr,
    ]
  );
}
class Tn extends Fe {
  constructor(e) {
    (super(),
      Ve(
        this,
        e,
        Cn,
        An,
        He,
        {
          item: 0,
          containerItemDescriptors: 64,
          rowIndex: 1,
          isFirst: 65,
          isLast: 66,
          isSelected: 2,
          isLastSelected: 3,
          showSecondColumn: 4,
          showThirdColumn: 5,
          showFourthColumn: 6,
          showAttributeColumn: 7,
          hasReactions: 8,
          socialProfiles: 67,
          dropEnabled: 9,
          shouldShowRemoveFromPlaylist: 10,
          containerArtwork: 11,
        },
        null,
        [-1, -1, -1, -1],
      ));
  }
}
const { Boolean: Pn } = bs;
function qi(s, e, t) {
  const i = s.slice();
  return ((i[61] = e[t]), (i[63] = t), i);
}
function Gi(s, e, t) {
  const i = s.slice();
  return ((i[64] = e[t]), i);
}
function Ln(s) {
  let e,
    t = We(s[17]),
    i = [];
  for (let r = 0; r < t.length; r += 1) i[r] = Zi(Gi(s, t, r));
  return {
    c() {
      e = S("div");
      for (let r = 0; r < i.length; r += 1) i[r].c();
      this.h();
    },
    l(r) {
      e = I(r, "DIV", { class: !0, "aria-hidden": !0, role: !0, "data-testid": !0 });
      var l = v(e);
      for (let n = 0; n < i.length; n += 1) i[n].l(l);
      (l.forEach(d), this.h());
    },
    h() {
      (f(e, "class", "songs-list__header svelte-lsol6a"),
        f(e, "aria-hidden", "true"),
        f(e, "role", "row"),
        f(e, "data-testid", "tracklist-column-header"),
        V(e, "songs-list__header--is-visible", s[9]));
    },
    m(r, l) {
      P(r, e, l);
      for (let n = 0; n < i.length; n += 1) i[n] && i[n].m(e, null);
    },
    p(r, l) {
      if (l[0] & 131088) {
        t = We(r[17]);
        let n;
        for (n = 0; n < t.length; n += 1) {
          const a = Gi(r, t, n);
          i[n] ? i[n].p(a, l) : ((i[n] = Zi(a)), i[n].c(), i[n].m(e, null));
        }
        for (; n < i.length; n += 1) i[n].d(1);
        i.length = t.length;
      }
      l[0] & 512 && V(e, "songs-list__header--is-visible", r[9]);
    },
    i: oe,
    o: oe,
    d(r) {
      (r && d(e), Vt(i, r));
    },
  };
}
function Mn(s) {
  let e, t;
  return (
    (e = new jl({ props: { header: s[0].header.item } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r[0] & 1 && (l.header = i[0].header.item), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function Zi(s) {
  let e,
    t,
    i = s[64].headerText + "",
    r,
    l,
    n,
    a,
    o;
  return {
    c() {
      ((e = S("div")), (t = S("div")), (r = ye(i)), (n = J()), this.h());
    },
    l(c) {
      e = I(c, "DIV", { class: !0, role: !0, "data-testid": !0 });
      var u = v(e);
      t = I(u, "DIV", { class: !0 });
      var m = v(t);
      ((r = we(m, i)), m.forEach(d), (n = Z(u)), u.forEach(d), this.h());
    },
    h() {
      (f(
        t,
        "class",
        (l = "songs-list__header-col-label songs-list__header-col-label--" + s[64].key + " svelte-lsol6a"),
      ),
        f(
          e,
          "class",
          (a =
            "songs-list__col songs-list__col--" +
            s[64].key +
            " songs-list__header-col songs-list__header-col--" +
            s[64].key +
            " svelte-lsol6a"),
        ),
        f(e, "role", "columnheader"),
        f(e, "data-testid", (o = "tracklist-column-header-" + s[64].key)),
        V(e, "songs-list__reactions", s[64].key === "quaternary" && s[4]));
    },
    m(c, u) {
      (P(c, e, u), b(e, t), b(t, r), b(e, n));
    },
    p(c, u) {
      (u[0] & 131072 && i !== (i = c[64].headerText + "") && ke(r, i),
        u[0] & 131072 &&
          l !== (l = "songs-list__header-col-label songs-list__header-col-label--" + c[64].key + " svelte-lsol6a") &&
          f(t, "class", l),
        u[0] & 131072 &&
          a !==
            (a =
              "songs-list__col songs-list__col--" +
              c[64].key +
              " songs-list__header-col songs-list__header-col--" +
              c[64].key +
              " svelte-lsol6a") &&
          f(e, "class", a),
        u[0] & 131072 && o !== (o = "tracklist-column-header-" + c[64].key) && f(e, "data-testid", o),
        u[0] & 131088 && V(e, "songs-list__reactions", c[64].key === "quaternary" && c[4]));
    },
    d(c) {
      c && d(e);
    },
  };
}
function Ji(s) {
  let e;
  return {
    c() {
      ((e = S("div")), this.h());
    },
    l(t) {
      ((e = I(t, "DIV", { class: !0 })), v(e).forEach(d), this.h());
    },
    h() {
      f(e, "class", "reorder-placeholder svelte-lsol6a");
    },
    m(t, i) {
      P(t, e, i);
    },
    d(t) {
      t && d(e);
    },
  };
}
function Qi(s) {
  let e;
  return {
    c() {
      ((e = S("div")), this.h());
    },
    l(t) {
      ((e = I(t, "DIV", { class: !0 })), v(e).forEach(d), this.h());
    },
    h() {
      f(e, "class", "reorder-placeholder svelte-lsol6a");
    },
    m(t, i) {
      P(t, e, i);
    },
    d(t) {
      t && d(e);
    },
  };
}
function Yi(s) {
  let e,
    t,
    i,
    r,
    l,
    n = s[63] === 0 && s[13] && s[1] === -1 && Ji();
  function a(...c) {
    return s[47](s[61], s[63], ...c);
  }
  ((t = new Tn({
    props: {
      item: s[61],
      rowIndex: s[63],
      showSecondColumn: s[8],
      showThirdColumn: s[7],
      showFourthColumn: s[6],
      showAttributeColumn: s[5],
      hasReactions: s[4],
      containerItemDescriptors: s[20],
      containerArtwork: s[25],
      socialProfiles: s[15],
      shouldShowRemoveFromPlaylist: s[18],
      isFirst: s[63] === 0,
      isLast: s[63] === s[3].length - 1,
      dropEnabled: s[16] && !s[13],
      isSelected: s[14].selectedItems.includes(s[61]),
      isLastSelected: s[14].selectedItems[s[14].selectedItems.length - 1] === s[61],
    },
  })),
    t.$on("contextMenuActionComplete", s[46]),
    t.$on("drop", a),
    t.$on("removeFromPlaylist", s[48]));
  let o = s[13] && s[1] === s[63] && Qi();
  return {
    c() {
      (n && n.c(), (e = J()), O(t.$$.fragment), (i = J()), o && o.c(), (r = Re()));
    },
    l(c) {
      (n && n.l(c), (e = Z(c)), z(t.$$.fragment, c), (i = Z(c)), o && o.l(c), (r = Re()));
    },
    m(c, u) {
      (n && n.m(c, u), P(c, e, u), B(t, c, u), P(c, i, u), o && o.m(c, u), P(c, r, u), (l = !0));
    },
    p(c, u) {
      ((s = c),
        s[63] === 0 && s[13] && s[1] === -1
          ? n || ((n = Ji()), n.c(), n.m(e.parentNode, e))
          : n && (n.d(1), (n = null)));
      const m = {};
      (u[0] & 8 && (m.item = s[61]),
        u[0] & 256 && (m.showSecondColumn = s[8]),
        u[0] & 128 && (m.showThirdColumn = s[7]),
        u[0] & 64 && (m.showFourthColumn = s[6]),
        u[0] & 32 && (m.showAttributeColumn = s[5]),
        u[0] & 16 && (m.hasReactions = s[4]),
        u[0] & 1048576 && (m.containerItemDescriptors = s[20]),
        u[0] & 33554432 && (m.containerArtwork = s[25]),
        u[0] & 32768 && (m.socialProfiles = s[15]),
        u[0] & 262144 && (m.shouldShowRemoveFromPlaylist = s[18]),
        u[0] & 8 && (m.isLast = s[63] === s[3].length - 1),
        u[0] & 73728 && (m.dropEnabled = s[16] && !s[13]),
        u[0] & 16392 && (m.isSelected = s[14].selectedItems.includes(s[61])),
        u[0] & 16392 && (m.isLastSelected = s[14].selectedItems[s[14].selectedItems.length - 1] === s[61]),
        t.$set(m),
        s[13] && s[1] === s[63] ? o || ((o = Qi()), o.c(), o.m(r.parentNode, r)) : o && (o.d(1), (o = null)));
    },
    i(c) {
      l || (_(t.$$.fragment, c), (l = !0));
    },
    o(c) {
      (h(t.$$.fragment, c), (l = !1));
    },
    d(c) {
      (c && (d(e), d(i), d(r)), n && n.d(c), H(t, c), o && o.d(c));
    },
  };
}
function Fn(s) {
  let e, t, i, r, l, n, a, o, c;
  const u = [Mn, Ln],
    m = [];
  function k(w, A) {
    return (A[0] & 1 && (t = null), t == null && (t = !!yr(w[0].header)), t ? 0 : 1);
  }
  ((i = k(s, [-1, -1, -1])), (r = m[i] = u[i](s)));
  let E = We(s[3]),
    g = [];
  for (let w = 0; w < E.length; w += 1) g[w] = Yi(qi(s, E, w));
  const T = (w) =>
    h(g[w], 1, 1, () => {
      g[w] = null;
    });
  return {
    c() {
      ((e = S("div")), r.c(), (l = J()));
      for (let w = 0; w < g.length; w += 1) g[w].c();
      this.h();
    },
    l(w) {
      e = I(w, "DIV", { class: !0, role: !0, "data-testid": !0 });
      var A = v(e);
      (r.l(A), (l = Z(A)));
      for (let y = 0; y < g.length; y += 1) g[y].l(A);
      (A.forEach(d), this.h());
    },
    h() {
      (f(e, "class", "songs-list svelte-lsol6a"),
        f(e, "role", "grid"),
        f(e, "data-testid", "tracklist"),
        V(e, "songs-list--header-is-visible", s[9]),
        V(e, "songs-list--has-composer-header", s[10]),
        V(e, "songs-list--has-preview", s[24]),
        V(e, "songs-list--album", s[11]),
        V(e, "songs-list--playlist", s[12]),
        V(e, "songs-list--compilation", s[19]));
    },
    m(w, A) {
      (P(w, e, A), m[i].m(e, null), b(e, l));
      for (let y = 0; y < g.length; y += 1) g[y] && g[y].m(e, null);
      ((a = !0),
        o ||
          ((c = [
            Me(window, "keydown", s[32]),
            Me(e, "keydown", s[29].handleKeydown),
            et(
              (n = Wt.call(null, e, {
                dragData: { items: s[22], indexedItems: s[21], containerDescriptor: s[2] },
                badgeCount: s[22].length,
                dragImage: '[data-current-mouse-target="true"] .artwork-component picture',
              })),
            ),
          ]),
          (o = !0)));
    },
    p(w, A) {
      let y = i;
      if (
        ((i = k(w, A)),
        i === y
          ? m[i].p(w, A)
          : (_e(),
            h(m[y], 1, 1, () => {
              m[y] = null;
            }),
            he(),
            (r = m[i]),
            r ? r.p(w, A) : ((r = m[i] = u[i](w)), r.c()),
            _(r, 1),
            r.m(e, l)),
        (A[0] & 1377165822) | (A[1] & 1))
      ) {
        E = We(w[3]);
        let p;
        for (p = 0; p < E.length; p += 1) {
          const F = qi(w, E, p);
          g[p] ? (g[p].p(F, A), _(g[p], 1)) : ((g[p] = Yi(F)), g[p].c(), _(g[p], 1), g[p].m(e, null));
        }
        for (_e(), p = E.length; p < g.length; p += 1) T(p);
        he();
      }
      (n &&
        Qe(n.update) &&
        A[0] & 6291460 &&
        n.update.call(null, {
          dragData: { items: w[22], indexedItems: w[21], containerDescriptor: w[2] },
          badgeCount: w[22].length,
          dragImage: '[data-current-mouse-target="true"] .artwork-component picture',
        }),
        (!a || A[0] & 512) && V(e, "songs-list--header-is-visible", w[9]),
        (!a || A[0] & 1024) && V(e, "songs-list--has-composer-header", w[10]),
        (!a || A[0] & 16777216) && V(e, "songs-list--has-preview", w[24]),
        (!a || A[0] & 2048) && V(e, "songs-list--album", w[11]),
        (!a || A[0] & 4096) && V(e, "songs-list--playlist", w[12]),
        (!a || A[0] & 524288) && V(e, "songs-list--compilation", w[19]));
    },
    i(w) {
      if (!a) {
        _(r);
        for (let A = 0; A < E.length; A += 1) _(g[A]);
        a = !0;
      }
    },
    o(w) {
      (h(r), (g = g.filter(Pn)));
      for (let A = 0; A < g.length; A += 1) h(g[A]);
      a = !1;
    },
    d(w) {
      (w && d(e), m[i].d(), Vt(g, w), (o = !1), mt(c));
    },
  };
}
function Vn(s, e, t) {
  let i,
    r,
    l,
    n,
    a,
    o,
    c,
    u,
    m,
    k,
    E,
    g,
    T,
    w,
    A,
    y,
    p,
    F,
    te,
    N,
    G,
    W,
    K,
    ie,
    fe,
    X,
    ae,
    be,
    re,
    j,
    le,
    Le,
    R,
    ce = oe,
    U = () => (ce(), (ce = Tt(k, ($) => t(45, (R = $)))), k);
  s.$$.on_destroy.push(() => ce());
  var Y, x, q, pe;
  const Ce = Symbol(),
    de = ut(),
    { state: Ee } = _t();
  De(s, Ee, ($) => t(50, (Le = $)));
  const ve = Ze();
  De(s, ve, ($) => t(44, (j = $)));
  const ne = Pt(),
    Q = Mt(),
    ue = Ft();
  De(s, ue, ($) => t(14, (le = $)));
  const C = tt(),
    L = Lt("<TrackList>"),
    Be = vs();
  let { section: Ie } = e;
  const Te = Et();
  let Pe = null,
    Oe = null;
  const D = () => {
    const $ = ue.getItems(Ce),
      ee = le.selectedItems.map((Ae) => ({ index: $.indexOf(Ae), id: ct(Ae) }));
    if ((ue.resetItems(Ce), ue.clearSelection(), ue.addItems(Ce, o), ee)) {
      const Ae = ee
        .map(({ index: $e, id: Ue }) => (ct(o[$e]) === Ue ? o[$e] : o.find((ht) => ct(ht) === Ue)))
        .filter(Boolean);
      ue.selectMultiple(Ae);
    }
  };
  function se() {
    m === It.Album &&
      o &&
      setTimeout(() => {
        var $;
        jt([Ie], ($ = Le.user) === null || $ === void 0 ? void 0 : $.subscriberType, ne, L, C, de, !0);
      }, 250);
  }
  let me = new Map();
  async function Se($, ee, { detail: Ae }) {
    if (a && Ie.reorderAction && "indexedItems" in Ae.data && Ot(Ae.data.containerDescriptor) === Ot(i)) {
      let $e = Ae.dropTarget === dt.Top ? ee - 1 : ee;
      (Ne($e), await Q(Es(Ie.reorderAction, $e, Ae.data)), rt());
    }
  }
  function Ne($) {
    t(1, (Pe = $));
  }
  async function rt() {
    (clearTimeout(Oe), t(1, (Pe = null)), (Oe = null), await Ts());
  }
  const st = ($) => {
    $.key === "a" && ($.metaKey || $.ctrlKey) && ($.preventDefault(), ue.selectAll());
  };
  ft(() => {
    (ue.resetItems(Ce), de.unsubscribeFromUpdates(u), ks());
  });
  const lt = ($) => {
      Te("catalogActionOnTrackListItem", $.detail);
    },
    nt = ($, ee, ...Ae) => Se($, ee, ...Ae),
    ot = async ($) => {
      const { itemId: ee } = $.detail,
        Ae = As({ operationType: Ds.RemoveFromPlaylist, id: ee, containerId: Ot(i) });
      await ne.dispatch(Ae);
      const $e = Cs(ee);
      (await ne.perform($e),
        await ne.perform(
          wt({ kind: "libraryItemsDeleted", metadata: { id: ee, type: "library-songs", isLibraryContentId: !0 } }),
        ));
    };
  return (
    (s.$$set = ($) => {
      "section" in $ && t(0, (Ie = $.section));
    }),
    (s.$$.update = () => {
      if (
        (s.$$.dirty[0] & 1 && t(2, (i = Ie.containerContentDescriptor)),
        s.$$.dirty[0] & 1 && t(25, (r = Ie.containerArtwork)),
        s.$$.dirty[0] & 1 && t(39, (l = !!Ie.canEdit)),
        s.$$.dirty[0] & 2 && t(13, (n = Pe != null)),
        (s.$$.dirty[0] & 8193) | (s.$$.dirty[1] & 256) &&
          t(16, (a = l && ne.isUserInHomeStorefront() && !!Ie.reorderAction && !n)),
        s.$$.dirty[0] & 1 && t(3, (o = Ie.items || [])),
        s.$$.dirty[0] & 8 && t(24, (c = o.some(($) => $.isPreviewMode))),
        s.$$.dirty[0] & 8 && D(),
        s.$$.dirty[0] & 4 && t(37, (u = !!i && Gt({ contentDescriptor: i }))),
        s.$$.dirty[0] & 4 && t(42, (m = i?.kind)),
        s.$$.dirty[1] & 64 && U(t(23, (k = de.subscribeToUpdates(u)))),
        s.$$.dirty[1] & 18500 &&
          t(43, (E = R && !!m && (t(33, (Y = de.get(u, m))) === null || Y === void 0 ? void 0 : Y.inLibrary))),
        s.$$.dirty[1] & 4096 && se(),
        s.$$.dirty[0] & 16384 &&
          t(
            41,
            (g = le.currentMouseTarget
              ? le.selectedItems.includes(le.currentMouseTarget)
                ? le.selectedItems
                : [le.currentMouseTarget]
              : []),
          ),
        s.$$.dirty[1] & 1024 && t(22, (T = g.map(($) => $?.contentDescriptor))),
        (s.$$.dirty[0] & 8) | (s.$$.dirty[1] & 1024) &&
          t(21, (w = g.map(($) => ({ index: o.indexOf($), item: $.contentDescriptor })))),
        s.$$.dirty[0] & 8 && t(20, (A = o.map(($) => $.contentDescriptor))),
        (s.$$.dirty[0] & 1) | (s.$$.dirty[1] & 8) &&
          t(38, (y = t(34, (x = Ie.header)) === null || x === void 0 ? void 0 : x.item)),
        s.$$.dirty[0] & 8 &&
          t(
            40,
            (p = (() => {
              var $;
              const ee = ($ = o[0]) === null || $ === void 0 ? void 0 : $.layoutStyle;
              return typeof ee == "string" ? ee : ee?.kind;
            })()),
          ),
        s.$$.dirty[1] & 512 && t(11, (F = p === "albumTrackList")),
        s.$$.dirty[1] & 512 && t(19, (te = p === "compilationTrackList")),
        s.$$.dirty[1] & 512 && t(12, (N = p === "playlistTrackList")),
        (s.$$.dirty[0] & 4097) | (s.$$.dirty[1] & 272) &&
          t(
            18,
            (G =
              t(35, (q = ws(Ie.containerContentDescriptor) && N && l && ne.isUserInHomeStorefront())) !== null &&
              q !== void 0
                ? q
                : !1),
          ),
        s.$$.dirty[0] & 1 && t(9, (W = ys(Ie.header))),
        s.$$.dirty[0] & 1 && t(10, (K = yr(Ie.header))),
        s.$$.dirty[0] & 2056 &&
          t(
            8,
            (ie =
              o.some(($) => {
                var ee;
                return (ee = $.subtitleLinks) === null || ee === void 0 ? void 0 : ee.length;
              }) && !F),
          ),
        s.$$.dirty[0] & 8 &&
          t(
            7,
            (fe = o.some(($) => {
              var ee;
              return (ee = $.tertiaryLinks) === null || ee === void 0 ? void 0 : ee.length;
            })),
          ),
        s.$$.dirty[1] & 128 && t(6, (X = !!y?.fourthColumnText)),
        s.$$.dirty[0] & 8 &&
          t(
            4,
            (ae = o.some(($) => {
              var ee;
              return (ee = $.reactions) === null || ee === void 0 ? void 0 : ee.length;
            })),
          ),
        s.$$.dirty[0] & 3080 && t(5, (be = !1)),
        (s.$$.dirty[0] & 992) | (s.$$.dirty[1] & 8320) &&
          t(
            17,
            (re = (() => {
              const $ = [];
              let ee;
              return (
                W && (ee = y),
                ie &&
                  $.push({
                    key: "secondary",
                    headerText: ee?.secondColumnText || j.t("ASE.Web.Music.SongsListHeaders.artist"),
                  }),
                fe &&
                  $.push({
                    key: "tertiary",
                    headerText: ee?.thirdColumnText || j.t("ASE.Web.Music.SongsListHeaders.album"),
                  }),
                X && $.push({ key: "quaternary", headerText: ee?.fourthColumnText }),
                be && $.push({ key: "exclusive", headerText: "" }),
                [
                  { headerText: "", key: "favorite-or-popular" },
                  { key: "song", headerText: ee?.firstColumnText || j.t("ASE.Web.Music.SongsListHeaders.song") },
                  ...$,
                  { headerText: j.t("ASE.Web.Music.SongsListHeaders.time"), key: "time" },
                ]
              );
            })()),
          ),
        (s.$$.dirty[0] & 25) | (s.$$.dirty[1] & 32))
      ) {
        if (!(t(36, (pe = Ie.collaborators)) === null || pe === void 0) && pe.length)
          Is(new Map(Ie.collaborators.map(($) => [$.id, $])));
        else if (Be) {
          let $ = o
            .map((Ae) => {
              var $e, Ue;
              return (Ue =
                ($e = Ae.socialProfileContentDescriptor) === null || $e === void 0 ? void 0 : $e.identifiers) ===
                null || Ue === void 0
                ? void 0
                : Ue.socialProfileID;
            })
            .filter((Ae) => Ae != null);
          const ee = new Set($);
          ee.size > 0 &&
            Be.fetchProfilesFromIds(Array.from(ee)).then((Ae) => {
              t(15, (me = new Map(Ae.map(($e) => [$e.id, $e]))));
            });
        }
        ae && o.length && Ss(new Map(o.map(($) => [$.contentDescriptor.identifiers.storeAdamID, $.reactions])));
      }
    }),
    [
      Ie,
      Pe,
      i,
      o,
      ae,
      be,
      X,
      fe,
      ie,
      W,
      K,
      F,
      N,
      n,
      le,
      me,
      a,
      re,
      G,
      te,
      A,
      w,
      T,
      k,
      c,
      r,
      Ee,
      ve,
      ne,
      ue,
      Te,
      Se,
      st,
      Y,
      x,
      q,
      pe,
      u,
      y,
      l,
      p,
      g,
      m,
      E,
      j,
      R,
      lt,
      nt,
      ot,
    ]
  );
}
class $n extends Fe {
  constructor(e) {
    (super(), Ve(this, e, Vn, Fn, He, { section: 0 }, null, [-1, -1, -1]));
  }
}
function Nn(s) {
  let e, t;
  return (
    (e = new Ps({ props: { initials: ci(s[0].name) } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r & 1 && (l.initials = ci(i[0].name)), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function Rn(s) {
  let e, t;
  return (
    (e = new dr({ props: { artwork: s[0].artwork, forceFullWidth: !1, profile: "track-lockup", alt: "" } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r & 1 && (l.artwork = i[0].artwork), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function Hn(s) {
  let e = s[0] + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r & 1 && e !== (e = i[0] + "") && ke(t, e);
    },
    d(i) {
      i && d(t);
    },
  };
}
function Xi(s) {
  let e, t, i;
  return (
    (t = new Ir({ props: { class: "chevron", "aria-hidden": "true" } })),
    {
      c() {
        ((e = S("div")), O(t.$$.fragment), this.h());
      },
      l(r) {
        e = I(r, "DIV", { class: !0 });
        var l = v(e);
        (z(t.$$.fragment, l), l.forEach(d), this.h());
      },
      h() {
        f(e, "class", "chevron-container svelte-16yxrct");
      },
      m(r, l) {
        (P(r, e, l), B(t, e, null), (i = !0));
      },
      i(r) {
        i || (_(t.$$.fragment, r), (i = !0));
      },
      o(r) {
        (h(t.$$.fragment, r), (i = !1));
      },
      d(r) {
        (r && d(e), H(t));
      },
    }
  );
}
function Bn(s) {
  let e,
    t,
    i,
    r,
    l,
    n,
    a,
    o = s[0].name + "",
    c,
    u,
    m,
    k,
    E,
    g;
  const T = [Rn, Nn],
    w = [];
  function A(p, F) {
    return p[0].artwork ? 0 : 1;
  }
  ((i = A(s)),
    (r = w[i] = T[i](s)),
    (k = new it({
      props: {
        items: s[0].roleNames,
        translateFn: s[1].t,
        $$slots: { default: [Hn, ({ item: p }) => ({ 0: p }), ({ item: p }) => (p ? 1 : 0)] },
        $$scope: { ctx: s },
      },
    })));
  let y = s[0].segue && Xi();
  return {
    c() {
      ((e = S("div")),
        (t = S("div")),
        r.c(),
        (l = J()),
        (n = S("div")),
        (a = S("div")),
        (c = ye(o)),
        (u = J()),
        (m = S("div")),
        O(k.$$.fragment),
        (E = J()),
        y && y.c(),
        this.h());
    },
    l(p) {
      e = I(p, "DIV", { class: !0 });
      var F = v(e);
      t = I(F, "DIV", { class: !0 });
      var te = v(t);
      (r.l(te), te.forEach(d), (l = Z(F)), (n = I(F, "DIV", { class: !0 })));
      var N = v(n);
      a = I(N, "DIV", { class: !0 });
      var G = v(a);
      ((c = we(G, o)), G.forEach(d), (u = Z(N)), (m = I(N, "DIV", { class: !0 })));
      var W = v(m);
      (z(k.$$.fragment, W), W.forEach(d), N.forEach(d), (E = Z(F)), y && y.l(F), F.forEach(d), this.h());
    },
    h() {
      (f(t, "class", "artist-artwork svelte-16yxrct"),
        f(a, "class", "artist-name svelte-16yxrct"),
        f(m, "class", "artist-roles svelte-16yxrct"),
        f(n, "class", "artist-metadata svelte-16yxrct"),
        f(e, "class", "credit-lockup__container svelte-16yxrct"));
    },
    m(p, F) {
      (P(p, e, F),
        b(e, t),
        w[i].m(t, null),
        b(e, l),
        b(e, n),
        b(n, a),
        b(a, c),
        b(n, u),
        b(n, m),
        B(k, m, null),
        b(e, E),
        y && y.m(e, null),
        (g = !0));
    },
    p(p, F) {
      let te = i;
      ((i = A(p)),
        i === te
          ? w[i].p(p, F)
          : (_e(),
            h(w[te], 1, 1, () => {
              w[te] = null;
            }),
            he(),
            (r = w[i]),
            r ? r.p(p, F) : ((r = w[i] = T[i](p)), r.c()),
            _(r, 1),
            r.m(t, null)),
        (!g || F & 1) && o !== (o = p[0].name + "") && ke(c, o));
      const N = {};
      (F & 1 && (N.items = p[0].roleNames),
        F & 2 && (N.translateFn = p[1].t),
        F & 9 && (N.$$scope = { dirty: F, ctx: p }),
        k.$set(N),
        p[0].segue
          ? y
            ? F & 1 && _(y, 1)
            : ((y = Xi()), y.c(), _(y, 1), y.m(e, null))
          : y &&
            (_e(),
            h(y, 1, 1, () => {
              y = null;
            }),
            he()));
    },
    i(p) {
      g || (_(r), _(k.$$.fragment, p), _(y), (g = !0));
    },
    o(p) {
      (h(r), h(k.$$.fragment, p), h(y), (g = !1));
    },
    d(p) {
      (p && d(e), w[i].d(), H(k), y && y.d());
    },
  };
}
function On(s) {
  let e, t;
  return (
    (e = new Je({ props: { action: s[0].segue, $$slots: { default: [Bn] }, $$scope: { ctx: s } } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, [r]) {
        const l = {};
        (r & 1 && (l.action = i[0].segue), r & 11 && (l.$$scope = { dirty: r, ctx: i }), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function zn(s, e, t) {
  let i,
    { item: r } = e;
  const l = Ze();
  return (
    De(s, l, (n) => t(1, (i = n))),
    (s.$$set = (n) => {
      "item" in n && t(0, (r = n.item));
    }),
    [r, i, l]
  );
}
class Wn extends Fe {
  constructor(e) {
    (super(), Ve(this, e, zn, On, He, { item: 0 }));
  }
}
function xi(s, e, t) {
  const i = s.slice();
  return ((i[25] = e[t]), i);
}
function er(s) {
  let e,
    t = s[25] + "",
    i;
  return {
    c() {
      ((e = S("p")), (i = ye(t)), this.h());
    },
    l(r) {
      e = I(r, "P", { class: !0 });
      var l = v(e);
      ((i = we(l, t)), l.forEach(d), this.h());
    },
    h() {
      f(e, "class", "credits__lyrics-snippet-line svelte-15ugb9h");
    },
    m(r, l) {
      (P(r, e, l), b(e, i));
    },
    p(r, l) {
      l & 32 && t !== (t = r[25] + "") && ke(i, t);
    },
    d(r) {
      r && d(e);
    },
  };
}
function Kn(s) {
  let e =
      (s[4] ? s[1].t("ASE.Web.Music.View.Full.Lyrics") : s[1].t("ASE.Web.Music.View.Full.Lyrics.Unsubscribed")) + "",
    t,
    i,
    r,
    l;
  return (
    (r = new Ir({ props: { class: "chevron", "aria-hidden": "true" } })),
    {
      c() {
        ((t = ye(e)), (i = J()), O(r.$$.fragment));
      },
      l(n) {
        ((t = we(n, e)), (i = Z(n)), z(r.$$.fragment, n));
      },
      m(n, a) {
        (P(n, t, a), P(n, i, a), B(r, n, a), (l = !0));
      },
      p(n, a) {
        (!l || a & 18) &&
          e !==
            (e =
              (n[4]
                ? n[1].t("ASE.Web.Music.View.Full.Lyrics")
                : n[1].t("ASE.Web.Music.View.Full.Lyrics.Unsubscribed")) + "") &&
          ke(t, e);
      },
      i(n) {
        l || (_(r.$$.fragment, n), (l = !0));
      },
      o(n) {
        (h(r.$$.fragment, n), (l = !1));
      },
      d(n) {
        (n && (d(t), d(i)), H(r, n));
      },
    }
  );
}
function tr(s) {
  let e, t, i, r, l;
  return (
    (t = new Hs({ props: { maskSvg: Bs, inverted: s[8], maskWidth: 22, maskHeight: 22 } })),
    {
      c() {
        ((e = S("button")), O(t.$$.fragment), this.h());
      },
      l(n) {
        e = I(n, "BUTTON", { class: !0 });
        var a = v(e);
        (z(t.$$.fragment, a), a.forEach(d), this.h());
      },
      h() {
        f(e, "class", "lyrics-contextual-button svelte-15ugb9h");
      },
      m(n, a) {
        (P(n, e, a), B(t, e, null), (i = !0), r || ((l = Me(e, "click", s[18])), (r = !0)));
      },
      p(n, a) {
        const o = {};
        (a & 256 && (o.inverted = n[8]), t.$set(o));
      },
      i(n) {
        i || (_(t.$$.fragment, n), (i = !0));
      },
      o(n) {
        (h(t.$$.fragment, n), (i = !1));
      },
      d(n) {
        (n && d(e), H(t), (r = !1), l());
      },
    }
  );
}
function Un(s) {
  let e,
    t,
    i = s[3] && tr(s);
  return {
    c() {
      ((e = S("div")), i && i.c(), this.h());
    },
    l(r) {
      e = I(r, "DIV", { slot: !0, class: !0 });
      var l = v(e);
      (i && i.l(l), l.forEach(d), this.h());
    },
    h() {
      (f(e, "slot", "button-container"), f(e, "class", "button-container svelte-15ugb9h"));
    },
    m(r, l) {
      (P(r, e, l), i && i.m(e, null), (t = !0));
    },
    p(r, l) {
      r[3]
        ? i
          ? (i.p(r, l), l & 8 && _(i, 1))
          : ((i = tr(r)), i.c(), _(i, 1), i.m(e, null))
        : i &&
          (_e(),
          h(i, 1, 1, () => {
            i = null;
          }),
          he());
    },
    i(r) {
      t || (_(i), (t = !0));
    },
    o(r) {
      (h(i), (t = !1));
    },
    d(r) {
      (r && d(e), i && i.d());
    },
  };
}
function jn(s) {
  let e, t, i, r, l;
  return {
    c() {
      ((e = S("div")), (t = S("amp-lyrics")), this.h());
    },
    l(n) {
      e = I(n, "DIV", { slot: !0 });
      var a = v(e);
      ((t = I(a, "AMP-LYRICS", {
        "static-lyrics": !0,
        "catalog-id": !0,
        "show-translation": !0,
        "show-pronunciation": !0,
        "enable-translations": !0,
        class: !0,
      })),
        v(t).forEach(d),
        a.forEach(d),
        this.h());
    },
    h() {
      (Ye(t, "static-lyrics", !0),
        Ye(t, "catalog-id", (i = s[0].songId)),
        Ye(t, "show-translation", s[8]),
        Ye(t, "show-pronunciation", !1),
        Ye(t, "enable-translations", !0),
        Ye(t, "class", "svelte-15ugb9h"),
        f(e, "slot", "content"));
    },
    m(n, a) {
      (P(n, e, a), b(e, t), r || ((l = Me(t, "lyricsReady", s[13])), (r = !0)));
    },
    p(n, a) {
      (a & 1 && i !== (i = n[0].songId) && Ye(t, "catalog-id", i), a & 256 && Ye(t, "show-translation", n[8]));
    },
    d(n) {
      (n && d(e), (r = !1), l());
    },
  };
}
function qn(s) {
  let e, t;
  return (
    (e = new Vs({
      props: {
        title: s[7],
        subtitle: s[6],
        translateFn: s[1].t,
        $$slots: { content: [jn], "button-container": [Un] },
        $$scope: { ctx: s },
      },
    })),
    e.$on("close", function () {
      Qe(s[2].close) && s[2].close.apply(this, arguments);
    }),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        s = i;
        const l = {};
        (r & 128 && (l.title = s[7]),
          r & 64 && (l.subtitle = s[6]),
          r & 2 && (l.translateFn = s[1].t),
          r & 268435721 && (l.$$scope = { dirty: r, ctx: s }),
          e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function Gn(s) {
  let e,
    t,
    i,
    r,
    l,
    n,
    a,
    o = We(s[5]),
    c = [];
  for (let m = 0; m < o.length; m += 1) c[m] = er(xi(s, o, m));
  ((i = new Ls({ props: { buttonStyle: "textButton", $$slots: { default: [Kn] }, $$scope: { ctx: s } } })),
    i.$on("buttonClick", s[11]));
  let u = { modalTriggerElement: Zn, $$slots: { default: [qn] }, $$scope: { ctx: s } };
  return (
    (n = new Ms({ props: u })),
    s[19](n),
    n.$on("close", s[12]),
    {
      c() {
        e = S("div");
        for (let m = 0; m < c.length; m += 1) c[m].c();
        ((t = J()), O(i.$$.fragment), (r = J()), (l = S("div")), O(n.$$.fragment), this.h());
      },
      l(m) {
        e = I(m, "DIV", { class: !0, "data-testid": !0 });
        var k = v(e);
        for (let g = 0; g < c.length; g += 1) c[g].l(k);
        ((t = Z(k)), z(i.$$.fragment, k), k.forEach(d), (r = Z(m)), (l = I(m, "DIV", { class: !0 })));
        var E = v(l);
        (z(n.$$.fragment, E), E.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "credits__lyrics-snippet svelte-15ugb9h"),
          f(e, "data-testid", "credits__lyrics-snippet"),
          f(l, "class", "credits__lyrics-modal svelte-15ugb9h"));
      },
      m(m, k) {
        P(m, e, k);
        for (let E = 0; E < c.length; E += 1) c[E] && c[E].m(e, null);
        (b(e, t), B(i, e, null), P(m, r, k), P(m, l, k), B(n, l, null), (a = !0));
      },
      p(m, [k]) {
        if (k & 32) {
          o = We(m[5]);
          let T;
          for (T = 0; T < o.length; T += 1) {
            const w = xi(m, o, T);
            c[T] ? c[T].p(w, k) : ((c[T] = er(w)), c[T].c(), c[T].m(e, t));
          }
          for (; T < c.length; T += 1) c[T].d(1);
          c.length = o.length;
        }
        const E = {};
        (k & 268435474 && (E.$$scope = { dirty: k, ctx: m }), i.$set(E));
        const g = {};
        (k & 268435919 && (g.$$scope = { dirty: k, ctx: m }), n.$set(g));
      },
      i(m) {
        a || (_(i.$$.fragment, m), _(n.$$.fragment, m), (a = !0));
      },
      o(m) {
        (h(i.$$.fragment, m), h(n.$$.fragment, m), (a = !1));
      },
      d(m) {
        (m && (d(e), d(r), d(l)), Vt(c, m), H(i), s[19](null), H(n));
      },
    }
  );
}
let Zn = null;
function Jn(s, e, t) {
  let i, r, l, n, a, o, c, u;
  De(s, ui, (X) => t(8, (o = X)));
  var m, k;
  let { section: E } = e;
  const g = Ze();
  De(s, g, (X) => t(1, (u = X)));
  const { state: T } = _t();
  De(s, T, (X) => t(17, (c = X)));
  const w = Pt(),
    A = tt();
  let y,
    p = null;
  const F = () => {
      if (a) (y.showModal(), N(), W && (p = Date.now()));
      else {
        const X = $s({ type: Rs.Open, activePath: Ns.subscribe });
        w.perform(X);
      }
    },
    te = () => {
      if (p) {
        const X = Date.now() - p;
        (Os(w, W, A.storefront, o, X), (p = null));
      }
    },
    N = () => {
      (w.recordCustomMetricsEvent({
        actionType: "navigate",
        targetType: "button",
        targetId: "lyrics",
        eventType: "click",
      }),
        w.recordCustomMetricsEvent({ eventType: "page", pageDisplayType: "cardView", pageType: "Lyrics" }));
    };
  let G = !1,
    W = null;
  function K(X) {
    (t(3, (G = X.detail.hasTranslations)),
      (W = { lyricsId: X.detail.lyricsId, language: X.detail.language, catalogId: X.detail.catalogId }));
  }
  const ie = () => Fs(ui, (o = !o), o);
  function fe(X) {
    Ut[X ? "unshift" : "push"](() => {
      ((y = X), t(2, y));
    });
  }
  return (
    (s.$$set = (X) => {
      "section" in X && t(14, (E = X.section));
    }),
    (s.$$.update = () => {
      (s.$$.dirty & 16384 && t(0, (i = E.items[0])),
        s.$$.dirty & 1 && t(7, (r = i.name)),
        s.$$.dirty & 3 &&
          t(
            6,
            (l = u.t("ASE.Web.Music.ContentA.Middot.ContentB.Middot.ContentC", {
              contentA: i.albumName,
              contentB: i.artistName,
              contentC: i.releaseDate,
            })),
          ),
        s.$$.dirty & 32769 &&
          t(
            5,
            (n =
              t(15, (m = i.lyricsExcerpt)) === null || m === void 0
                ? void 0
                : m.split(`
`)),
          ),
        s.$$.dirty & 196608 &&
          t(4, (a = kr(t(16, (k = c?.user)) === null || k === void 0 ? void 0 : k.subscriberType))));
    }),
    [i, u, y, G, a, n, l, r, o, g, T, F, te, K, E, m, k, c, ie, fe]
  );
}
class Qn extends Fe {
  constructor(e) {
    (super(), Ve(this, e, Jn, Gn, He, { section: 14 }));
  }
}
function Yn(s) {
  let e, t;
  return (
    (e = new zs({ props: { itemComponent: s[1], section: s[0] } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r & 2 && (l.itemComponent = i[1]), r & 1 && (l.section = i[0]), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function Xn(s) {
  let e, t;
  return (
    (e = new Qn({ props: { section: s[0] } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(i) {
        z(e.$$.fragment, i);
      },
      m(i, r) {
        (B(e, i, r), (t = !0));
      },
      p(i, r) {
        const l = {};
        (r & 1 && (l.section = i[0]), e.$set(l));
      },
      i(i) {
        t || (_(e.$$.fragment, i), (t = !0));
      },
      o(i) {
        (h(e.$$.fragment, i), (t = !1));
      },
      d(i) {
        H(e, i);
      },
    }
  );
}
function xn(s) {
  let e,
    t,
    i = (s[2] ? s[3].t("ASE.Web.Music.MediaComponents.Lyrics.Header") : s[0]?.title) + "",
    r,
    l,
    n,
    a,
    o,
    c;
  const u = [Xn, Yn],
    m = [];
  function k(E, g) {
    return E[2] ? 0 : 1;
  }
  return (
    (a = k(s)),
    (o = m[a] = u[a](s)),
    {
      c() {
        ((e = S("section")), (t = S("h2")), (r = ye(i)), (l = J()), (n = S("div")), o.c(), this.h());
      },
      l(E) {
        e = I(E, "SECTION", { class: !0, "data-testid": !0 });
        var g = v(e);
        t = I(g, "H2", { class: !0, "data-testid": !0 });
        var T = v(t);
        ((r = we(T, i)), T.forEach(d), (l = Z(g)), (n = I(g, "DIV", { class: !0 })));
        var w = v(n);
        (o.l(w), w.forEach(d), g.forEach(d), this.h());
      },
      h() {
        (f(t, "class", "cell-title svelte-1tqjbs7"),
          f(t, "data-testid", "cell-title"),
          f(n, "class", "cell-details svelte-1tqjbs7"),
          f(e, "class", "cell-container svelte-1tqjbs7"),
          f(e, "data-testid", "cell-container"));
      },
      m(E, g) {
        (P(E, e, g), b(e, t), b(t, r), b(e, l), b(e, n), m[a].m(n, null), (c = !0));
      },
      p(E, [g]) {
        (!c || g & 13) &&
          i !== (i = (E[2] ? E[3].t("ASE.Web.Music.MediaComponents.Lyrics.Header") : E[0]?.title) + "") &&
          ke(r, i);
        let T = a;
        ((a = k(E)),
          a === T
            ? m[a].p(E, g)
            : (_e(),
              h(m[T], 1, 1, () => {
                m[T] = null;
              }),
              he(),
              (o = m[a]),
              o ? o.p(E, g) : ((o = m[a] = u[a](E)), o.c()),
              _(o, 1),
              o.m(n, null)));
      },
      i(E) {
        c || (_(o), (c = !0));
      },
      o(E) {
        (h(o), (c = !1));
      },
      d(E) {
        (E && d(e), m[a].d());
      },
    }
  );
}
const eo = "lyric-details";
function to(s, e, t) {
  let i,
    r,
    l,
    { section: n } = e;
  const a = Ze();
  return (
    De(s, a, (o) => t(3, (l = o))),
    (s.$$set = (o) => {
      "section" in o && t(0, (n = o.section));
    }),
    (s.$$.update = () => {
      s.$$.dirty & 1 && t(2, (i = n.id === eo));
    }),
    t(1, (r = Wn)),
    [n, r, i, l, a]
  );
}
class io extends Fe {
  constructor(e) {
    (super(), Ve(this, e, to, xn, He, { section: 0 }));
  }
}
function ir(s, e, t) {
  const i = s.slice();
  return ((i[2] = e[t]), i);
}
function rr(s) {
  let e,
    t,
    i = We(s[0].items),
    r = [];
  for (let n = 0; n < i.length; n += 1) r[n] = sr(ir(s, i, n));
  const l = (n) =>
    h(r[n], 1, 1, () => {
      r[n] = null;
    });
  return {
    c() {
      e = S("ul");
      for (let n = 0; n < r.length; n += 1) r[n].c();
      this.h();
    },
    l(n) {
      e = I(n, "UL", { class: !0, "data-testid": !0 });
      var a = v(e);
      for (let o = 0; o < r.length; o += 1) r[o].l(a);
      (a.forEach(d), this.h());
    },
    h() {
      (f(e, "class", "calendar-events-list svelte-57psqt"), f(e, "data-testid", "events-list"));
    },
    m(n, a) {
      P(n, e, a);
      for (let o = 0; o < r.length; o += 1) r[o] && r[o].m(e, null);
      t = !0;
    },
    p(n, a) {
      if (a & 1) {
        i = We(n[0].items);
        let o;
        for (o = 0; o < i.length; o += 1) {
          const c = ir(n, i, o);
          r[o] ? (r[o].p(c, a), _(r[o], 1)) : ((r[o] = sr(c)), r[o].c(), _(r[o], 1), r[o].m(e, null));
        }
        for (_e(), o = i.length; o < r.length; o += 1) l(o);
        he();
      }
    },
    i(n) {
      if (!t) {
        for (let a = 0; a < i.length; a += 1) _(r[a]);
        t = !0;
      }
    },
    o(n) {
      r = r.filter(Boolean);
      for (let a = 0; a < r.length; a += 1) h(r[a]);
      t = !1;
    },
    d(n) {
      (n && d(e), Vt(r, n));
    },
  };
}
function sr(s) {
  let e, t, i, r;
  return (
    (t = new Ws({ props: { item: s[2], badgeTheme: "light" } })),
    {
      c() {
        ((e = S("li")), O(t.$$.fragment), (i = J()), this.h());
      },
      l(l) {
        e = I(l, "LI", { class: !0, "data-testid": !0 });
        var n = v(e);
        (z(t.$$.fragment, n), (i = Z(n)), n.forEach(d), this.h());
      },
      h() {
        (f(e, "class", "calendar-events-list-item svelte-57psqt"), f(e, "data-testid", "events-list-item"));
      },
      m(l, n) {
        (P(l, e, n), B(t, e, null), b(e, i), (r = !0));
      },
      p(l, n) {
        const a = {};
        (n & 1 && (a.item = l[2]), t.$set(a));
      },
      i(l) {
        r || (_(t.$$.fragment, l), (r = !0));
      },
      o(l) {
        (h(t.$$.fragment, l), (r = !1));
      },
      d(l) {
        (l && d(e), H(t));
      },
    }
  );
}
function ro(s) {
  let e,
    t,
    i = s[1].length && rr(s);
  return {
    c() {
      (i && i.c(), (e = Re()));
    },
    l(r) {
      (i && i.l(r), (e = Re()));
    },
    m(r, l) {
      (i && i.m(r, l), P(r, e, l), (t = !0));
    },
    p(r, [l]) {
      r[1].length
        ? i
          ? (i.p(r, l), l & 2 && _(i, 1))
          : ((i = rr(r)), i.c(), _(i, 1), i.m(e.parentNode, e))
        : i &&
          (_e(),
          h(i, 1, 1, () => {
            i = null;
          }),
          he());
    },
    i(r) {
      t || (_(i), (t = !0));
    },
    o(r) {
      (h(i), (t = !1));
    },
    d(r) {
      (r && d(e), i && i.d(r));
    },
  };
}
function so(s, e, t) {
  let i,
    { section: r } = e;
  return (
    (s.$$set = (l) => {
      "section" in l && t(0, (r = l.section));
    }),
    (s.$$.update = () => {
      s.$$.dirty & 1 && t(1, (i = r.items));
    }),
    [r, i]
  );
}
class lo extends Fe {
  constructor(e) {
    (super(), Ve(this, e, so, ro, He, { section: 0 }));
  }
}
function no(s) {
  let e = s[3].warn("unsupported list section:", s[1], s[0]) + "",
    t;
  return {
    c() {
      t = ye(e);
    },
    l(i) {
      t = we(i, e);
    },
    m(i, r) {
      P(i, t, r);
    },
    p(i, r) {
      r & 3 && e !== (e = i[3].warn("unsupported list section:", i[1], i[0]) + "") && ke(t, e);
    },
    i: oe,
    o: oe,
    d(i) {
      i && d(t);
    },
  };
}
function oo(s) {
  let e, t, i;
  var r = s[2];
  function l(n, a) {
    return { props: { section: n[0] } };
  }
  return (
    r && (e = fi(r, l(s))),
    {
      c() {
        (e && O(e.$$.fragment), (t = Re()));
      },
      l(n) {
        (e && z(e.$$.fragment, n), (t = Re()));
      },
      m(n, a) {
        (e && B(e, n, a), P(n, t, a), (i = !0));
      },
      p(n, a) {
        if (a & 4 && r !== (r = n[2])) {
          if (e) {
            _e();
            const o = e;
            (h(o.$$.fragment, 1, 0, () => {
              H(o, 1);
            }),
              he());
          }
          r ? ((e = fi(r, l(n))), O(e.$$.fragment), _(e.$$.fragment, 1), B(e, t.parentNode, t)) : (e = null);
        } else if (r) {
          const o = {};
          (a & 1 && (o.section = n[0]), e.$set(o));
        }
      },
      i(n) {
        i || (e && _(e.$$.fragment, n), (i = !0));
      },
      o(n) {
        (e && h(e.$$.fragment, n), (i = !1));
      },
      d(n) {
        (n && d(t), e && H(e, n));
      },
    }
  );
}
function ao(s) {
  let e, t, i, r;
  const l = [oo, no],
    n = [];
  function a(o, c) {
    return o[2] ? 0 : 1;
  }
  return (
    (e = a(s)),
    (t = n[e] = l[e](s)),
    {
      c() {
        (t.c(), (i = Re()));
      },
      l(o) {
        (t.l(o), (i = Re()));
      },
      m(o, c) {
        (n[e].m(o, c), P(o, i, c), (r = !0));
      },
      p(o, [c]) {
        let u = e;
        ((e = a(o)),
          e === u
            ? n[e].p(o, c)
            : (_e(),
              h(n[u], 1, 1, () => {
                n[u] = null;
              }),
              he(),
              (t = n[e]),
              t ? t.p(o, c) : ((t = n[e] = l[e](o)), t.c()),
              _(t, 1),
              t.m(i.parentNode, i)));
      },
      i(o) {
        r || (_(t), (r = !0));
      },
      o(o) {
        (h(t), (r = !1));
      },
      d(o) {
        (o && d(i), n[e].d(o));
      },
    }
  );
}
function co(s, e, t) {
  let i, r;
  const l = Lt("<ListSection>");
  let { section: n } = e;
  const a = {
    libraryArtists: yl,
    librarySongs: Rl,
    trackLockup: $n,
    songDetailItemLockup: io,
    calendarEventLockup: lo,
  };
  return (
    (s.$$set = (o) => {
      "section" in o && t(0, (n = o.section));
    }),
    (s.$$.update = () => {
      (s.$$.dirty & 1 && t(1, (i = n.itemKind)), s.$$.dirty & 2 && t(2, (r = a[i])));
    }),
    [n, i, r, l]
  );
}
class mo extends Fe {
  constructor(e) {
    (super(), Ve(this, e, co, ao, He, { section: 0 }));
  }
}
export { mo as default };
