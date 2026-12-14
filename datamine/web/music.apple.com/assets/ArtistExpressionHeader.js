import {
  S as fe,
  q as ue,
  t as Te,
  u as c,
  x as k,
  y as b,
  z as ee,
  B as te,
  F as I,
  aO as ie,
  b0 as oe,
  b5 as Ve,
  a$ as Le,
  X as L,
  Y as H,
  Z as N,
  _ as O,
  b6 as He,
  $ as qe,
  H as B,
  J as u,
  K as A,
  N as w,
  O as j,
  a0 as Fe,
  Q as E,
  R as M,
  a1 as Ce,
  aE as Ne,
  b7 as Oe,
  b8 as We,
  b9 as je,
  ba as se,
  au as _e,
  bb as me,
  bc as Pe,
  bd as be,
  be as ge,
  bf as ke,
  bg as Me,
  bh as Re,
  v as ze,
  E as Y,
  I as ve,
  bi as Je,
  at as Ke,
  bj as Ue,
  bk as Xe,
  bl as Qe,
  aX as ne,
  bm as we,
  bn as Ye,
  bo as Ze,
  b3 as Ge,
  aN as xe,
} from "./main.js";
function pe(i) {
  let e, t;
  return (
    (e = new Le({ props: { theme: i[3], useBreakpoint: i[2], $$slots: { default: [$e] }, $$scope: { ctx: i } } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(r) {
        N(e.$$.fragment, r);
      },
      m(r, a) {
        (H(e, r, a), (t = !0));
      },
      p(r, a) {
        const l = {};
        (a & 8 && (l.theme = r[3]),
          a & 4 && (l.useBreakpoint = r[2]),
          a & 2099 && (l.$$scope = { dirty: a, ctx: r }),
          e.$set(l));
      },
      i(r) {
        t || (b(e.$$.fragment, r), (t = !0));
      },
      o(r) {
        (k(e.$$.fragment, r), (t = !1));
      },
      d(r) {
        L(e, r);
      },
    }
  );
}
function Be(i) {
  let e, t, r, a;
  return {
    c() {
      ((e = E("a")), this.h());
    },
    l(l) {
      ((e = A(l, "A", { class: !0, href: !0, "aria-label": !0, "data-testid": !0 })), w(e).forEach(c), this.h());
    },
    h() {
      (u(e, "class", "tour-badge__link svelte-1nwwbu9"),
        u(e, "href", i[0]),
        u(e, "aria-label", i[5]),
        u(e, "data-testid", "tour-badge-link"));
    },
    m(l, s) {
      (I(l, e, s), r || ((a = Ne((t = Oe.call(null, e, i[1])))), (r = !0)));
    },
    p(l, s) {
      (s & 1 && u(e, "href", l[0]),
        s & 32 && u(e, "aria-label", l[5]),
        t && We(t.update) && s & 2 && t.update.call(null, l[1]));
    },
    d(l) {
      (l && c(e), (r = !1), a());
    },
  };
}
function $e(i) {
  let e, t, r, a, l, s, g, _;
  t = new He({});
  let o = i[4] && Be(i);
  return {
    c() {
      ((e = E("div")),
        O(t.$$.fragment),
        (r = M()),
        (a = E("p")),
        (l = Ce(i[5])),
        (s = M()),
        o && o.c(),
        (g = ie()),
        this.h());
    },
    l(d) {
      e = A(d, "DIV", { class: !0, "aria-hidden": !0 });
      var h = w(e);
      (N(t.$$.fragment, h), h.forEach(c), (r = j(d)), (a = A(d, "P", { class: !0, "data-testid": !0 })));
      var V = w(a);
      ((l = Fe(V, i[5])), V.forEach(c), (s = j(d)), o && o.l(d), (g = ie()), this.h());
    },
    h() {
      (u(e, "class", "tour-badge__icon svelte-1nwwbu9"),
        u(e, "aria-hidden", "true"),
        u(a, "class", "tour-badge__description svelte-1nwwbu9"),
        u(a, "data-testid", "tour-badge-title"));
    },
    m(d, h) {
      (I(d, e, h), H(t, e, null), I(d, r, h), I(d, a, h), B(a, l), I(d, s, h), o && o.m(d, h), I(d, g, h), (_ = !0));
    },
    p(d, h) {
      ((!_ || h & 32) && qe(l, d[5]),
        d[4] ? (o ? o.p(d, h) : ((o = Be(d)), o.c(), o.m(g.parentNode, g))) : o && (o.d(1), (o = null)));
    },
    i(d) {
      _ || (b(t.$$.fragment, d), (_ = !0));
    },
    o(d) {
      (k(t.$$.fragment, d), (_ = !1));
    },
    d(d) {
      (d && (c(e), c(r), c(a), c(s), c(g)), L(t), o && o.d(d));
    },
  };
}
function et(i) {
  let e,
    t,
    r = i[5] && pe(i);
  return {
    c() {
      (r && r.c(), (e = ie()));
    },
    l(a) {
      (r && r.l(a), (e = ie()));
    },
    m(a, l) {
      (r && r.m(a, l), I(a, e, l), (t = !0));
    },
    p(a, [l]) {
      a[5]
        ? r
          ? (r.p(a, l), l & 32 && b(r, 1))
          : ((r = pe(a)), r.c(), b(r, 1), r.m(e.parentNode, e))
        : r &&
          (ee(),
          k(r, 1, 1, () => {
            r = null;
          }),
          te());
    },
    i(a) {
      t || (b(r), (t = !0));
    },
    o(a) {
      (k(r), (t = !1));
    },
    d(a) {
      (a && c(e), r && r.d(a));
    },
  };
}
function tt(i, e, t) {
  let r,
    a,
    l,
    s,
    g,
    _,
    { link: o } = e,
    { isThemed: d = !1 } = e,
    { artworkColor: h = null } = e,
    { useBreakpoint: V = !1 } = e,
    { theme: W = null } = e;
  return (
    (i.$$set = (S) => {
      ("link" in S && t(6, (o = S.link)),
        "isThemed" in S && t(7, (d = S.isThemed)),
        "artworkColor" in S && t(8, (h = S.artworkColor)),
        "useBreakpoint" in S && t(9, (V = S.useBreakpoint)),
        "theme" in S && t(10, (W = S.theme)));
    }),
    (i.$$.update = () => {
      (i.$$.dirty & 64 && t(5, (r = o.title)),
        i.$$.dirty & 64 && t(1, (a = o.segue)),
        i.$$.dirty & 64 && t(0, (l = o.url)),
        i.$$.dirty & 3 && t(4, (s = !!a && !!l)),
        i.$$.dirty & 1408 && t(3, (g = W ?? (h && d ? (Ve(h) ? oe.Light : oe.Dark) : null))),
        i.$$.dirty & 1536 && t(2, (_ = V && W === null)));
    }),
    [l, a, _, g, s, r, o, d, h, V, W]
  );
}
class rt extends fe {
  constructor(e) {
    (super(), ue(this, e, tt, et, Te, { link: 6, isThemed: 7, artworkColor: 8, useBreakpoint: 9, theme: 10 }));
  }
}
function at(i) {
  let e,
    t,
    r = [
      { xmlns: "http://www.w3.org/2000/svg" },
      { "xml:space": "preserve" },
      { width: "39" },
      { height: "75" },
      { viewBox: "0 0 39 75" },
      i[0],
    ],
    a = {};
  for (let l = 0; l < r.length; l += 1) a = se(a, r[l]);
  return {
    c() {
      ((e = ge("svg")), (t = ge("path")), this.h());
    },
    l(l) {
      e = be(l, "svg", { xmlns: !0, "xml:space": !0, width: !0, height: !0, viewBox: !0 });
      var s = w(e);
      ((t = be(s, "path", { d: !0 })), w(t).forEach(c), s.forEach(c), this.h());
    },
    h() {
      (u(
        t,
        "d",
        "M0 70.752c0 1.954 1.709 3.516 3.809 3.516h30.713c2.148 0 3.808-1.562 3.808-3.516 0-1.904-1.66-3.418-3.808-3.418H24.317V30.616c0-2.198-1.661-3.955-3.76-3.955H4.981c-2.198 0-3.858 1.513-3.858 3.369 0 2.002 1.66 3.564 3.858 3.564h11.181v33.74H3.809c-2.1 0-3.809 1.514-3.809 3.418m18.555-57.519a6.565 6.565 0 0 0 6.592-6.592c0-3.662-2.93-6.641-6.592-6.641a6.65 6.65 0 0 0-6.641 6.641c0 3.662 2.979 6.592 6.641 6.592",
      ),
        me(e, a));
    },
    m(l, s) {
      (I(l, e, s), B(e, t));
    },
    p(l, [s]) {
      me(
        e,
        (a = Pe(r, [
          { xmlns: "http://www.w3.org/2000/svg" },
          { "xml:space": "preserve" },
          { width: "39" },
          { height: "75" },
          { viewBox: "0 0 39 75" },
          s & 1 && l[0],
        ])),
      );
    },
    i: _e,
    o: _e,
    d(l) {
      l && c(e);
    },
  };
}
function lt(i, e, t) {
  return (
    (i.$$set = (r) => {
      t(0, (e = se(se({}, e), ke(r))));
    }),
    (e = ke(e)),
    [e]
  );
}
class it extends fe {
  constructor(e) {
    (super(), ue(this, e, lt, at, je, {}));
  }
}
function Ae(i) {
  let e;
  return {
    c() {
      ((e = E("div")), this.h());
    },
    l(t) {
      ((e = A(t, "DIV", { class: !0, "aria-hidden": !0 })), w(e).forEach(c), this.h());
    },
    h() {
      (u(e, "class", "artist-expression-header__scrim-scroll svelte-1uq4byo"), u(e, "aria-hidden", "true"));
    },
    m(t, r) {
      I(t, e, r);
    },
    d(t) {
      t && c(e);
    },
  };
}
function Ee(i) {
  let e, t, r;
  return (
    (t = new Xe({
      props: {
        contentDescriptor: i[14],
        buttonStyle: "non-platter",
        isPlayable: !!i[8],
        isArtist: !0,
        hideAddToLibrary: !0,
        showShareButton: !0,
        withPlatter: !0,
      },
    })),
    {
      c() {
        ((e = E("div")), O(t.$$.fragment), this.h());
      },
      l(a) {
        e = A(a, "DIV", { class: !0 });
        var l = w(e);
        (N(t.$$.fragment, l), l.forEach(c), this.h());
      },
      h() {
        u(e, "class", "artist-expression-header__cloud-buttons svelte-1uq4byo");
      },
      m(a, l) {
        (I(a, e, l), H(t, e, null), (r = !0));
      },
      p(a, l) {
        const s = {};
        (l[0] & 16384 && (s.contentDescriptor = a[14]), l[0] & 256 && (s.isPlayable = !!a[8]), t.$set(s));
      },
      i(a) {
        r || (b(t.$$.fragment, a), (r = !0));
      },
      o(a) {
        (k(t.$$.fragment, a), (r = !1));
      },
      d(a) {
        (a && c(e), L(t));
      },
    }
  );
}
function st(i) {
  let e, t, r, a, l, s, g;
  return (
    (r = new we({
      props: {
        useDefaultContainerStyles: !1,
        artwork: "slot",
        title: null,
        alt: i[0],
        $$slots: { artwork: [ft] },
        $$scope: { ctx: i },
      },
    })),
    (s = new we({
      props: {
        useDefaultContainerStyles: !1,
        artwork: "slot",
        title: null,
        alt: i[0],
        $$slots: { artwork: [ut] },
        $$scope: { ctx: i },
      },
    })),
    {
      c() {
        ((e = E("div")), (t = E("div")), O(r.$$.fragment), (a = M()), (l = E("div")), O(s.$$.fragment), this.h());
      },
      l(_) {
        e = A(_, "DIV", { class: !0 });
        var o = w(e);
        t = A(o, "DIV", { class: !0 });
        var d = w(t);
        (N(r.$$.fragment, d), d.forEach(c), (a = j(o)), (l = A(o, "DIV", { class: !0 })));
        var h = w(l);
        (N(s.$$.fragment, h), h.forEach(c), o.forEach(c), this.h());
      },
      h() {
        (u(t, "class", "artist-expression-header__circular-artwork-gradient svelte-1uq4byo"),
          u(l, "class", "artist-expression-header__circular-artwork svelte-1uq4byo"),
          u(e, "class", "artist-expression-header__circular-artwork-container svelte-1uq4byo"));
      },
      m(_, o) {
        (I(_, e, o), B(e, t), H(r, t, null), B(e, a), B(e, l), H(s, l, null), (g = !0));
      },
      p(_, o) {
        const d = {};
        (o[0] & 1 && (d.alt = _[0]), (o[0] & 32) | (o[1] & 1) && (d.$$scope = { dirty: o, ctx: _ }), r.$set(d));
        const h = {};
        (o[0] & 1 && (h.alt = _[0]), (o[0] & 33) | (o[1] & 1) && (h.$$scope = { dirty: o, ctx: _ }), s.$set(h));
      },
      i(_) {
        g || (b(r.$$.fragment, _), b(s.$$.fragment, _), (g = !0));
      },
      o(_) {
        (k(r.$$.fragment, _), k(s.$$.fragment, _), (g = !1));
      },
      d(_) {
        (_ && c(e), L(r), L(s));
      },
    }
  );
}
function nt(i) {
  let e, t, r;
  return (
    (t = new ne({
      props: { artwork: i[7], profile: i[18], forceFullWidth: !1, alt: i[0], lazyLoad: !1, fetchPriority: "high" },
    })),
    {
      c() {
        ((e = E("div")), O(t.$$.fragment), this.h());
      },
      l(a) {
        e = A(a, "DIV", { class: !0 });
        var l = w(e);
        (N(t.$$.fragment, l), l.forEach(c), this.h());
      },
      h() {
        u(e, "class", "artwork-container artist-expression-header__static-artwork svelte-1uq4byo");
      },
      m(a, l) {
        (I(a, e, l), H(t, e, null), (r = !0));
      },
      p(a, l) {
        const s = {};
        (l[0] & 128 && (s.artwork = a[7]), l[0] & 262144 && (s.profile = a[18]), l[0] & 1 && (s.alt = a[0]), t.$set(s));
      },
      i(a) {
        r || (b(t.$$.fragment, a), (r = !0));
      },
      o(a) {
        (k(t.$$.fragment, a), (r = !1));
      },
      d(a) {
        (a && c(e), L(t));
      },
    }
  );
}
function ot(i) {
  let e, t;
  return (
    (e = new Qe({
      props: {
        videoArtwork: i[6],
        artwork: null,
        alt: i[0],
        profile: i[19],
        itemKind: "artistDetailHeaderLockup",
        viewportThreshold: 0,
        videoCover: !0,
      },
    })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(r) {
        N(e.$$.fragment, r);
      },
      m(r, a) {
        (H(e, r, a), (t = !0));
      },
      p(r, a) {
        const l = {};
        (a[0] & 64 && (l.videoArtwork = r[6]),
          a[0] & 1 && (l.alt = r[0]),
          a[0] & 524288 && (l.profile = r[19]),
          e.$set(l));
      },
      i(r) {
        t || (b(e.$$.fragment, r), (t = !0));
      },
      o(r) {
        (k(e.$$.fragment, r), (t = !1));
      },
      d(r) {
        L(e, r);
      },
    }
  );
}
function ft(i) {
  let e, t;
  return (
    (e = new ne({ props: { artwork: i[5], profile: "facehole-uber", slot: "artwork" } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(r) {
        N(e.$$.fragment, r);
      },
      m(r, a) {
        (H(e, r, a), (t = !0));
      },
      p(r, a) {
        const l = {};
        (a[0] & 32 && (l.artwork = r[5]), e.$set(l));
      },
      i(r) {
        t || (b(e.$$.fragment, r), (t = !0));
      },
      o(r) {
        (k(e.$$.fragment, r), (t = !1));
      },
      d(r) {
        L(e, r);
      },
    }
  );
}
function ut(i) {
  let e, t;
  return (
    (e = new ne({ props: { artwork: i[5], profile: "facehole-uber", slot: "artwork", alt: i[0] } })),
    {
      c() {
        O(e.$$.fragment);
      },
      l(r) {
        N(e.$$.fragment, r);
      },
      m(r, a) {
        (H(e, r, a), (t = !0));
      },
      p(r, a) {
        const l = {};
        (a[0] & 32 && (l.artwork = r[5]), a[0] & 1 && (l.alt = r[0]), e.$set(l));
      },
      i(r) {
        t || (b(e.$$.fragment, r), (t = !0));
      },
      o(r) {
        (k(e.$$.fragment, r), (t = !1));
      },
      d(r) {
        L(e, r);
      },
    }
  );
}
function ye(i) {
  let e, t, r;
  return {
    c() {
      ((e = E("div")), (t = M()), (r = E("div")), this.h());
    },
    l(a) {
      ((e = A(a, "DIV", { class: !0 })),
        w(e).forEach(c),
        (t = j(a)),
        (r = A(a, "DIV", { class: !0, "aria-hidden": !0 })),
        w(r).forEach(c),
        this.h());
    },
    h() {
      (u(e, "class", "artist-expression-header__artwork-tint svelte-1uq4byo"),
        u(r, "class", "artist-expression-header__blur-frame svelte-1uq4byo"),
        u(r, "aria-hidden", "true"));
    },
    m(a, l) {
      (I(a, e, l), I(a, t, l), I(a, r, l));
    },
    d(a) {
      a && (c(e), c(t), c(r));
    },
  };
}
function Se(i) {
  let e, t, r;
  const a = [i[9], { theme: oe.Dark }];
  let l = {};
  for (let s = 0; s < a.length; s += 1) l = se(l, a[s]);
  return (
    (t = new rt({ props: l })),
    {
      c() {
        ((e = E("div")), O(t.$$.fragment), this.h());
      },
      l(s) {
        e = A(s, "DIV", { class: !0, "data-testid": !0 });
        var g = w(e);
        (N(t.$$.fragment, g), g.forEach(c), this.h());
      },
      h() {
        (u(e, "class", "artist-expression-header__badge svelte-1uq4byo"), u(e, "data-testid", "artist-badge"));
      },
      m(s, g) {
        (I(s, e, g), H(t, e, null), (r = !0));
      },
      p(s, g) {
        const _ = g[0] & 512 ? Pe(a, [Ye(s[9]), a[1]]) : {};
        t.$set(_);
      },
      i(s) {
        r || (b(t.$$.fragment, s), (r = !0));
      },
      o(s) {
        (k(t.$$.fragment, s), (r = !1));
      },
      d(s) {
        (s && c(e), L(t));
      },
    }
  );
}
function Ie(i) {
  let e, t, r;
  return (
    (t = new ne({
      props: {
        artwork: i[3],
        profile: "artist-expression-header-logo",
        forceFullWidth: !1,
        hasTransparentBackground: !0,
        disableAutoCenter: !0,
        alt: i[0],
      },
    })),
    {
      c() {
        ((e = E("div")), O(t.$$.fragment), this.h());
      },
      l(a) {
        e = A(a, "DIV", { class: !0, "data-testid": !0, "aria-hidden": !0 });
        var l = w(e);
        (N(t.$$.fragment, l), l.forEach(c), this.h());
      },
      h() {
        (u(e, "class", "artist-expression-header__logo svelte-1uq4byo"),
          u(e, "data-testid", "artist-expression-header-logo"),
          u(e, "aria-hidden", "true"));
      },
      m(a, l) {
        (I(a, e, l), H(t, e, null), (r = !0));
      },
      p(a, l) {
        const s = {};
        (l[0] & 8 && (s.artwork = a[3]), l[0] & 1 && (s.alt = a[0]), t.$set(s));
      },
      i(a) {
        r || (b(t.$$.fragment, a), (r = !0));
      },
      o(a) {
        (k(t.$$.fragment, a), (r = !1));
      },
      d(a) {
        (a && c(e), L(t));
      },
    }
  );
}
function De(i) {
  let e, t, r;
  return (
    (t = new Ze({ props: { isFavorited: i[11], enabled: i[13], filledFavorited: !0 } })),
    t.$on("toggle", i[22]),
    {
      c() {
        ((e = E("span")), O(t.$$.fragment), this.h());
      },
      l(a) {
        e = A(a, "SPAN", { class: !0 });
        var l = w(e);
        (N(t.$$.fragment, l), l.forEach(c), this.h());
      },
      h() {
        u(e, "class", "artist-expression-header__favorite-button svelte-1uq4byo");
      },
      m(a, l) {
        (I(a, e, l), H(t, e, null), (r = !0));
      },
      p(a, l) {
        const s = {};
        (l[0] & 2048 && (s.isFavorited = a[11]), l[0] & 8192 && (s.enabled = a[13]), t.$set(s));
      },
      i(a) {
        r || (b(t.$$.fragment, a), (r = !0));
      },
      o(a) {
        (k(t.$$.fragment, a), (r = !1));
      },
      d(a) {
        (a && c(e), L(t));
      },
    }
  );
}
function dt(i) {
  let e,
    t,
    r,
    a,
    l,
    s,
    g,
    _,
    o,
    d,
    h,
    V,
    W,
    S,
    P,
    C,
    R,
    z,
    U,
    q,
    J,
    X,
    Z,
    D,
    G,
    re,
    T = i[15] && Ae(),
    v = i[14] && Ee(i);
  const ae = [ot, nt, st],
    K = [];
  function le(f, m) {
    return f[6] ? 0 : f[7] ? 1 : f[5] ? 2 : -1;
  }
  ~(l = le(i)) && (s = K[l] = ae[l](i));
  let F = (i[7] || i[6]) && ye(),
    p = i[9] && i[9].link && Se(i),
    n = i[3] && Ie(i);
  ((R = new it({})),
    (J = new Me({
      props: { maskSvg: Re, rectWidth: 72, rectHeight: 72, maskWidth: 30, maskHeight: 30, inverted: !0 },
    })));
  let y = i[12] && De(i);
  return {
    c() {
      ((e = E("div")),
        T && T.c(),
        (t = M()),
        v && v.c(),
        (r = M()),
        (a = E("div")),
        s && s.c(),
        (g = M()),
        F && F.c(),
        (_ = M()),
        (o = E("div")),
        p && p.c(),
        (d = M()),
        (h = E("h1")),
        (V = Ce(i[0])),
        (W = M()),
        n && n.c(),
        (S = M()),
        (P = E("div")),
        (C = E("button")),
        O(R.$$.fragment),
        (U = M()),
        (q = E("button")),
        O(J.$$.fragment),
        (Z = M()),
        y && y.c(),
        this.h());
    },
    l(f) {
      e = A(f, "DIV", { class: !0, style: !0, "data-artwork-color": !0, "data-testid": !0 });
      var m = w(e);
      (T && T.l(m), (t = j(m)), v && v.l(m), (r = j(m)), (a = A(m, "DIV", { class: !0 })));
      var x = w(a);
      (s && s.l(x), x.forEach(c), (g = j(m)), F && F.l(m), (_ = j(m)), (o = A(m, "DIV", { class: !0 })));
      var Q = w(o);
      (p && p.l(Q), (d = j(Q)), (h = A(Q, "H1", { class: !0, "data-testid": !0 })));
      var de = w(h);
      ((V = Fe(de, i[0])), de.forEach(c), (W = j(Q)), n && n.l(Q), (S = j(Q)), (P = A(Q, "DIV", { class: !0 })));
      var $ = w(P);
      C = A($, "BUTTON", { class: !0, "aria-label": !0, "data-testid": !0 });
      var ce = w(C);
      (N(R.$$.fragment, ce),
        ce.forEach(c),
        (U = j($)),
        (q = A($, "BUTTON", { class: !0, "aria-label": !0, "data-testid": !0 })));
      var he = w(q);
      (N(J.$$.fragment, he),
        he.forEach(c),
        (Z = j($)),
        y && y.l($),
        $.forEach(c),
        Q.forEach(c),
        m.forEach(c),
        this.h());
    },
    h() {
      (u(a, "class", "artist-expression-header__artwork svelte-1uq4byo"),
        u(h, "class", "artist-expression-header__name svelte-1uq4byo"),
        u(h, "data-testid", "artist-expression-header-name"),
        Y(h, "artist-expression-header__name--visually-hidden", !!i[3]),
        u(C, "class", "artist-expression-header__info-button svelte-1uq4byo"),
        u(C, "aria-label", i[2]),
        u(C, "data-testid", "artist-info-button"),
        (C.disabled = z = !i[10]),
        u(q, "class", "artist-expression-header__play-button svelte-1uq4byo"),
        u(q, "aria-label", i[1]),
        (q.disabled = X = !i[8]),
        u(q, "data-testid", "artist-play-button"),
        u(P, "class", "artist-expression-header__actions-row svelte-1uq4byo"),
        u(o, "class", "artist-expression-header__name-container svelte-1uq4byo"),
        u(e, "class", "artist-expression-header svelte-1uq4byo"),
        u(e, "style", i[17]),
        u(e, "data-artwork-color", i[4]),
        u(e, "data-testid", "artist-expression-header"),
        Y(e, "artist-expression-header--fixed", !!i[7] || !!i[6]),
        Y(e, "artist-expression-header--video", !!i[6]),
        Y(e, "artist-expression-header--no-artwork", !i[5] && !i[6] && !i[7]));
    },
    m(f, m) {
      (I(f, e, m),
        T && T.m(e, null),
        B(e, t),
        v && v.m(e, null),
        B(e, r),
        B(e, a),
        ~l && K[l].m(a, null),
        B(e, g),
        F && F.m(e, null),
        B(e, _),
        B(e, o),
        p && p.m(o, null),
        B(o, d),
        B(o, h),
        B(h, V),
        B(o, W),
        n && n.m(o, null),
        B(o, S),
        B(o, P),
        B(P, C),
        H(R, C, null),
        i[27](C),
        B(P, U),
        B(P, q),
        H(J, q, null),
        B(P, Z),
        y && y.m(P, null),
        (D = !0),
        G || ((re = [ve(C, "click", i[21]), ve(q, "click", i[28])]), (G = !0)));
    },
    p(f, m) {
      (f[15] ? T || ((T = Ae()), T.c(), T.m(e, t)) : T && (T.d(1), (T = null)),
        f[14]
          ? v
            ? (v.p(f, m), m[0] & 16384 && b(v, 1))
            : ((v = Ee(f)), v.c(), b(v, 1), v.m(e, r))
          : v &&
            (ee(),
            k(v, 1, 1, () => {
              v = null;
            }),
            te()));
      let x = l;
      ((l = le(f)),
        l === x
          ? ~l && K[l].p(f, m)
          : (s &&
              (ee(),
              k(K[x], 1, 1, () => {
                K[x] = null;
              }),
              te()),
            ~l ? ((s = K[l]), s ? s.p(f, m) : ((s = K[l] = ae[l](f)), s.c()), b(s, 1), s.m(a, null)) : (s = null)),
        f[7] || f[6] ? F || ((F = ye()), F.c(), F.m(e, _)) : F && (F.d(1), (F = null)),
        f[9] && f[9].link
          ? p
            ? (p.p(f, m), m[0] & 512 && b(p, 1))
            : ((p = Se(f)), p.c(), b(p, 1), p.m(o, d))
          : p &&
            (ee(),
            k(p, 1, 1, () => {
              p = null;
            }),
            te()),
        (!D || m[0] & 1) && qe(V, f[0]),
        (!D || m[0] & 8) && Y(h, "artist-expression-header__name--visually-hidden", !!f[3]),
        f[3]
          ? n
            ? (n.p(f, m), m[0] & 8 && b(n, 1))
            : ((n = Ie(f)), n.c(), b(n, 1), n.m(o, S))
          : n &&
            (ee(),
            k(n, 1, 1, () => {
              n = null;
            }),
            te()),
        (!D || m[0] & 4) && u(C, "aria-label", f[2]),
        (!D || (m[0] & 1024 && z !== (z = !f[10]))) && (C.disabled = z),
        (!D || m[0] & 2) && u(q, "aria-label", f[1]),
        (!D || (m[0] & 256 && X !== (X = !f[8]))) && (q.disabled = X),
        f[12]
          ? y
            ? (y.p(f, m), m[0] & 4096 && b(y, 1))
            : ((y = De(f)), y.c(), b(y, 1), y.m(P, null))
          : y &&
            (ee(),
            k(y, 1, 1, () => {
              y = null;
            }),
            te()),
        (!D || m[0] & 131072) && u(e, "style", f[17]),
        (!D || m[0] & 16) && u(e, "data-artwork-color", f[4]),
        (!D || m[0] & 192) && Y(e, "artist-expression-header--fixed", !!f[7] || !!f[6]),
        (!D || m[0] & 64) && Y(e, "artist-expression-header--video", !!f[6]),
        (!D || m[0] & 224) && Y(e, "artist-expression-header--no-artwork", !f[5] && !f[6] && !f[7]));
    },
    i(f) {
      D || (b(v), b(s), b(p), b(n), b(R.$$.fragment, f), b(J.$$.fragment, f), b(y), (D = !0));
    },
    o(f) {
      (k(v), k(s), k(p), k(n), k(R.$$.fragment, f), k(J.$$.fragment, f), k(y), (D = !1));
    },
    d(f) {
      (f && c(e),
        T && T.d(),
        v && v.d(),
        ~l && K[l].d(),
        F && F.d(),
        p && p.d(),
        n && n.d(),
        L(R),
        i[27](null),
        L(J),
        y && y.d(),
        (G = !1),
        ze(re));
    },
  };
}
function ct(i, e, t) {
  let r, a, l;
  var s, g;
  const { HD_ASPECT_RATIO: _ } = Ue,
    o = Je();
  let { name: d } = e,
    { ariaPlayButtonText: h } = e,
    { ariaInfoButtonLabel: V } = e,
    { logo: W = null } = e,
    { headerStyle: S = void 0 } = e,
    { fallbackImageStyle: P = void 0 } = e,
    { artworkColor: C = null } = e,
    { artwork: R = null } = e,
    { videoArtwork: z = null } = e,
    { uberArtwork: U = null } = e,
    { playAction: q = null } = e,
    { tourBadge: J = null } = e,
    { bioAction: X = null } = e,
    { isFavorited: Z = !1 } = e,
    { showFavoriteButton: D = !1 } = e,
    { enableFavoriteButton: G = !1 } = e,
    { contentDescriptor: re = null } = e,
    { useScrollScrim: T = !1 } = e,
    v;
  const ae = Ke(),
    K = () => {
      X && (Ge.set(v), o(X));
    },
    le = (n) => {
      ae("toggle-favorite", n.detail);
    };
  function F(n) {
    xe[n ? "unshift" : "push"](() => {
      ((v = n), t(16, v));
    });
  }
  const p = () => q && o(q);
  return (
    (i.$$set = (n) => {
      ("name" in n && t(0, (d = n.name)),
        "ariaPlayButtonText" in n && t(1, (h = n.ariaPlayButtonText)),
        "ariaInfoButtonLabel" in n && t(2, (V = n.ariaInfoButtonLabel)),
        "logo" in n && t(3, (W = n.logo)),
        "headerStyle" in n && t(23, (S = n.headerStyle)),
        "fallbackImageStyle" in n && t(24, (P = n.fallbackImageStyle)),
        "artworkColor" in n && t(4, (C = n.artworkColor)),
        "artwork" in n && t(5, (R = n.artwork)),
        "videoArtwork" in n && t(6, (z = n.videoArtwork)),
        "uberArtwork" in n && t(7, (U = n.uberArtwork)),
        "playAction" in n && t(8, (q = n.playAction)),
        "tourBadge" in n && t(9, (J = n.tourBadge)),
        "bioAction" in n && t(10, (X = n.bioAction)),
        "isFavorited" in n && t(11, (Z = n.isFavorited)),
        "showFavoriteButton" in n && t(12, (D = n.showFavoriteButton)),
        "enableFavoriteButton" in n && t(13, (G = n.enableFavoriteButton)),
        "contentDescriptor" in n && t(14, (re = n.contentDescriptor)),
        "useScrollScrim" in n && t(15, (T = n.useScrollScrim)));
    }),
    (i.$$.update = () => {
      (i.$$.dirty[0] & 33554496 &&
        t(19, (r = [[1200], _, t(25, (s = z?.cropStyle)) !== null && s !== void 0 ? s : "mv"])),
        i.$$.dirty[0] & 67108992 &&
          t(18, (a = [[1200], _, t(26, (g = U?.cropStyle)) !== null && g !== void 0 ? g : "mv"])),
        i.$$.dirty[0] & 25165824 && t(17, (l = [S, P].filter(Boolean).join(" ") || void 0)));
    }),
    [d, h, V, W, C, R, z, U, q, J, X, Z, D, G, re, T, v, l, a, r, o, K, le, S, P, s, g, F, p]
  );
}
class _t extends fe {
  constructor(e) {
    (super(),
      ue(
        this,
        e,
        ct,
        dt,
        Te,
        {
          name: 0,
          ariaPlayButtonText: 1,
          ariaInfoButtonLabel: 2,
          logo: 3,
          headerStyle: 23,
          fallbackImageStyle: 24,
          artworkColor: 4,
          artwork: 5,
          videoArtwork: 6,
          uberArtwork: 7,
          playAction: 8,
          tourBadge: 9,
          bioAction: 10,
          isFavorited: 11,
          showFavoriteButton: 12,
          enableFavoriteButton: 13,
          contentDescriptor: 14,
          useScrollScrim: 15,
        },
        null,
        [-1, -1],
      ));
  }
}
export { _t as default };
