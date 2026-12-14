var Hu = Object.defineProperty;
var $u = (i, e, t) => (e in i ? Hu(i, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : (i[e] = t));
var ua = (i, e, t) => $u(i, typeof e != "symbol" ? e + "" : e, t);
import { bt as p, cK as y, cL as tn, cM as qu, cN as ju, cO as da, cP as Xo } from "./main.js";
function si(i) {
  return i
    .replace(/([A-Z])/g, "-$1")
    .replace(/[-_\s]+/g, "-")
    .replace(/(^-+)|(-+$)/, "")
    .toLowerCase();
}
const Hr = new Map();
function Jo(i) {
  if (Hr.has(i)) return Hr.get(i);
  let e = si(i);
  return (
    i.endsWith("y") ? (e = e.substring(0, e.length - 1) + "ies") : e.endsWith("s") || (e = e + "s"), Hr.set(i, e), e
  );
}
function Wu(i) {
  return Jo(i);
}
const Gu = [
  "contributors",
  "modalities",
  "movie",
  "musicVideo",
  "musicMovie",
  "trailer",
  "tvEpisode",
  "uploadedVideo",
  "uploaded-videos",
  "music-videos",
  "music-movies",
  "tv-episodes",
  "workouts",
];
function rn(i) {
  return i?.attributes?.playParams?.kind !== void 0 ? i.attributes.playParams.kind : i?.type;
}
function Yu(i) {
  return i == null ? !1 : i.isUTS === !0 || Gu.includes(i.type) || i.attributes?.mediaKind === "video";
}
function zu(i) {
  return i == null ? !1 : !Yu(i);
}
function er(i) {
  return rn(i) === "song";
}
function mr(i) {
  return rn(i)?.startsWith("podcast-episode") === !0;
}
function Qu(i) {
  const e = i?.attributes?.offers ?? [];
  return mr(i) && e.some(({ type: t }) => t === "STDQ");
}
function Zo(i) {
  const e = i?.attributes?.offers ?? [];
  return mr(i) && e.some(({ type: t }) => t === "PSUB");
}
function Yi(i) {
  const e = i?.attributes?.offers ?? [];
  return mr(i) && e.some(({ type: t }) => t === "PLUS");
}
function sn(i) {
  return !!i?.attributes?.isLive;
}
function nn(i) {
  return i?.attributes?.playParams?.format === "stream";
}
function el(i) {
  return i?.attributes?.playParams?.format === "tracks";
}
function Xu(...i) {
  return el(...i);
}
function Ju(i) {
  return Xu(i);
}
function Ei(i, e) {
  return !(i?.attributes?.playParams?.kind !== "radioStation" || (e !== void 0 && i.attributes?.mediaKind !== e));
}
function an(i, e) {
  return Ei(i, e) && nn(i) && !sn(i) && i?.attributes?.streamingRadioSubType === "Episode";
}
function zi(i, e) {
  return Ei(i, e) && sn(i) && nn(i);
}
function DT(i, e) {
  return zi(i, e);
}
function Zu(i, e) {
  return an(i, e) || !!i?.attributes?.isAOD;
}
function ed(i) {
  return (
    sn(i) && nn(i) && i.attributes.stationProviderName !== void 0 && i.attributes.streamingRadioSubType === "Shoutcast"
  );
}
function td(i) {
  return i?.type === "LiveService" || i?.defaultPlayable?.type === "Event" || i?.defaultPlayable?.type === "EbsEvent";
}
function id(i) {
  return Wu(i);
}
function OT(i) {
  return i.match(/-?songs$/i) !== null;
}
const rd = ["uploadedVideo", "uploadedAudio", "uploaded-videos", "uploaded-audios"];
function MT(i) {
  const e = rn(i);
  return e !== void 0 && rd.includes(e);
}
function sd(i, e = 1) {
  if (typeof Array.prototype.flat == "function") return Array.prototype.flat.call(i, e);
  if (i == null) throw new TypeError("Cannot convert undefined or null to object");
  Array.isArray(i) || (i = Array.from(i));
  function t(r, s) {
    return s <= 0
      ? r.slice()
      : Array.prototype.reduce.call(
          r,
          function (n, a) {
            return Array.isArray(a) ? n.concat(t(a, s - 1)) : [...n, a];
          },
          [],
        );
  }
  return t(i, e);
}
function ni(i) {
  return sd(i, 1 / 0);
}
function tl(...i) {
  const e = ni(i)
    .map((r) => (r instanceof URL ? r.pathname : r))
    .filter((r) => typeof r == "string" && r.trim().length !== 0);
  if (e.length === 0) return "";
  let t = e[0];
  for (let r = 1; r < e.length; r++) t = t.replace(/[/]+$/, "") + "/" + e[r].replace(/^[/]+/, "");
  return (/^([a-z][a-z0-9\-_+]+)?:\/\//i.test(t) || (t = "/" + t.replace(/^[/]+/, "")), t);
}
function nd(i) {
  i instanceof URL && (i = i.pathname);
  const e = [],
    t = i.lastIndexOf("#");
  t !== -1 && (e.unshift(i.slice(t)), (i = i.slice(0, t)));
  const r = i.lastIndexOf("?");
  return (
    r !== -1 && (e.unshift(i.slice(r)), (i = i.slice(0, r))),
    [...i.split(new RegExp("(?<![/:]+)\\/+")), ...e].filter((s) => s.trim().length !== 0)
  );
}
const il = typeof FastBoot < "u" ? FastBoot.require("buffer").Buffer : typeof window < "u" ? window.Buffer : Buffer;
function St(i) {
  const e = new Map();
  return function (...t) {
    const r = ad(t);
    if (e.has(r)) return e.get(r);
    const s = i(...t);
    return (e.set(r, s), s);
  };
}
function ad(i) {
  const e = [];
  for (let t = 0; t < i.length; t++) {
    const r = i[t];
    if (typeof r == "object")
      try {
        e.push(JSON.stringify(r));
      } catch {
        e.push(`[object ${Object.prototype.toString.call(r)}]`);
      }
    else e.push(String(r));
  }
  return e.join("|");
}
function $t() {
  let i = $r() + $r();
  for (; i.length < 16;) i += $r();
  return i.slice(0, 16);
}
function $r() {
  return Math.random().toString(16).substring(2);
}
function hi(i) {
  if (i === void 0) return !1;
  const e = typeof i == "string" ? i : i.id;
  return /^[a|i|l|p]{1}\.[a-zA-Z0-9-]+$/.test(e);
}
const od = St((i) => /^(a\.)?[a-zA-Z0-9]+$/.test(i));
function qt() {
  return globalThis?.process?.versions?.node !== void 0 || typeof globalThis?.FastBoot < "u";
}
function gt() {
  return qt();
}
const rl = St(qt() ? (i) => il.from(i, "base64").toString("binary") : (i) => window.atob(i));
St(qt() ? (i) => il.from(i).toString("base64") : (i) => window.btoa(i));
const ld = (i, e = 250, t = { isImmediate: !1 }) => {
    let r;
    return function (...s) {
      const n = this,
        a = function () {
          ((r = void 0), t.isImmediate || i.apply(n, s));
        },
        o = t.isImmediate && r === void 0;
      (r !== void 0 && clearTimeout(r), (r = setTimeout(a, e)), o && i.apply(n, s));
    };
  },
  on = (i, e) => !!i && !!e && [].every.call(i, (t, r) => t === e[r]);
function cd(i) {
  if (!i || (i.startsWith("http") && !i.includes("?"))) return {};
  try {
    const e = i.split("?")[1] ?? i;
    return ud(e, "&", decodeURIComponent);
  } catch {
    return {};
  }
}
function ud(i, e = "&", t = (r) => r) {
  return typeof i != "string"
    ? {}
    : i
        .split(e)
        .map((r) => r.trim().split("=", 2))
        .reduce((r, s) => {
          const [n, a] = s;
          return ((n === "" && a === void 0) || ((r[t(n)] = t(a)), a === void 0 && (r[t(n)] = void 0)), r);
        }, {});
}
const ha = () => {},
  We = (i) => {
    i.then(ha, ha);
  },
  Nt = St((i) => {
    const e = rl(i);
    return ln(e);
  });
function dd(i = []) {
  return Array.isArray(i) ? i : [i];
}
const ln = St((i) => {
    const e = i.length,
      t = new ArrayBuffer(e),
      r = new Uint8Array(t);
    for (let s = 0; s < e; s++) r[s] = i.charCodeAt(s);
    return r;
  }),
  sl = St((i) => {
    const e = i.length,
      t = new ArrayBuffer(e * 2),
      r = new Uint16Array(t);
    for (let s = 0; s < e; s++) r[s] = i.charCodeAt(s);
    return r;
  }),
  Xe = St((i) => {
    let e,
      t,
      r,
      s,
      n,
      a,
      o,
      l = 0;
    const c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    let h = "";
    for (; l < i.length;)
      ((e = i[l++]),
        (t = l < i.length ? i[l++] : Number.NaN),
        (r = l < i.length ? i[l++] : Number.NaN),
        (s = e >> 2),
        (n = ((e & 3) << 4) | (t >> 4)),
        (a = ((t & 15) << 2) | (r >> 6)),
        (o = r & 63),
        isNaN(t) ? (a = o = 64) : isNaN(r) && (o = 64),
        (h += c.charAt(s) + c.charAt(n) + c.charAt(a) + c.charAt(o)));
    return h;
  });
function Me(i, e) {
  return Object.prototype.hasOwnProperty.call(Object(i), e);
}
function st(i) {
  const t = Object.prototype.toString.call(i).toLowerCase().slice(8, -1);
  switch (t) {
    case "set":
      return new Set([...i].map((r) => st(r)));
    case "map":
      return new Map([...i].map(([r, s]) => [st(r), st(s)]));
    case "date":
      return new Date(i.getTime());
    case "regexp": {
      const r = i,
        s =
          typeof r.flags == "string"
            ? r.flags
            : [
                (r.global && "g") || void 0,
                (r.ignoreCase && "i") || void 0,
                (r.multiline && "m") || void 0,
                (r.sticky && "y") || void 0,
                (r.unicode && "u") || void 0,
              ]
                .filter((n) => n !== void 0)
                .join("");
      return RegExp(i.source, s);
    }
    case "arraybuffer": {
      const r = i;
      if (typeof r.slice == "function") return r.slice(0);
      {
        const s = new i.constructor(r.byteLength);
        return (new Uint8Array(s).set(new Uint8Array(r)), s);
      }
    }
    case "dataview":
    case "int8array":
    case "uint8array":
    case "uint8clampedarray":
    case "int16array":
    case "uint16array":
    case "int32array":
    case "uint32array":
    case "float32array":
    case "float64array":
    case "bigint64array":
    case "biguint64array": {
      const r = i,
        s = r.constructor;
      return new s(st(r.buffer), r.byteOffset, t === "dataview" ? r.byteLength : r.length);
    }
    case "array":
    case "object": {
      const r = Array.isArray(i) ? [] : {};
      for (const s in i) Me(i, s) && (r[s] = st(i[s]));
      return r;
    }
    default:
      return i;
  }
}
function hd(i, e) {
  return e.split(".").reduce((t, r) => {
    if (t !== void 0) return t[r];
  }, i);
}
function pd(i) {
  if (typeof i != "object") throw new TypeError("Source is not an Object");
  for (const e in i) if (Me(i, e)) return !1;
  return !0;
}
function fd(i, e, t) {
  return e.split(".").reduce((r, s, n, a) => {
    const o = n === a.length - 1,
      l = Me(r, s),
      c = r[s] instanceof Object,
      h = r[s] === null;
    if (!o && l && (!c || h))
      throw new TypeError(`Value at ${a.slice(0, n + 1).join(".")} in keypath is not an Object.`);
    return o ? ((r[s] = t), i) : l ? r[s] : (r[s] = {});
  }, i);
}
function yd(i, e, t = !1) {
  return (
    t && (i = Object.keys(i).reduce((r, s) => ((r[i[s]] = s), r), {})),
    Object.keys(i).reduce((r, s) => {
      const n = i[s],
        a = typeof n == "function" ? n() : hd(e, n);
      return (a && fd(r, s, a), r);
    }, {})
  );
}
function at(i = "", e = document.cookie) {
  const t = e.match(new RegExp(`(?:^|;\\s*)${i}=([^;]*)`));
  if (t) return t[1];
}
function md(i = "", e = document.cookie) {
  const t = new RegExp(`(?:^|;\\s*)${i}=([^;]*)`, "g");
  return (e.match(t) || []).map((r) => r.replace(new RegExp(`^;?\\s*${i}=`), ""));
}
function cn(i, e, t = "", r = 14, s, n) {
  const a = new Date();
  ((s = s ?? window), (n = n ?? (/\./.test(s.location.hostname) ? s.location.hostname : "")));
  const o = n.length > 0 ? `domain=${n}; ` : "";
  a.setTime(a.getTime() + r * 24 * 60 * 60 * 1e3);
  let l = "";
  (s.location.protocol === "https:" && (l = "; secure"),
    (s.document.cookie = `${i}=${e}; expires=${a.toUTCString()}; ${o}path=${t}${l}`));
}
function fs(i, e, t) {
  cn(i, "", "/", 0, e, t);
}
function nl() {
  let i = !1;
  try {
    i = typeof sessionStorage < "u";
  } catch {}
  return i;
}
function un() {
  let i;
  return (nl() && (i = sessionStorage), i);
}
function dn() {
  let i = !1;
  try {
    i = typeof localStorage < "u";
  } catch {}
  return i;
}
function ge() {
  let i;
  return (dn() && (i = localStorage), i);
}
function gd(i) {
  if (!dn()) return;
  const e = ge().getItem(i);
  if (e !== null) return e;
}
function vd(i) {
  const e = gd(i);
  if (e)
    try {
      return JSON.parse(e);
    } catch {
      return;
    }
}
function bd(i, e) {
  if (dn()) {
    if (!e) {
      ge().setItem(i, "");
      return;
    }
    ge().setItem(i, JSON.stringify(e));
  }
}
class Pt {
  dispatchNamespace;
  _eventRegistry = {};
  constructor(e = [], t) {
    (e.forEach((r) => {
      this._eventRegistry[r] = [];
    }),
      t && t.namespace && (this.dispatchNamespace = `com.apple.${t.namespace}`),
      this.shouldStorageDispatch &&
        ((this._handleGlobalStorageEvent = this._handleGlobalStorageEvent.bind(this)),
        window.addEventListener("storage", this._handleGlobalStorageEvent)));
  }
  get shouldStorageDispatch() {
    return typeof window < "u" && nl() && this.dispatchNamespace;
  }
  addEventListener(e, t) {
    Array.isArray(this._eventRegistry[e]) && this._eventRegistry[e].push(t);
  }
  dispatchEvent(e, t) {
    Array.isArray(this._eventRegistry[e]) && this._eventRegistry[e].forEach((r) => r(t));
  }
  dispatchDistributedEvent(e, t) {
    if ((this.dispatchEvent(e, t), this.shouldStorageDispatch)) {
      const r = `${this.dispatchNamespace}:${e}`;
      un()?.setItem(r, JSON.stringify(t));
    }
  }
  removeEventListener(e, t) {
    if (Array.isArray(this._eventRegistry[e])) {
      const r = this._eventRegistry[e].indexOf(t);
      this._eventRegistry[e].splice(r, 1);
    }
  }
  _handleGlobalStorageEvent(e) {
    if (this.dispatchNamespace && e.key?.startsWith(`${this.dispatchNamespace}:`)) {
      const t = e.key.substring(this.dispatchNamespace.length + 1);
      this.dispatchEvent(t, JSON.parse(e.newValue));
    }
  }
}
let _d = function (e) {
  return Td(e) && !Ed(e);
};
function Td(i) {
  return !!i && typeof i == "object";
}
function Ed(i) {
  let e = Object.prototype.toString.call(i);
  return e === "[object RegExp]" || e === "[object Date]" || Pd(i);
}
let kd = typeof Symbol == "function" && Symbol.for,
  Sd = kd ? Symbol.for("react.element") : 60103;
function Pd(i) {
  return i.$$typeof === Sd;
}
function Id(i) {
  return Array.isArray(i) ? [] : {};
}
function tr(i, e) {
  return e.clone !== !1 && e.isMergeableObject(i) ? Ut(Id(i), i, e) : i;
}
function wd(i, e, t) {
  return i.concat(e).map(function (r) {
    return tr(r, t);
  });
}
function Ad(i, e) {
  if (!e.customMerge) return Ut;
  let t = e.customMerge(i);
  return typeof t == "function" ? t : Ut;
}
function Rd(i) {
  return Object.getOwnPropertySymbols
    ? Object.getOwnPropertySymbols(i).filter(function (e) {
        return i.propertyIsEnumerable(e);
      })
    : [];
}
function pa(i) {
  return Object.keys(i).concat(Rd(i));
}
function Cd(i, e, t) {
  let r = {};
  return (
    t.isMergeableObject(i) &&
      pa(i).forEach(function (s) {
        r[s] = tr(i[s], t);
      }),
    pa(e).forEach(function (s) {
      !t.isMergeableObject(e[s]) || !i[s] ? (r[s] = tr(e[s], t)) : (r[s] = Ad(s, t)(i[s], e[s], t));
    }),
    r
  );
}
function Ut(i, e, t) {
  ((t = t || {}), (t.arrayMerge = t.arrayMerge || wd), (t.isMergeableObject = t.isMergeableObject || _d));
  let r = Array.isArray(e),
    s = Array.isArray(i);
  return r === s ? (r ? t.arrayMerge(i, e, t) : Cd(i, e, t)) : tr(e, t);
}
Ut.all = function (e, t) {
  if (!Array.isArray(e)) throw new Error("first argument should be an array");
  return e.reduce(function (r, s) {
    return Ut(r, s, t);
  }, {});
};
const fa = (i) =>
  !!(
    i &&
    typeof i.hasAttributes == "function" &&
    typeof i.hasRelationships == "function" &&
    typeof i.hasViews == "function" &&
    typeof i.serialize == "function"
  );
class Dd {
  constructor(e) {
    if (((this.token = e), !e || !/^[a-z0-9\-\_]{16,}\.[a-z0-9\-\_]{16,}\.[a-z0-9\-\_]{16,}/i.test(e)))
      throw new Error("Invalid token.");
    const [t, r] = e.split("."),
      { exp: s, iss: n } = this._decode(r);
    if (((this.expiration = s * 1e3), this.isExpired)) throw new Error("Initialized with an expired token.");
    this.teamId = n;
    const { kid: a } = this._decode(t);
    this.keyId = a;
  }
  expiration;
  keyId;
  teamId;
  get isExpired() {
    return this.expiration < Date.now();
  }
  _decode(e) {
    return JSON.parse(rl(e));
  }
}
function Od(i = []) {
  const e = {};
  return (
    i.forEach((t) => {
      t.charAt(0) === "-" ? ((t = t.substr(1)), (e[t] = !1)) : (e[t] = !0);
    }),
    e
  );
}
const Md = (i) => typeof i != "function";
function Li(i) {
  return i === void 0 || Md(i) ? i : i();
}
function al(i) {
  return !!i && typeof i == "object" && !Array.isArray(i);
}
function qr(i) {
  return typeof i == "function";
}
function Lt(i) {
  return typeof i == "string";
}
function $(i, e) {
  return Lt(i) ? (e?.trim !== !1 ? i.trim() : i).length === 0 : e?.strict === !1;
}
function Ld(i) {
  return typeof i == "boolean";
}
function Nd(i) {
  return Ld(i)
    ? !i
    : function (...e) {
        return !i(...e);
      };
}
const ys = Nd($);
function ms(i, e) {
  const t = e.path.map((r, s) => (s === 0 ? e.encode(r) : `[${e.encode(r)}]`)).join("");
  return i === null ? t : `${t}=${e.encode(i)}`;
}
const Ud = {
    comma: function (e, t) {
      return ms(e.join(","), t);
    },
    repeat: function (e, t) {
      return e
        .map((r) => ms(String(r), t))
        .filter((r) => r.length > 0)
        .join("&");
    },
    bracket: function (e, t) {
      return e
        .map(function (r) {
          return t.next(r, { ...t, path: [...t.path, ""] });
        })
        .filter(ys)
        .join("&");
    },
    index: function (e, t) {
      return e
        .map(function (r, s) {
          return t.next(r, { ...t, path: [...t.path, String(s)] });
        })
        .filter(ys)
        .join("&");
    },
  },
  xd = {
    bracket: function (e, t) {
      return Object.keys(e)
        .sort(t.sort)
        .map(function (r) {
          return t.next(e[r], { ...t, path: t.path.concat(r) });
        })
        .filter(ys)
        .join("&");
    },
  },
  Fd = (i) => encodeURIComponent(String(i)),
  Kd = (i) => String(i);
function Bd(i, e) {
  return !!(
    (i === void 0 && e?.skipUndefined !== !1) ||
    (i === null && e?.skipNull !== !1) ||
    ($(i) && e?.skipEmptyString !== !1)
  );
}
function Vd(i, e) {
  if (!i) return "";
  let t = "";
  if ((e?.prefix === !0 ? (t = "?") : Lt(e?.prefix) && (t = e.prefix), Lt(i))) return t + i.replace(/^[?&]+/, "");
  const r = qr(e?.arrayFormat) ? e.arrayFormat : Ud[e?.arrayFormat ?? "comma"],
    s = qr(e?.objectFormat) ? e.objectFormat : xd[e?.objectFormat ?? "bracket"];
  function n(c, h) {
    return Bd(c, e) ? "" : al(c) ? s(c, h) : Array.isArray(c) ? r(c, h) : ms(c, h);
  }
  const a = e?.sort ?? ((...c) => 0);
  let o = Fd;
  qr(e?.encode) ? (o = e.encode) : e?.encode === !1 && (o = Kd);
  const l = s(i, { path: [], next: n, encode: o, sort: a });
  return l === "" ? "" : t + l;
}
function gr(i, e, t) {
  al(e) && ((t = e), (e = ""));
  const r = tl([i, e ?? ""]);
  let s = "?";
  r.endsWith("&") || r.endsWith("?") ? (s = "") : r.includes("?") && (s = "&");
  const n = t !== void 0 ? Vd(t, { prefix: s }) : "";
  return r + n;
}
function Hd(i, e) {
  if (i === void 0 && e === void 0) return !0;
  if (typeof i != typeof e || ((i = i), (e = e), i.byteLength !== e.byteLength)) return !1;
  for (let t = 0; t < i.byteLength; t++) if (i[t] !== e[t]) return !1;
  return !0;
}
function N(i) {
  const e = { version: i.toLowerCase() },
    t = i
      .toLowerCase()
      .split(".")
      .filter((a) => !!a);
  if (t.length <= 1 && !/^\d+$/.test(t[0])) return e;
  const r = parseInt(t[0], 10),
    s = parseInt(t[1], 10),
    n = parseInt(t[2], 10);
  return (Number.isNaN(r) || ((e.major = r), Number.isNaN(s) || (e.minor = s), Number.isNaN(n) || (e.patch = n)), e);
}
function jr(i, e, t) {
  const { userAgent: r } = e ?? {};
  if (typeof r != "string" || r.trim() === "") return t;
  for (const s of i) {
    const n = s.slice(0, -1),
      a = s[s.length - 1];
    let o = null;
    for (const l of n)
      if (((o = r.match(l)), o !== null)) {
        Object.assign(t, a(o, e, t));
        break;
      }
    if (o !== null) break;
  }
  return t;
}
function $d(i, e, t) {
  return (
    e in i ? Object.defineProperty(i, e, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : (i[e] = t), i
  );
}
function U(i) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] != null ? arguments[e] : {},
      r = Object.keys(t);
    (typeof Object.getOwnPropertySymbols == "function" &&
      (r = r.concat(
        Object.getOwnPropertySymbols(t).filter(function (s) {
          return Object.getOwnPropertyDescriptor(t, s).enumerable;
        }),
      )),
      r.forEach(function (s) {
        $d(i, s, t[s]);
      }));
  }
  return i;
}
function qd(i, e) {
  var t = Object.keys(i);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(i);
    t.push.apply(t, r);
  }
  return t;
}
function ya(i, e) {
  return (
    (e = e ?? {}),
    Object.getOwnPropertyDescriptors
      ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(e))
      : qd(Object(e)).forEach(function (t) {
          Object.defineProperty(i, t, Object.getOwnPropertyDescriptor(e, t));
        }),
    i
  );
}
const Wr = {
  browser: [
    [
      /^(itunes|music|tv)\/([\w.]+)\s/i,
      (i) =>
        ya(
          U(
            {
              name: "webview",
              variant: i[1]
                .trim()
                .toLowerCase()
                .replace(/(music|tv)/i, "$1.app"),
            },
            N(i[2]),
          ),
          { mobile: !1 },
        ),
    ],
    [
      /(?:(?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w.]+);)/i,
      (i) => U({ name: "webview", variant: "facebook", mobile: !0 }, N(i[1])),
    ],
    [
      /(instagram|snapchat)[/ ]([-\w.]+)/i,
      (i) => U({ name: "webview", variant: i[1].trim().toLowerCase(), mobile: !0 }, N(i[2])),
    ],
    [
      /musical_ly(?:.+app_?version\/|_)([\w.]+)/i,
      (i) => U({ name: "webview", variant: "tiktok", mobile: !0 }, N(i[1])),
    ],
    [/twitter/i, () => ({ name: "webview", variant: "twitter", mobile: !0 })],
    [/ wv\).+?(?:version|chrome)\/([\w.]+)/i, (i) => U({ name: "webview", mobile: !0 }, N(i[1]))],
    [/electron\/([\w.]+) safari/i, (i) => U({ name: "electron", mobile: !1 }, N(i[1]))],
    [
      /tesla\/(.*?(20\d\d\.([-\w.])+))/i,
      (i) => ya(U({ name: "other", variant: "tesla", mobile: !1 }, N(i[2])), { version: i[1] }),
    ],
    [
      /(samsung|huawei)browser\/([-\w.]+)/i,
      (i) =>
        U(
          {
            name: "other",
            variant: i[1]
              .trim()
              .toLowerCase()
              .replace(/browser/i, ""),
            mobile: !0,
          },
          N(i[2]),
        ),
    ],
    [/yabrowser\/([-\w.]+)/i, (i) => U({ name: "other", variant: "yandex", mobile: !1 }, N(i[1]))],
    [
      /(brave|flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|quark|qupzilla|falkon|rekonq|puffin|whale(?!.+naver)|qqbrowserlite|qq|duckduckgo)\/([-\w.]+)/i,
      (i, { userAgent: e }) =>
        U({ name: "other", variant: i[1].trim().toLowerCase(), mobile: /mobile/i.test(e) }, N(i[2].replace(/-/g, "."))),
    ],
    [
      /edg(e|ios|a)?\/([\w.]+)/i,
      (i) => {
        var e;
        return U(
          { name: "edge", mobile: /(edgios|edga)/i.test((e = i[1]) !== null && e !== void 0 ? e : "") },
          N(i[2]),
        );
      },
    ],
    [/trident.+rv[: ]([\w.]{1,9})\b.+like gecko/i, (i) => U({ name: "ie", mobile: !1 }, N(i[1]))],
    [
      /opr\/([\w.]+)/i,
      /opera mini\/([-\w.]+)/i,
      /opera [mobiletab]{3,6}\b.+version\/([-\w.]+)/i,
      /opera(?:.+version\/|[/ ]+)([\w.]+)/i,
      (i) => U({ name: "opera", mobile: /mobile/i.test(i[0]) }, N(i[1])),
    ],
    [/headlesschrome(?:\/([\w.]+)| )/i, (i) => U({ name: "chrome", variant: "headless", mobile: !1 }, N(i[1]))],
    [/\b(?:crmo|crios)\/([\w.]+)/i, (i) => U({ name: "chrome", mobile: !0 }, N(i[1]))],
    [
      /chrome(?: browser)?\/v?([\w.]+)( mobile)?/i,
      (i) => {
        var e;
        return U({ name: "chrome", mobile: /mobile/i.test((e = i[2]) !== null && e !== void 0 ? e : "") }, N(i[1]));
      },
    ],
    [/\bfocus\/([\w.]+)/i, (i) => U({ name: "firefox", variant: "focus", mobile: !0 }, N(i[1]))],
    [
      /fxios\/([\w.-]+)/i,
      /(?:mobile|tablet);.*(?:firefox)\/([\w.-]+)/i,
      (i) => U({ name: "firefox", mobile: !0 }, N(i[1])),
    ],
    [
      /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror|klar)[/ ]?([\w.+]+)/i,
      (i) => U({ name: "firefox", variant: i[1].trim().toLowerCase(), mobile: !1 }, N(i[2])),
    ],
    [
      /(?:firefox)\/([\w.]+)/i,
      /(?:mozilla)\/([\w.]+) .+rv:.+gecko\/\d+/i,
      (i) => U({ name: "firefox", mobile: !1 }, N(i[1])),
    ],
    [
      /version\/([\w.,]+) .*mobile(?:\/\w+ | ?)safari/i,
      /version\/([\w.,]+) .*(safari)/i,
      /webkit.+?(?:mobile ?safari|safari)(?:\/([\w.]+))/i,
      (i) => U({ name: "safari", mobile: /mobile/i.test(i[0]) }, N(i[1])),
    ],
  ],
  engine: [
    [/webkit\/(?:537\.36).+chrome\/(?!27)([\w.]+)/i, (i) => U({ name: "blink" }, N(i[1]))],
    [/windows.+ edge\/([\w.]+)/i, (i) => U({ name: "blink" }, N(i[1]))],
    [/presto\/([\w.]+)/i, (i) => U({ name: "presto" }, N(i[2]))],
    [/trident\/([\w.]+)/i, (i) => U({ name: "trident" }, N(i[1]))],
    [/gecko\/([\w.]+)/i, (i) => U({ name: "gecko" }, N(i[1]))],
    [/(khtml|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w.]+)/i, (i) => U({ name: "other" }, N(i[2]))],
    [/webkit\/([\w.]+)/i, (i) => U({ name: "webkit" }, N(i[1]))],
  ],
  os: [
    [
      /microsoft windows (vista|xp)/i,
      /windows nt 6\.2; (arm)/i,
      /windows (?:phone(?: os)?|mobile)[/ ]?([\d.\w ]*)/i,
      /windows[/ ]?([ntce\d. ]+\w)(?!.+xbox)/i,
      /(?:win(?=3|9|n)|win 9x )([nt\d.]+)/i,
      (i) => U({ name: "windows" }, N(i[1])),
    ],
    [
      /ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i,
      /(?:ios;fbsv\/|iphone.+ios[/ ])([\d.]+)/i,
      (i) => U({ name: "ios" }, N(i[1].replace(/_/g, "."))),
    ],
    [/mac(?:intosh;?)? os x ?([\d._]+)/i, (i) => U({ name: "macos" }, N(i[1].replace(/_/g, ".")))],
    [/cros [\w]+(?:\)| ([\w.]+)\b)/i, (i) => U({ name: "chromeos" }, N(i[1]))],
    [
      /(?:android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-/ ]?([\w.]*)/i,
      /droid ([\w.]+|[\d+])\b.+(android[- ]x86|harmonyos)/i,
      (i) => U({ name: "android" }, N(i[1])),
    ],
    [/linux/i, () => ({ name: "linux" })],
  ],
};
function jd(i, e) {
  let t = i;
  for (const r of e) t = r(t);
  return t;
}
function Wd(i, e) {
  var t;
  const r = {
    navigator: i,
    ua: (t = i?.userAgent) !== null && t !== void 0 ? t : "",
    extensions: [],
    browser: jr(Wr.browser, i, { name: "unknown", mobile: !1 }),
    engine: jr(Wr.engine, i, { name: "unknown" }),
    os: jr(Wr.os, i, { name: "unknown" }),
  };
  var s;
  return jd(r, (s = e?.extensions) !== null && s !== void 0 ? s : []);
}
function Gd(i, e, t) {
  return (
    e in i ? Object.defineProperty(i, e, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : (i[e] = t), i
  );
}
function Ni(i) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] != null ? arguments[e] : {},
      r = Object.keys(t);
    (typeof Object.getOwnPropertySymbols == "function" &&
      (r = r.concat(
        Object.getOwnPropertySymbols(t).filter(function (s) {
          return Object.getOwnPropertyDescriptor(t, s).enumerable;
        }),
      )),
      r.forEach(function (s) {
        Gd(i, s, t[s]);
      }));
  }
  return i;
}
function Yd(i, e) {
  var t = Object.keys(i);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(i);
    t.push.apply(t, r);
  }
  return t;
}
function Ui(i, e) {
  return (
    (e = e ?? {}),
    Object.getOwnPropertyDescriptors
      ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(e))
      : Yd(Object(e)).forEach(function (t) {
          Object.defineProperty(i, t, Object.getOwnPropertyDescriptor(e, t));
        }),
    i
  );
}
function zd(i) {
  let e = i.os.name;
  const t = i.os.name === "android";
  let r = i.os.name === "macos",
    s = i.os.name === "ios";
  var n;
  const a =
    e === "ipados" ||
    (s && /ipad/i.test(i.ua)) ||
    (r && ((n = i.navigator.maxTouchPoints) !== null && n !== void 0 ? n : 0) >= 2);
  a && ((e = "ipados"), (s = !1), (r = !1));
  const o = Ui(Ni({}, i.browser), {
      isUnknown: i.browser.name === "unknown",
      isSafari: i.browser.name === "safari",
      isChrome: i.browser.name === "chrome",
      isFirefox: i.browser.name === "firefox",
      isEdge: i.browser.name === "edge",
      isWebView: i.browser.name === "webview",
      isOther: i.browser.name === "other",
      isMobile: i.browser.mobile || s || a || t || !1,
    }),
    l = Ui(Ni({}, i.engine), {
      isUnknown: i.engine.name === "unknown",
      isWebKit: i.engine.name === "webkit",
      isBlink: i.engine.name === "blink",
      isGecko: i.engine.name === "gecko",
    }),
    c = Ui(Ni({}, i.os), {
      name: e,
      isUnknown: i.os.name === "unknown",
      isLinux: i.os.name === "linux",
      isWindows: i.os.name === "windows",
      isMacOS: r,
      isAndroid: t,
      isIOS: s,
      isIPadOS: a,
    });
  return Ui(Ni({}, i), { extensions: [...i.extensions, "flags"], browser: o, os: c, engine: l });
}
let Gr;
function vt() {
  if (Gr === void 0) {
    let i = function (e) {
      return e && e.Math === Math && e;
    };
    Gr =
      i(typeof globalThis == "object" && globalThis) ||
      i(typeof window == "object" && window) ||
      (function () {
        return this;
      })() ||
      Function("return this")();
  }
  return Gr;
}
function ma(i, e, t, r, s, n, a) {
  try {
    var o = i[n](a),
      l = o.value;
  } catch (c) {
    t(c);
    return;
  }
  o.done ? e(l) : Promise.resolve(l).then(r, s);
}
function Qd(i) {
  return function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, s) {
      var n = i.apply(e, t);
      function a(l) {
        ma(n, r, s, a, o, "next", l);
      }
      function o(l) {
        ma(n, r, s, a, o, "throw", l);
      }
      a(void 0);
    });
  };
}
function Xd() {
  return gs.apply(this, arguments);
}
function gs() {
  return (
    (gs = Qd(function* () {
      return vt().navigator !== void 0;
    })),
    gs.apply(this, arguments)
  );
}
function ga(i, e, t, r, s, n, a) {
  try {
    var o = i[n](a),
      l = o.value;
  } catch (c) {
    t(c);
    return;
  }
  o.done ? e(l) : Promise.resolve(l).then(r, s);
}
function Jd(i) {
  return function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, s) {
      var n = i.apply(e, t);
      function a(l) {
        ga(n, r, s, a, o, "next", l);
      }
      function o(l) {
        ga(n, r, s, a, o, "throw", l);
      }
      a(void 0);
    });
  };
}
function hn() {
  return vs.apply(this, arguments);
}
function vs() {
  return (
    (vs = Jd(function* () {
      var i, e;
      return (
        ((e = vt().process) === null || e === void 0 || (i = e.versions) === null || i === void 0 ? void 0 : i.node) !==
        void 0
      );
    })),
    vs.apply(this, arguments)
  );
}
function va(i, e, t, r, s, n, a) {
  try {
    var o = i[n](a),
      l = o.value;
  } catch (c) {
    t(c);
    return;
  }
  o.done ? e(l) : Promise.resolve(l).then(r, s);
}
function vr(i) {
  return function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, s) {
      var n = i.apply(e, t);
      function a(l) {
        va(n, r, s, a, o, "next", l);
      }
      function o(l) {
        va(n, r, s, a, o, "throw", l);
      }
      a(void 0);
    });
  };
}
function Zd(i, e, t) {
  return (
    e in i ? Object.defineProperty(i, e, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : (i[e] = t), i
  );
}
function eh(i) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] != null ? arguments[e] : {},
      r = Object.keys(t);
    (typeof Object.getOwnPropertySymbols == "function" &&
      (r = r.concat(
        Object.getOwnPropertySymbols(t).filter(function (s) {
          return Object.getOwnPropertyDescriptor(t, s).enumerable;
        }),
      )),
      r.forEach(function (s) {
        Zd(i, s, t[s]);
      }));
  }
  return i;
}
const Y = {
    playready: "com.microsoft.playready",
    widevine: "com.widevine.alpha",
    clearkey: "org.w3.clearkey",
    fairplay: "com.apple.fps",
  },
  ba = { fairplay_legacy: "com.apple.fps.1_0", playready_legacy: "com.microsoft.playready" };
function ol() {
  return bs.apply(this, arguments);
}
function bs() {
  return (
    (bs = vr(function* () {
      var i;
      const e = vt();
      return (
        ((i = e.navigator) === null || i === void 0 ? void 0 : i.requestMediaKeySystemAccess) !== void 0 &&
        e.MediaKeys !== void 0 &&
        e.MediaKeySystemAccess !== void 0
      );
    })),
    bs.apply(this, arguments)
  );
}
function th(i) {
  return _s.apply(this, arguments);
}
function _s() {
  return (
    (_s = vr(function* (i) {
      var e, t, r;
      const s = (r = i?.contentType) !== null && r !== void 0 ? r : 'video/mp4; codecs="avc1.42E01E"',
        n = [],
        a = vt();
      return (
        typeof ((e = a.WebKitMediaKeys) === null || e === void 0 ? void 0 : e.isTypeSupported) == "function" &&
          a.WebKitMediaKeys.isTypeSupported(ba.fairplay_legacy, s) === !0 &&
          n.push("fairplay_legacy"),
        typeof ((t = a.MSMediaKeys) === null || t === void 0 ? void 0 : t.isTypeSupported) == "function" &&
          a.MSMediaKeys.isTypeSupported(ba.playready_legacy, s) === !0 &&
          n.push("playready_legacy"),
        n
      );
    })),
    _s.apply(this, arguments)
  );
}
function ih(i, e) {
  return Ts.apply(this, arguments);
}
function Ts() {
  return (
    (Ts = vr(function* (i, e) {
      const t = eh({ initDataTypes: ["keyids", "cenc"] }, e);
      if (t.audioCapabilities === void 0 && t.videoCapabilities === void 0)
        throw new Error("Configuration should at least include a audioCapabilities or videoCapabilities key");
      const r = i.indexOf(".") !== -1 ? i : Y[i];
      if (r === void 0) return !1;
      var s, n;
      const a = [
        ...((s = t.audioCapabilities) !== null && s !== void 0 ? s : []),
        ...((n = t.videoCapabilities) !== null && n !== void 0 ? n : []),
      ].map(({ contentType: c }) => c);
      try {
        const h = (yield navigator.requestMediaKeySystemAccess(r, [t])).getConfiguration();
        var o, l;
        const g = [
          ...((o = h.audioCapabilities) !== null && o !== void 0 ? o : []),
          ...((l = h.videoCapabilities) !== null && l !== void 0 ? l : []),
        ].map(({ contentType: m }) => m);
        return a.every((m) => g.includes(m));
      } catch (c) {
        if (c instanceof DOMException && (c.name === "NotSupportedError" || c.name === "SecurityError")) return !1;
        throw c;
      }
    })),
    Ts.apply(this, arguments)
  );
}
function rh(i) {
  return Es.apply(this, arguments);
}
function Es() {
  return (
    (Es = vr(function* (i) {
      const e = [];
      if ((yield hn()) || !(yield ol())) return e;
      function t(n) {
        return typeof n == "string" ? { contentType: n } : n;
      }
      const r = i?.videoCapability !== void 0 ? [t(i.videoCapability)] : [t('video/mp4; codecs="avc1.42E01E"')],
        s = i?.audioCapability !== void 0 ? [t(i.audioCapability)] : [];
      for (const [n, a] of Object.entries(Y))
        (yield ih(a, { videoCapabilities: r, audioCapabilities: s })) && e.push(n);
      return e;
    })),
    Es.apply(this, arguments)
  );
}
function _a(i, e, t, r, s, n, a) {
  try {
    var o = i[n](a),
      l = o.value;
  } catch (c) {
    t(c);
    return;
  }
  o.done ? e(l) : Promise.resolve(l).then(r, s);
}
function sh(i) {
  return function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, s) {
      var n = i.apply(e, t);
      function a(l) {
        _a(n, r, s, a, o, "next", l);
      }
      function o(l) {
        _a(n, r, s, a, o, "throw", l);
      }
      a(void 0);
    });
  };
}
function nh() {
  return ks.apply(this, arguments);
}
function ks() {
  return (
    (ks = sh(function* () {
      var i, e, t, r;
      const s = vt(),
        n = s.ManagedMediaSource !== void 0,
        a =
          typeof ((e = s.ManagedSourceBuffer) === null || e === void 0 || (i = e.prototype) === null || i === void 0
            ? void 0
            : i.appendBuffer) == "function" &&
          typeof ((r = s.ManagedSourceBuffer) === null || r === void 0 || (t = r.prototype) === null || t === void 0
            ? void 0
            : t.remove) == "function";
      return n && a;
    })),
    ks.apply(this, arguments)
  );
}
function Ta(i, e, t, r, s, n, a) {
  try {
    var o = i[n](a),
      l = o.value;
  } catch (c) {
    t(c);
    return;
  }
  o.done ? e(l) : Promise.resolve(l).then(r, s);
}
function ah(i) {
  return function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, s) {
      var n = i.apply(e, t);
      function a(l) {
        Ta(n, r, s, a, o, "next", l);
      }
      function o(l) {
        Ta(n, r, s, a, o, "throw", l);
      }
      a(void 0);
    });
  };
}
function oh() {
  return Ss.apply(this, arguments);
}
function Ss() {
  return (
    (Ss = ah(function* () {
      return vt().MediaSource !== void 0 && vt().SourceBuffer !== void 0;
    })),
    Ss.apply(this, arguments)
  );
}
function Ea(i, e, t, r, s, n, a) {
  try {
    var o = i[n](a),
      l = o.value;
  } catch (c) {
    t(c);
    return;
  }
  o.done ? e(l) : Promise.resolve(l).then(r, s);
}
function lh(i) {
  return function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, s) {
      var n = i.apply(e, t);
      function a(l) {
        Ea(n, r, s, a, o, "next", l);
      }
      function o(l) {
        Ea(n, r, s, a, o, "throw", l);
      }
      a(void 0);
    });
  };
}
function ll() {
  return Ps.apply(this, arguments);
}
function Ps() {
  return (
    (Ps = lh(function* () {
      var i;
      if (yield hn()) return !1;
      const e = document.createElement("video");
      return (
        (e?.webkitSupportsPresentationMode !== void 0 && typeof e?.webkitSetPresentationMode == "function") ||
        ((i = document) === null || i === void 0 ? void 0 : i.pictureInPictureEnabled) !== void 0
      );
    })),
    Ps.apply(this, arguments)
  );
}
async function ch() {
  const e = globalThis?.window?.navigator ?? { userAgent: "", maxTouchPoints: 0 },
    t = await Xd(),
    r = await hn(),
    s = await rh(),
    n = await th();
  let a;
  return (
    s.includes("fairplay") && (a = "fairplay"),
    s.includes("playready") && (a = "playready"),
    s.includes("widevine") && (a = "widevine"),
    {
      userAgent: await Wd(e, { extensions: [zd] }),
      isBrowserEnvironment: t,
      isNodeEnvironment: r,
      isPictureInPictureSupported: await ll(),
      isMMSSupported: await nh(),
      isMSESupported: await oh(),
      isEMESupported: await ol(),
      isDRMAvailable: a !== void 0,
      availableKeySystems: s,
      preferredKeySystem: a,
      hasWebKitMediaKeysSupport: n.includes("fairplay_legacy"),
      hasMSMediaKeysSupport: n.includes("playready_legacy"),
    }
  );
}
class uh {
  configured = !1;
  config;
  get isConfigured() {
    return this.configured;
  }
  get userAgent() {
    return this.config.userAgent;
  }
  get ua() {
    return this.userAgent.ua;
  }
  get isNodeEnvironment() {
    return this.config.isNodeEnvironment;
  }
  get isBrowserEnvironment() {
    return this.config.isBrowserEnvironment;
  }
  get isPictureInPictureSupported() {
    return this.config.isPictureInPictureSupported;
  }
  get isMMSSupported() {
    return this.config.isMMSSupported;
  }
  get isMSESupported() {
    return this.config.isMSESupported;
  }
  get isEMESupported() {
    return this.config.isEMESupported;
  }
  get isDRMAvailable() {
    return this.config.isDRMAvailable;
  }
  get availableKeySystems() {
    return this.config.availableKeySystems;
  }
  get preferredKeySystem() {
    return this.config.preferredKeySystem;
  }
  get hasWebKitMediaKeysSupport() {
    return this.config.hasWebKitMediaKeysSupport;
  }
  get hasMSMediaKeysSupport() {
    return this.config.hasMSMediaKeysSupport;
  }
  get browser() {
    return this.userAgent.browser;
  }
  get engine() {
    return this.userAgent.engine;
  }
  get os() {
    return this.userAgent.os;
  }
  get isMobile() {
    return this.browser.isMobile;
  }
  static async detect() {
    return new this(await ch());
  }
  constructor(e) {
    ((this.config = e), (this.configured = !0));
  }
  configure(e) {
    for (const [t, r] of Object.entries(e)) this.config[t] = r;
    this.configured = !0;
  }
}
const dh = (i) => i.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (e, t) => t.toUpperCase()),
  ai = {};
function pn(i, e) {
  const t = dh(i);
  if (Me(ai, t)) {
    const s = ai[t];
    if (e !== s.constructor)
      throw new Error(`DevFlag ${i} was already registered with a different type (${s.constructor.name})`);
    return s;
  }
  const r = new e(i);
  return (
    Object.defineProperty(ai, t, {
      configurable: !0,
      enumerable: !0,
      get: function () {
        return r;
      },
      set: function (s) {
        r.set(s);
      },
    }),
    r
  );
}
class fn {
  key;
  constructor(e) {
    if (typeof e != "string" || e.trim() === "") throw new Error("DevFlag requires a non-empty string key");
    this.key = e;
  }
  get value() {
    return this.get();
  }
  get configured() {
    return this.value !== void 0;
  }
  read() {
    const e = ge()?.getItem(this.key) ?? null;
    return e !== null ? e : void 0;
  }
  write(e) {
    ge()?.setItem(this.key, e);
  }
  clear() {
    ge()?.removeItem(this.key);
  }
}
class yn extends fn {
  static register(e) {
    return pn(e, this);
  }
  static get(e) {
    return this.register(e).get();
  }
  static set(e, t) {
    this.register(e).set(t);
  }
  get() {
    return this.read();
  }
  set(e) {
    (typeof e != "string" && console.warn("Value for StringDevFlag should be a string"), this.write(e));
  }
}
class ke extends fn {
  static register(e) {
    return pn(e, this);
  }
  static get(e) {
    return this.register(e).get();
  }
  static set(e, t) {
    this.register(e).set(t);
  }
  get() {
    const e = this.read();
    if (e !== void 0) return e === "1" || e.toLowerCase() === "true";
  }
  set(e) {
    if (typeof e != "boolean") {
      console.warn("Value for BooleanDevFlag should be a boolean");
      return;
    }
    this.write(e === !0 ? "1" : "0");
  }
  get enabled() {
    return this.get() === !0;
  }
  enable() {
    this.set(!0);
  }
  disable() {
    this.set(!1);
  }
  toggle() {
    this.set(!this.get());
  }
}
class br extends fn {
  static register(e) {
    return pn(e, this);
  }
  static get(e) {
    return this.register(e).get();
  }
  static set(e, t) {
    this.register(e).set(t);
  }
  get() {
    const e = this.read();
    if (e !== void 0)
      try {
        return JSON.parse(e);
      } catch {
        return;
      }
  }
  set(e) {
    this.write(JSON.stringify(e));
  }
  prop(e) {
    if (this.value !== void 0) return this.value[e];
  }
}
function hh(i) {
  return typeof i == "number" && !Number.isNaN(i);
}
function ph(i, e) {
  const t = {};
  for (const r of e) r in i && i[r] !== void 0 && (t[r] = i[r]);
  return t;
}
class fh {
  static async create(e) {
    return new this(e);
  }
  configured = !1;
  fetchFunction = globalThis?.fetch !== void 0 ? fetch.bind(globalThis) : void 0;
  get fetch() {
    if (this.fetchFunction === void 0) throw new p(p.Reason.INTERNAL_ERROR, "Could not find fetch implementation");
    return this.fetchFunction;
  }
  get isConfigured() {
    return this.configured;
  }
  constructor(e) {
    this.configure(e ?? {});
  }
  configure(e) {
    (e?.fetchFunction !== void 0 && (this.fetchFunction = e.fetchFunction), (this.configured = !0));
  }
  buildURL(e, t, r) {
    return new URL(gr(e, t, r));
  }
  buildHeaders(...e) {
    return ni(e).reduce(function (t, r) {
      let s;
      return (
        r instanceof Headers || r instanceof Map ? (s = Array.from(r.entries())) : (s = Object.entries(r)),
        s.map(([n, a]) => {
          a === void 0 ? t.delete(n) : t.set(n, a);
        }),
        t
      );
    }, new Headers());
  }
  buildRequest(e, t) {
    return new Request(new URL(e), t);
  }
  async fetchText(e) {
    let t;
    try {
      t = await this.fetch(e);
    } catch {
      const s = e instanceof Request ? e.url : String(e);
      throw new p(p.Reason.NETWORK_ERROR, `Unable to complete request for ${s}`);
    }
    try {
      return await t.text();
    } catch {
      const s = e instanceof Request ? e.url : String(e);
      throw new p(p.Reason.REQUEST_ERROR, `Unable to read body as text for ${s}`);
    }
  }
  async fetchJSON(e) {
    let t;
    try {
      t = await this.fetch(e);
    } catch {
      const s = e instanceof Request ? e.url : String(e);
      throw new p(p.Reason.NETWORK_ERROR, `Unable to complete request for ${s}`);
    }
    try {
      return await t.json();
    } catch {
      const s = e instanceof Request ? e.url : String(e);
      throw new p(p.Reason.REQUEST_ERROR, `Unable to read body as JSON for ${s}`);
    }
  }
  async fetchArrayBuffer(e) {
    let t;
    try {
      t = await this.fetch(e);
    } catch {
      const s = e instanceof Request ? e.url : String(e);
      throw new p(p.Reason.NETWORK_ERROR, `Unable to complete request for ${s}`);
    }
    try {
      return await t.arrayBuffer();
    } catch {
      const s = e instanceof Request ? e.url : String(e);
      throw new p(p.Reason.REQUEST_ERROR, `Unable to read body as ArrayBuffer for ${s}`);
    }
  }
}
const Yr = new Map();
function pi(i) {
  if (Yr.has(i)) return Yr.get(i);
  let e = si(i);
  return (e.endsWith("s") && (e = e.slice(0, -1)), Yr.set(i, e), e);
}
const ct =
    (i = 100, e) =>
    (t, r, s) => {
      const n = s.value,
        a = yh(n, i, e);
      s.value = a;
    },
  yh = (i, e = 250, t = { isImmediate: !1 }) => {
    let r, s;
    function n(l) {
      return l?.resolve(t.cancelledValue);
    }
    const a = () => {
        r && (r.resolved || (n(r), r.timeoutId && clearTimeout(r.timeoutId)), (r = void 0));
      },
      o = (l, c, h, g) => {
        i.apply(l, g)
          .then((m) => {
            (c(m), r && (r.resolved = !0));
          })
          .catch(h);
      };
    return t.isImmediate
      ? function (...l) {
          const c = Date.now(),
            h = this;
          return (
            s && c >= s && a(),
            (s = Date.now() + e),
            r
              ? n(Promise)
              : new Promise((g, m) => {
                  ((r = { resolve: g, reject: m }), o(h, g, m, l));
                })
          );
        }
      : function (...l) {
          const c = this;
          return (
            r && a(),
            new Promise(function (h, g) {
              const m = setTimeout(o.bind(void 0, c, h, g, l), e);
              r = { resolve: h, reject: g, timeoutId: m };
            })
          );
        };
  };
function cl(i, e = {}) {
  const t = "Deprecation Warning: ",
    r = e.message ?? `${i} has been deprecated`,
    s = [];
  (e.since && s.push(`since: ${e.since}`),
    e.until && s.push(`until: ${e.until}`),
    console.warn(t + r + (s.length > 0 ? ` (${s.join(", ")})` : "")));
}
const Is = {},
  mh = (i) => {
    let e = Is[i];
    return (e || ((e = Promise.resolve()), (Is[i] = e)), e);
  },
  _r = (i) => {
    let e = Promise.resolve();
    return (t, r, s) => {
      const n = s.value;
      return (
        (s.value = async function (...a) {
          return (i && (e = mh(i)), (e = e.catch(() => {}).then(() => n.apply(this, a))), i && (Is[i] = e), e);
        }),
        s
      );
    };
  };
var De = ((i) => ((i[(i.STANDARD = 64)] = "STANDARD"), (i[(i.HIGH = 256)] = "HIGH"), i))(De || {}),
  S = ((i) => (
    (i.apiStorefrontChanged = "apiStorefrontChanged"),
    (i.hlsLevelUpdated = "hlsLevelUpdated"),
    (i.hlsLevelLoaded = "player.hls.levelLoaded"),
    (i.mediaContentComplete = "mediaContentComplete"),
    (i.playbackPause = "playbackPause"),
    (i.playbackPlay = "playbackPlay"),
    (i.playbackScrub = "playbackScrub"),
    (i.playbackSeek = "playbackSeek"),
    (i.playbackSkip = "playbackSkip"),
    (i.playbackStop = "playbackStop"),
    (i.lyricsPlay = "lyricsPlay"),
    (i.lyricsStop = "lyricsStop"),
    (i.lyricsUpdate = "lyricsUpdate"),
    (i.playerActivate = "playerActivate"),
    (i.playerExit = "playerExit"),
    (i.queueModified = "queueModified"),
    (i.userActivityIntent = "userActivityIntent"),
    (i.applicationActivityIntent = "applicationActivityIntent"),
    (i.timedMetadata = "timedMetadata"),
    i
  ))(S || {}),
  yt = ((i) => (
    (i.MUSICKIT = "music_kit-integration"),
    (i.OTHER = "other"),
    (i.MINI = "mini"),
    (i.SONG = "song"),
    (i.ALBUM = "album"),
    (i.ALBUM_CLASSICAL = "album-classical"),
    (i.ARTIST = "artist"),
    (i.COMPILATION = "compilation"),
    (i.COMPILATION_CLASSICAL = "compilation-classical"),
    (i.PLAYLIST = "playlist"),
    (i.PLAYLIST_CLASSICAL = "playlist-classical"),
    (i.RADIO = "radio"),
    (i.SEARCH = "search"),
    (i.STATION = "station"),
    i
  ))(yt || {}),
  gh = ((i) => (
    (i[(i.UNKNOWN = 0)] = "UNKNOWN"),
    (i[(i.RADIO = 1)] = "RADIO"),
    (i[(i.PLAYLIST = 2)] = "PLAYLIST"),
    (i[(i.ALBUM = 3)] = "ALBUM"),
    (i[(i.ARTIST = 4)] = "ARTIST"),
    i
  ))(gh || {}),
  I = ((i) => (
    (i[(i.NOT_APPLICABLE = 0)] = "NOT_APPLICABLE"),
    (i[(i.OTHER = 1)] = "OTHER"),
    (i[(i.TRACK_SKIPPED_FORWARDS = 2)] = "TRACK_SKIPPED_FORWARDS"),
    (i[(i.PLAYBACK_MANUALLY_PAUSED = 3)] = "PLAYBACK_MANUALLY_PAUSED"),
    (i[(i.PLAYBACK_SUSPENDED = 4)] = "PLAYBACK_SUSPENDED"),
    (i[(i.MANUALLY_SELECTED_PLAYBACK_OF_A_DIFF_ITEM = 5)] = "MANUALLY_SELECTED_PLAYBACK_OF_A_DIFF_ITEM"),
    (i[(i.PLAYBACK_PAUSED_DUE_TO_INACTIVITY = 6)] = "PLAYBACK_PAUSED_DUE_TO_INACTIVITY"),
    (i[(i.NATURAL_END_OF_TRACK = 7)] = "NATURAL_END_OF_TRACK"),
    (i[(i.PLAYBACK_STOPPED_DUE_TO_SESSION_TIMEOUT = 8)] = "PLAYBACK_STOPPED_DUE_TO_SESSION_TIMEOUT"),
    (i[(i.TRACK_BANNED = 9)] = "TRACK_BANNED"),
    (i[(i.FAILED_TO_LOAD = 10)] = "FAILED_TO_LOAD"),
    (i[(i.PAUSED_ON_TIMEOUT = 11)] = "PAUSED_ON_TIMEOUT"),
    (i[(i.SCRUB_BEGIN = 12)] = "SCRUB_BEGIN"),
    (i[(i.SCRUB_END = 13)] = "SCRUB_END"),
    (i[(i.TRACK_SKIPPED_BACKWARDS = 14)] = "TRACK_SKIPPED_BACKWARDS"),
    (i[(i.NOT_SUPPORTED_BY_CLIENT = 15)] = "NOT_SUPPORTED_BY_CLIENT"),
    (i[(i.QUICK_PLAY = 16)] = "QUICK_PLAY"),
    (i[(i.EXITED_APPLICATION = 17)] = "EXITED_APPLICATION"),
    i
  ))(I || {}),
  je = ((i) => (
    (i[(i.Manual = 0)] = "Manual"),
    (i[(i.Interval = 1)] = "Interval"),
    (i[(i.SkipIntro = 2)] = "SkipIntro"),
    (i[(i.Automatic = 3)] = "Automatic"),
    (i[(i.SkipToLiveManual = 4)] = "SkipToLiveManual"),
    (i[(i.SkipToLiveAutomatic = 5)] = "SkipToLiveAutomatic"),
    i
  ))(je || {});
const vh = { NEXT_ITEM: "NEXT" };
var bh = ((i) => (
    (i[(i.REPEAT_UNKNOWN = 0)] = "REPEAT_UNKNOWN"),
    (i[(i.REPEAT_OFF = 1)] = "REPEAT_OFF"),
    (i[(i.REPEAT_ONE = 2)] = "REPEAT_ONE"),
    (i[(i.REPEAT_ALL = 3)] = "REPEAT_ALL"),
    i
  ))(bh || {}),
  _h = ((i) => (
    (i[(i.SHUFFLE_UNKNOWN = 0)] = "SHUFFLE_UNKNOWN"),
    (i[(i.SHUFFLE_OFF = 1)] = "SHUFFLE_OFF"),
    (i[(i.SHUFFLE_ON = 2)] = "SHUFFLE_ON"),
    i
  ))(_h || {}),
  Th = ((i) => (
    (i[(i.AUTO_UNKNOWN = 0)] = "AUTO_UNKNOWN"),
    (i[(i.AUTO_OFF = 1)] = "AUTO_OFF"),
    (i[(i.AUTO_ON = 2)] = "AUTO_ON"),
    (i[(i.AUTO_ON_CONTENT_UNSUPPORTED = 3)] = "AUTO_ON_CONTENT_UNSUPPORTED"),
    i
  ))(Th || {}),
  Eh = ((i) => ((i[(i.NOT_SPECIFIED = 0)] = "NOT_SPECIFIED"), (i[(i.CONTAINER_CHANGED = 1)] = "CONTAINER_CHANGED"), i))(
    Eh || {},
  ),
  Oe = ((i) => (
    (i[(i.PLAY_END = 0)] = "PLAY_END"),
    (i[(i.PLAY_START = 1)] = "PLAY_START"),
    (i[(i.LYRIC_DISPLAY = 2)] = "LYRIC_DISPLAY"),
    i
  ))(Oe || {}),
  ul = ((i) => (
    (i[(i.INVALID = 0)] = "INVALID"),
    (i[(i.ITUNES_STORE_CONTENT = 1)] = "ITUNES_STORE_CONTENT"),
    (i[(i.NON_SONG_CLIP = 2)] = "NON_SONG_CLIP"),
    (i[(i.AD = 3)] = "AD"),
    (i[(i.STREAM = 4)] = "STREAM"),
    (i[(i.AUDIO_AD = 5)] = "AUDIO_AD"),
    (i[(i.VIDEO_AD = 6)] = "VIDEO_AD"),
    (i[(i.TIMED_METADATA_PING = 7)] = "TIMED_METADATA_PING"),
    (i[(i.ARTIST_UPLOADED_CONTENT = 8)] = "ARTIST_UPLOADED_CONTENT"),
    (i[(i.AGGREGATE_NON_CATALOG_PLAY_TIME = 9)] = "AGGREGATE_NON_CATALOG_PLAY_TIME"),
    (i[(i.ORIGINAL_CONTENT_MOVIES = 10)] = "ORIGINAL_CONTENT_MOVIES"),
    (i[(i.ORIGINAL_CONTENT_SHOWS = 11)] = "ORIGINAL_CONTENT_SHOWS"),
    i
  ))(ul || {}),
  dl = ((i) => ((i[(i.AUDIO = 0)] = "AUDIO"), (i[(i.VIDEO = 1)] = "VIDEO"), i))(dl || {}),
  kh = ((i) => ((i[(i.AUTO = 0)] = "AUTO"), (i[(i.MANUAL = 1)] = "MANUAL"), i))(kh || {}),
  ws = ((i) => (
    (i[(i.ORIGINATING_DEVICE = 0)] = "ORIGINATING_DEVICE"),
    (i[(i.PAIRED_WATCH = 1)] = "PAIRED_WATCH"),
    (i[(i.SONOS = 2)] = "SONOS"),
    (i[(i.CAR_PLAY = 3)] = "CAR_PLAY"),
    (i[(i.WEB_AUC = 4)] = "WEB_AUC"),
    (i[(i.TWITTER_AUC = 5)] = "TWITTER_AUC"),
    (i[(i.MUSIC_SDK = 6)] = "MUSIC_SDK"),
    (i[(i.ATV_REMOTE = 7)] = "ATV_REMOTE"),
    (i[(i.WEBPLAYER = 8)] = "WEBPLAYER"),
    (i[(i.WHOLE_HOUSE_AUDIO = 9)] = "WHOLE_HOUSE_AUDIO"),
    (i[(i.MUSICKIT = 10)] = "MUSICKIT"),
    (i[(i.VW = 11)] = "VW"),
    (i[(i.UNKNOWN_SOURCE_TYPE = 12)] = "UNKNOWN_SOURCE_TYPE"),
    (i[(i.AMAZON = 13)] = "AMAZON"),
    (i[(i.PORSCHE = 14)] = "PORSCHE"),
    (i[(i.CHROMECAST = 15)] = "CHROMECAST"),
    (i[(i.WEB_APP = 16)] = "WEB_APP"),
    (i[(i.MERCEDES_BENZ = 17)] = "MERCEDES_BENZ"),
    (i[(i.THIRD_PARTY_TV = 18)] = "THIRD_PARTY_TV"),
    (i[(i.SEAT = 19)] = "SEAT"),
    (i[(i.CUPRA = 20)] = "CUPRA"),
    i
  ))(ws || {}),
  Sh = ((i) => ((i[(i.EPISODE = 1)] = "EPISODE"), (i[(i.SHOUTCAST = 2)] = "SHOUTCAST"), i))(Sh || {});
const mn = "/",
  te = { CRITICAL: 50, ERROR: 40, WARNING: 30, NOTICE: 20, INFO: 10, DEBUG: 2, TRACE: 1, NONE: 0 };
function Ph(i) {
  return typeof i != "string" ? !1 : te[i.toUpperCase()] !== void 0;
}
function Ih(i) {
  return typeof i != "number" ? !1 : Object.values(te).includes(i);
}
const ka = {
  OFF: "NONE",
  0: "NONE",
  "+": "INFO",
  "++": "DEBUG",
  V: "DEBUG",
  D: "DEBUG",
  VERBOSE: "DEBUG",
  VV: "TRACE",
  SILLY: "TRACE",
  "*": "TRACE",
};
function bt(i, e = {}) {
  if (typeof i == "number") return Ih(i) ? i : void 0;
  let t = i.toUpperCase();
  return (e.allowShorthands && ka[t] !== void 0 && (t = ka[t]), Ph(t) ? te[t] : void 0);
}
function hl(i) {
  for (const [e, t] of Object.entries(te)) if (i === t) return e;
}
function wh(i, e = { includeRoot: !0 }) {
  return (
    pl(i, function (t) {
      (t.parent === void 0 && !e.includeRoot) || t.clearLevel();
    }),
    i
  );
}
function Ah(i, e) {
  return (
    pl(i, function (t) {
      let r;
      const s = t.namespace;
      (t.clearLevel(),
        t.parent === void 0 && e["*"] !== void 0 ? (r = bt(e["*"])) : e[s] !== void 0 && (r = bt(e[s])),
        r !== void 0 && t.setLevel(r));
    }),
    i
  );
}
function Rh(i) {
  const e = bt(i.trim(), { allowShorthands: !0 });
  if (e !== void 0) return { "*": e };
  const t = {},
    r = i.split(",").filter((s) => s.trim() !== "");
  for (const s of r) {
    const n = s.split("=", 2);
    if (n.length !== 2) continue;
    const a = n[0]?.trim() ?? "",
      o = n[1]?.trim() ?? "",
      l = bt(o, { allowShorthands: !0 });
    a !== "" && l !== void 0 && (t[a] = l);
  }
  return t;
}
function pl(i, e) {
  const t = [i];
  for (; t.length > 0;) {
    const r = t.shift();
    r !== void 0 && (t.push(...r.children), e(r));
  }
}
const Ch = te.ERROR,
  Dh = (i, e) => i !== te.NONE && e >= i;
let It = class fl {
  name;
  _parent;
  _children = new Map();
  _level;
  _levelPolicy;
  _handlers;
  constructor(e, t) {
    ((this.name = e),
      (this._levelPolicy = t?.levelPolicy),
      (this._handlers = t?.handlers),
      t?.parent !== void 0 && this.linkParent(t.parent),
      t?.level !== void 0 && this.setLevel(t.level));
  }
  get parent() {
    return this._parent;
  }
  get children() {
    return Array.from(this._children.values());
  }
  get namespace() {
    return this._parent === void 0 ? this.name : this._parent.namespace + mn + this.name;
  }
  get enabled() {
    return this.level !== te.NONE;
  }
  get level() {
    return this._level ?? this.parent?.level ?? Ch;
  }
  get levelName() {
    return hl(this.level) ?? "UNKNOWN";
  }
  get levelPolicy() {
    return this._levelPolicy ?? this.parent?.levelPolicy ?? Dh;
  }
  get handlers() {
    return this._handlers ?? this.parent?.handlers ?? {};
  }
  isEnabledFor(e) {
    return this.levelPolicy(this.level, e);
  }
  setLevel(e) {
    const t = bt(e);
    t !== void 0 && (this._level = t);
  }
  clearLevel() {
    this._level = void 0;
  }
  setLevelPolicy(e) {
    this._levelPolicy = e;
  }
  clearLevelPolicy() {
    this._levelPolicy = void 0;
  }
  addHandler(e, t) {
    (this._handlers || (this._handlers = {}), (this._handlers[e] = t));
  }
  hasHandler(e) {
    return this._handlers?.[e] !== void 0;
  }
  removeHandler(e) {
    this._handlers !== void 0 &&
      (delete this._handlers[e], Object.keys(this._handlers).length === 0 && this.clearHandlers());
  }
  clearHandlers() {
    this._handlers = void 0;
  }
  createChild(e, t) {
    const r = this._children.get(e);
    return r !== void 0 ? r : new fl(e, { ...t, parent: this });
  }
  linkChild(e) {
    if (e.parent !== void 0 && e.parent !== this)
      throw new Error(`Logger '${e.name}' is already a child of a different parent ('${e.parent.name}')`);
    const t = this._children.get(e.name);
    if (t !== void 0 && t !== e) throw new Error(`A child with name '${e.name}' is already registered`);
    return (t === void 0 && (this._children.set(e.name, e), e.linkParent(this)), e);
  }
  unlinkChild(e) {
    const t = this._children.get(e.name);
    return (t === e && (this._children.delete(e.name), t.unlinkParent()), e);
  }
  getByName(e) {
    return this._children.get(e);
  }
  getByNamespace(e) {
    return Oh(this, e);
  }
  linkParent(e) {
    return (this.parent !== e && (this.unlinkParent(), (this._parent = e), e.linkChild(this)), this);
  }
  unlinkParent() {
    return (this._parent !== void 0 && (this._parent.unlinkChild(this), (this._parent = void 0)), this);
  }
  log(e, t, ...r) {
    const s = bt(e);
    s !== void 0 && this.logRecord({ time: Date.now(), namespace: this.namespace, level: s, message: t, args: r });
  }
  logRecord(e) {
    if (!this.levelPolicy(this.level, e.level)) return;
    const t = { namespace: this.namespace, ...e };
    for (const r of Object.values(this.handlers)) r.process(t);
  }
  error(e, ...t) {
    this.log(te.ERROR, e, ...t);
  }
  warning(e, ...t) {
    this.log(te.WARNING, e, ...t);
  }
  warn(e, ...t) {
    this.warning(e, ...t);
  }
  info(e, ...t) {
    this.log(te.INFO, e, ...t);
  }
  debug(e, ...t) {
    this.log(te.DEBUG, e, ...t);
  }
  trace(e, ...t) {
    this.log(te.TRACE, e, ...t);
  }
};
function Oh(i, e, t = mn) {
  if (((e = e.trim()), e === "" || e === "*")) return i;
  const r = e.split(t);
  if ((r[0].trim() === i.name && r.shift(), r.length === 0)) return i;
  let s = i;
  for (; s !== void 0 && r.length > 0;) {
    const n = r.shift();
    s = s.getByName(n.trim());
  }
  return s;
}
class yl {
  enabled;
  callback;
  constructor(e, t = {}) {
    ((this.callback = e), (this.enabled = t.enabled ?? !0));
  }
  process(e) {
    this.enabled && this.callback !== void 0 && this.callback(e);
  }
}
const Mh = /%{([^}]+)}/gi,
  Sa = {
    timestamp: (i) => String(i.time),
    time: (i) => String(i.time),
    datetime: (i) => new Date(i.time).toISOString(),
    date: (i) => new Date(i.time).toISOString(),
    level: (i) => String(i.level),
    levelname: (i) => hl(i.level) ?? "UNKNOWN",
    message: (i) => i.message,
    name: (i) => i.namespace.split(mn).pop(),
    namespace: (i) => i.namespace,
  };
function Lh(i) {
  return function (e) {
    return i.replace(Mh, function (t, r) {
      return ((r = r.toLowerCase()), Sa[r] !== void 0 ? Sa[r](e) : t);
    });
  };
}
const Nh = new Map([
    [te.CRITICAL, "error"],
    [te.ERROR, "error"],
    [te.WARNING, "warn"],
    [te.NOTICE, "warn"],
    [te.INFO, "log"],
    [te.DEBUG, "debug"],
  ]),
  Uh = Lh("%{datetime} %{levelname} - [%{namespace}] %{message}");
function xh(i) {
  return i !== void 0 && i in console;
}
class Fh {
  enabled;
  mapLevels;
  levelMapping;
  format;
  get hasConsole() {
    return typeof console < "u";
  }
  constructor(e = {}) {
    ((this.enabled = e.enabled ?? !0),
      (this.mapLevels = e.mapLevels ?? !0),
      (this.levelMapping = e.levelMapping ?? Nh),
      (this.format = e.formatter ?? Uh));
  }
  process(e) {
    if (!this.enabled || !this.hasConsole) return;
    let t = "log";
    if (this.mapLevels) {
      const n = this.levelMapping.get(e.level);
      xh(n) && (t = n);
    }
    const r = e.args ?? [],
      s = this.format(e);
    console[t](s, ...r);
  }
}
const LT = new It("paf"),
  Kh = new Map([
    ["play", Oe.PLAY_START],
    ["playbackstarted", Oe.PLAY_START],
    ["stop", Oe.PLAY_END],
    ["playbackstopped", Oe.PLAY_END],
  ]);
function Bh(i) {
  return typeof i == "number" ? i : (Kh.get(i) ?? Oe.PLAY_END);
}
const Vh = new Map([
  ["exit", I.EXITED_APPLICATION],
  ["next", I.TRACK_SKIPPED_FORWARDS],
  ["pause", I.PLAYBACK_MANUALLY_PAUSED],
  ["playbackfinished", I.NATURAL_END_OF_TRACK],
  ["playbackstopped", I.PLAYBACK_MANUALLY_PAUSED],
  ["previous", I.TRACK_SKIPPED_BACKWARDS],
  ["scrub_begin", I.SCRUB_BEGIN],
  ["scrub_end", I.SCRUB_END],
  ["stop", I.NATURAL_END_OF_TRACK],
]);
function Hh(i) {
  if (i !== void 0) return Vh.get(i);
}
function NT(i) {
  const e = st(i),
    t = $h(i);
  return (
    (e.eventType = t.eventType),
    (e.eventTypeString = t.eventTypeString),
    e.endReasonType === void 0 && t.eventTypeString !== void 0 && (e.endReasonType = Hh(t.eventTypeString)),
    e.reporting !== !1 && (e.reporting = !0),
    e
  );
}
function $h(i) {
  const e = i.eventType ?? Oe.PLAY_START;
  return typeof e == "number" ? { eventType: e } : { eventTypeString: e, eventType: Bh(e) };
}
function qh(i, e, t) {
  return i.eventType === void 0
    ? Oe.PLAY_START
    : i.itemType === ul.TIMED_METADATA_PING && i.timedMetadata !== void 0
      ? Oe.PLAY_END
      : (i.eventType ?? Oe.PLAY_START);
}
const { AUDIO: Pa, VIDEO: jh } = dl;
function UT(i, e, t) {
  if (qh(i) === Oe.LYRIC_DISPLAY) return Pa;
  const { kind: r, mediaType: s } = i;
  if (typeof s == "number") return s;
  const n = typeof s == "string" ? s : r;
  return n && /video|movie/i.test(n) ? jh : Pa;
}
const Wh = {
    AFG: "143610",
    AGO: "143564",
    AIA: "143538",
    ALB: "143575",
    AND: "143611",
    ARE: "143481",
    ARG: "143505",
    ARM: "143524",
    ATG: "143540",
    AUS: "143460",
    AUT: "143445",
    AZE: "143568",
    BEL: "143446",
    BEN: "143576",
    BFA: "143578",
    BGD: "143490",
    BGR: "143526",
    BHR: "143559",
    BHS: "143539",
    BIH: "143612",
    BLR: "143565",
    BLZ: "143555",
    BMU: "143542",
    BOL: "143556",
    BRA: "143503",
    BRB: "143541",
    BRN: "143560",
    BTN: "143577",
    BWA: "143525",
    CAF: "143623",
    CAN: "143455",
    CHE: "143459",
    CHL: "143483",
    CHN: "143465",
    CIV: "143527",
    CMR: "143574",
    COD: "143613",
    COG: "143582",
    COL: "143501",
    CPV: "143580",
    CRI: "143495",
    CYM: "143544",
    CYP: "143557",
    CZE: "143489",
    DEU: "143443",
    DMA: "143545",
    DNK: "143458",
    DOM: "143508",
    DZA: "143563",
    ECU: "143509",
    EGY: "143516",
    ESP: "143454",
    EST: "143518",
    ETH: "143569",
    FIN: "143447",
    FJI: "143583",
    FRA: "143442",
    FSM: "143591",
    GAB: "143614",
    GBR: "143444",
    GEO: "143615",
    GHA: "143573",
    GIN: "143616",
    GMB: "143584",
    GNB: "143585",
    GRC: "143448",
    GRD: "143546",
    GTM: "143504",
    GUY: "143553",
    HKG: "143463",
    HND: "143510",
    HRV: "143494",
    HUN: "143482",
    IDN: "143476",
    IND: "143467",
    IRL: "143449",
    IRQ: "143617",
    ISL: "143558",
    ISR: "143491",
    ITA: "143450",
    JAM: "143511",
    JOR: "143528",
    JPN: "143462",
    KAZ: "143517",
    KEN: "143529",
    KGZ: "143586",
    KHM: "143579",
    KNA: "143548",
    KOR: "143466",
    KWT: "143493",
    LAO: "143587",
    LBN: "143497",
    LBR: "143588",
    LBY: "143567",
    LCA: "143549",
    LIE: "143522",
    LKA: "143486",
    LTU: "143520",
    LUX: "143451",
    LVA: "143519",
    MAC: "143515",
    MAR: "143620",
    MCO: "143618",
    MDA: "143523",
    MDG: "143531",
    MDV: "143488",
    MEX: "143468",
    MKD: "143530",
    MLI: "143532",
    MLT: "143521",
    MMR: "143570",
    MNE: "143619",
    MNG: "143592",
    MOZ: "143593",
    MRT: "143590",
    MSR: "143547",
    MUS: "143533",
    MWI: "143589",
    MYS: "143473",
    NAM: "143594",
    NER: "143534",
    NGA: "143561",
    NIC: "143512",
    NLD: "143452",
    NOR: "143457",
    NPL: "143484",
    NRU: "143606",
    NZL: "143461",
    OMN: "143562",
    PAK: "143477",
    PAN: "143485",
    PER: "143507",
    PHL: "143474",
    PLW: "143595",
    PNG: "143597",
    POL: "143478",
    PRT: "143453",
    PRY: "143513",
    PSE: "143596",
    QAT: "143498",
    ROU: "143487",
    RUS: "143469",
    RWA: "143621",
    SAU: "143479",
    SEN: "143535",
    SGP: "143464",
    SLB: "143601",
    SLE: "143600",
    SLV: "143506",
    SRB: "143500",
    STP: "143598",
    SUR: "143554",
    SVK: "143496",
    SVN: "143499",
    SWE: "143456",
    SWZ: "143602",
    SYC: "143599",
    TCA: "143552",
    TCD: "143581",
    THA: "143475",
    TJK: "143603",
    TKM: "143604",
    TON: "143608",
    TTO: "143551",
    TUN: "143536",
    TUR: "143480",
    TWN: "143470",
    TZA: "143572",
    UGA: "143537",
    UKR: "143492",
    URY: "143514",
    USA: "143441",
    UZB: "143566",
    VCT: "143550",
    VEN: "143502",
    VGB: "143543",
    VNM: "143471",
    VUT: "143609",
    WSM: "143607",
    XKX: "143624",
    YEM: "143571",
    ZAF: "143472",
    ZMB: "143622",
    ZWE: "143605",
  },
  Gh = 5 * 60,
  Yh =
    (i = Gh) =>
    (e, t, r) => {
      if (r === void 0 || typeof r.value != "function")
        throw new TypeError(`Only methods can be decorated with @CachedResult, but ${t} is not a method.`);
      return {
        configurable: !0,
        get: function () {
          const s = r.value,
            n = i * 1e3;
          let a = -1,
            o;
          async function l(...c) {
            const h = Date.now();
            return ((o === void 0 || a === -1 || (a > 0 && h > a + n)) && ((a = h), (o = await s.apply(this, c))), o);
          }
          return (
            (l.updateCache = function (c) {
              ((a = Date.now()), (o = c));
            }),
            (l.getCachedValue = () => o),
            Object.defineProperty(this, t, { value: l, configurable: !0, writable: !0 }),
            l
          );
        },
      };
    },
  zh = {
    AW: "ABW",
    AF: "AFG",
    AO: "AGO",
    AI: "AIA",
    AX: "ALA",
    AL: "ALB",
    AD: "AND",
    AE: "ARE",
    AR: "ARG",
    AM: "ARM",
    AS: "ASM",
    AQ: "ATA",
    TF: "ATF",
    AG: "ATG",
    AU: "AUS",
    AT: "AUT",
    AZ: "AZE",
    BI: "BDI",
    BE: "BEL",
    BJ: "BEN",
    BQ: "BES",
    BF: "BFA",
    BD: "BGD",
    BG: "BGR",
    BH: "BHR",
    BS: "BHS",
    BA: "BIH",
    BL: "BLM",
    BY: "BLR",
    BZ: "BLZ",
    BM: "BMU",
    BO: "BOL",
    BR: "BRA",
    BB: "BRB",
    BN: "BRN",
    BT: "BTN",
    BV: "BVT",
    BW: "BWA",
    CF: "CAF",
    CA: "CAN",
    CC: "CCK",
    CH: "CHE",
    CL: "CHL",
    CN: "CHN",
    CI: "CIV",
    CM: "CMR",
    CD: "COD",
    CG: "COG",
    CK: "COK",
    CO: "COL",
    KM: "COM",
    CV: "CPV",
    CR: "CRI",
    CU: "CUB",
    CW: "CUW",
    CX: "CXR",
    KY: "CYM",
    CY: "CYP",
    CZ: "CZE",
    DE: "DEU",
    DJ: "DJI",
    DM: "DMA",
    DK: "DNK",
    DO: "DOM",
    DZ: "DZA",
    EC: "ECU",
    EG: "EGY",
    ER: "ERI",
    EH: "ESH",
    ES: "ESP",
    EE: "EST",
    ET: "ETH",
    FI: "FIN",
    FJ: "FJI",
    FK: "FLK",
    FR: "FRA",
    FO: "FRO",
    FM: "FSM",
    GA: "GAB",
    GB: "GBR",
    GE: "GEO",
    GG: "GGY",
    GH: "GHA",
    GI: "GIB",
    GN: "GIN",
    GP: "GLP",
    GM: "GMB",
    GW: "GNB",
    GQ: "GNQ",
    GR: "GRC",
    GD: "GRD",
    GL: "GRL",
    GT: "GTM",
    GF: "GUF",
    GU: "GUM",
    GY: "GUY",
    HK: "HKG",
    HM: "HMD",
    HN: "HND",
    HR: "HRV",
    HT: "HTI",
    HU: "HUN",
    ID: "IDN",
    IM: "IMN",
    IN: "IND",
    IO: "IOT",
    IE: "IRL",
    IR: "IRN",
    IQ: "IRQ",
    IS: "ISL",
    IL: "ISR",
    IT: "ITA",
    JM: "JAM",
    JE: "JEY",
    JO: "JOR",
    JP: "JPN",
    KZ: "KAZ",
    KE: "KEN",
    KG: "KGZ",
    KH: "KHM",
    KI: "KIR",
    KN: "KNA",
    KR: "KOR",
    KW: "KWT",
    LA: "LAO",
    LB: "LBN",
    LR: "LBR",
    LY: "LBY",
    LC: "LCA",
    LI: "LIE",
    LK: "LKA",
    LS: "LSO",
    LT: "LTU",
    LU: "LUX",
    LV: "LVA",
    MO: "MAC",
    MF: "MAF",
    MA: "MAR",
    MC: "MCO",
    MD: "MDA",
    MG: "MDG",
    MV: "MDV",
    MX: "MEX",
    MH: "MHL",
    MK: "MKD",
    ML: "MLI",
    MT: "MLT",
    MM: "MMR",
    ME: "MNE",
    MN: "MNG",
    MP: "MNP",
    MZ: "MOZ",
    MR: "MRT",
    MS: "MSR",
    MQ: "MTQ",
    MU: "MUS",
    MW: "MWI",
    MY: "MYS",
    YT: "MYT",
    NA: "NAM",
    NC: "NCL",
    NE: "NER",
    NF: "NFK",
    NG: "NGA",
    NI: "NIC",
    NU: "NIU",
    NL: "NLD",
    NO: "NOR",
    NP: "NPL",
    NR: "NRU",
    NZ: "NZL",
    OM: "OMN",
    PK: "PAK",
    PA: "PAN",
    PN: "PCN",
    PE: "PER",
    PH: "PHL",
    PW: "PLW",
    PG: "PNG",
    PL: "POL",
    PR: "PRI",
    KP: "PRK",
    PT: "PRT",
    PY: "PRY",
    PS: "PSE",
    PF: "PYF",
    QA: "QAT",
    RE: "REU",
    RO: "ROU",
    RU: "RUS",
    RW: "RWA",
    SA: "SAU",
    SD: "SDN",
    SN: "SEN",
    SG: "SGP",
    GS: "SGS",
    SH: "SHN",
    SJ: "SJM",
    SB: "SLB",
    SL: "SLE",
    SV: "SLV",
    SM: "SMR",
    SO: "SOM",
    PM: "SPM",
    RS: "SRB",
    SS: "SSD",
    ST: "STP",
    SR: "SUR",
    SK: "SVK",
    SI: "SVN",
    SE: "SWE",
    SZ: "SWZ",
    SX: "SXM",
    SC: "SYC",
    SY: "SYR",
    TC: "TCA",
    TD: "TCD",
    TG: "TGO",
    TH: "THA",
    TJ: "TJK",
    TK: "TKL",
    TM: "TKM",
    TL: "TLS",
    TO: "TON",
    TT: "TTO",
    TN: "TUN",
    TR: "TUR",
    TV: "TUV",
    TW: "TWN",
    TZ: "TZA",
    UG: "UGA",
    UA: "UKR",
    UM: "UMI",
    UY: "URY",
    US: "USA",
    UZ: "UZB",
    VA: "VAT",
    VC: "VCT",
    VE: "VEN",
    VG: "VGB",
    VI: "VIR",
    VN: "VNM",
    VU: "VUT",
    WF: "WLF",
    WS: "WSM",
    XK: "XKX",
    YE: "YEM",
    ZA: "ZAF",
    ZM: "ZMB",
    ZW: "ZWE",
  };
function Qh(i = "en-US") {
  const e = zr[i.toLowerCase()];
  if (e) return e;
  if (i.includes("-")) {
    const r = i.split("-")[0],
      s = zr[r.toLowerCase()];
    if (s) return s;
  }
  return zr["en-us"];
}
const zr = {
  af: 48,
  sq: 1,
  ar: 34,
  eu: 1,
  bg: 49,
  be: 1,
  ca: 42,
  zh: 19,
  "zh-tw": 18,
  "zh-cn": 19,
  "zh-hk": 45,
  "zh-sg": 19,
  hr: 41,
  cs: 22,
  da: 11,
  nl: 10,
  "nl-be": 65,
  en: 1,
  "en-us": 1,
  "en-eg": 26,
  "en-au": 27,
  "en-gb": 2,
  "en-ca": 6,
  "en-nz": 27,
  "en-ie": 26,
  "en-za": 26,
  "en-jm": 26,
  "en-bz": 26,
  "en-tt": 26,
  "en-001": 26,
  et: 30,
  fo: 1,
  fa: 59,
  fi: 12,
  fr: 3,
  "fr-ca": 5,
  gd: 2,
  de: 4,
  "de-ch": 57,
  el: 23,
  he: 36,
  hi: 50,
  hu: 21,
  is: 31,
  id: 37,
  it: 7,
  ja: 9,
  ko: 13,
  lv: 33,
  lt: 32,
  mk: 1,
  mt: 1,
  no: 14,
  nb: 14,
  nn: 14,
  pl: 20,
  "pt-br": 15,
  pt: 24,
  rm: 1,
  ro: 39,
  ru: 16,
  sr: 1,
  sk: 40,
  sl: 52,
  es: 8,
  "es-mx": 28,
  "es-419": 44,
  sv: 17,
  th: 35,
  ts: 1,
  tn: 1,
  tr: 25,
  uk: 29,
  ur: 55,
  ve: 1,
  vi: 43,
  xh: 1,
  yi: 1,
  zu: 56,
  ms: 38,
  iw: 36,
  lo: 46,
  tl: 47,
  kk: 51,
  ta: 53,
  te: 54,
  bn: 58,
  ga: 60,
  ht: 61,
  la: 62,
  pa: 63,
  sa: 64,
};
let pt = "Music-User-Token";
pt = "Media-User-Token";
function ml() {
  if (typeof navigator > "u") return [];
  if (navigator.languages) return navigator.languages;
  const i = navigator.language || navigator.userLanguage;
  return i ? [i] : [];
}
const Xh = [
  "apps.apple.com",
  "books.apple.com",
  "fitness.apple.com",
  "music.apple.com",
  "podcasts.apple.com",
  "tv.apple.com",
];
function gl(i) {
  let e = i;
  return (
    i &&
      Xh.some(function (t) {
        if (i.endsWith(`.${t}`)) return ((e = t), !0);
      }),
    e
  );
}
const Jh = new Set(["apps", "books", "music", "podcasts", "tv"]),
  Zh = /\.apple\.com$/;
function ep(i) {
  if (!i || !Zh.test(i)) return;
  const e = i.split(".");
  let t = e[e.length - 3];
  const r = t;
  if (t && t.includes("-")) {
    const s = t.split("-");
    t = s[s.length - 1];
  }
  if (Jh.has(t)) return r;
}
function ki(i, e) {
  !e && typeof location < "u" && location.hostname && (e = location);
  let t = `${i}.itunes.apple.com`;
  if (!e) return t;
  const r = ep(e.hostname);
  return (r && (t = `${i}.${r}.apple.com`), t);
}
function ir(i = { app: "music", p: "subscribe" }) {
  return (
    typeof i.app > "u" && (i.app = "music"),
    typeof i.p > "u" && (i.p = "subscribe"),
    Object.keys(i)
      .map((e) => `${encodeURIComponent(e)}=${encodeURIComponent(i[e])}`)
      .join("&")
  );
}
var V = ((i) => (
    (i.DEFAULT_CID = "pldfltcid"),
    (i.TV_CID = "pltvcid"),
    (i.RESTRICTIONS_ENABLED = "itre"),
    (i.STOREFRONT_COUNTRY_CODE = "itua"),
    (i.USER_TOKEN = "media-user-token"),
    i
  ))(V || {}),
  ie = ((i) => ((i[(i.MUSIC = 0)] = "MUSIC"), (i[(i.PODCAST = 1)] = "PODCAST"), (i[(i.TV = 2)] = "TV"), i))(ie || {});
const tp = {
    [ie.TV]: "com.apple.onboarding.tvappweb",
    [ie.MUSIC]: "com.apple.onboarding.musicappweb",
    [ie.PODCAST]: "com.apple.onboarding.podcastsweb",
  },
  Qr = { [ie.TV]: "pltvcid", [ie.MUSIC]: "pldfltcid", [ie.PODCAST]: "pldfltcid" },
  ip = {
    "com.apple.onboarding.tvappweb": 1,
    "com.apple.onboarding.musicappweb": 1,
    "com.apple.onboarding.podcastsweb": 1,
  },
  ue = new It("storekit"),
  Ia = "*",
  Xr = "2.0";
class wa {
  destination;
  origin;
  methods;
  _registry = {};
  _sequence = 0;
  _source;
  constructor(e = {}) {
    ((this.destination = e.destination),
      (this.methods = e.methods || {}),
      (this.origin = e.origin || Ia),
      e.source && (this.source = e.source));
  }
  get source() {
    return this._source;
  }
  set source(e) {
    if (!e && this._source) {
      (this._source.removeEventListener("message", this.handle), (this._source = void 0));
      return;
    }
    (e.addEventListener("message", this.handle), (this._source = e));
  }
  apply(e, t) {
    if (!this.destination) throw new Error("No destination");
    const r = this._sequence++,
      s = new Promise((n, a) => {
        this._registry[r] = { resolve: n, reject: a };
      });
    return (this.send(this.destination, { jsonrpc: Xr, id: r, method: e, params: t }), s);
  }
  call(e, ...t) {
    return this.apply(e, t);
  }
  async handleRequest(e) {
    const t = { jsonrpc: Xr, id: e.id },
      r = this.methods[e.method];
    if (!r) return Object.assign(t, { error: { code: -32601, message: "Method not found" } });
    try {
      const s = await r.apply(void 0, dd(e.params));
      return Object.assign(t, { result: s });
    } catch (s) {
      return Object.assign(t, { error: { code: s.code || -32603, message: s.message } });
    }
  }
  handleResponse(e) {
    const t = this._registry[e.id];
    (delete this._registry[e.id], t && (e.error ? t.reject(Object.assign(Error(), e.error)) : t.resolve(e.result)));
  }
  send(e, t) {
    e.postMessage(t, e.window === e ? this.origin : void 0);
  }
  handle = (e) => {
    !e.data ||
      e.data.jsonrpc !== Xr ||
      (this.origin !== Ia && this.origin !== e.origin) ||
      (e.data.method && this.destination
        ? this.handleRequest(e.data).then((t) => {
            this.send(this.destination, t);
          })
        : (Me(e.data, "result") || e.data.error) && this.handleResponse(e.data));
  };
}
var se = ((i) => (
  (i[(i.UNAVAILABLE = -1)] = "UNAVAILABLE"),
  (i[(i.NOT_DETERMINED = 0)] = "NOT_DETERMINED"),
  (i[(i.DENIED = 1)] = "DENIED"),
  (i[(i.RESTRICTED = 2)] = "RESTRICTED"),
  (i[(i.AUTHORIZED = 3)] = "AUTHORIZED"),
  i
))(se || {});
function As(i) {
  return typeof i == "string" && i.length > 0;
}
const rp = `https://${ki("buy")}/commerce/account/authenticateMusicKitRequest`,
  Rs = "https://authorize.music.apple.com",
  sp = `${Rs}/upsell`,
  np = /^https?:\/\/(.+\.)*(apple\.com|apps\.mzstatic\.com)(\/[\w\d]+)*$/;
var Cs = ((i) => ((i[(i.AUTHORIZE = 0)] = "AUTHORIZE"), (i[(i.SUBSCRIBE = 1)] = "SUBSCRIBE"), i))(Cs || {});
class ap {
  constructor(e, t = {}) {
    if (
      ((this.developerToken = e),
      (this.deeplinkParameters = (t && t.deeplinkParameters) || {}),
      (this.iconURL = t && t.iconURL),
      (this.authenticateMethod = (t && t.authenticateMethod) || "GET"),
      this.isServiceView && window.opener !== window)
    ) {
      const r = un()?.getItem("ac"),
        s = r != null ? new URL(r).origin : void 0;
      s && (this.dispatch = new wa({ destination: window.opener ?? void 0, origin: s, source: window }));
    }
  }
  authenticateMethod = "GET";
  deeplinkParameters;
  iconURL;
  target = "apple-music-service-view";
  dispatch;
  _window;
  _windowClosedInterval;
  get isServiceView() {
    return (
      /(authorize\.(.+\.)*apple\.com)/i.test(window.location.hostname) || (window && window.name === this.target) || !1
    );
  }
  focus() {
    this._window && window.focus && this._window.focus();
  }
  async load(e = { action: 0 }) {
    return e.action === 1 ? this._subscribeAction(e.parameters) : this._authorizeAction(e.parameters);
  }
  present(e = "", t) {
    const { height: r, left: s, top: n, width: a } = this._calculateClientDimensions(),
      o = { height: 650, menubar: "no", resizable: "no", scrollbars: "no", status: "no", toolbar: "no", width: 650 },
      l = { ...o, left: a / 2 - o.width / 2 + s, top: r / 2 - o.height / 2 + n, ...t },
      c = Object.keys(l)
        .map((h) => `${h}=${l[h]}`)
        .join(",");
    return (
      /trident|msie/i.test(navigator.userAgent)
        ? ((this._window = window.open(window.location.href, this.target, c) || void 0),
          (this._window.location.href = e))
        : (this._window = window.open(e, this.target, c) || void 0),
      /\bedge\b/i.test(navigator.userAgent) && (this._window.opener = self),
      this.focus(),
      this._window
    );
  }
  _startPollingForWindowClosed(e) {
    !this._window ||
      this._windowClosedInterval !== void 0 ||
      (this._windowClosedInterval = setInterval(() => {
        this._window?.closed && (this._stopPollingForWindowClosed(), e());
      }, 500));
  }
  _stopPollingForWindowClosed() {
    this._windowClosedInterval !== void 0 &&
      (clearInterval(this._windowClosedInterval), (this._windowClosedInterval = void 0));
  }
  async _authorizeAction(e = {}) {
    let t, r;
    const s = window.location?.href || "";
    return (
      this.authenticateMethod === "GET"
        ? (r = `${Rs}/woa?${ir({ ...this.deeplinkParameters, a: btoa(this._thirdPartyInfo()), referrer: s })}`)
        : ((t = this._buildFormElement(rp)), document.body.appendChild(t)),
      new Promise((n, a) => {
        const o = this.present(r);
        (this._startPollingForWindowClosed(() => {
          a(0);
        }),
          (this.dispatch = new wa({
            methods: {
              authorize: function (l, c, h) {
                As(l) ? n({ restricted: c && c === "1", userToken: l, cid: h }) : a(0);
              },
              close: function () {},
              decline: function () {
                a(1);
              },
              switchUserId: function () {
                a(0);
              },
              thirdPartyInfo: () => this._thirdPartyInfo(this.developerToken, { ...this.deeplinkParameters, ...e }),
              unavailable: function () {
                a(-1);
              },
            },
            origin: Rs,
            source: window,
            destination: o,
          })),
          t && t.submit());
      })
    );
  }
  _buildFormElement(e, t = this.target, r = this.developerToken) {
    const s = document.createElement("form");
    (s.setAttribute("method", "post"),
      s.setAttribute("action", e),
      s.setAttribute("target", t),
      (s.style.display = "none"));
    const n = document.createElement("input");
    (n.setAttribute("name", "jwtToken"), n.setAttribute("value", r), s.appendChild(n));
    const a = document.createElement("input");
    (a.setAttribute("name", "isWebPlayer"), a.setAttribute("value", "true"), s.appendChild(a));
    const o = document.createElement("input");
    return (o.setAttribute("name", "LogoURL"), o.setAttribute("value", ""), s.appendChild(o), s);
  }
  _calculateClientDimensions(e = window) {
    return {
      height: e.innerHeight
        ? e.innerHeight
        : document.documentElement.clientHeight
          ? document.documentElement.clientHeight
          : screen.height,
      left: e.screenLeft ? e.screenLeft : screen.availLeft || screen.left,
      top: e.screenTop ? e.screenTop : screen.availTop || screen.top,
      width: e.innerWidth
        ? e.innerWidth
        : document.documentElement.clientWidth
          ? document.documentElement.clientWidth
          : screen.width,
    };
  }
  async _subscribeAction(e = {}) {
    return (
      Object.assign(e, this.deeplinkParameters),
      new Promise((t, r) => {
        const s = `${sp}?${ir(e)}`;
        (this.present(s),
          window.addEventListener("message", ({ data: n, origin: a, source: o }) => {
            const { closeWindow: l, launchClient: c } = typeof n == "string" ? JSON.parse(n) : n;
            (!a || np.test(a)) &&
              (c
                ? c.supported === 0
                  ? r("Unable to subscribe on this platform.")
                  : t(c)
                : r("Subscribe action error."));
          }));
      })
    );
  }
  _thirdPartyInfo(e = this.developerToken, t) {
    let r = this.iconURL;
    const s = window.location.host || document.referrer,
      n = [
        ...[].slice.call(document.querySelectorAll('link[rel="apple-music-app-icon"]')),
        ...[].slice.call(document.querySelectorAll('link[rel="apple-touch-icon-precomposed"]')),
        ...[].slice.call(document.querySelectorAll('link[rel="apple-touch-icon"]')),
      ];
    return (
      n && n[0] && n[0].href && (r = n.find((o) => (o.sizes ? o.sizes.value === "120x120" : !1))?.href ?? n[0].href),
      JSON.stringify({ thirdPartyIconURL: r, thirdPartyName: s, thirdPartyParameters: t, thirdPartyToken: e })
    );
  }
}
var vl = ((i) => ((i.ID = "us"), (i.LANGUAGE_TAG = "en-gb"), i))(vl || {});
async function op(i, e = "https://api.music.apple.com/v1") {
  const t = new Headers({ Authorization: `Bearer ${i}` }),
    s = await (await fetch(`${e}/storefronts`, { headers: t })).json();
  return s.errors ? Promise.reject(s.errors) : s.data;
}
class Aa {
  constructor(e, t, r) {
    ((this.id = e), (this.attributes = t), (this.type = "storefronts"), (this.href = r || `/v1/${this.type}/${e}`));
  }
  href;
  type;
  static async inferFromLanguages(e, t = ml()) {
    const r = await op(e),
      s = r.map((c) => c.id),
      n = t[0] || "en-US",
      [a, o] = n.toLowerCase().split(/-|_/),
      l = s.includes(o) ? o : "us";
    return r.find((c) => c.id === l);
  }
}
const bl = ["music.apple.com", "podcasts.apple.com", "tv.apple.com", "apps.apple.com"],
  _l = "mut-refresh",
  xi = [_l, V.DEFAULT_CID, V.STOREFRONT_COUNTRY_CODE, V.TV_CID, V.USER_TOKEN],
  lp = new Map([
    ["signIn", "/auth/v2/web"],
    ["signOut", "/auth/v2/web/logout"],
    ["refresh", "/auth/v2/web/refresh"],
  ]);
function cp(i) {
  if (!i) return !1;
  for (const e of bl) if (e === i || i.endsWith(`.${e}`)) return !0;
  return !1;
}
async function up(i) {
  await Promise.allSettled(i);
}
class dp {
  developerToken;
  getUserToken;
  onRequestsComplete;
  allowMultiReflection = !1;
  previousUserToken;
  hostname;
  requestsComplete = Promise.resolve();
  constructor({
    hostname: e,
    developerToken: t,
    getUserToken: r,
    startingUserToken: s,
    onRequestsComplete: n,
    allowMultiReflection: a,
  }) {
    ((this.hostname = e),
      (this.developerToken = t),
      (this.getUserToken = r),
      (this.previousUserToken = s),
      (this.onRequestsComplete = n),
      (this.allowMultiReflection = a && cp(this.hostname)),
      (this.onUserTokenChange = this.onUserTokenChange.bind(this)),
      ue.debug("Reflector allowMultiReflection?", this.allowMultiReflection));
  }
  onUserTokenChange(e) {
    const t = this.getUserToken(),
      r = this.previousUserToken !== t;
    if (((this.previousUserToken = t), ue.debug("Reflector.onUserTokenChange hasChanged?", r), r))
      return t ? (e?.domainReflection === !1 ? void 0 : this.reflect()) : this.clear();
  }
  skipJsCookieWrite(e) {
    return xi.includes(e);
  }
  refresh() {
    if (!this.allowMultiReflection) return;
    const e = at(_l);
    if (at(V.USER_TOKEN) && !e) return this.makeRequests("refresh");
  }
  reflect() {
    if (this.allowMultiReflection) return this.makeRequests("signIn");
    {
      const e = xi.map((t) => at(t));
      (this.clearAppleComCookies(),
        xi.forEach((t, r) => {
          const s = e[r],
            n = at(t);
          s &&
            !n &&
            (ue.debug("Reflector.reflect calling setCookie", t, s), cn(t, s, "/", 166, void 0, gl(this.hostname)));
        }));
    }
  }
  clear() {
    if (this.allowMultiReflection) return this.makeRequests("signOut");
    ue.debug("Reflector nothing to clear, no allowMultiReflection");
  }
  makeRequests(e) {
    const t = this.sendRequests(e),
      r = this.requestsComplete;
    return ((this.requestsComplete = up([r, t])), t);
  }
  async sendRequests(e) {
    ue.debug("Reflector makeRequests()", e);
    try {
      const t = lp.get(e);
      for (const r of bl) {
        const s = `https://auth.${r}${t}`;
        ue.debug("Reflector.makeRequests for", s);
        try {
          await fetch(s, {
            headers: { Authorization: `Bearer ${this.developerToken}` },
            method: "POST",
            credentials: "include",
          });
        } catch (n) {
          ue.error("Reflector fetch failed for ", s, n);
        }
      }
      this.clearAppleComCookies();
    } catch (t) {
      ue.error("Reflector makeRequests failed", t);
    }
    (ue.debug("Reflector calling onRequestsComplete"), this.onRequestsComplete());
  }
  clearAppleComCookies() {
    (ue.debug("Reflector.clearAppleComCookies"), xi.forEach((e) => fs(e, void 0, "apple.com")));
  }
}
var hp = Object.defineProperty,
  pp = Object.getOwnPropertyDescriptor,
  fp = (i, e, t, r) => {
    for (var s = pp(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && hp(e, t, s), s);
  },
  qe = ((i) => (
    (i.authorizationStatusDidChange = "authorizationStatusDidChange"),
    (i.authorizationStatusWillChange = "authorizationStatusWillChange"),
    (i.eligibleForSubscribeView = "eligibleForSubscribeView"),
    (i.authReflectionDidComplete = "authReflectionDidComplete"),
    (i.needsGDPRDidChange = "needsGDPRDidChange"),
    (i.storefrontCountryCodeDidChange = "storefrontCountryCodeDidChange"),
    (i.storefrontIdentifierDidChange = "storefrontIdentifierDidChange"),
    (i.userTokenDidChange = "userTokenDidChange"),
    i
  ))(qe || {});
V.DEFAULT_CID;
let Qi = !1;
Qi = !0;
const yp = `https://${ki("buy")}`,
  mp = `https://${ki("play")}/WebObjects/MZPlay.woa/wa`;
class Tl extends Pt {
  constructor(e, t) {
    (super([
      "authorizationStatusDidChange",
      "authorizationStatusWillChange",
      "eligibleForSubscribeView",
      "authReflectionDidComplete",
      "needsGDPRDidChange",
      "storefrontCountryCodeDidChange",
      "userTokenDidChange",
      "storefrontIdentifierDidChange",
    ]),
      (this.developerToken = e),
      ue.info("StoreKit initialized"),
      t &&
        (t.apiBase && (this.apiBase = t.apiBase),
        t.deeplink && (this.deeplinkParameters = t.deeplink),
        t.meParameters && (this.meParameters = t.meParameters),
        t.persist && (this.persist = t.persist),
        t.prefix && (this.prefix = t.prefix),
        t.realm !== void 0 && (this.realm = t.realm),
        t.disableLogoutURL !== void 0 && (this._disableLogoutURL = t.disableLogoutURL),
        (this.bundleId = tp[this.realm])),
      (this.fetch = t !== void 0 && typeof t.fetch == "function" ? t.fetch : globalThis.fetch.bind(globalThis)),
      (this.cidNamespace = Qr[this.realm]),
      (this._developerToken = new Dd(e)),
      (this._serviceSetupView = new ap(e, {
        authenticateMethod: t && t.authenticateMethod,
        iconURL: t && t.iconURL,
        deeplinkParameters: this.deeplinkParameters,
      })),
      (this.storagePrefix = `${this.prefix}.${this._developerToken.teamId}`.toLocaleLowerCase()),
      !gt() &&
        this.persist === "cookie" &&
        (ue.debug("Creating Reflector"),
        (this.reflector = new dp({
          hostname: window.location.hostname,
          developerToken: this.developerToken,
          getUserToken: () => this.userToken,
          startingUserToken: at(V.USER_TOKEN),
          onRequestsComplete: () => {
            (this.userToken !== at(V.USER_TOKEN) &&
              (ue.debug("StoreKit.onRequestsComplete called, resetting"),
              this.updateUserTokenFromStorage(),
              (this._cids = {})),
              this.dispatchEvent("authReflectionDidComplete"));
          },
          allowMultiReflection: !t?.disableAuthBridge,
        })),
        this.addEventListener("userTokenDidChange", this.reflector.onUserTokenChange)),
      this.updateUserTokenFromStorage(),
      this.developerToken &&
        this.userTokenIsValid &&
        ((this._restrictedEnabled = this.restrictedEnabled),
        this.shouldDisplayPrivacyLink(this.bundleId).catch(() => {})),
      (this._storefrontCountryCode = this.storefrontCountryCode),
      (this.whenAuthCompleted = Promise.resolve()),
      gt() ||
        (this._processLocationHash(window.location.hash), this.persist === "cookie" && this.reflector?.refresh()));
  }
  apiBase = "https://api.music.apple.com/v1";
  bundleId;
  cidNamespace;
  deeplinkParameters;
  iconURL;
  iTunesBuyBase = yp;
  meParameters = {};
  persist = "localstorage";
  playBase = mp;
  prefix = "music";
  realm = ie.MUSIC;
  storage = ge();
  storagePrefix;
  whenAuthCompleted;
  fetch;
  _authorizationStatus = se.NOT_DETERMINED;
  _developerToken;
  _disableLogoutURL = !1;
  _dispatchedSubscribeView = !1;
  _me = null;
  _cids = {};
  _gdprVersion = -1;
  _needsGDPR = void 0;
  _isU13;
  _parentalControls;
  _privacyAcknowledgements;
  _restrictedEnabled;
  _restrictedEnabledOverridden = !1;
  _serviceSetupView;
  _pendingUpdateConfig;
  reflector;
  _storefrontCountryCode;
  _storefrontIdentifier;
  _dynamicUserToken = at(V.USER_TOKEN);
  updateUserTokenFromStorage(e) {
    this.realm === ie.TV && (this._cids = {});
    const t = this.reflector?.requestsComplete;
    this._setUserTokenFromStorage(e);
    const r = this.reflector?.requestsComplete;
    return r && r !== t ? r : Promise.resolve();
  }
  whenReflectionComplete() {
    return this.reflector?.requestsComplete ?? Promise.resolve();
  }
  _setUserTokenFromStorage(e) {
    const t = this._getStorageItem(V.USER_TOKEN);
    if (((this._pendingUpdateConfig = e), this.persist === "cookie" && t === this.userToken)) {
      const s = (md(V.USER_TOKEN) || []).find((n) => n !== this.userToken);
      if (s) {
        ((this.userToken = s), (this._pendingUpdateConfig = void 0));
        return;
      }
    }
    ((this.userToken = t || void 0), (this._pendingUpdateConfig = void 0));
  }
  get authorizationStatus() {
    return this._authorizationStatus;
  }
  set authorizationStatus(e) {
    this._authorizationStatus !== e &&
      (this._getIsActiveSubscription.updateCache(void 0),
      this.dispatchEvent("authorizationStatusWillChange", {
        authorizationStatus: this._authorizationStatus,
        newAuthorizationStatus: e,
      }),
      (this._authorizationStatus = e),
      this.dispatchEvent("authorizationStatusDidChange", { authorizationStatus: e }));
  }
  get cid() {
    if (!this._cids[this.cidNamespace]) {
      const e = this._getStorageItem(this.cidNamespace);
      this._cids[this.cidNamespace] = e || void 0;
    }
    return this._cids[this.cidNamespace];
  }
  set cid(e) {
    (e ? this._setStorageItem(this.cidNamespace, e) : this._removeStorageItem(this.cidNamespace),
      (this._cids[this.cidNamespace] = e));
  }
  async eligibleForSubscribeView() {
    const e = await this.hasMusicSubscription();
    return (!this.hasAuthorized || (this.hasAuthorized && !e)) && !this._dispatchedSubscribeView;
  }
  get hasAuthorized() {
    return this.authorizationStatus > se.DENIED;
  }
  get logoutURL() {
    if (!this._disableLogoutURL)
      return Qi ? `${this.iTunesBuyBase}/account/web/logout` : `${this.playBase}/webPlayerLogout`;
  }
  get parentalControls() {
    return this._parentalControls;
  }
  set parentalControls(e) {
    ((this._parentalControls = e),
      e &&
        (this.realm === ie.MUSIC || this.realm === ie.PODCAST
          ? (this.restrictedEnabled = e.musicParentalControlsEnabled)
          : this.realm === ie.TV && e.videoContentRestrictions && (this.authorizationStatus = se.RESTRICTED)));
  }
  get isU13() {
    return !!this._isU13;
  }
  set isU13(e) {
    this._isU13 = e;
  }
  get _pldfltcid() {
    return this._cids[V.DEFAULT_CID];
  }
  set _pldfltcid(e) {
    this._cids[V.DEFAULT_CID] = e;
  }
  get privacyAcknowledgements() {
    return this._privacyAcknowledgements;
  }
  set privacyAcknowledgements(e) {
    if (((this._privacyAcknowledgements = e), !e)) {
      ((this._gdprVersion = -1), (this._needsGDPR = void 0));
      return;
    }
    if (this.bundleId) {
      const t = this._needsGDPR ?? !1;
      ((this._gdprVersion = e[this.bundleId] || 0),
        (this._needsGDPR = this._gdprVersion < (ip[this.bundleId] || 0)),
        t !== this._needsGDPR &&
          this.dispatchEvent("needsGDPRDidChange", { GDPRVersion: this._gdprVersion, needsGDPR: this._needsGDPR }));
    }
  }
  get restrictedEnabled() {
    if (this.userToken && typeof this._restrictedEnabled != "boolean") {
      const e = this._getStorageItem(V.RESTRICTIONS_ENABLED);
      if (e) this._restrictedEnabled = e !== "0";
      else if (this._storefrontCountryCode) {
        const t = ["br", "ch", "gt", "hu", "id", "in", "it", "kr", "la", "lt", "my", "ru", "sg", "tr"];
        this._restrictedEnabled = t.indexOf(this._storefrontCountryCode) !== -1 || void 0;
      }
    }
    return this._restrictedEnabled;
  }
  set restrictedEnabled(e) {
    this._restrictedEnabledOverridden ||
      (this.userToken && e !== void 0 && this._setStorageItem(V.RESTRICTIONS_ENABLED, e ? "1" : "0"),
      (this._restrictedEnabled = e),
      e && (this.authorizationStatus = se.RESTRICTED));
  }
  overrideRestrictEnabled(e) {
    ((this._restrictedEnabledOverridden = !1), (this.restrictedEnabled = e), (this._restrictedEnabledOverridden = !0));
  }
  get storefrontCountryCode() {
    if (!this._storefrontCountryCode) {
      const e = this._getStorageItem(V.STOREFRONT_COUNTRY_CODE);
      this._storefrontCountryCode = e?.toLowerCase() || vl.ID;
    }
    return this._storefrontCountryCode;
  }
  set storefrontCountryCode(e) {
    (e && this.userToken
      ? this._setStorageItem(V.STOREFRONT_COUNTRY_CODE, e)
      : this._removeStorageItem(V.STOREFRONT_COUNTRY_CODE),
      e !== this._storefrontCountryCode &&
        ((this._storefrontCountryCode = e),
        this.dispatchEvent("storefrontCountryCodeDidChange", { storefrontCountryCode: e })));
  }
  get storefrontIdentifier() {
    return this._storefrontIdentifier;
  }
  set storefrontIdentifier(e) {
    ((this._storefrontIdentifier = e),
      this.dispatchEvent("storefrontIdentifierDidChange", { storefrontIdentifier: e }));
  }
  runTokenValidations(e, t = !0) {
    e && As(e)
      ? (t && this._setStorageItem(V.USER_TOKEN, e),
        (this.authorizationStatus = this.restrictedEnabled ? se.RESTRICTED : se.AUTHORIZED))
      : (this._removeStorageItem(V.USER_TOKEN), (this.authorizationStatus = se.NOT_DETERMINED));
  }
  wrapDynamicUserTokenForChanges(e, t = Li(e)) {
    if (typeof e != "function") return e;
    let r = t;
    return () => {
      const s = Li(e);
      return (
        r !== s &&
          ((r = s), this.runTokenValidations(s, !1), this.dispatchEvent("userTokenDidChange", { userToken: s })),
        s || ""
      );
    };
  }
  get dynamicUserToken() {
    return this._dynamicUserToken;
  }
  set dynamicUserToken(e) {
    const t = Li(e);
    ((this._dynamicUserToken = this.wrapDynamicUserTokenForChanges(e, t)),
      this.runTokenValidations(t, typeof e != "function"),
      this.dispatchEvent("userTokenDidChange", {
        userToken: t,
        domainReflection: this._pendingUpdateConfig?.domainReflection,
      }));
  }
  get userToken() {
    return Li(this.dynamicUserToken);
  }
  set userToken(e) {
    this.dynamicUserToken = e;
  }
  get userTokenIsValid() {
    return As(this.userToken);
  }
  deeplinkURL(e = {}) {
    return (
      (e = { ...(this.deeplinkParameters || {}), ...e }), `https://finance-app.itunes.apple.com/deeplink?${ir(e)}`
    );
  }
  itunesDeeplinkURL(e = { p: "browse" }) {
    return ((e = { ...(this.deeplinkParameters || {}), ...e }), `https://itunes.apple.com/deeplink?${ir(e)}`);
  }
  async pldfltcid() {
    if (!this._cids[V.DEFAULT_CID])
      try {
        await this.infoRefresh();
      } catch {
        return;
      }
    return this._cids[V.DEFAULT_CID];
  }
  async renewUserToken() {
    if (!this.userToken) return this.requestUserToken();
    const e = new Headers({
        Authorization: `Bearer ${this.developerToken}`,
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Apple-Music-User-Token": `${this.userToken}`,
      }),
      t = await this.fetch(`${this.playBase}/renewMusicToken`, { method: "POST", headers: e });
    if (t.status === 401) return (await this.revokeUserToken(), Promise.reject(new Error("Renew token")));
    const r = await t.json();
    return (r["music-token"] && (this.userToken = r["music-token"]), this.userToken);
  }
  async requestStorefrontCountryCode() {
    if (this.authorizationStatus <= se.DENIED) return Promise.reject(`Not authorized: ${this.authorizationStatus}`);
    const e = new Headers({ Authorization: `Bearer ${this.developerToken}`, [pt]: this.userToken || "" }),
      t = await this.fetch(`${this.apiBase}/me/storefront`, { headers: e });
    if (t && !t.ok)
      return (
        (t.status === 401 || t.status === 403) && this._reset(), Promise.reject("Storefront Country Code error.")
      );
    const r = await t.json();
    if (r.errors) return Promise.reject(r.errors);
    const [s] = r.data;
    return !s || !s.id
      ? Promise.reject("Storefront Country Code error.")
      : ((this.storefrontCountryCode = s.id), this.storefrontCountryCode);
  }
  async requestStorefrontIdentifier() {
    if (!this.storefrontIdentifier) {
      const e = await Aa.inferFromLanguages(this.developerToken);
      this.storefrontIdentifier = e.id;
    }
    return this.storefrontIdentifier;
  }
  async requestUserToken() {
    if (this._serviceSetupView.isServiceView) return this.userToken || "";
    try {
      const e = await this._serviceSetupView.load({ action: Cs.AUTHORIZE });
      ((this.cid = e.cid), (this.userToken = e.userToken), (this.restrictedEnabled = e.restricted));
    } catch (e) {
      return (this._reset(), (this.authorizationStatus = e), Promise.reject(e));
    }
    return this.userToken;
  }
  async revokeUserToken() {
    try {
      await this._webPlayerLogout();
    } catch {}
    (this.dispatchEvent("authorizationStatusWillChange", {
      authorizationStatus: this.authorizationStatus,
      newAuthorizationStatus: se.NOT_DETERMINED,
    }),
      this._reset(),
      this.dispatchEvent("authorizationStatusDidChange", { authorizationStatus: this.authorizationStatus }),
      this.dispatchEvent("userTokenDidChange", { userToken: this.userToken }));
  }
  setCids(e) {
    ((this._cids = { ...this._cids, ...e }),
      Object.keys(this._cids).forEach((t) => {
        this._setStorageItem(t, this._cids[t]);
      }));
  }
  async shouldDisplayPrivacyLink(e) {
    return (
      e || (e = this.bundleId), this._needsGDPR !== void 0 ? this._needsGDPR : (await this.me(), this._needsGDPR)
    );
  }
  async hasMusicSubscription() {
    return this.hasAuthorized ? this._getIsActiveSubscription() : !1;
  }
  async _getIsActiveSubscription() {
    return this.realm === ie.PODCAST ? !0 : !!(await this.me()).subscription?.active;
  }
  resetSubscribeViewEligibility() {
    this._dispatchedSubscribeView = !1;
  }
  async presentSubscribeViewForEligibleUsers(e = {}, t = !0) {
    const r = await this.eligibleForSubscribeView();
    if (!(this._serviceSetupView.isServiceView || !r)) {
      if (!t) {
        (this.dispatchEvent("eligibleForSubscribeView", e), (this._dispatchedSubscribeView = !0));
        return;
      }
      try {
        const s = await this._serviceSetupView.load({ action: Cs.SUBSCRIBE });
        return ((this._dispatchedSubscribeView = !0), s);
      } catch {
        return this.revokeUserToken();
      }
    }
  }
  async infoRefresh() {
    if (this.authorizationStatus <= se.DENIED) return Promise.reject(`Not authorized: ${this.authorizationStatus}`);
    const e = new Headers({ Authorization: `Bearer ${this.developerToken}`, [pt]: this.userToken || "" });
    try {
      const r = await (
        await this.fetch(`${this.iTunesBuyBase}/account/web/infoRefresh`, { credentials: "include", headers: e })
      ).json();
      this.setCids(r);
    } catch {}
  }
  me() {
    return this.authorizationStatus <= se.DENIED
      ? Promise.reject(`Not authorized: ${this.authorizationStatus}`)
      : (this._me ||
          (this._me = new Promise(async (e, t) => {
            const r = new Headers({ Authorization: `Bearer ${this.developerToken}`, [pt]: this.userToken || "" }),
              s = gr(this.apiBase, "/me/account", { meta: "subscription", ...this.meParameters });
            let n;
            try {
              n = await this.fetch(s, { headers: r });
            } catch {
              return t(new p(p.Reason.NETWORK_ERROR, "Failed to fetch /me/account"));
            }
            if (n && !n.ok)
              return (
                this.realm !== ie.TV && (n.status === 401 || n.status === 403) && this._reset(), t("Account error.")
              );
            let a = await n.json();
            if (a.errors) return t(a.errors);
            const { data: o, meta: l } = a;
            if (!l || !l.subscription) return t("Account error.");
            this.storefrontCountryCode = l.subscription.storefront;
            const c = { meta: l, subscription: l.subscription };
            o && o.length && (c.attributes = o[0].attributes);
            try {
              let h = await this.fetch(`${this.iTunesBuyBase}/account/web/info`, {
                credentials: "include",
                headers: r,
              });
              if (
                ((a = await h.json()),
                (this.isU13 = a.isU13),
                (this.parentalControls = a.parentalControlsData),
                (this.privacyAcknowledgements = a.privacyAcknowledgement),
                pd(this.privacyAcknowledgements || {}))
              ) {
                try {
                  await this.infoRefresh();
                } catch {
                  e(c);
                }
                ((h = await this.fetch(`${this.iTunesBuyBase}/account/web/info`, {
                  credentials: "include",
                  headers: r,
                })),
                  (a = await h.json()),
                  (this.isU13 = a.isU13),
                  (this.parentalControls = a.parentalControlsData),
                  (this.privacyAcknowledgements = a.privacyAcknowledgement));
              }
              c.info = a;
            } catch (h) {
              console.warn("Failed to fetch privacyAcknowledgements", h);
            }
            return e(c);
          })
            .then(
              (e) => (this._getIsActiveSubscription.updateCache(e.subscription?.active || !1), (this._me = null), e),
            )
            .catch((e) => ((this._me = null), Promise.reject(e)))),
        this._me);
  }
  async musicSubscriptionOffers(e, t = ml()) {
    let r;
    this.hasAuthorized
      ? (r = (await this.me()).info.storeFrontISO3A)
      : (e || (e = (await Aa.inferFromLanguages(this.developerToken, t))?.id),
        (r = (e && zh[e.toUpperCase()]) || "USA"));
    const s = Qh(t[0]),
      n = Wh[r];
    if (!s || !n) return [];
    const a = new Headers({ "X-Apple-Store-Front": `${n}-${s},8` });
    this.userToken &&
      (a.set("Authorization", `Bearer ${this.developerToken}`), a.set("Music-User-Token", this.userToken));
    const o = await this.fetch(`${this.iTunesBuyBase}/commerce/web/subscription/offers/music`, { headers: a });
    return o.ok ? (await o.json()).offers : Promise.reject(o.status);
  }
  _getStorageItem(e) {
    if (e) {
      if (this.persist === "cookie") return at(e);
      if (this.persist === "localstorage") return this.storage?.getItem(`${this.storagePrefix}.${e}`);
    }
  }
  _processLocationHash(e) {
    const t = /^\#([a-zA-Z0-9+\/]{200,}={0,2})$/;
    if (t.test(e)) {
      const r = e.replace(t, "$1");
      try {
        const { itre: s, musicUserToken: n, cid: a } = JSON.parse(atob(r));
        ((this.restrictedEnabled = s && s === "1"), (this.userToken = n), (this.cid = a));
      } catch {}
      history.replaceState(null, document.title, " ");
    }
  }
  _removeStorageItem(e) {
    if (this.persist === "cookie") this._removeCookieFromDomains(e);
    else if (this.persist === "localstorage") return this.storage?.removeItem(`${this.storagePrefix}.${e}`);
  }
  _removeCookieFromDomains(e, t = window) {
    (ue.debug("Calling removeCookie", e), fs(e));
    const { hostname: r } = t.location,
      s = r.split(".");
    if (s.length && (s.shift(), s.length > 2))
      for (let n = s.length; n > 2; n--) {
        const a = s.join(".");
        (s.shift(), ue.debug("Calling removeCookie", e, t, a), fs(e, t, a));
      }
  }
  _reset(e = se.NOT_DETERMINED) {
    ((this._authorizationStatus = e),
      (this._cids = {}),
      (this._dispatchedSubscribeView = !1),
      (this._restrictedEnabled = void 0),
      (this._storefrontCountryCode = void 0),
      this._getIsActiveSubscription.updateCache(void 0),
      Object.keys(Qr).forEach((t) => {
        this._removeStorageItem(Qr[t]);
      }),
      this._removeStorageItem(V.RESTRICTIONS_ENABLED),
      this._removeStorageItem(V.USER_TOKEN),
      this._removeStorageItem(V.STOREFRONT_COUNTRY_CODE),
      (this._dynamicUserToken = void 0),
      (this._me = null),
      (this.privacyAcknowledgements = void 0));
  }
  _setStorageItem(e, t) {
    if (this.persist === "cookie")
      return this.reflector?.skipJsCookieWrite(e)
        ? void 0
        : (ue.debug("Calling setCookie from _setStorageItem", e, t),
          cn(e, t, "/", 180, void 0, gl(window.location.hostname)));
    if (this.persist === "localstorage") return this.storage?.setItem(`${this.storagePrefix}.${e}`, t);
  }
  async _webPlayerLogout() {
    const e = this.logoutURL;
    if (!e) return;
    const t = new Headers({
      Authorization: `Bearer ${this.developerToken}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      [`X-Apple-${pt}`]: `${this.userToken}`,
    });
    Qi && (t.delete(`X-Apple-${pt}`), t.append(pt, this.userToken || ""));
    const r = await this.fetch(e, { method: "POST", headers: t, credentials: Qi ? "include" : "same-origin" });
    return r && !r.ok ? Promise.reject(r.status) : r.json();
  }
}
fp([Yh(15 * 60)], Tl.prototype, "_getIsActiveSubscription");
var E = ((i) => (
    (i[(i.none = 0)] = "none"),
    (i[(i.loading = 1)] = "loading"),
    (i[(i.playing = 2)] = "playing"),
    (i[(i.paused = 3)] = "paused"),
    (i[(i.stopped = 4)] = "stopped"),
    (i[(i.ended = 5)] = "ended"),
    (i[(i.seeking = 6)] = "seeking"),
    (i[(i.waiting = 8)] = "waiting"),
    (i[(i.stalled = 9)] = "stalled"),
    (i[(i.completed = 10)] = "completed"),
    i
  ))(E || {}),
  ae = ((i) => ((i[(i.pictureinpicture = 0)] = "pictureinpicture"), (i[(i.inline = 1)] = "inline"), i))(ae || {});
function Tr() {
  let i, e;
  return {
    promise: new Promise(function (n, a) {
      ((i = n), (e = a));
    }),
    resolve: function (n) {
      i?.(n);
    },
    reject: function (n) {
      e?.(n);
    },
  };
}
const El = "explicit",
  kl = [
    "contributors",
    "modalities",
    "musicMovie",
    "musicVideo",
    "podcast-episodes",
    "radioStation",
    "song",
    "uploaded-audios",
    "uploadedAudio",
    "uploaded-videos",
    "uploadedVideo",
    "workouts",
    "workout-programs",
  ],
  gp = "mediaItemStateDidChange",
  vp = "mediaItemStateWillChange",
  Ds = { mediaItemStateDidChange: gp, mediaItemStateWillChange: vp },
  Sl = new It("media-item");
function rr(i) {
  let e = i.id;
  const t = i.attributes ?? {};
  let r = "";
  const s = t.name || t.title;
  return (
    $(s) || (r += s),
    $(t.albumName) || (r += " - " + t.albumName),
    $(t.artistName) || (r += " - " + t.artistName),
    r !== "" && (e += ` (${r})`),
    e
  );
}
var oe = ((i) => (
    (i[(i.none = 0)] = "none"),
    (i[(i.preview = 1)] = "preview"),
    (i[(i.unencryptedFull = 2)] = "unencryptedFull"),
    (i[(i.encryptedFull = 3)] = "encryptedFull"),
    i
  ))(oe || {}),
  x = ((i) => (
    (i[(i.none = 0)] = "none"),
    (i[(i.loading = 1)] = "loading"),
    (i[(i.ready = 2)] = "ready"),
    (i[(i.playing = 3)] = "playing"),
    (i[(i.ended = 4)] = "ended"),
    (i[(i.unavailable = 5)] = "unavailable"),
    (i[(i.restricted = 6)] = "restricted"),
    (i[(i.error = 7)] = "error"),
    (i[(i.unsupported = 8)] = "unsupported"),
    i
  ))(x || {});
const {
    none: Pl,
    loading: Ra,
    ready: Ca,
    playing: Da,
    ended: Jr,
    unavailable: Zr,
    restricted: Fi,
    error: ti,
    unsupported: Ki,
  } = x,
  Il = {
    [Pl]: { allowed: [Ra], unknown: [Jr, Zr, Fi, ti, Ki] },
    [Ra]: { allowed: [Ca, Fi, ti, Ki], unknown: [] },
    [Ca]: { allowed: [Da], unknown: [ti] },
    [Da]: { allowed: [Jr, ti], unknown: [Zr, Fi, Ki] },
    [Jr]: { allowed: [], unknown: [] },
    [Zr]: { allowed: [], unknown: [] },
    [Fi]: { allowed: [], unknown: [] },
    [ti]: { allowed: [], unknown: [] },
    [Ki]: { allowed: [], unknown: [] },
  },
  Oa = (i) => x[i],
  bp = (i, e) => Il[i].allowed.includes(e),
  _p = (i, e) => Il[i].unknown.includes(e),
  Tp = (i = Pl) => {
    const e = {
      current: i,
      set: function (t) {
        const { current: r } = e;
        if (!bp(r, t)) {
          const s = _p(r, t);
          Sl.debug(
            `MediaItem.state was changed from ${Oa(r)} to ${Oa(t)}`,
            s ? "but it is unknown whether it should be allowed or not." : "and it should not be happening",
          );
        }
        e.current = t;
      },
    };
    return e;
  },
  { mediaItemStateDidChange: Ma, mediaItemStateWillChange: La } = Ds;
class fi extends Pt {
  id;
  type;
  contentType;
  playables;
  channels;
  assetURL;
  hlsMetadata = {};
  flavor;
  currentKeyPlay;
  keyPlayShelf;
  keyServerQueryParameters;
  podpafMetrics;
  attributes = {};
  playbackType = oe.none;
  href;
  relationships;
  _container;
  _context;
  _releaseDate;
  _state = Tp();
  _stateDidChange;
  _stateWillChange;
  assets = [];
  keyURLs;
  constructor(e = {}) {
    (super([Ma, La]), Sl.debug("media-item: creating Media Item with options:", e));
    const t = "song";
    (e.id && e.attributes
      ? (Object.assign(this, e), (this.type = this.playParams?.kind ? this.playParams.kind : this.type || t))
      : ((this.id = e.id || $t()),
        (this.type = e.type || t),
        (this.attributes = { playParams: { id: this.id, kind: this.type } })),
      (this.contentType = e.contentType),
      (this._context = e.context || {}),
      e.container
        ? (this._container = e.container)
        : e.containerId && e.containerType && (this._container = { id: e.containerId, type: e.containerType }));
  }
  get ageGatePolicy() {
    return this.defaultPlayable?.ageGatePolicy;
  }
  get albumInfo() {
    const { albumName: e, artistName: t } = this,
      r = [];
    return (t && r.push(t), e && r.push(e), r.join(" - "));
  }
  get albumName() {
    return this.attributes.albumName;
  }
  get artistName() {
    return this.attributes.genreNames &&
      this.attributes.genreNames.indexOf("Classical") > -1 &&
      this.attributes.composerName
      ? this.attributes.composerName
      : this.attributes.artistName;
  }
  get artwork() {
    return this.attributes.artwork ?? this.attributes.images?.coverArt16X9;
  }
  get artworkURL() {
    if (this.artwork && this.artwork.url) return this.artwork.url;
  }
  get canPlay() {
    return this.isPlayable && this.isReady;
  }
  get container() {
    return this._container;
  }
  set container(e) {
    this._container = e;
  }
  get contentRating() {
    return this.attributes.contentRating;
  }
  get context() {
    return this._context;
  }
  set context(e) {
    this._context = e;
  }
  get defaultPlayable() {
    return this.playables?.[0];
  }
  get discNumber() {
    return this.attributes.discNumber;
  }
  get hasContainerArtwork() {
    return (
      this.container &&
      this.container.attributes &&
      this.container.attributes.artwork &&
      this.container.attributes.artwork.url
    );
  }
  get hasPlaylistContainer() {
    return this.container && this.container.type === "playlists" && this.container.attributes;
  }
  get supportsLinearScrubbing() {
    return this.isLinearStream && this.defaultPlayable?.assets?.streamCapability?.supportsLinearScrubbing === !0;
  }
  get isAssetScrubbingDisabled() {
    return this.isLinearStream ? !this.supportsLinearScrubbing : !1;
  }
  get isLinearStream() {
    return td(this);
  }
  get isAlgoStation() {
    return Ju(this);
  }
  get isRadioStation() {
    return Ei(this);
  }
  get isRadioEpisode() {
    return an(this);
  }
  get isLiveRadioStation() {
    return zi(this);
  }
  get isLiveAudioStation() {
    return zi(this, "audio");
  }
  get isLiveVideoStation() {
    return zi(this, "video");
  }
  get isAOD() {
    return Zu(this);
  }
  get isSong() {
    return er(this);
  }
  get isPodcastEpisode() {
    return mr(this);
  }
  get info() {
    return `${this.title} - ${this.albumInfo}`;
  }
  get isCloudItem() {
    return this.isLibraryItem;
  }
  get isLibrary() {
    return this.playParams?.isLibrary === !0 || hi(this.playParams?.id) || hi(this.id);
  }
  get isLibraryItem() {
    return this.isLibrary;
  }
  get isCloudUpload() {
    return this.isLibraryItem && this.playParams.reporting === !1 && this.playParams.catalogId === void 0;
  }
  get isExplicitItem() {
    return this.contentRating === El;
  }
  get isLoading() {
    return this.state === x.loading;
  }
  get isPlayableMediaType() {
    return this.isUTS || kl.indexOf(this.type) !== -1;
  }
  get isPlayable() {
    return this.isUTS
      ? !0
      : this.isPlayableMediaType
        ? this.isLiveRadioStation || this.isRadioEpisode || this.hasOffersHlsUrl
          ? !0
          : this.needsPlayParams
            ? !!this.playParams
            : !!this.rawAssetUrl || !!this.attributes.previews?.length
        : !1;
  }
  get isPlaying() {
    return this.state === x.playing;
  }
  get isPreparedToPlay() {
    const e = Lt(this.catalogId) && !$(this.catalogId),
      t = Lt(this.assetURL) && !$(this.assetURL),
      r = !!(
        this.keyURLs &&
        !$(this.keyURLs["hls-key-cert-url"]) &&
        !$(this.keyURLs["hls-key-server-url"]) &&
        !$(this.keyURLs["widevine-cert-url"])
      );
    return this.type === "song"
      ? e && t && r
      : this.isUTS
        ? (t && r) || this.playRawAssetURL
        : t || this.playRawAssetURL;
  }
  get isrc() {
    return this.attributes.isrc;
  }
  get isReady() {
    return this.state === x.ready;
  }
  get isRestricted() {
    return this.state === x.restricted;
  }
  get isUTS() {
    return !!this.defaultPlayable;
  }
  get isUnavailable() {
    return this.state === x.unavailable;
  }
  get needsPlayParams() {
    return ["musicMovie", "musicVideo", "song"].includes(this.type);
  }
  get normalizedType() {
    return id(this.type);
  }
  get offers() {
    return this.attributes.offers;
  }
  get offersHlsUrl() {
    const { offers: e } = this;
    return e?.find((r) => !!r.hlsUrl?.length)?.hlsUrl;
  }
  get hasOffersHlsUrl() {
    return Lt(this.offersHlsUrl) && !$(this.offersHlsUrl);
  }
  get rawAssetUrl() {
    return this.attributes.assetUrl;
  }
  get playbackDuration() {
    return this.attributes.durationInMillis || this.attributes.durationInMilliseconds;
  }
  get playEvent() {
    return this.defaultPlayable?.playEvent;
  }
  get playlistArtworkURL() {
    return this.hasPlaylistContainer && this.hasContainerArtwork
      ? this.container?.attributes?.artwork?.url
      : this.artworkURL;
  }
  get playlistName() {
    return this.hasPlaylistContainer ? this.container?.attributes?.name : this.albumName;
  }
  get playParams() {
    return this.attributes.playParams;
  }
  get isPurchasedSong() {
    return !!this.playParams?.purchasedId && this.isSong;
  }
  get playRawAssetURL() {
    return (this.isCloudUpload || !!this.rawAssetUrl) && !this.isPurchasedSong;
  }
  get previewURL() {
    return (
      this.attributes?.previews?.[0]?.url ||
      this.attributes?.previews?.[0]?.hlsUrl ||
      this.attributes?.trailers?.[0]?.assets?.hlsUrl ||
      this.attributes?.movieClips?.[0]?.hlsUrl ||
      this.attributes?.video?.hlsUrl
    );
  }
  get rating() {
    return this.attributes.rating;
  }
  get releaseDate() {
    if (this._releaseDate) return this._releaseDate;
    if (this.attributes && (this.attributes.releaseDate || this.attributes.releaseDateTime)) {
      const e = this.attributes.releaseDate || this.attributes.releaseDateTime;
      return ((this._releaseDate = /^\d{4}-\d{1,2}-\d{1,2}/.test(e) ? new Date(e) : void 0), this._releaseDate);
    }
  }
  set releaseDate(e) {
    typeof e == "string"
      ? (this._releaseDate = /^\d{4}-\d{1,2}-\d{1,2}/.test(e) ? new Date(e) : void 0)
      : typeof e == "number"
        ? (this._releaseDate = new Date(e))
        : (this._releaseDate = e);
  }
  get catalogId() {
    return this.playParams?.isLibrary === !0 ? this.playParams?.catalogId : this.playParams?.id;
  }
  get state() {
    return this._state.current;
  }
  set state(e) {
    const t = { oldState: this._state.current, state: e };
    (this._stateWillChange && this._stateWillChange(this),
      this.dispatchEvent(La, t),
      this._state.set(e),
      this._stateDidChange && this._stateDidChange(this),
      this.dispatchEvent(Ma, t));
  }
  get title() {
    return this.attributes.name || this.attributes.title;
  }
  get trackNumber() {
    return this.attributes.trackNumber;
  }
  beginMonitoringStateDidChange(e) {
    this._stateDidChange = e;
  }
  beginMonitoringStateWillChange(e) {
    this._stateWillChange = e;
  }
  endMonitoringStateDidChange() {
    this._stateDidChange = void 0;
  }
  endMonitoringStateWillChange() {
    this._stateWillChange = void 0;
  }
  isEqual(e) {
    return this.id === e.id && this.type === e.type && this.attributes === e.attributes;
  }
  resetState() {
    (this.endMonitoringStateWillChange(), this.endMonitoringStateDidChange(), (this.state = x.none));
  }
  restrict() {
    this.isExplicitItem && ((this.state = x.restricted), this._removePlayableData());
  }
  notSupported() {
    ((this.state = x.unsupported), this._removePlayableData());
  }
  updateFromLoadError(e) {
    switch (e.reason) {
      case p.Reason.CONTENT_RESTRICTED:
        this.state = x.restricted;
        break;
      case p.Reason.CONTENT_UNAVAILABLE:
        this.state = x.unavailable;
        break;
      default:
        this.state = x.error;
    }
  }
  _removePlayableData() {
    (delete this.attributes?.playParams, delete this.attributes?.previews, delete this.attributes?.trailers);
  }
  toString() {
    const { name: e, title: t, artistName: r } = this.attributes ?? {};
    return `<MediaItem id="${this.id}" title="${e ?? t ?? "-"}" artist="${r ?? "-"}" />`;
  }
}
const T = () => (i, e, t) => {
    if (t === void 0 || typeof t.value != "function")
      throw new TypeError(`Only methods can be decorated with @Bind, but ${e} is not a method.`);
    return {
      configurable: !0,
      get: function () {
        const r = t.value.bind(this);
        return (Object.defineProperty(this, e, { value: r, configurable: !0, writable: !0 }), r);
      },
    };
  },
  u = new It("player"),
  _t = "mk-player-tsid",
  wl = "apple-music-video-container",
  Al = 'audio/mp4;codecs="mp4a.40.2"',
  Ep = 'video/mp4;codecs="avc1.42E01E"',
  Os = "mk-audio-track",
  Ms = "mk-text-track",
  Rl = "mk-video-track",
  rt = "Off",
  Bi = "disabled",
  xe = "showing",
  f = {
    audioTrackAdded: "audioTrackAdded",
    audioTrackChanged: "audioTrackChanged",
    audioTrackRemoved: "audioTrackRemoved",
    bufferedProgressDidChange: "bufferedProgressDidChange",
    drmUnsupported: "drmUnsupported",
    forcedTextTrackChanged: "forcedTextTrackChanged",
    mediaCanPlay: "mediaCanPlay",
    mediaElementCreated: "mediaElementCreated",
    mediaPlaybackError: "mediaPlaybackError",
    nowPlayingItemDidChange: "nowPlayingItemDidChange",
    nowPlayingItemWillChange: "nowPlayingItemWillChange",
    metadataDidChange: "metadataDidChange",
    hlsDaterangeUpdated: "player.hls.daterangeUpdated",
    playbackBitrateDidChange: "playbackBitrateDidChange",
    playbackDurationDidChange: "playbackDurationDidChange",
    playbackProgressDidChange: "playbackProgressDidChange",
    playbackRateDidChange: "playbackRateDidChange",
    playbackStateDidChange: "playbackStateDidChange",
    playbackStateWillChange: "playbackStateWillChange",
    playbackTargetAvailableDidChange: "playbackTargetAvailableDidChange",
    playbackTargetIsWirelessDidChange: "playbackTargetIsWirelessDidChange",
    playbackTimeDidChange: "playbackTimeDidChange",
    playbackVolumeDidChange: "playbackVolumeDidChange",
    playerTypeDidChange: "playerTypeDidChange",
    presentationModeDidChange: "presentationModeDidChange",
    primaryPlayerDidChange: "primaryPlayerDidChange",
    textTrackAdded: "textTrackAdded",
    textTrackChanged: "textTrackChanged",
    textTrackRemoved: "textTrackRemoved",
    timedMetadataDidChange: "timedMetadataDidChange",
    videoTrackAdded: "videoTrackAdded",
    videoTrackChanged: "videoTrackChanged",
    videoTrackRemoved: "videoTrackRemoved",
  },
  kp = ["exitFullscreen", "webkitExitFullscreen", "mozCancelFullScreen", "msExitFullscreen"],
  Sp = ["fullscreenElement", "webkitFullscreenElement", "mozFullScreenElement", "msFullscreenElement"],
  Pp = ["requestFullscreen", "webkitRequestFullscreen", "mozRequestFullScreen", "msRequestFullscreen"],
  sr = () => Promise.resolve(),
  Ip = (i) => {
    if (typeof i > "u") return sr;
    const e = kp.find((t) => typeof i.prototype[t] == "function");
    return typeof e != "string" ? sr : (t = self.document) => t?.[e]?.();
  },
  wp = Ip(Document),
  Ap = (i) => {
    if (typeof i > "u") return () => !1;
    const e = Sp.find((t) => t in i.prototype);
    return typeof e != "string" ? () => !1 : (t = self.document) => !!t[e];
  },
  Cl = Ap(Document),
  Rp = (i) => {
    if (typeof i > "u") return sr;
    const e = Pp.find((t) => typeof i.prototype[t] == "function");
    return typeof e != "string" ? sr : (t) => t?.[e]();
  },
  Cp = Rp(HTMLElement);
class gn {
  constructor(e) {
    this.player = e;
  }
  async exit() {
    if (this.isInFullscreen()) return this.stopDispatchingEvents(() => this.exitFullscreen());
  }
  async request(e) {
    if (e !== void 0) return this.stopDispatchingEvents(() => this.requestFullscreenForElement(e));
  }
  async stopDispatchingEvents(e) {
    return this.player.windowHandlers.stopListeningToVisibilityChanges(e);
  }
  exitFullscreen() {
    return wp();
  }
  isInFullscreen() {
    return Cl();
  }
  requestFullscreenForElement(e) {
    return Cp(e);
  }
}
class Dp {
  ended = !1;
  start() {
    u.warn("seeker.start is not supported in this playback method");
  }
  end() {
    u.warn("seeker.end is not supported in this playback method");
  }
  seekToTime(e) {
    return (u.warn("seekToTime is not supported in this playback method"), Promise.resolve());
  }
}
class Er {
  _ended = !1;
  _lastSeekedTime = -1;
  _player;
  _startTime = -1;
  _currentItem;
  constructor(e) {
    (u.debug("seeker: new"), (this._player = e));
  }
  get ended() {
    return this._ended;
  }
  get isEngagedInPlayback() {
    return !this._player.isStopped && !this._player.isPaused;
  }
  get stillPlayingSameItem() {
    return this._currentItem === this._player.nowPlayingItem;
  }
  end() {
    if ((u.debug("seeker: end"), this._startTime === -1)) {
      u.warn("seeker: Cannot end a seeker before starting it.");
      return;
    }
    if (this._ended) {
      u.warn("seeker: Cannot end the same seeker twice.");
      return;
    }
    (this.dispatchStartEvent(), this.dispatchEndEvent());
  }
  async seekToTime(e) {
    if ((u.debug("seeker: seekToTime", e), this.ended)) {
      u.warn("seeker: Cannot seek once the seeker has ended");
      return;
    }
    return (
      this.stillPlayingSameItem || ((this._currentItem = this._player.nowPlayingItem), (this._startTime = 0)),
      (this._lastSeekedTime = e),
      this._player.seekToTime(e)
    );
  }
  start() {
    if ((u.debug("seeker: start"), this._startTime !== -1)) {
      u.warn("seeker: Cannot start same seeker twice");
      return;
    }
    ((this._currentItem = this._player.nowPlayingItem),
      (this._startTime = this._player.currentPlaybackTime),
      (this._lastSeekedTime = this._startTime));
  }
  dispatch(e, t) {
    if (!this.isEngagedInPlayback) {
      u.debug("seeker: do not dispatch because isEngagedInPlayback", this.isEngagedInPlayback);
      return;
    }
    (u.debug("seeker: dispatch", e), this._player.dispatch(e, t));
  }
  dispatchStartEvent() {
    (this.stillPlayingSameItem || ((this._startTime = 0), (this._lastSeekedTime = 0)),
      this.dispatch(S.playbackScrub, { item: this._currentItem, position: this._startTime }));
  }
  dispatchEndEvent() {
    ((this._ended = !0),
      this.dispatch(S.playbackScrub, {
        item: this._currentItem,
        position: this._lastSeekedTime,
        endReasonType: I.SCRUB_END,
      }));
  }
}
var Op = Object.defineProperty,
  Mp = Object.getOwnPropertyDescriptor,
  vn = (i, e, t, r) => {
    for (var s = Mp(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Op(e, t, s), s);
  };
const {
  visibilityChangeEvent: nr,
  visibilityState: Ls,
  unloadEventName: Na,
} = (() => {
  let i = "visibilitychange",
    e = "visibilityState";
  typeof document.mozHidden < "u"
    ? ((i = "mozvisibilitychange"), (e = "mozVisibilityState"))
    : typeof document.msHidden < "u"
      ? ((i = "msvisibilitychange"), (e = "msVisibilityState"))
      : document.webkitHidden && ((i = "webkitvisibilitychange"), (e = "webkitVisibilityState"));
  const t = "onpagehide" in window ? "pagehide" : "unload";
  return { visibilityChangeEvent: i, visibilityState: e, unloadEventName: t };
})();
class wt {
  player;
  runtimeEnvironment;
  dispatchVisibilityChanges = !0;
  constructor(e, t) {
    ((this.player = e), (this.runtimeEnvironment = t));
  }
  activate(e = self, t = self.document) {
    (t.addEventListener(nr, this.visibilityChanged),
      e.addEventListener("storage", this.storage, !1),
      e.addEventListener(Na, this.windowUnloaded));
  }
  deactivate() {
    (document.removeEventListener(nr, this.visibilityChanged),
      window.removeEventListener("storage", this.storage),
      window.removeEventListener(Na, this.windowUnloaded));
  }
  async stopListeningToVisibilityChanges(e) {
    this.dispatchVisibilityChanges = !1;
    const t = await e();
    return ((this.dispatchVisibilityChanges = !0), t);
  }
  dispatch(e, t = {}) {
    this.player.dispatch(e, t);
  }
  storage({ key: e, newValue: t }) {
    e === _t && this.player.tsidChanged(t);
  }
  visibilityChanged(e) {
    const t = e.target[Ls];
    (u.info("dc visibilityState", t, e, Cl()),
      this.runtimeEnvironment.os.isIOS &&
        this.dispatchVisibilityChanges &&
        (t === "hidden"
          ? this.dispatch(S.playerExit, { item: this.player.nowPlayingItem, position: this.player.currentPlaybackTime })
          : t === "visible" && this.dispatch(S.playerActivate)));
  }
  windowUnloaded() {
    this.player.isPlaying &&
      this.dispatch(S.playerExit, { item: this.player.nowPlayingItem, position: this.player.currentPlaybackTime });
  }
}
vn([T()], wt.prototype, "storage");
vn([T()], wt.prototype, "visibilityChanged");
vn([T()], wt.prototype, "windowUnloaded");
var Lp = Object.defineProperty,
  Np = Object.getOwnPropertyDescriptor,
  Up = (i, e, t, r) => {
    for (var s = Np(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Lp(e, t, s), s);
  };
const Ua = [
    "canplay",
    "durationchange",
    "ended",
    "error",
    "loadedmetadata",
    "loadstart",
    "pause",
    "play",
    "playing",
    "progress",
    "ratechange",
    "seeked",
    "seeking",
    "timeupdate",
    "volumechange",
    "waiting",
  ],
  xp = ["NotAllowedError", "NotSupportedError"];
class kr {
  id = $t();
  privateEnabled = !1;
  siriInitiated = !1;
  windowHandlers;
  _dispatcher;
  _buffer;
  services;
  _context;
  _currentBufferedProgress = 0;
  initialPlayingDate;
  initialPlaybackTime;
  _nowPlayingItem;
  _paused = !1;
  _playbackDidStart = !1;
  _playbackState = E.none;
  _stopped = !1;
  _bitrateCalculator;
  _currentPlaybackProgress = 0;
  _isPrimaryPlayer = !0;
  _playbackTargetAvailable = !1;
  _playbackTargetIsWireless = !1;
  _seeker;
  _serial = Date.now().toString();
  fullscreen;
  _isDestroyed = !1;
  _playbackErrorSubscription;
  _isInitialized = !1;
  _deferredPlay;
  constructor(e) {
    ((this.services = e.services),
      (this._dispatcher = e.services.dispatcher),
      (this._context = e.context || {}),
      (this.privateEnabled = e.privateEnabled || !1),
      (this.siriInitiated = e.siriInitiated || !1),
      (this._bitrateCalculator = e.services.bitrateCalculator),
      (this.windowHandlers = new wt(this, e.services.runtime)),
      (this.fullscreen = new gn(this)),
      (this._playbackErrorSubscription = this._dispatcher.subscribe(f.mediaPlaybackError, this.onPlaybackError)));
  }
  get bitrate() {
    return this._bitrateCalculator.bitrate;
  }
  get currentBufferedProgress() {
    return this._currentBufferedProgress;
  }
  get _currentDuration() {
    return this._targetElement.duration;
  }
  get _currentTime() {
    const e = this._targetElement.currentTime,
      r = this._buffer?.currentTimestampOffset ?? 0;
    return e - r;
  }
  get currentPlaybackDuration() {
    const e = this.nowPlayingItem;
    if (!e) return 0;
    const t = e.type === "podcast-episodes",
      r = e.playbackType === oe.encryptedFull || e.playbackType === oe.unencryptedFull,
      s = e.playbackDuration;
    return r && s && !t ? this.calculateTime(s / 1e3) : this.calculateTime(this._currentDuration);
  }
  get currentPlaybackTime() {
    return this.calculateTime(this._currentTime);
  }
  calculateTime(e = 0) {
    return Math.round(e);
  }
  get currentPlaybackTimeRemaining() {
    return this.currentPlaybackDuration - this.currentPlaybackTime;
  }
  get currentPlaybackProgress() {
    return this._currentPlaybackProgress || 0;
  }
  get hasMediaElement() {
    return this._targetElement instanceof HTMLElement && this._targetElement.parentNode !== null;
  }
  get isPaused() {
    return this._paused;
  }
  get isStopped() {
    return this._stopped;
  }
  get isPlaying() {
    return this.playbackState === E.playing;
  }
  get isPrimaryPlayer() {
    return this._isPrimaryPlayer;
  }
  set isPrimaryPlayer(e) {
    e !== this._isPrimaryPlayer &&
      ((this._isPrimaryPlayer = e),
      this._isPrimaryPlayer
        ? ge()?.setItem(_t, this._serial)
        : (this._dispatcher.publish(f.primaryPlayerDidChange, { target: this }), this.pause({ userInitiated: !1 })));
  }
  get isReady() {
    return this._targetElement.readyState !== 0;
  }
  get nowPlayingItem() {
    return this._nowPlayingItem;
  }
  set nowPlayingItem(e) {
    const t = this._dispatcher;
    if (typeof e > "u") {
      if (this._nowPlayingItem === void 0) return;
      (t.publish(f.nowPlayingItemWillChange, { item: e }),
        (this._nowPlayingItem = e),
        t.publish(f.nowPlayingItemDidChange, { item: e }));
      return;
    }
    const r = this._nowPlayingItem,
      s = this._buffer;
    r?.isEqual(e) ||
      (t.publish(f.nowPlayingItemWillChange, { item: e }),
      this.isPlaying && s?.currentItem !== e && this._pauseMedia(),
      r &&
        (u.debug("setting state to ended on ", r.title),
        (r.state = x.ended),
        r.endMonitoringStateDidChange(),
        r.endMonitoringStateWillChange()),
      (this._nowPlayingItem = e),
      u.debug("setting state to playing on ", e.title),
      (e.state = x.playing),
      e && e.info && this._setTargetElementTitle(e.info),
      t.publish(f.nowPlayingItemDidChange, { item: e }),
      t.publish(f.playbackDurationDidChange, {
        currentTarget: this._targetElement,
        duration: this.currentPlaybackDuration,
        target: this._targetElement,
        type: "durationchange",
      }));
  }
  get playbackRate() {
    return this._targetElement.playbackRate;
  }
  set playbackRate(e) {
    this._targetElement.playbackRate = e;
  }
  get defaultPlaybackRate() {
    return this._targetElement.defaultPlaybackRate;
  }
  set defaultPlaybackRate(e) {
    this._targetElement.defaultPlaybackRate = e;
  }
  get playbackState() {
    return this._playbackState;
  }
  setPlaybackState(e, t) {
    const r = this._playbackState;
    if (e === r) return;
    const s = { oldState: r, state: e, nowPlayingItem: t };
    (u.debug("BasePlayer.playbackState is changing", s),
      this._dispatcher.publish(f.playbackStateWillChange, s),
      (this._playbackState = e),
      this._dispatcher.publish(f.playbackStateDidChange, s));
  }
  get playbackTargetAvailable() {
    return window.WebKitPlaybackTargetAvailabilityEvent !== void 0 && this._playbackTargetAvailable;
  }
  set playbackTargetAvailable(e) {
    e !== this._playbackTargetAvailable &&
      ((this._playbackTargetAvailable = e),
      this._dispatcher.publish(f.playbackTargetAvailableDidChange, { available: e }));
  }
  get playbackTargetIsWireless() {
    return window.WebKitPlaybackTargetAvailabilityEvent !== void 0 && this._playbackTargetIsWireless;
  }
  set playbackTargetIsWireless(e) {
    e !== this._playbackTargetIsWireless &&
      ((this._playbackTargetIsWireless = e),
      this._dispatcher.publish(f.playbackTargetIsWirelessDidChange, { playing: e }));
  }
  get volume() {
    return this._targetElement.volume;
  }
  set volume(e) {
    this._targetElement.volume = e;
  }
  get isDestroyed() {
    return this._isDestroyed;
  }
  get isInitialized() {
    return this._isInitialized;
  }
  clearNextManifest() {
    this._buffer?.clearNextManifest();
  }
  async initialize() {
    if ((u.trace("BasePlayer.initialize"), this._isInitialized)) {
      u.warn("Player is already initialized");
      return;
    }
    (await this.initializeMediaElement(),
      await this.initializeExtension(),
      this.initializeEventHandlers(),
      this._dispatcher.publish(f.mediaElementCreated, this._targetElement),
      (this._isInitialized = !0));
  }
  initializeEventHandlers() {
    if ((this.windowHandlers.activate(), !this.hasMediaElement)) return;
    const e = this._targetElement;
    (window.WebKitPlaybackTargetAvailabilityEvent &&
      (e.addEventListener("webkitplaybacktargetavailabilitychanged", (t) => {
        this.playbackTargetAvailable = t.availability === "available";
      }),
      e.addEventListener("webkitcurrentplaybacktargetiswirelesschanged", (t) => {
        this.playbackTargetIsWireless = t.target === this._targetElement && !this.playbackTargetIsWireless;
      })),
      u.debug(`Adding event handlers to <HTMLMediaElement id=${this._targetElement.id} />`, this._targetElement),
      Ua.forEach((t) => e.addEventListener(t, this)),
      this._dispatcher.publish(S.playerActivate));
  }
  removeEventHandlers() {
    (u.trace("BasePlayer.removeEventHandlers()"),
      setTimeout(() => {
        (u.debug(`Removing event handlers from <HTMLMediaElement id=${this._targetElement.id} />`, this._targetElement),
          Ua.forEach((e) => this._targetElement.removeEventListener(e, this)),
          this.windowHandlers.deactivate());
      }, 0));
  }
  exitFullscreen() {
    return this.fullscreen.exit();
  }
  requestFullscreen(e) {
    return this.fullscreen.request(e);
  }
  newSeeker() {
    return (this._seeker?.end(), (this._seeker = new Er(this)), this._seeker);
  }
  async stop(e) {
    (u.debug("BasePlayer.stop", e),
      await this._waitForPendingPlay(),
      this.isPlaying &&
        (u.debug("BasePlayer.play dispatching playbackStop"),
        this.dispatch(S.playbackStop, {
          item: this.nowPlayingItem,
          position: this.currentPlaybackTime,
          startPosition: this.initialPlaybackTime,
          playingDate: this.currentPlayingDate,
          startPlayingDate: this.initialPlayingDate,
          ...e,
        })),
      await this.stopMediaAndCleanup());
  }
  async stopMediaAndCleanup(e = E.stopped) {
    (u.debug("BasePlayer.stopMediaAndCleanup", e),
      await this.stopMediaElement(),
      (this._stopped = !0),
      (this._paused = !1));
    const t = this.nowPlayingItem;
    ((this.nowPlayingItem = void 0),
      (this.initialPlayingDate = void 0),
      (this.initialPlaybackTime = void 0),
      this.setPlaybackState(e, t));
  }
  onPlaybackError(e, t) {
    (this.resetDeferredPlay(), this.stop({ endReasonType: I.FAILED_TO_LOAD, userInitiated: !1 }));
  }
  calculatePlaybackProgress() {
    const e = Math.round((this.currentPlaybackTime / this.currentPlaybackDuration || 0) * 100) / 100;
    this._currentPlaybackProgress !== e &&
      ((this._currentPlaybackProgress = e),
      this._dispatcher.publish(f.playbackProgressDidChange, { progress: this._currentPlaybackProgress }));
  }
  calculateBufferedProgress(e) {
    const t = Math.round((e / this.currentPlaybackDuration) * 100);
    this._currentBufferedProgress !== t &&
      ((this._currentBufferedProgress = t), this._dispatcher.publish(f.bufferedProgressDidChange, { progress: t }));
  }
  destroy() {
    if (
      (u.debug("BasePlayer.destroy()"),
      (this._isDestroyed = !0),
      this._playbackErrorSubscription?.unsubscribe(),
      !this.hasMediaElement)
    )
      return;
    const e = this._targetElement;
    (this.extension?.destroy(e), this.resetMediaElement(), this.removeEventHandlers(), e.parentNode?.removeChild(e));
  }
  async handleEvent(e) {
    e.type !== "timeupdate" && u.debug("BasePlayer.handleEvent: ", e.type, e);
    const { nowPlayingItem: t } = this;
    switch (((e.timestamp = Date.now()), e.type)) {
      case "canplay": {
        (this._dispatcher.publish(f.mediaCanPlay, e),
          this._playbackState === E.waiting && !this._targetElement.paused && this.setPlaybackState(E.playing, t));
        break;
      }
      case "durationchange": {
        this._targetElement.duration !== 1 / 0 &&
          ((e.duration = this.currentPlaybackDuration),
          this._dispatcher.publish(f.playbackDurationDidChange, e),
          this.calculatePlaybackProgress());
        break;
      }
      case "ended": {
        if ((u.debug('media element "ended" event'), this.nowPlayingItem?.isLinearStream)) {
          u.warn("ignoring ended event for linear stream", e);
          return;
        }
        if (this.isElementCleaned()) {
          u.debug('media element already cleaned, ignoring "ended" event');
          break;
        }
        const r = this.nowPlayingItem,
          s = r?.playbackDuration ? r.playbackDuration / 1e3 : this.currentPlaybackTime,
          n = this.currentPlayingDate;
        (await this.stopMediaAndCleanup(E.ended),
          this.dispatch(S.playbackStop, {
            item: r,
            position: s,
            playingDate: n,
            endReasonType: I.NATURAL_END_OF_TRACK,
          }));
        break;
      }
      case "error": {
        if (
          (u.error("Playback Error", e, this._targetElement.error),
          (this._targetElement.error?.code === 4 || this._targetElement.error?.code === 3) && !er(this.nowPlayingItem))
        )
          break;
        this._dispatcher.publish(f.mediaPlaybackError, new p(p.Reason.MEDIA_PLAYBACK, "Playback Error"));
        break;
      }
      case "loadedmetadata": {
        this._dispatcher.publish(f.metadataDidChange, e);
        break;
      }
      case "loadstart": {
        this.setPlaybackState(E.loading, t);
        break;
      }
      case "pause": {
        this.setPlaybackState(this._stopped ? E.stopped : E.paused, t);
        break;
      }
      case "play":
      case "playing": {
        ((this._paused = !1),
          (this._stopped = !1),
          (this.isPrimaryPlayer = !0),
          ge()?.setItem(_t, this._serial),
          this.setPlaybackState(E.playing, t));
        break;
      }
      case "progress": {
        const r = this._targetElement.buffered;
        (this.handleBufferStart(), r.length === 1 && r.start(0) === 0 && this.calculateBufferedProgress(r.end(0)));
        break;
      }
      case "ratechange": {
        this._dispatcher.publish(f.playbackRateDidChange, e);
        break;
      }
      case "seeked": {
        this._stopped
          ? this.setPlaybackState(E.stopped, t)
          : this._paused
            ? this.setPlaybackState(E.paused, t)
            : this.playbackState !== E.ended && this.setPlaybackState(E.playing, t);
        break;
      }
      case "seeking": {
        (this.playbackState === E.paused
          ? (this._paused = !0)
          : this.playbackState === E.stopped && (this._stopped = !0),
          this.playbackState !== E.ended && this.setPlaybackState(E.seeking, t));
        break;
      }
      case "timeupdate": {
        (this._dispatcher.publish(f.playbackTimeDidChange, {
          currentPlaybackDuration: this.currentPlaybackDuration,
          currentPlaybackTime: this.currentPlaybackTime,
          currentPlaybackTimeRemaining: this.currentPlaybackTimeRemaining,
        }),
          this.calculatePlaybackProgress());
        const r = this._buffer;
        r && (r.currentTime = this.currentPlaybackTime);
        break;
      }
      case "volumechange": {
        this._dispatcher.publish(f.playbackVolumeDidChange, e);
        break;
      }
      case "waiting": {
        this.isReady || this.setPlaybackState(E.waiting, t);
        break;
      }
    }
  }
  handleBufferStart() {
    const { _targetElement: e } = this;
    this.initialPlaybackTime !== void 0 ||
      e.paused ||
      e.buffered.length === 0 ||
      ((this.initialPlaybackTime = this.currentPlaybackTime),
      (this.initialPlayingDate = this.currentPlayingDate),
      u.debug("BasePlayer.handleBufferStart: setting initialPlaybackTime", this.initialPlaybackTime));
  }
  async pause(e = {}) {
    (await this._waitForPendingPlay(),
      this.isPlaying &&
        (await this._pauseMedia(),
        (this._paused = !0),
        this.dispatch(S.playbackPause, {
          item: this.nowPlayingItem,
          position: this.currentPlaybackTime,
          playingDate: this.currentPlayingDate,
          ...e,
        })));
  }
  async play(e = !0) {
    if ((u.debug("BasePlayer.play()"), !!this.nowPlayingItem))
      try {
        (await this._playMedia(),
          u.debug("BasePlayer.play dispatching playbackPlay"),
          this.dispatch(S.playbackPlay, {
            userInitiated: e,
            item: this.nowPlayingItem,
            position: this.currentPlaybackTime,
            playingDate: this.currentPlayingDate,
          }));
      } catch (t) {
        if (
          (t && xp.includes(t.name) && u.error("BasePlayer.play() rejected due to", t), t?.name === "NotAllowedError")
        )
          throw new p(
            p.Reason.USER_INTERACTION_REQUIRED,
            "Playback of media content requires user interaction first and cannot be automatically started on page load.",
          );
      }
  }
  preload() {
    return this._loadMedia();
  }
  showPlaybackTargetPicker() {
    this.playbackTargetAvailable && this._targetElement.webkitShowPlaybackTargetPicker();
  }
  dispatch(e, t) {
    (t.item === void 0 && (t.item = this.nowPlayingItem),
      Me(t, "isPlaying") || (t.isPlaying = this.isPlaying),
      this._dispatcher.publish(e, t));
  }
  tsidChanged(e) {
    e === void 0 || e === "" || (this.isPrimaryPlayer = e === this._serial);
  }
  async _waitForPendingPlay() {
    this._deferredPlay && (await this._deferredPlay.promise);
  }
  async _loadMedia() {
    (u.debug("BasePlayer._loadMedia", this._targetElement), this._targetElement.load());
  }
  async _pauseMedia() {
    this._targetElement.pause();
  }
  async _playAssetURL(e, t) {
    (u.debug("BasePlayer._playAssetURL", e), (this._targetElement.src = e));
    const r = this._loadMedia();
    if (t) {
      (u.debug("BasePlayer.loadOnly"), await r);
      return;
    }
    await this._playMedia();
  }
  async playItemFromUnencryptedSource(e, t, r, s) {
    (r?.startTime && (e += `#t=${r.startTime}`), t || this.startPlaybackSequence());
    const n = t ? void 0 : this._deferredPlay;
    try {
      await this._playAssetURL(e, t);
    } catch (a) {
      throw (n?.resolve(void 0), n !== void 0 && this._deferredPlay === n && (this._deferredPlay = void 0), a);
    }
    return this.finishPlaybackSequence();
  }
  async _playMedia() {
    u.debug("BasePlayer._playMedia", this._targetElement, this.extension);
    try {
      (await this._targetElement.play(), (this._playbackDidStart = !0));
    } catch (e) {
      throw (u.error("BasePlayer._playMedia: targetElement.play() rejected", e), e);
    }
  }
  _setTargetElementTitle(e) {
    this.hasMediaElement && (this._targetElement.title = e);
  }
  resetDeferredPlay() {
    this._deferredPlay = void 0;
  }
  async stopMediaElement() {
    (u.trace("BasePlayer.stopMediaElement()"),
      this.hasMediaElement &&
        (u.debug(`Stopping HTMLMediaElement id=${this._targetElement.id}`, this._targetElement),
        this._targetElement.pause(),
        this.resetMediaElement()));
  }
  resetMediaElement() {
    u.trace("BasePlayer.cleanupElement()");
    const e = this._targetElement;
    if (!e || this.isElementCleaned()) {
      u.debug("No HTMLMediaElement to reset");
      return;
    }
    (u.debug("Resetting HTMLMediaElement", e),
      (e.currentTime = 0),
      e.removeAttribute("src"),
      e.removeAttribute("title"));
  }
  isElementCleaned() {
    const e = this._targetElement;
    return e ? e.currentTime === 0 && e.src === "" && e.title === "" : !0;
  }
  finishPlaybackSequence() {
    u.debug("BasePlayer.finishPlaybackSequence", this._deferredPlay);
    const e = this._deferredPlay?.resolve(void 0);
    return ((this._deferredPlay = void 0), e);
  }
  startPlaybackSequence() {
    return (
      u.debug("BasePlayer.startPlaybackSequence", this._deferredPlay),
      this._deferredPlay && (u.warn("Previous playback sequence not cleared"), this.finishPlaybackSequence()),
      (this._deferredPlay = Tr()),
      this._deferredPlay.promise
    );
  }
  toString() {
    return `<${this.constructor.name} id="${this.id}" isInitialized=${this.isInitialized} isDestroyed=${this.isDestroyed} />`;
  }
}
Up([T()], kr.prototype, "onPlaybackError");
function Si(i, e) {
  if (i.type === "Preview" && !$(i.previewURL, { trim: !0 })) return i.previewURL;
  if (!i.assetURL) throw new Error("Cannot generate asset URL");
  const t = {};
  return (
    i.isUTS && (t.vsgn = "all"),
    e?.startOver && (t.startOver = !0),
    e?.bingeWatching && (t.bingeWatching = !0),
    e?.drmUsed && (t.drmUsed = e.drmUsed),
    i.supportsLinearScrubbing && (t.linearScrubbingSupported = !0),
    i.assetURL.match(/xapsub=accepts-css/) || (t.xapsub = "accepts-css"),
    gr(i.assetURL, t)
  );
}
var F = ((i) => (
    (i.playbackLicenseError = "playbackLicenseError"),
    (i.playbackSessionError = "playbackSessionError"),
    (i.manifestParsed = "manifestParsed"),
    (i.audioCodecIdentified = "audioCodecIdentified"),
    (i.audioTracksSwitched = "audioTracksSwitched"),
    (i.audioTracksUpdated = "audioTracksUpdated"),
    (i.textTracksSwitched = "textTracksSwitched"),
    (i.textTracksUpdated = "textTracksUpdated"),
    (i.inlineStylesParsed = "inlineStylesParsed"),
    (i.itemPlaying = "itemPlaying"),
    (i.levelUpdated = "levelUpdated"),
    (i.videoTracksUpdated = "videoTracksUpdated"),
    (i.videoTracksSwitched = "videoTracksSwitched"),
    i
  ))(F || {}),
  xt = ((i) => ((i.MP4 = "audio/mp4"), (i.AVC1 = "video/mp4"), i))(xt || {}),
  Fp = ((i) => (
    (i.Home = "com.apple.amp.appletv.home-team-radio"),
    (i.Away = "com.apple.amp.appletv.away-team-radio"),
    i
  ))(Fp || {});
const Kp = "com.apple.amp.appletv.identifier",
  Dl = "public.accessibility.describes-video",
  Bp = "public.accessibility.sign-language-interpretation";
function Vp(i) {
  return (i.MediaSelectionOptionsTaggedMediaCharacteristics ?? []).includes(Dl);
}
function Hp(i) {
  return i.characteristics !== void 0 && i.characteristics.includes("com.apple.amp.appletv.home-team-radio");
}
function $p(i) {
  return i.characteristics !== void 0 && i.characteristics.includes("com.apple.amp.appletv.away-team-radio");
}
function xT(i) {
  return i.characteristics?.find((e) => e.startsWith(Kp));
}
function Ns(i) {
  return { label: i.label, kind: i.kind, language: i.language };
}
function Ol(i, e) {
  bd(i, Ns(e));
}
function Sr(i) {
  return vd(i);
}
function Dt(i, e) {
  const t = Ns(i),
    r = Ns(e);
  for (const s of Object.keys(t)) if (t[s] !== r[s]) return !1;
  return !0;
}
function es(i) {
  return qp(i)
    ? i
    : {
        MediaSelectionOptionsExtendedLanguageTag: i.lang ?? "",
        MediaSelectionOptionsIsDefault: !!i.default,
        MediaSelectionOptionsDisplaysNonForcedSubtitles: i.forced ? 0 : 1,
        MediaSelectionOptionsInterstitialId: i.interstitialId,
        MediaSelectionOptionsPersistentID: i.persistentID ?? -1,
        MediaSelectionOptionsName: i.name,
        MediaSelectionOptionsTaggedMediaCharacteristics: i.characteristics ?? [],
        MediaSelectionOptionsMediaType: i.mediaType,
      };
}
function qp(i) {
  return typeof i == "object" && i !== null && "MediaSelectionOptionsExtendedLanguageTag" in i;
}
function bn(i, e) {
  if (!e?.language) return;
  const t = e.kind === "description",
    r = i.filter((s) => s.MediaSelectionOptionsExtendedLanguageTag === e.language && Vp(s) === t);
  return !("id" in e) || r.length === 1 ? r[0] : r.find((s) => s.MediaSelectionOptionsPersistentID === e.id);
}
function jp(i) {
  return i.find((e) => e.MediaSelectionOptionsIsDefault);
}
function Ml(i, e) {
  return bn(i, Sr(e));
}
function xa(i, e) {
  return Ll(i, Os, e);
}
function Wp(i, e) {
  return Ll(i, Rl, e);
}
function Ll(i, e, t) {
  return bn(i, t) ?? Ml(i, e) ?? jp(i) ?? i[0];
}
function ts(i, e, t) {
  return bn(i, t) ?? Ml(i, Ms) ?? Gp(i, e);
}
function Gp(i, e) {
  if (!e) return;
  const t = e.MediaSelectionOptionsExtendedLanguageTag;
  return i.find(
    (r) => r.MediaSelectionOptionsDisplaysNonForcedSubtitles === 0 && r.MediaSelectionOptionsExtendedLanguageTag === t,
  );
}
function _n(i) {
  return {
    id: i.MediaSelectionOptionsPersistentID,
    label: i.MediaSelectionOptionsName,
    language: i.MediaSelectionOptionsExtendedLanguageTag,
    interstitialId: i.MediaSelectionOptionsInterstitialId,
    isDefault: i.MediaSelectionOptionsIsDefault,
  };
}
function Yp(i) {
  const e = i.MediaSelectionOptionsTaggedMediaCharacteristics,
    t = (e ?? []).includes(Dl) ? "description" : "main";
  return { ..._n(i), enabled: !1, kind: t, characteristics: e };
}
function zp(i) {
  const e = i.MediaSelectionOptionsTaggedMediaCharacteristics,
    t = (e ?? []).includes(Bp) ? "sign" : "main";
  return { ..._n(i), enabled: !1, kind: t, characteristics: e };
}
function Fa(i) {
  let e;
  return (
    i.MediaSelectionOptionsTaggedMediaCharacteristics?.includes("public.accessibility.describes-music-and-sound")
      ? (e = "captions")
      : (e = i.MediaSelectionOptionsMediaType === "clcp" ? "captions" : "subtitles"),
    { ..._n(i), mode: "disabled", kind: e }
  );
}
class Qp {
  constructor(e, t, r) {
    if (((this.mediaElement = e), (this.dispatcher = t), (this.extensionTracks = r), this.extensionTracks))
      (u.debug("MEDIA_TRACK Initializing audio track manager for hls track events"),
        (this.onExtensionAudioTracksUpdated = this.onExtensionAudioTracksUpdated.bind(this)),
        (this.onExtensionAudioTrackSwitched = this.onExtensionAudioTrackSwitched.bind(this)),
        this.extensionTracks.addEventListener(F.audioTracksUpdated, this.onExtensionAudioTracksUpdated),
        this.extensionTracks.addEventListener(F.audioTracksSwitched, this.onExtensionAudioTrackSwitched));
    else {
      if (!e.audioTracks) return;
      (u.debug("MEDIA_TRACK Initializing audio track manager for native track events"),
        (this.onAudioTrackAdded = this.onAudioTrackAdded.bind(this)),
        (this.onAudioTrackChanged = this.onAudioTrackChanged.bind(this)),
        (this.onAudioTrackRemoved = this.onAudioTrackRemoved.bind(this)),
        e.audioTracks.addEventListener("addtrack", this.onAudioTrackAdded),
        e.audioTracks.addEventListener("change", this.onAudioTrackChanged),
        e.audioTracks.addEventListener("removetrack", this.onAudioTrackRemoved));
    }
  }
  _extensionTracks = [];
  _isDestroyed = !1;
  get isDestroyed() {
    return this._isDestroyed;
  }
  get currentTrack() {
    return this.tracks.find((e) => e.enabled);
  }
  set currentTrack(e) {
    this.setCurrentTrack(e, !0);
  }
  setCurrentTrack(e, t = !0) {
    e &&
      (u.debug(`MEDIA_TRACK Setting audio track ${e.label}`, { shouldPersist: t }),
      t &&
        !Hp(e) &&
        !$p(e) &&
        (Ol(Os, e), u.debug(`MEDIA_TRACK save track selection ${e.language},${e.label},${e.kind}`)),
      this.extensionTracks
        ? (u.debug(`MEDIA_TRACK Setting track on extension ${e.id}-${e.label}`), (this.extensionTracks.audioTrack = e))
        : (u.debug("MEDIA_TRACK disabling all audio tracks"),
          Array.from(this.mediaElement.audioTracks).forEach((r) => {
            r !== e && (r.enabled = !1);
          }),
          u.debug("MEDIA_TRACK enabling", e),
          (e.enabled = !0)));
  }
  get tracks() {
    return this.extensionTracks
      ? this._extensionTracks || this.extensionTracks.audioTracks || []
      : Array.from(this.mediaElement.audioTracks);
  }
  destroy() {
    if (((this._isDestroyed = !0), this.extensionTracks))
      (this.extensionTracks.removeEventListener(F.audioTracksUpdated, this.onExtensionAudioTracksUpdated),
        this.extensionTracks.removeEventListener(F.audioTracksSwitched, this.onExtensionAudioTrackSwitched));
    else {
      if (!this.mediaElement.audioTracks) return;
      (this.mediaElement.audioTracks.removeEventListener("addtrack", this.onAudioTrackAdded),
        this.mediaElement.audioTracks.removeEventListener("change", this.onAudioTrackChanged),
        this.mediaElement.audioTracks.removeEventListener("removetrack", this.onAudioTrackRemoved));
    }
  }
  onExtensionAudioTracksUpdated(e) {
    (u.debug("MEDIA_TRACK Extension audio tracks updated", e),
      (this._extensionTracks = e),
      this.dispatcher.publish(f.audioTrackAdded, e));
  }
  onExtensionAudioTrackSwitched(e) {
    u.debug("MEDIA_TRACK Extension audio track switched", e);
    const { selectedId: t } = e;
    if (this._extensionTracks) {
      const r = (s) => {
        s.enabled = t === s.id;
      };
      this._extensionTracks.forEach(r);
    }
    this.dispatcher.publish(f.audioTrackChanged, e);
  }
  onAudioTrackAdded(e) {
    const t = Sr(Os);
    (t !== void 0 &&
      Dt(e.track, t) &&
      (u.debug(`Found new track matching persisted track: ${e.track.label}`), (this.currentTrack = e.track)),
      this.dispatcher.publish(f.audioTrackAdded, e));
  }
  onAudioTrackChanged(e) {
    this.dispatcher.publish(f.audioTrackChanged, e);
  }
  onAudioTrackRemoved(e) {
    this.dispatcher.publish(f.audioTrackRemoved, e);
  }
}
class Xp {
  constructor(e, t, r) {
    if (((this.mediaElement = e), (this.dispatcher = t), (this.extensionTracks = r), this.extensionTracks))
      (u.debug("MEDIA_TRACK Initializing video track manager for hls track events"),
        (this.onExtensionVideoTracksUpdated = this.onExtensionVideoTracksUpdated.bind(this)),
        (this.onExtensionVideoTrackSwitched = this.onExtensionVideoTrackSwitched.bind(this)),
        this.extensionTracks.addEventListener(F.videoTracksUpdated, this.onExtensionVideoTracksUpdated),
        this.extensionTracks.addEventListener(F.videoTracksSwitched, this.onExtensionVideoTrackSwitched));
    else {
      if (!e.videoTracks) return;
      (u.debug("MEDIA_TRACK Initializing video track manager for native track events"),
        (this.onVideoTrackAdded = this.onVideoTrackAdded.bind(this)),
        (this.onVideoTrackChanged = this.onVideoTrackChanged.bind(this)),
        (this.onVideoTrackRemoved = this.onVideoTrackRemoved.bind(this)),
        e.videoTracks.addEventListener("addtrack", this.onVideoTrackAdded),
        e.videoTracks.addEventListener("change", this.onVideoTrackChanged),
        e.videoTracks.addEventListener("removetrack", this.onVideoTrackRemoved));
    }
  }
  _extensionTracks = [];
  _isDestroyed = !1;
  get isDestroyed() {
    return this._isDestroyed;
  }
  get currentTrack() {
    return this.tracks.find((e) => e.enabled);
  }
  set currentTrack(e) {
    this.setCurrentTrack(e);
  }
  setCurrentTrack(e) {
    (u.debug(`MEDIA_TRACK Setting video track ${e?.label}`),
      this.extensionTracks
        ? (u.debug(`MEDIA_TRACK Setting track on extension ${e?.id}-${e?.label}`),
          (this.extensionTracks.videoTrack = e))
        : (u.debug("MEDIA_TRACK disabling all video tracks"),
          Array.from(this.mediaElement.videoTracks).forEach((t) => {
            t !== e && (t.enabled = !1);
          }),
          u.debug("MEDIA_TRACK enabling", e),
          e && (e.enabled = !0)));
  }
  get tracks() {
    return this.extensionTracks
      ? this._extensionTracks || this.extensionTracks.videoTracks || []
      : Array.from(this.mediaElement.videoTracks);
  }
  destroy() {
    if (((this._isDestroyed = !0), this.extensionTracks))
      (this.extensionTracks.removeEventListener(F.videoTracksUpdated, this.onExtensionVideoTracksUpdated),
        this.extensionTracks.removeEventListener(F.videoTracksSwitched, this.onExtensionVideoTrackSwitched));
    else {
      if (!this.mediaElement.videoTracks) return;
      (this.mediaElement.videoTracks.removeEventListener("addtrack", this.onVideoTrackAdded),
        this.mediaElement.videoTracks.removeEventListener("change", this.onVideoTrackChanged),
        this.mediaElement.videoTracks.removeEventListener("removetrack", this.onVideoTrackRemoved));
    }
  }
  onExtensionVideoTracksUpdated(e) {
    (u.debug("MEDIA_TRACK Extension video tracks updated GroupOptions", e, this._extensionTracks),
      (this._extensionTracks = e),
      this.dispatcher.publish(f.videoTrackAdded, e));
  }
  onExtensionVideoTrackSwitched(e) {
    u.debug("MEDIA_TRACK Extension video track switched", e, this._extensionTracks);
    const { selectedId: t } = e;
    if (this._extensionTracks) {
      const r = (s) => {
        s.enabled = t === s.id;
      };
      this._extensionTracks.forEach(r);
    }
    this.dispatcher.publish(f.videoTrackChanged, e);
  }
  onVideoTrackAdded(e) {
    const t = Sr(Rl);
    (t !== void 0 &&
      Dt(e.track, t) &&
      (u.debug(`Found new track matching persisted track: ${e.track.label}`), (this.currentTrack = e.track)),
      this.dispatcher.publish(f.videoTrackAdded, e));
  }
  onVideoTrackChanged(e) {
    this.dispatcher.publish(f.videoTrackChanged, e);
  }
  onVideoTrackRemoved(e) {
    this.dispatcher.publish(f.videoTrackRemoved, e);
  }
}
const ar = [],
  or = [],
  Jp = 100;
function Nl() {
  let i = ar.pop();
  return (
    i
      ? u.debug(`dom-helpers: retrieving video tag, ${ar.length} remain`)
      : (u.debug("dom-helpers: no available video tags, creating one"), (i = document.createElement("video"))),
    i
  );
}
function Tn() {
  let i = or.pop();
  return (
    i
      ? u.debug(`dom-helpers: retrieving audio tag, ${or.length} remain`)
      : (u.debug("dom-helpers: no available audio tags, creating one"), (i = document.createElement("audio"))),
    i
  );
}
function Zp() {
  (ef(),
    u.debug(
      `dom-helpers: defer playback called.  There are ${ar.length} available video elements and ${or.length} available audio elements.`,
    ));
}
function ef() {
  (Ka("audio", or), Ka("video", ar));
}
function Ka(i, e) {
  let t = Jp - e.length;
  for (; t > 0;) {
    const r = document.createElement(i);
    (r.load(), e.push(r), t--);
  }
}
function tf(i) {
  return i != null && typeof i.id == "string" && "removeEventListener" in i;
}
function rf(i) {
  return i != null && typeof i.id == "string" && typeof i.value < "u" && typeof i.value.key == "string";
}
const Ul = {
    [Y.clearkey]: "",
    [Y.widevine]: "urn:uuid:edef8ba9-79d6-4ace-a3c8-27dcd51d21ed",
    [Y.playready]: "com.microsoft.playready",
    [Y.fairplay]: "com.apple.streamingkeydelivery",
  },
  { textTracksSwitched: Ba, textTracksUpdated: Va, itemPlaying: Ha } = F;
class sf {
  constructor(e, t, r) {
    ((this.mediaElement = e),
      (this.dispatcher = t),
      (this.extensionTracks = r),
      this._tracks.push(this.createOffOption()),
      this.extensionTracks
        ? (u.debug("MEDIA_TRACK Initializing text track manager for HLS.js track events"),
          (this.onExtensionTextTracksUpdated = this.onExtensionTextTracksUpdated.bind(this)),
          (this.onExtensionTextTrackSwitched = this.onExtensionTextTrackSwitched.bind(this)),
          (this.onExtensionItemPlaying = this.onExtensionItemPlaying.bind(this)),
          this.extensionTracks.addEventListener(Va, this.onExtensionTextTracksUpdated),
          this.extensionTracks.addEventListener(Ba, this.onExtensionTextTrackSwitched),
          this.extensionTracks.addEventListener(Ha, this.onExtensionItemPlaying))
        : (u.debug("MEDIA_TRACK Initializing text track manager for native track events"),
          (this.onTextTrackAdded = this.onTextTrackAdded.bind(this)),
          (this.onTextTrackChanged = this.onTextTrackChanged.bind(this)),
          (this.onTextTrackRemoved = this.onTextTrackRemoved.bind(this)),
          (this.onPlayStart = this.onPlayStart.bind(this)),
          e.textTracks.addEventListener("addtrack", this.onTextTrackAdded),
          e.textTracks.addEventListener("change", this.onTextTrackChanged),
          e.textTracks.addEventListener("removetrack", this.onTextTrackRemoved),
          e.addEventListener("playing", this.onPlayStart),
          (this.onAudioTrackAddedOrChanged = ld(this.onAudioTrackAddedOrChanged.bind(this))),
          (this._audioTrackSubscription = t.subscribe(
            [f.audioTrackChanged, f.audioTrackAdded],
            this.onAudioTrackAddedOrChanged,
          ))));
  }
  _tracks = [];
  _currentlyPlayingTrack;
  _audioTrackSubscription;
  _isDestroyed = !1;
  get isDestroyed() {
    return this._isDestroyed;
  }
  get currentTrack() {
    return this.tracks.find((e) => e.mode === "showing");
  }
  set currentTrack(e) {
    if (!e) return;
    let t;
    (Ol(Ms, e),
      u.debug(`MEDIA_TRACK save track selection ${e.language},${e.label},${e.kind}`),
      this.extensionTracks
        ? (u.debug(`MEDIA_TRACK Setting track on extension ${e.label}`),
          e.label === rt && this.clearCurrentlyPlayingTrack(),
          (this.extensionTracks.textTrack = e))
        : (u.debug(`MEDIA_TRACK Setting track on element ${e.label}`),
          this._tracks.forEach((r) => {
            r !== e && r.mode === xe && (r.mode = Bi);
          }),
          e &&
            (u.debug(`MEDIA_TRACK setting track mode to showing for ${e.label}`),
            this.isTrackOff(e)
              ? ((this._tracks[0].mode = xe), (t = this.selectNativeForcedTrack(this.mediaElement.audioTracks)))
              : (e.mode = xe)),
          this.dispatcher.publish(f.forcedTextTrackChanged, { textTrack: t })));
  }
  get tracks() {
    return this._tracks;
  }
  destroy() {
    if (((this._isDestroyed = !0), this.clearCurrentlyPlayingTrack(), !this.extensionTracks))
      (this.mediaElement.textTracks.removeEventListener("addtrack", this.onTextTrackAdded),
        this.mediaElement.textTracks.removeEventListener("change", this.onTextTrackChanged),
        this.mediaElement.textTracks.removeEventListener("removetrack", this.onTextTrackRemoved),
        this.mediaElement.removeEventListener("playing", this.onPlayStart));
    else {
      const e = this.extensionTracks;
      (e.removeEventListener(Va, this.onExtensionTextTracksUpdated),
        e.removeEventListener(Ba, this.onExtensionTextTrackSwitched),
        e.removeEventListener(Ha, this.onExtensionItemPlaying));
    }
    this._audioTrackSubscription?.unsubscribe();
  }
  restoreSelectedTrack() {
    const e = this.getValidSavedTrack();
    e && (u.debug(`Found track matching persisted track: ${e.label}`), (this.currentTrack = e));
  }
  getSavedTrack() {
    return Sr(Ms);
  }
  getValidSavedTrack() {
    const e = this.getSavedTrack();
    if (e) return this.tracks.find((t) => Dt(t, e));
  }
  onExtensionTextTracksUpdated(e) {
    (u.debug("MEDIA_TRACK Extension text tracks updated", e),
      (this._tracks = [this.createOffOption(), ...e]),
      this.dispatcher.publish(f.textTrackAdded, e));
  }
  onExtensionTextTrackSwitched(e) {
    (u.debug("MEDIA_TRACKS Extension text track switched", e), this.handleVTT(e));
    const t = e.track;
    if (this._tracks) {
      const r = (s) => {
        e.track
          ? (t.forced && s.label === rt) || (t.label === rt && s.label === rt)
            ? (s.mode = xe)
            : (s.mode = t.persistentID === s.id ? xe : Bi)
          : (s.mode = s.label === rt ? xe : Bi);
      };
      this._tracks.forEach(r);
    }
    this.dispatcher.publish(f.textTrackChanged, e);
  }
  onExtensionItemPlaying(e) {
    this.dispatcher.publish(f.forcedTextTrackChanged, { textTrack: e.forcedTextTrack });
  }
  handleVTT(e) {
    const t = e?.track?.persistentID;
    if (t !== void 0) {
      const s = this.filterSelectableTextTracks(this.mediaElement.textTracks).find((n) => n.persistentId === t);
      s && this.onNativeTrackChange(s);
    } else this.clearCurrentlyPlayingTrack();
  }
  onAudioTrackAddedOrChanged() {
    if ((u.debug("MEDIA_TRACKS text track manager detects audio track change"), !this.shouldForceSubtitle())) {
      u.debug("MEDIA_TRACKS valid persisted track found. Not displaying forced text track");
      return;
    }
    (u.debug("MEDIA_TRACKS selecting forced text track natively"), (this.currentTrack = this._tracks[0]));
  }
  onTextTrackAdded(e) {
    (this._tracks.push(e.track), this.dispatcher.publish(f.textTrackAdded, e));
  }
  onPlayStart() {
    this.restoreSelectedTrack();
  }
  onTextTrackRemoved(e) {
    this.dispatcher.publish(f.textTrackRemoved, e);
  }
  onTextTrackChanged(e) {
    const t = this.findNativeSelectedTextTrack();
    let r = this.getSavedTrack();
    if ((r || (r = this._tracks[0]), t && !Dt(t, r)))
      if (this.isTrackOff(r) && t.kind !== "forced") {
        const s = this.tracks.find((n) => Dt(n, r));
        this.currentTrack = s;
      } else {
        const s = this.findNativeTrack(r);
        s && (this.currentTrack = s);
      }
    else this.dispatcher.publish(f.textTrackChanged, e);
  }
  findNativeSelectedTextTrack() {
    for (let e = 0; e < this.mediaElement.textTracks.length; e++) {
      const t = this.mediaElement.textTracks[e];
      if (t.mode === xe) return t;
    }
  }
  findNativeTrack(e) {
    for (let t = 0; t < this.mediaElement.textTracks.length; t++) {
      const r = this.mediaElement.textTracks[t];
      if (Dt(r, e)) return r;
    }
  }
  selectNativeForcedTrack(e) {
    for (let t = 0; t < e.length; t++) {
      const r = e[t];
      if (r.enabled) {
        const s = this.findNativeForcedTrack(r);
        return (s && s.mode !== xe && (s.mode = xe), s);
      }
    }
  }
  findNativeForcedTrack(e) {
    const t = this.mediaElement.textTracks;
    for (let r = 0; r < t.length; r++) {
      const s = t[r];
      if (s.kind === "forced" && s.language === e.language) return s;
    }
  }
  onNativeTrackChange(e) {
    (this.clearCurrentlyPlayingTrack(), (this._currentlyPlayingTrack = e));
  }
  clearCurrentlyPlayingTrack() {
    this._currentlyPlayingTrack === void 0 || !tf(this._currentlyPlayingTrack) || delete this._currentlyPlayingTrack;
  }
  filterSelectableTextTracks(e) {
    const t = [];
    for (let r = 0; r < e.length; r++) {
      const s = e[r];
      (s.kind === "captions" || s.kind === "subtitles" || (s.kind === "metadata" && s.customTextTrackCueRenderer)) &&
        t.push(s);
    }
    return t;
  }
  shouldForceSubtitle() {
    u.debug("MEDIA_TRACKS Determining whether to select forced text track");
    const e = this.getValidSavedTrack();
    return !e || this.isTrackOff(e);
  }
  createOffOption() {
    const e = this.getValidSavedTrack();
    return { id: -2, label: rt, language: "", kind: "subtitles", mode: !e || this.isTrackOff(e) ? xe : Bi };
  }
  isTrackOff(e) {
    return e.label === rt;
  }
}
function Pr(i) {
  const [e] = i.split("?");
  return e.endsWith("m3u") || e.endsWith("m3u8");
}
var nf = Object.defineProperty,
  af = Object.getOwnPropertyDescriptor,
  of = (i, e, t, r) => {
    for (var s = af(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && nf(e, t, s), s);
  };
const lf = "picture-in-picture",
  xl = "inline",
  cf = { "picture-in-picture": ae.pictureinpicture, inline: ae.inline },
  En = {};
En[ae.pictureinpicture] = lf;
En[ae.inline] = xl;
const { presentationModeDidChange: is } = f,
  { playbackLicenseError: uf } = F,
  { stopped: FT } = E;
class kn extends kr {
  extension;
  video;
  mediaPlayerType = "video";
  restrictPlatforms;
  textTrackManager;
  audioTrackManager;
  videoTrackManager;
  userInitiated = !1;
  constructor(e) {
    (super(e),
      (this.pipEventHandler = this.pipEventHandler.bind(this)),
      (this.restrictPlatforms = !0),
      e.bag?.features !== void 0 && (this.restrictPlatforms = e.bag.features.restrictPlatforms ?? !0));
  }
  get audioTracks() {
    return this.audioTrackManager?.tracks ?? [];
  }
  get containerElement() {
    return this._context.videoContainerElement ? this._context.videoContainerElement : document.getElementById(wl);
  }
  get currentAudioTrack() {
    return this.audioTrackManager?.currentTrack;
  }
  set currentAudioTrack(e) {
    this.audioTrackManager !== void 0 && (this.audioTrackManager.currentTrack = e);
  }
  get currentTextTrack() {
    return this.textTrackManager?.currentTrack;
  }
  set currentTextTrack(e) {
    this.textTrackManager !== void 0 && (this.textTrackManager.currentTrack = e);
  }
  get currentVideoTrack() {
    return this.videoTrackManager?.currentTrack;
  }
  set currentVideoTrack(e) {
    this.videoTrackManager !== void 0 && (this.videoTrackManager.currentTrack = e);
  }
  get _targetElement() {
    return this.video || { ...document.createElement("video") };
  }
  get textTracks() {
    return this.textTrackManager?.tracks ?? [];
  }
  get videoTracks() {
    return this.videoTrackManager?.tracks ?? [];
  }
  async initializeExtension() {
    const { os: e } = this.services.runtime;
    if (this.restrictPlatforms && e.isAndroid) {
      u.warn("videoPlayer.initializeExtension Not supported on the current platform");
      return;
    }
    if (!this.video) {
      u.warn("videoPlayer.initializeExtension No video element, not initializing extension");
      return;
    }
  }
  onPlaybackLicenseError(e) {
    (this.resetDeferredPlay(), this._dispatcher.publish(uf, e));
  }
  setupTrackManagers(e) {
    (this.textTrackManager?.destroy?.(),
      (this.textTrackManager = new sf(this._targetElement, this._dispatcher, e)),
      this.audioTrackManager?.destroy?.(),
      (this.audioTrackManager = new Qp(this._targetElement, this._dispatcher, e)),
      this.videoTrackManager?.destroy?.(),
      (this.videoTrackManager = new Xp(this._targetElement, this._dispatcher, e)));
  }
  destroy() {
    (this.finishPlaybackSequence(),
      this.textTrackManager?.destroy(),
      this.audioTrackManager?.destroy(),
      this.videoTrackManager?.destroy(),
      super.destroy());
  }
  async initializeEventHandlers() {
    (super.initializeEventHandlers(),
      this.hasMediaElement &&
        (this._targetElement.addEventListener("webkitpresentationmodechanged", this.pipEventHandler),
        this._targetElement.addEventListener("enterpictureinpicture", this.pipEventHandler),
        this._targetElement.addEventListener("leavepictureinpicture", this.pipEventHandler)));
  }
  removeEventHandlers() {
    if ((super.removeEventHandlers(), !this.hasMediaElement)) return;
    const { _targetElement: e } = this;
    (e.removeEventListener("webkitpresentationmodechanged", this.pipEventHandler),
      e.removeEventListener("enterpictureinpicture", this.pipEventHandler),
      e.removeEventListener("leavepictureinpicture", this.pipEventHandler));
  }
  async initializeMediaElement() {
    u.debug("videoPlayer.initializeMediaElement Initializing media element");
    const e = this.containerElement;
    if (!e) throw new y("mk-117", y.Reason.CONFIGURATION_ERROR, "No container element found");
    ((this.video = Nl()),
      (this.video.autoplay = !1),
      (this.video.controls = !1),
      (this.video.playsInline = !0),
      (this.video.id = "apple-music-video-player"),
      e.appendChild(this.video));
  }
  ensureMediaElementInDocument() {
    if (!this.containerElement) {
      u.warn("videoPlayer.addMediaElementToDocument No container defined");
      return;
    }
    if (!this.video) {
      u.warn("videoPlayer.addMediaElementToDocument - media element has not been initialized");
      return;
    }
    this.containerElement.appendChild(this.video);
  }
  pipEventHandler(e) {
    switch (e.type) {
      case "enterpictureinpicture": {
        this._dispatcher.publish(is, { mode: ae.pictureinpicture });
        break;
      }
      case "leavepictureinpicture": {
        this._dispatcher.publish(is, { mode: ae.inline });
        break;
      }
      case "webkitpresentationmodechanged": {
        const t = this._targetElement;
        this._dispatcher.publish(is, { mode: this._translateStringToPresentationMode(t.webkitPresentationMode) });
        break;
      }
    }
  }
  async playItemFromEncryptedSource(e, t = !1, r = {}) {
    (u.debug("videoPlayer.playItemFromEncryptedSource", e, t),
      (e.playbackType = oe.encryptedFull),
      (this.nowPlayingItem = e),
      (e.state = x.loading),
      (this.userInitiated = t));
    const s = Si(e, { ...r, drmUsed: this.services.runtime.preferredKeySystem });
    await this.playHlsStream(s, e, r);
  }
  async playItemFromUnencryptedSource(e, t, r, s) {
    if ((u.debug("videoPlayer.playItemFromUnencryptedSource", e, t), !Pr(e)))
      throw new y("mk-248", y.Reason.CONTENT_UNSUPPORTED, {
        description: `${this.playerName} cannot play unencrypted non-HLS sources`,
        data: { url: e, item: s },
      });
    await this.playHlsStream(e, s, r);
  }
  async setPresentationMode(e) {
    const t = this._targetElement;
    if (t.webkitSupportsPresentationMode && typeof t.webkitSetPresentationMode == "function")
      return t.webkitSetPresentationMode(this._translatePresentationModeToString(e));
    if (t.requestPictureInPicture && document.exitPictureInPicture) {
      if (e === ae.pictureinpicture) return t.requestPictureInPicture();
      if (e === ae.inline) return document.exitPictureInPicture();
    }
  }
  _translateStringToPresentationMode(e) {
    let t = cf[e];
    return (
      t === void 0 &&
        (u.warn(
          `videoPlayer._translateStringToPresentationMode ${e} is not a valid presentation mode, setting to inline`,
        ),
        (t = ae.inline)),
      t
    );
  }
  _translatePresentationModeToString(e) {
    let t = En[e];
    return (
      t === void 0 &&
        (u.warn(
          `videoPlayer._translatePresentationModeToString ${e} is not a valid presentation mode, setting to inline`,
        ),
        (t = xl)),
      t
    );
  }
  async preloadItem(e, t) {}
}
of([T()], kn.prototype, "onPlaybackLicenseError");
const df = 1e3,
  hf = 3,
  Fl = (i, e, t, r = 0) =>
    i().catch((s) => {
      const n = r + 1;
      function a(l) {
        if (l && n < hf) {
          const c = df * n;
          return new Promise((h, g) => {
            setTimeout(() => {
              Fl(i, e, t, n).then(h, g);
            }, c);
          });
        }
        throw s;
      }
      const o = e(s);
      return typeof o == "boolean" ? a(o) : o.then(a);
    });
let yi = { developerToken: "developerTokenNotSet", musicUserToken: "musicUserTokenNotSet" };
function pf(i) {
  yi = i;
}
function ff(i, e = !1) {
  return {
    adamId: i.isPurchasedSong ? i.playParams.purchasedId : (i.catalogId ?? "-1"),
    isLibrary: i.isLibrary,
    "user-initiated": e,
  };
}
function yf(i) {
  return { event: i.isLiveAudioStation ? "beats1" : "amtv" };
}
function mf(i) {
  return { "adam-id": i.id, id: 1 };
}
function gf(i, e, t = 0) {
  const r = i.keyServerQueryParameters ?? {};
  return { id: t, "lease-action": e, ...r };
}
function $a(i, e, t) {
  let r,
    s = {
      challenge: "challenge" in t ? t.challenge : Xe(t.licenseChallenge),
      uri: t.keyuri,
      "key-system": t.keySystem,
      stkn: t.slotToken,
    };
  return (
    t.extendedLease && (s["extended-lease"] = t.extendedLease),
    (s = ph(s, Object.keys(s))),
    e.isUTS
      ? (r = { "streaming-request": { version: 1, "streaming-keys": [{ ...s, ...gf(e, i) }] } })
      : e.isLiveRadioStation
        ? (r = { ...s, ...yf(e) })
        : e.hasOffersHlsUrl
          ? (r = { "license-requests": [{ ...s, ...mf(e) }] })
          : (r = { ...s, ...ff(e, t.userInitiated) }),
    r
  );
}
class vf {
  licenseUrl;
  playableItem;
  licenseData;
  initiated;
  keySystem;
  slotToken;
  startResponse;
  fetch(e) {
    const t = {
      Authorization: `Bearer ${yi.developerToken}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Apple-Music-User-Token": `${yi.musicUserToken}`,
    };
    return (
      this.keySystem === Y.widevine && (t["X-Apple-Renewal"] = !0),
      Fl(
        () => (
          u.debug(`Fetching License challenge from ${this.licenseUrl}`, { headers: t, body: e }),
          fetch(this.licenseUrl, { method: "POST", body: JSON.stringify(e), headers: new Headers(t) })
        ),
        (n) => n instanceof TypeError,
        "license fetch",
      )
    );
  }
  reset() {
    (u.debug("Resetting License instance"),
      (this.licenseUrl = void 0),
      (this.playableItem = void 0),
      (this.licenseData = void 0),
      (this.initiated = void 0),
      (this.keySystem = void 0),
      (this.slotToken = void 0),
      (this.startResponse = void 0));
  }
  async start(e, t, r, s, n = !1, a = !1) {
    ((this.licenseUrl = e),
      (this.playableItem = t),
      (this.licenseData = r),
      (this.keySystem = s),
      (this.initiated = n),
      u.debug(
        `Starting License request to ${this.licenseUrl} with URI ${this.licenseData.keyuri} for ${rr(this.playableItem)}`,
      ));
    const o = $a("start", t, { ...r, keySystem: s, extendedLease: a, userInitiated: n });
    this.startResponse = this.fetch(o);
    try {
      const l = await this.startResponse;
      if (!l.ok) {
        let g;
        try {
          g = await l.json();
        } catch {}
        this.processJsonError(g);
      }
      u.debug("Processing License Challenge reponse as JSON");
      const c = await l.json();
      let h = c;
      return (
        c?.["streaming-response"]?.["streaming-keys"]?.length
          ? (h = c["streaming-response"]["streaming-keys"][0])
          : c?.["license-responses"]?.length && (h = c["license-responses"][0]),
        h.status !== 0 && this.processJsonError(h),
        (this.slotToken = h.stkn),
        h
      );
    } catch (l) {
      throw (
        u.error(
          `License Challenge Request failed to ${this.licenseUrl} with URI ${this.licenseData.keyuri} for ${rr(this.playableItem)}`,
        ),
        (this.startResponse = void 0),
        l
      );
    }
  }
  processJsonError(e) {
    if ((e?.errorCode && (e.status = e.errorCode), e?.status === -1021 && (e.status = 190121), e && e.status !== 0)) {
      if (e.message === void 0)
        switch (e.status) {
          case -1004:
            e.message = p.Reason.DEVICE_LIMIT;
            break;
          case -1017:
            e.message = p.Reason.GEO_BLOCK;
            break;
          default:
            e.message = p.Reason.MEDIA_LICENSE;
        }
      throw new tn(e);
    }
    throw new p(p.Reason.MEDIA_LICENSE, "Error acquiring license");
  }
  async stop() {
    if (this.startResponse)
      try {
        await this.startResponse;
      } catch {}
    if (!this.playableItem || !this.licenseData || !this.licenseUrl || !this.playableItem.isUTS) return;
    const e = $a("stop", this.playableItem, {
        ...this.licenseData,
        keySystem: this.keySystem,
        slotToken: this.slotToken,
        userInitiated: this.initiated,
      }),
      t = this.fetch(e);
    this.reset();
    try {
      await t;
    } catch (r) {
      u.warn("license.stop request error", r);
    }
  }
}
var bf = Object.defineProperty,
  _f = Object.getOwnPropertyDescriptor,
  Tf = (i, e, t, r) => {
    for (var s = _f(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && bf(e, t, s), s);
  };
class jt extends Pt {
  developerToken;
  adamId;
  userToken;
  extURI;
  item;
  initiated = !0;
  isLibrary = !1;
  keyCertURL;
  keyServerURL;
  keySystem = Y.fairplay;
  isLegacyEme = !1;
  boundDispatchKeyError;
  boundDispatchSessionError;
  boundHandleSessionCreation;
  boundStartLicenseSession;
  mediaKeySessions = {};
  _pendingRenewal;
  license;
  constructor() {
    (super([F.playbackLicenseError, F.playbackSessionError]),
      (this.boundDispatchKeyError = this.dispatchKeyError.bind(this)),
      (this.boundDispatchSessionError = this.dispatchSessionError.bind(this)),
      (this.boundHandleSessionCreation = this.handleSessionCreation.bind(this)),
      (this.boundStartLicenseSession = this.startLicenseSession.bind(this)),
      (this.license = new vf()));
  }
  get extID() {
    if (this.extURI) return this.extURI.replace("data:;base64,", "");
  }
  get isFairplay() {
    return this.keySystem === Y.fairplay;
  }
  get isPlayReady() {
    return this.keySystem === Y.playready;
  }
  get isWidevine() {
    return this.keySystem === Y.widevine;
  }
  async acquirePlaybackLicense(e, t, r) {
    if (!this.keyServerURL || !this.developerToken || !this.userToken) return;
    const { initiated: s, isLegacyEme: n, keyServerURL: a, keySystem: o } = this,
      l = r.item;
    try {
      return await this.license.start(a, l, { challenge: t, keyuri: e }, o, s, n && l.isUTS);
    } catch (c) {
      this.dispatchEvent(F.playbackLicenseError, c);
    }
  }
  async startLicenseSession(e) {
    u.debug("Starting License Session", e);
    let t;
    const { message: r, target: s, messageType: n } = e;
    if (this.keySystem !== Y.fairplay && n !== "license-request") {
      u.debug("not making license request for", n);
      return;
    }
    if (this.isPlayReady) {
      const c = String.fromCharCode.apply(null, new Uint16Array(r.buffer || r));
      t = new DOMParser().parseFromString(c, "application/xml").getElementsByTagName("Challenge")[0]
        .childNodes[0].nodeValue;
    } else t = Xe(new Uint8Array(r));
    const a = s.extURI || this.extURI,
      o = this.mediaKeySessions[a];
    if (!o) {
      u.debug("no key session info, aborting license request");
      return;
    }
    const l = this.acquirePlaybackLicense(a, t, o);
    if (o.delayCdmUpdate) o["license-json"] = l;
    else {
      const c = await l;
      await this.handleLicenseJson(c, s, a);
    }
  }
  setKeyURLs(e) {
    ((this.keyCertURL = e[this.isFairplay ? "hls-key-cert-url" : "widevine-cert-url"]),
      (this.keyServerURL = e["hls-key-server-url"]));
  }
  dispatchKeyError(e) {
    if (this.isFairplay && e?.target?.error?.systemCode === 4294955417) {
      u.error("Ignoring error", e);
      return;
    }
    (console.error(`${p.Reason.MEDIA_KEY} error in dispatchKeyError:`, e),
      this.dispatchEvent(F.playbackSessionError, new p(p.Reason.MEDIA_KEY, e)));
  }
  dispatchSessionError(e) {
    this.dispatchEvent(F.playbackSessionError, new p(p.Reason.MEDIA_SESSION, e));
  }
  async loadCertificateBuffer() {
    if (!this.keyCertURL) return Promise.reject(new p(p.Reason.MEDIA_SESSION, "No certificate URL"));
    let e;
    try {
      e = await fetch(`${this.keyCertURL}?t=${Date.now()}`);
    } catch (s) {
      throw (this.dispatchKeyError(s), s);
    }
    const t = await e.arrayBuffer(),
      r = String.fromCharCode.apply(String, new Uint8Array(t));
    return /^\<\?xml/.test(r) ? Promise.reject(new p(p.Reason.MEDIA_CERTIFICATE, "Invalid certificate.")) : t;
  }
  async handleSessionCreation(e) {
    return this.createSession(e).catch((t) => {
      this.dispatchSessionError(t);
    });
  }
  async handleLicenseJson(e, t, r) {
    if ((u.debug(`updating session ${r} with license response`, e), e?.license)) {
      const s = Nt(e.license);
      try {
        let n;
        await Promise.race([
          t.update(s),
          new Promise((a, o) => {
            n = setTimeout(() => o(new y("mk-242", y.Reason.CDM_UPDATE_TIMEOUT)), 1e4);
          }),
        ]).finally(() => clearTimeout(n));
      } catch (n) {
        (u.error("Failed to updated media keys", n), this.dispatchKeyError(n));
      }
    }
  }
  addMediaKeySessionInfo(e, t, r, s = !1) {
    const n = this.mediaKeySessions[e];
    n
      ? (u.debug(
          `keySession info exists for ${r.title}, making existing session ${n.session.sessionId} the old session`,
        ),
        (n.oldSession = n.session),
        (n.session = t))
      : (u.debug(`creating key session info for ${r.title}`),
        (this.mediaKeySessions[e] = { session: t, item: r, delayCdmUpdate: s }));
  }
  stopLicenseSession() {
    (u.info("key session sending license stop"), this.license.stop());
  }
}
Tf([T()], jt.prototype, "startLicenseSession");
var Ef = Object.defineProperty,
  kf = Object.getOwnPropertyDescriptor,
  Sf = (i, e, t, r) => {
    for (var s = kf(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Ef(e, t, s), s);
  };
class Kl extends jt {
  _keySystemAccess;
  _mediaKeysPromise;
  _mediaKeySessions = {};
  _mediaKeySessionRenewals = {};
  _mediaKeys;
  async attachMedia(e, t) {
    ((this.keySystem = t.keySystem),
      (this._keySystemAccess = t),
      e.addEventListener("encrypted", this.boundHandleSessionCreation, !1));
  }
  detachMedia(e) {
    e.removeEventListener("encrypted", this.boundHandleSessionCreation);
    const t = this._mediaKeySessions,
      r = this._mediaKeySessionRenewals;
    (Object.values(t).forEach((s) => {
      (s.removeEventListener("message", this.boundStartLicenseSession), We(s.close()));
    }),
      (this._mediaKeySessions = {}),
      Object.values(r).forEach((s) => clearTimeout(s)),
      (this._mediaKeySessionRenewals = {}));
  }
  async createSession(e) {
    u.debug("fairplay eme:  createSession", e);
    const t = this._keySystemAccess;
    if (!t) return;
    const { initData: r, target: s, initDataType: n } = e;
    this._mediaKeysPromise ||
      (this._mediaKeysPromise = new Promise(async (h, g) => {
        const m = await t.createMediaKeys();
        try {
          (await s.setMediaKeys(m), (this._mediaKeys = m));
          const P = await this.loadCertificateBuffer();
          await m.setServerCertificate(P);
        } catch (P) {
          (this.dispatchKeyError(P), g(P));
        }
        h(m);
      }));
    const a = await this._mediaKeysPromise,
      o = new Uint8Array(r),
      l = String.fromCharCode.apply(void 0, Array.from(o));
    if (this.mediaKeySessions[l]) {
      u.error("fairplay eme: not creating new session for extURI", l);
      return;
    }
    const c = a.createSession();
    (u.debug("fairplay eme: creating new key session for", l),
      this.addMediaKeySessionInfo(l, c, this.item),
      c.addEventListener("message", this.startFairplayLicenseSession),
      (c.extURI = l),
      await c.generateRequest(n, r),
      (this._mediaKeySessions[c.sessionId] = c),
      u.debug("fairplay eme: created session", c));
  }
  async startFairplayLicenseSession(e) {
    const { message: t, target: r } = e,
      s = Xe(new Uint8Array(t)),
      n = r.extURI || this.extURI,
      a = this.mediaKeySessions[n];
    if (!a) {
      u.debug("fairplay eme: no key session info, aborting license request", n);
      return;
    }
    const o = await this.acquirePlaybackLicense(n, s, a);
    return this.handleLicenseJson(o, r, n);
  }
  async handleLicenseJson(e, t, r) {
    if (!e) return;
    const s = this.mediaKeySessions[r];
    if (!s) {
      u.debug("fairplay eme: media key session does not exist, not updating");
      return;
    }
    const n = e["renew-after"];
    if (e.license && n) {
      u.debug("fairplay eme: got renew after value", n, r);
      const a = this._mediaKeySessionRenewals,
        o = a[t.sessionId];
      (o && clearTimeout(o), (a[t.sessionId] = setTimeout(() => this._renewMediaKeySession(s, r), n * 1e3)));
    }
    await super.handleLicenseJson(e, t, r);
  }
  _renewMediaKeySession(e, t) {
    (delete this._mediaKeySessionRenewals[e.session.sessionId],
      u.debug("fairplay eme: renewing session", e),
      e.session.update(ln("renew")));
  }
  applyDelayedCdmUpdates() {}
  async loadKeys(e) {}
  async clearSessions() {}
}
Sf([T()], Kl.prototype, "startFairplayLicenseSession");
const Pf = /^(?:.*)(skd:\/\/.+)$/i;
class If extends jt {
  target;
  session;
  _isDestroyed = !1;
  get isDestroyed() {
    return this._isDestroyed;
  }
  isLegacyEme = !0;
  attachMedia(e, t) {
    return (
      (this.target = e),
      e.addEventListener("webkitneedkey", this.boundHandleSessionCreation, !1),
      e.addEventListener("webkitkeyerror", this.boundDispatchKeyError),
      e
    );
  }
  detachMedia(e) {
    e &&
      (e.removeEventListener("webkitneedkey", this.boundHandleSessionCreation, !1),
      e.removeEventListener("webkitkeyerror", this.boundDispatchKeyError));
  }
  destroy() {
    (u.debug("FPS destroy"),
      (this._isDestroyed = !0),
      this.detachMedia(this.target),
      this.session &&
        (this.session.removeEventListener("webkitkeyerror", this.boundDispatchKeyError),
        this.session.removeEventListener("webkitkeymessage", this.boundStartLicenseSession)));
  }
  createSession(e) {
    u.debug("FPS createSession", e);
    const { initData: t, target: r } = e,
      { item: s } = this;
    if (!s) return (u.error("Cannot createSession without item"), Promise.resolve());
    const n = this._extractAssetId(t);
    if ((u.debug("extURI", n), !r.webkitKeys && window.WebKitMediaKeys)) {
      const a = new window.WebKitMediaKeys(this.keySystem);
      r.webkitSetMediaKeys(a);
    }
    return this.loadCertificateBuffer().then((a) => {
      const o = this._concatInitDataIdAndCertificate(t, n, a),
        l = r.tagName === "VIDEO" ? xt.AVC1 : xt.MP4,
        c = r.webkitKeys.createSession(l, o);
      (this.addMediaKeySessionInfo(n, c, s),
        (this.session = c),
        (c.extURI = n),
        c.addEventListener("webkitkeyerror", this.boundDispatchKeyError),
        c.addEventListener("webkitkeymessage", this.boundStartLicenseSession));
    });
  }
  _extractAssetId(e) {
    let t = String.fromCharCode.apply(null, new Uint16Array(e.buffer || e));
    const r = t.match(Pf);
    return (r && r.length >= 2 && (t = r[1]), u.debug("Extracted assetId from EXT-X-KEY URI", t), t);
  }
  _concatInitDataIdAndCertificate(e, t, r) {
    (typeof t == "string" && (t = sl(t)), (r = new Uint8Array(r)));
    let s = 0;
    const n = new ArrayBuffer(e.byteLength + 4 + t.byteLength + 4 + r.byteLength),
      a = new DataView(n);
    (new Uint8Array(n, s, e.byteLength).set(e), (s += e.byteLength), a.setUint32(s, t.byteLength, !0), (s += 4));
    const l = new Uint8Array(n, s, t.byteLength);
    return (
      l.set(t),
      (s += l.byteLength),
      a.setUint32(s, r.byteLength, !0),
      (s += 4),
      new Uint8Array(n, s, r.byteLength).set(r),
      new Uint8Array(n, 0, n.byteLength)
    );
  }
  applyDelayedCdmUpdates() {}
  async loadKeys(e) {}
  async clearSessions() {}
}
class wf extends jt {
  attachMedia(e, t) {
    return (
      (this.keySystem = t.keySystem),
      e.addEventListener("msneedkey", this.boundHandleSessionCreation, !1),
      e.addEventListener("mskeyerror", this.boundDispatchKeyError),
      e
    );
  }
  detachMedia(e) {
    (e.removeEventListener("msneedkey", this.boundHandleSessionCreation, !1),
      e.removeEventListener("mskeyerror", this.boundDispatchKeyError));
  }
  createSession(e) {
    const { initData: t, target: r } = e;
    if (!r.msKeys) {
      const n = new MSMediaKeys(this.keySystem);
      r.msSetMediaKeys(n);
    }
    const s = r.msKeys.createSession(xt.MP4, t);
    return (
      s.addEventListener("mskeyerror", this.dispatchKeyError),
      s.addEventListener("mskeymessage", this.startLicenseSession.bind(this)),
      s
    );
  }
  applyDelayedCdmUpdates() {}
  async loadKeys(e) {}
  async clearSessions() {}
}
const Af =
    '<WRMHEADER xmlns="http://schemas.microsoft.com/DRM/2007/03/PlayReadyHeader" version="4.3.0.0"><DATA><PROTECTINFO><KIDS><KID ALGID="AESCTR" VALUE="[KEYID]"></KID></KIDS></PROTECTINFO></DATA></WRMHEADER>',
  Bl = [
    0, 0, 1, 222, 112, 115, 115, 104, 0, 0, 0, 0, 154, 4, 240, 121, 152, 64, 66, 134, 171, 146, 230, 91, 224, 136, 95,
    149, 0, 0, 1, 190,
  ],
  Rf = [190, 1, 0, 0, 1, 0, 1, 0, 180, 1],
  Cf = (i) => {
    const e = (t, r, s) => {
      const n = t[r];
      ((t[r] = t[s]), (t[s] = n));
    };
    (e(i, 0, 3), e(i, 1, 2), e(i, 4, 5), e(i, 6, 7));
  };
function Vl(i, ...e) {
  let t = 0;
  for (const n of e) t += n.length;
  const r = new i(t);
  let s = 0;
  for (const n of e) (r.set(n, s), (s += n.length));
  return r;
}
const Df = (i) => {
    (u.debug("generating Playready pssh for keyId"), Cf(i));
    const e = Xe(i),
      t = Af.replace("[KEYID]", e),
      r = sl(t),
      s = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
    return Vl(Uint8Array, Bl, Rf, s);
  },
  Of = (i) => {
    u.debug("generating Widevine pssh for keyId");
    const e = new Uint8Array([
      0, 0, 0, 52, 112, 115, 115, 104, 0, 0, 0, 0, 237, 239, 139, 169, 121, 214, 74, 206, 163, 200, 39, 220, 213, 29,
      33, 237, 0, 0, 0, 20, 8, 1, 18, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ]);
    for (let t = 0; t < i.length; t++) e[e.length - 16 + t] = i[t];
    return (u.debug("generatePSSH", e), e);
  },
  Mf = { [Y.widevine]: Of, [Y.playready]: Df },
  Lf = (i, e) => {
    const t = Mf[e];
    if (!t) return (u.warn("No pssh generator for ", e), i);
    const r = Uint8Array.from(i);
    return t(r);
  },
  Nf = (i) => Vl(Uint8Array, new Uint8Array(Bl), i);
class Uf extends jt {
  _keySystemAccess;
  _mediaKeysPromise;
  _mediaKeys;
  _target;
  _sessionRemovalTimeouts = {};
  _mediaKeySessionRenewals = {};
  attachMedia(e, t) {
    ((this.keySystem = t.keySystem), (this._keySystemAccess = t), (this._target = e));
  }
  detachMedia() {
    We(this.clearSessions());
  }
  async createSession(e) {}
  async _mediaKeysSetup() {
    const e = this._keySystemAccess;
    e &&
      (this._mediaKeysPromise ||
        (this._mediaKeysPromise = new Promise(async (t, r) => {
          const s = await e.createMediaKeys();
          try {
            (await this._target?.setMediaKeys(s), (this._mediaKeys = s));
          } catch (n) {
            (this.dispatchKeyError(n), r(n));
          }
          if (this.isWidevine) {
            const n = await this.loadCertificateBuffer();
            await s.setServerCertificate(n);
          }
          t(s);
        })),
      await this._mediaKeysPromise);
  }
  async createSessionAndGenerateRequest(e, t, r) {
    const s = !!r?.isRenewal,
      n = !!r?.delayCdmUpdate;
    if (!s && this.mediaKeySessions[e]) return;
    u.debug(`createSessionAndGenerateRequest for item ${t.title}, isRenewal ${s}`);
    const a = this._mediaKeys?.createSession(),
      { keySystem: o } = this;
    if (!a) return;
    this.addMediaKeySessionInfo(e, a, t, n);
    const l = e.includes("base64"),
      c = l ? e.split(",")[1] : e,
      h = ln(l ? atob(c) : c),
      g = (this.isWidevine && t.isSong) || h.length === 16;
    let m;
    return (
      u.debug("extracted uri", e),
      this.isPlayReady && !g
        ? (u.debug("handling Playready object"), (a.extURI = e), (m = Nf(h)))
        : g
          ? (u.debug("handling keyId only initData"), (a.extURI = `data:;base64,${Xe(h)}`), (m = Lf(h, o)))
          : (u.debug("handling pssh initData"), (a.extURI = e), (m = h)),
      a.addEventListener("message", this.startLicenseSession),
      a.generateRequest("cenc", m).catch((P) => {
        if (P.message.match(/generateRequest.*\(75\)/)) return a.generateRequest("cenc", m);
        throw P;
      })
    );
  }
  async handleLicenseJson(e, t, r) {
    if (!e) return;
    const s = this.mediaKeySessions[r];
    if (!s) {
      u.debug("media key session does not exist, not updating");
      return;
    }
    const n = e["renew-after"];
    if (e.license && n) {
      u.debug("Got renew after value", n, r);
      const o = this._mediaKeySessionRenewals,
        l = o[t.sessionId];
      (l && clearTimeout(l), (o[t.sessionId] = setTimeout(() => this._renewMediaKeySession(s, r), n * 1e3)));
    }
    await super.handleLicenseJson(e, t, r);
    const a = this.mediaKeySessions[r]?.oldSession;
    a &&
      (u.debug("removing old key session after updating", r),
      await this._removeAndCloseSession(a),
      delete this.mediaKeySessions[r].oldSession,
      delete this._mediaKeySessionRenewals[a.sessionId]);
  }
  _renewMediaKeySession(e, t) {
    (delete this._mediaKeySessionRenewals[e.session.sessionId],
      We(this.createSessionAndGenerateRequest(t, e.item, { isRenewal: !0 })));
  }
  async applyDelayedCdmUpdates() {
    u.debug("applying delayed CDM updates");
    const e = Object.entries(this.mediaKeySessions);
    for (const t of e) {
      const [r, s] = t;
      if (s.delayCdmUpdate) {
        const n = await s["license-json"];
        (u.debug("delayed update of license", n),
          (s.delayCdmUpdate = !1),
          await this.handleLicenseJson(n, s.session, r));
      }
    }
  }
  async loadKeys(e, t, r) {
    await this._mediaKeysSetup();
    const s = this.filterKeyValues(e);
    for (const n of s) {
      const { dataUri: a } = n;
      await this.createSessionAndGenerateRequest(a, t, r);
    }
    if (t?.isLiveAudioStation) {
      const n = Object.keys(this.mediaKeySessions),
        a = s.reduce((o, l) => {
          const c = l.dataUri;
          return ((o[c] = !0), o);
        }, {});
      for (const o of n) a[o] || (await this._scheduleRemoveSession(o));
    }
  }
  filterKeyValues(e) {
    let t;
    if (e.length === 1) t = e;
    else {
      const r = Ul[this.keySystem];
      t = e.filter((s) => s.keyFormat === r);
    }
    return t;
  }
  async clearSessions(e) {
    const t = this.mediaKeySessions;
    if (e?.length) {
      const r = this.filterKeyValues(e);
      for (const s of r) {
        const n = s.dataUri;
        (clearTimeout(this._sessionRemovalTimeouts[n]), await this._removeSessionImmediately(n));
      }
    } else {
      (Object.values(this._sessionRemovalTimeouts).forEach((r) => clearTimeout(r)),
        u.debug("clearing key sessions", t));
      for (const r of Object.keys(t)) await this._removeSessionImmediately(r);
    }
  }
  async _scheduleRemoveSession(e) {
    if (!this.mediaKeySessions[e]) {
      u.warn("no session for dataUri, not scheduling remove", e);
      return;
    }
    if (this._sessionRemovalTimeouts[e]) return;
    const r = setTimeout(() => {
      We(this._removeSessionImmediately(e));
    }, 60 * 1e3);
    (u.debug("deferring removal of keysession for dataUri", e), (this._sessionRemovalTimeouts[e] = r));
  }
  async _removeSessionImmediately(e) {
    const t = this.mediaKeySessions[e];
    if (!t) {
      u.warn("no session for dataUri, not removing", e);
      return;
    }
    u.debug("removing keysession for", e);
    const { session: r, oldSession: s } = t;
    (this._clearSessionRenewal(r),
      delete this.mediaKeySessions[e],
      await this._removeAndCloseSession(r),
      s && (await this._removeAndCloseSession(s)));
  }
  async _removeAndCloseSession(e) {
    (e.removeEventListener("message", this.startLicenseSession), u.debug("tearing down session", e.sessionId));
    try {
      await e.remove();
    } catch (t) {
      u.warn("Error invoking session.remove()", t);
    } finally {
      try {
        await e.close();
      } catch (t) {
        u.warn("Error invoking session.close()", t);
      }
    }
  }
  _clearSessionRenewal(e) {
    const t = this._mediaKeySessionRenewals[e.sessionId];
    t &&
      (u.debug("clearing scheduled license renewal for session", e.sessionId),
      clearTimeout(t),
      delete this._mediaKeySessionRenewals[e.sessionId]);
  }
}
function xf(i, e) {
  e.keyURLs &&
    ((i.developerToken = yi.developerToken),
    (i.userToken = yi.musicUserToken),
    (i.item = e),
    (i.adamId = e.catalogId ?? "-1"),
    (i.isLibrary = e.isLibrary),
    i.setKeyURLs(e.keyURLs));
}
const Ff = ke.register("mk-safari-modern-eme");
class Hl extends Pt {
  _session;
  mediaElement;
  contentType;
  services;
  constructor(e) {
    (super([F.playbackLicenseError, F.playbackSessionError]),
      (this.mediaElement = e.mediaElement),
      (this.contentType = e.contentType),
      (this.services = e.services));
  }
  get runtime() {
    return this.services.runtime;
  }
  get hasMediaSession() {
    return this._session !== void 0;
  }
  get isFairplay() {
    return this._session.isFairplay;
  }
  set extURI(e) {
    this._session.extURI = e;
  }
  set initiated(e) {
    this._session.initiated = e;
  }
  get session() {
    return this._session;
  }
  async clearSessions(e) {
    return this.session?.clearSessions(e);
  }
  async initializeKeySystem() {
    const { mediaElement: e, contentType: t } = this;
    if (window.WebKitMediaKeys?.isTypeSupported(`${Y.fairplay}.1_0`, xt.MP4)) {
      let r;
      (Ff.enabled && this.runtime.isEMESupported && (r = await Kf(this.contentType)),
        r !== void 0
          ? (u.warn("media-extension: Using Fairplay modern EME"),
            (this._session = new Kl()),
            this._session.attachMedia(e, r))
          : (u.warn("media-extension: Using Fairplay legacy EME"),
            (this._session = new If()),
            this._session.attachMedia(e, { keySystem: Y.fairplay })));
    } else if (window.MSMediaKeys?.isTypeSupported(Y.playready, xt.MP4))
      ((this._session = new wf()), this._session.attachMedia(e, { keySystem: Y.playready }));
    else if (this.runtime.preferredKeySystem !== void 0 && e.canPlayType(t)) {
      const r = Y[this.runtime.preferredKeySystem];
      if (r !== void 0) {
        this._session = new Uf();
        const s = await $l(r, {
          initDataTypes: ["cenc", "keyids"],
          audioCapabilities: [{ contentType: t }],
          distinctiveIdentifier: "optional",
          persistentState: "required",
        });
        s && this._session?.attachMedia(e, s);
      }
    } else u.warn("No KeySystem available for playback!");
    this._session !== void 0 &&
      [F.playbackLicenseError, F.playbackSessionError].forEach((r) => {
        this._session.addEventListener(r, (s) => {
          this.dispatchEvent(r, s);
        });
      });
  }
  setMediaItem(e) {
    xf(this._session, e);
  }
  destroy(e) {
    this._session?.detachMedia(e);
  }
}
async function $l(i, e) {
  try {
    return navigator.requestMediaKeySystemAccess(i, [e]);
  } catch {
    u.warn(`Unable to get KeySystem access to ${i}`);
  }
}
async function Kf(i) {
  return $l(Y.fairplay, {
    initDataTypes: ["skd"],
    audioCapabilities: [{ contentType: i, robustness: "" }],
    videoCapabilities: [{ contentType: i, robustness: "" }],
    distinctiveIdentifier: "not-allowed",
    persistentState: "not-allowed",
    sessionTypes: ["temporary"],
  });
}
const Bf = ke.register("mk-force-audio-mse"),
  ql = () => Bf.enabled;
class qa {
  url;
  range;
  startByte;
  endByte;
  length;
  startTime;
  endTime;
  isInitSegment;
  constructor({ url: e, startByte: t, length: r, isInitSegment: s = !1 }) {
    ((this.url = e),
      (this.isInitSegment = s),
      (this.startByte = parseInt(t, 10)),
      (this.length = parseInt(r, 10)),
      (this.endByte = this.startByte + this.length - 1),
      (this.range = `bytes=${this.startByte}-${this.endByte}`));
  }
  async load() {
    const { url: e, range: t } = this;
    if (!e) return new Uint8Array();
    const r = new Headers();
    r.append("Range", t);
    const n = await (await fetch(e, { headers: r })).arrayBuffer();
    return new Uint8Array(n);
  }
}
class Vf {
  constructor(e, t = !1) {
    ((this.url = e), (this.isInitSegment = t));
  }
  async load() {
    const { url: e } = this;
    if (!e) return new Uint8Array();
    const r = await (await fetch(e)).arrayBuffer();
    return new Uint8Array(r);
  }
}
const ja = /^#EXT-X-BYTERANGE:([^\n]+)\n/gim,
  Wa = /^#EXT-X-MAP:([^\n]+)\n/im,
  Hf = /#EXTINF:\d*\.\d*\,[\n](.+)|^#EXT-X-MAP:URI="([^"]*)"/gim,
  $f = /#EXTINF:\d*\.\d*,\s*#EXT-X-BITRATE:\d{1,3}[\n](.+)|^#EXT-X-MAP:URI="([^"]*)"/gim,
  qf = u.createChild("hls");
function jf(i) {
  if (!i || !Wa.test(i)) return;
  const [, e] = i.match(Wa);
  return e.split(",").reduce((t, r) => {
    const [s, n] = r.split("=");
    return ((t[s.toLowerCase()] = n.replace(/\"/gi, "")), t);
  }, {});
}
class Wf {
  _segments = [];
  _addedSegments = {};
  get segments() {
    return this._segments;
  }
  addSegment(e, t) {
    this._addedSegments[t] || (qf.debug("Adding segment", t), this._segments.push(e), (this._addedSegments[t] = !0));
  }
  extractLiveRadioSegments(e, t) {
    this._extractContinuousSegments(Hf, e, t);
  }
  extractHlsOffersSegments(e, t) {
    this._extractContinuousSegments($f, e, t);
  }
  _extractContinuousSegments(e, t, r) {
    if (!t || !e.test(t)) return;
    e.lastIndex = 0;
    let s;
    for (; (s = e.exec(t));) {
      const n = s[0].startsWith("#EXT-X-MAP") ? s[2] : s[1];
      let a = n;
      /^http(s)?:\/\//.test(a) || (a = tl([...nd(r).slice(0, -1), n]));
      const o = s[0].startsWith("#EXT-X-MAP");
      this.addSegment(new Vf(a, o), n);
    }
  }
  extractByteRangeSegments(e, t) {
    if (!e || !ja.test(e)) return;
    const r = jf(e),
      s = t.split("/").pop() ?? "",
      n = t.replace(s, r.uri),
      [a, o] = r.byterange.split("@"),
      l = new qa({ url: n, startByte: o, length: a });
    (this.addSegment(l, l.range),
      (e.match(ja) ?? []).forEach((c) => {
        const [, h, g] = c.match(/^#EXT-X-BYTERANGE:(\d+)@(\d+)\n/),
          m = new qa({ url: n, startByte: g, length: h });
        this.addSegment(m, m.range);
      }));
  }
}
var mi = ((i) => ((i.keysParsed = "keysParsed"), i))(mi || {}),
  Gf = Object.defineProperty,
  Yf = Object.getOwnPropertyDescriptor,
  zf = (i, e, t, r) => {
    for (var s = Yf(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Gf(e, t, s), s);
  };
const Qf = /^#EXT-X-TARGETDURATION:(\d+)/im,
  Ga = /^#EXT-X-KEY:[^\n]+URI="([^"]+)"/im,
  Xf = /^#EXT-X-KEY:.*(.*$)/gim;
class jl extends Pt {
  _data;
  _downlink = 0;
  _extURI;
  _url;
  _item;
  _segmentList = new Wf();
  _manifestRefreshInterval;
  services;
  constructor(e, t, r) {
    (super([F.manifestParsed, mi.keysParsed]),
      (this._data = e),
      (this._item = t),
      (this._url = t.assetURL),
      (this.services = r.services));
  }
  parse() {
    const e = this._item,
      t = this._data;
    if (this.services.runtime.preferredKeySystem !== "fairplay" || ql())
      if ((this._detectKeyTags(), e.hasOffersHlsUrl)) this._segmentList.extractHlsOffersSegments(t, e.assetURL);
      else if (e.isLiveRadioStation) {
        this._segmentList.extractLiveRadioSegments(t, e.assetURL);
        const [, s] = this._data.match(Qf);
        u.debug(`manifest: setting up manifest refresh interval at ${s} seconds`);
        const n = parseInt(s, 10) * 1e3;
        this._manifestRefreshInterval = setInterval(this.liveRadioRefresh, n);
      } else this._segmentList.extractByteRangeSegments(t, e.assetURL);
  }
  static async load(e, t) {
    u.debug("loading manifest for item", e.title);
    const r = e.assetURL,
      s = un(),
      n = s ? (t.cache ?? !0) : !1,
      a = t.services;
    if (n) {
      const g = s?.getItem(r);
      if (g) return new this(g, e, { services: a });
    }
    const o = new Date().getTime(),
      l = await a.request.fetchText(r),
      c = new Date().getTime(),
      h = new this(l, e, { services: a });
    return ((h.downlink = (l.length * 8) / ((c - o) / 1e3) / 1024), n && s?.setItem(r, l), h);
  }
  get downlink() {
    return this._downlink;
  }
  set downlink(e) {
    this._downlink = e;
  }
  get mediaItem() {
    return this._item;
  }
  async liveRadioRefresh() {
    const e = await this.services.request.fetchText(this._url);
    ((this._data = e),
      this._detectKeyTags(),
      this._segmentList.extractLiveRadioSegments(e, this._url),
      this.dispatchEvent(F.manifestParsed));
  }
  segmentsForTimeRange(e) {
    const t = Math.floor(e.start / 10) + 1,
      r = Math.floor(e.end / 10) + 1,
      { segments: s } = this;
    return [s[0], ...s.slice(t, r + 1)];
  }
  get segments() {
    return this._segmentList.segments;
  }
  get extURI() {
    if (!this._extURI) {
      const e = this._data.match(Ga);
      (u.debug("manifest: EXT_X_KEY_URI matches", e), (this._extURI = (e && e[1]) || void 0));
    }
    return this._extURI;
  }
  get keyValues() {
    let e = this._modernKeys;
    return (e.length || (e = this._legacyKeys), e);
  }
  _detectKeyTags() {
    const e = this.keyValues;
    e.length && this.dispatchEvent(mi.keysParsed, { item: this.mediaItem, keys: e });
  }
  get _legacyKeys() {
    const e = this._data.match(Ga);
    u.debug("manifest: EXT_X_KEY_URI matches", e);
    const t = (e && e[1]) || void 0;
    this._extURI = t;
    const r = [];
    return (t && r.push({ keyFormat: Ul[Y.widevine], dataUri: t }), r);
  }
  get _modernKeys() {
    let e;
    const t = [];
    for (; (e = Xf.exec(this._data));) {
      const r = e[0],
        s = /KEYFORMAT="(.*?)"/.exec(r)?.[1] ?? "",
        n = /URI="(.*?)"/.exec(r)?.[1] ?? "";
      s && n && t.push({ keyFormat: s, dataUri: n });
    }
    return t;
  }
  stop() {
    this._manifestRefreshInterval && clearInterval(this._manifestRefreshInterval);
  }
}
zf([T()], jl.prototype, "liveRadioRefresh");
const Jf = "seamlessAudioTransition",
  Zf = "bufferTimedMetadataDidChange",
  ey = "loadSegmentError",
  Ae = { seamlessAudioTransition: Jf, bufferTimedMetadataDidChange: Zf, loadSegmentError: ey };
function Wl(i, e = "utf-8") {
  return e === "iso-8859-1" ? String.fromCharCode(...i) : new TextDecoder(e).decode(i);
}
function Ya(i, e = 0, t) {
  const r = [];
  t = t ?? i.length;
  for (let s = e; s < t; s++) {
    const n = i[s];
    if (String.fromCharCode(n) === "\0") break;
    r.push(String.fromCharCode(n));
  }
  return [r.join(""), r.length];
}
class Sn {
  constructor(e, t, r, s) {
    ((this.id = e), (this.data = t), (this.start = r), (this.end = s));
  }
  get size() {
    return this.end - this.start;
  }
  get rawBytes() {
    return this.data.slice(this.start, this.end);
  }
}
const ty = [237, 239, 139, 169, 121, 214, 74, 206, 163, 200, 39, 220, 213, 29, 33, 237];
class Gl extends Sn {
  view;
  constructor(e, t, r) {
    (super("pssh", e, t, r), (this.view = new DataView(e.buffer, t)));
  }
  get systemId() {
    const { data: e, start: t } = this,
      r = t + 12;
    return e.slice(r, r + 16);
  }
  get dataSize() {
    return this.view.getUint32(28);
  }
  get psshData() {
    const { data: e, start: t, dataSize: r } = this,
      s = t + 32;
    return e.slice(s, s + r);
  }
  get keyBytes() {
    const { psshData: e } = this;
    return e.slice(2, 18);
  }
  get isWidevine() {
    return on(this.systemId, ty);
  }
}
class iy extends Sn {
  constructor(e, t, r) {
    (super("tenc", e, t, r), (this.data = e), (this.start = t), (this.end = r));
  }
  get isProtected() {
    const { data: e, start: t } = this;
    return e[t + 14];
  }
  get defaultKeyId() {
    const { data: e, start: t } = this;
    return e.slice(t + 16, t + 32);
  }
  set defaultKeyId(e) {
    const { data: t, start: r } = this;
    for (let s = 0; s < e.length; s++) t[s + r + 16] = e[s];
  }
}
function Ot(i, e, t = []) {
  for (let r = e; r < i.length;) {
    if (t.length === 0) return;
    const n = new DataView(i.buffer, r).getUint32(0),
      a = Wl(i.subarray(r + 4, r + 8)),
      o = r + n;
    if (t.length === 1 && a === t[0]) return new Sn(a, i, r, o);
    if (a === t[0]) return Ot(i, r + 8, t.slice(1));
    r += n;
  }
}
function ry(i) {
  const e = Ot(i, 0, ["moov", "trak", "mdia", "minf", "stbl", "stsd"]),
    t = [];
  if (!e) return t;
  const r = e.start + 16;
  for (let s = r; s < e.end;) {
    let n = Ot(i, s, ["enca"]),
      a = 36;
    if ((n || ((n = Ot(i, s, ["encv"])), (a = 86)), !n)) return t;
    const o = Ot(i, n.start + a, ["sinf", "schi", "tenc"]);
    o ? (t.push(new iy(o.data, o.start, o.end)), (s = o.end)) : (s = e.end);
  }
  return t;
}
function sy(i) {
  const e = Ot(i, 0, ["moov"]),
    t = [];
  if (!e) return t;
  const r = new DataView(i.buffer, 0),
    s = e.start + 8;
  for (let n = s; n < e.size;) {
    const a = r.getUint32(n);
    (Wl(i.subarray(n + 4, n + 8)) === "pssh" && t.push(new Gl(i, n, n + a)), (n += a));
  }
  return t;
}
function ny(i) {
  const e = [],
    t = new DataView(i.buffer);
  for (let r = 0; r < i.length;) {
    const s = t.getUint32(r);
    (e.push(new Gl(i, r, r + s)), (r += s));
  }
  return e;
}
const za = (i) => {
  const [e] = ry(i);
  if (!e) return;
  const r = sy(i).find((s) => s.isWidevine);
  r && (e.defaultKeyId = r.keyBytes);
};
class Yl {
  version = [3, 2, 0];
  frames = [];
  flags = { unsynchronized: !1, extendedHeader: !1, footer: !1, experimental: !1 };
  get major() {
    return this.version[0];
  }
  get minor() {
    return this.version[1];
  }
  get revision() {
    return this.version[2] ?? 0;
  }
  static parse(e) {
    return ay(e);
  }
  constructor(e) {
    ((this.version = e.version),
      (this.flags = { unsynchronized: !1, extendedHeader: !1, footer: !1, experimental: !1, ...e.flags }),
      (this.frames = e.frames ?? []));
  }
}
function ay(i) {
  if (i.length === 0 || oy(i) !== "ID3") return;
  const e = {};
  let t = 3;
  ((e.version = [3, i[t++], i[t++]]), (e.flags = ly(i)), (t += 1));
  const r = t + 4 + Us(i.subarray(t, t + 4));
  return (
    (t += 4),
    e.flags.extendedHeader && (t += Us(i.subarray(t, t + 4))),
    e.version[1] > 2 && (e.frames = zl(i, e.version, [t, r])),
    new Yl(e)
  );
}
function oy(i, e = 0) {
  return Je(i.subarray(e, 3));
}
function ly(i, e = 5) {
  const t = i[e];
  return { unsynchronized: Vi(t, 7), extendedHeader: Vi(t, 6), experimental: Vi(t, 5), footer: Vi(t, 4) };
}
const cy = { WXXX: yy, TXXX: fy, TPE1: uy, TIT2: hy, TALB: dy, TEXT: py, PRIV: my, CHAP: gy };
function zl(i, e, t) {
  t = t ?? [0, i.byteLength];
  const r = t[1] ?? i.byteLength;
  let s = t[0] ?? 0;
  const n = new DataView(i.buffer, 0, r),
    a = [];
  for (; s + 8 <= r;) {
    const o = Je(i.subarray(s, s + 4));
    s += 4;
    const l = e[1] === 4 ? Us(i.subarray(s, s + 4)) : n.getUint32(s);
    if (((s += 4), i[s++] << (8 + i[s++]), s + l > r)) break;
    const c = i.slice(s, s + l),
      h = cy[o]?.(o, c, e);
    (h && a.push(h), (s += l));
  }
  return a;
}
function uy(i, e, t) {
  return { key: "TPE1", data: Ir(Je(e.subarray(1), Wt(e[0]))) };
}
function dy(i, e, t) {
  return { key: "TALB", data: Ir(Je(e.subarray(1), Wt(e[0]))) };
}
function hy(i, e, t) {
  return { key: "TIT2", data: Ir(Je(e.subarray(1), Wt(e[0]))) };
}
function py(i, e, t) {
  return { key: "TEXT", data: Ir(Je(e.subarray(1), Wt(e[0]))) };
}
function fy(i, e, t) {
  const r = Wt(e[0]),
    [s, n] = wr(e.subarray(1), r),
    a = n > 0 ? n + 2 : 0;
  return { key: "TXXX", data: Je(e.subarray(a), r), description: s };
}
function yy(i, e, t) {
  const r = Wt(e[0]),
    [s, n] = wr(e.subarray(1), r),
    a = n > 0 ? n + 2 : 0;
  return { key: "WXXX", data: Je(e.subarray(a), r), description: s };
}
function my(i, e, t) {
  const [r, s] = wr(e);
  if (s !== 0) return { key: "PRIV", owner: r, data: e.slice(s + 1) };
}
function gy(i, e, t) {
  const r = new DataView(e.buffer),
    s = { key: "CHAP", elementId: "", startTime: 0, endTime: 0, frames: [] },
    [n, a] = wr(e);
  s.elementId = n;
  let o = a + 1;
  return (
    (s.startTime = r.getUint32(o)),
    (o += 4),
    (s.endTime = r.getUint32(o)),
    (o += 4),
    (s.startOffset = r.getUint32(o)),
    (o += 4),
    (s.endOffset = r.getUint32(o)),
    (o += 4),
    (s.frames = zl(e, t, [o, e.length])),
    s
  );
}
function Je(i, e = "utf-8") {
  return new TextDecoder(e).decode(i);
}
function Vi(i, e) {
  return (i & (1 << e)) !== 0;
}
const vy = { 0: "iso-8859-1", 1: "utf-16", 2: "utf-16be", 3: "utf-8" };
function Wt(i) {
  return vy[i] ?? "iso-8859-1";
}
function Ir(i) {
  return i.replace(/^\0*|\0*/g, "");
}
function wr(i, e = "utf-8", t = 0) {
  const r = [];
  for (let s = t; s < i.byteLength; s++) {
    const n = i[s];
    if (n === 0) break;
    r.push(n);
  }
  return [Je(new Uint8Array(r), e), r.length];
}
function Us(i) {
  return (i[0] & 127) * 2097152 + (i[1] & 127) * 16384 + (i[2] & 127) * 128 + (i[3] & 127);
}
function xs(i, e, t) {
  return e + 4 > i.length ? !1 : i[e] === t[0] && i[e + 1] === t[1] && i[e + 2] === t[2] && i[e + 3] === t[3];
}
function by(i) {
  return i?.length >= 8 ? xs(i, 4, [102, 116, 121, 112]) : !1;
}
function _y(i) {
  const e = i.length,
    t = [];
  if (by(i)) return t;
  for (let r = 0; r < e; r++) {
    if (xs(i, r, [109, 111, 111, 102])) return t;
    if (xs(i, r, [101, 109, 115, 103])) {
      const s = r - 4,
        a = new DataView(i.buffer, s).getUint32(0),
        o = i.subarray(s, s + a);
      ((r = r + a - 1), t.push(o));
    }
  }
  return t;
}
class Ql {
  performer;
  title;
  album;
  links;
  storefrontAdamIds;
  blob;
  constructor(e) {
    ((this.performer = e?.performer),
      (this.title = e?.title),
      (this.album = e?.album),
      (this.links = e?.links),
      (this.storefrontAdamIds = e?.storefrontAdamIds ?? {}),
      (this.blob = e?.blob));
  }
  storefrontAdamId(e) {
    return this.storefrontAdamIds?.[e];
  }
  equals(e) {
    return Ty(this, e);
  }
}
function Ty(i, e) {
  if (i === void 0 && e === void 0) return !0;
  if (
    typeof i != typeof e ||
    ((i = i), (e = e), i.album !== e.album || i.title !== e.title || i.performer !== e.performer) ||
    i.links?.length !== e.links?.length
  )
    return !1;
  for (let t = 0; t < (i.links?.length ?? 0); t++) if (!Qa(i.links?.[t], e.links?.[t])) return !1;
  return !(!Qa(i.storefrontAdamIds, e.storefrontAdamIds) || !Hd(i.blob, e.blob));
}
function Qa(i, e) {
  if (i === void 0 && e === void 0) return !0;
  if (typeof i != typeof e) return !1;
  ((i = i), (e = e));
  const t = Object.keys(i),
    r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const s of t) if (i[s] !== e[s]) return !1;
  return !0;
}
function Ey(i) {
  const e = {};
  for (const t of i)
    if (t.key !== void 0)
      switch (t.key) {
        case "TALB":
          e.album = t.data;
          break;
        case "TIT2":
          e.title = t.data;
          break;
        case "TPE1":
          e.performer = t.data;
          break;
        case "WXXX":
          t.description !== void 0 &&
            (e.links === void 0 && (e.links = []),
            e.links.some((r) => r.url === t.data) || e.links.push({ description: t.description ?? "", url: t.data }));
          break;
        case "PRIV":
          (t.owner === "com.apple.radio.adamid" && (e.storefrontAdamIds = Xl(t.data)),
            t.owner === "com.apple.radio.ping.jingle" && (e.blob = Jl(t.data)));
          break;
      }
  return new Ql(e);
}
function ky(i) {
  const e = {};
  for (const t of i) {
    if (!rf(t) || t?.value === void 0) continue;
    const r = t.value;
    switch (r.key) {
      case "TALB":
        e.album = r.data;
        break;
      case "TIT2":
        e.title = r.data;
        break;
      case "TPE1":
        e.performer = r.data;
        break;
      case "WXXX":
        ((e.links = e.links ?? []),
          e.links.some(({ url: s }) => s === r.data) ||
            e.links.push({ description: r.description ?? "", url: r.data }));
        break;
      case "PRIV": {
        const s = r.owner || r.info;
        (s === "com.apple.radio.ping.jingle" && (e.blob = Jl(r.data)),
          s === "com.apple.radio.adamid" && (e.storefrontAdamIds = Xl(r.data)));
        break;
      }
    }
  }
  return new Ql(e);
}
function Xl(i) {
  let e;
  i.constructor.name === "Uint8Array" ? (e = new TextDecoder("utf-8").decode(i)) : (e = i);
  const t = e.trim().split(",");
  if (t.length === 0) return;
  const r = (n) => n === void 0 || n === "",
    s = {};
  for (const n of t) {
    const [a, o] = n.split(":", 2).map((l) => l.trim());
    !r(a) && !r(o) && o !== "0" && s[a] === void 0 && (s[a] = o);
  }
  return s;
}
function Jl(i) {
  return typeof i == "string" ? Uint8Array.from(atob(i), (e) => e.charCodeAt(0)) : i;
}
class Sy {
  constructor(e) {
    this.data = e;
    const t = new DataView(e.buffer);
    let r = 8;
    if (e[r] !== 1) return;
    ((r += 4), (this.timeScale = t.getUint32(r)), (r += 4));
    const n = t.getUint32(r);
    r += 4;
    const a = t.getUint32(r);
    if (((r += 4), (this.presentationTime = 2 ** 32 * n + a), !Number.isSafeInteger(this.presentationTime)))
      throw ((this.presentationTime = Number.MAX_SAFE_INTEGER), new Error("Failed to create 64 bit integer"));
    ((this.eventDuration = t.getUint32(r)), (r += 4), (this.id = t.getUint32(r)), (r += 4));
    const [o, l] = Ya(e, r);
    ((r += l + 1), (this.schemeIdUri = o));
    const [c, h] = Ya(e, r);
    ((r += h + 1), (this.payload = e.subarray(r, e.byteLength)), (this.id3 = Yl.parse(this.payload)));
  }
  schemeIdUri;
  eventDuration;
  presentationTime;
  payload;
  timeScale;
  id3;
  id;
  _timedMetadata;
  get length() {
    return this.data.length;
  }
  get elementPresentationTime() {
    const { presentationTime: e, timeScale: t } = this;
    return e && t ? Math.round(e / t) : NaN;
  }
  get timedMetadata() {
    if (this._timedMetadata) return this._timedMetadata;
    const e = this.id3?.frames;
    if (e) return ((this._timedMetadata = Ey(e)), this._timedMetadata);
  }
}
class Py {
  constructor(e, t) {
    ((this._currentTime = e), (this._onDidChange = t), (this._getCurrentEmsg = this._getCurrentEmsg.bind(this)));
  }
  _currentEmsgInterval;
  _emsgLookup = {};
  _currentEmsg;
  processEmsgs(e) {
    const t = _y(e);
    t.length &&
      (this._currentEmsgInterval || (this._currentEmsgInterval = setInterval(this._getCurrentEmsg, 1e3)),
      t.forEach((r) => {
        const s = new Sy(r);
        this._emsgLookup[s.elementPresentationTime] = s;
      }));
  }
  stop() {
    const { _currentEmsgInterval: e } = this;
    e && clearInterval(e);
  }
  _getCurrentEmsg() {
    const { _currentTime: e, _emsgLookup: t } = this,
      r = Math.round(e()),
      s = [],
      n = Object.keys(t);
    for (let o = 0; o < n.length; o++) {
      const l = parseInt(n[o], 10);
      if (l < r) s.push(l);
      else break;
    }
    const a = s.pop();
    if (a) {
      const o = t[a];
      if (!o) return;
      const { _currentEmsg: l, _onDidChange: c } = this,
        h = l?.payload,
        g = o.payload;
      ((!h || !on(h, g)) && ((this._currentEmsg = o), c(o)), this._cleanupEmsgs(a));
    }
  }
  _cleanupEmsgs(e) {
    const { _emsgLookup: t } = this;
    Object.keys(t).forEach((s) => {
      parseInt(s, 10) < e && delete t[s];
    });
  }
}
class Iy {
  constructor(e, t, r) {
    ((this._item = e),
      (this._timedMetadataManager = new Py(
        () => t.currentTime,
        (s) => {
          r.publish(Ae.bufferTimedMetadataDidChange, {
            item: this._item,
            metadata: s.timedMetadata,
            position: t.currentTime,
            playingDate: void 0,
          });
        },
      )));
  }
  _timedMetadataManager;
  process(e, t) {
    const { _item: r } = this;
    try {
      r.isLiveRadioStation
        ? this._processLiveRadioSegment(e, t)
        : r.hasOffersHlsUrl && this._processHlsOffersSegment(e, t);
    } catch (s) {
      u.error("Error processing segment", s);
    }
  }
  stop() {
    this._timedMetadataManager.stop();
  }
  _processHlsOffersSegment(e, t) {
    e.isInitSegment && za(t);
  }
  _processLiveRadioSegment(e, t) {
    (e.isInitSegment && za(t), this._timedMetadataManager.processEmsgs(t));
  }
}
var wy = Object.defineProperty,
  Ay = Object.getOwnPropertyDescriptor,
  Pn = (i, e, t, r) => {
    for (var s = Ay(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && wy(e, t, s), s);
  };
const b = u.createChild("mse"),
  Ry = ke.get("mk-mse-buffer"),
  { manifestParsed: Xa } = F;
class Ar {
  dispatcher;
  mediaSource;
  sourceBuffer;
  element;
  _currentTime;
  currentlyLoadingSegmentIndex;
  duration;
  firstSegmentLoadPromise = Promise.resolve();
  hasKickstarted = !1;
  isOverBufferLimit;
  seekResolver;
  seekWhenUpdated;
  segmentIndexToFetch = -1;
  segmentProcessor;
  timeToTrim = 10;
  isAtEndOfStream = !1;
  isFullyBuffered = !1;
  _playableUrl;
  clip;
  deferredRemoves = [];
  timestampOffsetAdjustment;
  playbackTimeline;
  currentTimestampOffset = 0;
  nextSeamlessTransition;
  constructor({ dispatcher: e, element: t, manifest: r, currentTime: s, duration: n, clip: a }) {
    ((this.dispatcher = e),
      (this.clip = a),
      (this.element = t),
      (this.mediaSource = new MediaSource()),
      this.mediaSource.addEventListener("sourceopen", this.onSourceOpen),
      (this.segmentProcessor = new Iy(r.mediaItem, t, e)),
      (this.playbackTimeline = { current: { manifest: r } }),
      r.addEventListener(Xa, this.onManifestParsed),
      (this._currentTime = s || 0),
      (this.duration = n),
      (window.mseBuffer = this));
  }
  onSourceOpen() {
    b.debug("mediaSource open handler");
    const { mediaSource: e } = this;
    if (e.activeSourceBuffers.length > 0) {
      b.debug("not adding new source buffer");
      return;
    }
    b.debug("adding new source buffer");
    const t = e.addSourceBuffer(Al);
    ((this.sourceBuffer = t), t.addEventListener("updateend", this.updateEndHandler));
    const { clip: r, hasAppendWindowSupport: s } = this;
    (r &&
      (s
        ? (b.debug("appendWindowStart/End", r.start, r.end),
          (t.appendWindowStart = r.start),
          (t.appendWindowEnd = r.end))
        : (b.debug("seeking for clip", r.start), We(this.seek(r.start)))),
      this.updateSegmentToFetch(0, !0));
  }
  setNextManifest(e) {
    (b.debug("setting next manifest for ", e.mediaItem.title),
      this.nextSeamlessTransition
        ? (b.debug(`abandoning transition scheduled for ${this.nextSeamlessTransition}`),
          this.revertSeamlessTransition(!0),
          (this.playbackTimeline.next = { manifest: e }))
        : ((this.playbackTimeline.next = { manifest: e }),
          this.isFullyBuffered &&
            (b.debug("current song is fully buffered, beginning transition to next"),
            this.transitionToNextManifest())));
  }
  isItemPlaying(e) {
    const { playbackTimeline: t } = this,
      r = this.nextSeamlessTransition ? t.previous?.manifest.mediaItem : t.current?.manifest.mediaItem;
    return r ? (b.debug(`isItemPlaying ${e.title}, ${r.title}, ${e.id === r.id}`), e.id === r.id) : !1;
  }
  get currentItem() {
    return this.manifest.mediaItem;
  }
  get playableUrl() {
    let e = this._playableUrl;
    return (
      e || ((e = window.URL.createObjectURL(this.mediaSource)), b.debug("created url", e), (this._playableUrl = e), e)
    );
  }
  get segments() {
    const { manifest: e, clip: t } = this;
    return t ? e.segmentsForTimeRange(t) : e.segments || [];
  }
  get currentTime() {
    return this._currentTime;
  }
  set currentTime(e) {
    if (((e = e + this.currentTimestampOffset), this._currentTime === e)) return;
    const { nextSeamlessTransition: t } = this;
    if (t && e >= t) {
      (b.debug("setting offset to", t),
        (this.currentTimestampOffset = t || 0),
        (this.nextSeamlessTransition = void 0),
        (this.duration = this.manifest.mediaItem.playbackDuration / 1e3),
        b.debug("buffer setting duration to", this.duration));
      const a = { previous: this.playbackTimeline.previous?.manifest?.mediaItem, current: this.manifest.mediaItem };
      (b.debug("dispatching seamless audio transition", a), this.dispatcher.publish(Ae.seamlessAudioTransition, a));
    }
    this._currentTime = e;
    const { isOverBufferLimit: r, timeToTrim: s } = this,
      n = e > this.timeToTrim;
    r && n && (b.debug("buffer over limit, trimming to ", s), this.removeToTime(s), (this.timeToTrim += 10));
  }
  get hasAppendWindowSupport() {
    return this.sourceBuffer?.appendWindowStart !== void 0;
  }
  async seek(e) {
    const { duration: t, seekWhenUpdated: r, sourceBuffer: s } = this;
    if (
      (this.resolveSeekPromise(!1),
      b.debug("seek to ", e),
      (e = +e),
      e > t && (b.debug("rounding seek time to duration", e, t), (e = t)),
      !s)
    )
      return !1;
    if ((this.revertSeamlessTransition(), s.updating))
      return (
        b.debug("sourcebuffer updating, deferring seek"),
        new Promise((o) => {
          (r && r.resolve(!1), (this.seekWhenUpdated = { seek: this.seek.bind(this, e), resolve: o }));
        })
      );
    ((this.currentlyLoadingSegmentIndex = void 0),
      this.updateSegmentToFetch(0, !0),
      this.removeToTime(e),
      (this.timeToTrim = Math.floor(e / 10) * 10));
    const n = this.getSegmentForTime(e);
    (n !== 0 && (await this.firstSegmentLoadPromise),
      b.debug("seeking to", e, "segment", n),
      this.updateSegmentToFetch(n, !0));
    const a = new Promise((o) => {
      this.seekResolver = { time: e, resolve: o };
    });
    return (this.checkSeekBuffered(), a);
  }
  clearNextManifest() {
    (this.revertSeamlessTransition(!0), (this.playbackTimeline.next = void 0));
  }
  revertSeamlessTransition(e = !1) {
    const { playbackTimeline: t, nextSeamlessTransition: r } = this;
    if (!r || !t.previous) {
      b.debug("no need to revert, no transition");
      return;
    }
    ((this.isAtEndOfStream = e),
      b.debug("reverting seamless transition with discardNextManifest", e),
      e ? this.clearBufferToEnd(r) : this.clearBuffer(),
      b.debug(`abandoning transition to ${this.manifest.mediaItem.title}`),
      (t.next = e ? void 0 : t.current),
      (t.current = t.previous),
      (t.previous = void 0));
    const s = this.manifest.mediaItem;
    (b.debug(`current item reverted to ${s.title}`),
      (this.nextSeamlessTransition = void 0),
      (this.duration = s.playbackDuration / 1e3),
      b.debug(`reverted duration to ${this.duration}`),
      e ||
        ((this.currentTimestampOffset = 0),
        (this.timestampOffsetAdjustment = 0),
        b.debug("reverted currentTimestampOffset and timestampOffsetAdjustment to 0")),
      this.printInfo(),
      (this.segmentIndexToFetch = -1));
  }
  get streamHasEnding() {
    return !this.manifest.mediaItem.isLiveRadioStation;
  }
  stop() {
    (this.segmentProcessor.stop(), this.setEndOfStream(), this.remove());
  }
  remove() {
    b.debug("removing sourceBuffer and mediaSource");
    const { sourceBuffer: e, mediaSource: t } = this;
    (this.seekResolver?.resolve(!1), this.manifest.removeEventListener(Xa, this.onManifestParsed));
    const r = this._playableUrl;
    (r && (b.debug("revoking url", r), window.URL.revokeObjectURL(r)),
      t.removeEventListener("sourceopen", this.onSourceOpen),
      e && (e.removeEventListener("updateend", this.updateEndHandler), (this.sourceBuffer = void 0)));
  }
  onManifestParsed() {
    const e = this.segmentIndexToFetch + 1;
    (b.debug("manifestParsed, loading segment", e), this.updateSegmentToFetch(e, !0));
  }
  updateEndHandler() {
    if ((this.kickstartBuffer(), this.clearDeferredRemove())) return;
    if ((b.debug("update end", this.seekWhenUpdated), this.seekWhenUpdated)) {
      b.debug("updateEndHandler resolving seekWhenUpdated");
      const { seekWhenUpdated: s } = this;
      (We(s.seek().then(s.resolve)), (this.seekWhenUpdated = void 0));
      return;
    }
    this.checkSeekBuffered();
    const { clip: e, sourceBuffer: t, hasAppendWindowSupport: r } = this;
    if (e && t && !r) {
      const { buffered: s } = t;
      if (this.isTimeBuffered(e.end + 1)) {
        const n = s.end(s.length - 1);
        (b.debug("clipping sourcebuffer to", e.end, n), t.remove(e.end, n));
        return;
      }
    }
    if (this.isAtEndOfStream) {
      (b.debug("buffer is at end of stream"),
        this.streamHasEnding &&
          (b.debug("isAtEndOfStream, not fetching any more segments"),
          this.playbackTimeline.next || this.setEndOfStream(),
          this.transitionToNextManifest()),
        (this.isAtEndOfStream = !1));
      return;
    }
    (b.debug("updateEndHandler invoking loadSegment"), We(this.loadSegment()));
  }
  clearDeferredRemove() {
    if (this.deferredRemoves.length === 0) return !1;
    const e = this.deferredRemoves.shift();
    return (
      b.trace("clearDeferredRemove", e),
      e.end > e.start
        ? this.sourceBuffer?.remove(e.start, e.end)
        : e.end <= e.start &&
          b.warn(
            `Trying to remove an invalid time range from SourceBuffer: |${e.start} <=> ${e.end}| (${e.end - e.start})`,
          ),
      !0
    );
  }
  transitionToNextManifest() {
    b.debug("beginning transition to next manifest");
    const { playbackTimeline: e, sourceBuffer: t } = this;
    if (!e.next || !t) {
      b.debug("no next manifest");
      return;
    }
    const r = this.endOfBufferTime || this.currentTimestampOffset;
    (b.debug("setting seamless transition at", r),
      (this.nextSeamlessTransition = r),
      (this.timestampOffsetAdjustment = r),
      (this.playbackTimeline.current.endTime = r),
      (e.previous = e.current),
      b.debug("previous manifest set to", e.previous?.manifest.mediaItem.title),
      (e.current = e.next),
      b.debug("current manifest set to", e.current.manifest.mediaItem.title),
      (e.next = void 0),
      this.updateSegmentToFetch(0, !0),
      this.printInfo());
  }
  updateSegmentToFetch(e, t = !1) {
    this.segments.length &&
      e < this.segments.length &&
      e !== this.segmentIndexToFetch &&
      ((this.segmentIndexToFetch = e),
      t && (b.debug("updateSegmentToFetch invoking loadSegment"), We(this.loadSegment())));
  }
  async loadSegment() {
    const e = this.segmentIndexToFetch,
      t = this.segments[e];
    if (e === this.currentlyLoadingSegmentIndex) {
      b.debug(`segment ${e} is currently loading, not loading it again`);
      return;
    }
    if (t)
      try {
        (b.debug(`begin loadSegment ${e}`), (this.currentlyLoadingSegmentIndex = e));
        const r = t.load();
        e === 0 && (this.firstSegmentLoadPromise = r);
        const s = await r;
        if (e !== 0 && e !== this.segmentIndexToFetch) {
          b.debug("load segment index to fetch changed, not processing bytes for segment", e);
          return;
        }
        (this.segmentProcessor.process(t, s), b.debug(`loadSegment processed: ${e}`));
        const { sourceBuffer: n, timestampOffsetAdjustment: a } = this;
        if (!n) return;
        try {
          (typeof a == "number" &&
            (b.debug("adjusting timestampOffset of sourcebuffer to", a),
            (n.timestampOffset = a),
            (this.timestampOffsetAdjustment = void 0)),
            n.appendBuffer(s),
            (this.isFullyBuffered = !1),
            (this.isOverBufferLimit = !1),
            b.debug("appended to buffer", s.length),
            this.printBufferTimes(),
            e === this.segments.length - 1
              ? (this.isAtEndOfStream = !0)
              : e === this.segmentIndexToFetch &&
                (b.debug("loadSegment bumping segment index to fetch to ", e + 1), this.updateSegmentToFetch(e + 1)));
        } catch (o) {
          o.name === "QuotaExceededError"
            ? ((this.isOverBufferLimit = !0), b.debug("reached buffer limit"))
            : b.warn("Error appending to source buffer", o);
        }
      } catch (r) {
        (b.error("Error loading segment", r), this.dispatcher.publish(Ae.loadSegmentError, r));
      } finally {
        this.currentlyLoadingSegmentIndex = void 0;
      }
  }
  setEndOfStream() {
    const { sourceBuffer: e, mediaSource: t } = this;
    !e ||
      t.readyState === "ended" ||
      (!e.updating && t.readyState === "open"
        ? (b.debug("mediaSource.endOfStream"), t.endOfStream(), (this.isFullyBuffered = !0))
        : b.error("Could not end of stream (updating, readyState)", e.updating, t.readyState));
  }
  removeToTime(e) {
    (b.debug("removing to time", e),
      e > 0 && (this.isTimeBuffered(e) || this.isOverBufferLimit) && this.safeSourceBufferRemove(0, e));
  }
  safeSourceBufferRemove(e, t) {
    b.trace("safeSourceBufferRemove", e, t);
    const { sourceBuffer: r } = this;
    r &&
      (r.updating
        ? this.deferredRemoves.push({ start: e, end: t })
        : t <= e
          ? b.warn(`Trying to remove an invalid time range from SourceBuffer: |${e} <=> ${t}| (${t - e})`)
          : r.remove(e, t));
  }
  get previousOffset() {
    return this.playbackTimeline?.previous?.endTime || 0;
  }
  get manifest() {
    return this.playbackTimeline.current?.manifest;
  }
  checkSeekBuffered() {
    const { seekResolver: e, currentTimestampOffset: t } = this;
    if (!e) return;
    const { time: r } = e,
      s = r + t,
      n = this.isTimeBuffered(s);
    (b.debug("resolving seek for time, adjustedTime, isBuffered", r, s, n),
      this.printBufferTimes(),
      n &&
        (b.debug("resolving seek to true for time:", s), (this.element.currentTime = s), this.resolveSeekPromise(!0)));
  }
  resolveSeekPromise(e) {
    this.seekResolver && (this.seekResolver.resolve(e), (this.seekResolver = void 0));
  }
  get endOfBufferTime() {
    const e = this.sourceBuffer?.buffered;
    return !e || !e.length ? !1 : e.end(e.length - 1);
  }
  isTimeBuffered(e) {
    const t = this.sourceBuffer?.buffered;
    if (!t) return !1;
    for (let r = 0; r < t.length; r++)
      if ((b.debug("isTimeBuffered", t.start(r), e, t.end(r)), e >= t.start(r) && e <= t.end(r))) return !0;
    return !1;
  }
  clearBufferToEnd(e) {
    const { sourceBuffer: t } = this;
    if (!t || !t.buffered) return;
    const r = t.buffered.end(t.buffered.length - 1);
    this.safeSourceBufferRemove(e, r);
  }
  clearBuffer() {
    const { sourceBuffer: e } = this;
    if (!e || !e.buffered) return;
    const t = e.buffered;
    for (let r = 0; r < t.length; r++) this.safeSourceBufferRemove(t.start(r), t.end(r));
  }
  get bufferTimesString() {
    const e = this.sourceBuffer?.buffered;
    if (!e) return "";
    const t = [];
    for (let r = 0; r < e.length; r++) t.push(`start ${e.start(r)} end: ${e.end(r)}`);
    return t.join(",");
  }
  printBufferTimes() {
    Ry && b.debug("buffer times", this.bufferTimesString);
  }
  getSegmentForTime(e) {
    return Math.floor(e / 10) + 1;
  }
  kickstartBuffer() {
    const { hasKickstarted: e, element: t, clip: r } = this,
      { buffered: s } = t;
    if (!e) {
      if (this.manifest.mediaItem.isSong) {
        r && this.isTimeBuffered(r.start) && ((t.currentTime = r.start), (this.hasKickstarted = !0));
        return;
      }
      s.length && ((t.currentTime = s.start(0)), (this.hasKickstarted = !0));
    }
  }
  printInfo() {
    const { playbackTimeline: e } = this;
    (b.info("---- Buffer Info ----"),
      b.info("currently buffering item", e.current.manifest.mediaItem.title),
      b.info("next item to buffer", e.next?.manifest.mediaItem.title),
      b.info("previously buffered item", e.previous?.manifest.mediaItem.title),
      b.info("currentTimestampOffset", this.currentTimestampOffset),
      b.info("currentTime", this.currentTime),
      b.info("duration", this.duration),
      b.info("nextSeamlessTransition", this.nextSeamlessTransition),
      b.info("timestampOffsetAdjustment", this.timestampOffsetAdjustment),
      b.info("buffered times", this.bufferTimesString),
      b.info("isAtEndOfStream", this.isAtEndOfStream),
      b.info("isFullyBuffered", this.isFullyBuffered),
      b.info("segmentIndexToFetch", this.segmentIndexToFetch),
      b.info("segments.length", this.segments.length),
      b.info("---- End Buffer Info ----"));
  }
}
Pn([T()], Ar.prototype, "onSourceOpen");
Pn([T()], Ar.prototype, "onManifestParsed");
Pn([T()], Ar.prototype, "updateEndHandler");
var Cy = Object.defineProperty,
  Dy = Object.getOwnPropertyDescriptor,
  Gt = (i, e, t, r) => {
    for (var s = Dy(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Cy(e, t, s), s);
  };
const { mediaPlaybackError: ii } = f,
  Oy = 15;
class Ye extends kr {
  currentAudioTrack = void 0;
  currentTextTrack = void 0;
  currentVideoTrack = void 0;
  textTracks = [];
  audioTracks = [];
  videoTracks = [];
  audio;
  isSeamlessAudioTransitionsEnabled = !1;
  delaySeamlessCdmUpdates = !1;
  isTabHidden = !1;
  pendingPlaybackItem;
  extension;
  mediaPlayerType = "audio";
  playerName = "AudioPlayer";
  manifest;
  nextManifest;
  constructor(e) {
    super(e);
    const t = e.bag?.features ?? {};
    ((this.isSeamlessAudioTransitionsEnabled = !!t["seamless-audio-transitions"]),
      (this.delaySeamlessCdmUpdates = !!t["delay-seamless-cdm-updates"]),
      (window.audioPlayer = this),
      this._dispatcher.subscribe(Ae.loadSegmentError, this.onLoadSegmentError),
      this.setupVisibilityTracking());
  }
  async destroy() {
    (super.destroy(),
      this._dispatcher.unsubscribe(Ae.loadSegmentError, this.onLoadSegmentError),
      this.tearDownVisibilityTracking());
  }
  onLoadSegmentError(e) {
    (this._dispatcher.publish(ii, new p(p.Reason.MEDIA_SESSION, e)), this.destroy());
  }
  get currentPlayingDate() {}
  get isPlayingAtLiveEdge() {
    return !1;
  }
  get seekableTimeRanges() {
    return this.currentPlaybackDuration ? [{ start: 0, end: this.currentPlaybackDuration }] : void 0;
  }
  get supportsPreviewImages() {
    return !1;
  }
  get _targetElement() {
    return this.audio;
  }
  async initializeExtension() {
    ((this.extension = new Hl({
      mediaElement: this.audio,
      contentType: Al,
      services: { runtime: this.services.runtime },
    })),
      await this.extension.initializeKeySystem(),
      this.extension.addEventListener(F.playbackLicenseError, (e) => {
        (this.resetDeferredPlay(), this._dispatcher.publish(ii, e));
      }),
      this.extension.addEventListener(F.playbackSessionError, (e) => {
        (this._dispatcher.publish(ii, new p(p.Reason.MEDIA_SESSION, e)), this.destroy());
      }));
  }
  async initializeMediaElement() {
    const e = Tn();
    ((e.autoplay = !1),
      (e.id = "apple-music-player"),
      (e.controls = !1),
      (e.muted = !1),
      (e.playbackRate = 1),
      (e.preload = "metadata"),
      (e.volume = 1),
      (this.audio = e),
      document.body.appendChild(e),
      u.debug("initializedMediaElement", e));
  }
  removeEventHandlers() {
    (this._targetElement.removeEventListener("timeupdate", this.onTimeUpdate),
      this._targetElement.removeEventListener("timeupdate", this.delayedCdmUpdateCheck),
      super.removeEventHandlers());
  }
  async stopMediaElement() {
    (await super.stopMediaElement(), await this.tearDownManifests(), this._buffer?.stop(), (this._buffer = void 0));
  }
  async preloadItem(e) {
    const { extension: t, nextManifest: r } = this,
      s = this._buffer;
    if (e.type !== "song" || !(s && t) || !this.isSeamlessAudioTransitionsEnabled || e.playRawAssetURL) return;
    if (r?.mediaItem.id === e.id) {
      u.debug("already have next manifest for ", e.title);
      return;
    }
    if (r && r.mediaItem.id !== e.id) {
      u.debug(`preventing race condition: not overwriting nextManifest for ${r.mediaItem.title} with ${e.title}`);
      return;
    }
    (this._targetElement.removeEventListener("timeupdate", this.onTimeUpdate),
      this._targetElement.addEventListener("timeupdate", this.onTimeUpdate),
      u.debug("player preparing next manifest for", e.title));
    const n = await this.loadAndParseManifest(e, !1);
    (s.setNextManifest(n), t.setMediaItem(e), (this.nextManifest = n));
  }
  async playItemFromUnencryptedSource(e, t, r, s) {
    throw new y("mk-244", y.Reason.CONTENT_UNSUPPORTED, {
      description: "AudioPlayer cannot play unencrypted sources",
      data: { url: e, item: s },
    });
  }
  async playItemFromEncryptedSource(e, t = !1, r) {
    const s = this._paused && !t;
    u.debug("playItemFromEncryptedSource", e.title);
    const { browser: n } = this.services.runtime,
      a = n.isSafari && n.major === 26;
    if (this.isTabHidden && this.extension?.isFairplay && er(e) && a && !t)
      return (
        u.debug("Tab is hidden, suspending FairPlay song playback for", e.title),
        (this.pendingPlaybackItem = e),
        Promise.resolve()
      );
    const o = s ? void 0 : this.startPlaybackSequence();
    if (e.playRawAssetURL)
      return (
        (e.playbackType = oe.unencryptedFull),
        (this.nowPlayingItem = e),
        await this._playAssetURL(e.assetURL, s),
        this.finishPlaybackSequence()
      );
    const { extension: l } = this;
    if ((this.delaySeamlessCdmUpdates && this.extension?.session?.applyDelayedCdmUpdates(), !l)) return o;
    ((l.initiated = t),
      l.setMediaItem(e),
      (e.playbackType = oe.encryptedFull),
      (this.nowPlayingItem = e),
      (e.state = x.loading));
    const c = await this.getManifestForItem(e);
    this.manifest = c;
    const h = ql();
    if (((e.isSong || (l.isFairplay && h)) && (l.extURI = c.extURI), (e.state = x.ready), l.isFairplay && !h)) {
      let g = e.assetURL;
      (r?.startTime && (g += `#t=${r.startTime}`), await this._playAssetURL(g, s));
    } else {
      const g = this._buffer;
      !g || !this.isSeamlessAudioTransitionsEnabled || !g.isItemPlaying(c.mediaItem)
        ? await this.beginNewBufferForItem(s, c, r)
        : u.debug("already have buffer, continuing playback");
    }
    return this.finishPlaybackSequence();
  }
  async getManifestForItem(e) {
    u.debug("reconciling item to play against playing item");
    const { nextManifest: t, manifest: r, isSeamlessAudioTransitionsEnabled: s } = this,
      n = this._buffer;
    if (!n || !r)
      return (
        u.debug("no buffer or manifest, creating manifest [title, buffer, manifest]", e.title, !!n, !!r),
        this.loadAndParseManifest(e)
      );
    if (!s)
      return (
        u.debug("seamless transitions disabled, stopping and creating manifest for", e.title),
        await this.tearDownManifests(),
        this.loadAndParseManifest(e)
      );
    const a = !n.isItemPlaying(e);
    u.debug("itemMismatch", a);
    let o;
    const l = t?.mediaItem.id === e.id;
    return (
      t && !a && l
        ? (u.debug(`replacing manifest for ${r.mediaItem.title} with next manifest ${t.mediaItem.title}`),
          (o = t),
          (this.nextManifest = void 0),
          u.debug("cease listening for keys on manifest for", r.mediaItem.title),
          await this.tearDownManifest(r))
        : a
          ? t?.mediaItem.id !== e.id
            ? (u.debug(`item to play ${e.title} does not match playing or next items, tearing down all manifests`),
              await this.tearDownManifests(),
              (o = await this.loadAndParseManifest(e)))
            : (u.debug(`item to play ${e.title} matches next item, tearing down current manifest`),
              await this.tearDownManifest(r),
              (o = t))
          : (u.debug("item is already playing, returning existing manifest"), (o = r)),
      u.debug("getManifestForItem loading keys for", o.mediaItem.title),
      this.extension?.session?.loadKeys(o.keyValues, o.mediaItem),
      o
    );
  }
  async seekToTime(e) {
    const t = this._buffer;
    if (t) {
      if ((u.debug("audio-player: buffer seek to", e), !(await t.seek(e)))) return;
      this.isSeamlessAudioTransitionsEnabled && this.onTimeUpdate();
    } else (u.debug("audio-player: media element seek to", e), (this._targetElement.currentTime = e));
  }
  async tearDownManifests() {
    ((this.manifest = await this.tearDownManifest(this.manifest)),
      (this.nextManifest = await this.tearDownManifest(this.nextManifest)));
  }
  async tearDownManifest(e) {
    const { extension: t } = this;
    e &&
      (u.debug("tearing down manifest for", e.mediaItem.title),
      e.stop(),
      t && (await t.clearSessions(e.keyValues)),
      e.removeEventListener(mi.keysParsed, this.loadKeysHandler));
  }
  async loadAndParseManifest(e, t = !0) {
    u.debug(`will load and parse manifest for ${e.title}, loadKeys ${t}`);
    let r;
    try {
      return (
        (r = await jl.load(e, {
          cache: !1,
          services: { runtime: this.services.runtime, request: this.services.request },
        })),
        t && r.addEventListener(mi.keysParsed, this.loadKeysHandler),
        r.parse(),
        r
      );
    } catch (s) {
      this.resetDeferredPlay();
      const n = new p(p.Reason.NETWORK_ERROR, "Could not fetch manifest");
      throw ((n.data = s), this._dispatcher.publish(ii, n), n);
    }
  }
  onTimeUpdate() {
    if (!this._buffer) return;
    const { currentPlaybackTimeRemaining: t, nextManifest: r, delaySeamlessCdmUpdates: s } = this;
    r &&
      t < Oy &&
      (u.debug("player loading keys for", r.mediaItem.title, s),
      s
        ? (this.extension?.session?.loadKeys(r.keyValues, r.mediaItem, { delayCdmUpdate: !0 }),
          this._targetElement.addEventListener("timeupdate", this.delayedCdmUpdateCheck))
        : this.extension?.session?.loadKeys(r.keyValues, r.mediaItem),
      this._targetElement.removeEventListener("timeupdate", this.onTimeUpdate));
  }
  delayedCdmUpdateCheck() {
    const e = this.nowPlayingItem?.playbackDuration,
      t = e ? e / 1e3 : this.currentPlaybackDuration,
      r = this._currentTime,
      s = Number((t - r).toFixed(3));
    if (s < 1) {
      const n = s * 1e3;
      (u.debug("delayed CDM update in ", n),
        setTimeout(() => {
          (u.debug("applying delayed CDM update"), this.extension?.session?.applyDelayedCdmUpdates());
        }, n),
        this._targetElement.removeEventListener("timeupdate", this.delayedCdmUpdateCheck));
    }
  }
  loadKeysHandler(e) {
    this.extension?.session?.loadKeys(e.keys, e.item);
  }
  async beginNewBufferForItem(e, t, r) {
    if (
      (u.debug("creating new MseBuffer for item", t.mediaItem.title, e),
      this._buffer && (u.debug("stopping old buffer"), this._buffer.stop()),
      (this._buffer = new Ar({
        dispatcher: this._dispatcher,
        element: this._targetElement,
        duration: t.mediaItem.playbackDuration / 1e3,
        manifest: t,
      })),
      await this._playAssetURL(this._buffer.playableUrl, !0),
      !e)
    ) {
      let s = Promise.resolve();
      return (r?.startTime && (s = this.seekToTime(r.startTime)), s.then(() => this._playMedia()));
    }
  }
  async setPresentationMode(e) {
    return Promise.resolve();
  }
  async loadPreviewImage(e) {}
  setupVisibilityTracking() {
    (document.addEventListener(nr, this.onVisibilityChange), (this.isTabHidden = document[Ls] === "hidden"));
  }
  tearDownVisibilityTracking() {
    document.removeEventListener(nr, this.onVisibilityChange);
  }
  onVisibilityChange() {
    const e = this.isTabHidden;
    if (
      ((this.isTabHidden = document[Ls] === "hidden"),
      u.debug("Tab visibility changed:", { wasHidden: e, isTabHidden: this.isTabHidden }),
      e && !this.isTabHidden && this.pendingPlaybackItem && this.extension?.isFairplay && er(this.pendingPlaybackItem))
    ) {
      u.debug("Tab became visible, resuming FairPlay song playback for", this.pendingPlaybackItem.title);
      const t = this.pendingPlaybackItem;
      ((this.pendingPlaybackItem = void 0),
        this.playItemFromEncryptedSource(t, !1).catch((r) => {
          (u.error("Failed to resume FairPlay song playback after tab visibility change:", r),
            this._dispatcher.publish(ii, new p(p.Reason.MEDIA_SESSION, r)));
        }));
    }
  }
}
Gt([T()], Ye.prototype, "onLoadSegmentError");
Gt([ct(250)], Ye.prototype, "seekToTime");
Gt([T()], Ye.prototype, "onTimeUpdate");
Gt([T()], Ye.prototype, "delayedCdmUpdateCheck");
Gt([T()], Ye.prototype, "loadKeysHandler");
Gt([T()], Ye.prototype, "onVisibilityChange");
class My extends jt {
  _currentSession;
  _keySystemAccess;
  _mediaKeysPromise;
  _mediaKeysServerCertificate;
  async attachMedia(e, t) {
    ((this.keySystem = t.keySystem),
      (this._keySystemAccess = t),
      e.addEventListener("encrypted", this.boundHandleSessionCreation, !1));
  }
  detachMedia(e) {
    e.removeEventListener("encrypted", this.boundHandleSessionCreation);
  }
  async createSession(e) {
    u.debug("Encrypted createSession", e);
    const t = this._keySystemAccess;
    if (!t) return;
    const { initData: r, initDataType: s, target: n } = e;
    if (
      (this._mediaKeysPromise ||
        (this._mediaKeysPromise = new Promise(async (a, o) => {
          const l = await t.createMediaKeys();
          try {
            await n.setMediaKeys(l);
          } catch (h) {
            (this.dispatchKeyError(h), o(h));
          }
          const c = await this.loadCertificateBuffer();
          (await l.setServerCertificate(c), (this._mediaKeysServerCertificate = c), a(l));
        })),
      await this._mediaKeysPromise,
      this._mediaKeysServerCertificate)
    )
      return this._createSession(n, r, s);
  }
  generatePSSH(e) {
    const t = new Uint8Array([
        0, 0, 0, 52, 112, 115, 115, 104, 0, 0, 0, 0, 237, 239, 139, 169, 121, 214, 74, 206, 163, 200, 39, 220, 213, 29,
        33, 237, 0, 0, 0, 20, 8, 1, 18, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      ]),
      r = Nt(e);
    for (let s = 0; s < r.length; s++) t[t.length - 16 + s] = r[s];
    return (u.debug("generatePSSH", t), t);
  }
  _createSession(e, t, r) {
    const s = e.mediaKeys.createSession(),
      { item: n } = this;
    if (!n) return;
    (this._teardownCurrentSession(), u.debug("creating media key session", s));
    const a = this.isWidevine && n.isSong;
    let o;
    if (a) o = this.generatePSSH(this.extID);
    else {
      const h = ny(new Uint8Array(t)).find((m) => m.isWidevine)?.rawBytes,
        g = h ? Xe(h) : void 0;
      (u.debug("extracted uri", g), (s.extURI = g), (o = t));
    }
    return (
      s.addEventListener("message", this.startLicenseSession),
      (this._currentSession = s),
      s.generateRequest(r, o).catch((l) => {
        if (l.message.match(/generateRequest.*\(75\)/)) return s.generateRequest(r, o);
        throw l;
      })
    );
  }
  _teardownCurrentSession() {
    this._currentSession &&
      (u.debug("tearing down media key session", this._currentSession),
      this._currentSession.removeEventListener("message", this.startLicenseSession),
      (this._currentSession = void 0));
  }
  applyDelayedCdmUpdates() {}
  async loadKeys(e, t, r) {}
  async clearSessions() {}
}
class Ly extends Pt {
  audioTracks = [];
  textTracks = [];
  videoTracks = [];
  session;
  extURI;
  hasMediaSession;
  initiated;
  isFairplay;
  constructor(e) {
    (super(e), (this.extURI = ""), (this.initiated = !0), (this.isFairplay = !0), (this.hasMediaSession = !0));
  }
  destroy(e) {}
  setMediaItem(e) {}
  async initializeKeySystem() {
    this.session = new My();
  }
  async clearSessions() {}
}
class Ny {
  id = $t();
  playerName = "PlayerStub";
  bitrate = De.STANDARD;
  audioTracks = [];
  currentBufferedProgress = 0;
  currentPlaybackDuration = 0;
  currentPlaybackProgress = 0;
  currentPlaybackTime = 0;
  currentPlaybackTimeRemaining = 0;
  currentPlayingDate = void 0;
  isPlayingAtLiveEdge = !1;
  isPlaying = !1;
  isPrimaryPlayer = !0;
  isReady = !1;
  nowPlayingItem;
  isPaused = !1;
  isStopped = !1;
  playbackState = E.none;
  playbackTargetAvailable = !1;
  playbackTargetIsWireless = !1;
  previewOnly = !1;
  supportsPreviewImages = !1;
  textTracks = [];
  videoTracks = [];
  extension = new Ly([]);
  hasAuthorization = !0;
  windowHandlers;
  isDestroyed = !1;
  services;
  _dispatcher;
  _volume = 1;
  _playbackRate = 1;
  _defaultPlaybackRate = 1;
  constructor(e) {
    ((this.services = e.services),
      (this._dispatcher = e.services.dispatcher),
      (this.windowHandlers = new wt(this, e.services.runtime)));
  }
  currentAudioTrack;
  currentTextTrack;
  currentVideoTrack;
  seekableTimeRanges;
  get hasMediaElement() {
    return !0;
  }
  get playbackRate() {
    return this._playbackRate;
  }
  set playbackRate(e) {
    ((this._playbackRate = e), this._dispatcher.publish(f.playbackRateDidChange, new Event("ratechange")));
  }
  get defaultPlaybackRate() {
    return this._defaultPlaybackRate;
  }
  set defaultPlaybackRate(e) {
    ((this._defaultPlaybackRate = e), this._dispatcher.publish(f.playbackRateDidChange, new Event("ratechange")));
  }
  get volume() {
    return this._volume;
  }
  set volume(e) {
    ((this._volume = e), this._dispatcher.publish(f.playbackVolumeDidChange, new Event("volumeChange")));
  }
  destroy() {}
  dispatch() {}
  async exitFullscreen() {}
  async loadPreviewImage(e) {}
  async initialize() {}
  calculateTime(e) {
    return e;
  }
  clearNextManifest() {}
  mute() {}
  newSeeker() {
    return new Er(this);
  }
  async pause(e) {}
  async play() {}
  async playItemFromEncryptedSource(e, t, r) {}
  async playItemFromUnencryptedSource(e, t, r) {}
  async preload() {}
  async seekToTime(e) {}
  async requestFullscreen() {}
  setPlaybackState(e, t) {
    this.playbackState = e;
  }
  async setPresentationMode(e) {}
  showPlaybackTargetPicker() {}
  async stop(e) {}
  async stopMediaAndCleanup() {}
  supportsPictureInPicture() {
    return !1;
  }
  tsidChanged() {}
  async preloadItem(e, t) {}
  toString() {
    return `<PlayerStub id="${this.id}" isInitialized=true isDestroyed=false />`;
  }
}
class Uy extends Hl {
  destroy(e) {
    (this._session?.stopLicenseSession(), super.destroy(e));
  }
}
var xy = Object.defineProperty,
  Fy = Object.getOwnPropertyDescriptor,
  In = (i, e, t, r) => {
    for (var s = Fy(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && xy(e, t, s), s);
  };
const { mediaPlaybackError: Ky } = f,
  { playbackLicenseError: Ja, playbackSessionError: Za } = F;
class Rr extends kn {
  playerName = "NativeSafariVideoPlayer";
  _blobUrl;
  get currentPlayingDate() {}
  get isPlayingAtLiveEdge() {
    return !1;
  }
  get seekableTimeRanges() {
    return this.currentPlaybackDuration ? [{ start: 0, end: this.currentPlaybackDuration }] : void 0;
  }
  get supportsPreviewImages() {
    return !1;
  }
  async initializeExtension() {
    if (!this.video) {
      u.warn("NativeSafariVideoPlayer.initializeExtension No video element, not initializing extension");
      return;
    }
    const e = new Uy({ mediaElement: this.video, contentType: Ep, services: { runtime: this.services.runtime } });
    ((this.extension = e),
      await e.initializeKeySystem(),
      e.addEventListener(Ja, this.onPlaybackLicenseError),
      e.addEventListener(Za, this.onPlaybackSessionError));
  }
  destroy() {
    u.debug("native-safari-video-player.destroy");
    const { extension: e, video: t } = this;
    (this._blobUrl && (URL.revokeObjectURL(this._blobUrl), (this._blobUrl = void 0)),
      e &&
        t &&
        (e.removeEventListener(Ja, this.onPlaybackLicenseError),
        e.removeEventListener(Za, this.onPlaybackSessionError),
        t.removeEventListener("loadedmetadata", this.onMetadataLoaded)),
      super.destroy());
  }
  async loadPreviewImage(e) {}
  async preloadItem(e, t) {}
  async playHlsStream(e, t, r = {}) {
    u.debug("native-safari-video-player.playHlsStream", e);
    const { video: s } = this;
    if (!s) {
      const l = "NativeSafariVideoPlayer.playHlsStream(): No video element";
      throw (u.error(l), new Error(l));
    }
    this.setupTrackManagers();
    const n = this.startPlaybackSequence(),
      o = (this.services.manifest.personalizedManifests ? this.playByBlob(e, s, r) : this.playBySource(e, s, r)).then(
        () => n,
      );
    return (t && this.extension?.setMediaItem(t), s.addEventListener("loadedmetadata", this.onMetadataLoaded), o);
  }
  onPlaybackSessionError(e) {
    this._dispatcher.publish(Ky, new p(p.Reason.MEDIA_SESSION, e));
  }
  async onMetadataLoaded() {
    u.debug("native-safari-video-player.onMetadataLoaded");
    const { nowPlayingItem: e } = this;
    (e && (e.state = x.ready), await this._playMedia(), this.finishPlaybackSequence());
  }
  async seekToTime(e) {
    (u.debug("native-safari-video-player: media element seek to", e), (this._targetElement.currentTime = e));
  }
  async playByBlob(e, t, r = {}) {
    u.debug("native-safari-video-player: playing video by blob");
    const s = this.services.manifest;
    let n = await s.getManifest(e);
    if (!n && (u.debug("native-safari-video-player: fetching manifest"), (n = await s.fetchManifest(e)), !n))
      throw (u.error(`No manifest for ${e}`), new p(p.Reason.CONTENT_UNAVAILABLE, "Failed to load manifest"));
    (u.debug("native-safari-video-player: loaded manifest", !!n), await s.clearManifest(e));
    const a = n.contentType,
      o = n.content.replace(/^#EXT-X-SESSION-DATA-ITUNES:.*$/gm, ""),
      l = new Blob([o], { type: a });
    ((e = URL.createObjectURL(l)), (this._blobUrl = e));
    const c = document.createElement("source");
    (c.setAttribute("src", e),
      a && c.setAttribute("type", a),
      u.debug("native-safari-video-player: blob url", e),
      r.startTime !== void 0 && (t.currentTime = r.startTime),
      t.appendChild(c));
  }
  async playBySource(e, t, r = {}) {
    (u.debug("native-safari-video-player: playing video by source"),
      r.startTime !== void 0 && (e += `#t=${r.startTime}`),
      (t.src = e));
  }
  async stopMediaElement() {
    (u.trace("native-safari-video-player.stopMediaElement()"),
      this.hasMediaElement &&
        (u.debug(`Stopping HTMLMediaElement id=${this._targetElement.id}`, this._targetElement),
        this._targetElement.pause(),
        this.resetMediaElement()),
      this.destroy());
  }
}
In([T()], Rr.prototype, "onPlaybackSessionError");
In([T()], Rr.prototype, "onMetadataLoaded");
In([ct(250)], Rr.prototype, "seekToTime");
const Zl = "js-cdn.music.apple.com",
  ec = "/musickit/v3/",
  By = "current",
  Vy = new RegExp(`^https://([a-z0-9]+-)?${(Zl + ec.replace(/v3/, "(v2|v3)")).replace(/[\.\/]/g, "\\$&")}`, "i"),
  Hy = /^https:\/\/(.*\/includes\/js-cdn)\//i,
  $y = /^([a-z]+:)?\/\//;
function wn(i) {
  return gt() || !i ? null : document.querySelector(`script[src*="${i}"]`);
}
function tc() {
  return typeof document > "u" || !document.querySelectorAll
    ? []
    : Array.from(document.querySelectorAll("script[src]"));
}
function qy() {
  for (const i of tc()) {
    const e = Vy.exec(i.src);
    if (e) return e[1] || "";
  }
  return "";
}
function jy() {
  for (const i of tc()) {
    const e = Hy.exec(i.src);
    if (e) return e[1] || "";
  }
  return "";
}
function ic() {
  return gt() ? "" : `//${qy()}${Zl}`;
}
function rc() {
  const i = jy();
  return i && "//" + i;
}
const An = yn.register("mk-hlsjs-log-level"),
  Wy = yn.register("mk-hlsjs-version");
function Gy() {
  const i = An.value,
    e = "hls.js";
  switch (i) {
    case "info":
    case "error":
    case "warn":
      return "hls.production.verbose.min.js";
    case "trace":
    case "debug":
      return (console.warn(`HLS log level ${i} is not supported, loading production build.`), e);
    default:
      return e;
  }
}
function sc() {
  const i = { hls: "", rtc: "" };
  if (gt()) return i;
  const e = rc() || ic(),
    t = Wy.get() || By,
    r = Gy();
  return ((i.hls = `https:${e}/hls.js/${t}/hls.js/${r}`), (i.rtc = `https:${e}/hls.js/${t}/rtc.js/rtc.min.js`), i);
}
function nc(i, e = window) {
  if (gt()) return "";
  const t = ge()?.getItem("mkCDNBaseURLOverride");
  if (t) return t;
  const r = wn(i);
  return r ? r.getAttribute("src").replace(new RegExp(`${i}$`), "") : `${rc() || ic()}${ec}`;
}
const eo = new Map();
function Cr(i, e) {
  const t = eo.get(i);
  if (t) return t;
  const r = new Promise((s, n) => {
    if ((gt() && n("Dynamic script loading is unsupported in Node environments."), wn(i))) return s();
    const o = document.createElement("script");
    (e &&
      Object.keys(e).forEach((c) => {
        o.setAttribute(c, e[c]);
      }),
      (o.onload = () => {
        s();
      }),
      (o.onerror = (c) => {
        n(c);
      }));
    let l;
    ($y.test(i) ? (l = i) : (l = `${nc(i)}${i}`), (o.src = l), document.head.appendChild(o));
  });
  return (eo.set(i, r), r);
}
function Yy(i) {
  return (e, t, r) => {
    const s = r.value,
      n = zy(s, i);
    r.value = n;
  };
}
function zy(i, e) {
  let t = 0,
    r,
    s;
  const n = () => {
    (clearTimeout(s), (s = 0), (r = void 0));
  };
  return function (...a) {
    const o = this;
    return new Promise(function (l, c) {
      const h = Date.now();
      h - t < e
        ? (r && (r.resolve(void 0), n()),
          (r = { resolve: l, reject: c, args: a }),
          (s = setTimeout(
            () => {
              (i.apply(o, r.args).then(r.resolve).catch(r.reject), n());
            },
            e - (h - t + 1),
          )))
        : (n(), (t = h), i.apply(o, a).then(l).catch(c));
    });
  };
}
const K = u.createChild("tracks");
var Qy = Object.defineProperty,
  Xy = Object.getOwnPropertyDescriptor,
  Ze = (i, e, t, r) => {
    for (var s = Xy(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Qy(e, t, s), s);
  };
const {
    audioTracksSwitched: Hi,
    audioTracksUpdated: rs,
    inlineStylesParsed: to,
    itemPlaying: io,
    textTracksSwitched: $i,
    textTracksUpdated: ro,
    videoTracksUpdated: so,
    videoTracksSwitched: no,
  } = F,
  Jy = ke.register("mk-hlsjs-interstitial-playback");
class He extends Pt {
  constructor(e) {
    (super([Hi, rs, to, io, $i, ro, so, no]), (this.session = e));
    const {
      AUDIO_TRACK_SWITCHED: t,
      INLINE_STYLES_PARSED: r,
      ITEM_PLAYING: s,
      MANIFEST_PARSED: n,
      SESSION_DATA_COMPLETE: a,
      SUBTITLE_TRACK_SWITCH: o,
      VIDEO_TRACK_SWITCHED: l,
    } = window.Hls.Events;
    (this.session.on(t, this.handleAudioTrackSwitched),
      this.session.on(r, this.handleInlineStylesParsed),
      this.session.on(s, this.handleItemPlaying),
      this.session.on(n, this.handleManifestParsed),
      this.session.on(a, this.handleSessionDataComplete),
      this.session.on(o, this.handleSubtitleTrackSwitch),
      this.session.on(l, this.handleVideoTrackSwitched));
  }
  _audioTracks = [];
  _videoTracks = [];
  _textTracks = [];
  _localizedRenditionNames;
  _interstitialItemIds = new Set();
  _playingItemId;
  _parsedManifestItemIds = new Set();
  _isDestroyed = !1;
  get isDestroyed() {
    return this._isDestroyed;
  }
  get audioTracks() {
    return this._audioTracks;
  }
  get textTracks() {
    return this._textTracks;
  }
  get videoTracks() {
    return this._videoTracks;
  }
  get currentInterstitialId() {
    return this.session.getCurrentIntegratedTimelineSegmentAndCurrentTime()?.segment?.interstitialEventIdentifier;
  }
  set audioTrack(e) {
    K.debug("set audioTrack", e);
    const { currentInterstitialId: t, session: r } = this;
    !r ||
      !e ||
      e.id === void 0 ||
      (e.interstitialId === t &&
        (t || this.setAudioAndSubtitleForItem(e),
        this.setTrackOnInterstitialItems({ track: e, setTrack: this.setAudioAndSubtitleForItem })));
  }
  set videoTrack(e) {
    K.debug("set videoTrack", e);
    const { session: t } = this;
    !t || (e && e.id === void 0) || (t.videoSelectedPersistentID = e ? Number(e.id) : void 0);
  }
  set textTrack(e) {
    const { currentInterstitialId: t } = this;
    K.debug("set textTrack:", e);
    const r = !e || e.label === rt;
    if (!(!r && e.interstitialId !== t)) {
      if (!t) {
        const s = ts(this.subtitleMediaOptions, this.currentAudioMediaOption, e),
          n = s ? s.MediaSelectionOptionsPersistentID : -1;
        this.setSubtitleTrack(n);
      }
      (K.debug("set subtitle track on all interstitial items", this._interstitialItemIds),
        this.setTrackOnInterstitialItems({ track: r ? void 0 : e, setTrack: this.setSubtitleForInterstitial }));
    }
  }
  setPreferredAudioTrackForItem(e, t) {
    const r = e[0]?.MediaSelectionOptionsInterstitialId,
      s = xa(e, t),
      n = this.session.getEnabledAudioMediaOptionForItem({ interstitialAssetId: r });
    return (
      K.debug("setPreferredAudioTrackForItem - preferred track", s, n),
      !s || s.MediaSelectionOptionsPersistentID === n?.MediaSelectionOptionsPersistentID
        ? n
        : (this.setAudioTrack(s.MediaSelectionOptionsPersistentID, r), s)
    );
  }
  setPreferredSubtitleTrackForItem(e, t, r) {
    const s = e[0]?.MediaSelectionOptionsInterstitialId,
      n = ts(e, t, r),
      a = this.session.getEnabledSubtitleMediaOptionForItem({ interstitialAssetId: s });
    (K.debug("setPreferredSubtitleTrackForItem - preferred track", s, n, a),
      !((!a && !n) || (a && n?.MediaSelectionOptionsPersistentID === a.MediaSelectionOptionsPersistentID)) &&
        this.setSubtitleTrack(n?.MediaSelectionOptionsPersistentID ?? -1, s));
  }
  setAudioAndSubtitleForItem(e, t) {
    K.debug("setAudioAndSubtitleForItem", { track: e, interstitialId: t });
    const r = t ? this.session.getAudioMediaOptionsForItem({ interstitialAssetId: t }) : this.session.audioMediaOptions,
      s = this.setPreferredAudioTrackForItem(r, e);
    K.debug("determining subtitle track due to audio track change");
    const n = t
      ? this.session.getSubtitleMediaOptionsForItem({ interstitialAssetId: t })
      : this.session.subtitleMediaOptions;
    this.setPreferredSubtitleTrackForItem(n, s);
  }
  setSubtitleForInterstitial(e, t) {
    const r = this.session.getSubtitleMediaOptionsForItem({ interstitialAssetId: t }),
      s = this.session.getEnabledAudioMediaOptionForItem({ interstitialAssetId: t });
    this.setPreferredSubtitleTrackForItem(r, s, e);
  }
  pruneInterstitialItems() {
    (K.debug("pruneInterstitialItems"),
      this._interstitialItemIds.forEach((e) => {
        const t = this.session.getAudioMediaOptionsForItem({ interstitialAssetId: e });
        (!t || t.length === 0) &&
          (K.debug(`Removing '${e}' from _interstitialItemIds`), this._interstitialItemIds.delete(e));
      }));
  }
  setTrackOnInterstitialItems({ track: e, setTrack: t }) {
    (K.debug("setTrackOnInterstitialItems", e),
      this.pruneInterstitialItems(),
      K.debug("Updating interstitial items:", this._interstitialItemIds));
    let r = 0;
    this._interstitialItemIds.forEach((s) => {
      (setTimeout(() => t(e, s), r), (r += 500));
    });
  }
  setAudioTrack(e, t) {
    const { session: r } = this;
    t
      ? (K.debug("Set audio track for interstitial", t, e), r.setInterstitialAudioSelectedPersistentId(t, e))
      : (K.debug("Set audio track for primary content", e), (r.audioSelectedPersistentID = e));
  }
  setSubtitleTrack(e, t) {
    const { session: r } = this;
    if (!t) {
      (K.debug("Set subtitle track for primary content", e), (r.subtitleSelectedPersistentID = e));
      return;
    }
    try {
      (K.debug("Set subtitle track for interstitial", t, e), r.setInterstitialSubtitleSelectedPersistentId(t, e));
    } catch (s) {
      K.error("Failed to set subtitle track for interstitial", t, e, s);
    }
  }
  get audioMediaOptions() {
    const { currentInterstitialId: e, session: t } = this;
    return t ? (e ? t.getAudioMediaOptionsForItem({ interstitialAssetId: e }) : t.audioMediaOptions) : [];
  }
  get currentAudioMediaOption() {
    const { currentInterstitialId: e, session: t } = this;
    if (t)
      return e
        ? t.getEnabledAudioMediaOptionForItem({ interstitialAssetId: e })
        : this.audioMediaOptions?.find((r) => r.MediaSelectionOptionsPersistentID === t.audioSelectedPersistentID);
  }
  get currentSubtitleMediaOption() {
    const { currentInterstitialId: e, session: t } = this;
    if (t)
      return e
        ? t.getEnabledSubtitleMediaOptionForItem({ interstitialAssetId: e })
        : this.subtitleMediaOptions?.find(
            (r) => r.MediaSelectionOptionsPersistentID === t.subtitleSelectedPersistentID,
          );
  }
  get subtitleMediaOptions() {
    const { currentInterstitialId: e, session: t } = this;
    return t ? (e ? t.getSubtitleMediaOptionsForItem({ interstitialAssetId: e }) : t.subtitleMediaOptions) : [];
  }
  get currentVideoMediaOption() {
    const { session: e } = this;
    if (e)
      return this.videoMediaOptions?.find((t) => t.MediaSelectionOptionsPersistentID === e.videoSelectedPersistentID);
  }
  get videoMediaOptions() {
    const { session: e } = this;
    return e ? e.videoMediaOptions : [];
  }
  audioTracksUpdated(e = []) {
    const t = e.map(Yp);
    ((this._audioTracks = t), this.dispatchEvent(rs, t));
  }
  videoTracksUpdated(e = []) {
    const t = e.map(zp);
    ((this._videoTracks = t), this.dispatchEvent(so, t));
  }
  handleItemPlaying(e, t) {
    K.debug("handleItemPlaying", t);
    const { itemId: r, interstitialId: s } = t;
    ((this._playingItemId = r),
      this.updateAVAndTextTracks({ itemId: r }),
      s
        ? (this.dispatchEvent(Hi, { selectedId: this.currentAudioMediaOption?.MediaSelectionOptionsPersistentID }),
          this.dispatchEvent($i, { selectedId: this.currentSubtitleMediaOption?.MediaSelectionOptionsPersistentID }))
        : this.handlePrimaryItemPlaying());
    const n = this.currentSubtitleMediaOption;
    this.dispatchEvent(io, {
      forcedTextTrack: n && n.MediaSelectionOptionsDisplaysNonForcedSubtitles === 0 ? Fa(n) : void 0,
    });
  }
  handlePrimaryItemPlaying() {
    const {
        audioMediaOptions: e,
        currentAudioMediaOption: t,
        currentSubtitleMediaOption: r,
        subtitleMediaOptions: s,
      } = this,
      n = xa(e);
    n && t?.MediaSelectionOptionsPersistentID === n.MediaSelectionOptionsPersistentID
      ? this.dispatchEvent(Hi, { selectedId: t?.MediaSelectionOptionsPersistentID })
      : n && this.setAudioTrack(n.MediaSelectionOptionsPersistentID);
    const a = ts(s, n);
    a && r?.MediaSelectionOptionsPersistentID === a.MediaSelectionOptionsPersistentID
      ? this.dispatchEvent($i, { selectedId: r?.MediaSelectionOptionsPersistentID })
      : this.setSubtitleTrack(a?.MediaSelectionOptionsPersistentID ?? -1);
  }
  updateAVAndTextTracks(e) {
    const t = this.session.getAudioMediaOptionsForItem(e),
      r = this.session.getSubtitleMediaOptionsForItem(e),
      s = this.session.getVideoMediaOptionsForItem?.(e) ?? [];
    (K.debug("updateAVAndTextTracks - updating audio/video and text tracks with options:", t, r, s),
      this.audioTracksUpdated(t),
      this.videoTracksUpdated(s),
      this.subtitleTracksUpdated(r));
  }
  handleAudioTrackSwitched(e, t) {
    if (
      (K.debug("handleAudioTrackSwitched", t, "current option: ", this.currentAudioMediaOption),
      !this.isEventForCurrentItem(t))
    )
      return;
    const r = t?.track?.persistentID;
    this.dispatchEvent(Hi, { selectedId: r });
  }
  handleInlineStylesParsed(e, t) {
    this.dispatchEvent(to, t);
  }
  handleManifestParsed(e, t) {
    K.debug("handleManifestParsed", t);
    const { audioTracks: r, interstitialId: s, subtitleTracks: n, videoTracks: a = [] } = t,
      o = r.map(es),
      l = n.map(es),
      c = a.map(es);
    if (s && o.length > 0) {
      this._interstitialItemIds.add(s);
      const g = this.setPreferredAudioTrackForItem(o);
      this.setPreferredSubtitleTrackForItem(l, g);
    }
    c.length > 0 && (this.session.videoSelectedPersistentID = Wp(c)?.MediaSelectionOptionsPersistentID);
    const h = t.itemId !== void 0 && t.itemId === this._playingItemId && !this._parsedManifestItemIds.has(t.itemId);
    (this._parsedManifestItemIds.add(t.itemId), (!Jy.enabled || h) && this.handleItemPlaying("hlsItemPlaying", t));
  }
  handleSessionDataComplete(e, t) {
    t?.itemList?.forEach((r) => {
      if (r["DATA-ID"] === "_hls.localized-rendition-names" && r.VALUE)
        try {
          ((this._localizedRenditionNames = JSON.parse(r.VALUE)),
            this._audioTracks.forEach((s) => {
              const n = this._localizedRenditionNames?.[s.label];
              n && (s.localizedRenditionNames = n);
            }),
            this.dispatchEvent(rs, this._audioTracks));
        } catch (s) {
          K.error("Failed to parse _hls.localized-rendition-names", s);
          return;
        }
    });
  }
  handleSubtitleTrackSwitch(e, t) {
    (K.debug("handleSubtitleTrackSwitch", t), this.isEventForCurrentItem(t) && this.dispatchEvent($i, t));
  }
  handleVideoTrackSwitched(e, t) {
    if (
      (K.debug("handleVideoTrackSwitched", t, "current option: ", this.currentVideoMediaOption),
      !this.isEventForCurrentItem(t))
    )
      return;
    const r = t?.track?.persistentID;
    this.dispatchEvent(no, { selectedId: r });
  }
  subtitleTracksUpdated(e = []) {
    const t = [];
    (e.forEach((r) => {
      r.MediaSelectionOptionsDisplaysNonForcedSubtitles !== 0 && t.push(Fa(r));
    }),
      (this._textTracks = t),
      this.dispatchEvent(ro, t));
  }
  isEventForCurrentItem(e) {
    return this.currentInterstitialId ? e.interstitialId === this.currentInterstitialId : !e.interstitialId;
  }
  destroy() {
    this._isDestroyed = !0;
    const {
      AUDIO_TRACK_SWITCHED: e,
      INLINE_STYLES_PARSED: t,
      ITEM_PLAYING: r,
      MANIFEST_PARSED: s,
      SESSION_DATA_COMPLETE: n,
      SUBTITLE_TRACK_SWITCH: a,
      VIDEO_TRACK_SWITCHED: o,
    } = window.Hls.Events;
    (this.session.off(e, this.handleAudioTrackSwitched),
      this.session.off(t, this.handleInlineStylesParsed),
      this.session.off(r, this.handleItemPlaying),
      this.session.off(s, this.handleManifestParsed),
      this.session.off(n, this.handleSessionDataComplete),
      this.session.off(a, this.handleSubtitleTrackSwitch),
      this.session.off(o, this.handleVideoTrackSwitched));
  }
}
Ze([T()], He.prototype, "setAudioAndSubtitleForItem");
Ze([T()], He.prototype, "setSubtitleForInterstitial");
Ze([T()], He.prototype, "handleItemPlaying");
Ze([T()], He.prototype, "handleAudioTrackSwitched");
Ze([T()], He.prototype, "handleInlineStylesParsed");
Ze([T()], He.prototype, "handleManifestParsed");
Ze([T()], He.prototype, "handleSessionDataComplete");
Ze([T()], He.prototype, "handleSubtitleTrackSwitch");
Ze([T()], He.prototype, "handleVideoTrackSwitched");
class Zy {
  hls;
  lastPosition;
  lastPromise;
  constructor(e) {
    this.hls = e;
  }
  loadPreviewImage(e) {
    return this.lastPosition === e
      ? this.lastPromise
      : ((this.lastPosition = e),
        (this.lastPromise = new Promise((t, r) => {
          this.hls.loadImageIframeData$(e).subscribe((n) => {
            const { data: a } = n,
              o = new Blob([a], { type: "image/jpeg" });
            t(o);
          });
        })),
        this.lastPromise);
  }
}
var em = Object.defineProperty,
  tm = Object.getOwnPropertyDescriptor,
  $e = (i, e, t, r) => {
    for (var s = tm(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && em(e, t, s), s);
  };
const Fs = { bufferStalledError: "bufferStalledError", keySystemGenericError: "keySystemGenericError" },
  im = new Set([p.Reason.DEVICE_LIMIT, p.Reason.GEO_BLOCK, p.Reason.WIDEVINE_CDM_EXPIRED]),
  qi = ke.register("mk-hlsjs-interstitial-playback"),
  rm = br.register("mk-hlsjs-config-overrides"),
  sm = ke.get("mk-block-report-cdn-server"),
  nm = (i) => {
    const { Hls: e } = window;
    if (e && sm) {
      const t = st(e.DefaultConfig.fragLoadPolicy);
      ((t.default.reportCDNServer = !1), (t.customURL.reportCDNServer = !1), (i.fragLoadPolicy = t));
    }
  },
  am = (i) => {
    const e = rm.value;
    e && typeof e == "object" && Object.assign(i, e);
  };
class ve extends kn {
  playerName = "HlsJsVideoPlayer";
  _hlsSession;
  _hlsPreviewImageLoader;
  _hlsJsTracks;
  _license;
  get keySystem() {
    return this.services.runtime.preferredKeySystem;
  }
  _rtcTracker;
  _levels;
  _channelsByGroup = {};
  _currentLevel;
  _unrecoverableError;
  _isMediaAttached = !1;
  _integratedTimelineDuration;
  hlsScriptURL;
  appInfo;
  _manifestParsed = !1;
  playbackDataStore = {};
  get shouldDispatchErrors() {
    return !this.userInitiated || this._playbackDidStart;
  }
  constructor(e) {
    (super(e),
      (this._rtcTracker = e?.playbackServices?.getRTCStreamingTracker()),
      (this._license = e.services.license),
      (this.hlsScriptURL = e.bag?.urls.hls),
      (this.appInfo = e.bag?.app));
  }
  get supportsPreviewImages() {
    return this._manifestParsed
      ? !this.services.runtime.isMobile && !!this._hlsSession?.iframeVariants?.some((e) => e?.imageCodec === "mjpg")
      : !1;
  }
  get currentPlayingDate() {
    return this._hlsSession?.playingDate;
  }
  get isPlayingAtLiveEdge() {
    const e = this._hlsSession;
    return !e || !this.nowPlayingItem?.isLinearStream ? !1 : !!e.isPlayingAtLive;
  }
  get seekableTimeRanges() {
    const e = this._hlsSession;
    return e
      ? e.seekableTimeRanges
      : this.currentPlaybackDuration
        ? [{ start: 0, end: this.currentPlaybackDuration }]
        : void 0;
  }
  get currentPlaybackDuration() {
    return this._integratedTimelineDuration
      ? this.calculateTime(this._integratedTimelineDuration)
      : super.currentPlaybackDuration;
  }
  get currentPlaybackTime() {
    let e = {};
    return (
      qi.enabled && (e = this._hlsSession?.getCurrentIntegratedTimelineSegmentAndCurrentTime()),
      e?.targetTime ?? super.currentPlaybackTime
    );
  }
  async initializeExtension() {
    try {
      if (!this.hlsScriptURL) throw new Error("HLS.js script URL is not configured");
      await Promise.all([Cr(this.hlsScriptURL), this._rtcTracker?.loadScript()]);
    } catch (e) {
      throw (u.error(`hlsjs-video-player failed to load script ${this.hlsScriptURL}`, e), e);
    }
  }
  destroy() {
    (u.debug("hlsjs-video-player.destroy"),
      this.destroyHlsPlayer(),
      this.unloadPlaybackItem("current"),
      this.unloadPlaybackItem("next"),
      super.destroy());
  }
  destroyHlsPlayer() {
    if ((u.debug("hlsjs-video-player.destroyHlsPlayer"), this._hlsJsTracks?.destroy(), !this._hlsSession)) return;
    const {
        DATERANGE_UPDATED: e,
        ERROR: t,
        INTERNAL_ERROR: r,
        INTERSTITIALS_UPDATED: s,
        MANIFEST_PARSED: n,
        KEY_REQUEST_STARTED: a,
        LICENSE_CHALLENGE_CREATED: o,
        LEVEL_SWITCHED: l,
        UNRESOLVED_URI_LOADING: c,
      } = window.Hls.Events,
      h = this._hlsSession;
    (this.detachMedia(),
      h.off(t, this.handleHlsError),
      h.off(r, this.handleHlsError),
      h.off(n, this.handleManifestParsed),
      h.off(a, this.handleKeyRequestStarted),
      h.off(o, this.handleLicenseChallengeCreated),
      h.off(l, this.handleLevelSwitched),
      h.off(e, this.handleDaterangeUpdated),
      qi.enabled && h.off(s, this.handleInterstitialUpdated),
      this.services.manifest.personalizedManifests && h.off(c, this.handleUnresolvedUriLoading),
      h.destroy(),
      (window.hlsSession = void 0),
      (this._hlsSession = void 0));
  }
  async stopMediaAndCleanup(e = E.stopped) {
    (u.debug("hlsjs-video-player.stopMediaAndCleanup", e),
      await super.stopMediaAndCleanup(e),
      this.playbackDataStore.next ? this.unloadPlaybackItem("current") : this.destroy());
  }
  release() {
    this.isDestroyed || this.destroy();
  }
  async playHlsStream(e, t, r = {}) {
    (u.debug("hlsjs-video-player.playHlsStream", e, t),
      (this._unrecoverableError = void 0),
      (this._manifestParsed = !1),
      (this.playbackDataStore.next && this.playbackDataStore.next.id === t?.id) ||
        (this.unloadNextItem(), this.destroyHlsPlayer()),
      this._hlsSession || this.createHlsPlayer(t),
      this.ensureMediaElementInDocument(),
      this.setupTrackManagers(this._hlsJsTracks));
    const n = { requiresCDMAttachOnStart: this.keySystem !== void 0 },
      a = (W, ce) => ce?.keyURLs?.[W] !== void 0;
    this.keySystem === "widevine" &&
      a("widevine-cert-url", t) &&
      ((n.maxSecurityLevel = "WIDEVINE_SOFTWARE"),
      (n.keySystemConfig = {
        initDataTypes: ["cenc", "keyids"],
        distinctiveIdentifier: "optional",
        persistentState: "required",
      }));
    const o = { itemId: t?.id, subs: "accepts-css", platformInfo: n, appData: { serviceName: this.appInfo?.name } },
      { _rtcTracker: l, _hlsSession: c } = this;
    let h;
    if (l) {
      h = l.reportingAgent;
      const W = l.prepareReportingAgent(t);
      W !== void 0 && (o.appData.reportingAgent = W);
    }
    (u.debug("RTC: loadSource with load options", o),
      this.services.manifest.personalizedManifests &&
        ((e = e.replace("https://", "manifest://")), u.info("Manifest already loaded, passing url to HLSJS", e)),
      t !== void 0 && this.setCurrentPlaybackItem(t));
    const { startTime: g, startTimestamp: m } = r,
      P = m ? new Date(m) : g;
    (c?.loadSource(e, o, P),
      this.attachMedia(),
      t !== void 0 &&
        (this.keySystem === "fairplay" && a("hls-key-cert-url", t)
          ? c?.setProtectionData({ fairplaystreaming: { serverCertUrl: t.keyURLs["hls-key-cert-url"] } })
          : a("widevine-cert-url", t) &&
            c?.setProtectionData({ widevine: { serverCertUrl: t.keyURLs["widevine-cert-url"] } }),
        (t.state = x.ready)),
      h?.destroy(),
      c?.setRate(1));
  }
  async preloadItem(e, t) {
    return this.preloadNextItem(e, t);
  }
  async preloadNextItem(e, t) {
    u.trace("hlsjs-video-player.preloadNextItem", e, t);
    const r = this.playbackDataStore.next;
    if (r !== void 0 && r.id === e.id) {
      u.info(`Source already preloaded for item "${e}"`);
      return;
    }
    (u.info(`Prefetching HLS source for item "${e}"`),
      this.unloadPlaybackItem("next"),
      (this.playbackDataStore.next = { id: e.id, item: e, asset: void 0 }),
      this._hlsSession?.prefetchSource(Si(e, { ...t, drmUsed: this.keySystem }), { itemId: e.id }));
  }
  async unloadNextItem(e) {
    (u.debug("hlsjs-video-player.unloadNextItem", e),
      (e === void 0 || e.id === this.playbackDataStore.next?.id) && this.unloadPlaybackItem("next"));
  }
  async unloadPlaybackItem(e) {
    u.trace("unloadPlaybackItem(...)", e);
    const t = this.playbackDataStore[e];
    ((this.playbackDataStore[e] = void 0),
      u.debug(`Reset ${t !== void 0 ? "occupied" : "unoccupied"} playback slot: ${e}`),
      t !== void 0 &&
        t.licenseChallenge !== void 0 &&
        (u.debug(`Revoking license for playback slot: ${e}`),
        this._license.revokeLicense(t.item, t.licenseChallenge, { userInitiated: t.config?.userInitiated ?? !1 })));
  }
  createHlsPlayer(e) {
    const { Hls: t } = window,
      r = An.get(),
      { os: s, browser: n } = this.services.runtime,
      a = {
        attemptErrorRecovery: !0,
        clearMediaKeysOnPromise: !1,
        customTextTrackCueRenderer: !1,
        debug: !!r,
        debugLevel: r,
        enableItemPreloading: !0,
        enableIFramePreloading: !1,
        enablePerformanceLogging: !!r,
        enablePlayReadyKeySystem: !0,
        enableQueryParamsForITunes: !this.services.manifest.personalizedManifests,
        enableRtcReporting: this._rtcTracker !== void 0,
        keySystemPreference: this.keySystem === "fairplay" ? "fairplaystreaming" : this.keySystem,
        useMediaKeySystemAccessFilter: !0,
        maintainMediaKeysBetweenSessions: !1,
        nativeControlsEnabled: s.isAndroid || n.isSafari,
        enableContentSteering: !0,
        allowFastSwitchUp: !0,
        liveAllowLowLatencyPlayback: !0,
        rtcErrStackNumLines: 100,
        rtcLogHistoryNumLines: 100,
        useMediaCapabilities: !0,
        allowEagerAppendInitSegment: !1,
        forwardItemLimit: 3,
      };
    ((qi.enabled || e?.isPodcastEpisode) && Object.assign(a, { gapless: !0, enableInterstitialPlayback: !0 }),
      e?.isPodcastEpisode && Object.assign(a, { interstitialResumptionBufferHole: 0, forceInterstitialSnapOutIn: !0 }),
      nm(a),
      am(a));
    const o = new t(a),
      {
        DATERANGE_UPDATED: l,
        ERROR: c,
        INTERNAL_ERROR: h,
        INTERSTITIALS_UPDATED: g,
        KEY_REQUEST_STARTED: m,
        LEVEL_SWITCHED: P,
        LICENSE_CHALLENGE_CREATED: W,
        MANIFEST_PARSED: ce,
        UNRESOLVED_URI_LOADING: J,
      } = t.Events;
    (o.on(c, this.handleHlsError),
      o.on(h, this.handleHlsError),
      o.on(ce, this.handleManifestParsed),
      o.on(m, this.handleKeyRequestStarted),
      o.on(W, this.handleLicenseChallengeCreated),
      o.on(P, this.handleLevelSwitched),
      o.on(l, this.handleDaterangeUpdated),
      qi.enabled && o.on(g, this.handleInterstitialUpdated),
      this.services.manifest.personalizedManifests && o.on(J, this.handleUnresolvedUriLoading),
      (this._hlsSession = o),
      (window.hlsSession = o),
      (this._hlsJsTracks = new He(o)),
      (this._hlsPreviewImageLoader = new Zy(this._hlsSession)));
  }
  setCurrentPlaybackItem(e) {
    this.unloadPlaybackItem("current");
    let t = { id: e.id, item: e, asset: void 0, config: { userInitiated: this.userInitiated } };
    return (
      e.id === this.playbackDataStore.next?.id &&
        ((t = { ...this.playbackDataStore.next, ...t }), (this.playbackDataStore.next = void 0)),
      (this.playbackDataStore.current = t),
      t
    );
  }
  async handleUnresolvedUriLoading(e, t) {
    const r = t.uri,
      s = r.replace("manifest://", "https://");
    u.debug("handleUnresolvedUriLoading for uri ", r);
    const n = this.services.manifest,
      a = (await n.getManifest(s)) ?? (await n.fetchManifest(s));
    if (!a) {
      u.error(`No cached manifest for ${s}`);
      return;
    }
    (await n.clearManifest(s), t.resolve({ uri: s, status: 200, data: a.content }));
  }
  handleInterstitialUpdated(e, t) {
    (u.debug("handleInterstitialUpdated - ", e, t),
      t.integratedTimeline.duration && (this._integratedTimelineDuration = t.integratedTimeline.duration));
  }
  handleLevelSwitched(e, t) {
    if (!t) return;
    const r = t,
      { audioCodec: s, mediaOptionId: n } = r;
    !s ||
      !n ||
      this._currentLevel?.mediaOptionId === r?.mediaOptionId ||
      ((this._currentLevel = r),
      this._dispatcher.publish(S.hlsLevelUpdated, {
        level: r,
        userInitiated: this.userInitiated,
        item: this.nowPlayingItem,
        position: this.currentPlaybackTime,
        playingDate: this._hlsSession?.playingDate,
      }));
  }
  handleDaterangeUpdated(e, t) {
    (u.info("handleDaterangeUpdated", JSON.stringify(t)), this._dispatcher.publish(f.hlsDaterangeUpdated, t));
  }
  handleHlsError(e, t) {
    if ((u.warn("HLS.js error", JSON.stringify(t)), this._unrecoverableError)) return;
    let r = new y("mk-193", p.Reason.UNSUPPORTED_ERROR, t.reason);
    r.data = t;
    const { bufferStalledError: s, keySystemGenericError: n } = Fs;
    if (t.details === n) {
      this._dispatcher.publish(n, r);
      return;
    }
    let a = !1;
    if (
      (t.details === s &&
        t.stallType === "Seek" &&
        t.response?.code === -12909 &&
        ((r = new p(p.Reason.BUFFER_STALLED_ERROR, t.stallType)),
        (r.data = { stallType: t.stallType, code: t.response?.code }),
        (a = !0)),
      t.reason === "output-restricted" && (r = new p(p.Reason.OUTPUT_RESTRICTED, t.reason)),
      t.fatal)
    )
      if ((this.destroy(), this.shouldDispatchErrors || a)) this._dispatcher.publish(f.mediaPlaybackError, r);
      else throw r;
  }
  async handleManifestParsed(e, t) {
    ((this._manifestParsed = !0),
      u.debug("handleManifestParsed", t),
      (this._levels = t.levels ?? []),
      (this._channelsByGroup = (t.audioTracks ?? []).reduce((r, s) => ((r[s.groupId] = s.channels), r), {})));
  }
  handleKeyRequestStarted(e, t) {
    (u.debug("hlsjs-video.handleKeyRequestStarted"), t.resolve({}));
  }
  async handleLicenseChallengeCreated(e, t) {
    u.trace("handleLicenseChallengeCreated", t);
    const { userInitiated: r } = this,
      s = t.appItemIds?.[0];
    if (s === void 0)
      throw new y("mk-185", y.Reason.MEDIA_LICENSE, {
        description: "Unable to locate item id for license challenge request",
      });
    const n = this.playbackDataStore.next?.id === s ? this.playbackDataStore.next : this.playbackDataStore.current;
    if (n === void 0)
      throw new y("mk-186", y.Reason.MEDIA_LICENSE, {
        description: "Unable to locate playback data for license challenge request",
      });
    try {
      const a = await this._license.requestLicense(n.item, t, { userInitiated: r }),
        o = { statusCode: a.status };
      a?.license && (this.keySystem === "fairplay" ? (o.ckc = Nt(a.license)) : (o.license = Nt(a.license)));
      const l = a["renew-after"];
      (l && (o.renewalDate = new Date(Date.now() + l * 1e3)),
        (n.licenseChallenge = t),
        (n.licenseKey = o),
        (n.config = { stkn: a.stkn, userInitiated: r }),
        t.resolve(o));
    } catch (a) {
      if (this._unrecoverableError) return;
      const o = a.data,
        l = {};
      (o?.status !== void 0 && (l.statusCode = parseInt(o.status, 10)),
        u.warn("Passing license response error to Hls.js", l),
        t.resolve(l),
        p.isMKError(a) &&
          im.has(a.reason) &&
          ((this._unrecoverableError = a),
          this.resetDeferredPlay(),
          await this.stop({ endReasonType: I.FAILED_TO_LOAD, userInitiated: r })),
        this.onPlaybackLicenseError(a));
    }
  }
  async seekToTime(e) {
    this._hlsSession
      ? (u.debug("hlsjs-video: hls seekTo", e), (this._hlsSession.seekTo = e))
      : (u.debug("hlsjs-video: media element seek to", e), (this._targetElement.currentTime = e));
  }
  async loadPreviewImage(e) {
    return this._hlsPreviewImageLoader?.loadPreviewImage(e);
  }
  attachMedia() {
    this._isMediaAttached || (this._hlsSession?.attachMedia(this.video), (this._isMediaAttached = !0));
  }
  detachMedia() {
    (this._hlsSession?.detachMedia(), (this._isMediaAttached = !1));
  }
}
$e([T()], ve.prototype, "handleUnresolvedUriLoading");
$e([T()], ve.prototype, "handleInterstitialUpdated");
$e([T()], ve.prototype, "handleLevelSwitched");
$e([T()], ve.prototype, "handleDaterangeUpdated");
$e([T()], ve.prototype, "handleHlsError");
$e([T()], ve.prototype, "handleManifestParsed");
$e([T()], ve.prototype, "handleKeyRequestStarted");
$e([T()], ve.prototype, "handleLicenseChallengeCreated");
$e([ct(250)], ve.prototype, "seekToTime");
$e([Yy(250)], ve.prototype, "loadPreviewImage");
var om = Object.defineProperty,
  lm = Object.getOwnPropertyDescriptor,
  ac = (i, e, t, r) => {
    for (var s = lm(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && om(e, t, s), s);
  };
class Rn {
  _isDestroyed = !1;
  mediaElement;
  metadataTrack;
  _activeMetadata;
  get activeMetadata() {
    return this._activeMetadata;
  }
  get activeCues() {
    const e = this.metadataTrack?.activeCues;
    return e != null ? Array.from(e) : [];
  }
  onchange;
  get isDestroyed() {
    return this._isDestroyed;
  }
  get tracks() {
    return this.metadataTrack !== void 0 ? [this.metadataTrack] : [];
  }
  get currentTrack() {
    return this.metadataTrack;
  }
  constructor(e) {
    ((this.onchange = e?.onchange), e?.element !== void 0 && this.attach(e.element));
  }
  attach(e) {
    if (this.mediaElement !== void 0 && this.mediaElement !== e)
      throw new Error("MetadaTrackManager is already attached to a different HTMLMediaElement.");
    this.mediaElement !== e &&
      ((this.mediaElement = e),
      this.mediaElement.addEventListener("loadedmetadata", this.registerMetadataTrack),
      this.mediaElement.addEventListener("loadeddata", this.registerMetadataTrack));
  }
  detach() {
    (this.mediaElement !== void 0 &&
      (this.mediaElement.removeEventListener("loadedmetadata", this.registerMetadataTrack),
      this.mediaElement.removeEventListener("loadeddata", this.registerMetadataTrack),
      (this.mediaElement = void 0)),
      this.metadataTrack !== void 0 &&
        (this.metadataTrack.removeEventListener("cuechange", this.onCueChange), (this.metadataTrack = void 0)));
  }
  registerMetadataTrack(e) {
    if (this.mediaElement !== void 0)
      for (let t = 0; t < this.mediaElement.textTracks.length; t++) {
        const r = this.mediaElement.textTracks[t];
        if (r.kind === "metadata") {
          this.metadataTrack === void 0
            ? ((this.metadataTrack = r), this.metadataTrack.addEventListener("cuechange", this.onCueChange))
            : K.warning(`Skipping registering metadata TextTrack with id "${r.id ?? "unknown"}"`);
          break;
        }
      }
  }
  onCueChange(e) {
    if ((K.debug("Processing metadata cues"), this.activeCues === void 0 || this.activeCues.length <= 0))
      (this.activeMetadata !== void 0 && this.onchange?.(), (this._activeMetadata = void 0));
    else {
      const t = ky(this.activeCues);
      (this.activeMetadata === void 0 || !t.equals(this.activeMetadata)) &&
        (K.debug("Track TimedMetadata changed", t), (this._activeMetadata = t), this.onchange?.(t));
    }
  }
  saveTrack() {}
  restoreSelectedTrack() {}
  destroy() {
    ((this._isDestroyed = !0), (this.onchange = void 0), this.detach());
  }
}
ac([T()], Rn.prototype, "registerMetadataTrack");
ac([T()], Rn.prototype, "onCueChange");
var cm = Object.defineProperty,
  um = Object.getOwnPropertyDescriptor,
  At = (i, e, t, r) => {
    for (var s = um(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && cm(e, t, s), s);
  };
const dm = { keySystemGenericError: "keySystemGenericError" },
  hm = new Set([p.Reason.DEVICE_LIMIT, p.Reason.GEO_BLOCK]),
  D = u.createChild("hlsjs-audio"),
  pm = br.register("mk-hlsjs-config-overrides"),
  fm = (i) => {
    const e = pm.value;
    e && typeof e == "object" && Object.assign(i, e);
  };
class ze extends kr {
  currentAudioTrack = void 0;
  currentTextTrack = void 0;
  currentVideoTrack = void 0;
  textTracks = [];
  audioTracks = [];
  videoTracks = [];
  userInitiated = !1;
  mediaElement;
  mediaPlayerType = "hlsjs-audio";
  playerName = "HlsJsAudioPlayer";
  hls;
  supportsPreviewImages = !1;
  async loadPreviewImage() {}
  get _targetElement() {
    return this.mediaElement;
  }
  extension;
  async setPresentationMode(e) {
    return Promise.resolve();
  }
  _license;
  get keySystem() {
    return this.services.runtime.preferredKeySystem;
  }
  _rtcTracker;
  _currentLevel;
  _isMediaAttached = !1;
  _unrecoverableError;
  hlsScriptURL;
  appInfo;
  id3MetadataManager;
  playbackDataStore = {};
  get shouldDispatchErrors() {
    return !this.userInitiated || this._playbackDidStart;
  }
  constructor(e) {
    (super(e),
      (this._rtcTracker = e?.playbackServices?.getRTCStreamingTracker()),
      (this._license = e.services.license),
      (this.appInfo = e.bag?.app),
      (this.hlsScriptURL = e.bag?.urls.hls),
      (this.id3MetadataManager = new Rn({
        onchange: (t) => {
          const r = {
            item: this.nowPlayingItem,
            metadata: t,
            position: this.currentPlaybackTime,
            playingDate: this.currentPlayingDate,
          };
          (D.debug("Dispatching bufferTimedMetadataDidChange", r),
            this._dispatcher?.publish(Ae.bufferTimedMetadataDidChange, r));
        },
      })));
  }
  get currentPlayingDate() {
    return this.hls?.playingDate;
  }
  get isPlayingAtLiveEdge() {
    const e = this.hls;
    return !e || !this.nowPlayingItem?.isLinearStream ? !1 : !!e.isPlayingAtLive;
  }
  async playItemFromUnencryptedSource(e, t, r, s) {
    if (!Pr(e))
      throw new y("mk-245", y.Reason.CONTENT_UNSUPPORTED, {
        description: "HlsJsAudioPlayer cannot play unencrypted non-HLS sources",
        data: { url: e, item: s },
      });
    return this.playHlsStream(e, s, r);
  }
  async playItemFromEncryptedSource(e, t = !1, r = {}) {
    if ((D.trace("HlsJsAudioPlayer.playItemFromEncryptedSource", e, r), this.playbackState === E.stopped)) {
      D.debug("hlsjsAudioPlayer.playItemFromEncryptedSource aborting playback because player is stopped");
      return;
    }
    (D.debug(`Playing Encrypted Item: ${rr(e)}`),
      (e.playbackType = oe.encryptedFull),
      (this.nowPlayingItem = e),
      (e.state = x.loading),
      (this.userInitiated = t),
      await this.playHlsStream(e.assetURL, e, r));
  }
  async initializeMediaElement() {
    const e = Tn();
    ((e.autoplay = !1),
      (e.id = "apple-music-player"),
      (e.controls = !1),
      (e.muted = !1),
      (e.playbackRate = 1),
      (e.preload = "metadata"),
      (e.volume = 1),
      (this.mediaElement = e),
      document.body.appendChild(e),
      this.id3MetadataManager.attach(e),
      D.debug("initializedMediaElement", e));
  }
  get seekableTimeRanges() {
    const e = this.hls;
    return e
      ? e.seekableTimeRanges
      : this.currentPlaybackDuration
        ? [{ start: 0, end: this.currentPlaybackDuration }]
        : void 0;
  }
  async initializeExtension() {
    try {
      if (!this.hlsScriptURL) throw new Error("HLS.js script URL is not configured");
      await Promise.all([Cr(this.hlsScriptURL), this._rtcTracker?.loadScript()]);
    } catch (e) {
      throw (D.error(`hlsjs-audio-player failed to load script ${this.hlsScriptURL}`, e), e);
    }
  }
  async stopMediaElement() {
    (D.trace("HlsJsAudioPlayer.stopMediaElement()"), await super.stopMediaElement(), this.destroy());
  }
  async stopMediaAndCleanup(e = E.stopped) {
    (D.debug("HlsJsAudioPlayer.stopMediaAndCleanup", e),
      await super.stopMediaAndCleanup(e),
      this.unloadPlaybackItem("current"));
  }
  destroy() {
    if ((D.debug("HlsJsAudioPlayer.destroy()"), this.hls)) {
      const e = this.hls;
      this.detachMedia();
      const t = e.Events;
      (e.off(t.ERROR, this.handleHlsError),
        e.off(t.INTERNAL_ERROR, this.handleHlsError),
        e.off(t.MANIFEST_PARSED, this.handleManifestParsed),
        e.off(t.KEY_REQUEST_STARTED, this.handleKeyRequestStarted),
        e.off(t.LICENSE_CHALLENGE_CREATED, this.handleLicenseChallengeCreated),
        e.off(t.LEVEL_SWITCHED, this.handleLevelSwitched),
        e.destroy());
    }
    (this.id3MetadataManager.destroy(),
      this.unloadPlaybackItem("current"),
      this.unloadPlaybackItem("next"),
      super.destroy());
  }
  async playHlsStream(e, t, r = {}) {
    (D.trace("HlsJsAudioPlayer.playHlsStream()", e, t, r),
      (this._unrecoverableError = void 0),
      D.debug("Initiating HLS.js player"),
      this.createHlsPlayer());
    let s, n;
    this.keySystem === "widevine" &&
      (D.debug("Setting Widevine specific HLS options"),
      (s = "WIDEVINE_SOFTWARE"),
      (n = { initDataTypes: ["cenc", "keyids"], distinctiveIdentifier: "optional", persistentState: "required" }));
    const a = {
        subs: "accepts-css",
        platformInfo: { requiresCDMAttachOnStart: this.keySystem !== void 0, maxSecurityLevel: s, keySystemConfig: n },
        appData: { serviceName: this.appInfo?.name },
        itemId: t?.id,
      },
      { _rtcTracker: o } = this;
    let l;
    if (o) {
      l = o.reportingAgent;
      const c = o.prepareReportingAgent(t);
      c !== void 0 && (a.appData.reportingAgent = c);
    }
    if (
      (t !== void 0 && this.setCurrentPlaybackItem(t),
      D.info(`Loading source into HLS.js: ${e}`),
      D.debug("Calling loadSource with options", a),
      this.hls.loadSource(e, a, r.startTime),
      this.attachMedia(),
      t)
    ) {
      const c = (h) => t.keyURLs?.[h] !== void 0;
      (this.keySystem === "fairplay" && c("hls-key-cert-url")
        ? (D.info(`Setting Protection Data URL for FairPlay: ${t.keyURLs["hls-key-cert-url"]}`),
          this.hls.setProtectionData({ fairplaystreaming: { serverCertUrl: t.keyURLs["hls-key-cert-url"] } }))
        : c("widevine-cert-url") &&
          (D.info(`Setting Protection Data URL for Widevine: ${t.keyURLs["widevine-cert-url"]}`),
          this.hls.setProtectionData({ widevine: { serverCertUrl: t.keyURLs["widevine-cert-url"] } })),
        (t.state = x.ready));
    }
    (l?.destroy(), this.hls.setRate(1));
  }
  setCurrentPlaybackItem(e) {
    this.unloadPlaybackItem("current");
    let t = { id: e.id, item: e, asset: void 0, config: { userInitiated: this.userInitiated } };
    return (
      e.id === this.playbackDataStore.next?.id &&
        ((t = { ...this.playbackDataStore.next, ...t }), (this.playbackDataStore.next = void 0)),
      (this.playbackDataStore.current = t),
      t
    );
  }
  async preloadItem(e, t) {
    return this.preloadNextItem(e, t);
  }
  async preloadNextItem(e, t) {
    D.trace("preloadNextItem", e, t);
    const r = this.playbackDataStore.next;
    if (r !== void 0 && r.id === e.id) {
      D.info(`Source already preloaded for item "${e}"`);
      return;
    }
    (D.info(`Prefetching HLS source for item "${e}"`),
      this.unloadPlaybackItem("next"),
      (this.playbackDataStore.next = { id: e.id, item: e, asset: void 0 }),
      this.hls?.prefetchSource(Si(e, { ...t, drmUsed: this.keySystem }), { itemId: e.id }));
  }
  async unloadNextItem(e) {
    (e === void 0 || e.id === this.playbackDataStore.next?.id) && this.unloadPlaybackItem("next");
  }
  async unloadPlaybackItem(e) {
    const t = this.playbackDataStore[e];
    ((this.playbackDataStore[e] = void 0),
      t !== void 0 &&
        t.licenseChallenge !== void 0 &&
        this._license.revokeLicense(t.item, t.licenseChallenge, { userInitiated: t.config?.userInitiated ?? !1 }));
  }
  createHlsPlayer() {
    D.trace("HlsJsAudioPlayer.createHlsPlayer()");
    const { os: e } = this.services.runtime,
      { Hls: t } = window,
      r = An.get(),
      s = {
        clearMediaKeysOnPromise: !1,
        debug: !!r,
        debugLevel: r,
        enableItemPreloading: !0,
        enablePerformanceLogging: !!r,
        enablePlayReadyKeySystem: !0,
        enableRtcReporting: this._rtcTracker !== void 0,
        keySystemPreference: this.keySystem === "fairplay" ? "fairplaystreaming" : this.keySystem,
        useMediaKeySystemAccessFilter: !0,
        nativeControlsEnabled: e.isAndroid,
        enableID3Cues: !0,
        rtcErrStackNumLines: 100,
        rtcLogHistoryNumLines: 100,
        useMediaCapabilities: !0,
        forwardItemLimit: 3,
      };
    (D.debug("Reading HLS.js option overrides from DevFlag"), fm(s), D.debug("Constructing HLS instance", s));
    const n = new t(s);
    (D.debug(`Using HLS instance with ID ${n.sessionID}`, s),
      D.debug("Adding Event handlers for HLS instance"),
      n.on(t.Events.ERROR, this.handleHlsError),
      n.on(t.Events.INTERNAL_ERROR, this.handleHlsError),
      n.on(t.Events.MANIFEST_PARSED, this.handleManifestParsed),
      n.on(t.Events.KEY_REQUEST_STARTED, this.handleKeyRequestStarted),
      n.on(t.Events.LICENSE_CHALLENGE_CREATED, this.handleLicenseChallengeCreated),
      n.on(t.Events.LEVEL_SWITCHED, this.handleLevelSwitched),
      (this.hls = n));
  }
  handleLevelSwitched(e, t) {
    if (!t) return;
    const r = t,
      { audioCodec: s, mediaOptionId: n } = r;
    !s ||
      !n ||
      this._currentLevel?.mediaOptionId === r?.mediaOptionId ||
      ((this._currentLevel = r), this._dispatcher.publish(S.hlsLevelUpdated, { level: r }));
  }
  handleHlsError(e, t) {
    if ((D.warn("HLS.js error", JSON.stringify(t)), this._unrecoverableError)) return;
    let r = new p(p.Reason.UNSUPPORTED_ERROR, t.reason);
    r.data = t;
    const { keySystemGenericError: s } = dm;
    if (t.details === s) {
      this._dispatcher.publish(s, r);
      return;
    }
    if ((t.reason === "output-restricted" && (r = new p(p.Reason.OUTPUT_RESTRICTED, t.reason)), t.fatal))
      if ((this.hls.destroy(), this.shouldDispatchErrors)) this._dispatcher.publish(f.mediaPlaybackError, r);
      else throw r;
  }
  async handleManifestParsed(e, t) {
    (D.debug("handleManifestParsed", t), (this.nowPlayingItem.state = x.ready));
  }
  handleKeyRequestStarted(e, t) {
    D.trace("HlsJsAudioPlayer.handleKeyRequestStarted()", t);
    const r = t.appItemIds?.[0] ?? "unknown";
    (D.debug(`Generating key request for item ${r} with URI ${t.keyuri}`), t.resolve({}));
  }
  async handleLicenseChallengeCreated(e, t) {
    D.trace("HlsJsAudioPlayer.handleLicenseChallengeCreated()", t);
    const r = t.appItemIds?.[0];
    if (r === void 0)
      throw new y("mk-191", y.Reason.MEDIA_LICENSE, {
        description: "Unable to locate item id for license challenge request",
      });
    const s = this.playbackDataStore.next?.id === r,
      n = s ? this.playbackDataStore.next : this.playbackDataStore.current;
    if (n === void 0)
      throw new y("mk-192", y.Reason.MEDIA_LICENSE, {
        description: "Unable to locate playback data for license challenge request",
      });
    D.debug(`Handling License Challenge for item ${r} with URI ${t.keyuri}`);
    const a = s ? !1 : this.userInitiated;
    try {
      const o = await this._license.requestLicense(n.item, t, { userInitiated: a }),
        l = { statusCode: o.status };
      o?.license && (this.keySystem === "fairplay" ? (l.ckc = Nt(o.license)) : (l.license = Nt(o.license)));
      const c = o["renew-after"];
      (c && (l.renewalDate = new Date(Date.now() + c * 1e3)),
        (n.licenseChallenge = t),
        (n.licenseKey = l),
        (n.config = { userInitiated: a }),
        D.debug(`Passing License Challenge Response for ${t.keyuri} to HLS`, l),
        t.resolve(l));
    } catch (o) {
      if (this._unrecoverableError) return;
      const l = o.data,
        c = {};
      if (
        (l?.status !== void 0 && (c.statusCode = parseInt(l.status, 10)),
        D.warn("Passing license response error to Hls.js", c),
        t.resolve(c),
        this.playbackDataStore.current?.id !== r)
      ) {
        D.warn(`License request failed for item ${r}, which is not playing`, o);
        return;
      }
      (p.isMKError(o) &&
        hm.has(o.reason) &&
        ((this._unrecoverableError = o),
        this.resetDeferredPlay(),
        await this.stop({ endReasonType: I.FAILED_TO_LOAD, userInitiated: this.userInitiated })),
        this.onPlaybackLicenseError(o));
    }
  }
  onPlaybackLicenseError(e) {
    (this.resetDeferredPlay(), this._dispatcher.publish(F.playbackLicenseError, e));
  }
  async seekToTime(e) {
    this.hls
      ? (D.debug("hlsjs-audio: hls seekTo", e), (this.hls.seekTo = e))
      : (D.debug("hlsjs-audio: media element seek to", e), (this._targetElement.currentTime = e));
  }
  attachMedia() {
    this._isMediaAttached || (this.hls?.attachMedia(this.mediaElement), (this._isMediaAttached = !0));
  }
  detachMedia() {
    (this.hls?.detachMedia(), (this._isMediaAttached = !1));
  }
}
At([T()], ze.prototype, "handleLevelSwitched");
At([T()], ze.prototype, "handleHlsError");
At([T()], ze.prototype, "handleManifestParsed");
At([T()], ze.prototype, "handleKeyRequestStarted");
At([T()], ze.prototype, "handleLicenseChallengeCreated");
At([T()], ze.prototype, "onPlaybackLicenseError");
At([ct(250)], ze.prototype, "seekToTime");
var ym = Object.defineProperty,
  mm = Object.getOwnPropertyDescriptor,
  oc = (i, e, t, r) => {
    for (var s = mm(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && ym(e, t, s), s);
  };
const O = u.createChild("html-audio"),
  ao = [
    "canplay",
    "durationchange",
    "ended",
    "error",
    "loadedmetadata",
    "loadstart",
    "pause",
    "play",
    "playing",
    "progress",
    "ratechange",
    "seeked",
    "seeking",
    "timeupdate",
    "volumechange",
    "waiting",
  ],
  gm = ["NotAllowedError", "NotSupportedError"];
class oi {
  id = $t();
  playerName = "HTMLAudioPlayer";
  windowHandlers;
  mediaElement;
  extension = void 0;
  audioTracks = [];
  textTracks = [];
  videoTracks = [];
  currentAudioTrack = void 0;
  currentTextTrack = void 0;
  currentVideoTrack = void 0;
  dispatcher;
  bitrateCalculator;
  fullscreen;
  serial = Date.now().toString();
  playbackErrorSubscription;
  _currentBufferedProgress = 0;
  _currentPlaybackProgress = 0;
  _nowPlayingItem;
  paused = !1;
  _playbackState = E.none;
  stopped = !1;
  _isPrimaryPlayer = !0;
  _playbackTargetAvailable = !1;
  _playbackTargetIsWireless = !1;
  seeker;
  _isDestroyed = !1;
  _isInitialized = !1;
  initialPlaybackTime;
  deferredPlay;
  constructor(e) {
    ((this.dispatcher = e.services.dispatcher),
      (this.bitrateCalculator = e.services.bitrateCalculator),
      (this.windowHandlers = new wt(this, e.services.runtime)),
      (this.fullscreen = new gn(this)),
      (this.playbackErrorSubscription = this.dispatcher.subscribe(f.mediaPlaybackError, this.onPlaybackError)));
  }
  get targetElement() {
    return this.mediaElement;
  }
  get bitrate() {
    return this.bitrateCalculator.bitrate;
  }
  get currentBufferedProgress() {
    return this._currentBufferedProgress;
  }
  get currentDuration() {
    return this.targetElement.duration;
  }
  get currentTime() {
    return this.targetElement.currentTime;
  }
  get currentPlaybackDuration() {
    const e = this.nowPlayingItem;
    if (!e) return 0;
    const t = e.type === "podcast-episodes",
      r = e.playbackType === oe.unencryptedFull,
      s = e.playbackDuration;
    return r && s && !t ? this.calculateTime(s / 1e3) : this.calculateTime(this.currentDuration);
  }
  get currentPlaybackTime() {
    return this.calculateTime(this.currentTime);
  }
  get currentPlayingDate() {}
  get isPlayingAtLiveEdge() {
    return !1;
  }
  get seekableTimeRanges() {
    return this.currentPlaybackDuration ? [{ start: 0, end: this.currentPlaybackDuration }] : void 0;
  }
  get supportsPreviewImages() {
    return !1;
  }
  calculateTime(e = 0) {
    return Math.round(e);
  }
  get currentPlaybackTimeRemaining() {
    return this.currentPlaybackDuration - this.currentPlaybackTime;
  }
  get currentPlaybackProgress() {
    return this._currentPlaybackProgress || 0;
  }
  get hasMediaElement() {
    return this.targetElement instanceof HTMLElement && this.targetElement.parentNode !== null;
  }
  get isPaused() {
    return this.paused;
  }
  get isStopped() {
    return this.stopped;
  }
  get isPlaying() {
    return this.playbackState === E.playing;
  }
  get isPrimaryPlayer() {
    return this._isPrimaryPlayer;
  }
  set isPrimaryPlayer(e) {
    e !== this._isPrimaryPlayer &&
      ((this._isPrimaryPlayer = e),
      this._isPrimaryPlayer
        ? ge()?.setItem(_t, this.serial)
        : (this.dispatcher.publish(f.primaryPlayerDidChange, { target: this }), this.pause({ userInitiated: !1 })));
  }
  get isReady() {
    return this.targetElement.readyState !== 0;
  }
  get nowPlayingItem() {
    return this._nowPlayingItem;
  }
  set nowPlayingItem(e) {
    const t = this.dispatcher;
    if (typeof e > "u") {
      if (this._nowPlayingItem === void 0) return;
      (t.publish(f.nowPlayingItemWillChange, { item: e }),
        (this._nowPlayingItem = e),
        t.publish(f.nowPlayingItemDidChange, { item: e }));
      return;
    }
    const r = this._nowPlayingItem;
    r?.isEqual(e) ||
      (t.publish(f.nowPlayingItemWillChange, { item: e }),
      this.isPlaying && this.pauseMedia(),
      r &&
        (O.debug("setting state to ended on ", r.title),
        (r.state = x.ended),
        r.endMonitoringStateDidChange(),
        r.endMonitoringStateWillChange()),
      (this._nowPlayingItem = e),
      O.debug("setting state to playing on ", e.title),
      (e.state = x.playing),
      e && e.info && this.setTargetElementTitle(e.info),
      t.publish(f.nowPlayingItemDidChange, { item: e }),
      t.publish(f.playbackDurationDidChange, {
        currentTarget: this.targetElement,
        duration: this.currentPlaybackDuration,
        target: this.targetElement,
        type: "durationchange",
      }));
  }
  get playbackRate() {
    return this.targetElement.playbackRate;
  }
  set playbackRate(e) {
    this.targetElement.playbackRate = e;
  }
  get defaultPlaybackRate() {
    return this.targetElement.defaultPlaybackRate;
  }
  set defaultPlaybackRate(e) {
    this.targetElement.defaultPlaybackRate = e;
  }
  get playbackState() {
    return this._playbackState;
  }
  setPlaybackState(e, t) {
    const r = this._playbackState;
    if (e === r) return;
    const s = { oldState: r, state: e, nowPlayingItem: t };
    (O.debug("HTMLAudioPlayer.playbackState is changing", s),
      this.dispatcher.publish(f.playbackStateWillChange, s),
      (this._playbackState = e),
      this.dispatcher.publish(f.playbackStateDidChange, s));
  }
  get playbackTargetAvailable() {
    return window.WebKitPlaybackTargetAvailabilityEvent !== void 0 && this._playbackTargetAvailable;
  }
  set playbackTargetAvailable(e) {
    e !== this._playbackTargetAvailable &&
      ((this._playbackTargetAvailable = e),
      this.dispatcher.publish(f.playbackTargetAvailableDidChange, { available: e }));
  }
  get playbackTargetIsWireless() {
    return window.WebKitPlaybackTargetAvailabilityEvent !== void 0 && this._playbackTargetIsWireless;
  }
  set playbackTargetIsWireless(e) {
    e !== this._playbackTargetIsWireless &&
      ((this._playbackTargetIsWireless = e),
      this.dispatcher.publish(f.playbackTargetIsWirelessDidChange, { playing: e }));
  }
  get volume() {
    return this.targetElement.volume;
  }
  set volume(e) {
    this.targetElement.volume = e;
  }
  get isDestroyed() {
    return this._isDestroyed;
  }
  get isInitialized() {
    return this._isInitialized;
  }
  clearNextManifest() {}
  async initialize() {
    if ((O.trace("HTMLAudioPlayer.initialize"), this._isInitialized)) {
      O.warn("Player is already initialized");
      return;
    }
    (await this.initializeMediaElement(),
      this.initializeEventHandlers(),
      this.dispatcher.publish(f.mediaElementCreated, this.targetElement),
      (this._isInitialized = !0));
  }
  initializeEventHandlers() {
    if ((this.windowHandlers.activate(), !this.hasMediaElement)) return;
    const e = this.targetElement;
    (window.WebKitPlaybackTargetAvailabilityEvent &&
      (e.addEventListener("webkitplaybacktargetavailabilitychanged", (t) => {
        this.playbackTargetAvailable = t.availability === "available";
      }),
      e.addEventListener("webkitcurrentplaybacktargetiswirelesschanged", (t) => {
        this.playbackTargetIsWireless = t.target === this.targetElement && !this.playbackTargetIsWireless;
      })),
      O.debug(`Adding event handlers to <HTMLMediaElement id=${this.targetElement.id} />`, this.targetElement));
    for (const t of ao) e.addEventListener(t, this);
    this.dispatcher.publish(S.playerActivate);
  }
  removeEventHandlers() {
    (O.trace("HTMLAudioPlayer.removeEventHandlers()"),
      setTimeout(() => {
        O.debug(`Removing event handlers from <HTMLMediaElement id=${this.targetElement.id} />`, this.targetElement);
        for (const e of ao) this.targetElement.removeEventListener(e, this);
        this.windowHandlers.deactivate();
      }, 0));
  }
  exitFullscreen() {
    return this.fullscreen.exit();
  }
  requestFullscreen(e) {
    return this.fullscreen.request(e);
  }
  newSeeker() {
    return (this.seeker?.end(), (this.seeker = new Er(this)), this.seeker);
  }
  async stop(e) {
    (O.debug("HTMLAudioPlayer.stop", e),
      await this.waitForPendingPlay(),
      this.isPlaying &&
        (O.debug("HTMLAudioPlayer.stop dispatching playbackStop"),
        this.dispatch(S.playbackStop, {
          item: this.nowPlayingItem,
          position: this.currentPlaybackTime,
          startPosition: this.initialPlaybackTime,
          ...e,
        })),
      await this.stopMediaAndCleanup());
  }
  async stopMediaAndCleanup(e = E.stopped) {
    (O.debug("HTMLAudioPlayer.stopMediaAndCleanup", e),
      await this.stopMediaElement(),
      (this.stopped = !0),
      (this.paused = !1));
    const t = this.nowPlayingItem;
    ((this.nowPlayingItem = void 0), (this.initialPlaybackTime = void 0), this.setPlaybackState(e, t));
  }
  onPlaybackError(e, t) {
    (this.resetDeferredPlay(), this.stop({ endReasonType: I.FAILED_TO_LOAD, userInitiated: !1 }));
  }
  calculatePlaybackProgress() {
    const e = Math.round((this.currentPlaybackTime / this.currentPlaybackDuration || 0) * 100) / 100;
    this._currentPlaybackProgress !== e &&
      ((this._currentPlaybackProgress = e),
      this.dispatcher.publish(f.playbackProgressDidChange, { progress: this._currentPlaybackProgress }));
  }
  calculateBufferedProgress(e) {
    const t = Math.round((e / this.currentPlaybackDuration) * 100);
    this._currentBufferedProgress !== t &&
      ((this._currentBufferedProgress = t), this.dispatcher.publish(f.bufferedProgressDidChange, { progress: t }));
  }
  destroy() {
    if (
      (O.debug("HTMLAudioPlayer.destroy()"),
      (this._isDestroyed = !0),
      this.playbackErrorSubscription.unsubscribe(),
      !this.hasMediaElement)
    )
      return;
    const e = this.targetElement;
    (this.resetMediaElement(), this.removeEventHandlers(), e.parentNode?.removeChild(e));
  }
  async handleEvent(e) {
    e.type !== "timeupdate" && O.debug("HTMLAudioPlayer.handleEvent: ", e.type, e);
    const { nowPlayingItem: t } = this;
    switch (((e.timestamp = Date.now()), e.type)) {
      case "canplay": {
        (this.dispatcher.publish(f.mediaCanPlay, e),
          this._playbackState === E.waiting && !this.targetElement.paused && this.setPlaybackState(E.playing, t));
        break;
      }
      case "durationchange": {
        this.targetElement.duration !== 1 / 0 &&
          ((e.duration = this.currentPlaybackDuration),
          this.dispatcher.publish(f.playbackDurationDidChange, e),
          this.calculatePlaybackProgress());
        break;
      }
      case "ended": {
        if ((O.debug('media element "ended" event'), this.isElementCleaned())) {
          O.debug('media element already cleaned, ignoring "ended" event');
          break;
        }
        const r = this.nowPlayingItem,
          s = r?.playbackDuration ? r.playbackDuration / 1e3 : this.currentPlaybackTime;
        (await this.stopMediaAndCleanup(E.ended),
          this.dispatch(S.playbackStop, { item: r, position: s, endReasonType: I.NATURAL_END_OF_TRACK }));
        break;
      }
      case "error": {
        (O.error("Playback Error", e, this.targetElement.error),
          this.dispatcher.publish(f.mediaPlaybackError, new p(p.Reason.MEDIA_PLAYBACK, "Playback Error")));
        break;
      }
      case "loadedmetadata": {
        this.dispatcher.publish(f.metadataDidChange, e);
        break;
      }
      case "loadstart": {
        this.setPlaybackState(E.loading, t);
        break;
      }
      case "pause": {
        this.setPlaybackState(this.stopped ? E.stopped : E.paused, t);
        break;
      }
      case "play":
      case "playing": {
        ((this.paused = !1),
          (this.stopped = !1),
          (this.isPrimaryPlayer = !0),
          ge()?.setItem(_t, this.serial),
          this.setPlaybackState(E.playing, t));
        break;
      }
      case "progress": {
        const r = this.targetElement.buffered;
        (this.handleBufferStart(), r.length === 1 && r.start(0) === 0 && this.calculateBufferedProgress(r.end(0)));
        break;
      }
      case "ratechange": {
        this.dispatcher.publish(f.playbackRateDidChange, e);
        break;
      }
      case "seeked": {
        this.stopped
          ? this.setPlaybackState(E.stopped, t)
          : this.paused
            ? this.setPlaybackState(E.paused, t)
            : this.playbackState !== E.ended && this.setPlaybackState(E.playing, t);
        break;
      }
      case "seeking": {
        (this.playbackState === E.paused ? (this.paused = !0) : this.playbackState === E.stopped && (this.stopped = !0),
          this.playbackState !== E.ended && this.setPlaybackState(E.seeking, t));
        break;
      }
      case "timeupdate": {
        (this.dispatcher.publish(f.playbackTimeDidChange, {
          currentPlaybackDuration: this.currentPlaybackDuration,
          currentPlaybackTime: this.currentPlaybackTime,
          currentPlaybackTimeRemaining: this.currentPlaybackTimeRemaining,
        }),
          this.calculatePlaybackProgress());
        break;
      }
      case "volumechange": {
        this.dispatcher.publish(f.playbackVolumeDidChange, e);
        break;
      }
      case "waiting": {
        this.isReady || this.setPlaybackState(E.waiting, t);
        break;
      }
    }
  }
  handleBufferStart() {
    const { targetElement: e } = this;
    this.initialPlaybackTime !== void 0 ||
      e.paused ||
      e.buffered.length === 0 ||
      ((this.initialPlaybackTime = this.currentPlaybackTime),
      O.debug("HTMLAudioPlayer.handleBufferStart: setting initialPlaybackTime", this.initialPlaybackTime));
  }
  async pause(e = {}) {
    (await this.waitForPendingPlay(),
      this.isPlaying &&
        (await this.pauseMedia(),
        (this.paused = !0),
        this.dispatch(S.playbackPause, { item: this.nowPlayingItem, position: this.currentPlaybackTime, ...e })));
  }
  async play(e = !0) {
    if ((O.debug("HTMLAudioPlayer.play()"), !!this.nowPlayingItem))
      try {
        (await this.playMedia(),
          O.debug("HTMLAudioPlayer.play dispatching playbackPlay"),
          this.dispatch(S.playbackPlay, {
            userInitiated: e,
            item: this.nowPlayingItem,
            position: this.currentPlaybackTime,
          }));
      } catch (t) {
        const r = t?.name;
        if (
          (r !== void 0 && gm.includes(r) && O.error("HTMLAudioPlayer.play() rejected due to", t),
          r === "NotAllowedError")
        )
          throw new p(
            p.Reason.USER_INTERACTION_REQUIRED,
            "Playback of media content requires user interaction first and cannot be automatically started on page load.",
          );
      }
  }
  preload() {
    return this.loadMedia();
  }
  showPlaybackTargetPicker() {
    this.playbackTargetAvailable && this.targetElement.webkitShowPlaybackTargetPicker();
  }
  dispatch(e, t) {
    (t.item === void 0 && (t.item = this.nowPlayingItem),
      Me(t, "isPlaying") || (t.isPlaying = this.isPlaying),
      this.dispatcher.publish(e, t));
  }
  tsidChanged(e) {
    e === void 0 || e === "" || (this.isPrimaryPlayer = e === this.serial);
  }
  async waitForPendingPlay() {
    this.deferredPlay && (await this.deferredPlay.promise);
  }
  async loadMedia() {
    (O.debug("HTMLAudioPlayer.loadMedia", this.targetElement), this.targetElement.load());
  }
  async pauseMedia() {
    this.targetElement.pause();
  }
  async playAssetURL(e, t) {
    (O.debug("HTMLAudioPlayer.playAssetURL", e), (this.targetElement.src = e));
    const r = this.loadMedia();
    if (t) {
      (O.debug("HTMLAudioPlayer.loadOnly"), await r);
      return;
    }
    await this.playMedia();
  }
  async playItemFromUnencryptedSource(e, t, r, s) {
    (r?.startTime && (e += `#t=${r.startTime}`), t || this.startPlaybackSequence());
    const n = t ? void 0 : this.deferredPlay;
    try {
      await this.playAssetURL(e, t);
    } catch (a) {
      throw (n?.resolve(void 0), n !== void 0 && this.deferredPlay === n && (this.deferredPlay = void 0), a);
    }
    return this.finishPlaybackSequence();
  }
  async playItemFromEncryptedSource(e, t, r) {
    throw new y("mk-243", y.Reason.CONTENT_UNSUPPORTED, {
      description: "HTMLAudioPlayer cannot play encrypted sources",
      data: { item: e },
    });
  }
  async seekToTime(e) {
    this.targetElement.currentTime = e;
  }
  async preloadItem(e, t) {}
  async setPresentationMode(e) {}
  async loadPreviewImage(e) {}
  async playMedia() {
    O.debug("HTMLAudioPlayer.playMedia", this.targetElement);
    try {
      await this.targetElement.play();
    } catch (e) {
      throw (O.error("HTMLAudioPlayer.playMedia: targetElement.play() rejected", e), e);
    }
  }
  setTargetElementTitle(e) {
    this.hasMediaElement && (this.targetElement.title = e);
  }
  resetDeferredPlay() {
    this.deferredPlay = void 0;
  }
  async stopMediaElement() {
    (O.trace("HTMLAudioPlayer.stopMediaElement()"),
      this.hasMediaElement &&
        (O.debug(`Stopping HTMLMediaElement id=${this.targetElement.id}`, this.targetElement),
        this.targetElement.pause(),
        this.resetMediaElement()));
  }
  resetMediaElement() {
    O.trace("HTMLAudioPlayer.resetMediaElement()");
    const e = this.targetElement;
    if (!e || this.isElementCleaned()) {
      O.debug("No HTMLMediaElement to reset");
      return;
    }
    (O.debug("Resetting HTMLMediaElement", e),
      (e.currentTime = 0),
      e.removeAttribute("src"),
      e.removeAttribute("title"));
  }
  isElementCleaned() {
    const e = this.targetElement;
    return e ? e.currentTime === 0 && e.src === "" && e.title === "" : !0;
  }
  finishPlaybackSequence() {
    O.debug("HTMLAudioPlayer.finishPlaybackSequence", this.deferredPlay);
    const e = this.deferredPlay?.resolve(void 0);
    return ((this.deferredPlay = void 0), e);
  }
  startPlaybackSequence() {
    return (
      O.debug("HTMLAudioPlayer.startPlaybackSequence", this.deferredPlay),
      this.deferredPlay && (O.warn("Previous playback sequence not cleared"), this.finishPlaybackSequence()),
      (this.deferredPlay = Tr()),
      this.deferredPlay.promise
    );
  }
  async initializeMediaElement() {
    const e = Tn();
    ((e.autoplay = !1),
      (e.id = "apple-music-player"),
      (e.controls = !1),
      (e.muted = !1),
      (e.playbackRate = 1),
      (e.preload = "metadata"),
      (e.volume = 1),
      (this.mediaElement = e),
      document.body.appendChild(e),
      O.debug("initializedMediaElement", e));
  }
  toString() {
    return `<${this.playerName} id="${this.id}" isInitialized=${this.isInitialized} isDestroyed=${this.isDestroyed} />`;
  }
}
oc([T()], oi.prototype, "onPlaybackError");
oc([ct(250)], oi.prototype, "seekToTime");
var vm = Object.defineProperty,
  bm = Object.getOwnPropertyDescriptor,
  Cn = (i, e, t, r) => {
    for (var s = bm(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && vm(e, t, s), s);
  };
const M = u.createChild("html-video"),
  oo = [
    "canplay",
    "durationchange",
    "ended",
    "error",
    "loadedmetadata",
    "loadstart",
    "pause",
    "play",
    "playing",
    "progress",
    "ratechange",
    "seeked",
    "seeking",
    "timeupdate",
    "volumechange",
    "waiting",
  ],
  _m = ["NotAllowedError", "NotSupportedError"],
  lo = ["enterpictureinpicture", "leavepictureinpicture", "webkitpresentationmodechanged"],
  co = "picture-in-picture",
  Tm = "inline";
class Dr {
  id = $t();
  playerName = "HTMLVideoPlayer";
  windowHandlers;
  mediaElement;
  extension = void 0;
  audioTracks = [];
  textTracks = [];
  videoTracks = [];
  currentAudioTrack = void 0;
  currentTextTrack = void 0;
  currentVideoTrack = void 0;
  dispatcher;
  bitrateCalculator;
  fullscreen;
  serial = Date.now().toString();
  playbackErrorSubscription;
  context;
  _currentBufferedProgress = 0;
  _currentPlaybackProgress = 0;
  _nowPlayingItem;
  paused = !1;
  _playbackState = E.none;
  stopped = !1;
  _isPrimaryPlayer = !0;
  _playbackTargetAvailable = !1;
  _playbackTargetIsWireless = !1;
  seeker;
  _isDestroyed = !1;
  _isInitialized = !1;
  initialPlaybackTime;
  deferredPlay;
  constructor(e) {
    ((this.dispatcher = e.services.dispatcher),
      (this.bitrateCalculator = e.services.bitrateCalculator),
      (this.context = e.context ?? {}),
      (this.windowHandlers = new wt(this, e.services.runtime)),
      (this.fullscreen = new gn(this)),
      (this.playbackErrorSubscription = this.dispatcher.subscribe(f.mediaPlaybackError, this.onPlaybackError)));
  }
  get targetElement() {
    return this.mediaElement;
  }
  get containerElement() {
    return this.context.videoContainerElement ?? document.getElementById(wl);
  }
  get bitrate() {
    return this.bitrateCalculator.bitrate;
  }
  get currentBufferedProgress() {
    return this._currentBufferedProgress;
  }
  get currentDuration() {
    return this.targetElement.duration;
  }
  get currentTime() {
    return this.targetElement.currentTime;
  }
  get currentPlaybackDuration() {
    const e = this.nowPlayingItem;
    if (!e) return 0;
    const t = e.type === "podcast-episodes",
      r = e.playbackType === oe.unencryptedFull,
      s = e.playbackDuration;
    return r && s && !t ? this.calculateTime(s / 1e3) : this.calculateTime(this.currentDuration);
  }
  get currentPlaybackTime() {
    return this.calculateTime(this.currentTime);
  }
  get currentPlayingDate() {}
  get isPlayingAtLiveEdge() {
    return !1;
  }
  get seekableTimeRanges() {
    return this.currentPlaybackDuration ? [{ start: 0, end: this.currentPlaybackDuration }] : void 0;
  }
  get supportsPreviewImages() {
    return !1;
  }
  calculateTime(e = 0) {
    return Math.round(e);
  }
  get currentPlaybackTimeRemaining() {
    return this.currentPlaybackDuration - this.currentPlaybackTime;
  }
  get currentPlaybackProgress() {
    return this._currentPlaybackProgress || 0;
  }
  get hasMediaElement() {
    return this.targetElement instanceof HTMLElement && this.targetElement.parentNode !== null;
  }
  get isPaused() {
    return this.paused;
  }
  get isStopped() {
    return this.stopped;
  }
  get isPlaying() {
    return this.playbackState === E.playing;
  }
  get isPrimaryPlayer() {
    return this._isPrimaryPlayer;
  }
  set isPrimaryPlayer(e) {
    e !== this._isPrimaryPlayer &&
      ((this._isPrimaryPlayer = e),
      this._isPrimaryPlayer
        ? ge()?.setItem(_t, this.serial)
        : (this.dispatcher.publish(f.primaryPlayerDidChange, { target: this }), this.pause({ userInitiated: !1 })));
  }
  get isReady() {
    return this.targetElement.readyState !== 0;
  }
  get nowPlayingItem() {
    return this._nowPlayingItem;
  }
  set nowPlayingItem(e) {
    const t = this.dispatcher;
    if (typeof e > "u") {
      if (this._nowPlayingItem === void 0) return;
      (t.publish(f.nowPlayingItemWillChange, { item: e }),
        (this._nowPlayingItem = e),
        t.publish(f.nowPlayingItemDidChange, { item: e }));
      return;
    }
    const r = this._nowPlayingItem;
    r?.isEqual(e) ||
      (t.publish(f.nowPlayingItemWillChange, { item: e }),
      this.isPlaying && this.pauseMedia(),
      r &&
        (M.debug("setting state to ended on ", r.title),
        (r.state = x.ended),
        r.endMonitoringStateDidChange(),
        r.endMonitoringStateWillChange()),
      (this._nowPlayingItem = e),
      M.debug("setting state to playing on ", e.title),
      (e.state = x.playing),
      e && e.info && this.setTargetElementTitle(e.info),
      t.publish(f.nowPlayingItemDidChange, { item: e }),
      t.publish(f.playbackDurationDidChange, {
        currentTarget: this.targetElement,
        duration: this.currentPlaybackDuration,
        target: this.targetElement,
        type: "durationchange",
      }));
  }
  get playbackRate() {
    return this.targetElement.playbackRate;
  }
  set playbackRate(e) {
    this.targetElement.playbackRate = e;
  }
  get defaultPlaybackRate() {
    return this.targetElement.defaultPlaybackRate;
  }
  set defaultPlaybackRate(e) {
    this.targetElement.defaultPlaybackRate = e;
  }
  get playbackState() {
    return this._playbackState;
  }
  setPlaybackState(e, t) {
    const r = this._playbackState;
    if (e === r) return;
    const s = { oldState: r, state: e, nowPlayingItem: t };
    (M.debug("HTMLVideoPlayer.playbackState is changing", s),
      this.dispatcher.publish(f.playbackStateWillChange, s),
      (this._playbackState = e),
      this.dispatcher.publish(f.playbackStateDidChange, s));
  }
  get playbackTargetAvailable() {
    return window.WebKitPlaybackTargetAvailabilityEvent !== void 0 && this._playbackTargetAvailable;
  }
  set playbackTargetAvailable(e) {
    e !== this._playbackTargetAvailable &&
      ((this._playbackTargetAvailable = e),
      this.dispatcher.publish(f.playbackTargetAvailableDidChange, { available: e }));
  }
  get playbackTargetIsWireless() {
    return window.WebKitPlaybackTargetAvailabilityEvent !== void 0 && this._playbackTargetIsWireless;
  }
  set playbackTargetIsWireless(e) {
    e !== this._playbackTargetIsWireless &&
      ((this._playbackTargetIsWireless = e),
      this.dispatcher.publish(f.playbackTargetIsWirelessDidChange, { playing: e }));
  }
  get volume() {
    return this.targetElement.volume;
  }
  set volume(e) {
    this.targetElement.volume = e;
  }
  get isDestroyed() {
    return this._isDestroyed;
  }
  get isInitialized() {
    return this._isInitialized;
  }
  clearNextManifest() {}
  async initialize() {
    if ((M.trace("HTMLVideoPlayer.initialize"), this._isInitialized)) {
      M.warn("Player is already initialized");
      return;
    }
    (await this.initializeMediaElement(),
      this.initializeEventHandlers(),
      this.dispatcher.publish(f.mediaElementCreated, this.targetElement),
      (this._isInitialized = !0));
  }
  initializeEventHandlers() {
    if ((this.windowHandlers.activate(), !this.hasMediaElement)) return;
    const e = this.targetElement;
    (window.WebKitPlaybackTargetAvailabilityEvent &&
      (e.addEventListener("webkitplaybacktargetavailabilitychanged", (t) => {
        this.playbackTargetAvailable = t.availability === "available";
      }),
      e.addEventListener("webkitcurrentplaybacktargetiswirelesschanged", (t) => {
        this.playbackTargetIsWireless = t.target === this.targetElement && !this.playbackTargetIsWireless;
      })),
      M.debug(`Adding event handlers to <HTMLMediaElement id=${this.targetElement.id} />`, this.targetElement));
    for (const t of oo) e.addEventListener(t, this);
    for (const t of lo) e.addEventListener(t, this.onPresentationModeChange);
    this.dispatcher.publish(S.playerActivate);
  }
  removeEventHandlers() {
    M.trace("HTMLVideoPlayer.removeEventHandlers()");
    for (const e of lo) this.targetElement.removeEventListener(e, this.onPresentationModeChange);
    setTimeout(() => {
      M.debug(`Removing event handlers from <HTMLMediaElement id=${this.targetElement.id} />`, this.targetElement);
      for (const e of oo) this.targetElement.removeEventListener(e, this);
      this.windowHandlers.deactivate();
    }, 0);
  }
  exitFullscreen() {
    return this.fullscreen.exit();
  }
  requestFullscreen(e) {
    return this.fullscreen.request(e);
  }
  newSeeker() {
    return (this.seeker?.end(), (this.seeker = new Er(this)), this.seeker);
  }
  async stop(e) {
    (M.debug("HTMLVideoPlayer.stop", e),
      await this.waitForPendingPlay(),
      this.isPlaying &&
        (M.debug("HTMLVideoPlayer.stop dispatching playbackStop"),
        this.dispatch(S.playbackStop, {
          item: this.nowPlayingItem,
          position: this.currentPlaybackTime,
          startPosition: this.initialPlaybackTime,
          ...e,
        })),
      await this.stopMediaAndCleanup());
  }
  async stopMediaAndCleanup(e = E.stopped) {
    (M.debug("HTMLVideoPlayer.stopMediaAndCleanup", e), this.teardown(), (this.stopped = !0), (this.paused = !1));
    const t = this.nowPlayingItem;
    ((this.nowPlayingItem = void 0), (this.initialPlaybackTime = void 0), this.setPlaybackState(e, t));
  }
  onPlaybackError(e, t) {
    (this.resetDeferredPlay(), this.stop({ endReasonType: I.FAILED_TO_LOAD, userInitiated: !1 }));
  }
  calculatePlaybackProgress() {
    const e = Math.round((this.currentPlaybackTime / this.currentPlaybackDuration || 0) * 100) / 100;
    this._currentPlaybackProgress !== e &&
      ((this._currentPlaybackProgress = e),
      this.dispatcher.publish(f.playbackProgressDidChange, { progress: this._currentPlaybackProgress }));
  }
  calculateBufferedProgress(e) {
    const t = Math.round((e / this.currentPlaybackDuration) * 100);
    this._currentBufferedProgress !== t &&
      ((this._currentBufferedProgress = t), this.dispatcher.publish(f.bufferedProgressDidChange, { progress: t }));
  }
  destroy() {
    (M.debug("HTMLVideoPlayer.destroy()"), this.finishPlaybackSequence(), this.teardown());
  }
  teardown() {
    if (this._isDestroyed) return;
    ((this._isDestroyed = !0), this.playbackErrorSubscription.unsubscribe());
    const e = this.mediaElement;
    e && (e.pause(), this.resetMediaElement(), this.removeEventHandlers(), e.remove());
  }
  async handleEvent(e) {
    e.type !== "timeupdate" && M.debug("HTMLVideoPlayer.handleEvent: ", e.type, e);
    const { nowPlayingItem: t } = this;
    switch (((e.timestamp = Date.now()), e.type)) {
      case "canplay": {
        (this.dispatcher.publish(f.mediaCanPlay, e),
          this._playbackState === E.waiting && !this.targetElement.paused && this.setPlaybackState(E.playing, t));
        break;
      }
      case "durationchange": {
        this.targetElement.duration !== 1 / 0 &&
          ((e.duration = this.currentPlaybackDuration),
          this.dispatcher.publish(f.playbackDurationDidChange, e),
          this.calculatePlaybackProgress());
        break;
      }
      case "ended": {
        if ((M.debug('media element "ended" event'), this.isElementCleaned())) {
          M.debug('media element already cleaned, ignoring "ended" event');
          break;
        }
        const r = this.nowPlayingItem,
          s = r?.playbackDuration ? r.playbackDuration / 1e3 : this.currentPlaybackTime;
        (await this.stopMediaAndCleanup(E.ended),
          this.dispatch(S.playbackStop, { item: r, position: s, endReasonType: I.NATURAL_END_OF_TRACK }));
        break;
      }
      case "error": {
        (M.error("Playback Error", e, this.targetElement.error),
          this.dispatcher.publish(f.mediaPlaybackError, new p(p.Reason.MEDIA_PLAYBACK, "Playback Error")));
        break;
      }
      case "loadedmetadata": {
        this.dispatcher.publish(f.metadataDidChange, e);
        break;
      }
      case "loadstart": {
        this.setPlaybackState(E.loading, t);
        break;
      }
      case "pause": {
        this.setPlaybackState(this.stopped ? E.stopped : E.paused, t);
        break;
      }
      case "play":
      case "playing": {
        ((this.paused = !1),
          (this.stopped = !1),
          (this.isPrimaryPlayer = !0),
          ge()?.setItem(_t, this.serial),
          this.setPlaybackState(E.playing, t));
        break;
      }
      case "progress": {
        const r = this.targetElement.buffered;
        (this.handleBufferStart(), r.length === 1 && r.start(0) === 0 && this.calculateBufferedProgress(r.end(0)));
        break;
      }
      case "ratechange": {
        this.dispatcher.publish(f.playbackRateDidChange, e);
        break;
      }
      case "seeked": {
        this.stopped
          ? this.setPlaybackState(E.stopped, t)
          : this.paused
            ? this.setPlaybackState(E.paused, t)
            : this.playbackState !== E.ended && this.setPlaybackState(E.playing, t);
        break;
      }
      case "seeking": {
        (this.playbackState === E.paused ? (this.paused = !0) : this.playbackState === E.stopped && (this.stopped = !0),
          this.playbackState !== E.ended && this.setPlaybackState(E.seeking, t));
        break;
      }
      case "timeupdate": {
        (this.dispatcher.publish(f.playbackTimeDidChange, {
          currentPlaybackDuration: this.currentPlaybackDuration,
          currentPlaybackTime: this.currentPlaybackTime,
          currentPlaybackTimeRemaining: this.currentPlaybackTimeRemaining,
        }),
          this.calculatePlaybackProgress());
        break;
      }
      case "volumechange": {
        this.dispatcher.publish(f.playbackVolumeDidChange, e);
        break;
      }
      case "waiting": {
        this.isReady || this.setPlaybackState(E.waiting, t);
        break;
      }
    }
  }
  handleBufferStart() {
    const { targetElement: e } = this;
    this.initialPlaybackTime !== void 0 ||
      e.paused ||
      e.buffered.length === 0 ||
      ((this.initialPlaybackTime = this.currentPlaybackTime),
      M.debug("HTMLVideoPlayer.handleBufferStart: setting initialPlaybackTime", this.initialPlaybackTime));
  }
  async pause(e = {}) {
    (await this.waitForPendingPlay(),
      this.isPlaying &&
        (await this.pauseMedia(),
        (this.paused = !0),
        this.dispatch(S.playbackPause, { item: this.nowPlayingItem, position: this.currentPlaybackTime, ...e })));
  }
  async play(e = !0) {
    if ((M.debug("HTMLVideoPlayer.play()"), !!this.nowPlayingItem))
      try {
        (await this.playMedia(),
          M.debug("HTMLVideoPlayer.play dispatching playbackPlay"),
          this.dispatch(S.playbackPlay, {
            userInitiated: e,
            item: this.nowPlayingItem,
            position: this.currentPlaybackTime,
          }));
      } catch (t) {
        const r = t?.name;
        if (
          (r !== void 0 && _m.includes(r) && M.error("HTMLVideoPlayer.play() rejected due to", t),
          r === "NotAllowedError")
        )
          throw new p(
            p.Reason.USER_INTERACTION_REQUIRED,
            "Playback of media content requires user interaction first and cannot be automatically started on page load.",
          );
      }
  }
  preload() {
    return this.loadMedia();
  }
  showPlaybackTargetPicker() {
    this.playbackTargetAvailable && this.targetElement.webkitShowPlaybackTargetPicker();
  }
  dispatch(e, t) {
    (t.item === void 0 && (t.item = this.nowPlayingItem),
      Me(t, "isPlaying") || (t.isPlaying = this.isPlaying),
      this.dispatcher.publish(e, t));
  }
  tsidChanged(e) {
    e === void 0 || e === "" || (this.isPrimaryPlayer = e === this.serial);
  }
  async waitForPendingPlay() {
    this.deferredPlay && (await this.deferredPlay.promise);
  }
  async loadMedia() {
    (M.debug("HTMLVideoPlayer.loadMedia", this.targetElement), this.targetElement.load());
  }
  async pauseMedia() {
    this.targetElement.pause();
  }
  async playAssetURL(e, t) {
    (M.debug("HTMLVideoPlayer.playAssetURL", e), this.ensureMediaElementInContainer(), (this.targetElement.src = e));
    const r = this.loadMedia();
    if (t) {
      (M.debug("HTMLVideoPlayer.loadOnly"), await r);
      return;
    }
    await this.playMedia();
  }
  async playItemFromUnencryptedSource(e, t, r, s) {
    if (Pr(e))
      throw new y("mk-249", y.Reason.CONTENT_UNSUPPORTED, {
        description: "HTMLVideoPlayer cannot play HLS sources",
        data: { url: e, item: s },
      });
    (r?.startTime && (e += `#t=${r.startTime}`), t || this.startPlaybackSequence());
    const n = t ? void 0 : this.deferredPlay;
    try {
      await this.playAssetURL(e, t);
    } catch (a) {
      throw (n?.resolve(void 0), n !== void 0 && this.deferredPlay === n && (this.deferredPlay = void 0), a);
    }
    return this.finishPlaybackSequence();
  }
  async playItemFromEncryptedSource(e, t, r) {
    throw new y("mk-246", y.Reason.CONTENT_UNSUPPORTED, {
      description: "HTMLVideoPlayer cannot play encrypted sources",
      data: { item: e },
    });
  }
  async seekToTime(e) {
    this.targetElement.currentTime = e;
  }
  async preloadItem(e, t) {}
  async setPresentationMode(e) {
    const t = this.targetElement;
    t.webkitSupportsPresentationMode && typeof t.webkitSetPresentationMode == "function"
      ? t.webkitSetPresentationMode(e === ae.pictureinpicture ? co : Tm)
      : t.requestPictureInPicture &&
        document.exitPictureInPicture &&
        (e === ae.pictureinpicture
          ? await t.requestPictureInPicture()
          : e === ae.inline && (await document.exitPictureInPicture()));
  }
  async loadPreviewImage(e) {}
  async playMedia() {
    M.debug("HTMLVideoPlayer.playMedia", this.targetElement);
    try {
      await this.targetElement.play();
    } catch (e) {
      throw (M.error("HTMLVideoPlayer.playMedia: targetElement.play() rejected", e), e);
    }
  }
  setTargetElementTitle(e) {
    this.hasMediaElement && (this.targetElement.title = e);
  }
  resetDeferredPlay() {
    this.deferredPlay = void 0;
  }
  resetMediaElement() {
    M.trace("HTMLVideoPlayer.resetMediaElement()");
    const e = this.targetElement;
    if (!e || this.isElementCleaned()) {
      M.debug("No HTMLMediaElement to reset");
      return;
    }
    (M.debug("Resetting HTMLMediaElement", e),
      (e.currentTime = 0),
      e.removeAttribute("src"),
      e.removeAttribute("title"),
      e.load());
  }
  isElementCleaned() {
    const e = this.targetElement;
    return e ? e.currentTime === 0 && e.src === "" && e.title === "" : !0;
  }
  finishPlaybackSequence() {
    M.debug("HTMLVideoPlayer.finishPlaybackSequence", this.deferredPlay);
    const e = this.deferredPlay?.resolve(void 0);
    return ((this.deferredPlay = void 0), e);
  }
  startPlaybackSequence() {
    return (
      M.debug("HTMLVideoPlayer.startPlaybackSequence", this.deferredPlay),
      this.deferredPlay && (M.warn("Previous playback sequence not cleared"), this.finishPlaybackSequence()),
      (this.deferredPlay = Tr()),
      this.deferredPlay.promise
    );
  }
  async initializeMediaElement() {
    const e = this.containerElement;
    if (!e) throw new y("mk-247", y.Reason.CONFIGURATION_ERROR, "No container element found");
    const t = Nl();
    ((t.autoplay = !1),
      (t.controls = !1),
      (t.playsInline = !0),
      (t.id = "apple-music-video-player"),
      (this.mediaElement = t),
      e.appendChild(t),
      M.debug("initializedMediaElement", t));
  }
  ensureMediaElementInContainer() {
    const e = this.containerElement;
    if (!e) {
      M.warn("HTMLVideoPlayer.ensureMediaElementInContainer: no container element");
      return;
    }
    const t = this.mediaElement;
    !t || t.parentNode === e || (M.debug("Moving the video element to the current container", e), e.appendChild(t));
  }
  onPresentationModeChange(e) {
    let t;
    switch (e.type) {
      case "enterpictureinpicture": {
        t = ae.pictureinpicture;
        break;
      }
      case "leavepictureinpicture": {
        t = ae.inline;
        break;
      }
      default: {
        const { webkitPresentationMode: r } = this.targetElement;
        t = r === co ? ae.pictureinpicture : ae.inline;
      }
    }
    this.dispatcher.publish(f.presentationModeDidChange, { mode: t });
  }
  toString() {
    return `<${this.playerName} id="${this.id}" isInitialized=${this.isInitialized} isDestroyed=${this.isDestroyed} />`;
  }
}
Cn([T()], Dr.prototype, "onPlaybackError");
Cn([ct(250)], Dr.prototype, "seekToTime");
Cn([T()], Dr.prototype, "onPresentationModeChange");
let lc = "playback/Unknown-0.0.0";
function Em(i) {
  return i
    .toLowerCase()
    .replace(/[-_]+/g, " ")
    .replace(/[^\w\s]/g, "")
    .replace(/\b./g, (e) => e.toUpperCase())
    .replace(/\s/g, "");
}
function km(i) {
  const e = i?.name !== void 0 && i.name !== "" ? Em(i.name) : "Unknown",
    t = i?.build ?? i?.version ?? "0.0.0";
  lc = `playback/${e}-${t}`;
}
function cc() {
  return lc;
}
var Sm = ((i) => ((i.REPEAT = "REPEAT"), (i.SHUFFLE = "SHUFFLE"), (i.AUTOPLAY = "AUTOPLAY"), i))(Sm || {}),
  Ke = ((i) => (
    (i[(i.PREVIEW_ONLY = 0)] = "PREVIEW_ONLY"),
    (i[(i.MIXED_CONTENT = 1)] = "MIXED_CONTENT"),
    (i[(i.FULL_PLAYBACK_ONLY = 2)] = "FULL_PLAYBACK_ONLY"),
    (i[(i.SHAREPLAY_PARTICIPANT = 3)] = "SHAREPLAY_PARTICIPANT"),
    i
  ))(Ke || {});
const Pm = "capabilitiesChanged",
  Im = "musickitconfigured",
  wm = "autoplayEnabledDidChange",
  Am = "musickitloaded",
  Rm = "mediaSkipAvailable",
  Cm = "mediaRollEntered",
  Dm = "mediaUpNext",
  Om = "needsGDPRDidChange",
  Mm = "queueIsReady",
  Lm = "queueItemsDidChange",
  Nm = "queueItemForStartPosition",
  Um = "queuePositionDidChange",
  xm = "shuffleModeDidChange",
  Fm = "repeatModeDidChange",
  Km = "musickitwebcomponentsloaded",
  k = {
    configured: Im,
    loaded: Am,
    audioTrackAdded: f.audioTrackAdded,
    audioTrackChanged: f.audioTrackChanged,
    audioTrackRemoved: f.audioTrackRemoved,
    authorizationStatusDidChange: qe.authorizationStatusDidChange,
    authorizationStatusWillChange: qe.authorizationStatusWillChange,
    bufferedProgressDidChange: f.bufferedProgressDidChange,
    capabilitiesChanged: Pm,
    autoplayEnabledDidChange: wm,
    drmUnsupported: f.drmUnsupported,
    eligibleForSubscribeView: qe.eligibleForSubscribeView,
    forcedTextTrackChanged: f.forcedTextTrackChanged,
    hlsDaterangeUpdated: f.hlsDaterangeUpdated,
    mediaCanPlay: f.mediaCanPlay,
    mediaElementCreated: f.mediaElementCreated,
    mediaItemStateDidChange: Ds.mediaItemStateDidChange,
    mediaItemStateWillChange: Ds.mediaItemStateWillChange,
    mediaPlaybackError: f.mediaPlaybackError,
    mediaSkipAvailable: Rm,
    mediaRollEntered: Cm,
    mediaUpNext: Dm,
    metadataDidChange: f.metadataDidChange,
    authReflectionDidComplete: qe.authReflectionDidComplete,
    needsGDPRDidChange: Om,
    nowPlayingItemDidChange: f.nowPlayingItemDidChange,
    nowPlayingItemWillChange: f.nowPlayingItemWillChange,
    playInitiated: "playInitiated",
    playbackBitrateDidChange: f.playbackBitrateDidChange,
    playbackDurationDidChange: f.playbackDurationDidChange,
    playbackProgressDidChange: f.playbackProgressDidChange,
    playbackRateDidChange: f.playbackRateDidChange,
    playbackStateDidChange: f.playbackStateDidChange,
    playbackStateWillChange: f.playbackStateWillChange,
    playbackTargetAvailableDidChange: f.playbackTargetAvailableDidChange,
    playbackTargetIsWirelessDidChange: f.playbackTargetIsWirelessDidChange,
    playbackTimeDidChange: f.playbackTimeDidChange,
    playbackVolumeDidChange: f.playbackVolumeDidChange,
    playerTypeDidChange: f.playerTypeDidChange,
    presentationModeDidChange: f.presentationModeDidChange,
    primaryPlayerDidChange: f.primaryPlayerDidChange,
    queueIsReady: Mm,
    queueItemsDidChange: Lm,
    queueItemForStartPosition: Nm,
    queuePositionDidChange: Um,
    shuffleModeDidChange: xm,
    repeatModeDidChange: Fm,
    storefrontCountryCodeDidChange: qe.storefrontCountryCodeDidChange,
    storefrontIdentifierDidChange: qe.storefrontIdentifierDidChange,
    textTrackAdded: f.textTrackAdded,
    textTrackChanged: f.textTrackChanged,
    textTrackRemoved: f.textTrackRemoved,
    timedMetadataDidChange: f.timedMetadataDidChange,
    userTokenDidChange: qe.userTokenDidChange,
    videoTrackAdded: f.videoTrackAdded,
    videoTrackChanged: f.videoTrackChanged,
    videoTrackRemoved: f.videoTrackRemoved,
    webComponentsLoaded: Km,
  },
  KT = {
    playbackStateChanged: "sharePlay.playbackStateChanged",
    volumeChanged: "sharePlay.volumeChanged",
    nextItem: "sharePlay.nextItem",
    previousItem: "sharePlay.previousItem",
    shuffleModeChanged: "sharePlay.shuffleModeChanged",
    repeatModeChanged: "sharePlay.repeatModeChanged",
    autoPlayChanged: "sharePlay.autoPlayChanged",
    progressChanged: "sharePlay.progressChanged",
    mediaStateUpdate: "sharePlay.mediaStateUpdate",
  };
function Bm(i) {
  const e = parseInt(i.hlsMetadata["skip.count"], 10),
    t = [];
  if (isNaN(e) || e === 0) return t;
  for (let r = 0; r < e; r++) {
    const s = {
      start: parseFloat(i.hlsMetadata[`skip.${r}.start`]),
      duration: parseFloat(i.hlsMetadata[`skip.${r}.duration`]),
      target: parseFloat(i.hlsMetadata[`skip.${r}.target`]),
      label: i.hlsMetadata[`skip.${r}.label`],
    };
    (i.hlsMetadata[`skip.${r}.promo.enabled`] !== void 0 &&
      (s.promo = {
        enabled: i.hlsMetadata[`skip.${r}.promo.enabled`] === "true",
        image: i.hlsMetadata[`skip.${r}.promo.image`],
        "image-height": parseInt(i.hlsMetadata[`skip.${r}.promo.image-height`], 10),
        "image-width": parseInt(i.hlsMetadata[`skip.${r}.promo.image-width`], 10),
        genre: i.hlsMetadata[`skip.${r}.promo.genre`],
        "release-year": parseInt(i.hlsMetadata[`skip.${r}.promo.release-year`], 10),
        "rating-display-name": i.hlsMetadata[`skip.${r}.promo.rating-display-name`],
        "rating-system": i.hlsMetadata[`skip.${r}.promo.rating-system`],
        "canonical-id": i.hlsMetadata[`skip.${r}.promo.canonical-id`],
        title: i.hlsMetadata[`skip.${r}.promo.title`],
        "rating-tag": i.hlsMetadata[`skip.${r}.promo.rating-tag`],
        "rating-rank": i.hlsMetadata[`skip.${r}.promo.rating-rank`],
        "up-next": {
          "is-added": i.hlsMetadata[`skip.${r}.promo.up-next.is-added`] === "true",
          "add-label": i.hlsMetadata[`skip.${r}.promo.up-next.add-label`],
          "added-label": i.hlsMetadata[`skip.${r}.promo.up-next.added-label`],
        },
        runtime: parseInt(i.hlsMetadata[`skip.${r}.promo.runtime`], 10),
      }),
      t.push(s));
  }
  return t;
}
function Ks(i, e = ["pre-roll", "mid-roll", "post-roll"]) {
  if (i.hlsMetadata === void 0) return [];
  const t = [];
  return (
    e.forEach((r) => {
      const s = parseInt(i.hlsMetadata[`${r}.count`], 10);
      if (!isNaN(s))
        for (let n = 0; n < s; n++) {
          const a = `${r}.${n}`,
            o = {
              index: n,
              type: r,
              skippable: i.hlsMetadata[`${a}.skippable`] === "true",
              "adam-id": i.hlsMetadata[`${a}.adam-id`],
              start: Math.round(parseFloat(i.hlsMetadata[`${a}.start`])),
              duration: Math.round(parseFloat(i.hlsMetadata[`${a}.duration`])),
            },
            l = `${a}.dynamic-slot.data-set-id`;
          (i.hlsMetadata[l] !== void 0 && (o["dynamic-id"] = i.hlsMetadata[l]), t.push(o));
        }
    }),
    t
  );
}
const uo = (i, e) => i + e.duration;
function BT(i) {
  const e = Ks(i, ["pre-roll"]),
    t = Ks(i, ["post-roll"]),
    r = e.reduce(uo, 0),
    s = t.reduce(uo, 0),
    n = i.hlsMetadata["up-next.start"] ?? i.hlsMetadata["watched.time"] ?? i.hlsMetadata["feature.duration"],
    a = parseFloat(n),
    o = a - r;
  return { mainContentStarts: r, mainContentEnds: a, mainContentLength: o, totalContentLength: a + s };
}
var Vm = Object.defineProperty,
  Hm = Object.getOwnPropertyDescriptor,
  $m = (i, e, t, r) => {
    for (var s = Hm(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Vm(e, t, s), s);
  };
class Or {
  constructor(e, t, r, s, n = !1) {
    ((this.dispatcher = e), (this.callback = t), (this.start = r), (this.stop = s), (this.allowMultiple = n));
  }
  inWatchSpan = !1;
  startMonitor() {
    (this.dispatcher.unsubscribe(k.playbackTimeDidChange, this.handleTimeChange),
      this.dispatcher.subscribe(k.playbackTimeDidChange, this.handleTimeChange));
  }
  stopMonitor() {
    this.dispatcher.unsubscribe(k.playbackTimeDidChange, this.handleTimeChange);
  }
  async handleTimeChange(e, { currentPlaybackTime: t }) {
    if (!Number.isFinite(t) || t < this.start || t > this.stop) {
      this.inWatchSpan = !1;
      return;
    }
    this.inWatchSpan ||
      (this.allowMultiple || this.stopMonitor(), (this.inWatchSpan = !0), await this.callback(t, this));
  }
}
$m([T()], Or.prototype, "handleTimeChange");
var qm = Object.defineProperty,
  jm = Object.getOwnPropertyDescriptor,
  Wm = (i, e, t, r) => {
    for (var s = jm(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && qm(e, t, s), s);
  };
class Pi {
  isActive = !1;
  isMonitoring = !1;
  dispatcher;
  playbackController;
  watchers = [];
  constructor(e) {
    ((this.handlePlaybackThreshold = this.handlePlaybackThreshold.bind(this)),
      (this.playbackController = e.controller),
      (this.dispatcher = e.services.dispatcher),
      this.dispatcher.subscribe(k.nowPlayingItemDidChange, this.handleMediaItemChange));
  }
  activate() {
    ((this.isActive = !0), this.startMonitor());
  }
  deactivate() {
    ((this.isActive = !1), this.clearMonitor());
  }
  clearMonitor() {
    this.isMonitoring && (this.watchers.forEach((e) => e.stopMonitor()), (this.isMonitoring = !1));
  }
  shouldMonitor() {
    return this.isActive;
  }
  startMonitor() {
    this.shouldMonitor() && (this.watchers.forEach((e) => e.startMonitor()), (this.isMonitoring = !0));
  }
  handleMediaItemChange() {
    this.isActive && (this.clearMonitor(), this.shouldMonitor() && this.startMonitor());
  }
}
Wm([T()], Pi.prototype, "handleMediaItemChange");
class Gm extends Pi {
  rollMap = new Map();
  constructor(e) {
    super(e);
  }
  async handlePlaybackThreshold(e, t) {
    if (!this.rollMap.has(t)) return;
    const r = this.rollMap.get(t);
    (this.dispatcher.publish(k.mediaRollEntered, r), this.rollMap.delete(t));
  }
  shouldMonitor() {
    return super.shouldMonitor() ? this.getRollMetadata().length > 0 : !1;
  }
  startMonitor() {
    (this.setupWatchers(this.getRollMetadata()), super.startMonitor());
  }
  getRollMetadata() {
    const e = this.playbackController.nowPlayingItem;
    return e === void 0 ? [] : Ks(e, ["pre-roll", "post-roll"]);
  }
  setupWatchers(e) {
    const t = [];
    (e.forEach((r) => {
      const { start: s, duration: n } = r,
        a = new Or(this.dispatcher, this.handlePlaybackThreshold, s, s + n);
      (t.push(a), this.rollMap.set(a, r));
    }),
      (this.watchers = t));
  }
}
class Ym extends Pi {
  skipMap = new Map();
  constructor(e) {
    super(e);
  }
  async handlePlaybackThreshold(e, t) {
    if (!this.skipMap.has(t)) return;
    const r = this.skipMap.get(t);
    this.dispatcher.publish(k.mediaSkipAvailable, r);
  }
  shouldMonitor() {
    return super.shouldMonitor() ? this.getNowPlayingMetadata().length > 0 : !1;
  }
  startMonitor() {
    (this.setupWatchers(this.getNowPlayingMetadata()), super.startMonitor());
  }
  getNowPlayingMetadata() {
    const e = this.playbackController.nowPlayingItem;
    return e === void 0 ? [] : Bm(e);
  }
  setupWatchers(e) {
    const t = [];
    (e.forEach((r) => {
      const { start: s, target: n, duration: a, promo: o } = r,
        l = new Or(this.dispatcher, this.handlePlaybackThreshold, s, o ? n : s + a, !0);
      (t.push(l), this.skipMap.set(l, r));
    }),
      (this.watchers = t));
  }
}
const _ = new It("services"),
  VT = (i) => Math.min(Math.round(Dn(i)), Math.round(On(i))),
  ho = (i) => !isNaN(Dn(i)) && !isNaN(On(i)),
  Dn = (i) => parseFloat(i.hlsMetadata["up-next.start"]),
  On = (i) => parseFloat(i.hlsMetadata["watched.time"]),
  zm = async (i, e) => {
    if (!(!i.isUTS || !i.assetURL))
      try {
        const t = Si(i, e.playOptions),
          r = await e.manifestManager.fetchManifest(t);
        i.hlsMetadata = { ...i.hlsMetadata, ...Qm(r.content) };
      } catch (t) {
        _.error(t.message, t);
      }
  };
function Qm(i, e = {}) {
  const t = /^(?:#EXT-X-SESSION-DATA:?)DATA-ID="([^"]+)".+VALUE="([^"]+)".*$/,
    r = "com.apple.hls.",
    s = {};
  for (const n of i.split(`
`)) {
    const a = n.match(t);
    if (a) {
      let o = a[1];
      a[1].startsWith(r) && e.stripPrefix !== !1 && (o = a[1].slice(r.length));
      const l = a[2];
      s[o] = l;
    }
  }
  return s;
}
var Xm = Object.defineProperty,
  Jm = Object.getOwnPropertyDescriptor,
  Zm = (i, e, t, r) => {
    for (var s = Jm(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Xm(e, t, s), s);
  };
class uc extends Pi {
  constructor(e) {
    super(e);
  }
  async handlePlaybackThreshold() {
    this.dispatcher.publish(k.mediaUpNext);
  }
  shouldMonitor() {
    if (!super.shouldMonitor()) return !1;
    const e = this.playbackController.nowPlayingItem;
    return e !== void 0 && ho(e);
  }
  startMonitor() {
    (this.setupWatchers(), super.startMonitor());
  }
  setupWatchers() {
    const e = this.playbackController.nowPlayingItem;
    !e ||
      !ho(e) ||
      (this.watchers = [
        new Or(
          this.dispatcher,
          this.handlePlaybackThreshold,
          Math.round(this.getStartTime(e)),
          Number.POSITIVE_INFINITY,
        ),
      ]);
  }
  getStartTime(e) {
    const t = Dn(e);
    return isNaN(t) ? On(e) : t;
  }
}
Zm([T()], uc.prototype, "handlePlaybackThreshold");
const Tt = ke.register("mk-console-logging"),
  Ft = yn.register("mk-logging-levels"),
  dc = te.ERROR;
let lr = dc;
const L = new It("mk", { level: lr, handlers: { console: new Fh({ enabled: !1 }), external: new yl(() => {}) } });
function hc(i) {
  Ah(L, Rh(i));
}
function eg() {
  (L.setLevel(lr), wh(L, { includeRoot: !1 }));
}
function Bs(i) {
  L.handlers.console.enabled = i ?? !1;
}
function po(i) {
  lr = bt(i) ?? lr;
}
function tg() {
  return L.level !== dc;
}
function ig(i) {
  L.handlers.external = new yl(i);
}
function rg(i) {
  const e = {};
  i !== void 0 && (i = i.startsWith("mk/") ? i : "mk/" + i);
  const t = L.children;
  for (; t.length > 0;) {
    const r = t.shift();
    if (r === void 0) break;
    (i !== void 0 && !r.namespace.startsWith(i)) || ((e[r.namespace] = r.levelName), t.unshift(...r.children));
  }
  return e;
}
const li = {
  getLogger(i = "*") {
    return L.getByNamespace(i ?? "*");
  },
  setConsoleOutput(i) {
    i === !0
      ? (Tt.enable(), Bs(!0), L.info("Console output is enabled with level " + L.levelName))
      : (Tt.disable(), Bs(!1));
  },
  setLoggingLevels(i, e) {
    i.trim() !== "" ? (Ft.set(i), hc(i), li.setConsoleOutput(e ?? !0)) : li.clearLoggingLevels(e ?? !1);
  },
  clearLoggingLevels(i = !1) {
    (li.setConsoleOutput(i), Ft.clear(), eg());
  },
  listLoggers(i) {
    return rg(i);
  },
};
Tt.enabled && li.setConsoleOutput(Tt.enabled);
Ft.value !== void 0 && li.setLoggingLevels(Ft.value, Tt.enabled);
var Ie = ((i) => ((i[(i.none = 0)] = "none"), (i[(i.one = 1)] = "one"), (i[(i.all = 2)] = "all"), i))(Ie || {});
class sg {
  canSetRepeatMode = !1;
  get repeatMode() {
    return 0;
  }
  set repeatMode(e) {
    e !== this.repeatMode && _.warn("setting repeatMode is not supported in this playback method");
  }
}
class ng {
  canSetRepeatMode = !0;
  dispatcher;
  _repeatMode;
  constructor(e, t = 0) {
    ((this.dispatcher = e), (this._repeatMode = t));
  }
  get repeatMode() {
    return this._repeatMode;
  }
  set repeatMode(e) {
    !(e in Ie) ||
      e === this._repeatMode ||
      ((this._repeatMode = e), this.dispatcher.publish(k.repeatModeDidChange, this._repeatMode));
  }
}
const fo = sc(),
  q = {
    app: {},
    autoplay: { maxQueueSizeForAutoplay: 50, maxQueueSizeInRequest: 10, maxUpcomingTracksToMaintain: 10 },
    features: {
      xtrick: !0,
      isWeb: !0,
      bookmarking: !1,
      "seamless-audio-transitions": !0,
      "enhanced-hls": !1,
      "fetch-container-pages": !1,
    },
    urls: {
      hls: fo.hls,
      rtc: fo.rtc,
      mediaApi: "https://amp-api.music.apple.com/v1",
      webPlayback: `https://${ki("play")}/WebObjects/MZPlay.woa/wa/webPlayback`,
    },
  },
  yo = br.register("mk-offers-key-urls").get();
yo
  ? (q.urls.hlsOffersKeyUrls = yo)
  : (q.urls.hlsOffersKeyUrls = {
      "hls-key-cert-url": "https://s.mzstatic.com/skdtool_2021_certbundle.bin",
      "hls-key-server-url": "https://play.itunes.apple.com/WebObjects/MZPlay.woa/podcast/hls/license/streaming/start",
      "widevine-cert-url": "https://play.itunes.apple.com/WebObjects/MZPlay.woa/wa/widevineCert",
    });
let w;
function ag(i, e) {
  return ((w = new og(i, e)), w);
}
class og {
  precache;
  storekit;
  dispatcher;
  _apiStorefrontId;
  _defaultStorefrontCountryCode;
  _hasAuthorized = !1;
  _metricsClientId;
  _providedRequestUserToken = !1;
  constructor(e, t = {}) {
    const { dispatcher: r } = t.services ?? {};
    if (!r) throw new p(p.Reason.CONFIGURATION_ERROR, "No dispatcher configured for Store Service");
    ((this.dispatcher = r),
      "precache" in t && (this.precache = t.precache),
      t.storefrontId && (this.storefrontId = t.storefrontId),
      (this._defaultStorefrontCountryCode = t.storefrontCountryCode),
      ("affiliateToken" in t || "campaignToken" in t) &&
        (t.linkParameters = { ...(t.linkParameters || {}), at: t.affiliateToken, ct: t.campaignToken }),
      (this.storekit = new Tl(e, {
        apiBase: q.urls.mediaApi,
        authenticateMethod: q.features["legacy-authenticate-method"] ? "POST" : "GET",
        deeplink: t.linkParameters,
        disableAuthBridge: t.disableAuthBridge,
        iconURL: q.app.icon,
        meParameters: t.meParameters,
        persist: t.persist,
        realm: t.realm || ie.MUSIC,
        fetch: t?.services?.request?.fetch,
        disableLogoutURL: t.disableLogoutURL,
      })),
      this.storekit.addEventListener(k.authorizationStatusDidChange, (s) => {
        const { authorizationStatus: n } = s;
        this._hasAuthorized = [se.AUTHORIZED, se.RESTRICTED].includes(n);
      }));
  }
  get authorizationStatus() {
    return this.storekit.authorizationStatus;
  }
  get cid() {
    return this.storekit.cid;
  }
  get developerToken() {
    return this.storekit.developerToken;
  }
  get hasAuthorized() {
    return this._hasAuthorized;
  }
  get isAuthorized() {
    return this.storekit.hasAuthorized;
  }
  get isRestricted() {
    return this.storekit.authorizationStatus === se.RESTRICTED;
  }
  get isU13() {
    return this.storekit.isU13;
  }
  get metricsClientId() {
    return this._metricsClientId;
  }
  set metricsClientId(e) {
    this._metricsClientId = e;
  }
  get musicUserToken() {
    return this.storekit.userToken;
  }
  set musicUserToken(e) {
    this.storekit.userToken = e;
  }
  updateUserTokenFromStorage(e) {
    return this.storekit.updateUserTokenFromStorage(e);
  }
  set dynamicMusicUserToken(e) {
    this.storekit.dynamicUserToken = e;
  }
  get needsGDPR() {
    _.error("needsGDPR has been deprecated. Plesae migrate to shouldDisplayPrivacyLink()");
  }
  get realm() {
    return this.storekit.realm;
  }
  set requestUserToken(e) {
    ((this._providedRequestUserToken = !0), (this.storekit.requestUserToken = e));
  }
  get restrictedEnabled() {
    return this.storekit.restrictedEnabled;
  }
  set restrictedEnabled(e) {
    this.storekit.overrideRestrictEnabled(e);
  }
  get storefrontCountryCode() {
    return this.isAuthorized
      ? this.storekit.storefrontCountryCode
      : (this._defaultStorefrontCountryCode ?? this.storekit.storefrontCountryCode);
  }
  get storefrontId() {
    return this._apiStorefrontId || this.storekit.storefrontCountryCode;
  }
  set storefrontId(e) {
    (e && (e = e.toLowerCase()),
      e !== this._apiStorefrontId &&
        ((this._apiStorefrontId = e), this.dispatcher.publish(S.apiStorefrontChanged, { storefrontId: e })));
  }
  get subscribeURL() {
    return this.storekit.deeplinkURL({ p: "subscribe" });
  }
  get subscribeFamilyURL() {
    return this.storekit.deeplinkURL({ p: "subscribe-family" });
  }
  get subscribeIndividualURL() {
    return this.storekit.deeplinkURL({ p: "subscribe-individual" });
  }
  get subscribeStudentURL() {
    return this.storekit.deeplinkURL({ p: "subscribe-student" });
  }
  get userToken() {
    return this.musicUserToken;
  }
  async authorize() {
    if (this.storekit.userTokenIsValid) return this.storekit.userToken;
    let e;
    try {
      e = await this.storekit.requestUserToken();
    } catch {
      try {
        await this.unauthorize();
      } catch {}
      throw new p(p.Reason.AUTHORIZATION_ERROR, "Unauthorized");
    }
    if ((this._providedRequestUserToken && (this.storekit.userToken = e), this.storekit.userTokenIsValid))
      return (
        await this.storekit
          .requestStorefrontCountryCode()
          .catch(async (t) => (await this.unauthorize(), Promise.reject(t))),
        e
      );
  }
  async shouldDisplayPrivacyLink(e) {
    return this.storekit.shouldDisplayPrivacyLink(e);
  }
  async unauthorize() {
    return this.storekit.revokeUserToken();
  }
}
function lg(i) {
  return (i === void 0 && (i = w && w.storekit), i !== void 0 && i.hasAuthorized && i.userTokenIsValid);
}
async function cg(i) {
  return (i === void 0 && (i = w && w.storekit), i.hasMusicSubscription());
}
function ug(i) {
  const e = yd(
    {
      id: "metadata.itemId",
      type: "metadata.itemType",
      "attributes.contentRating": function () {
        if (i?.metadata?.isExplicit === 1) return El;
      },
      "attributes.playParams": function () {
        return i?.metadata?.isPlayable === 0 ? !1 : { id: i?.metadata?.itemId, kind: i?.metadata?.itemType };
      },
      "container.id": "metadata.containerId",
      "container.name": "metadata.containerName",
      "container.type": "metadata.containerType",
    },
    i,
  );
  return { attributes: {}, ...e };
}
const dg = { condition: () => !0, toOptions: (i, e, t) => [{ ...i, context: t }] },
  hg = (i) => i.type === "stations" && i.attributes?.isLive,
  pg = (i, e, t) => [
    { ...i, context: t, container: { attributes: i.attributes, id: i.id, type: i.type, name: t?.featureName } },
  ],
  fg = { condition: hg, toOptions: pg },
  yg = {
    condition: function (e) {
      return (
        e.type === "stations" &&
        e.attributes?.kind === "streaming" &&
        e.attributes?.streamingRadioSubType?.toLowerCase() === "episode" &&
        e.attributes?.isLive === !1
      );
    },
    toOptions: function (e, t, r) {
      return [
        {
          ...e,
          context: r,
          container: {
            attributes: e.attributes,
            id: e.id,
            type: e.type,
            name: r?.featureName,
            stationHash: e.attributes?.playParams?.stationHash,
          },
        },
      ];
    },
  },
  pc = (i) => (e) => !!e.relationships?.[i]?.data,
  Mn =
    (...i) =>
    ({ type: e }) =>
      i.includes(e),
  fc = (i) => {
    if (i === void 0 || i === "") return;
    const { prefix: e } = q;
    return e ? `${e}:${i}` : i;
  },
  mg = (i, e) => e ?? i?.container?.name ?? yt.SONG,
  gg = (i, e, t) => {
    const r = { id: i.id, ...e, name: fc(mg(i, t?.featureName)) };
    return [
      { relationships: i.relationships, attributes: i.attributes, id: i.id, type: i.type, container: r, context: t },
    ];
  },
  vg = { toOptions: gg, condition: Mn("songs", "library-songs", "music-videos", "library-music-videos") },
  bg = (i) => {
    if (i === void 0) return;
    const [e] = Object.keys(i);
    return i[e];
  },
  _g = (i) => {
    if (i === void 0) return;
    const e = Object.keys(i);
    return i[e[e.length - 1]];
  },
  Tg = ({ type: i, attributes: { assetTokens: e } }) => (i.includes("udio") ? bg(e) : _g(e)),
  Eg = {
    condition: Mn("uploaded-audios", "uploadedAudio", "uploaded-videos", "uploadedVideo"),
    toOptions: (i, e, t) => {
      const r = {
        ...i,
        context: t,
        attributes: {
          ...i.attributes,
          assetUrl: Tg(i),
          playParams: i?.attributes?.playParams ?? { id: i.id, kind: i.type },
        },
      };
      return (
        e !== void 0 && (r.container = e),
        t?.featureName !== void 0 && (r.container = { ...r.container, name: t?.featureName }),
        [r]
      );
    },
  },
  kg = {
    toOptions: function (i, e, t) {
      return i.relationships.episodes.data.map((r) => ({ ...r, context: t }));
    },
    condition: pc("episodes"),
    requiredRelationships: ["episodes"],
  };
function Sg(i = []) {
  return i.length === 0
    ? !1
    : i.filter(({ attributes: e }) => (e ? e.workName || e.movementName || e.movementCount || e.movementNumber : !1))
        .length > 0;
}
const Pg = (i, e) => {
    if (e) return e;
    const t = Sg(i.relationships.tracks.data);
    if (i.type === "albums" || i.type === "library-albums") return t ? yt.ALBUM_CLASSICAL : yt.ALBUM;
    if (i.type === "playlists" || i.type === "library-playlists") return t ? yt.PLAYLIST_CLASSICAL : yt.PLAYLIST;
  },
  Ig = (i, e, t) => {
    const r = { attributes: i.attributes, id: i.id, type: i.type, name: fc(Pg(i, t?.featureName)) };
    return i.relationships.tracks.data.map((s) => ({
      attributes: s.attributes,
      id: s.id,
      type: s.type,
      container: r,
      context: t,
    }));
  },
  wg = { toOptions: Ig, condition: pc("tracks"), requiredRelationships: ["tracks"] },
  Ag = {
    condition: Mn("music-movies"),
    toOptions: (i, e, t) => {
      const r = {
        ...i,
        context: t,
        attributes: {
          ...i.attributes,
          playParams: i?.attributes?.playParams ?? { id: i.id, kind: "musicMovie" },
          offers: void 0,
        },
      };
      return (
        e !== void 0 && (r.container = e),
        t?.featureName !== void 0 && (r.container = { ...r.container, name: t?.featureName }),
        [r]
      );
    },
  },
  yc = [wg, kg, vg, fg, yg, Eg, Ag],
  Vs = (i, e, t = {}) => (
    (e = e?.serialize?.().data ?? e),
    (yc.find((s) => s.condition(i, e, t)) ?? dg).toOptions(i, e, t).map((s) => new fi(s))
  ),
  Rg = yc.reduce((i, e) => {
    const t = e.requiredRelationships;
    return (t && i.push(...t), i);
  }, []),
  Cg = new Set(Rg),
  cr = (i, e) => Array.isArray(i) && (i.length === 0 || e(i[0])),
  mo = (i) => i && i.id !== void 0 && i.type !== void 0,
  Dg = (i) => i && i.id !== void 0,
  Og = (i) =>
    i &&
    i.contentId !== void 0 &&
    i.metadata !== void 0 &&
    i.metadata.itemId !== void 0 &&
    i.metadata.itemType !== void 0,
  Mg = (i) => i && i.items && Array.isArray(i.items),
  go = (i) => i && i.loaded,
  Lg = L.linkChild(new It("queue")),
  Ng = (i) => {
    if (!Mg(i) && !go(i)) return [];
    const e = go(i) ? xg(i) : Ug(i);
    return (e.forEach((t) => (t.context = { ...i.context, ...t.context })), e);
  },
  Ug = ({ items: i }) => (cr(i, Og) ? i.map((e) => new fi(ug(e))) : cr(i, Dg) ? i.map((e) => new fi(e)) : []),
  xg = (i) => {
    const e = [],
      { loaded: t, container: r, context: s } = i;
    return t === void 0
      ? []
      : cr(t, fa)
        ? (t.forEach((n) => {
            e.push(...vo(n, r, s));
          }),
          e)
        : cr(t, mo)
          ? (t.forEach((n) => {
              e.push(...Hs(n, r, s));
            }),
            e)
          : fa(t)
            ? vo(t, r, s)
            : mo(t)
              ? Hs(t, r, s)
              : [];
  },
  vo = (i, e, t = {}) => {
    const { data: r } = i.serialize(!0, void 0, { includeRelationships: Cg, allowFullDuplicateSerializations: !0 });
    return Hs(r, e, t);
  },
  Hs = (i, e, t = {}) => (Lg.trace("resourceToMediaItem()", i), Vs(i, e, t));
L.createChild("queue");
class mc {
  isAutoplay = !1;
  item;
  constructor(e, t) {
    ((this.item = e), (this.isAutoplay = t?.isAutoplay ?? !1));
  }
  restrict() {
    return this.item.restrict();
  }
}
function Mt(i, e) {
  return i.map((t) => new mc(t, e));
}
function Fe(i) {
  return i.map((e) => e.item);
}
const { queueItemsDidChange: Fg, queuePositionDidChange: bo } = k;
class gc {
  repeatable;
  hasAutoplayStation = !1;
  playbackMode = Ke.MIXED_CONTENT;
  _itemIDs = [];
  _queueItems = [];
  _isRestricted = !1;
  _nextPlayableItemIndex = -1;
  _position = -1;
  _dispatcher;
  constructor(e) {
    if (((this._dispatcher = e.services.dispatcher), (this.playbackMode = e.playbackMode), !e.descriptor)) return;
    const t = Ng(e.descriptor).filter((r) => $s(r, this.playbackMode));
    ((this._queueItems = Mt(t)),
      this._reindex(),
      e.descriptor.startWith !== void 0 && (this.position = this._getStartItemPosition(e.descriptor.startWith)));
  }
  get isEmpty() {
    return this.length === 0;
  }
  set isRestricted(e) {
    this._isRestricted = e;
    const t = this.currentItem?.id;
    this._isRestricted &&
      !this.isEmpty &&
      (this.removeQueueItems((r) => r.item.isExplicitItem),
      this.isEmpty &&
        this._dispatcher.publish(k.mediaPlaybackError, new p(p.Reason.CONTENT_RESTRICTED, "Content restricted")),
      t && (this.position = this._getStartItemPosition(t)));
  }
  get isRestricted() {
    return this._isRestricted;
  }
  get appendTargetIndex() {
    let e = this.length;
    const t = this._queueItems.findIndex((r) => r.isAutoplay);
    return (t !== -1 && this.position < t && (e = t), e);
  }
  get items() {
    return Fe(this._queueItems);
  }
  get autoplayItems() {
    return Fe(this._queueItems.filter((e) => e.isAutoplay));
  }
  get unplayedAutoplayItems() {
    return Fe(this._unplayedQueueItems.filter((e) => e.isAutoplay));
  }
  get userAddedItems() {
    return Fe(this._queueItems.filter((e) => !e.isAutoplay));
  }
  get unplayedUserItems() {
    return Fe(this._unplayedQueueItems.filter((e) => !e.isAutoplay));
  }
  get playableItems() {
    return Fe(this._queueItems.filter((e) => dt(e.item, this.playbackMode)));
  }
  get unplayedPlayableItems() {
    return Fe(this._unplayedQueueItems.filter((e) => dt(e.item, this.playbackMode)));
  }
  get length() {
    return this._queueItems.length;
  }
  get nextPlayableItem() {
    if (this.nextPlayableItemIndex !== -1) return this.item(this.nextPlayableItemIndex);
  }
  get nextPlayableItemIndex() {
    return ((this._nextPlayableItemIndex = this.findPlayableIndexForward()), this._nextPlayableItemIndex);
  }
  get position() {
    return this._position;
  }
  set position(e) {
    this._updatePosition(e);
  }
  get isInitiated() {
    return this.position >= 0;
  }
  get previousPlayableItem() {
    if (this.previousPlayableItemIndex !== -1) return this.item(this.previousPlayableItemIndex);
  }
  get previousPlayableItemIndex() {
    return this.findPlayableIndexBackward();
  }
  removeQueueItems(e) {
    for (let t = this.length - 1; t >= 0; t--) e(this.queueItem(t), t) && this.spliceQueueItems(t, 1);
  }
  indexForItem(e) {
    return (typeof e == "string" ? this._itemIDs : this.items).indexOf(e);
  }
  item(e) {
    return this.queueItem(e)?.item;
  }
  get currentItem() {
    return this.item(this.position);
  }
  queueItem(e) {
    return this._queueItems?.[e];
  }
  updateItems(e) {
    ((this._queueItems = Mt(e)), this._reindex(), this._dispatcher.publish(k.queueItemsDidChange, this.items));
  }
  get currentQueueItem() {
    return this.queueItem(this.position);
  }
  remove(e) {
    if ((cl("remove", { message: "The queue remove function has been deprecated" }), e === this.position))
      throw new p(p.Reason.INVALID_ARGUMENTS);
    this.splice(e, 1);
  }
  append(e = []) {
    return this.appendQueueItems(Mt(e));
  }
  appendQueueItems(e = []) {
    this.spliceQueueItems(this.appendTargetIndex, 0, e);
  }
  splice(e, t, r = []) {
    return Fe(this.spliceQueueItems(e, t, Mt(r)));
  }
  spliceQueueItems(e, t, r = [], s = !0) {
    r = r.filter((a) => $s(a?.item, this.playbackMode));
    const n = this._queueItems.splice(e, t, ...r);
    return (
      this._itemIDs.splice(e, t, ...r.map((a) => a.item.id)),
      s &&
        (this._dispatcher.publish(S.queueModified, { start: e, added: Fe(r), removed: Fe(n) }),
        this._dispatcher.publish(Fg, this.items)),
      n
    );
  }
  clearAfterCurrent() {
    if (this.position === -1) this.clear();
    else if (this.length > 0 && this.position + 1 < this.length) {
      const e = this.position + 1;
      this.splice(e, this.length);
    }
  }
  clear() {
    this.length > 0 && (this.splice(0, this.length), this.reset());
  }
  reset() {
    const e = this.position;
    ((this._position = -1), e >= 0 && this._dispatcher.publish(bo, { oldPosition: e, position: this.position }));
  }
  _isSameItems(e) {
    if (e.length !== this.length) return !1;
    const t = e.map((a) => a.id).sort(),
      r = [...this._itemIDs].sort();
    let s, n;
    try {
      ((s = JSON.stringify(t)), (n = JSON.stringify(r)));
    } catch {
      return !1;
    }
    return s === n;
  }
  _reindex() {
    this._queueItems && (this._itemIDs = this._queueItems.map((e) => e.item.id));
  }
  _updatePosition(e) {
    if (e === this._position) return;
    const t = this._position;
    this._position = e;
    const r = this.item(e);
    ((!r || !dt(r, this.playbackMode)) && (this._position = this.findPlayableIndexForward(e)),
      this._position !== t && this._dispatcher.publish(bo, { oldPosition: t, position: this._position }));
  }
  findPlayableIndexForward(e = this.position) {
    if (this.isEmpty || (this.isInitiated && !_o([0, this.position], e))) return -1;
    const t = this.repeatable?.repeatMode;
    if (e < this.length)
      for (let r = e + 1; r < this.length; r++) {
        const s = this.item(r);
        if (dt(s, this.playbackMode)) return r;
      }
    if (t === Ie.all)
      for (let r = 0; r <= e; r++) {
        const s = this.item(r);
        if (dt(s, this.playbackMode)) return r;
      }
    return -1;
  }
  findPlayableIndexBackward(e = this.position) {
    if (this.isEmpty || !_o([0, this.position], e)) return -1;
    const t = this.repeatable?.repeatMode;
    if (e > 0)
      for (let r = e - 1; r >= 0; r--) {
        const s = this.item(r);
        if (dt(s, this.playbackMode)) return r;
      }
    if (t === Ie.all)
      for (let r = this.length - 1; r >= e; r--) {
        const s = this.item(r);
        if (dt(s, this.playbackMode)) return r;
      }
    return -1;
  }
  get _unplayedQueueItems() {
    const e = this.position < 0 ? 0 : this.position;
    return this._queueItems.slice(e);
  }
  _getStartItemPosition(e) {
    if (e === void 0) return -1;
    if ((typeof e == "object" && "id" in e && (e = e.id), typeof e == "string")) return this.indexForItem(e);
    const t = parseInt(`${e}`, 10);
    return t >= 0 && t < this.length ? t : -1;
  }
}
function $s(i, e) {
  return i.isPlayable || (e !== Ke.FULL_PLAYBACK_ONLY && i.previewURL !== void 0);
}
function Kg(i) {
  return i.isRestricted;
}
function Bg(i) {
  return i.isUnavailable;
}
function dt(i, e) {
  return $s(i, e) && !Kg(i) && !Bg(i);
}
function _o(i, e) {
  return i[0] <= e && e <= i[1];
}
const Vg = { ...vh, ...I },
  Hg = ["EditorialVideoClip", "uploaded-videos", "uploadedVideo", "musicVideo"],
  To = async () => {},
  $g = (i) =>
    i?.isUTS || Hg.includes(i?.type)
      ? { FORWARD: 10, BACK: 10 }
      : i?.isAOD
        ? { FORWARD: 30, BACK: 30 }
        : { FORWARD: 30, BACK: 15 };
class vc {
  constructor(e) {
    this.mediaItemPlayback = e;
  }
  canSeek = !1;
  getSeekSeconds(e) {
    return { BACK: 0, FORWARD: 0 };
  }
  seekBackward(e, t = To) {
    _.warn("seekBackward is not supported in this playback method");
  }
  seekForward(e, t = To) {
    _.warn("seekForward is not supported in this playback method");
  }
  async seekToTime(e, t) {
    _.warn("seekToTime is not supported in this playback method");
  }
}
class bc {
  constructor(e, t) {
    ((this._dispatcher = e), (this.mediaItemPlayback = t));
  }
  canSeek = !0;
  getSeekSeconds(e) {
    return $g(e);
  }
  async seekBackward(e, t = this._seekToBeginning) {
    const r = this.mediaItemPlayback.nowPlayingItem;
    if (r === void 0) {
      _.warn("Cannot seekBackward when nowPlayingItem is not yet set.");
      return;
    }
    const s = this.mediaItemPlayback.currentPlaybackTime - this._resolveInterval(r, "BACK", e);
    if (s < 0) {
      await t.call(this);
      return;
    }
    await this.seekToTime(s, je.Interval);
  }
  async seekForward(e, t = this._seekToEnd) {
    const r = this.mediaItemPlayback.nowPlayingItem;
    if (r === void 0) {
      _.warn("Cannot seekForward when nowPlayingItem is not yet set.");
      return;
    }
    const s = this.mediaItemPlayback.currentPlaybackTime + this._resolveInterval(r, "FORWARD", e);
    if (s > this.mediaItemPlayback.currentPlaybackDuration) {
      await t.call(this);
      return;
    }
    await this.seekToTime(s, je.Interval);
  }
  async seekToTime(e, t = je.Manual) {
    if (this.mediaItemPlayback.nowPlayingItem === void 0) {
      _.warn("Cannot seekToTime when nowPlayingItem is not yet set.");
      return;
    }
    const r = this.mediaItemPlayback.nowPlayingItem,
      s = this.mediaItemPlayback.currentPlaybackTime,
      n = this.mediaItemPlayback.currentPlayingDate,
      a = Math.min(Math.max(0, e), this.mediaItemPlayback.currentPlaybackDuration);
    let o;
    if (r.isLinearStream && n !== void 0) {
      const l = (a - s) * 1e3;
      o = new Date(n.getTime() + l);
    }
    (await this.mediaItemPlayback.seekToTime(a, t),
      this._dispatcher.publish(S.playbackSeek, {
        item: r,
        startPosition: s,
        position: a,
        playingDate: o,
        startPlayingDate: n,
        seekReasonType: t,
      }));
  }
  _resolveInterval(e, t, r) {
    return r == null
      ? this.getSeekSeconds(e)[t]
      : !Number.isFinite(r) || r <= 0
        ? (_.warn(`Ignoring invalid seek interval ${r}, using the default for this item.`), this.getSeekSeconds(e)[t])
        : r;
  }
  async _seekToBeginning() {
    await this.seekToTime(0, je.Interval);
  }
  async _seekToEnd() {
    await this.seekToTime(this.mediaItemPlayback.currentPlaybackDuration, je.Interval);
  }
}
const qg = (i) => {
  const e = [...i],
    { length: t } = e;
  for (let r = 0; r < t; ++r) {
    const s = r + Math.floor(Math.random() * (t - r)),
      n = e[s];
    ((e[s] = e[r]), (e[r] = n));
  }
  return e;
};
var jg = Object.defineProperty,
  Wg = Object.getOwnPropertyDescriptor,
  Gg = (i, e, t, r) => {
    for (var s = Wg(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && jg(e, t, s), s);
  },
  Ln = ((i) => ((i[(i.off = 0)] = "off"), (i[(i.songs = 1)] = "songs"), i))(Ln || {});
const ss = "Shuffling is not supported in this playback method.";
class Yg {
  canSetShuffleMode = !1;
  queue;
  set shuffle(e) {
    _.warn(ss);
  }
  get shuffleMode() {
    return 0;
  }
  set shuffleMode(e) {
    _.warn(ss);
  }
  checkAndReshuffle(e) {
    _.warn(ss);
  }
}
class _c {
  constructor(e, { dispatcher: t }) {
    ((this.controller = e),
      (this.dispatcher = t),
      this.dispatcher.subscribe(S.queueModified, this.queueModifiedHandler),
      (this._queue = e.queue));
  }
  canSetShuffleMode = !0;
  dispatcher;
  mode = 0;
  _queue;
  _unshuffledIDs = [];
  _isSpliceFromShuffle = !1;
  get queue() {
    return this._queue;
  }
  set queue(e) {
    ((this._queue = e), (this._unshuffledIDs = e.userAddedItems.map((t) => t.id)), this.checkAndReshuffle(!1));
  }
  queueModifiedHandler(e, t) {
    if (this._isSpliceFromShuffle) {
      this._isSpliceFromShuffle = !1;
      return;
    }
    const { start: r, added: s, removed: n } = t;
    if (n.length > 0) {
      const a = n.map((o) => o.id);
      this._unshuffledIDs = this._unshuffledIDs.filter((o) => !a.includes(o));
    }
    s.length > 0 && this._unshuffledIDs.splice(r, 0, ...s.map((a) => a.id));
  }
  set shuffle(e) {
    this.shuffleMode = e ? 1 : 0;
  }
  get shuffleMode() {
    return this.mode;
  }
  set shuffleMode(e) {
    e === this.shuffleMode ||
      !(e in Ln) ||
      (_.debug(`mk: set shuffleMode from ${this.shuffleMode} to ${e}`),
      (this.mode = e),
      this.mode === 1 ? this.shuffleQueue() : this.unshuffleQueue(),
      this.controller.nowPlayingItem &&
        (this._queue.position = this._queue.indexForItem(this.controller.nowPlayingItem.id)),
      this.dispatcher.publish(k.shuffleModeDidChange, this.shuffleMode));
  }
  checkAndReshuffle(e = !1) {
    this.shuffleMode === 1 && this.shuffleQueue(e);
  }
  shuffleQueue(e = !0) {
    const { userAddedItems: t } = this._queue;
    if (t.length <= 1) return t;
    const r = t.slice(0),
      s = this._queue.position > -1 ? r.splice(this._queue.position, 1) : [];
    let n = [];
    do n = qg(r);
    while (r.length > 1 && on(n, r));
    const a = [...s, ...n];
    ((this._isSpliceFromShuffle = !0), this._queue.spliceQueueItems(0, a.length, Mt(a), e));
  }
  unshuffleQueue(e = !0) {
    let t = [];
    const r = this._unshuffledIDs.reduce((l, c, h) => ((l[c] = h), l), {}),
      s = [];
    let n = 0;
    const a = this._queue.item(this._queue.position);
    (this._queue.userAddedItems.forEach((l) => {
      const c = r[l.id];
      (c === void 0 && s.push(l), (t[c] = l), l.id === a?.id && (n = c));
    }),
      (t = t.filter(Boolean)));
    const o = t.concat(s);
    ((this._isSpliceFromShuffle = !0), this._queue.spliceQueueItems(0, o.length, Mt(o), e), (this._queue.position = n));
  }
}
Gg([T()], _c.prototype, "queueModifiedHandler");
var zg = Object.defineProperty,
  Qg = Object.getOwnPropertyDescriptor,
  Xg = (i, e, t, r) => {
    for (var s = Qg(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && zg(e, t, s), s);
  },
  nt = ((i) => ((i.continuous = "continuous"), (i.serial = "serial"), i))(nt || {});
const { queueItemsDidChange: Jg } = k;
class Nn {
  _continuous;
  _context = {};
  _autoplayEnabled;
  _queue;
  _storekit;
  _repeatable;
  _shuffler;
  _seekable;
  services;
  _rollMonitor;
  _skipIntro;
  _upNext;
  _playbackMode;
  _isActive = !1;
  get isActive() {
    return this._isActive;
  }
  _isDestroyed = !1;
  get isDestroyed() {
    return this._isDestroyed;
  }
  constructor(e) {
    ((this.onPlaybackStateDidChange = this.onPlaybackStateDidChange.bind(this)),
      (this._autoplayEnabled = e?.autoplayEnabled ?? !1),
      (this._continuous = !1),
      (this.services = e.services),
      (this.storekit = this.services.store.storekit),
      (this._skipIntro = new Ym({ controller: this, services: e.services })),
      (this._upNext = new uc({ controller: this, services: e.services })),
      (this._rollMonitor = new Gm({ controller: this, services: e.services })),
      (this._shuffler = new Yg()),
      (this._seekable = new vc(this._mediaItemPlayback)),
      (this._repeatable = new sg()),
      this._dispatcher.subscribe(k.autoplayEnabledDidChange, this.updateAutoplay),
      (this._playbackMode = e.playbackMode));
  }
  updateAutoplay(e, t) {
    this.autoplayEnabled = t;
  }
  constructContext(e, t) {
    let r = e?.context;
    return (
      e?.featureName !== void 0 &&
        r?.featureName === void 0 &&
        (_.warn("featureName is deprecated, pass it inside context"), r || (r = {}), (r.featureName = e.featureName)),
      r ?? t ?? {}
    );
  }
  get context() {
    return this._context;
  }
  get shuffler() {
    return this._shuffler;
  }
  get continuous() {
    return this._continuous || this.hasAuthorization;
  }
  set continuous(e) {
    this._continuous = e;
  }
  get autoplayEnabled() {
    return this._autoplayEnabled;
  }
  set autoplayEnabled(e) {
    this._autoplayEnabled = e;
  }
  get previewOnly() {
    return this._mediaItemPlayback.previewOnly;
  }
  get _dispatcher() {
    return this.services.dispatcher;
  }
  get hasAuthorization() {
    return lg(this.storekit);
  }
  get isPlaying() {
    return this._mediaItemPlayback.isPlaying;
  }
  get isPrimaryPlayer() {
    return this._mediaItemPlayback.isPrimaryPlayer;
  }
  set isPrimaryPlayer(e) {
    this._mediaItemPlayback.isPrimaryPlayer = e;
  }
  get isReady() {
    return this._mediaItemPlayback.isReady;
  }
  get _mediaItemPlayback() {
    return this.services.mediaItemPlayback;
  }
  get nowPlayingItem() {
    return this._mediaItemPlayback.nowPlayingItem;
  }
  get nowPlayingItemIndex() {
    return this.queue ? this.queue.position : -1;
  }
  get playbackMode() {
    return this._playbackMode;
  }
  set playbackMode(e) {
    ((this._playbackMode = e), this.queue && (this.queue.playbackMode = e));
  }
  get queue() {
    return this._queue;
  }
  set queue(e) {
    this.setQueue(e);
  }
  get repeatMode() {
    return this._repeatable.repeatMode;
  }
  set repeatMode(e) {
    this._repeatable.repeatMode = e;
  }
  get seekSeconds() {
    const { nowPlayingItem: e } = this;
    if (e !== void 0) return this._seekable.getSeekSeconds(e);
  }
  set shuffle(e) {
    this._shuffler.shuffle = e;
  }
  get shuffleMode() {
    return this._shuffler.shuffleMode;
  }
  set shuffleMode(e) {
    this._shuffler.shuffleMode = e;
  }
  get storekit() {
    return this._storekit;
  }
  set storekit(e) {
    e &&
      (e.addEventListener(
        qe.authorizationStatusWillChange,
        async ({ authorizationStatus: t, newAuthorizationStatus: r }) => {
          t > se.DENIED && r < se.RESTRICTED
            ? await this.stop({ endReasonType: I.PLAYBACK_SUSPENDED, userInitiated: !1 })
            : await this.stop({ userInitiated: !1 });
        },
      ),
      (this._storekit = e));
  }
  async changeToMediaAtIndex(e = 0) {
    await this.stop();
    const t = this.queue.item(e)?.id,
      r = this._mediaItemPlayback?.playOptions?.get(t);
    let s = r?.startTime || 0;
    this._dispatcher.publish(k.playInitiated, {
      item: this.queue.item(e),
      timestamp: r?.meta?.initiatedTimestamp ?? Date.now(),
    });
    const n = await this._changeToMediaAtIndex(e, { userInitiated: !0 });
    n &&
      (n.id !== t && (s = 0),
      this._dispatcher.publish(S.playbackPlay, {
        item: n,
        position: s,
        playingDate: this._mediaItemPlayback.currentPlayingDate,
        userInitiated: !0,
      }));
  }
  async changeToMediaItem(e) {
    const t = this.queue.indexForItem(e);
    return t === -1 ? Promise.reject(new p(p.Reason.MEDIA_DESCRIPTOR)) : this.changeToMediaAtIndex(t);
  }
  async activate() {
    (_.debug("PlaybackController.activate()"),
      (this._isActive = !0),
      this._dispatcher.unsubscribe(k.playbackStateDidChange, this.onPlaybackStateDidChange),
      this._dispatcher.subscribe(k.playbackStateDidChange, this.onPlaybackStateDidChange),
      this._skipIntro.activate(),
      this._upNext.activate(),
      this._rollMonitor.activate());
  }
  async deactivate() {
    (_.debug("PlaybackController.deactivate()"),
      (this._isActive = !1),
      await this.stop(),
      this._dispatcher.unsubscribe(k.playbackStateDidChange, this.onPlaybackStateDidChange),
      this._skipIntro.deactivate(),
      this._upNext.deactivate(),
      this._rollMonitor.deactivate());
  }
  async destroy() {
    ((this._isDestroyed = !0),
      await this.deactivate(),
      this._dispatcher.unsubscribe(k.autoplayEnabledDidChange, this.updateAutoplay));
  }
  async pause(e) {
    return this._mediaItemPlayback.pause(e);
  }
  async play() {
    if (this.nowPlayingItem) return this._mediaItemPlayback.play();
    if (!this._queue || this._queue.isEmpty) return;
    if (this.nowPlayingItemIndex >= 0) return this.changeToMediaAtIndex(this.nowPlayingItemIndex);
    const { queue: e } = this;
    if (e.nextPlayableItemIndex !== -1) return this.changeToMediaAtIndex(e.nextPlayableItemIndex);
  }
  async playSingleMediaItem(e, t) {
    (e.isUTS && (await zm(e, { manifestManager: this.services.manifest, playOptions: t })),
      this._dispatcher.publish(k.queueItemsDidChange, [e]));
    const r = await this._mediaItemPlayback.startMediaItemPlayback(e, !0);
    if (r) {
      const s = {
        item: r,
        position: this._mediaItemPlayback.currentPlaybackTime ?? 0,
        playingDate: this._mediaItemPlayback.currentPlayingDate,
        userInitiated: !0,
      };
      (_.debug("playSingleMediaItem: Dispatching DispatchTypes.playbackPlay event", s),
        this._dispatcher.publish(S.playbackPlay, s));
    }
  }
  async onPlaybackStateDidChange(e, t) {
    t.state === E.ended &&
      (this.continuous || this.repeatMode === Ie.one) &&
      (_.debug("controller detected track ended event, moving to next item."),
      this._dispatcher.publish(S.applicationActivityIntent, {
        endReasonType: I.TRACK_SKIPPED_FORWARDS,
        userInitiated: !1,
      }),
      await this._next());
  }
  async preload() {
    return this._mediaItemPlayback.preload();
  }
  showPlaybackTargetPicker() {
    this._mediaItemPlayback.showPlaybackTargetPicker();
  }
  async seekBackward(e) {
    return this._seekable.seekBackward(e);
  }
  async seekForward(e) {
    return this._seekable.seekForward(e, this.skipToNextItem.bind(this));
  }
  async skipToNextItem() {
    return this._next({ userInitiated: !0 });
  }
  async skipToPreviousItem() {
    return this._previous({ userInitiated: !0 });
  }
  getNewSeeker() {
    return this._mediaItemPlayback.getNewSeeker();
  }
  async seekToTime(e, t) {
    await this._seekable.seekToTime(e, t);
  }
  async replaceQueue(e, t) {
    if (
      (await this.extractGlobalValues(t),
      await this._mediaItemPlayback.stop(),
      t?.context !== void 0 && (this._context = t.context),
      this.setQueue(
        new gc({
          services: { dispatcher: this.services.dispatcher },
          descriptor: { loaded: e, context: this.context, startWith: t?.startWith ?? t?.startPosition },
          playbackMode: this.playbackMode,
        }),
      ),
      e.length === 0)
    )
      throw (
        _.warn("No items (0) are playable for new queue"),
        new p(p.Reason.CONTENT_UNAVAILABLE, "No playable items for queue")
      );
    if (
      (t?.shuffleMode !== void 0 && (this.shuffleMode = t.shuffleMode),
      t?.repeatMode !== void 0 && (this.repeatMode = t.repeatMode),
      hh(t?.startTime))
    ) {
      const r = this.queue.nextPlayableItem;
      r && this._mediaItemPlayback.playOptions.set(r.id, { startTime: t?.startTime });
    }
    return (
      this._dispatcher.publish("queue.created", this.queue),
      this._dispatcher.publish("queue.ready", this.queue),
      this._dispatcher.publish(k.queueIsReady, this.queue.items),
      this.queue
    );
  }
  async extractGlobalValues(e) {
    ((this._context = this.constructContext(e)),
      e?.featureName !== void 0 &&
        e.context &&
        (_.warn("featureName is deprecated, pass it inside context"), (e.context.featureName = e.featureName)));
  }
  async stop(e) {
    await this._mediaItemPlayback.stop(e);
  }
  async _changeToMediaAtIndex(e = 0, t = {}) {
    if (this.queue.isEmpty) return;
    this.queue.position = e;
    const r = this.queue.item(this.queue.position);
    if (!r) return;
    const s = await this._mediaItemPlayback.startMediaItemPlayback(r, t.userInitiated ?? !1);
    if (!s && r.state === x.unsupported) {
      await this.skipToNextItem();
      return;
    }
    return s;
  }
  async _next(e = {}) {
    if (this.queue.isEmpty) return;
    const { userInitiated: t = !1 } = e;
    if (this.repeatMode === Ie.one && this.queue.currentItem !== void 0) {
      (await this.stop({ userInitiated: t, ...e }), await this.play());
      return;
    } else
      !t &&
        e.seamlessAudioTransition &&
        (this._dispatcher.publish(S.playbackStop, { userInitiated: t, endReasonType: I.NATURAL_END_OF_TRACK, ...e }),
        (e = { userInitiated: e.userInitiated, seamlessAudioTransition: !0 }));
    return this._nextAtIndex(this.queue.nextPlayableItemIndex, e);
  }
  async _nextAtIndex(e, t = {}) {
    if (this.queue.isEmpty) return;
    const { _mediaItemPlayback: r } = this,
      s = t.userInitiated ?? !1,
      n = this.isPlaying,
      a = r.currentPlaybackTime,
      o = new Set();
    for (; e >= 0 && !o.has(e);) {
      let l;
      try {
        l = await this._changeToMediaAtIndex(e, { userInitiated: s });
      } catch (c) {
        if (!p.isReason(c, p.Reason.AGE_VERIFICATION_REQUIRED)) throw c;
        (_.debug("controller/index._next skipping age restricted item at", e),
          o.add(e),
          (e = this.queue.findPlayableIndexForward(e)));
        continue;
      }
      return (
        this._notifySkip(n, l, {
          userInitiated: s,
          seamlessAudioTransition: t.seamlessAudioTransition ?? !1,
          position: a,
          direction: I.TRACK_SKIPPED_FORWARDS,
        }),
        l
      );
    }
    (_.debug("controller/index._next no next item available, stopping playback"),
      await this.stop({ userInitiated: s, seamlessAudioTransition: t.seamlessAudioTransition }),
      (r.playbackState = E.completed));
  }
  async _previous(e = {}) {
    if (this.queue.isEmpty) return;
    const { userInitiated: t = !1 } = e;
    if (this.repeatMode === Ie.one && this.queue.currentItem !== void 0) {
      (await this.stop({ endReasonType: I.TRACK_SKIPPED_BACKWARDS, userInitiated: t }), await this.play());
      return;
    }
    const r = this.queue.previousPlayableItemIndex;
    if (t && this.repeatMode === Ie.none && this.nowPlayingItem !== void 0 && r === -1) {
      (await this.stop({ endReasonType: I.TRACK_SKIPPED_BACKWARDS, userInitiated: !0 }), await this.play());
      return;
    }
    if (r === -1) return;
    const s = this.isPlaying,
      n = this._mediaItemPlayback.currentPlaybackTime,
      a = await this._changeToMediaAtIndex(r, { userInitiated: t });
    return (
      this._notifySkip(s, a, {
        userInitiated: t,
        seamlessAudioTransition: !1,
        direction: I.TRACK_SKIPPED_BACKWARDS,
        position: n,
      }),
      a
    );
  }
  _notifySkip(e, t, r) {
    const { userInitiated: s, direction: n, position: a, seamlessAudioTransition: o = !1 } = r,
      l = this._dispatcher;
    o
      ? (_.debug("seamlessAudioTransition transition, PAF play"),
        l.publish(S.playbackPlay, { item: t, position: 0, endReasonType: I.NATURAL_END_OF_TRACK }))
      : e
        ? t
          ? l.publish(S.playbackSkip, { item: t, userInitiated: s, direction: n, position: a })
          : l.publish(S.playbackStop, { item: t, userInitiated: s, position: a })
        : t &&
          l.publish(S.playbackPlay, {
            item: t,
            playingDate: this._mediaItemPlayback.currentPlayingDate,
            position: 0,
            ...(s ? { endReasonType: I.MANUALLY_SELECTED_PLAYBACK_OF_A_DIFF_ITEM } : {}),
          });
  }
  setQueue(e) {
    return (
      _.trace("PlaybackController.prepareQueue()"),
      this.hasAuthorization && (e.isRestricted = this.storekit.restrictedEnabled || !1),
      (e.repeatable = this._repeatable),
      (this._queue = e),
      (this._shuffler.queue = this._queue),
      this._dispatcher.publish(Jg, e.items),
      e
    );
  }
}
Xg([T()], Nn.prototype, "updateAutoplay");
function Zg(i, e, t) {
  return (
    (e = e || i.height || 100),
    (t = t || i.width || 100),
    window.devicePixelRatio >= 1.5 && ((t *= 2), (e *= 2)),
    i.url.replace("{h}", `${e}`).replace("{w}", `${t}`).replace("{f}", "jpeg")
  );
}
var ev = Object.defineProperty,
  tv = Object.getOwnPropertyDescriptor,
  Tc = (i, e, t, r) => {
    for (var s = tv(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && ev(e, t, s), s);
  };
const Eo = Object.freeze({ endReasonType: I.PLAYBACK_SUSPENDED, userInitiated: !1 });
class Un {
  constructor(e, t) {
    ((this.capabilities = e),
      (this.dispatcher = t),
      this.session &&
        (this.dispatcher.subscribe(k.nowPlayingItemDidChange, this.onNowPlayingItemDidChange),
        this.dispatcher.subscribe(k.capabilitiesChanged, this.onCapabilitiesChanged),
        this._setMediaSessionHandlers()));
  }
  controller;
  session = navigator.mediaSession;
  onCapabilitiesChanged() {
    (this._resetHandlers(), this._setMediaSessionHandlers());
  }
  restoreHandlers() {
    this._setMediaSessionHandlers();
  }
  onNowPlayingItemDidChange(e, { item: t }) {
    this._setMediaSessionMetadata(t);
  }
  _setMediaSessionMetadata(e) {
    !this.session ||
      !("MediaMetadata" in window) ||
      !e ||
      (this.session.metadata = new window.MediaMetadata({
        title: e.title,
        artist: e.artistName ?? e.attributes?.showTitle,
        album: e.albumName,
        artwork: e.artwork
          ? [96, 128, 192, 256, 384, 512].map((t) => ({
              src: Zg(e.artwork, t, t),
              sizes: `${t}x${t}`,
              type: "image/jpeg",
            }))
          : [],
      }));
  }
  _setMediaSessionHandlers() {
    this.session &&
      (this._resetHandlers(),
      this.session.setActionHandler("play", () => this.controller?.play()),
      this.capabilities.canPause
        ? this.session.setActionHandler("pause", () => this.controller?.pause(Eo))
        : this.session.setActionHandler("pause", () => this.controller?.stop(Eo)),
      this.capabilities.canSeek &&
        (this.session.setActionHandler("seekforward", (e) => this.controller?.seekForward(e?.seekOffset)),
        this.session.setActionHandler("seekbackward", (e) => this.controller?.seekBackward(e?.seekOffset))),
      this.capabilities.canSkipToNextItem &&
        this.session.setActionHandler("nexttrack", () => this.controller?.skipToNextItem()),
      this.capabilities.canSkipToPreviousItem &&
        this.session.setActionHandler("previoustrack", () => this.controller?.skipToPreviousItem()));
  }
  _resetHandlers() {
    this.session &&
      (this.session.setActionHandler("play", void 0),
      this.session.setActionHandler("pause", void 0),
      this.session.setActionHandler("seekforward", void 0),
      this.session.setActionHandler("seekbackward", void 0),
      this.session.setActionHandler("nexttrack", void 0),
      this.session.setActionHandler("previoustrack", void 0));
  }
}
Tc([T()], Un.prototype, "onCapabilitiesChanged");
Tc([T()], Un.prototype, "onNowPlayingItemDidChange");
var G = ((i) => (
  (i[(i.PAUSE = 0)] = "PAUSE"),
  (i[(i.EDIT_QUEUE = 1)] = "EDIT_QUEUE"),
  (i[(i.SEEK = 2)] = "SEEK"),
  (i[(i.REPEAT = 3)] = "REPEAT"),
  (i[(i.SHUFFLE = 4)] = "SHUFFLE"),
  (i[(i.SKIP_NEXT = 5)] = "SKIP_NEXT"),
  (i[(i.SKIP_PREVIOUS = 6)] = "SKIP_PREVIOUS"),
  (i[(i.SKIP_TO_ITEM = 7)] = "SKIP_TO_ITEM"),
  (i[(i.AUTOPLAY = 8)] = "AUTOPLAY"),
  (i[(i.VOLUME = 9)] = "VOLUME"),
  i
))(G || {});
class iv {
  constructor(e) {
    ((this._dispatcher = e), (this._mediaSession = new Un(this, e)));
  }
  _checkCapability = (e) => e === 9;
  _mediaSession;
  set controller(e) {
    this._mediaSession.controller = e;
  }
  restoreMediaSession() {
    this._mediaSession.restoreHandlers();
  }
  updateChecker(e) {
    this._checkCapability !== e && ((this._checkCapability = e), this._dispatcher.publish(k.capabilitiesChanged));
  }
  get canEditPlaybackQueue() {
    return this._checkCapability(1);
  }
  get canPause() {
    return this._checkCapability(0);
  }
  get canSeek() {
    return this._checkCapability(2);
  }
  get canSetRepeatMode() {
    return this._checkCapability(3);
  }
  get canSetShuffleMode() {
    return this._checkCapability(4);
  }
  get canSkipToNextItem() {
    return this._checkCapability(5);
  }
  get canSkipToMediaItem() {
    return this._checkCapability(7);
  }
  get canSkipToPreviousItem() {
    return this._checkCapability(6);
  }
  get canAutoplay() {
    return this._checkCapability(8);
  }
  get canSetVolume() {
    return this._checkCapability(9);
  }
}
var rv = Object.defineProperty,
  sv = Object.getOwnPropertyDescriptor,
  Ec = (i, e, t, r) => {
    for (var s = sv(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && rv(e, t, s), s);
  };
class xn extends Nn {
  type = nt.continuous;
  controllerName = "ContinuousPlaybackController";
  _isLiveStation = !1;
  _isTracksStation = !1;
  station;
  constructor(e) {
    (super(e), (this._continuous = !0));
  }
  get continuous() {
    return !0;
  }
  set continuous(e) {
    if (e !== !0) throw new p(p.Reason.UNSUPPORTED_ERROR, "Continuous playback cannot be disabled for station queues.");
  }
  get isLive() {
    return this._isLiveStation;
  }
  set isLive(e) {
    e !== this._isLiveStation && ((this._isLiveStation = e), this._dispatcher.publish(k.capabilitiesChanged));
  }
  get isTracksStation() {
    return this._isTracksStation;
  }
  set isTracksStation(e) {
    e !== this._isTracksStation && ((this._isTracksStation = e), this._dispatcher.publish(k.capabilitiesChanged));
  }
  async changeToMediaItem(e) {
    _.warn("changeToMediaItem is not supported for this type of playback");
  }
  hasCapabilities(e) {
    switch (e) {
      case G.VOLUME:
        return !0;
      case G.PAUSE:
      case G.SKIP_NEXT:
      case G.SKIP_PREVIOUS:
      case G.SEEK:
        return !this.isLive;
      case G.SKIP_TO_ITEM:
      case G.AUTOPLAY:
      case G.EDIT_QUEUE:
      case G.SHUFFLE:
      case G.REPEAT:
      default:
        return !1;
    }
  }
  async pause(e) {
    if (this.isLive) {
      _.warn("pause is not supported for this type of playback");
      return;
    }
    return super.pause(e);
  }
  async skipToPreviousItem() {
    if (this.isLive) {
      _.warn("skipToPreviousItem is not supported for this type of playback");
      return;
    }
    return super.skipToPreviousItem();
  }
  async replaceQueue(e, t) {
    const r = e[0];
    if (r === void 0) throw new p(p.Reason.CONTENT_UNAVAILABLE, "No Queue item");
    if (!Ei(r)) throw new p(p.Reason.MEDIA_DESCRIPTOR, "Item is not a Radio Station");
    return (
      (this.station = r),
      (this.isLive = !!r?.isLiveRadioStation || !!r?.attributes?.isLive),
      (this.isTracksStation = el(r)),
      (this._context = { featureName: yt.STATION, ...t?.context }),
      (this._seekable = this.isLive
        ? new vc(this._mediaItemPlayback)
        : new bc(this._dispatcher, this._mediaItemPlayback)),
      this.isTracksStation
        ? (e = await this.loadNextTracks(this.station, { context: this.context }))
        : (e.length > 1 && _.warn(`Attempting to play multiple Live Radio Station items (${e.length})`), (e = [r])),
      super.replaceQueue(e, { context: this.context })
    );
  }
  async appendToQueue(e) {
    throw new p(p.Reason.UNSUPPORTED_ERROR, "Appending to the Queue is not supported for this type of playback");
  }
  async insertInQueue(e, t) {
    throw new p(p.Reason.UNSUPPORTED_ERROR, "Inserting into the Queue is not supported for this type of playback");
  }
  async prependToQueue(e, t) {
    throw new p(p.Reason.UNSUPPORTED_ERROR, "Prepending to the Queue is not supported for this type of playback");
  }
  async clearQueue() {
    throw new p(p.Reason.UNSUPPORTED_ERROR, "Clearing the Queue is not supported for this type of playback");
  }
  getNewSeeker() {
    return this.hasCapabilities(G.SEEK) ? super.getNewSeeker() : new Dp();
  }
  async skipToNextItem() {
    if (this.isLive) {
      _.warn("Method skipToNextItem is not supported for this type of playback");
      return;
    }
    return super.skipToNextItem();
  }
  async loadNextTracks(e, t) {
    if (t?.limit === 0) return (_.warn("Not loading next tracks, limit is set to zero (0)"), []);
    _.debug(`Loading tracks for station ${e.id}`);
    let r = await this.services.itemLoader.loadStationNextTracks(e.id, {
      container: t?.container ?? e,
      context: t?.context,
      limit: t?.limit,
    });
    if ((_.debug(`Loaded ${r.length} tracks for station ${e.id}`), r.length === 0))
      throw (
        _.warn("No track data is available for the current station", { stationId: this.station?.id }),
        new p(p.Reason.CONTENT_UNAVAILABLE, "No track data is available for the current station.")
      );
    return (typeof t?.limit == "number" && t.limit > 0 && (r = r.slice(0, t.limit)), r);
  }
  async queueNextTracks() {
    if (!this.isActive) {
      _.debug("Not loading next tracks, controller is not active");
      return;
    }
    if (this.station === void 0 || !this.isTracksStation) {
      _.debug("Not loading next tracks, not a tracks radio station");
      return;
    }
    if (this.queue.isEmpty) {
      _.debug("Not loading next tracks, queue is empty");
      return;
    }
    if (this.queue.nextPlayableItemIndex !== -1) {
      _.debug("Not loading next tracks, enough playable items in queue");
      return;
    }
    const e = await this.loadNextTracks(this.station, { context: this.context, limit: 1 });
    e.length > 0 && (_.debug(`Queueing ${e.length} ${e.length === 1 ? "track" : "tracks"}`), this.queue.append(e));
  }
  async activate() {
    (await super.activate(),
      this._dispatcher.subscribe(k.queuePositionDidChange, this.queueNextTracks),
      this.queueNextTracks());
  }
  async deactivate() {
    (await super.deactivate(), this._dispatcher.unsubscribe(k.queuePositionDidChange, this.queueNextTracks));
  }
}
Ec([T()], xn.prototype, "hasCapabilities");
Ec([T()], xn.prototype, "queueNextTracks");
var nv = Object.defineProperty,
  av = Object.getOwnPropertyDescriptor,
  kc = (i, e, t, r) => {
    for (var s = av(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && nv(e, t, s), s);
  };
class Fn {
  constructor(e, t, r) {
    ((this.dispatcher = e), (this.callback = t), (this.percentage = r));
  }
  threshold = -1;
  startMonitor() {
    (this.dispatcher.unsubscribe(k.playbackDurationDidChange, this.updateThreshold),
      this.dispatcher.unsubscribe(k.playbackTimeDidChange, this.handleTimeChange),
      this.dispatcher.subscribe(k.playbackDurationDidChange, this.updateThreshold),
      this.dispatcher.subscribe(k.playbackTimeDidChange, this.handleTimeChange));
  }
  stopMonitor() {
    (this.dispatcher.unsubscribe(k.playbackDurationDidChange, this.updateThreshold),
      this.dispatcher.unsubscribe(k.playbackTimeDidChange, this.handleTimeChange),
      (this.threshold = -1));
  }
  async handleTimeChange(e, { currentPlaybackDuration: t, currentPlaybackTime: r }) {
    (this.threshold < 0 && this.updateThreshold(e, { duration: t }),
      !(r < this.threshold) && (this.stopMonitor(), await this.callback(r, this)));
  }
  updateThreshold(e, { duration: t }) {
    this.threshold = t * this.percentage;
  }
}
kc([T()], Fn.prototype, "handleTimeChange");
kc([T()], Fn.prototype, "updateThreshold");
class ov extends Pi {
  isSeamlessAudioTransitionsEnabled = !1;
  constructor(e) {
    (super(e),
      (this.watchers = [new Fn(this.dispatcher, this.handlePlaybackThreshold, 0.3)]),
      (this.isSeamlessAudioTransitionsEnabled = q.features["seamless-audio-transitions"]));
  }
  async handlePlaybackThreshold() {
    await this.playbackController.prepareToPlayNextItem();
  }
  shouldMonitor() {
    if (!super.shouldMonitor() || !this.playbackController.hasAuthorization || this.playbackController.previewOnly)
      return !1;
    const e = this.getNextPlayableItem(),
      t = e !== void 0;
    return this.isSeamlessAudioTransitionsEnabled ? t : t && !e?.isPreparedToPlay;
  }
  getNextPlayableItem() {
    return this.playbackController.queue.nextPlayableItem;
  }
}
var lv = Object.defineProperty,
  cv = Object.getOwnPropertyDescriptor,
  Ii = (i, e, t, r) => {
    for (var s = cv(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && lv(e, t, s), s);
  };
class Yt extends Nn {
  type = nt.serial;
  controllerName = "SerialPlaybackController";
  _preloader;
  _isSeamlessAudioTransitionsEnabled;
  autoplayQueueSizeThreshold;
  autoplayUpcomingTracksLimit;
  maxTracksForAutoplayStation;
  _autoplayStation;
  loadingAutoplayStation = !1;
  loadingAutoplayTracks = !1;
  get autoplayStation() {
    return this._autoplayStation;
  }
  get autoplayStarted() {
    return this._autoplayStation !== void 0;
  }
  constructor(e) {
    (super(e),
      (this._queue = new gc(e)),
      (this._repeatable = new ng(this._dispatcher)),
      (this._seekable = new bc(this._dispatcher, this._mediaItemPlayback)),
      (this._shuffler = new _c(this, { dispatcher: this._dispatcher })),
      (this._isSeamlessAudioTransitionsEnabled = !!e?.bag?.features["seamless-audio-transitions"]),
      (this.autoplayQueueSizeThreshold = e?.bag?.autoplay?.maxQueueSizeForAutoplay ?? 50),
      (this.autoplayUpcomingTracksLimit = e?.bag?.autoplay?.maxUpcomingTracksToMaintain ?? 10),
      (this.maxTracksForAutoplayStation = e?.bag?.autoplay?.maxQueueSizeInRequest ?? 10));
    const t = { controller: this, services: e.services };
    this._preloader = new ov(t);
  }
  get autoplayEnabled() {
    return this._autoplayEnabled;
  }
  set autoplayEnabled(e) {
    ((this._autoplayEnabled = e), e === !0 ? this.startAutoplay() : this.stopAutoplay());
  }
  async activate() {
    (await super.activate(),
      this._preloader.activate(),
      this._dispatcher.subscribe(k.repeatModeDidChange, this.onRepeatModeChange),
      this._dispatcher.subscribe(k.queueItemsDidChange, this.onQueueChange),
      this._dispatcher.subscribe(k.queuePositionDidChange, this.onQueueChange),
      this._dispatcher.subscribe(k.nowPlayingItemDidChange, this.onQueueChange),
      this._dispatcher.subscribe(Ae.seamlessAudioTransition, this.onSeamlessAudioTransition));
  }
  async deactivate() {
    (await super.deactivate(),
      this._preloader.deactivate(),
      this._dispatcher.unsubscribe(k.repeatModeDidChange, this.onRepeatModeChange),
      this._dispatcher.unsubscribe(k.queueItemsDidChange, this.onQueueChange),
      this._dispatcher.unsubscribe(k.queuePositionDidChange, this.onQueueChange),
      this._dispatcher.unsubscribe(k.nowPlayingItemDidChange, this.onQueueChange),
      this._dispatcher.unsubscribe(Ae.seamlessAudioTransition, this.onSeamlessAudioTransition),
      await this.stopAutoplay());
  }
  hasCapabilities(e) {
    switch (e) {
      case G.EDIT_QUEUE:
      case G.SKIP_NEXT:
      case G.SKIP_TO_ITEM:
      case G.AUTOPLAY:
      case G.VOLUME:
      case G.SKIP_PREVIOUS:
        return !0;
      case G.REPEAT:
      case G.SHUFFLE:
        return !this.queue?.currentQueueItem?.isAutoplay;
      case G.PAUSE:
      case G.SEEK:
        return !this.nowPlayingItem?.isAssetScrubbingDisabled;
      default:
        return !1;
    }
  }
  async onSeamlessAudioTransition(e, t) {
    (_.trace("onSeamlessAudioTransition", t),
      this._next({
        userInitiated: !1,
        seamlessAudioTransition: !0,
        endReasonType: I.NATURAL_END_OF_TRACK,
        position: t.previous.playbackDuration / 1e3,
        isPlaying: !1,
      }));
  }
  async onRepeatModeChange() {
    (this.repeatMode === Ie.none
      ? (_.debug("Queueing Autoplay tracks after RepeatMode change"), await this.queueAutoplayTracks())
      : (_.debug("Removing Autoplay tracks after RepeatMode change"),
        this.queue.removeQueueItems((e, t) => t > this.queue.position && e.isAutoplay)),
      this.repeatMode !== Ie.one && this.prepareToPlayNextItem());
  }
  async onQueueChange() {
    this.queue.isInitiated
      ? this.queue.isEmpty || (await this.queueAutoplayTracks(), this.prepareToPlayNextItem())
      : (this.stopAutoplay(), this.startAutoplay());
  }
  async prepareToPlayNextItem() {
    if (!this.nowPlayingItem) return;
    const e = this.queue.nextPlayableItem;
    if (!e || this.queue.currentItem === e) {
      _.debug("Not preparing next item: no next item or current item is same as next item");
      return;
    }
    if (!this.queue.currentItem.isPreparedToPlay) {
      _.debug("Not preparing next item: current item not prepared to play");
      return;
    }
    try {
      return (_.debug(`Preparing next MediaItem: ${rr(e)}`, e), await this._mediaItemPlayback.preloadMediaItem(e));
    } catch (t) {
      _.debug("next item failed to prepare for playbck -", t);
    }
  }
  async appendToQueue(e) {
    return (this.queue.splice(this.queue.appendTargetIndex, 0, e), this.queue);
  }
  async insertInQueue(e, t) {
    return (this.queue.splice(t, 0, e), this.queue);
  }
  async prependToQueue(e, t) {
    return (
      t?.clear === !0 && this.queue.clearAfterCurrent(), this.queue.splice(this.queue.position + 1, 0, e), this.queue
    );
  }
  async clearQueue() {
    return (this.queue.clear(), this.queue);
  }
  async replaceQueue(e, t) {
    const r = await super.replaceQueue(e, t);
    return (await this.stopAutoplay(), await this.startAutoplay(), r);
  }
  async stopAutoplay() {
    (_.trace("SerialController.stopAutoplay()"),
      (this._autoplayStation = void 0),
      (this.queue.hasAutoplayStation = !1),
      _.debug("Removing unplayed Autoplay tracks from Queue"),
      this.queue.isInitiated && this.queue.removeQueueItems((e, t) => t > this.queue.position && e.isAutoplay === !0));
  }
  async startAutoplay() {
    if ((_.trace("SerialController.startAutoplay()"), !this.isActive)) {
      _.debug("Not starting autoplay, not active");
      return;
    }
    if (!this.autoplayEnabled) {
      _.debug("Not starting autoplay, not enabled");
      return;
    }
    if (this.repeatMode !== Ie.none) {
      _.debug("Not starting autoplay, repeat mode is on");
      return;
    }
    if (this.autoplayStation !== void 0) {
      _.debug("Autoplay station already created");
      return;
    }
    if (this.loadingAutoplayStation) {
      _.debug("Autoplay station already loading");
      return;
    }
    const e = this.queue.items.slice(-this.maxTracksForAutoplayStation);
    if (e.length === 0) {
      _.debug("No items in queue to start Autoplay station");
      return;
    }
    this.loadingAutoplayStation = !0;
    const t = this.queue.userAddedItems.slice(-1)?.pop();
    let r;
    t?.container !== void 0 && (r = { id: t.container.id, type: t.container.type });
    let s;
    try {
      (_.info(`Creating Autoplay station with ${e.length} ${e.length === 1 ? "item" : "items"}`),
        (s = (
          await this.services.itemLoader.createAutoplayStation(
            this.queue.items.slice(-this.maxTracksForAutoplayStation),
            { container: r },
          )
        ).station));
    } catch (n) {
      _.warning(`Unable to create Autoplay station: ${n.message}`);
    }
    (s === void 0
      ? _.info("Unable to create Autoplay station: no server data")
      : _.info(`Created Autoplay Station ${s?.id}`),
      (this._autoplayStation = s),
      (this.queue.hasAutoplayStation = s !== void 0),
      (this.loadingAutoplayStation = !1),
      await this.queueAutoplayTracks());
  }
  async queueAutoplayTracks(e) {
    if (this._autoplayStation === void 0) {
      _.debug("Skipping loading Autoplay tracks, no autoplay station");
      return;
    }
    if (e?.limit === 0) {
      _.warn("Skipping loading Autoplay tracks, track limit set to 0");
      return;
    }
    if (this.queue.unplayedUserItems.length > this.autoplayQueueSizeThreshold) {
      _.debug(
        `Skipping loading Autoplay tracks, more than ${this.autoplayQueueSizeThreshold} user added tracks in the queue `,
      );
      return;
    }
    if (this.loadingAutoplayTracks) {
      _.debug("Skipping loading Autoplay tracks, already loading");
      return;
    }
    const t =
      this.autoplayUpcomingTracksLimit -
      this.queue.unplayedAutoplayItems.length +
      (this.queue.currentQueueItem?.isAutoplay ? 1 : 0);
    if (t <= 0) {
      _.debug(
        `Skipping loading Autoplay tracks, ${this.autoplayUpcomingTracksLimit} autoplay items already in the queue`,
      );
      return;
    }
    ((this.loadingAutoplayTracks = !0),
      _.debug(`Loading next tracks from Autoplay station ${this._autoplayStation.id} (amount: ${t})`));
    let r = await this.services.itemLoader.loadStationNextTracks(this._autoplayStation.id, {
      limit: t,
      container: this._autoplayStation,
      context: {
        ...this.context,
        featureName: "now_playing",
        reco_id: this.context.featureName?.startsWith("listen-now") ? void 0 : this.context.reco_id,
      },
    });
    (typeof e?.limit == "number" && e.limit > 0 && (r = r.slice(0, e.limit)),
      _.debug(`Queueing ${r.length} tracks from Autoplay station ${this._autoplayStation.id}`),
      this.queue.appendQueueItems(r.map((s) => new mc(s, { isAutoplay: !0 }))),
      (this.loadingAutoplayTracks = !1));
  }
  async _changeToMediaAtIndex(e = 0, t = { userInitiated: !1 }) {
    return await super._changeToMediaAtIndex(e, t);
  }
  get shouldTransitionSeamlessly() {
    return this._isSeamlessAudioTransitionsEnabled && this.hasAuthorization && !this.previewOnly;
  }
}
Ii([T()], Yt.prototype, "hasCapabilities");
Ii([T()], Yt.prototype, "onSeamlessAudioTransition");
Ii([T()], Yt.prototype, "onRepeatModeChange");
Ii([T()], Yt.prototype, "onQueueChange");
Ii([T()], Yt.prototype, "prepareToPlayNextItem");
const ko = {};
function uv(i, e, t, r = {}) {
  const { once: s } = r,
    n = Array.isArray(e) ? e : [e],
    a = [];
  for (const o of n) {
    const l = dv(o, t);
    (s === !0 ? i.subscribeOnce(o, l) : i.subscribe(o, l), a.push(() => Sc(i, o, t)));
  }
  return () => {
    for (const o of a) o();
  };
}
function Sc(i, e, t) {
  const r = Pc(e);
  let s;
  for (let n = r.length - 1; n >= 0; n--) {
    const [a, o] = r[n];
    if (a === t) {
      ((s = o), r.splice(n, 1));
      break;
    }
  }
  s && i.unsubscribe(e, s);
}
function Pc(i) {
  let e = ko[i];
  return (e || ((e = []), (ko[i] = e)), e);
}
function dv(i, e) {
  const t = Pc(i),
    r = (s, n) => {
      e(n, s);
    };
  return (t.push([e, r]), r);
}
class hv {
  _bitrate;
  _dispatcher;
  _downlinkSamples = [];
  constructor(e, t = De.STANDARD) {
    ((this._bitrate = t ?? De.STANDARD),
      (this._dispatcher = e),
      window?.navigator?.connection?.downlink !== void 0 &&
        this._recalculateBitrate((window.navigator.connection.downlink || 0) * 100));
  }
  get bitrate() {
    return this._bitrate;
  }
  set bitrate(e) {
    this._bitrate !== e && ((this._bitrate = e), this._dispatcher.publish(f.playbackBitrateDidChange, { bitrate: e }));
  }
  _calculateAverageDownlink() {
    return this._downlinkSamples.length === 0
      ? 0
      : this._downlinkSamples.reduce((e, t) => e + t, 0) / this._downlinkSamples.length || 0;
  }
  _recalculateBitrate(e) {
    (u.debug("_recalculateBitrate", e),
      this._downlinkSamples.push(e),
      this._calculateAverageDownlink() > De.STANDARD
        ? (u.debug("setting bitrate to", De.HIGH), (this.bitrate = De.HIGH))
        : (u.debug("setting bitrate to", De.STANDARD), (this.bitrate = De.STANDARD)));
  }
}
const he = _.createChild("player"),
  pv = ke.register("mk-hlsjs-song-playback"),
  fv = ke.register("mk-force-native-safari-video-player");
class yv {
  services;
  cachedPlayers = new Map();
  _isDestroyed = !1;
  get isDestroyed() {
    return this._isDestroyed;
  }
  constructor(e) {
    this.services = e.services;
  }
  async createPlayer(e, t) {
    if ((he.trace("PlayerManager.createPlayer()", e, t), e.contentType === "audio"))
      return this.createAudioPlayer(e, t);
    if (e.contentType === "video") return this.createVideoPlayer(e, t);
    throw new y("mk-171", y.Reason.CONTENT_UNSUPPORTED, {
      description: `Unable to create player for asset: ${e.id}`,
      data: e,
    });
  }
  async createAudioPlayer(e, t) {
    const { playerOptions: r } = t;
    if (!e.encrypted && !e.hls) {
      const s = this.cachedPlayers.get(oi);
      if (s !== void 0 && !s.isDestroyed) return (he.debug("Using cached HTMLAudioPlayer instance"), s);
      he.info("Creating HTMLAudioPlayer for unencrypted asset");
      const n = await ht(new oi(r));
      return (he.debug("Caching HTMLAudioPlayer instance"), this.cachedPlayers.set(oi, n), n);
    }
    if (!e.encrypted) return (he.info("Creating HlsJsAudioPlayer for unencrypted HLS asset"), await ht(new ze(r)));
    if (await mv(e)) return (he.info("Creating HlsJsAudioPlayer required for asset"), await ht(new ze(r)));
    {
      const s = this.cachedPlayers.get(Ye);
      if (s !== void 0 && !s.isDestroyed) return (he.debug("Using cached AudioPlayer instance"), s);
      he.info("Creating AudioPlayer as a fall through");
      const n = await ht(new Ye(r));
      return (he.debug("Caching AudioPlayer instance"), this.cachedPlayers.set(Ye, n), n);
    }
  }
  async createVideoPlayer(e, t) {
    he.debug("Creating VideoPlayer");
    const { playerOptions: r } = t;
    if (!e.encrypted && !e.hls) return (he.info("Creating HTMLVideoPlayer for unencrypted asset"), await ht(new Dr(r)));
    if (fv.enabled)
      return (
        he.info("Creating NativeSafariVideoPlayer with mkForceSafariNativeVideoPlayer enabled"), await ht(new Rr(r))
      );
    const s = this.cachedPlayers.get(ve);
    if (s !== void 0 && !s.isDestroyed) return (he.debug("Using cached HlsJsVideoPlayer instance"), s);
    he.info("Creating HLSjsVideoPlayer as the default");
    const n = await ht(new ve(r));
    return (this.cachedPlayers.set(ve, n), n);
  }
  destroy() {
    this._isDestroyed = !0;
    for (const e of this.cachedPlayers.values()) e.destroy();
    this.cachedPlayers.clear();
  }
}
async function ht(i) {
  try {
    await i.initialize();
  } catch (e) {
    try {
      i.destroy();
    } catch (t) {
      he.warn("Failed to destroy a player whose initialize() threw", t);
    }
    throw e;
  }
  return i;
}
async function mv(i) {
  return !!(
    i.contentType === "video" ||
    i.item === void 0 ||
    Ei(i.item ?? {}) ||
    an(i.item ?? {}) ||
    Zo(i.item ?? {}) ||
    Yi(i.item ?? {}) ||
    pv.enabled
  );
}
const Kn = [
    "artist",
    "album",
    "audioBook",
    "episode",
    "librarySong",
    "movie",
    "musicMovie",
    "musicVideo",
    "playlist",
    "podcast",
    "podcastEpisode",
    "radioStation",
    "song",
    "station",
    "trailer",
    "tvEpisode",
    "uploadedAudio",
    "uploadedVideo",
  ],
  Bn = [
    "artists",
    "albums",
    "audioBooks",
    "episodes",
    "librarySongs",
    "movies",
    "musicVideos",
    "musicMovies",
    "playlists",
    "podcasts",
    "podcastEpisodes",
    "radioStations",
    "songs",
    "stations",
    "trailers",
    "tvEpisodes",
    "uploadedVideos",
    "uploadedAudios",
  ],
  Ce = _.createChild("item-loader");
function gv(i) {
  return i != null && i.item !== void 0;
}
function vv(i) {
  return i != null && Array.isArray(i.items);
}
function bv(i) {
  return i != null && typeof i.url == "string";
}
function _v(i) {
  return i != null && Array.isArray(i.urls);
}
function Tv(i) {
  return i !== void 0 && typeof i.id == "string" && typeof i.type == "string" && typeof i.attributes < "u";
}
function So(i) {
  if (
    Object.keys(i).reduce(function (t, r) {
      return r === "item" || r === "items" || r === "url" || r === "urls" || Kn.includes(r) || Bn.includes(r)
        ? t + 1
        : t;
    }, 0) > 1
  )
    throw new p(p.Reason.UNSUPPORTED_ERROR, "Using multiple media kinds is not supported");
  return gv(i) ? Po([i.item]) : vv(i) ? Po(i.items) : bv(i) ? [qs(i.url)] : _v(i) ? i.urls.map((t) => qs(t)) : Ev(i);
}
function Po(i) {
  const e = [];
  for (const t of i)
    typeof t == "string"
      ? e.push(qs(t))
      : t instanceof fi
        ? e.push({ id: t.id, kind: pi(t.type), item: t })
        : Tv(t)
          ? e.push({ id: t.id, kind: pi(t.type), data: t })
          : e.push(t);
  return e;
}
function qs(i) {
  if (!qu(i)) throw new p(p.Reason.INVALID_ARGUMENTS, `Invalid media URL: ${i}`);
  const { contentId: e, kind: t } = ju(i);
  if (e === void 0) throw new p(p.Reason.CONTENT_UNAVAILABLE, `Unable to resolve URL: ${i}`);
  const r = Ic(t);
  if (r === void 0 || (!Kn.includes(r) && !Bn.includes(r)))
    throw new p(p.Reason.CONTENT_UNSUPPORTED, `Unsupported Media Kind: ${r}`);
  return { id: e, kind: pi(r) };
}
function Ev(i) {
  let e;
  const t = [];
  for (const a of Object.keys(i)) {
    const o = Ic(a);
    kv(a) && (e === void 0 ? (e = [o, i[a]]) : t.push(a));
  }
  const [r, s] = e ?? [];
  if (r === void 0 || s === void 0) return [];
  t.length > 0 && Ce.warn(`Found redundant named options besides ${r}: ${t.join(", ")}`);
  const n = pi(r);
  return Array.isArray(s) ? s.map((a) => ({ id: a, kind: n })) : [{ id: s, kind: n }];
}
function Ic(i) {
  const e = pi(i);
  return e === "episode" ? "podcastEpisode" : e === "radio-station" ? "station" : i;
}
function kv(i) {
  return Kn.includes(i) || Bn.includes(i);
}
function Sv(i, e) {
  const t = {};
  for (const r of i) {
    const s = e(r);
    (t[s] === void 0 && (t[s] = []), t[s].push(r));
  }
  return t;
}
class Pv {
  services;
  fetchContainerPages;
  isConfigured = !0;
  static create(e) {
    const t = new this(e);
    return (t.configure(e), t);
  }
  constructor(e) {
    ((this.services = e.services), (this.fetchContainerPages = e.fetchContainerPages ?? !1));
  }
  configure(e) {
    e.fetchContainerPages !== void 0 && (this.fetchContainerPages = e.fetchContainerPages);
  }
  convertOptionsToItemDescriptors(e) {
    return So(e);
  }
  buildRequest(e, t) {
    return this.services.mediaAPI.createRequest(e, t);
  }
  async loadItems(e) {
    (Ce.trace("MusicItemLoader.loadItems()", e), Ce.debug("Loading resources for options", e));
    const t = await this.loadResources({ fetchContainerPages: this.fetchContainerPages, ...e }),
      r = this.createItems(t, { container: e?.container, context: e?.context });
    return (Ce.debug(`Transformed ${t.length} resources into ${r.length} MediaItems`), r);
  }
  async loadStation(e) {
    Ce.debug("Loading Radio Station", e);
    const r = this.convertOptionsToItemDescriptors(e).find((n) => n.kind === "station");
    if (r === void 0) {
      Ce.debug("No station descriptor found in options, returning undefined");
      return;
    }
    return (
      await this.loadItems({
        restricted: e.restricted,
        items: [r],
        container: e?.container,
        context: e?.context,
        fetchContainerPages: !1,
      })
    )[0];
  }
  async loadStationNextTracks(e, t) {
    const r = typeof e == "string" ? e : e.id,
      s = this.buildRequest(`/v1/me/stations/next-tracks/${r}`, {
        params: t?.limit !== void 0 ? { limit: t.limit } : void 0,
        method: "POST",
      }),
      n = await this.fetchResources(s),
      a = {
        id: t?.container?.id ?? r,
        type: "stations",
        href: t?.container?.href ?? `/v1/catalog/${this.services.mediaAPI.storefrontId}/stations/${r}`,
        attributes: t?.container?.attributes ?? {},
      },
      o = t?.context ?? {};
    return ni(n.map((l) => Vs(l, a, o)));
  }
  async createAutoplayStation(e, t) {
    const r = [];
    for (let c = 0; c < e.length; c++) {
      const h = e[c],
        g = Jo(h instanceof fi ? h.type : h.kind);
      /(-?songs|artists?)$/.test(g) &&
        r.push({
          id: h.id,
          type: hi(h.id) ? "library-songs" : "songs",
          meta: t?.container !== void 0 ? { container: t.container } : void 0,
        });
    }
    if (r.length === 0)
      throw (
        Ce.error("Unable to create AutoplayStation: No items to seed"),
        new p(p.Reason.CONTENT_UNAVAILABLE, "Unable to create AutoplayStation: No items to seed")
      );
    const s = this.buildRequest("/v1/me/stations/continuous", {
        params: {
          "limit[results:tracks]": t?.limit !== void 0 && t.limit > 1 ? t.limit : void 0,
          with: t?.withTracks === !0 ? ["tracks"] : void 0,
        },
        method: "POST",
        body: { data: r },
      }),
      { errors: n, results: a } = await s.send().then((c) => c.json());
    if (n !== void 0 && n.length > 0) {
      Ce.error("Unable to create AutoplayStation: Server Error");
      const c = new p(p.Reason.CONTENT_UNSUPPORTED, "Unable to create AutoplayStation: Server Error");
      throw ((c.data = { errors: n }), c);
    }
    if (a?.station === void 0)
      throw (
        Ce.error("Unable to create AutoplayStation: No station returned from server"),
        new p(p.Reason.CONTENT_UNAVAILABLE, "Unable to create AutoplayStation: No station returned from server")
      );
    const o = this.createItems(a.station, { container: t?.container, context: t?.context })[0];
    let l = [];
    return (
      Array.isArray(a.tracks) && (l = this.createItems(a.tracks, { container: o, context: t?.context })),
      Ce.info(`Created AutoPlay station ${o.id} with ${l.length} tracks`),
      { station: o, tracks: l }
    );
  }
  async loadResources(e) {
    const t = So(e),
      r = Iv(e.parameters),
      s = new Map(t.map((m, P) => [m.id, { position: P, descriptor: m }])),
      n = Sv(t, (m) => m.kind),
      a = Object.entries(n),
      o = [],
      l = [];
    for (const [m, P] of a) {
      const W = [],
        ce = [],
        J = [];
      for (const de of P) de.item !== void 0 || de.data !== void 0 ? W.push(de) : (hi(de.id) ? J : ce).push(de);
      const Re = [];
      (/^(?:playlists?|albums?)$/i.test(m) && Re.push("tracks"), /^podcasts?$/i.test(m) && Re.push("episodes"));
      const Jt = /^(?:playlists?|library-playlists?)$/i.test(m),
        Zt = e.restricted ? "explicit" : void 0;
      W.length > 0 && o.push(...W.map((de) => de.item ?? de.data));
      const ut = Ut(st(r), { include: Re, extend: Jt ? ["hasCollaboration"] : [], restrict: Zt }),
        Mi = 16;
      if (ce.length > 0) {
        const de = Io(ce, Mi);
        for (const ei of de)
          l.push(
            this.buildRequest(`/v1/catalog/${this.services.mediaAPI.storefrontId}/${si(m)}s`, {
              params: { ...ut, ids: ei },
            }),
          );
      }
      if (J.length > 0)
        if (m === "song") {
          const de = Io(J, Mi);
          for (const ei of de) l.push(this.buildRequest(`/v1/me/library/${si(m)}s/`, { params: { ...ut, ids: ei } }));
        } else for (const de of J) l.push(this.buildRequest(`/v1/me/library/${si(m)}s/${de.id}`, { params: ut }));
    }
    const c = await Promise.all(
        l.map((m) =>
          this.fetchResources(m, {
            fetchContainerPages: e.fetchContainerPages,
            containerItemLimit: e.containerItemLimit,
            restricted: e.restricted,
          }),
        ),
      ),
      h = Array(s.size);
    for (const m of [...o, ...ni(c)]) {
      const P = s.get(m.id);
      P?.position !== void 0 && (h[P.position] = m);
    }
    const g = [];
    for (const { position: m, descriptor: P } of s.values()) h[m] === void 0 && g.push(P);
    if (g.length > 0) {
      const m = new p(
        p.Reason.NOT_FOUND,
        `One or more items could not be resolved: ${g.map(({ id: P }) => P).join(", ")}`,
      );
      throw ((m.data = g), m);
    }
    return h;
  }
  async fetchResources(e, t) {
    const r = t?.restricted ? "explicit" : void 0,
      s = t?.fetchContainerPages ?? !1,
      n = Math.max(0, t?.containerItemLimit ?? 1 / 0),
      o = await (await e.send()).json();
    if (o?.data === void 0) return (Ce.error("Unable to fetch resources: empty data from server"), []);
    const l = Array.isArray(o.data) ? o.data : [o.data];
    return Promise.all(
      l.map(async (c) => {
        const h = c.relationships?.tracks ?? c.relationships?.episodes;
        if (h === void 0) return c;
        const g = [...h.data];
        let m;
        for (s && g.length < n && (m = h.next); m !== void 0;) {
          const P = Math.min(100, n - g.length),
            J = await (await this.buildRequest(m, { params: { restrict: r, limit: P } }).send()).json();
          (g.push(...J.data), (m = g.length < n ? J.next : void 0));
        }
        return (delete h?.next, delete h?.href, (h.data = g.slice(0, n)), c);
      }),
    );
  }
  createItems(e, t) {
    return ((e = Array.isArray(e) ? e : [e]), ni(e.map((r) => Vs(r, t?.container, t?.context))));
  }
}
function Iv(i) {
  const e = { ...i };
  if (i === void 0) return e;
  for (const t of ["extend", "include", "relate", "fields"])
    if (e[t] !== void 0) {
      const r = i[t];
      typeof r == "string" && (e[t] = r.split(/(?:,{1}?\s*|\s+)/));
    }
  return e;
}
function Io(i, e) {
  return i.reduce(function (r, s, n) {
    const a = Math.floor(n / e);
    return (r[a] === void 0 && (r[a] = []), r[a].push(s.id), r);
  }, []);
}
var wv = Object.defineProperty,
  Av = Object.getOwnPropertyDescriptor,
  Vn = (i, e, t, r) => {
    for (var s = Av(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && wv(e, t, s), s);
  };
class Mr {
  services;
  config;
  _trackers = [];
  enabled = !0;
  get isEnabled() {
    return this.enabled;
  }
  registeredEvents = new Set();
  lastUserIntent;
  lastApplicationIntent;
  get isConfigured() {
    return this.config !== void 0;
  }
  get dispatcher() {
    return this.services.dispatcher;
  }
  get trackers() {
    return this._trackers;
  }
  constructor(e) {
    ((this.services = e.services),
      (this.enabled = e.enabled ?? !0),
      e.trackers !== void 0 && this.registerTrackers(e.trackers));
  }
  async configure(e) {
    ((this.config = e), this.isEnabled && (await this.configureTrackers()));
  }
  async enable() {
    this.isEnabled || ((this.enabled = !0), await this.configureTrackers());
  }
  async disable() {
    this.isEnabled &&
      ((this.enabled = !1),
      this.teardownListeners(),
      await Promise.all(
        this.trackers.map(async function (e) {
          try {
            await e.cleanup?.();
          } catch {
            _.warn(`Tracker failed to clean up: ${e.constructor.name}`);
          }
        }),
      ));
  }
  async registerTracker(e) {
    await this.registerTrackers([e]);
  }
  async registerTrackers(e) {
    (this.trackers.push(...e), this.isConfigured && this.isEnabled && (await this.configureTrackers()));
  }
  getTrackerByType(e) {
    return this._trackers.find((t) => t instanceof e);
  }
  async configureTrackers() {
    const e = this.config;
    if (e === void 0)
      throw new y("mk-142", y.Reason.CONFIGURATION_ERROR, { description: "PlayActivityService is not configured yet" });
    if (this.isEnabled) {
      (await Promise.all(
        this.trackers.map(async function (t) {
          try {
            await t.cleanup?.();
          } catch {
            _.warn(`Tracker failed to clean up: ${t.constructor.name}`);
          }
        }),
      ),
        this.teardownListeners(),
        (this.registeredEvents = new Set()));
      for (const t of this._trackers) for (const r of t.requestedEvents) this.registeredEvents.add(r);
      (this.setupListeners(),
        await Promise.all(
          this.trackers.map(async function (t) {
            try {
              await t.configure(e);
            } catch {
              _.warn(`Tracker failed to configure: ${t.constructor.name}`);
            }
          }),
        ));
    }
  }
  handleEvent(e, t = {}) {
    const r = this.addIntention(e, t);
    e === S.playerActivate && (r.flush = typeof t.isPlaying == "boolean" ? !t.isPlaying : void 0);
    for (const s of this._trackers) s.handleEvent(e, r, t.item);
  }
  addIntention(e, t) {
    if (![S.playbackPause, S.playbackStop].includes(e)) return t;
    const r = { ...this.lastUserIntent, ...this.lastApplicationIntent, ...t };
    return (this.clearIntention(), r);
  }
  clearIntention() {
    ((this.lastUserIntent = void 0), (this.lastApplicationIntent = void 0));
  }
  recordApplicationIntent(e, t) {
    this.lastApplicationIntent = t;
  }
  recordUserIntent(e, t) {
    this.lastUserIntent = t;
  }
  setupListeners() {
    (this.registeredEvents.forEach((e) => {
      this.dispatcher.subscribe(e, this.handleEvent);
    }),
      this.dispatcher.subscribe(S.userActivityIntent, this.recordUserIntent),
      this.dispatcher.subscribe(S.applicationActivityIntent, this.recordApplicationIntent));
  }
  teardownListeners() {
    (this.registeredEvents.forEach((e) => {
      this.dispatcher.unsubscribe(e, this.handleEvent);
    }),
      this.dispatcher.unsubscribe(S.userActivityIntent, this.recordUserIntent),
      this.dispatcher.unsubscribe(S.applicationActivityIntent, this.recordApplicationIntent));
  }
}
Vn([T()], Mr.prototype, "handleEvent");
Vn([T()], Mr.prototype, "recordApplicationIntent");
Vn([T()], Mr.prototype, "recordUserIntent");
var Rv = Object.defineProperty,
  Cv = Object.getOwnPropertyDescriptor,
  Hn = (i, e, t, r) => {
    for (var s = Cv(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && Rv(e, t, s), s);
  };
const pe = L.createChild("playback"),
  wo = (i, e) => {
    const { os: t } = e;
    if (i.isLinearStream && (t.name === "ios" || t.name === "ipados")) {
      pe.warn("Cannot play linear stream on iOS or iPad");
      const r = new p(p.Reason.CONTENT_UNSUPPORTED, "IOS LINEAR");
      throw ((r.data = { item: i }), r);
    }
  },
  Ao = async (i, e) => {
    if (i.container?.attributes?.requiresSubscription && !(await e())) {
      const r = new p(p.Reason.SUBSCRIPTION_ERROR);
      throw ((r.data = i), r);
    }
  },
  Ro = (i, e) => {
    const { isMSESupported: t, isMMSSupported: r } = e;
    if (i.hasOffersHlsUrl && !t && !r) {
      pe.warn("HLSjs is not supported");
      const s = new p(p.Reason.CONTENT_UNSUPPORTED, "HLSjs Unsupported on Device");
      throw ((s.data = { item: i }), s);
    }
  };
let Co = !1;
class Lr {
  playerState = { defaultPlaybackRate: 1, playbackRate: 1, volume: 1 };
  playOptions = new Map();
  hasMusicSubscription;
  _currentPlayer;
  services;
  previewOnly = !1;
  _volumeAtMute;
  currentPlayback;
  _isDestroyed = !1;
  _currentTimedMetadata;
  playerOptions;
  get isDestroyed() {
    return this._isDestroyed;
  }
  constructor(e) {
    ((this.services = e.services), (this.playerOptions = e.playerOptions));
    const { playbackServices: t } = e.playerOptions;
    ((this.hasMusicSubscription = t.hasMusicSubscription),
      pf(this.playerOptions.tokens),
      (this._currentPlayer = new Ny(this.playerOptions)),
      this.dispatcher.subscribe(F.playbackLicenseError, this.onPlaybackLicenseError),
      this.dispatcher.subscribe(Fs.keySystemGenericError, this.onKeySystemGenericError),
      this.dispatcher.subscribe(Ae.bufferTimedMetadataDidChange, this.onBufferTimedMetadataDidChange));
  }
  get bitrateCalculator() {
    return this.services.bitrateCalculator;
  }
  get dispatcher() {
    return this.services.dispatcher;
  }
  get playerManager() {
    return this.services.player;
  }
  get manifestManager() {
    return this.services.manifest;
  }
  get currentPlaybackTime() {
    return this._currentPlayer.currentPlaybackTime;
  }
  get currentPlaybackTimeRemaining() {
    return this._currentPlayer.currentPlaybackTimeRemaining;
  }
  get currentPlayingDate() {
    return this._currentPlayer.currentPlayingDate;
  }
  get isPlayingAtLiveEdge() {
    return this._currentPlayer.isPlayingAtLiveEdge;
  }
  get seekableTimeRanges() {
    return this._currentPlayer.seekableTimeRanges;
  }
  get audioTracks() {
    return this._currentPlayer.audioTracks;
  }
  get currentAudioTrack() {
    return this._currentPlayer.currentAudioTrack;
  }
  set currentAudioTrack(e) {
    this._currentPlayer.currentAudioTrack = e;
  }
  get currentPlaybackDuration() {
    return this._currentPlayer.currentPlaybackDuration;
  }
  get currentBufferedProgress() {
    return this._currentPlayer.currentBufferedProgress;
  }
  get currentPlaybackProgress() {
    return this._currentPlayer.currentPlaybackProgress;
  }
  get currentTextTrack() {
    return this._currentPlayer.currentTextTrack;
  }
  set currentTextTrack(e) {
    this._currentPlayer.currentTextTrack = e;
  }
  get currentVideoTrack() {
    return this._currentPlayer.currentVideoTrack;
  }
  set currentVideoTrack(e) {
    this._currentPlayer.currentVideoTrack = e;
  }
  get isPlaying() {
    return this._currentPlayer.isPlaying;
  }
  get isPrimaryPlayer() {
    return this._currentPlayer.isPrimaryPlayer;
  }
  set isPrimaryPlayer(e) {
    this._currentPlayer.isPrimaryPlayer = e;
  }
  get isReady() {
    return this._currentPlayer.isReady;
  }
  get nowPlayingItem() {
    return this._currentPlayer.nowPlayingItem;
  }
  get currentTimedMetadata() {
    return this._currentTimedMetadata;
  }
  get playbackRate() {
    return this._currentPlayer.playbackRate;
  }
  set playbackRate(e) {
    this._updatePlayerState("playbackRate", e);
  }
  get defaultPlaybackRate() {
    return this._currentPlayer.defaultPlaybackRate;
  }
  set defaultPlaybackRate(e) {
    this._updatePlayerState("defaultPlaybackRate", e);
  }
  get playbackState() {
    return this._currentPlayer.playbackState;
  }
  set playbackState(e) {
    this._currentPlayer.setPlaybackState(e, this.nowPlayingItem);
  }
  get playbackTargetAvailable() {
    return this._currentPlayer.playbackTargetAvailable;
  }
  get playbackTargetIsWireless() {
    return this._currentPlayer.playbackTargetIsWireless;
  }
  get supportsPreviewImages() {
    return this._currentPlayer.supportsPreviewImages;
  }
  get textTracks() {
    return this._currentPlayer.textTracks;
  }
  get videoTracks() {
    return this._currentPlayer.videoTracks;
  }
  get volume() {
    return this._currentPlayer.volume;
  }
  set volume(e) {
    (this._currentPlayer.isDestroyed && this.dispatcher.publish(f.playbackVolumeDidChange, {}),
      this._updatePlayerState("volume", e));
  }
  clearNextManifest() {
    this._currentPlayer.clearNextManifest();
  }
  destroy() {
    ((this._currentTimedMetadata = void 0),
      (this._isDestroyed = !0),
      this.dispatcher.unsubscribe(F.playbackLicenseError, this.onPlaybackLicenseError),
      this.dispatcher.unsubscribe(Fs.keySystemGenericError, this.onKeySystemGenericError),
      this.dispatcher?.unsubscribe(Ae.bufferTimedMetadataDidChange, this.onBufferTimedMetadataDidChange));
  }
  exitFullscreen() {
    return this._currentPlayer.exitFullscreen();
  }
  async loadPreviewImage(e) {
    return this._currentPlayer.loadPreviewImage(e);
  }
  getNewSeeker() {
    return this._currentPlayer.newSeeker();
  }
  mute() {
    ((this._volumeAtMute = this.volume), (this.volume = 0));
  }
  async pause(e) {
    return this._currentPlayer.pause(e);
  }
  async play() {
    return this._currentPlayer.play();
  }
  async preload() {
    return this._currentPlayer.preload();
  }
  async prepareToPlay(e) {
    return (pe.trace("MediaItemPlayback.prepareToPlay()", e), this.preloadMediaItem(e));
  }
  async preloadMediaItem(e) {
    if ((pe.trace("MediaItemPlayback.preloadItem()", e), Qu(e)))
      return (pe.info(`Free podcast episode, not preparing item: ${e}`, e), e);
    const t = this.playOptions.get(e.id);
    pe.info(`Preparing MediaItem: ${e}`, e);
    const r = await this.services.assetResolver.resolveAsset(e, {
      previewOnly: this.previewOnly,
      subscription: await this.hasMusicSubscription(),
      bitrate: this.services.bitrateCalculator.bitrate === De.HIGH ? 256 : 64,
      startOver: t?.startOver,
      bingeWatching: t?.bingeWatching,
    });
    return (
      Do(e, r, this.previewOnly),
      pe.info(`Calling ${this._currentPlayer.constructor.name}.preloadItem for ${e}`),
      await this._currentPlayer.preloadItem(e, t),
      e
    );
  }
  requestFullscreen(e) {
    return this._currentPlayer.requestFullscreen(e);
  }
  showPlaybackTargetPicker() {
    this._currentPlayer.showPlaybackTargetPicker();
  }
  async seekToTime(e, t = je.Manual) {
    await this._currentPlayer.seekToTime(e, t);
  }
  async setPresentationMode(e) {
    return this._currentPlayer.setPresentationMode(e);
  }
  async startMediaItemPlayback(e, t) {
    return (pe.trace("MediaItemPlayback.startMediaItemPlayback()", e), this.playMediaItem(e, t));
  }
  async playMediaItem(e, t = !1, r) {
    (pe.trace("MediaItemPlayback.playMediaItem()", e),
      wo(e, this.services.runtime),
      Ro(e, this.services.runtime),
      await Ao(e, this.hasMusicSubscription),
      this.playOptions.has(e.id) && ((r = r ?? this.playOptions.get(e.id)), this.playOptions.delete(e.id)));
    const s = await this.services.assetResolver.resolveAsset(e, {
      previewOnly: this.previewOnly,
      subscription: await this.hasMusicSubscription(),
      bitrate: this.services.bitrateCalculator.bitrate === De.HIGH ? 256 : 64,
      startOver: r?.startOver,
      bingeWatching: r?.bingeWatching,
    });
    return (await this.playAsset(s, t, r), e);
  }
  async playAsset(e, t = !1, r) {
    pe.trace("MediaItemPlayback.playAsset", e);
    const s = e.item;
    (s?.resetState(),
      wo(s, this.services.runtime),
      Ro(s, this.services.runtime),
      await Ao(s, this.hasMusicSubscription),
      (this._currentTimedMetadata = void 0),
      this.playOptions.has(s.id) && ((r = r ?? this.playOptions.get(s.id)), this.playOptions.delete(s.id)));
    const n = await this.playerManager.createPlayer(e, { playerOptions: this.playerOptions, playOptions: r });
    if ((await this.setCurrentPlayer(n), Do(s, e, this.previewOnly), e.encrypted))
      if (e.encrypted)
        (pe.debug(`Initializing encrypted playback for ${s}`, e),
          (s.playbackType = oe.encryptedFull),
          (n.nowPlayingItem = s),
          await n.playItemFromEncryptedSource(s, t, r));
      else
        throw new y("mk-170", y.Reason.CONTENT_UNSUPPORTED, {
          description: "Unable to play asset for MediaItem",
          data: { asset: e, item: s },
        });
    else {
      pe.debug(`Initializing unencrypted playback for ${s}`, e);
      const a = n.isPaused && !t;
      ((s.playbackType = this.previewOnly || e.preview ? oe.preview : oe.unencryptedFull),
        (n.nowPlayingItem = s),
        await n.playItemFromUnencryptedSource(e.assetURL, a, this.previewOnly ? void 0 : r, s));
    }
    return ((this.currentPlayback = { asset: e, item: s, userInitiated: t }), e);
  }
  async stop(e) {
    await this._currentPlayer.stop(e);
  }
  unmute() {
    this.volume > 0 || ((this.volume = this._volumeAtMute || 1), (this._volumeAtMute = void 0));
  }
  async setCurrentPlayer(e) {
    if (this._currentPlayer === e) return e;
    pe.debug("MediaItemPlayback: setting currentPlayer", e);
    const t = this._currentPlayer;
    return (
      await t.stop(),
      t.release?.(),
      (this._currentPlayer = e),
      pe.trace("Applying default player state", e, this.playerState),
      Object.assign(e, this.playerState),
      this.dispatcher.publish(f.playerTypeDidChange, { player: e }),
      e
    );
  }
  getCurrentPlayer() {
    return this._currentPlayer;
  }
  async onKeySystemGenericError(e, t) {
    if (Co) this.dispatcher.publish(f.mediaPlaybackError, t);
    else if (
      ((Co = !0),
      pe.warn("Retrying playback after keysystemGenericError"),
      await this.stop(),
      this.currentPlayback !== void 0)
    ) {
      const { asset: r, item: s, userInitiated: n } = this.currentPlayback;
      r !== void 0 ? await this.playAsset(r, n) : await this.playMediaItem(s, n);
    }
  }
  onBufferTimedMetadataDidChange(e, t) {
    this._currentTimedMetadata = t.metadata;
  }
  async onPlaybackLicenseError(e, t) {
    this.dispatcher.publish(f.mediaPlaybackError, t);
  }
  _updatePlayerState(e, t) {
    ((this.playerState[e] = t), (this._currentPlayer[e] = t));
  }
}
Hn([T()], Lr.prototype, "onKeySystemGenericError");
Hn([T()], Lr.prototype, "onBufferTimedMetadataDidChange");
Hn([T()], Lr.prototype, "onPlaybackLicenseError");
function Do(i, e, t) {
  ((i.assetURL = e.assetURL),
    e.encrypted &&
      (i.keyURLs = {
        "hls-key-server-url": e.keyServerURL,
        "hls-key-cert-url": e.keyCertURL,
        "widevine-cert-url": e.keyCertURL,
      }),
    e.meta !== void 0 && (i.hlsMetadata = e.meta),
    t
      ? (i.playbackType = oe.preview)
      : e.encrypted
        ? e.encrypted
          ? (i.playbackType = oe.encryptedFull)
          : (i.playbackType = oe.none)
        : (i.playbackType = oe.unencryptedFull),
    (i.state = x.ready));
}
const ji = _.createChild("rtc");
class wc {
  options;
  reportingAgent;
  instance;
  currentMediaItem;
  _storeBag;
  requestedEvents = [];
  get isConfigured() {
    return this.instance !== void 0;
  }
  constructor(e) {
    this.options = e;
  }
  async configure(e) {
    this.instance = e.instance;
  }
  handleEvent(e, t, r) {}
  async loadScript() {
    if (!q.urls.rtc) throw new Error("bag.urls.rtc is not configured");
    await Cr(q.urls.rtc);
  }
  prepareReportingAgent(e) {
    const {
      Sender: t,
      ClientName: r,
      ServiceName: s,
      ApplicationName: n,
      ReportingStoreBag: a,
      DeviceName: o,
    } = window.rtc.RTCReportingAgentConfigKeys;
    e = e ?? this.instance.nowPlayingItem;
    const l = {
        firmwareVersion: this.generateBrowserVersion(),
        model: this.options.browserName,
        ...this.getMediaIdentifiers(e),
      },
      c = this.getServiceNameForItem(e);
    this._storeBag === void 0 && (this._storeBag = this.generateStoreBag(c));
    const h = {
      [t]: "HLSJS",
      [r]: this.options.clientName,
      [s]: c,
      [n]: this.options.applicationName,
      [a]: this._storeBag,
      [o]: this.options.osVersion,
      userInfoDict: l,
    };
    return (
      ji.debug("RTC: creating reporting agent with config", h),
      (this.reportingAgent = new window.rtc.RTCReportingAgent(h)),
      ji.debug("RTC: created reporting agent", this.reportingAgent),
      this.reportingAgent
    );
  }
  async cleanup() {
    this.clearReportingAgent();
  }
  getMediaIdentifiers(e) {
    const t = e?.defaultPlayable;
    if (t) {
      const r = {};
      return (
        t.mediaMetrics?.MediaIdentifier !== void 0 && (r.MediaIdentifier = t.mediaMetrics.MediaIdentifier),
        t.channelId !== void 0 && (r.ContentProvider = t.channelId),
        r
      );
    } else {
      if (e?.type === "musicVideo" || e?.type === "podcast-episodes") return { MediaIdentifier: `adamid=${e.id}` };
      if (e?.isLiveVideoStation) return { MediaIdentifier: `raid=${e.id}` };
    }
  }
  clearReportingAgent() {
    this.reportingAgent !== void 0 &&
      (this.reportingAgent.destroy(),
      ji.debug("RTC: called destroy on reporting agent", this.reportingAgent),
      (this.reportingAgent = void 0));
  }
  generateBrowserVersion() {
    return this.options.browserMajorVersion
      ? `${this.options.browserMajorVersion}.${this.options.browserMinorVersion || 0}`
      : "unknown";
  }
  generateStoreBag(e) {
    const { storeBagURL: t, clientName: r, applicationName: s, browserName: n } = this.options,
      a = `${q.app.name}-${q.app.build}`,
      o = this.instance?.version,
      c = { iTunesAppVersion: `${a}/${o}` },
      h = new window.rtc.RTCStorebag.RTCReportingStoreBag(t, r, e, s, n, c);
    return (ji.debug("RTC: created store bag", h), h);
  }
  getServiceNameForItem(e) {
    const t = this.options.serviceName;
    return e
      ? e.isLinearStream
        ? e.defaultPlayable?.useSeparateQoSReportingBucket
          ? "com.apple.tv.external.indefinite.fast"
          : "com.apple.tv.external.indefinite"
        : e.defaultPlayable?.useSeparateQoSReportingBucket
          ? "com.apple.tv.external.fast"
          : t
      : t;
  }
}
class gi extends Error {
  constructor(e, t, r) {
    super(t);
  }
}
function Ac(i) {
  return !!i && typeof i == "object" && !Array.isArray(i);
}
function $n(i) {
  return typeof i == "string";
}
const Oo = 32;
function Dv(i, e = "") {
  if (!i) return "";
  if ($n(i)) return e + i.replace(/^[?&]+/, "");
  const t = [];
  return (Rc(t, [], i), t.length === 0 ? "" : e + t.join("&"));
}
function Rc(i, e, t) {
  for (const r of Object.keys(t)) {
    const s = t[r],
      n = [...e, r];
    if (n.length > Oo) throw new gi("VALUE_ERROR", `Query parameters are nested deeper than ${Oo} levels at ${Cc(n)}`);
    Ov(s) || (Ac(s) ? Rc(i, n, s) : Array.isArray(s) ? i.push(Mo(n, s.join(","))) : i.push(Mo(n, s)));
  }
}
function Ov(i) {
  return i == null || i === "" || (Array.isArray(i) && i.length === 0);
}
function Mo(i, e) {
  return `${Cc(i)}=${js(e)}`;
}
function Cc(i) {
  let e = js(i[0]);
  for (let t = 1; t < i.length; t++) e += `[${js(i[t])}]`;
  return e;
}
function js(i) {
  return encodeURIComponent(String(i));
}
function Mv(i, e = 1) {
  if (typeof Array.prototype.flat == "function") return Array.prototype.flat.call(i, e);
  if (i == null) throw new TypeError("Cannot convert undefined or null to object");
  Array.isArray(i) || (i = Array.from(i));
  function t(r, s) {
    return s <= 0
      ? r.slice()
      : Array.prototype.reduce.call(
          r,
          function (n, a) {
            return Array.isArray(a) ? n.concat(t(a, s - 1)) : [...n, a];
          },
          [],
        );
  }
  return t(i, e);
}
function Lv(i) {
  return Mv(i, 1 / 0);
}
function Nv(i) {
  const e = { method: "GET", host: i.hostname, path: i.pathname };
  if (i.searchParams.size > 0) {
    const t = {};
    for (const [r, s] of i.searchParams.entries()) t[r] = s;
    e.params = t;
  }
  return e;
}
function Dc(i, e) {
  return Dv(i, e?.prefix);
}
function Oc(i, e, t) {
  let r = e ?? "";
  Ac(r) && ((t = e), (r = ""));
  const s = Uv(i, r);
  let n = "?";
  s.endsWith("&") || s.endsWith("?") ? (n = "") : s.includes("?") && (n = "&");
  const a = t === void 0 ? "" : Dc(t, { prefix: n });
  return s + a;
}
function Uv(...i) {
  const e = Lv(i).filter((r) => typeof r == "string" && r.trim().length !== 0);
  if (e.length === 0) return "/";
  let t = e[0];
  for (let r = 1; r < e.length; r++) t = t.replace(/[/]+$/, "") + "/" + e[r].replace(/^[/]+/, "");
  return (
    /^([a-z][a-z0-9\-_+]+)?:\/\//i.test(t) || (t = "/" + t.replace(/^[/]+/, "")),
    (t = t.replace(/(:)?[/]+/g, (r, s) => (s ? r : "/"))),
    t
  );
}
function xv(i, e) {
  return $n(i) ? i.length === 0 : !1;
}
const Fv = (i) => !xv(i);
class qn {
  static create(e) {
    return new qn(e);
  }
  withMethod(e) {
    return ((this._config.method = e), this);
  }
  withScheme(e) {
    return ((this._config.scheme = e), this);
  }
  withHost(e) {
    const t = /^(https?)?(:?:\/\/)?([^/]+)/i.exec(e);
    return (t && (Fv(t[1]) && this.withScheme(t[1]), (this._config.host = t[2])), this);
  }
  withPath(e) {
    return ((this._config.path = "/" + e.replace(/^\/+/, "")), this);
  }
  withHeader(e, t) {
    return ((this._config.headers[e.toLowerCase()] = t), this);
  }
  withHeaders(e) {
    if (e instanceof Headers || e instanceof Map) for (const [t, r] of e.entries()) this.withHeader(t, r);
    else for (const [t, r] of Object.entries(e)) this.withHeader(t, r);
    return this;
  }
  withDeveloperToken(e) {
    return this.withHeader("Authorization", `Bearer ${e}`);
  }
  withMediaUserToken(e) {
    return this.withHeader("Media-User-Token", e);
  }
  withUserAgent(e) {
    return this.withHeader("User-Agent", e);
  }
  withUserCountry(e) {
    return this.withHeader("User-Country", e);
  }
  withQueryParams(e) {
    return (this._config.params === void 0 && (this._config.params = {}), Object.assign(this._config.params, e), this);
  }
  withQueryParam(e, t) {
    return this.withQueryParams({ [e]: t });
  }
  withParams(e) {
    return this.withQueryParams(e);
  }
  withParam(e, t) {
    return this.withQueryParams({ [e]: t });
  }
  withBody(e) {
    return (
      this._config.headers?.["Content-Type"] === void 0 && this.withHeader("Content-Type", "application/json"),
      (this._config.body = $n(e) ? e : JSON.stringify(e)),
      this
    );
  }
  withConfig(e) {
    const t = {
      scheme: this.withScheme,
      method: this.withMethod,
      host: this.withHost,
      path: this.withPath,
      headers: this.withHeaders,
      params: this.withQueryParams,
      body: this.withBody,
    };
    for (const [r, s] of Object.entries(t)) {
      const n = e[r];
      n !== void 0 && s.call(this, n);
    }
    return this;
  }
  withURL(e) {
    return this.withConfig(Nv(e));
  }
  async config() {
    return this._config;
  }
  async build() {
    const { MediaAPIRequest: e } = await da(
      async () => {
        const { MediaAPIRequest: t } = await Promise.resolve().then(() => Lo);
        return { MediaAPIRequest: t };
      },
      void 0,
    );
    return new e(await this.config());
  }
  async send(e) {
    const { sendRequest: t } = await da(
      async () => {
        const { sendRequest: r } = await Promise.resolve().then(() => Lo);
        return { sendRequest: r };
      },
      void 0,
    );
    return t(await this.build(), { fetch: e?.fetch });
  }
  constructor(e) {
    ((this._config = { method: "GET", scheme: "https", host: "", path: "", headers: {}, params: {}, body: void 0 }),
      this.withConfig(e ?? {}));
  }
}
class Kv {
  get url() {
    return this.response.url;
  }
  get status() {
    return this.response.status;
  }
  get statusText() {
    return this.response.statusText;
  }
  get ok() {
    return this.response.ok;
  }
  get headers() {
    return this.response.headers;
  }
  async text() {
    return (this.textPayload === void 0 && (this.textPayload = await this.response.text()), this.textPayload);
  }
  async json() {
    if (this.jsonPayload === void 0) {
      const e = await this.text();
      this.jsonPayload = JSON.parse(e);
    }
    return this.jsonPayload;
  }
  async hasData() {
    return (await this.json()).data !== void 0;
  }
  async hasNext() {
    return (await this.json()).next !== void 0;
  }
  async hasErrors() {
    return (await this.json()).errors !== void 0;
  }
  async data() {
    return (await this.json()).data;
  }
  async next() {
    return (await this.json()).next;
  }
  async errors() {
    return (await this.json()).errors;
  }
  constructor(e, t) {
    ((this.__brand__ = "MediaAPIResponse"), (this.response = e), (this.config = Bv(t) ? t.config : t));
  }
}
function Bv(i) {
  return i != null && i.__brand__ === "MediaAPIRequest";
}
class Mc extends Request {
  static async builder() {
    return qn.create();
  }
  async send(e) {
    return jn(this, e);
  }
  constructor(e) {
    const t = new URL(Oc(`${e.scheme ?? "https"}://${e.host}`, e.path, Dc(e.params ?? {}, { prefix: "?" }))),
      r = { method: e.method, headers: new Headers(e.headers ?? {}), body: void 0 };
    (e.body !== void 0 &&
      (typeof e.body == "string"
        ? (r.body = e.body)
        : ((r.body = JSON.stringify(e.body)),
          r.headers.has("Content-Type") || r.headers.set("Content-Type", "application/json"))),
      super(t, r),
      (this.__brand__ = "MediaAPIRequest"),
      (this.config = e));
  }
}
async function jn(i, e) {
  const t = (e?.fetch ?? globalThis?.fetch !== void 0) ? fetch.bind(globalThis) : void 0;
  if (t === void 0) throw new gi("CONFIGURATION_ERROR", "Unable to find valid fetch implementation");
  let r;
  try {
    r = await t(i);
  } catch (s) {
    throw new gi("NETWORK_ERROR", `Unable to complete request for ${i.url}`, s);
  }
  return new Kv(r, i);
}
const Lo = Object.freeze(
    Object.defineProperty({ __proto__: null, MediaAPIRequest: Mc, sendRequest: jn }, Symbol.toStringTag, {
      value: "Module",
    }),
  ),
  Vv = "api.music.apple.com";
class Hv {
  get fetch() {
    if (this.fetchFunction === void 0) throw new gi("CONFIGURATION_ERROR", "Could not find a fetch implementation");
    return this.fetchFunction;
  }
  resolvePath(e) {
    return new URL(Oc(`${this.scheme}://${this.host}`, e));
  }
  createRequest(e, t) {
    const r = { ...t?.headers, Authorization: `Bearer ${this.developerToken}` };
    this.mediaUserToken !== void 0 && (r["Media-User-Token"] = this.mediaUserToken);
    const s = { ...t?.params };
    if (e instanceof URL || /^http?s/i.test(e)) {
      const n = new URL(e);
      if (n.hostname !== this.host) throw new gi("VALUE_ERROR", "URL host does not match configured API host");
      e = n.pathname;
      for (const [a, o] of n.searchParams.entries()) s[a] = o;
    }
    return new Mc({
      method: t?.method ?? "GET",
      scheme: this.scheme,
      host: this.host,
      path: e,
      headers: r,
      params: s,
      body: t?.body,
    });
  }
  async get(e, t) {
    return this.makeRequest("GET", e, t);
  }
  async post(e, t) {
    return this.makeRequest("POST", e, t);
  }
  async put(e, t) {
    return this.makeRequest("PUT", e, t);
  }
  async patch(e, t) {
    return this.makeRequest("PATCH", e, t);
  }
  async delete(e, t) {
    return this.makeRequest("DELETE", e, t);
  }
  async head(e, t) {
    return this.makeRequest("HEAD", e, t);
  }
  async makeRequest(e, t, r) {
    return jn(this.createRequest(t, { ...r, method: e }), { fetch: this.fetch });
  }
  constructor(e) {
    if (e.developerToken === void 0 || e.developerToken.trim() === "")
      throw new Error("Missing or empty developer token");
    ((this.developerToken = e.developerToken.trim()),
      (this.scheme = e.scheme ?? "https"),
      (this.host = e.host ?? Vv),
      (this.mediaUserToken = e.mediaUserToken),
      (this.fetchFunction = (e.fetch ?? globalThis?.fetch !== void 0) ? globalThis.fetch.bind(globalThis) : void 0));
  }
}
function No(i, e) {
  return $v(i)
    .map((t) => {
      switch (t.type) {
        case 1:
          return t.value in e ? encodeURIComponent(`${e[t.value]}`) : `{{${t.value}}}`;
        case 0:
        default:
          return t.value;
      }
    })
    .join("");
}
function $v(i) {
  try {
    return Ws(i);
  } catch (e) {
    throw e.message === "UNCLOSED_PARAMETER" ? new Error(`Unclosed parameter in path: "${i}"`) : e;
  }
}
function Ws(i, e = []) {
  if (i.startsWith("{{")) {
    const t = i.indexOf("}}");
    if (t === -1) throw new Error("UNCLOSED_PARAMETER");
    const r = { type: 1, value: i.slice(2, t) };
    return t + 2 < i.length ? Ws(i.slice(t + 2), [...e, r]) : [...e, r];
  } else {
    const t = i.indexOf("{{");
    return t === -1 ? [...e, { type: 0, value: i }] : Ws(i.slice(t), [...e, { type: 0, value: i.slice(0, t) }]);
  }
}
class qv extends Hv {
  isConfigured = !0;
  services;
  storefrontId = "us";
  get fetch() {
    return this.services.request.fetch;
  }
  get parameters() {
    return { storefront: this.storefrontId, storefrontId: this.storefrontId, storefrontID: this.storefrontId };
  }
  constructor(e) {
    if ($(e.host)) throw new y("mk-114", y.Reason.CONFIGURATION_ERROR, "Invalid API Host for MediaAPIClient");
    if ($(e.developerToken))
      throw new y("mk-115", y.Reason.CONFIGURATION_ERROR, "Invalid developerToken for MediaAPIClient");
    (super({ host: e.host, developerToken: e.developerToken, mediaUserToken: e.mediaUserToken }),
      (this.services = e.services),
      e.storefrontId !== void 0 && (this.storefrontId = e.storefrontId));
    const t = ["get", "post", "put", "patch", "delete", "head"];
    for (const r of t) {
      const s = this[r].bind(this);
      this[r] = async function (n, ...a) {
        return s(typeof n == "string" ? No(n, this.parameters) : n, ...a);
      }.bind(this);
    }
  }
  configure(e) {
    (e.host !== void 0 && (this.host = e.host),
      e.developerToken !== void 0 && (this.developerToken = e.developerToken),
      e.mediaUserToken !== void 0 && (this.mediaUserToken = e.mediaUserToken),
      e.storefrontId !== void 0 && (this.storefrontId = e.storefrontId));
  }
  createRequest(e, ...t) {
    return (typeof e == "string" && (e = No(e, this.parameters)), super.createRequest(e, ...t));
  }
}
const jv = (i, e) => {
    Lc.info("converting manifest URIs to absolute paths");
    const t = new URL(i);
    let r = e.replace(/URI="([^"]*)"/g, function (s, n) {
      return `URI="${new URL(n, t).href}"`;
    });
    return (
      (r = r.replace(/^(#EXT-X-STREAM-INF:[^\n]*\n)(.*$)/gim, function (s, n, a) {
        const o = new URL(a, t);
        return `${n}${o.href}`;
      })),
      r
    );
  },
  Wv = ["https://play.itunes.apple.com/", "https://linear.tv.apple.com/", "https://play-edge.itunes.apple.com"],
  Lc = u.createChild("manifest"),
  Uo = ke.register("mk-load-manifest-once");
class Gv {
  cache;
  services;
  personalizedManifests = !1;
  developerToken;
  mediaUserToken;
  isConfigured = !0;
  constructor(e) {
    ((this.services = e.services),
      (this.developerToken = e.developerToken),
      (this.mediaUserToken = e.mediaUserToken),
      (this.cache = e.cache ?? new Map()),
      (this.personalizedManifests = e.personalizedManifests ?? !1),
      Uo.configured && (this.personalizedManifests = Uo.enabled));
  }
  get fetch() {
    return this.services.request.fetch;
  }
  async fetchManifest(e) {
    return (Lc.info("fetching manifest at", e), this.personalizedManifests ? this.fetchForCache(e) : this.fetchOnly(e));
  }
  async getManifest(e) {
    return this.cache.get(e);
  }
  async setManifest(e, t) {
    this.cache.set(e, t);
  }
  async clearManifest(e) {
    const t = this.cache.get(e);
    return (this.cache.delete(e), t);
  }
  async clearAll() {
    this.cache.clear();
  }
  clear(e) {
    e ? this.clearManifest(e) : this.clearAll();
  }
  async fetchForCache(e) {
    const t = new Headers();
    Wv.some((l) => e.startsWith(l)) &&
      this.mediaUserToken !== void 0 &&
      (t.set("Authorization", `Bearer ${this.developerToken}`), t.set("media-user-token", this.mediaUserToken));
    const s = await this.fetch(e, { headers: t }),
      n = jv(e, await s.text()),
      a = s.headers.get("content-type") ?? void 0,
      o = { url: e, content: n, contentType: a };
    return (this.cache.set(e, o), o);
  }
  async fetchOnly(e) {
    const t = await this.fetch(e),
      r = await t.text(),
      s = t.headers.get("content-type") ?? void 0;
    return { url: e, content: r, contentType: s };
  }
  configure(e) {
    (e.developerToken !== void 0 && (this.developerToken = e.developerToken),
      Me(e, "mediaUserToken") && (this.mediaUserToken = e.mediaUserToken),
      e.personalizedManifests !== void 0 && (this.personalizedManifests = e.personalizedManifests),
      e.cache !== void 0 && (this.cache = e.cache));
  }
}
class Yv {
  services;
  get client() {
    return this.services.mediaAPI;
  }
  constructor(e) {
    this.services = e.services;
    const t = ["get", "post", "put", "patch", "delete", "head"];
    for (const r of t)
      this[r] = async function (s, ...n) {
        return xo(await this.client[r](s, ...n));
      }.bind(this);
  }
  async request(e, t, r) {
    return xo(
      await this.client.createRequest(e, { params: t, headers: r?.headers, method: r?.method, body: r?.body }).send(),
    );
  }
  async music(e, t, r) {
    const s = await this.request(e, t, r);
    return ((s.data = s.json), s);
  }
}
async function xo(i) {
  const e = {
    url: i.url,
    status: i.status,
    statusText: i.statusText,
    text: await i.text(),
    json: void 0,
    data: void 0,
    errors: void 0,
  };
  return (
    e.text.trim().length > 0 && ((e.json = await i.json()), (e.data = await i.data()), (e.errors = await i.errors())), e
  );
}
async function Fo(i, e) {
  const { mediaAPI: t } = e,
    r = await t.get("/v1/play/assets", { params: { ...i.playParams, keyFormat: "web" } });
  if (r.status === 500) throw new y("mk-153", y.Reason.SERVER_ERROR, { data: i });
  if (r.status === 403) {
    const n = await r.json(),
      a = n?.code === "40303" ? y.Reason.SUBSCRIPTION_ERROR : y.Reason.ACCESS_DENIED;
    throw new y("mk-154", a, { description: n?.title ?? n?.detail ?? "", data: i });
  }
  if (r.status !== 200) throw new y("mk-155", y.Reason.CONTENT_UNAVAILABLE, { data: i });
  return (await r.json())?.results?.assets ?? [];
}
async function zv(i, e) {
  const t = new Headers({
      Authorization: `Bearer ${e.developerToken}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Apple-Music-User-Token": `${e.mediaUserToken}`,
    }),
    r = String(i.playParams.id),
    s = i.isLibraryItem
      ? Object.fromEntries(
          [
            ["purchaseAdamId", i.playParams.purchasedId],
            ["subscriptionAdamId", od(r) ? r.slice(2) : i.playParams.catalogId],
            ["universalLibraryId", hi(r) ? r : void 0],
          ].filter(([, h]) => h !== void 0),
        )
      : { salableAdamId: r },
    n = e.request,
    a = n.buildRequest(e.endpoint, { method: "POST", body: JSON.stringify(s), headers: t }),
    o = await n.fetchJSON(a);
  if (o?.failureType !== void 0 && Xo(o.failureType) === y.Reason.AGE_VERIFICATION_REQUIRED) throw p.serverError(o);
  if (o?.songList === void 0 || o.songList.length === 0)
    throw new y("mk-160", y.Reason.CONTENT_UNAVAILABLE, {
      description: "Unable to load assets for MediaItem",
      data: i,
    });
  const l = o.songList[0];
  let c;
  if (Qv(l))
    c = {
      url: l["hls-playlist-url"],
      playlist: !0,
      encrypted: !0,
      keyServerURL: l["hls-key-server-url"],
      fairplayCertURL: l["hls-key-cert-url"],
      widevineCertURL: l["widevine-cert-url"],
    };
  else if (Xv(l))
    c = {
      url: l.assets[0].URL,
      playlist: !1,
      encrypted: !i.playRawAssetURL,
      keyServerURL: l["hls-key-server-url"],
      fairplayCertURL: l["hls-key-cert-url"],
      widevineCertURL: l["widevine-cert-url"],
    };
  else {
    const h = e.bitrate ?? 64,
      g = e.encoding ?? "cbcp",
      m = l.assets.find((P) => (P.flavor ?? "").endsWith(`${g}${h}`))?.URL;
    m !== void 0 &&
      (c = {
        url: m,
        playlist: !1,
        encrypted: !0,
        bitrate: h,
        encoding: g,
        keyServerURL: l["hls-key-server-url"],
        fairplayCertURL: l["hls-key-cert-url"],
        widevineCertURL: l["widevine-cert-url"],
      });
  }
  if (c === void 0)
    throw new y("mk-161", y.Reason.CONTENT_UNAVAILABLE, { description: "Unable to fetch asset from MZPlay", data: i });
  return c;
}
function Qv(i) {
  const e = i["hls-playlist-url"];
  return e !== void 0 && !$(e);
}
function Xv(i) {
  const e = i.assets[0];
  return i.assets.length === 1 && e !== void 0 && e.flavor === void 0 && !$(e.URL);
}
const Jv = /^(?:#EXT-X-SESSION-DATA:?)DATA-ID="([^"]+)".+VALUE="([^"]+)".*$/,
  Zv = /^com\.apple\.hls\./i;
async function eb(i, e) {
  if (!i.isUTS || !i.assetURL)
    throw new y("mk-167", y.Reason.INVALID_ARGUMENTS, { description: "Item is not an UTS item", data: i });
  const t = Si(i, e.playOptions);
  let r;
  try {
    r = await e.manifestManager.fetchManifest(t);
  } catch (n) {
    throw new y("mk-168", y.Reason.CONTENT_UNAVAILABLE, {
      description: "Unable to fetch HLS Playlist",
      data: i,
      origin: n,
    });
  }
  const s = {};
  for (const n of r.content.split(`
`)) {
    const a = n.match(Jv);
    a !== null && (s[a[1].replace(Zv, "")] = a[2]);
  }
  return s;
}
function Ko(i) {
  return Pr(i) ? "hls" : "progressive";
}
const tb = ke.register("mk-broadcast-radio-playback"),
  ib = ke.register("mk-hlsjs-song-playback"),
  Z = _.createChild("asset");
class rb {
  services;
  isConfigured = !0;
  _mzplayAssetEndpoint;
  get mzplayAssetEndpoint() {
    if (this._mzplayAssetEndpoint === void 0)
      throw new y("mk-147", y.Reason.CONFIGURATION_ERROR, { description: "MZPlay assets URL is not configured" });
    return this._mzplayAssetEndpoint;
  }
  _staticKeyURLs;
  get staticKeyURLs() {
    if (this._staticKeyURLs === void 0)
      throw new y("mk-143", y.Reason.CONFIGURATION_ERROR, { description: "Static Key URLs not configured" });
    return this._staticKeyURLs;
  }
  get keySystem() {
    if (this.services.runtime.preferredKeySystem === void 0)
      throw new y("mk-140", y.Reason.CONTENT_UNSUPPORTED, { description: "No DRM KeySytem available" });
    return this.services.runtime.preferredKeySystem;
  }
  constructor(e) {
    ((this.services = e.services),
      (this._mzplayAssetEndpoint = e.mzplayAssetEndpoint),
      (this._staticKeyURLs = e.staticKeyURLs));
  }
  async configure(e) {
    (Z.trace("MKPlayableAssetResolver.configure(...)", e),
      e?.mzplayAssetEndpoint !== void 0 && (this._mzplayAssetEndpoint = e.mzplayAssetEndpoint),
      e?.staticKeyURLs !== void 0 && (this._staticKeyURLs = e.staticKeyURLs));
  }
  async resolveAsset(e, t) {
    if ((Z.info(`Resolving asset for ${e}`, e, t), await this.shouldPlayPreview(e, t))) {
      Z.debug(`Resolving preview asset for ${e}`, e, t);
      const r = await this.resolvePreviewAsset(e, t);
      return (Z.debug(`Resolved preview asset for ${e}`, r), r);
    }
    if (!$(e.rawAssetUrl ?? "")) {
      Z.debug(`Resolving direct asset for ${e}`, e, t);
      const r = await this.resolveDirectURLAsset(e, t);
      return (Z.debug(`Resolved direct asset for ${e}`, r), r);
    }
    if (ed(e)) {
      Z.debug(`Resolving Broadcast Radio asset for ${e}`, e, t);
      const r = await this.resolveBroadcastRadioAsset(e, t);
      return (Z.debug(`Resolved Broadcast Radio asset for ${e}`, r), r);
    }
    if (e.isUTS) {
      Z.debug(`Resolving UTS asset for ${e}`, e, t);
      const r = await this.resolveUTSAsset(e, t);
      return (Z.debug(`Resolved UTS asset for ${e}`, r), r);
    }
    if ((Yi(e) || Zo(e)) && e.hasOffersHlsUrl) {
      Z.debug(`Resolving HLS Offer asset for ${e}`, e, t);
      const r = await this.resolveHLSOffersAsset(e, t);
      return (Z.debug(`Resolved HLS Offer asset for ${e}`, r), r);
    }
    if (e.isLiveRadioStation || e.isRadioEpisode || e.isLiveVideoStation) {
      Z.debug(`Resolving Live Radio asset for ${e}`, e, t);
      const r = await this.resolveRadioStationAsset(e, t);
      return (Z.debug(`Resolved Live Radio asset for ${e}`, r), r);
    }
    if (e.type === "song" && ib.enabled) {
      Z.debug(`Resolving Catalog Song asset for ${e}`, e, t);
      const r = await this.resolveCatalogSongAsset(e, t);
      return (Z.debug(`Resolved Catalog Song asset for ${e}`, r), r);
    }
    if (await this.isMediaAPIContentType(e, t)) {
      Z.debug(`Resolving MZPlay asset for ${e}`, e, t);
      const r = await this.resolveMZPlayWebAsset(e, t);
      return (Z.debug(`Resolved MZPlay asset for ${e}`, r), r);
    }
    throw new y("mk-145", y.Reason.CONTENT_UNSUPPORTED, {
      description: `Could not resolve asset for content type ${e.type}`,
      data: e,
    });
  }
  async resolvePreviewAsset(e, t) {
    if ((Z.debug(`Resolving preview asset for ${e}`, e, t), e.previewURL === void 0 || $(e.previewURL)))
      throw new y("mk-150", y.Reason.INVALID_ARGUMENTS, { description: "Missing previewURL for MediaItem", data: e });
    const r = e.attributes?.previews?.[0]?.url ? "progressive" : "hls";
    return {
      id: e.catalogId ?? e.id,
      encrypted: !1,
      assetURL: e.previewURL,
      contentType: this.assetContentType(e),
      item: e,
      delivery: r,
      hls: r === "hls",
      preview: !0,
    };
  }
  async resolveDirectURLAsset(e, t) {
    if ($(e.rawAssetUrl ?? ""))
      throw new y("mk-151", y.Reason.INVALID_ARGUMENTS, { description: "Missing rawAssetURL for MediaItem", data: e });
    const r = Ko(e.rawAssetUrl);
    return {
      id: e.catalogId ?? e.id,
      encrypted: !1,
      assetURL: e.rawAssetUrl,
      contentType: this.assetContentType(e),
      item: e,
      delivery: r,
      hls: r === "hls",
      preview: !1,
    };
  }
  async resolveBroadcastRadioAsset(e, t) {
    if (!tb.enabled) throw new y("mk-152", y.Reason.CONTENT_UNSUPPORTED, { data: e });
    const r = await Fo(e, { mediaAPI: this.services.mediaAPI });
    if (r === void 0 || r.length === 0)
      throw new y("mk-156", y.Reason.CONTENT_UNAVAILABLE, {
        description: "No Broadcast RadioStation assets returned from the server",
        data: e,
      });
    return {
      id: e.catalogId ?? e.id,
      encrypted: !1,
      assetURL: r[0].url,
      contentType: this.assetContentType(e),
      item: e,
      delivery: "icy",
      hls: !1,
      preview: !1,
    };
  }
  async resolveHLSOffersAsset(e, t) {
    await this.assertSubscription(e, t);
    try {
      return {
        id: e.catalogId ?? e.id,
        encrypted: !0,
        assetURL: e.attributes?.assetUrl ?? e.attributes.offers?.[0].hlsUrl,
        contentType: this.assetContentType(e),
        keySystem: this.keySystem,
        keyServerURL: this.staticKeyURLs["hls-key-server-url"],
        keyCertURL:
          this.keySystem === "fairplay"
            ? this.staticKeyURLs["hls-key-cert-url"]
            : this.staticKeyURLs["widevine-cert-url"],
        item: e,
        delivery: "hls",
        hls: !0,
        preview: !1,
      };
    } catch (r) {
      throw new y("mk-144", y.Reason.CONTENT_UNSUPPORTED, {
        description: "Unable to play HLS offers",
        data: e,
        origin: r,
      });
    }
  }
  async resolveRadioStationAsset(e, t) {
    const r = await Fo(e, { mediaAPI: this.services.mediaAPI });
    if (r === void 0 || r.length === 0)
      throw new y("mk-148", y.Reason.CONTENT_UNAVAILABLE, {
        description: "No RadioStation assets returned from the server",
        data: e,
      });
    const s = r[0];
    return (
      r.length > 1 && Z.warn("Multiple RadioStation assets returned from the server"),
      {
        id: e.catalogId ?? e.id,
        encrypted: !0,
        assetURL: s.url,
        contentType: this.assetContentType(e),
        keySystem: this.keySystem,
        keyServerURL: s.keyServerUrl,
        keyCertURL: this.keySystem === "fairplay" ? s.fairPlayKeyCertificateUrl : s.widevineKeyCertificateUrl,
        item: e,
        delivery: "hls",
        hls: !0,
        preview: !1,
      }
    );
  }
  async resolveCatalogSongAsset(e, t) {
    await this.assertSubscription(e, t);
    const r = this.keySystem,
      s = await this.services.mediaAPI.get("/v1/play/assets", {
        params: {
          ...e.playParams,
          includeLicenseUrls: !0,
          hlsEncryption: t?.hlsEncryption ?? "CBC",
          ...(t?.hlsEnhancedAsset ? { hlsProfile: "enhancedHls" } : {}),
        },
      }),
      { results: n } = await s.json();
    if (n?.assets === void 0 || n.assets.length === 0) throw new y("mk-169", y.Reason.CONTENT_UNAVAILABLE, { data: e });
    const a = n.assets[0];
    return (
      n.assets.length > 1 && Z.warn("Multiple MediaAPI assets returned from the server"),
      {
        id: e.catalogId ?? e.id,
        encrypted: !0,
        assetURL: a.url,
        contentType: this.assetContentType(e),
        keySystem: r,
        keyServerURL: a.keyServerUrl,
        keyCertURL: r === "fairplay" ? a.fairPlayKeyCertificateUrl : a.widevineKeyCertificateUrl,
        item: e,
        delivery: "hls",
        hls: !0,
        preview: !1,
      }
    );
  }
  async resolveMZPlayWebAsset(e, t) {
    await this.assertSubscription(e, t);
    const r = this.keySystem,
      s = await zv(e, {
        bitrate: t?.bitrate,
        request: this.services.request,
        endpoint: this.mzplayAssetEndpoint,
        encoding: r === "fairplay" ? "cbcp" : "ctrp",
        developerToken: this.services.mediaAPI.developerToken,
        mediaUserToken: this.services.mediaAPI.mediaUserToken,
      });
    if (!s.encrypted) {
      const a = Ko(s.url);
      return {
        id: e.catalogId ?? e.id,
        encrypted: !1,
        assetURL: s.url,
        contentType: this.assetContentType(e),
        item: e,
        delivery: a,
        hls: a === "hls",
        preview: !1,
      };
    }
    const n = s.playlist || "encoding" in s ? "hls" : "progressive";
    return {
      id: e.catalogId ?? e.id,
      encrypted: !0,
      assetURL: s.url,
      contentType: this.assetContentType(e),
      keySystem: r,
      keyServerURL: s.keyServerURL,
      keyCertURL: r === "fairplay" ? s.fairplayCertURL : s.widevineCertURL,
      item: e,
      delivery: n,
      hls: n === "hls",
      preview: !1,
    };
  }
  async resolveUTSAsset(e, t) {
    if (!e.isUTS)
      throw new y("mk-162", y.Reason.INVALID_ARGUMENTS, { description: "MediaItem is not an UTS item", data: e });
    const r = e.attributes?.assets;
    if (r === void 0)
      throw new y("mk-163", y.Reason.INVALID_ARGUMENTS, { description: "Missing UTS asset data", data: e });
    const s = ke.register("mk-hlsjs-interstitial-playback"),
      n = { webbrowser: !0 };
    s.enabled && (n.supportsInterstitials = !0);
    const a = gr(e.assetURL, n);
    e.assetURL = a;
    const o = await eb(e, {
      manifestManager: this.services.manifest,
      playOptions: { bingeWatching: t?.bingeWatching },
    });
    return {
      id: e.id,
      encrypted: !0,
      assetURL: a,
      contentType: this.assetContentType(e),
      keySystem: this.keySystem,
      keyServerURL: r.fpsKeyServerUrl,
      keyCertURL: this.keySystem === "fairplay" ? r.fpsCertificateUrl : r.wideVineCertificateUrl,
      item: e,
      meta: o,
      delivery: "hls",
      hls: !0,
      preview: !1,
    };
  }
  async isMediaAPIContentType(e, t) {
    return kl.includes(e.type);
  }
  assetContentType(e) {
    return zu(e) ? "audio" : "video";
  }
  async isPlayable(e, t) {
    return e.isUTS
      ? !0
      : (await this.isMediaAPIContentType(e, t))
        ? e.isLiveRadioStation || e.isRadioEpisode || e.hasOffersHlsUrl
          ? !0
          : ["song", "musicVideo", "musicMovie"].includes(e.type)
            ? e.playParams !== void 0
            : !$(e.rawAssetUrl ?? "") || !$(e.previewURL ?? "")
        : !1;
  }
  async shouldPlayPreview(e, t) {
    return e.isLiveRadioStation ||
      e.isRadioEpisode ||
      e.isLiveVideoStation ||
      e.rawAssetUrl ||
      (e.isPodcastEpisode && Yi(e) && e.hasOffersHlsUrl) ||
      e.isUTS ||
      e.isLibraryItem
      ? !1
      : t?.previewOnly === !0 || !(await this.isPlayable(e))
        ? !0
        : $(e.rawAssetUrl ?? "")
          ? t?.subscription !== !0
            ? !0
            : e.playParams?.hasDrm === !1
              ? !1
              : !this.services.runtime.isDRMAvailable && !$(e.previewURL ?? "")
          : !1;
  }
  async assertSubscription(e, t) {
    if (this.services.mediaAPI.mediaUserToken === void 0)
      throw new y("mk-159", y.Reason.AUTHORIZATION_ERROR, { description: "Authorization required", data: e });
    if (!(e.isPodcastEpisode && Yi(e) && e.hasOffersHlsUrl) && t?.subscription !== !0)
      throw new y("mk-149", y.Reason.SUBSCRIPTION_ERROR, { description: "Subscription required for content", data: e });
  }
}
const sb = _.createChild("license");
class Wn {
  isConfigured = !0;
  logger = sb;
  services;
  _developerToken;
  get developerToken() {
    return this._developerToken;
  }
  _mediaUserToken;
  get mediaUserToken() {
    return this._mediaUserToken;
  }
  get keySystem() {
    return this.services.runtime.preferredKeySystem;
  }
  get keySystemId() {
    return Y[this.keySystem];
  }
  constructor(e) {
    ((this.services = e.services),
      (this._developerToken = e.developerToken),
      (this._mediaUserToken = e.mediaUserToken));
  }
  configure(e) {
    (e.developerToken !== void 0 && (this._developerToken = e.developerToken),
      (this._mediaUserToken = e.mediaUserToken));
  }
  createChallengeHeaders(e, t, r) {
    const s = {
      Authorization: `Bearer ${this.developerToken}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(this.mediaUserToken ? { "X-Apple-Music-User-Token": this.mediaUserToken } : {}),
    };
    return (this.services.runtime.preferredKeySystem === "widevine" && (s["X-Apple-Renewal"] = !0), new Headers(s));
  }
  assertDeveloperToken() {
    if (this.developerToken === void 0 || $(this.developerToken))
      throw new y("mk-175", y.Reason.CONTENT_RESTRICTED, {
        description: "No developer token configured for resolving playback licenses",
      });
  }
  assertUserToken() {
    if (this.mediaUserToken === void 0 || $(this.mediaUserToken))
      throw new y("mk-176", y.Reason.CONTENT_RESTRICTED, {
        description: "No user token configured for resolving playback licenses",
      });
  }
  async makeServerRequest(e, t, r) {
    let s;
    try {
      (this.logger.debug(`Making license request to ${e} with URI ${t}`),
        (s = await this.services.request.fetch(new Request(e, r))));
    } catch (n) {
      throw (
        this.logger.error(`Failed to make license request to ${e} with URI ${t}`),
        new y("mk-174", y.Reason.MEDIA_LICENSE, { data: { url: e, keyuri: t }, origin: n })
      );
    }
    if (!s.ok)
      try {
        this.handleServerError(await s.json());
      } catch {
        this.handleServerError();
      }
    return await s.json();
  }
  handleServerError(e) {
    const t = e?.status ?? e?.errorCode ?? 0,
      r = Xo(t) || y.Reason.MEDIA_LICENSE,
      s = e?.dialog,
      n = e?.message ?? e?.customerMessage ?? e?.errorMessage ?? r;
    throw s !== void 0
      ? new tn({ ...e, status: t, message: n, dialog: s })
      : new y("mk-183", r, { description: n, data: { status: t, message: n, context: e } });
  }
}
class nb extends Wn {
  lastKeyId = 0;
  async isCompatible(e, t) {
    return (
      (e.keyURLs?.["hls-key-server-url"] ?? "").endsWith("/podcast/hls/license/streaming/start") || e.hasOffersHlsUrl
    );
  }
  async requestLicense(e, t, r) {
    (this.assertDeveloperToken(), this.assertUserToken());
    const s = e.keyURLs?.["hls-key-server-url"],
      n = await this.makeServerRequest(s, t.keyuri, {
        method: "POST",
        headers: this.createChallengeHeaders(e, t, r ?? {}),
        body: JSON.stringify(this.createChallengeBody(e, t, r ?? void 0)),
      }),
      a = n["license-responses"]?.[0];
    if (a === void 0)
      throw new y("mk-179", y.Reason.MEDIA_LICENSE, {
        description: "Server did not return any license keys",
        data: { body: n },
      });
    if (a.status !== 0)
      throw new y("mk-184", y.Reason.SERVER_ERROR, {
        description: `License server responded with code '${a.status ?? "unknown"}'`,
        data: { body: n },
      });
    return a;
  }
  async revokeLicense(e, t, r) {}
  createChallengeBody(e, t, r) {
    const s = (this.lastKeyId += 1),
      n = typeof t.licenseChallenge == "string" ? t.licenseChallenge : Xe(t.licenseChallenge);
    return {
      version: 1,
      "license-requests": [
        { id: s, "adam-id": e.catalogId ?? e.id, challenge: n, uri: t.keyuri, "key-system": this.keySystemId },
      ],
    };
  }
}
class ab extends Wn {
  lastKeyId = 0;
  async isCompatible(e, t) {
    const r = e.keyURLs?.["hls-key-server-url"] ?? "";
    return (
      r.endsWith("/WebObjects/MZPlay.woa/wa/fpsRequest") ||
      r.endsWith("/WebObjects/MZPlayLocal.woa/wa/fpsRequest") ||
      r.endsWith("/WebObjects/MZPlay.woa/hls/anonymous/fpsRequest") ||
      r.endsWith("/WebObjects/MZPlayLocal.woa/hls/anonymous/fpsRequest") ||
      r.endsWith("/v1/hls/streaming-key-delivery") ||
      r.endsWith("/v1/hls/anonymous/streaming-key-delivery")
    );
  }
  async requestLicense(e, t, r) {
    (this.assertDeveloperToken(), this.isAnonymousPlayback(e) || this.assertUserToken());
    const s = e.keyURLs?.["hls-key-server-url"],
      n = await this.makeServerRequest(s, t.keyuri, {
        method: "POST",
        headers: this.createChallengeHeaders(e, t, r),
        body: JSON.stringify(this.createChallengeBody(e, t, { ...r, "lease-action": "start" })),
      }),
      a = n["streaming-response"]?.["streaming-keys"][0];
    if (a === void 0)
      throw new y("mk-180", y.Reason.MEDIA_LICENSE, {
        description: "Server did not return any license keys",
        data: { body: n },
      });
    if (a.status !== 0)
      throw new tn({ status: a.status, dialog: { message: "Error acquiring license" } }, y.Reason.MEDIA_LICENSE);
    return a;
  }
  async revokeLicense(e, t, r) {
    (this.assertDeveloperToken(), this.isAnonymousPlayback(e) || this.assertUserToken());
    const s = e.keyURLs?.["hls-key-server-url"];
    try {
      await this.makeServerRequest(s, t.keyuri, {
        method: "POST",
        headers: this.createChallengeHeaders(e, t, r),
        body: JSON.stringify(this.createChallengeBody(e, t, { ...r, "lease-action": "stop" })),
      });
    } catch (n) {
      this.logger.warn("Revoke license request failed", n);
    }
  }
  createChallengeBody(e, t, r) {
    const s = (this.lastKeyId += 1),
      n = typeof t.licenseChallenge == "string" ? t.licenseChallenge : Xe(t.licenseChallenge);
    return {
      "streaming-request": {
        version: 1,
        "streaming-keys": [
          {
            "lease-action": r["lease-action"],
            id: s,
            challenge: n,
            uri: t.keyuri,
            "key-system": this.keySystemId,
            stkn: r.stkn,
            ...e.keyServerQueryParameters,
          },
        ],
      },
    };
  }
  isAnonymousPlayback(e) {
    const t = e.keyURLs?.["hls-key-server-url"] ?? "";
    return t === "" || t.includes("/hls/anonymous");
  }
}
class ob extends Wn {
  async isCompatible(e, t) {
    const r = e.keyURLs?.["hls-key-server-url"] ?? "";
    return (
      r.includes("/WebObjects/MZPlay.woa/wa/acquireWebPlaybackLicense") ||
      r.includes("/WebObjects/MZPlay.woa/web/radio/versions/1/license") ||
      r.includes("/v1/radio/streaming-key-delivery")
    );
  }
  async requestLicense(e, t, r) {
    (this.assertDeveloperToken(), this.assertUserToken());
    const s = { userInitiated: r?.userInitiated ?? !1 },
      n = e.keyURLs["hls-key-server-url"];
    return await this.makeServerRequest(n, t.keyuri, {
      method: "POST",
      headers: this.createChallengeHeaders(e, t, s),
      body: JSON.stringify(this.createChallengeBody(e, t, s)),
    });
  }
  async revokeLicense(e, t, r) {}
  createChallengeBody(e, t, r) {
    const s = typeof t.licenseChallenge == "string" ? t.licenseChallenge : Xe(t.licenseChallenge);
    return {
      adamId: e.catalogId ?? "-1",
      isLibrary: e.isLibrary,
      "user-initiated": r.userInitiated,
      challenge: s,
      uri: t.keyuri,
      "key-system": this.keySystemId,
    };
  }
}
class lb {
  isConfigured = !0;
  children;
  constructor(e) {
    this.children = new Set(e.managers ?? []);
  }
  configure(e) {
    for (const t of this.children.values()) t.configure(e);
  }
  async isCompatible(...e) {
    return (await this.findManager(...e)) !== void 0;
  }
  async requestLicense(e, t, r) {
    const s = await this.findManager(e, t, r);
    if (s === void 0)
      throw new y("mk-177", y.Reason.MEDIA_LICENSE, { description: `Unable to request license for ${e}` });
    return s.requestLicense(e, t, r);
  }
  async revokeLicense(e, t, r) {
    const s = await this.findManager(e, t, r);
    if (s === void 0)
      throw new y("mk-178", y.Reason.MEDIA_LICENSE, { description: `Unable to revoke license for ${e}` });
    return s.revokeLicense(e, t, r);
  }
  async findManager(e, t, r) {
    for (const s of this.children) if (await s.isCompatible(e, t, r)) return s;
  }
}
function cb(i) {
  const e = i.configurations,
    { runtime: t, request: r, dispatcher: s, store: n } = i.services,
    a = new qv({ ...e.mediaAPIClient, services: { request: r } }),
    o = new Yv({ ...e.mediaAPIAccess, services: { mediaAPI: a } }),
    l = new Gv({ ...e.manifestManager, services: { request: r } }),
    c = { streaming: ab, batch: nb, web: ob },
    h = (e.licenseManager.include ?? ["streaming", "batch", "web"]).map(function (Jt) {
      return new c[Jt]({
        services: { runtime: t, request: r },
        developerToken: e.licenseManager.developerToken,
        mediaUserToken: e.licenseManager.mediaUserToken,
      });
    }),
    g = new lb({
      services: { runtime: t, request: r },
      developerToken: e.licenseManager.developerToken,
      mediaUserToken: e.licenseManager.mediaUserToken,
      managers: h,
    }),
    m = new rb({ ...e.assetResolver, services: { runtime: t, request: r, mediaAPI: a, manifest: l } }),
    P = new hv(s, e.bitrateCalculator?.bitrate),
    W = new yv({ services: { runtime: t } }),
    ce = new Pv({ ...e.itemLoader, services: { mediaAPI: a } }),
    J = new Mr({ services: { dispatcher: s }, trackers: e.playActivity?.trackers ?? [] }),
    Re = new Lr({
      services: {
        runtime: t,
        request: r,
        dispatcher: s,
        store: n,
        player: W,
        manifest: l,
        assetResolver: m,
        bitrateCalculator: P,
      },
      playerOptions: ub({
        services: {
          runtime: t,
          request: r,
          dispatcher: s,
          manifest: l,
          license: g,
          bitrateCalculator: P,
          playActivity: J,
          store: n,
        },
        ...e.mediaItemPlayback,
      }),
    });
  return {
    runtime: t,
    request: r,
    dispatcher: s,
    mediaAPIClient: a,
    mediaAPIAccess: o,
    playActivity: J,
    itemLoader: ce,
    manifest: l,
    license: g,
    assetResolver: m,
    player: W,
    mediaItemPlayback: Re,
    bitrateCalculator: P,
  };
}
function Bo(i, e) {
  return (
    e.storefrontId !== void 0 &&
      (i.mediaAPIClient.configure({ storefrontId: e.storefrontId }),
      i.itemLoader.configure({ storefrontId: e.storefrontId })),
    e.mediaUserToken !== void 0 &&
      (i.mediaAPIClient.configure({ mediaUserToken: e.mediaUserToken }),
      i.manifest.configure({ mediaUserToken: e.mediaUserToken }),
      i.license.configure({ mediaUserToken: e.mediaUserToken })),
    i
  );
}
function ub(i) {
  const { services: e } = i;
  return {
    tokens: i.tokens,
    bag: i.bag,
    context: i.context ?? {},
    autoplayEnabled: i.autoplayEnabled,
    privateEnabled: i.privateEnabled,
    siriInitiated: i.siriInitiated,
    services: {
      runtime: e.runtime,
      request: e.request,
      dispatcher: e.dispatcher,
      manifest: e.manifest,
      license: e.license,
      bitrateCalculator: e.bitrateCalculator,
    },
    playbackServices: {
      getRTCStreamingTracker: () => e.playActivity.getTrackerByType(wc),
      hasMusicSubscription: async function () {
        return e.store?.storekit?.hasMusicSubscription() ?? !1;
      },
    },
  };
}
var db = Object.defineProperty,
  hb = Object.getOwnPropertyDescriptor,
  zt = (i, e, t, r) => {
    for (var s = hb(e, t), n = i.length - 1, a; n >= 0; n--) (a = i[n]) && (s = a(e, t, s) || s);
    return (s && db(e, t, s), s);
  };
const pb = [
    p.Reason.AGE_VERIFICATION_REQUIRED,
    p.Reason.CONTENT_EQUIVALENT,
    p.Reason.CONTENT_RESTRICTED,
    p.Reason.CONTENT_UNAVAILABLE,
    p.Reason.CONTENT_UNSUPPORTED,
    p.Reason.SERVER_ERROR,
    p.Reason.SUBSCRIPTION_ERROR,
    p.Reason.UNSUPPORTED_ERROR,
    p.Reason.USER_INTERACTION_REQUIRED,
  ],
  fb = br.register("mk-bag-features-overrides");
class Rt {
  app;
  capabilities;
  context = {};
  _playbackMode = Ke.MIXED_CONTENT;
  _autoplayEnabled = !1;
  id;
  prefix;
  privateEnabled = !1;
  siriInitiated = !1;
  sourceType = ws.MUSICKIT;
  get version() {
    return cc();
  }
  playbackActions;
  guid;
  _bag = q;
  playbackControllers = {};
  _playbackController;
  get playbackController() {
    return this._playbackController;
  }
  _queue;
  services;
  _whenConfigured = void 0;
  constructor(e) {
    ((this.id = $t()), km(e.app));
    const { developerToken: t } = e;
    if (typeof t != "string" || t.trim() === "")
      throw new p(p.Reason.CONFIGURATION_ERROR, "Missing or empty developer token");
    Object.assign(q.features, Od(e.features));
    const r = fb.get();
    (r && (L.warn("Overriding bag.features with", r), (q.features = { ...q.features, ...r })),
      Object.assign(q.autoplay, e.autoplay),
      Object.assign(q.app, e.app),
      Object.assign(q.urls, e.urls),
      L.debug("Instance Configuration: ", q));
    const s = ["playbackActions", "guid", "playbackMode", "privateEnabled", "siriInitiated", "sourceType"];
    for (const c of s) c in e && (Me(this, `_${c}`) ? (this[`_${c}`] = e[c]) : (this[c] = e[c]));
    ("prefix" in e && /^(?:web|preview)$/.test(e.prefix || "") && (this.prefix = q.prefix = e.prefix),
      this.configureLogger(e));
    const n = ag(t, e);
    let a = "amp-api.music.apple.com",
      o = {
        "hls-key-cert-url": "https://s.mzstatic.com/skdtool_2021_certbundle.bin",
        "hls-key-server-url": "https://play.itunes.apple.com/WebObjects/MZPlay.woa/wa/acquireWebPlaybackLicense",
        "widevine-cert-url": "https://play.itunes.apple.com/WebObjects/MZPlay.woa/wa/widevineCert",
      };
    this.realm === ie.PODCAST &&
      ((a = "amp-api.podcasts.apple.com"),
      (o = {
        "hls-key-cert-url": "https://s.mzstatic.com/skdtool_2021_certbundle.bin",
        "hls-key-server-url": "https://play.itunes.apple.com/WebObjects/MZPlay.woa/podcast/hls/license/streaming/start",
        "widevine-cert-url": "https://play.itunes.apple.com/WebObjects/MZPlay.woa/wa/widevineCert",
      }));
    let l = !1;
    if (
      (this.realm === ie.TV && (l = !0),
      (this.services = cb({
        services: { ...e.services, store: n },
        configurations: {
          mediaAPIClient: {
            host: a,
            developerToken: t,
            mediaUserToken: n.musicUserToken,
            storefrontId: this.storefrontId,
          },
          itemLoader: { storefrontId: n?.storefrontId, fetchContainerPages: !!q.features["fetch-container-pages"] },
          manifestManager: { developerToken: t, mediaUserToken: n.musicUserToken, personalizedManifests: l },
          licenseManager: { developerToken: t, mediaUserToken: n.musicUserToken },
          assetResolver: {
            staticKeyURLs: o,
            mzplayAssetEndpoint: `https://${ki("play")}/WebObjects/MZPlay.woa/wa/webPlayback`,
          },
          bitrateCalculator: { bitrate: e.bitrate },
          playActivity: { trackers: e.playActivityAPI },
          mediaItemPlayback: {
            bag: q,
            tokens: w,
            context: this.context,
            autoplayEnabled: this.autoplayEnabled,
            privateEnabled: this.privateEnabled,
            siriInitiated: this.siriInitiated,
            playbackMode: this.playbackMode,
          },
        },
      })),
      (this.capabilities = new iv(this.services.dispatcher)),
      this._initializeInternalEventHandling(),
      L.info(`MusicKit JS Version: ${this.version}`),
      L.info("InstanceId", this.id),
      L.debug("Link Parameters", e.linkParameters),
      q.app && L.debug("App", q.app),
      e.userToken)
    ) {
      const { userToken: c } = e;
      typeof c == "function" ? (w.dynamicMusicUserToken = c) : (this.musicUserToken = c);
    }
  }
  setOptions(e) {}
  get developerToken() {
    return w.developerToken;
  }
  get api() {
    return this.services.mediaAPIAccess;
  }
  get audioTracks() {
    return this._mediaItemPlayback.audioTracks;
  }
  get authorizationStatus() {
    return w.authorizationStatus;
  }
  get bitrate() {
    return this.services.bitrateCalculator.bitrate;
  }
  set bitrate(e) {
    this.services.bitrateCalculator.bitrate = e;
  }
  get browserSupportsPictureInPicture() {
    return ll();
  }
  get browserSupportsVideoDrm() {
    return this.services.runtime.isDRMAvailable;
  }
  get cid() {
    return this.realm === ie.TV || this.sourceType !== ws.MUSICKIT ? w.cid : !1;
  }
  get continuous() {
    return this._playbackController?.continuous ?? !1;
  }
  set continuous(e) {
    this.getPlaybackController().continuous = e;
  }
  get autoplayEnabled() {
    return this._autoplayEnabled;
  }
  set autoplayEnabled(e) {
    (this.realm !== ie.MUSIC && (e = !1),
      e !== this.autoplayEnabled &&
        ((this._autoplayEnabled = e),
        this.services.dispatcher.publish(k.autoplayEnabledDidChange, this.autoplayEnabled)));
  }
  get currentAudioTrack() {
    return this._mediaItemPlayback.currentAudioTrack;
  }
  set currentAudioTrack(e) {
    this._mediaItemPlayback.currentAudioTrack = e;
  }
  get currentPlaybackDuration() {
    return this._mediaItemPlayback.currentPlaybackDuration;
  }
  get currentPlaybackProgress() {
    return this._mediaItemPlayback.currentPlaybackProgress;
  }
  get currentPlaybackTime() {
    return this._mediaItemPlayback.currentPlaybackTime;
  }
  get currentPlayingDate() {
    return this._mediaItemPlayback.currentPlayingDate;
  }
  get isPlayingAtLiveEdge() {
    return this._mediaItemPlayback.isPlayingAtLiveEdge;
  }
  get seekableTimeRanges() {
    return this._mediaItemPlayback.seekableTimeRanges;
  }
  get currentPlaybackTimeRemaining() {
    return this._mediaItemPlayback.currentPlaybackTimeRemaining;
  }
  get currentTextTrack() {
    return this._mediaItemPlayback.currentTextTrack;
  }
  set currentTextTrack(e) {
    this._mediaItemPlayback.currentTextTrack = e;
  }
  get isAuthorized() {
    return w.isAuthorized;
  }
  get isPlaying() {
    return this._playbackController?.isPlaying ?? !1;
  }
  get isRestricted() {
    return w.isRestricted;
  }
  get isU13() {
    return w.isU13;
  }
  get metricsClientId() {
    return w.metricsClientId;
  }
  set metricsClientId(e) {
    w.metricsClientId = e;
  }
  get musicUserToken() {
    return w.musicUserToken;
  }
  set musicUserToken(e) {
    (e && w.musicUserToken === e) || (w.musicUserToken = e);
  }
  updateUserTokenFromStorage(e) {
    return w.updateUserTokenFromStorage(e);
  }
  whenReflectionComplete() {
    return w.storekit.whenReflectionComplete();
  }
  get needsGDPR() {
    return w.needsGDPR;
  }
  get nowPlayingItem() {
    return this._mediaItemPlayback.nowPlayingItem;
  }
  get currentTimedMetadata() {
    return this._mediaItemPlayback.currentTimedMetadata;
  }
  get nowPlayingItemIndex() {
    return this._playbackController?.nowPlayingItemIndex ?? -1;
  }
  get playbackMode() {
    return this._playbackMode;
  }
  set playbackMode(e) {
    if (Object.values(Ke).indexOf(e) === -1) return;
    const t = e === Ke.PREVIEW_ONLY,
      r = this.services.mediaItemPlayback;
    (r && (r.previewOnly = t),
      this._playbackMode !== e &&
        ((this._playbackMode = e), this._playbackController !== void 0 && (this._playbackController.playbackMode = e)));
  }
  get playbackRate() {
    return this._mediaItemPlayback.playbackRate;
  }
  set playbackRate(e) {
    this._mediaItemPlayback.playbackRate = e;
  }
  get defaultPlaybackRate() {
    return this._mediaItemPlayback.defaultPlaybackRate;
  }
  set defaultPlaybackRate(e) {
    this._mediaItemPlayback.defaultPlaybackRate = e;
  }
  get playbackState() {
    return this._mediaItemPlayback.playbackState;
  }
  get playbackTargetAvailable() {
    return this._mediaItemPlayback.playbackTargetAvailable;
  }
  get playbackTargetIsWireless() {
    return this._mediaItemPlayback.playbackTargetIsWireless;
  }
  get previewOnly() {
    return this.playbackMode === Ke.PREVIEW_ONLY;
  }
  set previewOnly(e) {
    this.playbackMode = e ? Ke.PREVIEW_ONLY : Ke.MIXED_CONTENT;
  }
  get queue() {
    return this._playbackController?.queue;
  }
  get queueIsEmpty() {
    return this._playbackController?.queue?.isEmpty ?? !0;
  }
  get realm() {
    return w.realm;
  }
  get repeatMode() {
    return this._playbackController?.repeatMode ?? Ie.none;
  }
  set repeatMode(e) {
    this.getPlaybackController().repeatMode = e;
  }
  set requestUserToken(e) {
    w.requestUserToken = e;
  }
  get restrictedEnabled() {
    return w.restrictedEnabled;
  }
  set restrictedEnabled(e) {
    w.restrictedEnabled = e;
  }
  get supportsPreviewImages() {
    return this._mediaItemPlayback.supportsPreviewImages;
  }
  get seekSeconds() {
    return this._playbackController?.seekSeconds;
  }
  set shuffle(e) {
    this.getPlaybackController().shuffle = e;
  }
  get shuffleMode() {
    return this._playbackController?.shuffleMode ?? Ln.off;
  }
  set shuffleMode(e) {
    this.getPlaybackController().shuffleMode = e;
  }
  get storefrontCountryCode() {
    return w.storefrontCountryCode;
  }
  get subscribeURL() {
    return w.subscribeURL;
  }
  get subscribeFamilyURL() {
    return w.subscribeFamilyURL;
  }
  get subscribeIndividualURL() {
    return w.subscribeIndividualURL;
  }
  get subscribeStudentURL() {
    return w.subscribeStudentURL;
  }
  get textTracks() {
    return this._mediaItemPlayback.textTracks;
  }
  get videoContainerElement() {
    return this.context.videoContainerElement;
  }
  set videoContainerElement(e) {
    this.context.videoContainerElement = e;
  }
  get videoTracks() {
    return this._mediaItemPlayback.videoTracks;
  }
  get currentVideoTrack() {
    return this._mediaItemPlayback.currentVideoTrack;
  }
  set currentVideoTrack(e) {
    this._mediaItemPlayback.currentVideoTrack = e;
  }
  get volume() {
    return this._mediaItemPlayback.volume;
  }
  set volume(e) {
    this._mediaItemPlayback.volume = e;
  }
  get storefrontId() {
    return w.storefrontId;
  }
  set storefrontId(e) {
    w.storefrontId = e;
  }
  get _mediaItemPlayback() {
    return this.services.mediaItemPlayback;
  }
  getPlaybackController() {
    if ((L.trace("MKInstance.getPlaybackController()", this._playbackController), this._playbackController === void 0))
      throw new p(p.Reason.INTERNAL_ERROR, "No PlaybackController active");
    return this._playbackController;
  }
  async setPlaybackController(e) {
    return (
      L.trace("MKInstance.setPlaybackController()", e),
      this._playbackController === e ||
        (this._playbackController !== void 0 && (await this._playbackController.deactivate()),
        (e.autoplayEnabled = this._autoplayEnabled),
        await e.activate(),
        (this.capabilities.controller = e),
        this.capabilities.updateChecker(e.hasCapabilities),
        (this._playbackController = e)),
      e
    );
  }
  addEventListener(e, t, r = {}) {
    return uv(this.services.dispatcher, e, t, r);
  }
  async authorize() {
    return (this.deferPlayback(), w.authorize());
  }
  canAuthorize() {
    return this.services.runtime.isDRMAvailable && !this.isAuthorized;
  }
  canUnauthorize() {
    return this.services.runtime.isDRMAvailable && this.isAuthorized;
  }
  async changeToMediaAtIndex(e) {
    this._isPlaybackSupported() &&
      (await this.validateAuthorization(),
      this.signalChangeItemIntent(),
      await this.getPlaybackController().changeToMediaAtIndex(e));
  }
  async changeToMediaItem(e) {
    (L.debug("instance.changeToMediaItem", e),
      this._isPlaybackSupported() &&
        (await this.validateAuthorization(),
        this.signalChangeItemIntent(),
        await this.getPlaybackController().changeToMediaItem(e)));
  }
  async changeUserStorefront(e) {
    this.storefrontId = e;
  }
  async cleanup() {
    (this.services.mediaItemPlayback.destroy(), this.signalIntent({ endReasonType: I.EXITED_APPLICATION }));
    const e = Object.keys(this.playbackControllers).map((t) => this.playbackControllers[t].destroy());
    try {
      await Promise.all(e);
    } catch (t) {
      L.error("Error cleaning up controller", t);
    }
    this.services.dispatcher.unsubscribeAll();
  }
  async configure(e) {
    await this.setPlaybackController(this.getPlaybackControllerByType(nt.serial));
    const { promise: t, resolve: r } = Tr();
    ((this._whenConfigured = t),
      await w.storekit.whenAuthCompleted,
      e?.storefrontId !== void 0 && (this.storefrontId = e.storefrontId),
      e?.utsAPIClient !== void 0 && (this.services.utsAPIClient = e.utsAPIClient),
      await this.configurePlayActivity(),
      this._initializeExternalEventPublishing(),
      r());
  }
  deferPlayback() {
    (L.debug("deferPlayback", this._playbackController), Zp());
  }
  async me() {
    try {
      return await w.storekit.me();
    } catch {
      return Promise.reject(new p(p.Reason.AUTHORIZATION_ERROR, "Unauthorized"));
    }
  }
  musicSubscriptionOffers() {
    return w.storekit.musicSubscriptionOffers(this.storefrontId);
  }
  musicSubcriptionOffers() {
    return (
      cl("musicSubcriptionOffers", {
        message: "musicSubcriptionOffers has been deprecated, use musicSubscriptionOffers instead",
      }),
      this.musicSubscriptionOffers()
    );
  }
  hasMusicSubscription() {
    return cg(w.storekit);
  }
  mute() {
    return this._mediaItemPlayback.mute();
  }
  restoreMediaSession() {
    this.capabilities.restoreMediaSession();
  }
  async pause(e) {
    if (this._isPlaybackSupported()) {
      try {
        (this.signalIntent({ endReasonType: I.PLAYBACK_MANUALLY_PAUSED }), await this.getPlaybackController().pause(e));
      } catch (t) {
        this._handlePlaybackError(t);
      }
      return Promise.resolve();
    }
  }
  async play() {
    if ((L.debug("instance.play()"), !!this._isPlaybackSupported())) {
      await this.validateAuthorization();
      try {
        await this.getPlaybackController().play();
      } catch (e) {
        this._handlePlaybackError(e);
      }
      return Promise.resolve();
    }
  }
  async playMediaItem(e, t) {
    if (
      (L.trace("MKInstance.playMediaItem()", e, t),
      t?.bingeWatching || this.deferPlayback(),
      (t = { ...t }),
      e?.playEvent && !Me(t, "startTime"))
    ) {
      const { playEvent: r } = e;
      !r.isDone && r.playCursorInSeconds !== void 0 && (t.startTime = r.playCursorInSeconds);
    }
    this.services.dispatcher.publish(k.playInitiated, { item: e, timestamp: t.meta?.initiatedTimestamp ?? Date.now() });
    try {
      t && this._mediaItemPlayback.playOptions.set(e.id, t);
      const r = await this.getPlaybackController().playSingleMediaItem(e, t);
      return (this.services.dispatcher.publish(k.capabilitiesChanged), r);
    } catch (r) {
      (L.error("mk:playMediaItem error", r), this._handlePlaybackError(r));
    }
  }
  removeEventListener(e, t) {
    Sc(this.services.dispatcher, e, t);
  }
  async shouldDisplayPrivacyLink(e) {
    return w.shouldDisplayPrivacyLink(e);
  }
  exitFullscreen() {
    return this._mediaItemPlayback.exitFullscreen();
  }
  requestFullscreen(e) {
    return this._mediaItemPlayback.requestFullscreen(e);
  }
  async loadPreviewImage(e) {
    return this._mediaItemPlayback.loadPreviewImage(e);
  }
  getNewSeeker() {
    return this.getPlaybackController().getNewSeeker();
  }
  async seekToTime(e, t = je.Manual) {
    if (this._isPlaybackSupported()) {
      await this.validateAuthorization();
      try {
        await this.getPlaybackController().seekToTime(e, t);
      } catch (r) {
        this._handlePlaybackError(r);
      }
      return Promise.resolve();
    }
  }
  async setPresentationMode(e) {
    return this._mediaItemPlayback.setPresentationMode(e);
  }
  async skipToNextItem() {
    if (this._isPlaybackSupported()) {
      (await this.validateAuthorization(),
        this.signalIntent({ endReasonType: I.TRACK_SKIPPED_FORWARDS, direction: I.TRACK_SKIPPED_FORWARDS }));
      try {
        await this.getPlaybackController().skipToNextItem();
      } catch (e) {
        this._handlePlaybackError(e);
      }
    }
  }
  async skipToPreviousItem() {
    if (this._isPlaybackSupported()) {
      (await this.validateAuthorization(),
        this.signalIntent({ endReasonType: I.TRACK_SKIPPED_BACKWARDS, direction: I.TRACK_SKIPPED_BACKWARDS }));
      try {
        await this.getPlaybackController().skipToPreviousItem();
      } catch (e) {
        this._handlePlaybackError(e);
      }
    }
  }
  async seekForward(e) {
    if (this._isPlaybackSupported()) {
      await this.validateAuthorization();
      try {
        (this.signalIntent({ endReasonType: I.TRACK_SKIPPED_FORWARDS, direction: I.TRACK_SKIPPED_FORWARDS }),
          await this.getPlaybackController().seekForward(e));
      } catch (t) {
        this._handlePlaybackError(t);
      }
    }
  }
  async seekBackward(e) {
    if (this._isPlaybackSupported()) {
      await this.validateAuthorization();
      try {
        await this.getPlaybackController().seekBackward(e);
      } catch (t) {
        this._handlePlaybackError(t);
      }
    }
  }
  showPlaybackTargetPicker() {
    this.getPlaybackController().showPlaybackTargetPicker();
  }
  async stop(e) {
    if (this._isPlaybackSupported()) {
      this.signalIntent({ endReasonType: e?.endReasonType, userInitiated: e?.userInitiated ?? !0 });
      try {
        await this.getPlaybackController().stop(e);
      } catch (t) {
        this._handlePlaybackError(t);
      }
    }
  }
  resetSubscribeViewEligibility() {
    w.storekit.resetSubscribeViewEligibility();
  }
  async unauthorize() {
    return w.unauthorize();
  }
  unmute() {
    return this._mediaItemPlayback.unmute();
  }
  getPlaybackControllerByType(e) {
    let t = this.playbackControllers[e];
    if (t !== void 0) return t;
    const { services: r } = this,
      s = {
        services: {
          runtime: r.runtime,
          request: r.request,
          dispatcher: r.dispatcher,
          store: w,
          itemLoader: r.itemLoader,
          manifest: r.manifest,
          mediaItemPlayback: r.mediaItemPlayback,
          playActivity: r.playActivity,
        },
        playbackMode: this.playbackMode,
      };
    switch (e) {
      case nt.serial: {
        t = new Yt(s);
        break;
      }
      case nt.continuous: {
        t = new xn(s);
        break;
      }
      default:
        throw new p(p.Reason.UNSUPPORTED_ERROR, `Unsupported controller requested: ${e}`);
    }
    return ((this.playbackControllers[e] = t), t);
  }
  playbackControllerForItems(e) {
    const t = e[0];
    return t?.isRadioStation && !t?.isRadioEpisode
      ? this.getPlaybackControllerByType(nt.continuous)
      : this.getPlaybackControllerByType(nt.serial);
  }
  _handlePlaybackError(e) {
    if ((L.error("mediaPlaybackError", e), p.isMKError(e) && pb.includes(e.reason))) throw e;
  }
  _initializeInternalEventHandling() {
    const e = this.services;
    (w.storekit.addEventListener(k.userTokenDidChange, ({ userToken: t }) => {
      (this._whenConfigured && this._whenConfigured.then(() => this.configurePlayActivity().catch()).catch(),
        L.debug(`Updating services with mediaUserToken: ${this.musicUserToken}`),
        Bo(e, { mediaUserToken: t }));
    }),
      e.dispatcher.subscribe(S.apiStorefrontChanged, function (t, { storefrontId: r }) {
        (L.debug(`Updating services with storefrontId: ${r}`), Bo(e, { storefrontId: r }));
      }),
      e.dispatcher.subscribe(k.mediaPlaybackError, (t, r) => this._handlePlaybackError(r)),
      e.dispatcher.subscribe(k.playbackVolumeDidChange, (t, r) => {
        const s = r?.target;
        (s?.muted || s?.volume) && (this.volume = s?.muted ? 0 : s?.volume);
      }),
      e.dispatcher.subscribe(k.playbackStateDidChange, (t, r) => {
        r.state === E.paused &&
          (L.debug("mk: playbackStateDidChange callback - calling storekit.presentSubscribeViewForEligibleUsers"),
          w.storekit.presentSubscribeViewForEligibleUsers({ state: r.state, item: this.nowPlayingItem }, !1));
      }),
      e.dispatcher.subscribe(
        Ae.bufferTimedMetadataDidChange,
        (t, { metadata: r, item: s, position: n, playingDate: a }) => {
          if (r.blob) {
            const o = {
              item: s ?? this.nowPlayingItem,
              position: n ?? this.currentPlaybackTime,
              playingDate: a ?? this.currentPlayingDate,
              storefrontId: this.storefrontId.toUpperCase(),
              metadata: r,
            };
            (L.debug('Dispatching TimedMetadata "ping"', o), e.dispatcher.publish(S.timedMetadata, o));
          }
        },
      ));
  }
  _initializeExternalEventPublishing() {
    ([
      k.authorizationStatusDidChange,
      k.authReflectionDidComplete,
      k.needsGDPRDidChange,
      k.storefrontCountryCodeDidChange,
      k.storefrontIdentifierDidChange,
      k.userTokenDidChange,
      k.eligibleForSubscribeView,
    ].forEach((e) => {
      w.storekit.addEventListener(e, (t) => this.services.dispatcher.publish(e, t));
    }),
      this.services.dispatcher.subscribe(Ae.bufferTimedMetadataDidChange, (e, { metadata: t }) => {
        (L.debug("Dispatching TimedMetadata change", t), this.services.dispatcher.publish(k.timedMetadataDidChange, t));
      }));
  }
  configureLogger(e) {
    (tg() || (e.debug === !0 ? po(te.DEBUG) : e.logLevel !== void 0 && po(e.logLevel)),
      Tt.enabled && Bs(Tt.enabled),
      Ft.value !== void 0 && hc(Ft.value),
      e.logHandler !== void 0 && ig(e.logHandler));
  }
  async configurePlayActivity() {
    const { services: e } = this;
    await e.playActivity.configure({
      instance: this,
      services: {
        runtime: e.runtime,
        request: e.request,
        dispatcher: e.dispatcher,
        mediaAPIClient: e.mediaAPIClient,
        utsAPIClient: e.utsAPIClient,
        playActivity: e.playActivity,
      },
    });
  }
  _isPlaybackSupported() {
    return this.services.runtime.isNodeEnvironment
      ? (L.warn("Media playback is not supported in Node environments."), !1)
      : !0;
  }
  signalChangeItemIntent() {
    this.signalIntent({ endReasonType: I.MANUALLY_SELECTED_PLAYBACK_OF_A_DIFF_ITEM });
  }
  signalIntent(e) {
    this.services.dispatcher.publish(S.userActivityIntent, { userInitiated: !0, ...e });
  }
  async validateAuthorization(e = !1) {
    (!e && this.playbackMode !== Ke.FULL_PLAYBACK_ONLY) ||
      ((this._playbackController === void 0 ||
        !this._playbackController.isReady ||
        !this._playbackController.isPlaying) &&
        (await this.authorize()));
  }
}
zt([ct(250, { isImmediate: !0 })], Rt.prototype, "pause");
zt([ct(250, { isImmediate: !0 })], Rt.prototype, "play");
zt([_r("skip")], Rt.prototype, "skipToNextItem");
zt([_r("skip")], Rt.prototype, "skipToPreviousItem");
zt([_r("seek")], Rt.prototype, "seekForward");
zt([_r("seek")], Rt.prototype, "seekBackward");
function HT() {
  function i(a) {
    return qt() ? void 0 : document.head.querySelector(`meta[name=${a}]`)?.content || void 0;
  }
  const e = i("apple-music-developer-token") || i("JWT"),
    t = i("apple-music-app-build") || i("version"),
    r = i("apple-music-app-name"),
    s = i("apple-music-app-version");
  let n;
  return (
    (e || t || r || s) &&
      ((n = {}),
      e && (n.developerToken = e),
      (t || r || s) && ((n.app = {}), t && (n.app.build = t), r && (n.app.name = r), s && (n.app.version = s))),
    n
  );
}
function Gn(i) {
  if (qt()) return;
  const e = new Event(i, { bubbles: !0, cancelable: !0 });
  setTimeout(() => document.dispatchEvent(e));
}
async function yb() {
  if (qt()) return;
  const i = wn("musickit.js");
  if (i?.dataset?.webComponents !== "") return;
  const e = "noModule" in i,
    t = `components/musickit-components/musickit-components${e ? ".esm" : ""}.js`,
    r = "https:" + nc(t) + t,
    s = {};
  (e && (s.type = "module"),
    i.hasAttribute("async") && (s.async = ""),
    i.hasAttribute("defer") && (s.defer = ""),
    await Cr(r, s),
    Gn(k.webComponentsLoaded));
}
function mb(i) {
  return i === "*";
}
function gb(i) {
  return i === "**";
}
function vb(i) {
  return /^\{[^}]*\}$/i.test(i);
}
function ns(i) {
  return i instanceof RegExp ? i.toString() : String(i);
}
function bb(i) {
  return i instanceof RegExp || i.indexOf("*") !== -1 || (i.indexOf("{") !== -1 && i.indexOf("}") !== -1);
}
function Nc(i, e) {
  return function (r) {
    return i.test(r);
  };
}
function _b(i) {
  return (
    "escape" in RegExp && typeof RegExp.escape == "function"
      ? RegExp.escape
      : (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  )(i);
}
function Tb(i, e) {
  const t = _b(e),
    s = i.split(e).reduce(function (n, a, o) {
      const l = o > 0 ? t : "";
      if (mb(a)) return n + l + `[^${t}]+`;
      if (gb(a)) return n + ".*";
      if (vb(a)) {
        const c = a
          .slice(1, -1)
          .split(",")
          .map((h) => h.trim())
          .filter((h) => h.length > 0);
        return c.length <= 0 ? n + l + `[^${t}]+` : n + l + `(?:${c.join("|")})`;
      }
      return n + l + a;
    }, "");
  return Nc(new RegExp(s, ""));
}
function Eb(i, e) {
  return function (r) {
    return r === i;
  };
}
function kb(i, e) {
  return i instanceof RegExp ? Nc(i) : bb(i) ? Tb(i, e) : Eb(i);
}
class Sb {
  topicSeparator;
  topicTransformer;
  subscriptions;
  get subscribers() {
    const e = [];
    for (const [t, [, r]] of this.subscriptions.entries()) e.push([t, r]);
    return e;
  }
  get topics() {
    return Array.from(this.subscriptions.keys());
  }
  constructor(e) {
    ((this.topicSeparator = e?.topicSeparator ?? "."),
      (this.topicTransformer = e?.topicTransformer ?? ((t) => t)),
      (this.subscriptions = new Map()));
  }
  publish(...e) {
    const [t, r] = e,
      s = this.topicTransformer(t);
    for (const n of this.subscriptions.values()) {
      const [a, o] = n;
      if (a(s))
        for (let l = 0; l < o.length; l++)
          try {
            o[l](s, r);
          } catch (c) {
            console.error(`subscriber for ${s} at ${l} threw an error`, c);
          }
    }
    return this;
  }
  publishAll(e) {
    for (const [t, r] of e) this.publish(t, r);
    return this;
  }
  subscribe(e, t) {
    Array.isArray(e) || (e = [e]);
    for (const r of e) {
      const s = ns(r);
      if (!this.subscriptions.has(s)) {
        const a = kb(r, this.topicSeparator);
        this.subscriptions.set(s, [a, []]);
      }
      const [, n] = this.subscriptions.get(s);
      n.push(t);
    }
    return {
      patterns: e,
      handler: t,
      unsubscribe: () => {
        for (const r of e) this.unsubscribe(r, t);
      },
    };
  }
  subscribeAll(e, t) {
    return this.subscribe(e, t);
  }
  subscribeOnce(e, t) {
    const r = Array.isArray(e) ? e : [e],
      s = [];
    for (const n of r) {
      const a = (...l) => {
          (this.unsubscribe(n, a), t(...l));
        },
        o = this.subscribe(n, a);
      s.push(o.unsubscribe);
    }
    return {
      patterns: r,
      handler: t,
      unsubscribe: () => {
        for (const n of s) n();
      },
    };
  }
  unsubscribe(e, t) {
    const r = ns(e),
      s = this.subscriptions,
      n = s.get(r);
    if (n === void 0) return;
    const [, a] = n;
    if (a !== void 0) {
      const o = a.indexOf(t);
      (o >= 0 && a.splice(o, 1), a.length === 0 && s.delete(r));
    }
  }
  unsubscribeAll(e) {
    if (e === void 0) this.subscriptions.clear();
    else {
      const t = ns(e);
      this.subscriptions.delete(t);
    }
  }
}
const Uc = typeof window < "u" && typeof document < "u";
let xc = !1;
const Ge = [];
async function Pb() {
  const i = Ge.map((e) => e.cleanup());
  (await Promise.all(i), Ge.splice(0, Ge.length));
}
function $T() {
  xc = !0;
}
async function qT(i, e = Rt, t) {
  if (!i) throw new p(p.Reason.INVALID_ARGUMENTS, "configuration required");
  const r = { ...i };
  r.mergeQueryParams &&
    Uc &&
    window.location &&
    (r.linkParameters = { ...(i.linkParameters || {}), ...cd(window.location.href) });
  const s = new e({
    ...r,
    services: { runtime: await uh.detect(), dispatcher: new Sb(), request: new fh(), ...i.services },
  });
  return (xc || (await Pb()), t && (await t(s)), Ge.push(s), Gn(k.configured), s);
}
function jT() {
  return Ge;
}
function Ib(i) {
  if (Ge.length !== 0) return typeof i > "u" ? Ge[Ge.length - 1] : Ge.find((e) => e.id === i);
}
Uc && (We(yb()), Gn(k.loaded));
const wb = [
  "contributors",
  "modalities",
  "movie",
  "musicVideo",
  "musicMovie",
  "trailer",
  "tvEpisode",
  "uploadedVideo",
  "uploaded-videos",
  "music-videos",
  "music-movies",
  "tv-episodes",
  "workouts",
];
function WT(i) {
  return i?.isUTS || wb.includes(i?.type) ? "video" : (i?.attributes?.mediaKind ?? "audio");
}
var Yn = { setDelegate: !0 };
function Ab() {
  Yn = { setDelegate: !0 };
}
function Rb(i) {
  var e = {},
    t = $c(i),
    r,
    s;
  for (var n in i)
    ((r = null),
      (s = null),
      t && ((r = i.__lookupGetter__(n)), (s = i.__lookupSetter__(n))),
      r || s ? (r && e.__defineGetter__(n, r), s && e.__defineSetter__(n, s)) : (e[n] = i[n]));
  return e;
}
function ci(i) {
  return typeof i < "u";
}
function vi(i) {
  return ci(i) && i !== null;
}
function Cb(i) {
  return vi(i) && !Fc(i) && !Kc(i) && !Bc(i);
}
function Fc(i) {
  return Hc(i) && i.length === 0;
}
function Kc(i) {
  return zn(i) && i.length === 0;
}
function Bc(i) {
  return Nr(i) && Object.keys(i).length === 0;
}
function re(i) {
  return typeof i == "function";
}
function bi(i) {
  return typeof i == "number";
}
function Vc(i) {
  return bi(i) && i % 1 === 0;
}
function Hc(i) {
  return typeof i == "string" || i instanceof String;
}
function Db(i) {
  return !!i && i.nodeType == 1;
}
function zn(i) {
  return !!i && i.constructor === Array;
}
function Nr(i) {
  return !!i && i.constructor === Object;
}
function Ob(i) {
  var e = [];
  for (var t in i) {
    var r = i[t];
    i.hasOwnProperty(t) && !re(r) && e.push(r);
  }
  return e;
}
function Mb(i) {
  var e = [];
  for (var t in i) i.hasOwnProperty(t) && !re(i[t]) && e.push(t);
  return e;
}
function Lb(i) {
  for (var e in i) if (i.hasOwnProperty(e)) return !0;
}
function Nb(i) {
  for (var e in i) if (i.hasOwnProperty(e) && i[e]) return !0;
}
function $c(i) {
  return Nr(i) && re(i.__lookupGetter__) && re(i.__lookupSetter__) && re(i.__defineGetter__) && re(i.__defineSetter__);
}
function Ub(i) {
  var e = [];
  for (var t in i) {
    var r = i[t];
    i.hasOwnProperty(t) && re(r) && e.push(r);
  }
  return e;
}
function xb(i) {
  var e = {};
  for (var t in i) i.hasOwnProperty(t) && !re(i[t]) && (e[i[t]] = t);
  return e;
}
function qc(i) {
  var e = [!0, !0, !0].concat(Array.prototype.slice.call(arguments));
  return Qn.apply(null, e);
}
function Qn(i, e, t, r) {
  for (var s = t ? r || {} : {}, n, a = 3; a < arguments.length; a++) {
    n = arguments[a];
    for (var o in n)
      if (Object.prototype.hasOwnProperty.call(n, o)) {
        var l = n[o];
        (i || l != null) && (e || typeof l != "function") && (s[o] = l);
      }
  }
  return s;
}
function Fb(i) {
  for (var e = 0; e < i.length; e++) {
    var t = i[e];
    Yn[t] = !0;
  }
}
function Kb(i, e, t) {
  var r = !1;
  if (((t = t || !1), i && e && i !== e)) {
    var s = {};
    (Object.keys(e).forEach(function (n) {
      i[n] || (s[n] = !0);
    }),
      qc(s, Yn),
      (r = jc(i, e, t ? i : null, s)));
  }
  return r;
}
function jc(i, e, t, r) {
  var s = !1;
  if (i && e) {
    ((r = r || {}), (t = t || e));
    var n = function (g, m, P, W, ce) {
      var J = function () {
        return P[ce].apply(g, arguments);
      };
      return (m && (J.origFunction = m), (J.attachedMethod = !0), J);
    };
    for (var a in e)
      if (!(a in r) && e[a] && re(e[a])) {
        var o = i[a],
          l = o && re(o),
          c = null;
        (l && (o.attachedMethod === !0 ? (c = o) : (c = o.bind(i))), (i[a] = n(t, c, e, i, a)), (s = !0));
      }
  }
  return s;
}
function Wc(i) {
  var e = !1;
  for (var t in i)
    if (re(i[t]) && i[t].attachedMethod === !0) {
      var r = i[t].origFunction;
      if (r) for (; i[t].origFunction;) ((i[t] = i[t].origFunction), (e = !0));
      else delete i[t];
    }
  return e;
}
function Bb(i, e) {
  var t = {};
  for (var r in i)
    e[r] &&
      re(i[r].setDelegate) &&
      (t[r] = i[r].setDelegate.apply(i[r], [e[r]].concat(Array.prototype.slice.call(arguments, 2))));
  return t;
}
var Vb = function (e) {
  var t = !1;
  for (var r in e) {
    var s = e[r];
    s && typeof s == "object" && re(s.setDelegate) && (t |= Wc(s));
  }
  return !!t;
};
function Hb(i, e) {
  var t = null;
  if (i && e && e.setDelegate) {
    var r = {},
      s;
    for (s in i) re(i[s]) && i[s].origFunction && (r[s] = i[s]);
    t = e.setDelegate(r);
  }
  return t;
}
function $b(i, e) {
  var t = {};
  if (i) for (var r = 0; r < i.length; r++) t[i[r]] = 0;
  if (e) for (var s = 0; s < e.length; s++) t[e[s]] = 0;
  return Object.keys(t);
}
function Xn() {
  return typeof globalThis < "u" ? globalThis : typeof global < "u" ? global : typeof window < "u" ? window : {};
}
var d = Object.freeze({
    __proto__: null,
    _utResetNonOverridableFunctions: Ab,
    shallowClone: Rb,
    isDefined: ci,
    isDefinedNonNull: vi,
    isDefinedNonNullNonEmpty: Cb,
    isEmptyString: Fc,
    isEmptyArray: Kc,
    isEmptyObject: Bc,
    isFunction: re,
    isNumber: bi,
    isInteger: Vc,
    isString: Hc,
    isElement: Db,
    isArray: zn,
    isObject: Nr,
    values: Ob,
    keys: Mb,
    hasAnyKeys: Lb,
    hasAnyNonNullKeys: Nb,
    hasGetterAndSetterMethods: $c,
    methods: Ub,
    invert: xb,
    extend: qc,
    copyKeysAndValues: Qn,
    addNonOverrideableFunctions: Fb,
    attachMethods: jc,
    detachMethods: Wc,
    attachDelegate: Kb,
    setDelegates: Bb,
    resetDelegates: Vb,
    copyDelegatedFunctions: Hb,
    dedupedArray: $b,
    globalScope: Xn,
  }),
  as = { exponential: { maxWait: 1500, initialDelay: 100, factor: 2 } },
  Gc = function (i, e, t) {
    ((this.delay = i || as.exponential.initialDelay),
      (this.maxWait = bi(e) ? e : as.exponential.maxWait),
      (this.factor = t || as.exponential.factor),
      (this.timeWaited = 0));
  };
Gc.prototype.nextDelay = function () {
  var e = null,
    t = this.maxWait - this.timeWaited;
  return (
    t > 0 && ((this.delay = Math.min(this.delay, t)), (this.timeWaited += this.delay)),
    (this.maxWait === 0 || t > 0) && ((e = this.delay), (this.delay = this.delay * this.factor)),
    e
  );
};
function Yc(i, e, t, r) {
  var s = function () {
    var a = i.nextDelay();
    a ? setTimeout(Yc.bind(null, i, e, t, r), a) : r.apply(r, arguments);
  };
  e.call(e, t, s);
}
function qb(i, e, t, r, s, n) {
  var a = new Gc(r, s, n);
  Yc(a, i, e, t);
}
var jb = Object.freeze({ __proto__: null, exponentialBackoff: qb });
function Wb(i, e, t) {
  var r = void 0;
  if (ci(i))
    if ((ci(e) || (e = 1024 * 1024), ci(t) || (t = 2), bi(i) && bi(e) && e > 0 && Vc(t) && t >= 0)) {
      var s = Math.pow(10, t),
        n = i > 0 ? "floor" : "ceil";
      r = Math[n](i / e / s) * s;
    } else r = NaN;
  return r;
}
var Gb = Object.freeze({ __proto__: null, deResNumber: Wb }),
  Jn = "0123456789",
  Yb = Jn + "ABCDEF",
  zc = Jn + "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  Qc = zc + "abcdefghijklmnopqrstuvwxy",
  Xc = Qc + "z";
function zb(i, e, t) {
  var r = !1;
  return (
    i &&
      e &&
      ((i = i.substr(0, e.length)), t && ((i = i.toLowerCase()), (e = e.toLowerCase())), (r = i.indexOf(e) === 0)),
    r
  );
}
function Qb(i, e, t) {
  var r = !1;
  if (i && e) {
    t && ((i = i.toLowerCase()), (e = e.toLowerCase()));
    var s = i.length - e.length;
    r = s >= 0 && i.lastIndexOf(e) === s;
  }
  return r;
}
function Xb(i, e, t) {
  var r = null,
    s = `	
\v\f\r             　\u2028\u2029​`,
    n = new RegExp("^[" + s + "]+"),
    a = new RegExp("[" + s + "]+$");
  if (i)
    if (!t && (!e || e == s) && i.trim) r = i.trim();
    else {
      var o = null,
        l = null,
        c = null;
      e && typeof e < "u"
        ? ((e = e.replace(/([.?*+^$[\]\\(){}-])/g, "\\$1")),
          (o = "[" + e + "]"),
          (l = new RegExp("^" + o + "+")),
          (c = new RegExp(o + "+$")))
        : ((o = s), (l = n), (c = a));
      var h = i.replace(l, "");
      r = h.replace(c, "");
    }
  return r;
}
function Jc(i, e) {
  var t = "";
  if (i)
    for (var r = i.toLowerCase().split("_"), s, n = 0; n < r.length; n++)
      ((s = r[n][0]), (n !== 0 || e) && (s = s.toUpperCase()), (t += s + r[n].slice(1)));
  return t;
}
function Jb(i) {
  return Jc(i, !0);
}
function Zb(i) {
  var e = "",
    t = "",
    r = !0;
  for (var s in i) {
    var n = i[s];
    (n || n === 0 || n === !1) && ((e += t + s + "=" + encodeURIComponent(n)), r && ((t = "&"), (r = !1)));
  }
  return e;
}
function e_(i, e) {
  return (
    "The function " +
    i +
    "." +
    e +
    "() must be overridden with a platform-specific delegate function.If you have no data for this function, have your delegate return null or undefined (no 'return')"
  );
}
function t_(i, e) {
  var t = null;
  e = e || "\\S+";
  var r = new RegExp("\\b" + e + "/(\\S+)\\b", "i"),
    s = r.exec(i);
  return (s && s[1] && (t = s[1]), t);
}
function i_(i) {
  var e = "z",
    t = Date.now(),
    r = Math.floor(Math.random() * 1e5);
  return ((t = t.toString(36).toUpperCase()), (r = r.toString(36).toUpperCase()), i + e + t + e + r);
}
function r_(i) {
  for (var e = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx", t = "", r, s = 0, n = e.length; s < n; s++)
    ((r = e.charAt(s)), r === "x" ? (t += ur(i)) : r === "y" ? (t += ur(i, "8", "b")) : (t += r));
  return t;
}
function ur(i, e, t) {
  var r = Xn(),
    s = r.crypto || r.msCrypto,
    n;
  return (
    i
      ? (n = ((i() * 16) | 0).toString(16))
      : s && s.getRandomValues
        ? (n = (s.getRandomValues(new Uint8Array(1))[0] & 15).toString(16))
        : s && s.randomBytes
          ? (n = s.randomBytes(1).toString("hex")[0])
          : (n = ((Math.random() * 16) | 0).toString(16)),
    e && t && (n < e || n > t) && (n = ur(i, e, t)),
    n
  );
}
function s_(i, e) {
  var t = "",
    r = e.length;
  if (r <= 36) t = i.toString(r).toUpperCase();
  else {
    for (var s, n, a = []; i > 0;) ((s = i % r), (n = e.charAt(s)), a.push(n), (i = (i - s) / r));
    t = a.reverse().join("");
  }
  return (t === "" && (t = "0"), t);
}
function n_(i) {
  var e;
  if (Math.floor(4294967295 / 256) == 16777215) {
    var t = Xn(),
      r = t.crypto || t.msCrypto,
      s,
      n,
      a,
      o,
      l;
    if (r && r.getRandomValues)
      ((s = r.getRandomValues(new Uint32Array(16 / Uint32Array.BYTES_PER_ELEMENT))), (l = !0));
    else if (r && r.randomBytes) {
      var c = r.randomBytes(16);
      ((s = new Uint32Array(c.buffer, c.byteOffset, c.byteLength / Uint32Array.BYTES_PER_ELEMENT)), (l = !0));
    } else
      for (s = new Uint32Array(16 / Uint32Array.BYTES_PER_ELEMENT), n = 0; n < s.length; n++)
        s[n] = Math.floor(Math.random() * Math.floor(4294967295));
    if (s) {
      for (e = "", n = 0; n < s.length; n++)
        for (o = s[n], a = 0; a < 6; a++) ((e += Xc[o % 62]), (o = Math.floor(o / 62)));
      i && (e = "1_" + (l ? "1" : "2") + "_" + e);
    }
  }
  return e;
}
var be = Object.freeze({
  __proto__: null,
  base10Alphabet: Jn,
  base16Alphabet: Yb,
  base36Alphabet: zc,
  base61Alphabet: Qc,
  base62Alphabet: Xc,
  startsWith: zb,
  endsWith: Qb,
  trim: Xb,
  snakeCaseToCamelCase: Jc,
  snakeCaseToUpperCamelCase: Jb,
  exceptionString: e_,
  paramString: Zb,
  versionStringFromUserAgent: t_,
  requestId: i_,
  uuid: r_,
  randomHexCharacter: ur,
  convertNumberToBaseAlphabet: s_,
  cryptoRandomBase62String: n_,
});
function Zc(i, e, t) {
  var r = e;
  if (i && e)
    for (var s = i.split("."), n = 0; r && n < s.length; n++) {
      var a = s[n];
      (!(a in r) && t && (r[a] = {}), a in r ? (r = r[a]) : (r = null));
    }
  return r;
}
function Gs(i) {
  var e = null;
  if (i && arguments.length > 1)
    for (var t = eu(Array.prototype.slice.call(arguments, 1)), r = t.length - 1; r >= 0; r--) {
      var s = t[r];
      if (((e = Zc(i, s)), vi(e))) break;
    }
  return e;
}
function a_(i, e) {
  return Zc(i, e, !0);
}
function eu(i) {
  var e = [],
    t = [];
  ((t = t.concat(i)), arguments && arguments.length > 1 && (t = t.concat(Array.prototype.slice.call(arguments, 1))));
  for (var r = 0; r < t.length; r++) {
    var s = t[r];
    e = e.concat(s);
  }
  return e;
}
var o_ = Object.freeze({ __proto__: null, valueForKeyPath: Gs, createObjectAtKeyPath: a_, sourcesArray: eu });
function Ys(i) {
  for (var e = [!1, !1, !1].concat(Array.prototype.slice.call(arguments)), t = [], r = 0; r < e.length; r++) {
    var s = e[r];
    if (s && s.constructor === Array) for (var n = 0; n < s.length; n++) t.push(s[n]);
    else t.push(s);
  }
  return Qn.apply(null, t);
}
function l_(i, e, t, r) {
  var s = Ys(r),
    n = s;
  if (i && e) {
    var a = {};
    if (
      (t ||
        (e = e.filter(function (h) {
          return h in s;
        })),
      e.length)
    )
      for (var o = 0; o < e.length; o++) {
        var l = e[o],
          c = i[l];
        re(c) && (a[l] = c.call(i, s));
      }
    n = Ys(n, a);
  }
  return n;
}
function c_(i, e, t, r) {
  var s, n, a;
  if (i && e && t)
    if (((n = {}), (s = Gs(e, t, t.custom)), s)) {
      var o, l;
      if (zn(s)) for (o = 0; o < s.length; ++o) ((l = i[s[o]]), vi(l) && (n[s[o]] = l));
      else if (Nr(s)) {
        for (var c in s)
          for (o = 0; o < s[c].length; ++o)
            if (((l = Gs(s[c][o], i)), vi(l))) {
              n[c] = l;
              break;
            }
      } else a = "metrics: incorrect data type provided to applyFieldsMap (only accepts objects and Arrays)";
    } else a = "metrics: unable to get " + e + " section from fieldsMap";
  else {
    var h = [];
    (i || h.push("data"),
      e || h.push("sectionName"),
      t || h.push("fieldsMap"),
      (a = "metrics: missing argument(s): " + h.join(",") + " not provided to applyFieldsMap"));
  }
  return (a && re(r) && r(a), n);
}
var Ur = Object.freeze({ __proto__: null, mergeAndCleanEventFields: Ys, processMetricsData: l_, applyFieldsMap: c_ });
function u_(i, e, t) {
  tu(i, "GET", null, e, t);
}
function tu(i, e, t, r, s, n) {
  var a = new XMLHttpRequest();
  ((t = t || void 0), (n = n || {}), (r = re(r) ? r : function () {}), (s = re(s) ? s : function () {}));
  var o = n.async !== !1;
  (n.timeout && o && (a.timeout = n.timeout),
    (a.onload = function () {
      a.status >= 200 && a.status < 300
        ? r(a.response)
        : s(new Error("XHR error: server responded with status " + a.status + " " + a.statusText), a.status);
    }),
    (a.onerror = function () {
      s(new Error("XHR error"));
    }),
    a.open(e, i, o),
    (a.withCredentials = typeof n.withCredentials == "boolean" ? n.withCredentials : !0),
    a.setRequestHeader("Content-type", "application/json"),
    a.send(t));
}
var iu = Object.freeze({ __proto__: null, makeAjaxGetRequest: u_, makeAjaxRequest: tu }),
  Zn = { STORAGE_TYPE: { LOCAL_STORAGE: "localStorage", SESSION_STORAGE: "sessionStorage" } },
  ru = function (e) {
    var t = null,
      r = !1;
    return function () {
      return (
        e
          ? (t = e)
          : (r ||
              (console.error(
                "storageObject: storage object not found. Override this function if there is a platform-specific implementation",
              ),
              (r = !0)),
            t ||
              (t = {
                storage: {},
                getItem: function (s) {
                  return this.storage[s];
                },
                setItem: function (s, n) {
                  this.storage[s] = n;
                },
                removeItem: function (s) {
                  delete this.storage[s];
                },
              })),
        t
      );
    };
  };
function ea(i) {
  var e = null,
    t = null,
    r = i === Zn.STORAGE_TYPE.LOCAL_STORAGE;
  try {
    ((t = r ? typeof localStorage : typeof sessionStorage),
      t !== "undefined" ? (e = r ? localStorage : sessionStorage) : (e = null));
  } catch (s) {
    ((e = null), console.error("_utils.storage._defaultStorageObject: Unable to retrieve storage object: " + s));
  }
  return e;
}
function d_(i) {
  return ea(i);
}
var h_ = ru(ea(Zn.STORAGE_TYPE.LOCAL_STORAGE)),
  p_ = ru(ea(Zn.STORAGE_TYPE.SESSION_STORAGE));
function f_(i, e, t) {
  var r = null;
  if (t)
    try {
      (i.setItem(e, JSON.stringify(t)), (r = t));
    } catch {}
  else r = i.removeItem(e);
  return r;
}
function y_(i, e) {
  var t = null,
    r = i.getItem(e);
  if (r)
    try {
      t = JSON.parse(r);
    } catch {
      t = void 0;
    }
  return t;
}
var Q = Object.freeze({
  __proto__: null,
  _utDefaultStorageObject: d_,
  localStorageObject: h_,
  sessionStorageObject: p_,
  saveObjectToStorage: f_,
  objectFromStorage: y_,
});
function Xi(i) {
  this.key = i;
}
Xi.prototype.toString = function () {
  return this.key;
};
var Be = {
    flagArguments: {
      INCLUDE_CALL_STACK: new Xi("INCLUDE_CALL_STACK"),
      MIRROR_TO_SERVER: new Xi("MIRROR_TO_SERVER"),
      SUPPRESS_CLIENT_OUTPUT: new Xi("SUPPRESS_CLIENT_OUTPUT"),
    },
    setDelegate: function (e) {
      return d.attachDelegate(this, e);
    },
    execute: function (e, t, r) {
      var s = e.levelStringToIntMap[t];
      if (e.level() !== e.NONE && e.level() <= s) {
        var n = Array.prototype.slice.call(r),
          a = Be.nonFlagLogArguments(n),
          o = Be.logOptions(e, s, n),
          l = o.includeCallStack ? new Error().stack : null,
          c = l
            ? a.concat(
                `
` + l,
              )
            : a;
        if (((e[t]._lastLog = c), o.mirrorToServer, o.throwInsteadOfPrint)) throw new Error(a.toString());
        o.suppressClientOutput || (console[t] ? console[t].apply(console, c) : console.log.apply(console, c));
      }
    },
    isFlagObject: function (e) {
      return e && e === Be.flagArguments[e.toString()];
    },
    nonFlagLogArguments: function (e) {
      return e.filter(function (t) {
        return !Be.isFlagObject(t);
      });
    },
    logOptions: function (e, t, r) {
      var s = {},
        n;
      return (
        r.forEach(function (a) {
          Be.isFlagObject(a) && ((n = be.snakeCaseToCamelCase(a.toString())), (s[n] = !0));
        }),
        d.isFunction(e.mirrorToServerLevel) &&
          e.mirrorToServerLevel() !== e.NONE &&
          e.mirrorToServerLevel() <= t &&
          (s.mirrorToServer = !0),
        e.throwLevel() !== e.NONE && e.throwLevel() <= t && (s.throwInsteadOfPrint = !0),
        s
      );
    },
    sendToServer: function (e, t, r, s) {},
  },
  zs = { NONE: 0, DEBUG: 1, INFO: 2, WARN: 3, ERROR: 4 },
  dr = {
    MIN_LEVEL: zs.NONE,
    MAX_LEVEL: zs.ERROR,
    levelIntToStringMap: { 0: "none", 1: "debug", 2: "info", 3: "warn", 4: "error" },
    levelStringToIntMap: { none: 0, debug: 1, info: 2, warn: 3, error: 4 },
  };
d.extend(dr, zs);
var ta = { loggerName: "defaultLogger", level: dr.INFO, throwLevel: dr.NONE },
  Vo = !1,
  Ho = {};
function j(i) {
  ((this._loggerName = i),
    this._level,
    this._throwLevel,
    Vo || ((Vo = !0), d.extend(j.prototype, dr), d.extend(j.prototype, Be.flagArguments)));
}
function wi(i) {
  i = i || ta.loggerName;
  var e = Ho[i];
  return (e || ((e = new j(i)), (Ho[i] = e)), e);
}
j.level = function () {
  return ta.level;
};
j.throwLevel = function () {
  return ta.throwLevel;
};
j.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
j.prototype.loggerName = function () {
  return this._loggerName;
};
j.prototype.levelParameterAsInt = function (e) {
  var t = null,
    r;
  return (
    d.isString(e) ? (r = this.levelStringToIntMap[e.toLowerCase()]) : d.isNumber(e) && (r = e),
    r >= this.MIN_LEVEL && r <= this.MAX_LEVEL && (t = r),
    t
  );
};
j.prototype.setLevel = function (e) {
  var t = this.levelParameterAsInt(e);
  t !== null && (this._level = t);
};
j.prototype.setThrowLevel = function (e) {
  var t = this.levelParameterAsInt(e);
  t !== null && (this._throwLevel = t);
};
j.prototype.level = function () {
  var e = this._level;
  return d.isNumber(e) ? e : j.level();
};
j.prototype.levelString = function () {
  return this.levelIntToStringMap[this.level()];
};
j.prototype.throwLevel = function () {
  var e = this._throwLevel;
  return d.isNumber(e) ? e : j.throwLevel();
};
j.prototype.debug = function () {
  Be.execute(this, "debug", arguments);
};
j.prototype.info = function () {
  Be.execute(this, "info", arguments);
};
j.prototype.warn = function () {
  Be.execute(this, "warn", arguments);
};
j.prototype.error = function () {
  Be.execute(this, "error", arguments);
};
j.prototype.lastLog = function (e) {
  return this[e] ? this[e]._lastLog : null;
};
j.level;
j.throwLevel;
var xr = function () {};
xr.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
xr.prototype.localStorageObject = Q.localStorageObject;
xr.prototype.sessionStorageObject = Q.sessionStorageObject;
var ia = function () {};
ia.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
ia.prototype.makeAjaxRequest = iu.makeAjaxRequest;
var Fr = "noTopicConfig",
  $o = "_",
  Qs = { configBaseUrl: "https://xp.apple.com/config/1/report", disabled: !0 },
  os,
  qo = function (e, t, r) {
    if (r) {
      e.push(r);
      var s = r[t];
      s && d.hasAnyKeys(s) && e.push(s);
    }
  },
  H = function (e) {
    ((this.environment = new xr()),
      (this.network = new ia()),
      (this.logger = new j("mt-client-config")),
      (this._topic = e || Fr),
      (this._debugSource = null),
      (this._cachedSource = null),
      (this._serviceSource = null),
      (this._initCalled = !1),
      (this._initialized = !1),
      (this._showedDebugWarning = !1),
      (this._showedNoProvidedSourceWarning = !1),
      (this._keyPathsThatSuppressWarning = { configBaseUrl: !0 }),
      (this._configFetchPromise = null),
      (this.DEBUG_SOURCE_KEY = "mtClientConfig_debugSource" + $o + this._topic),
      (this.CACHED_SOURCE_KEY = "mtClientConfig_cachedSource" + $o + this._topic));
  };
H.defaultConfig = function () {
  return (os || (os = new H(Fr)), os);
};
H.prototype._defaults = function () {
  return Qs;
};
H.prototype._setInitialized = function (e) {
  this._initialized = e;
};
H.prototype._setInitCalled = function (e) {
  this._initCalled = e;
};
H.prototype._setShowedDebugWarning = function (e) {
  this._showedDebugWarning = e;
};
H.prototype._setShowedNoProvidedSourceWarning = function (e) {
  this._showedNoProvidedSourceWarning = e;
};
H.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
H.prototype.resetDelegate = function () {
  (d.detachMethods(this), d.resetDelegates(this));
};
H.prototype.topic = function () {
  return this._topic;
};
H.prototype.configHostname = function () {};
H.prototype.configUrl = function () {
  var e = this.configHostname(),
    t;
  return (
    e ? (t = Promise.resolve("https://" + e + "/config/1/report")) : (t = this.value("configBaseUrl")),
    t.then(
      function (r) {
        return (
          this._topic !== Fr
            ? (r += "/" + this.topic())
            : this.logger.error("config.configUrl(): Topic must be provided"),
          r
        );
      }.bind(this),
    )
  );
};
H.prototype.sources = function () {};
H.prototype.value = function (e, t) {
  var r = function () {
    var n = this.cachedSource(),
      a = this.serviceSource(),
      o = this.sources(),
      l = this.debugSource(),
      c = n || a || o || l,
      h;
    return (
      !o &&
        !a &&
        !(e in this._keyPathsThatSuppressWarning) &&
        (this._showedNoProvidedSourceWarning ||
          ((this._showedNoProvidedSourceWarning = !0),
          this.logger.warn(
            "Metrics config: No config provided via delegate or fetched via init(), using cached config values.",
          ))),
      l &&
        (this._showedDebugWarning ||
          ((this._showedDebugWarning = !0),
          this.logger.warn(`"debugSource" found.
This will override any same-named client-supplied configSource fields.
This setting "sticks" across session, use "setDebugSource(null)" to clear`))),
      d.isArray(o) || (o = [o]),
      e === "disabled" ? (c ? (h = [n, a, o, l]) : (h = [Qs])) : (h = [Qs, n, a, o, l]),
      (h = this.configSourcesWithOverrides(h, t || this.topic())),
      o_.valueForKeyPath.apply(null, [e].concat(h))
    );
  }.bind(this);
  if (this._configFetchPromise) return this._configFetchPromise.then(r);
  var s = r();
  return Promise.resolve(s);
};
H.prototype.configSourcesWithOverrides = function (e, t) {
  var r = e;
  if (e && e.length && t) {
    r = [];
    for (var s = 0; s < e.length; s++) {
      var n = e[s];
      if (n)
        if (d.isArray(n) && n.length) {
          for (var a = [], o = 0; o < n.length; o++) qo(a, t, n[o]);
          r.push(a);
        } else qo(r, t, n);
    }
  }
  return r;
};
H.prototype.setDebugSource = function (e) {
  return (
    (this._debugSource = e || null),
    Q.saveObjectToStorage(this.environment.localStorageObject(), this.DEBUG_SOURCE_KEY, this._debugSource)
  );
};
H.prototype.debugSource = function () {
  return (
    this._debugSource ||
      (this._debugSource = Q.objectFromStorage(this.environment.localStorageObject(), this.DEBUG_SOURCE_KEY)),
    this._debugSource
  );
};
H.prototype.setCachedSource = function (e) {
  return (
    (this._cachedSource = e || null),
    Q.saveObjectToStorage(this.environment.localStorageObject(), this.CACHED_SOURCE_KEY, this._cachedSource)
  );
};
H.prototype.cachedSource = function () {
  return (
    this._cachedSource ||
      (this._cachedSource = Q.objectFromStorage(this.environment.localStorageObject(), this.CACHED_SOURCE_KEY)),
    this._cachedSource
  );
};
H.prototype.setServiceSource = function (e) {
  return ((this._serviceSource = e), this._serviceSource);
};
H.prototype.serviceSource = function () {
  return this._serviceSource;
};
H.prototype.init = function (e) {
  var t = this._topic === Fr || !d.isFunction(e);
  if (
    (t &&
      this.logger.warn(
        "config.init(): Falling back to default config because configSourcesFn or a valid topic was not provided",
      ),
    this._initCalled || t)
  )
    return Promise.resolve(this);
  this._initCalled = !0;
  var r = this;
  return (
    (this._configFetchPromise = Promise.resolve(e())
      .then(function (s) {
        return (
          r.setDelegate({
            sources: function () {
              return s;
            },
          }),
          (r._initialized = !0),
          r
        );
      })
      .catch(function (s) {
        throw ((r._initCalled = !1), (r._initialized = !1), s);
      })),
    this._configFetchPromise
  );
};
H.prototype.cleanup = function () {
  ((this._initCalled = this._initialized = !1),
    this.setCachedSource(),
    this.setDebugSource(),
    this.resetDelegate(),
    (this.environment = null),
    (this.network = null),
    (this.logger = null),
    (this._topic = null),
    (this._debugSource = null),
    (this._cachedSource = null),
    (this._serviceSource = null),
    (this._initCalled = !1),
    (this._initialized = !1),
    (this._showedDebugWarning = !1),
    (this._showedNoProvidedSourceWarning = !1),
    (this._configFetchPromise = null));
};
H.prototype.initialized = function () {
  return this._initialized;
};
var ye = function (e) {
  H.call(this, e);
};
ye.prototype = Object.create(H.prototype);
ye.prototype.constructor = ye;
ye.prototype.disabled = function (e) {
  return this.value("disabled", e).then(function (t) {
    return !!t;
  });
};
ye.prototype.blacklistedEvents = function (e) {
  return this.denylistedEvents(e);
};
ye.prototype.denylistedEvents = function (e) {
  var t = this.value("blacklistedEvents", e)
      .then(function (s) {
        return s || [];
      })
      .catch(function () {
        return [];
      }),
    r = this.value("denylistedEvents", e)
      .then(function (s) {
        return s || [];
      })
      .catch(function () {
        return [];
      });
  return Promise.all([t, r]).then(function (s) {
    var n = s[0],
      a = s[1];
    return su(n, a);
  });
};
function su(i, e) {
  var t = {},
    r = [];
  if (i) for (var s = 0; s < i.length; s++) t[i[s]] = 0;
  if (e) for (var n = 0; n < e.length; n++) t[e[n]] = 0;
  return ((r = Object.keys(t)), r);
}
ye.prototype.blacklistedFields = function (e) {
  return this.denylistedFields(e);
};
ye.prototype.denylistedFields = function (e) {
  var t = this.value("blacklistedFields", e)
      .then(function (s) {
        return s || [];
      })
      .catch(function () {
        return [];
      }),
    r = this.value("denylistedFields", e)
      .then(function (s) {
        return s || [];
      })
      .catch(function () {
        return [];
      });
  return Promise.all([t, r]).then(function (s) {
    var n = s[0],
      a = s[1];
    return su(n, a);
  });
};
ye.prototype.removeBlacklistedFields = function (e, t) {
  return this.removeDenylistedFields(e, t);
};
ye.prototype.removeDenylistedFields = function (e, t) {
  return e
    ? this.denylistedFields(t).then(function (r) {
        for (var s = 0; s < r.length; s++) {
          var n = r[s];
          n && n in e && delete e[n];
        }
        return e;
      })
    : Promise.resolve(e);
};
ye.prototype.metricsDisabledOrBlacklistedEvent = function (e, t) {
  return this.metricsDisabledOrDenylistedEvent(e, t);
};
ye.prototype.metricsDisabledOrDenylistedEvent = function (e, t) {
  return this.disabled(t).then(
    function (r) {
      return (
        r ||
        (e
          ? this.denylistedEvents(t).then(function (s) {
              return s.indexOf(e) > -1;
            })
          : !1)
      );
    }.bind(this),
  );
};
ye.prototype.deResFields = function (e) {
  return this.value("deResFields", e).then(function (t) {
    return t || [];
  });
};
ye.prototype.applyDeRes = function (e, t) {
  return e
    ? this.deResFields(t).then(function (r) {
        var s;
        return (
          r.forEach(function (n) {
            ((s = n.fieldName), s in e && (e[s] = Gb.deResNumber(e[s], n.magnitude, n.significantDigits)));
          }),
          e
        );
      })
    : Promise.resolve(e);
};
var Ne = function (e, t) {
  if (!d.isDefinedNonNullNonEmpty(e) || !d.isString(e)) throw new Error("No valid topic was provided to Delegates.");
  ((this.config = this.getOrCreateConfig(e)),
    d.isDefinedNonNull(t) && ((this.environment = t.environment), (this.eventRecorder = t.eventRecorder)),
    (this._useOrginalContextForDelegateFunc = !1));
};
Ne.prototype.init = function () {
  if (!d.isDefinedNonNull(this.environment)) throw new Error("No environment was provided to Delegate options.");
  if (!d.isDefinedNonNull(this.eventRecorder)) throw new Error("No eventRecorder was provided to Delegate options.");
  (this.config.environment.setDelegate(this.environment),
    this.config.logger.setDelegate(this.logger),
    this.config.network.setDelegate(this.network));
  var i = d.isFunction(this.configSources) ? this.configSources.bind(this) : null;
  return this.config.init(i);
};
Ne.prototype.mergeDelegates = function (i) {
  var e = this;
  for (var t in i) e[t] || (e[t] = i[t]);
  this.config.setDelegate(i.config);
};
Ne.prototype.cleanup = function () {
  (d.isFunction(this.eventRecorder.cleanup) && this.eventRecorder.cleanup(),
    (this.config = null),
    (this.eventRecorder = null),
    (this.environment = null));
};
Ne.prototype.setEventRecorder = function (e) {
  return (
    d.isDefinedNonNull(e) &&
      (d.isDefinedNonNull(this.eventRecorder)
        ? (d.setDelegates(this.eventRecorder, e), this.eventRecorder.setDelegate(e))
        : (this.eventRecorder = e)),
    this
  );
};
Ne.prototype.setEnvironment = function (e) {
  if (!d.isDefinedNonNull(this.environment)) this.environment = e;
  else {
    var t = Object.create(this.environment);
    (d.extend(t, e), (this.environment = t));
  }
  return this;
};
Ne.prototype.setConfig = function (e) {
  return (this.config.setDelegate(e), this);
};
Ne.prototype.getOrCreateConfig = function (e) {
  return (d.isDefinedNonNull(this.config) || (this.config = new ye(e)), this.config);
};
Ne.prototype.configSources = function () {
  throw new Error("This method should be implemented by subdelegates.");
};
function Ct() {
  this._operationPromiseChain = Promise.resolve();
}
Ct.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
Ct.prototype.recordEvent = function (e, t) {
  var r = Array.prototype.slice.call(arguments, 2),
    s = this;
  return (
    (this._operationPromiseChain = this._operationPromiseChain.then(function () {
      return Promise.resolve(t).then(function (n) {
        return s._recordEvent.apply(s, [e, n].concat(r));
      });
    })),
    this._operationPromiseChain
  );
};
Ct.prototype.flushUnreportedEvents = function () {
  var e = Array.prototype.slice.call(arguments),
    t = this;
  return this._operationPromiseChain.then(function () {
    return ((t._operationPromiseChain = Promise.resolve()), t._flushUnreportedEvents.apply(t, e));
  });
};
Ct.prototype._recordEvent = function (e, t) {};
Ct.prototype._flushUnreportedEvents = function (e) {};
var ui = {
    setDelegate: function (e) {
      return d.attachDelegate(this, e);
    },
    globalScope: function () {
      return d.globalScope();
    },
  },
  hr = {
    AJAX: "ajax",
    AJAX_SYNCHRONOUS: "ajaxSynchronous",
    IMAGE: "image",
    BEACON: "beacon",
    BEACON_SYNCHRONOUS: "beaconSynchronous",
  },
  m_ = ["dsId", "consumerId"];
function g_(i, e) {
  var t = { _topic: e };
  return (Object.setPrototypeOf(t, i), t);
}
var Ue = function (e) {
  (this._validateConfig(e),
    (this._config = e),
    (this._topicConfigCache = {}),
    (this._topicPropsCache = {}),
    (this.logger = wi("mt-event-queue")));
};
Ue.prototype._validateConfig = function (e) {
  var t = "please call constructor with a valid Config instance first.";
  if (e) {
    if (!e.topic || !d.isFunction(e.topic)) throw new TypeError("Unable to find config.topic function, " + t);
    if (!e.metricsDisabledOrDenylistedEvent || !d.isFunction(e.metricsDisabledOrDenylistedEvent))
      throw new TypeError("Unable to find config.metricsDisabledOrDenylistedEvent function, " + t);
    if (!e.removeDenylistedFields || !d.isFunction(e.removeDenylistedFields))
      throw new TypeError("Unable to find config.removeDenylistedFields function, " + t);
  } else throw new TypeError("Unable to find config, " + t);
};
Ue.prototype._removeIdentifiableFieldsForTopic = function (e, t) {
  ((this._topicPropsCache[e] = this._topicPropsCache[e] || {}),
    this._topicPropsCache[e].anonymous &&
      m_.forEach(function (r) {
        delete t[r];
      }));
};
Ue.prototype._record = function (e) {};
Ue.prototype.cleanup = function () {
  ((this._config = null), (this._topicConfigCache = null), (this._topicPropsCache = {}));
};
Ue.prototype.recordEvent = function (e, t) {
  if (!this._config || !t) return Promise.resolve(null);
  var r = this._config,
    s = this,
    n = arguments;
  return (
    d.isDefinedNonNullNonEmpty(e) &&
      e !== r.topic() &&
      ((r = this._topicConfigCache[e]), r || (r = this._topicConfigCache[e] = g_(this._config, e))),
    t.anonymous === !0 &&
      ((!d.isDefinedNonNull(this._topicPropsCache[e]) || this._topicPropsCache[e].anonymous !== !0) &&
        this.setProperties(e, { anonymous: !0 }),
      delete t.anonymous),
    r
      .metricsDisabledOrDenylistedEvent(t.eventType)
      .then(function (a) {
        return a
          ? null
          : r
              .removeDenylistedFields(t)
              .then(function () {
                return (
                  s._removeIdentifiableFieldsForTopic(e, t),
                  s._record.apply(s, [r].concat(Array.prototype.slice.call(n, 1)))
                );
              })
              .then(function () {
                return t;
              });
      })
      .catch(function (a) {
        return (s.logger.error(a), null);
      })
  );
};
Ue.prototype.sendMethod = function () {
  return "javascript";
};
Ue.prototype.setProperties = function (e, t) {
  ((this._topicPropsCache[e] = this._topicPropsCache[e] || {}), (this._topicPropsCache[e] = t));
};
var ra = {
  setDelegate: function (e) {
    return d.attachDelegate(this, e);
  },
  makeAjaxRequest: iu.makeAjaxRequest,
};
function nu() {
  var i = navigator.userAgent;
  return /iPad|iPhone|iPod/.test(i) && i.indexOf("IEMobile") == -1;
}
function v_() {
  return d.isFunction(ui.globalScope().fetch) && !/Firefox/.test(navigator.userAgent);
}
function ft() {
  return wi("mt-event-queue");
}
var C = {
    DEFAULT_REQUEST_TIMEOUT: 1e4,
    EVENTS_KEY: "events",
    EVENT_DELIVERY_VERSION: "1.0",
    MAX_PERSISTENT_QUEUE_SIZE: 100,
    RETRY_EXPONENT_BASE: 2,
    SEND_METHOD: hr,
    URL_DELIVERY_VERSION: 2,
    PROPERTIES_KEY: "properties",
  },
  v = {
    eventQueues: {},
    postIntervalEnabled: !0,
    enqueueEvent: function (e, t) {
      if (e && t && e.topic()) {
        var r = e.topic();
        return (
          (v.eventQueues = v.eventQueues || {}),
          (v.eventQueues[r] = v.eventQueues[r] || {}),
          (v.eventQueues[r].topicConfig = e),
          (v.eventQueues[r].flushConfig = v.eventQueues[r].flushConfig || {}),
          (v.eventQueues[r][C.EVENTS_KEY] = v.eventQueues[r][C.EVENTS_KEY] || []),
          v.eventQueues[r][C.EVENTS_KEY].push(t),
          Object.keys(v.eventQueues[r].flushConfig).length === 0 &&
            Promise.all([e.value("metricsUrl"), e.value("requestTimeout"), e.value("postFrequency")]).then(
              function (s) {
                var n = v.eventQueues[r].flushConfig;
                ((n.metricsUrl = s[0]), (n.requestTimeout = s[1]), (n.postFrequency = s[2]));
              },
            ),
          e.value("maxPersistentQueueSize").then(function (s) {
            return ((s = s || C.MAX_PERSISTENT_QUEUE_SIZE), v.trimEventQueues(v.eventQueues, s), t);
          })
        );
      } else return Promise.resolve(null);
    },
    trimEventQueues: function (e, t) {
      var r = Object.keys(e);
      r.length &&
        r.forEach(function (s) {
          var n = e[s][C.EVENTS_KEY];
          n &&
            n.length &&
            n.length > t &&
            (ft().warn(
              "eventQueue overflow, deleting LRU events: size is: " + n.length + " which is over max size: " + t,
            ),
            (e[s][C.EVENTS_KEY] = n.slice(-t)));
        });
    },
    resetTopicQueue: function (e) {
      v.eventQueues[e] && (v.eventQueues[e][C.EVENTS_KEY] = null);
    },
    resetTopicRetryAttempts: function (e) {
      v.eventQueues[e] && (v.eventQueues[e].retryAttempts = 0);
    },
    scheduleNextTopicRetryAttempt: function (e) {
      var t = e.topic();
      return v.eventQueues[t] && this.postIntervalEnabled
        ? e.value("postFrequency").then(function (r) {
            var s = v.eventQueues[t];
            ((s.retryAttempts = s.retryAttempts || 0), s.retryAttempts++);
            var n = Math.pow(C.RETRY_EXPONENT_BASE, s.retryAttempts) * r;
            (v.resetTopicPostInterval(t), v.setTopicPostInterval(e, n));
          })
        : Promise.resolve();
    },
    sendEvents: function (e, t) {
      var r = [];
      for (var s in v.eventQueues) {
        var n = v.eventQueues[s].topicConfig;
        if (d.isDefinedNonNull(n)) {
          var a = v.sendEventsForTopicConfig(n, e, t);
          r.push(a);
        } else
          ft().warn(
            'MetricsKit: Unable to find the topic config for the topic "' +
              s +
              '". Please ensure The topic has been initialized within delegates.',
          );
      }
      return Promise.all(r);
    },
    sendEventsForTopicConfig: function (e, t, r) {
      var s = e.topic(),
        n = v.eventQueues[s];
      return Promise.all([
        e.value("testExponentialBackoff"),
        e.value("metricsUrl"),
        e.disabled(),
        e.value("postFrequency"),
      ]).then(function (a) {
        var o = a[0],
          l = a[1],
          c = a[2],
          h = a[3];
        if (n && l && !c && !o) {
          if (!(n.retryAttempts && r)) {
            (v.resetTopicPostInterval(s), v.setTopicPostInterval(e, h));
            var g;
            switch (t) {
              case C.SEND_METHOD.IMAGE:
                g = v.sendEventsViaImage(e);
                break;
              case C.SEND_METHOD.BEACON:
                g = v.sendEventsViaBeacon(e);
                break;
              case C.SEND_METHOD.AJAX_SYNCHRONOUS:
                g = v.sendEventsViaAjax(e, !1);
                break;
              case C.SEND_METHOD.AJAX:
              default:
                g = v.sendEventsViaAjax(e, !0);
                break;
            }
            return g;
          }
        } else if (o) return v.scheduleNextTopicRetryAttempt(e);
      });
    },
    sendEventsViaImage: function (e) {
      var t = e.topic(),
        r = Promise.resolve();
      return (
        v.eventQueues[t] &&
          (r = Wi(e, function (s) {
            var n = s.metricsUrl,
              a = n.indexOf("?") == -1 ? "?" : "&",
              o = n + a + "responseType=image",
              l = v.eventQueues[t][C.EVENTS_KEY];
            (l &&
              l.length &&
              l.forEach(function (c) {
                var h = v.createQueryParams(c);
                if (h) {
                  var g = o + "&" + h,
                    m = new Image(),
                    P = v.eventQueues[t][C.PROPERTIES_KEY];
                  (P && P.anonymous && m.setAttribute("crossOrigin", "anonymous"), (m.src = g));
                }
              }),
              v.resetTopicQueue(t));
          })),
        r
      );
    },
    createQueryParams: function (e) {
      var t,
        r,
        s = "";
      return (
        Object.keys(e).forEach(function (n, a, o) {
          ((t = e[n]),
            (r = d.isString(t) ? t : JSON.stringify(t)),
            (s += n + "=" + encodeURIComponent(r)),
            a < o.length - 1 && (s += "&"));
        }),
        s.length ? s : null
      );
    },
    sendEventsViaAjax: function (e, t) {
      var r = Promise.resolve(),
        s = e.topic();
      if (v.eventQueues[s] && v.eventQueues[s][C.EVENTS_KEY]) {
        var n = v.eventQueues[s][C.EVENTS_KEY],
          a = Zi(n);
        (v.resetTopicQueue(s),
          a &&
            (r = Wi(e, function (o) {
              var l = o.metricsUrl,
                c = o.requestTimeout,
                h = function () {
                  v.resetTopicRetryAttempts(s);
                },
                g = function (ce, J) {
                  if (J >= 400 && J < 500) h();
                  else {
                    var Re = v.eventQueues[s][C.EVENTS_KEY] || [];
                    ((v.eventQueues[s][C.EVENTS_KEY] = n.concat(Re)), v.scheduleNextTopicRetryAttempt(e));
                  }
                },
                m = v.eventQueues[s][C.PROPERTIES_KEY] || {},
                P = { async: t, timeout: c };
              (m.anonymous && (P.withCredentials = !1), ra.makeAjaxRequest(l, "POST", a, h, g, P));
            })));
      }
      return r;
    },
    sendEventsViaBeacon: function (e) {
      var t = Promise.resolve();
      if (!d.isFunction(navigator.sendBeacon))
        return (ft().error("navigator.sendBeacon() is not available in the environment"), t);
      var r = e.topic(),
        s = v.eventQueues[r];
      if (s) {
        var n = s[C.PROPERTIES_KEY];
        if (n && n.anonymous)
          v_()
            ? (t = v.sendEventsViaFetch(e, { keepalive: !0 }))
            : nu()
              ? (t = v.sendEventsViaAjax(e, !1))
              : (t = v.sendEventsViaImage(e));
        else {
          var a = Zi(s[C.EVENTS_KEY]);
          a &&
            (v.resetTopicQueue(r),
            (t = Wi(e, function (o) {
              var l = o.metricsUrl,
                c = ui.globalScope().Blob,
                h = new c([a], { type: "application/json" }),
                g = navigator.sendBeacon(l, h);
              g || ft().error("navigator.sendBeacon() was unable to queue the data for transfer");
            })));
        }
      }
      return t;
    },
    sendEventsViaFetch: function (e, t) {
      var r = Promise.resolve(),
        s = e.topic(),
        n = v.eventQueues[s],
        a = d.isDefinedNonNull(t) ? t.keepalive : null;
      if (d.isDefinedNonNull(n)) {
        var o = Zi(n[C.EVENTS_KEY]);
        if (o) {
          v.resetTopicQueue(s);
          var l = n[C.PROPERTIES_KEY] || {};
          r = Wi(e, function (c) {
            var h = c.metricsUrl;
            d.globalScope().fetch(h, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: o,
              credentials: l.anonymous === !0 ? "omit" : "same-origin",
              keepalive: d.isDefinedNonNull(a) ? a : !0,
            });
          });
        }
      }
      return r;
    },
    setTopicPostInterval: function (e, t) {
      var r = e.topic();
      v.eventQueues[r] &&
        t &&
        this.postIntervalEnabled &&
        (this.resetTopicPostInterval(r),
        (v.eventQueues[r].postIntervalToken = ui.globalScope().setInterval(function () {
          (ft().debug("MetricsKit: triggering postIntervalTimer for " + r + " at " + new Date().toString()),
            v.sendEventsForTopicConfig(e));
        }, t)));
    },
    resetTopicPostInterval: function (e) {
      v.eventQueues[e] &&
        (ui.globalScope().clearInterval(v.eventQueues[e].postIntervalToken),
        (v.eventQueues[e].postIntervalToken = null));
    },
    resetQueuePostIntervals: function () {
      for (var e in v.eventQueues) v.resetTopicPostInterval(e);
    },
    setQueuePostIntervals: function () {
      var e = [],
        t = function (o) {
          return function (l) {
            v.setTopicPostInterval(o, l);
          };
        };
      for (var r in v.eventQueues) {
        var s = v.eventQueues[r][C.EVENTS_KEY],
          n = v.eventQueues[r].topicConfig;
        if (s && s.length && n) {
          var a = n.value("postFrequency").then(t(n));
          e.push(a);
        }
      }
      return Promise.all(e);
    },
    objectContainsValue: function (e, t) {
      var r = !1;
      for (var s in e) {
        var n = e[s];
        if (e.hasOwnProperty(s) && !d.isFunction(n) && n === t) {
          r = !0;
          break;
        }
      }
      return r;
    },
    setProperties: function (e, t) {
      ((v.eventQueues = v.eventQueues || {}),
        (v.eventQueues[e] = v.eventQueues[e] || {}),
        (v.eventQueues[e][C.PROPERTIES_KEY] = t));
    },
  };
function Ji() {
  return v;
}
function Zi(i) {
  var e = null;
  if (i && i.length) {
    var t = {};
    ((t.deliveryVersion = C.EVENT_DELIVERY_VERSION), (t.postTime = Date.now()), (t[C.EVENTS_KEY] = i));
    try {
      e = JSON.stringify(t);
    } catch (r) {
      ft().error("Error stringifying events as JSON: " + r);
    }
  }
  return e;
}
function b_(i) {
  return Zi([i]);
}
function au(i) {
  return i.value("metricsUrl").then(function (e) {
    var t = e + "/" + C.URL_DELIVERY_VERSION + "/";
    return t + i.topic();
  });
}
function Wi(i, e) {
  if (!d.isFunction(e)) {
    ft().warn("No callback function is provided for resolveTopicConfigWithCallback()");
    return;
  }
  if (d.isString(i.metricsUrl) && !d.isFunction(i.value)) {
    var t = d.isFunction(i.topic) ? i.topic() : i.topic,
      r = i.metricsUrl + "/" + C.URL_DELIVERY_VERSION + "/" + t,
      s = i.requestTimeout || C.DEFAULT_REQUEST_TIMEOUT,
      n = i.postFrequency;
    return e({ requestTimeout: Math.min(s, n), metricsUrl: r });
  } else
    return Promise.all([i.value("requestTimeout"), i.value("postFrequency"), au(i)]).then(function (a) {
      var o = a[0] || C.DEFAULT_REQUEST_TIMEOUT,
        l = a[1],
        c = a[2];
      return e({ requestTimeout: Math.min(o, l), metricsUrl: c });
    });
}
function __(i) {
  return Promise.all([i.value("requestTimeout"), i.value("postFrequency")]).then(function (e) {
    var t = e[0] || C.DEFAULT_REQUEST_TIMEOUT,
      r = e[1];
    return Math.min(t, r);
  });
}
function T_(i, e, t) {
  var r = i.topic();
  return i.disabled().then(function (s) {
    if (!s)
      return i
        .value("postFrequency")
        .then(function (n) {
          return (
            n === 0 && (t = !0),
            v.enqueueEvent(i, e).then(function () {
              return n;
            })
          );
        })
        .then(function (n) {
          if (t) return v.sendEvents(C.SEND_METHOD.AJAX, !0);
          !v.eventQueues[r].postIntervalToken && v.postIntervalEnabled && v.setTopicPostInterval(i, n);
        });
  });
}
function E_(i, e) {
  return i
    ? e === hr.BEACON_SYNCHRONOUS
      ? k_()
      : d.isString(e) && v.objectContainsValue(hr, e)
        ? v.sendEvents(e, !0)
        : d.isFunction(navigator.sendBeacon)
          ? v.sendEvents(C.SEND_METHOD.BEACON, !0)
          : nu()
            ? v.sendEvents(C.SEND_METHOD.AJAX_SYNCHRONOUS, !0)
            : v.sendEvents(C.SEND_METHOD.IMAGE, !0)
    : v.sendEvents(C.SEND_METHOD.AJAX, !0);
}
function k_() {
  for (var i in v.eventQueues) {
    var e = v.eventQueues[i],
      t = e.flushConfig,
      r = d.extend({}, t, {
        _topic: i,
        topic: function () {
          return this._topic;
        },
      });
    v.sendEventsViaBeacon(r);
  }
}
var _e = function (e) {
  Ue.apply(this, arguments);
};
_e.prototype = Object.create(Ue.prototype);
_e.prototype.constructor = _e;
_e.prototype._utResetQueue = function () {
  for (var e in Ji().eventQueues) Ji().resetTopicPostInterval(e);
  Ji().eventQueues = {};
};
_e.prototype._record = function (e, t, r) {
  return T_(e, t, r);
};
_e.prototype.SEND_METHOD = hr;
_e.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
_e.prototype.flushUnreportedEvents = function (e, t) {
  return E_.apply(null, arguments);
};
_e.prototype.setProperties = function (e, t) {
  (Object.getPrototypeOf(_e.prototype).setProperties.call(this, e, t), Ji().setProperties(e, t));
};
_e.prototype.cleanup = function () {
  (Object.getPrototypeOf(_e.prototype).cleanup.call(this), this._utResetQueue());
};
var _i = function (e) {
  Ue.apply(this, arguments);
};
_i.prototype = Object.create(Ue.prototype);
_i.prototype.constructor = _i;
_i.prototype._record = function (e, t) {
  var r = b_(t);
  if (r)
    return Promise.all([au(e), __(e)]).then(
      function (s) {
        var n = s[0],
          a = s[1],
          o = { timeout: a };
        (this._topicPropsCache[e.topic()] && this._topicPropsCache[e.topic()].anonymous && (o.withCredentials = !1),
          ra.makeAjaxRequest(n, "POST", r, null, null, o));
      }.bind(this),
    );
};
var S_ = wi("mt-event-queue");
function R(i) {
  this._config = i;
}
R.prototype._document = function () {
  if (typeof document < "u") return document;
  throw "metricskit-delegates-html.environment HTML delegate 'document' object not found";
};
R.prototype._window = function () {
  if (typeof window < "u") return window;
  throw "metricskit-delegates-html.environment HTML delegate 'window' object not found";
};
R.prototype.browser = function () {
  var e = this._window().navigator.userAgent;
  return !d.isDefinedNonNull(this._config) || !d.isDefinedNonNullNonEmpty(e)
    ? null
    : this._config.value("browserMaps").then(function (t) {
        if (!d.isDefinedNonNull(t)) return null;
        for (var r = t.specifiedBrowsers || [], s = t.browserMap || {}, n = null, a = 0; a < r.length; a++) {
          var o = r[a];
          if (e.indexOf(o) > -1) {
            n = o;
            break;
          }
        }
        if (!d.isDefinedNonNull(n)) {
          var l = e.match(/Mozilla\/5.0 \((.*?)\)(\s|$)((.*?)\/(.*?)(\s)\(.*\))?(.*?)\/(.*?)(\s|$)/);
          d.isDefinedNonNullNonEmpty(l) && l.length >= 8 && (n = l[7]);
        }
        d.isDefinedNonNull(n) ? (n = n.trim()) : (n = "unknown");
        var c = s[n] || n;
        return c;
      });
};
R.prototype.cookie = function () {
  return this._window().document.cookie;
};
R.prototype.pageUrl = function () {
  return this._window().location.href;
};
R.prototype.parentPageUrl = function () {
  var e = this._window(),
    t = e.parent,
    r;
  if (t !== e)
    try {
      r = t.location.href;
    } catch {
      r = this._document().referrer;
    }
  return r;
};
R.prototype.pixelRatio = function () {
  return this._window().devicePixelRatio;
};
R.prototype.screenHeight = function () {
  return this._window().screen.height;
};
R.prototype.screenWidth = function () {
  return this._window().screen.width;
};
R.prototype.userAgent = function () {
  return this._window().navigator.userAgent;
};
R.prototype.windowInnerHeight = function () {
  return this._window().innerHeight;
};
R.prototype.windowInnerWidth = function () {
  return this._window().innerWidth;
};
R.prototype.windowOuterHeight = function () {
  return this._window().outerHeight;
};
R.prototype.windowOuterWidth = function () {
  return this._window().outerWidth;
};
R.prototype.timeOriginOffset = function () {
  var e = null,
    t = this._window().performance;
  return (t && t.timing && (e = t.timing.navigationStart), e);
};
R.prototype.app = function () {};
R.prototype.appVersion = function () {};
R.prototype.capacityData = function () {};
R.prototype.capacityDataAvailable = function () {};
R.prototype.capacityDisk = function () {};
R.prototype.capacitySystem = function () {};
R.prototype.capacitySystemAvailable = function () {};
R.prototype.connectionType = function () {};
R.prototype.dsId = function () {};
R.prototype.hardwareBrand = function () {};
R.prototype.hardwareFamily = function () {};
R.prototype.hardwareModel = function () {};
R.prototype.hostApp = function () {};
R.prototype.hostAppVersion = function () {};
R.prototype.os = function () {};
R.prototype.osBuildNumber = function () {};
R.prototype.osLanguages = function () {};
R.prototype.osVersion = function () {};
R.prototype.resourceRevNum = function () {};
R.prototype.storeFrontCountryCode = function () {};
R.prototype.storeFrontHeader = function () {};
R.prototype.storeFrontLanguage = function () {};
R.prototype.userType = function () {};
function Le(i) {
  (Ct.call(this), (this._proxyEventRecorder = i), (this.SEND_METHOD = i.SEND_METHOD));
}
Le.prototype = Object.create(Ct.prototype);
Le.prototype.constructor = Le;
Le.prototype._recordEvent = function (e, t) {
  return this._proxyEventRecorder.recordEvent.apply(this._proxyEventRecorder, arguments);
};
Le.prototype.flushUnreportedEvents = function (e, t) {
  var r = this,
    s = Array.prototype.slice.call(arguments);
  return d.isDefinedNonNull(this._proxyEventRecorder.SEND_METHOD) &&
    t === this._proxyEventRecorder.SEND_METHOD.BEACON_SYNCHRONOUS
    ? this._proxyEventRecorder.flushUnreportedEvents.apply(this._proxyEventRecorder, arguments)
    : this._operationPromiseChain.then(function () {
        return (
          (r._operationPromiseChain = Promise.resolve()),
          r._proxyEventRecorder.flushUnreportedEvents.apply(r._proxyEventRecorder, s)
        );
      });
};
Le.prototype._flushUnreportedEvents = function () {
  return this._proxyEventRecorder.flushUnreportedEvents.apply(this._proxyEventRecorder, arguments);
};
Le.prototype.sendMethod = function () {
  return this._proxyEventRecorder.sendMethod.apply(this._proxyEventRecorder, arguments);
};
Le.prototype.setProperties = function (e, t) {
  return this._proxyEventRecorder.setProperties.apply(this._proxyEventRecorder, arguments);
};
Le.prototype.cleanup = function () {
  return this._proxyEventRecorder.cleanup.apply(this._proxyEventRecorder, arguments);
};
var ot = function (e, t) {
  var r = this.getOrCreateConfig(e);
  (Ne.call(this, e, { environment: new R(r), eventRecorder: new Le(new _e(r)) }),
    (this.immediateEventRecorder = new Le(new _i(r))),
    (this.network = null),
    (this.logger = null),
    t &&
      (this.mergeDelegates(t),
      t.environment && this.setEnvironment(t.environment),
      t.eventRecorder && this.setEventRecorder(t.eventRecorder),
      t.network && this.setNetwork(t.network),
      t.logger && this.setLogger(t.logger),
      t.config && (t.config.url && this.config.setDelegate({ configUrl: t.config.url }), this.setConfig(t.config))));
};
ot.prototype = Object.create(Ne.prototype);
ot.prototype.constructor = ot;
ot.prototype.setEnvironment = function (i) {
  return (ui.setDelegate(i), Ne.prototype.setEnvironment.call(this, i));
};
ot.prototype.setNetwork = function (i) {
  return (i && ((this.network = i), ra.setDelegate(i)), this);
};
ot.prototype.setLogger = function (i) {
  return (i && ((this.logger = i), S_.setDelegate(i)), this);
};
ot.prototype.setImmediateEventRecorder = function (i) {
  if (i) {
    var e = Object.create(this.immediateEventRecorder);
    (Object.assign(e, i), (this.immediateEventRecorder = e));
  }
  return this;
};
ot.prototype.configSources = function () {
  var e = this;
  return new Promise(function (t, r) {
    var s = function (l) {
        try {
          var c = JSON.parse(l);
          (e.config.setCachedSource(c), e.config.setServiceSource(c), t(c));
        } catch (h) {
          n(h);
        }
      },
      n = function (l) {
        (e.config.setCachedSource(e.config.cachedSource()), r(l));
      },
      a = Promise.resolve(e.config.configUrl());
    a.then(function (o) {
      jb.exponentialBackoff(e.config.network.makeAjaxRequest.bind(e.config.network, o, "GET", null), s, n);
    }).catch(n);
  });
};
var Ai = function () {};
Ai.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
Ai.prototype.localStorageObject = Q.localStorageObject;
Ai.prototype.sessionStorageObject = Q.sessionStorageObject;
Ai.prototype.platformIdentifier = function (e, t, r) {};
var P_ = function () {
  ((this.environment = new Ai()), (this.logger = wi("mt-client-constraints")));
};
function Xs(i, e, t, r) {
  if (!d.isDefined(i) || !d.isDefinedNonNullNonEmpty(e) || !d.isFunction(r)) return i;
  var s = e.split(".");
  return Js(i, s, null, [], null, t, r);
}
function Js(i, e, t, r, s, n, a) {
  if (d.isFunction(i)) return s || i;
  if ((r.push(t), e.length === 0)) return (a(i, t, r.slice(1).join("."), s), s || i);
  if (!d.isDefined(i)) return s || i;
  var o = n ? i : {},
    l = e.shift();
  if (l.length > 2 && l.indexOf("[]") === l.length - 2) {
    ((l = l.slice(0, -2)), r.push(l), d.extend(o, i));
    var c = o[l];
    if (d.isDefinedNonNull(c)) {
      var h = c.map(function (m, P) {
        var W = n ? c : c.slice();
        return (Js(m, e.slice(), P, r, W, n, a), r.pop(), W[P]);
      });
      o[l] = h;
    }
  } else {
    var g = i[l];
    (d.extend(o, i), (o = Js(g, e, l, r, o, n, a)));
  }
  return (r.pop(), s ? ((s[t] = o), s) : o);
}
var jo = {
  all: {
    initMatchValue: !0,
    accumulateMatchResult: function (i, e) {
      return i && e;
    },
  },
  any: {
    initMatchValue: !1,
    accumulateMatchResult: function (i, e) {
      return i || e;
    },
  },
};
function I_(i) {
  var e = jo[i];
  return (d.isDefinedNonNull(e) || (e = jo.all), e);
}
function w_(i, e, t) {
  if (!d.isObject(e) || !d.isObject(t)) return !1;
  var r = t.matchType,
    s = t.matches;
  if (!d.isDefinedNonNullNonEmpty(s)) return !1;
  var n = I_(r),
    a = n.initMatchValue;
  return (
    Xs(e, i, !1, function (o, l, c, h) {
      var g = Object.keys(s).every(function (m) {
        var P = s[m];
        return d.isDefinedNonNull(Kt[m]) ? Kt[m](l, h, P) : !1;
      });
      a = n.accumulateMatchResult(a, g);
    }),
    !!a
  );
}
function A_(i, e) {
  return !!d.isObject(e) && e.hasOwnProperty(i) && d.isDefinedNonNullNonEmpty(e[i]);
}
function R_(i, e, t) {
  if (!d.isObject(e)) return !1;
  var r = e[i];
  return e.hasOwnProperty(i) && t.indexOf(r) > -1;
}
function C_(i, e, t) {
  if (!d.isObject(e) || !d.isArray(t)) return !1;
  var r = e[i];
  return e.hasOwnProperty(i) && t.indexOf(r) === -1;
}
var Kt = { nonEmpty: A_, valueMatches: R_, nonValueMatches: C_, nestedFieldMatches: w_ },
  pr = { OVERRIDE_FIELD_VALUE: "overrideFieldValue" },
  sa = function () {};
sa.prototype.constrainedValue = function (e, t, r) {
  var s = e && e.hasOwnProperty(r) ? e[r] : null;
  return this.applyConstraintRules(s, t);
};
sa.prototype.applyConstraintRules = function (e, t) {
  var r = e;
  if (t) {
    var s = t.denylisted || t.blacklisted;
    s ? (r = null) : t.hasOwnProperty(pr.OVERRIDE_FIELD_VALUE) && (r = t.overrideFieldValue);
  }
  return r;
};
var D_ = be.exceptionString,
  Se = function (e) {
    this._constraintsInstance = e;
  };
Se.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
Se.prototype.constrainedValue = function (e, t, r, s) {
  throw D_("field_actions.Base", "constrainedValue");
};
Se.prototype.performAction = function (e, t, r, s) {
  return (d.isDefinedNonNull(s) && !d.isEmptyObject(s) && (e = this.constrainedValue(e, s, r, t)), e);
};
function ou(i) {
  i = i || "";
  var e = lu(i).split("/"),
    t,
    r,
    s;
  return (
    i.indexOf("//") === -1 ? (t = e[0]) : (t = e[2]), (r = t.substring(t.indexOf("@") + 1)), (s = r.split(":")[0]), s
  );
}
function O_(i) {
  var e = ou(i).split("."),
    t = e[e.length - 1],
    r = e[e.length - 2],
    s = 2;
  return (t && t.length === 2 && r && (r.length === 2 || r in M_()) && (s = 3), e.slice(-1 * s).join("."));
}
function M_() {
  var i = { com: !0, org: !0, net: !0, edu: !0, gov: !0 };
  return i;
}
function lu(i, e) {
  var t = i || "",
    r = t.split("?"),
    s = r[0],
    n = L_(r[1]).split("&"),
    a = n
      .filter(function (o) {
        var l = o.split("="),
          c = l[0],
          h = l[1];
        return d.isArray(e)
          ? e.indexOf(c) !== -1
          : d.isObject(e)
            ? d.isObject(e[c]) && d.isArray(e[c].allowedValues) && e[c].allowedValues.indexOf(h) !== -1
            : !1;
      })
      .join("&");
  return a.length > 0 ? s + "?" + a : s;
}
function L_(i) {
  var e = i || "";
  return e.split("#")[0];
}
function N_(i, e) {
  var t = i || "",
    r = e || [],
    s = r.reduce(function (n, a) {
      var o = new RegExp(a.searchPattern, a.flags),
        l = a.replaceVal;
      return n.replace(o, l);
    }, t);
  return s;
}
var Zs = "-",
  U_ = "z";
function cu(i) {
  if (!d.isDefinedNonNull(i) || !d.isInteger(i.idVersion)) return "0";
  var e = be.uuid(),
    t = i.generatedIdSeparator || U_,
    r = x_(i) + Zs + e || "",
    s = r
      .split(Zs)
      .map(function (n) {
        var a = parseInt(n, 16);
        return be.convertNumberToBaseAlphabet(a, be.base61Alphabet);
      })
      .join(t);
  return s;
}
function x_(i) {
  var e = [i.idVersion];
  return (
    i.time && e.push(i.time),
    e
      .map(function (t) {
        return t.toString(16);
      })
      .join(Zs)
  );
}
function uu(i, e, t, r) {
  var s = this.storageKey(r, t, e),
    n = this._constraintsInstance.system.environment,
    a = Q.objectFromStorage(n.localStorageObject(), s) || {};
  return (
    (a.value = this.idString(a, e)),
    this.rulesHaveLifespan(e) &&
      (!d.isNumber(a.expirationTime) || this.timeExpired(a.expirationTime)) &&
      (a.expirationTime = this.expirationTime(e.lifespan)),
    Q.saveObjectToStorage(n.localStorageObject(), s, a),
    (i = a.value),
    i
  );
}
var Wo = {};
function F_(i, e, t, r) {
  var s = this.storageKey(r, t, e),
    n = Wo[s];
  return (n || ((n = uu.apply(this, arguments)), (Wo[s] = n)), n);
}
var na = "_",
  K_ = "mtId",
  ne = function () {
    Se.apply(this, arguments);
  };
ne.prototype = Object.create(Se.prototype);
ne.prototype.constructor = ne;
ne.prototype.SCOPE_STRATEGIES = { ALL: "all", MAIN_DOMAIN: "mainDomain" };
ne.prototype.rulesHaveLifespan = function (e) {
  return ((e = e || {}), d.isNumber(e.lifespan));
};
ne.prototype.expirationTime = function (e) {
  return e ? Date.now() + e : null;
};
ne.prototype.storageKey = function (e, t, r) {
  var s = this.scope(t, r);
  return this.storageKeyPrefix(r, e) + (s ? na + s : "");
};
ne.prototype.storageKeyPrefix = function (e, t) {
  return e && d.isString(e.storageKeyPrefix) && e.storageKeyPrefix.length > 0 ? e.storageKeyPrefix : K_ + na + t;
};
ne.prototype.scope = function (e, t) {
  var r = "";
  if (t && (t.namespace && (r += t.namespace), t.scopeStrategy)) {
    var s;
    switch (t.scopeStrategy) {
      case this.SCOPE_STRATEGIES.MAIN_DOMAIN:
        var n = t.scopeFieldName;
        s = O_(e[n]) || "unknownDomain";
        break;
      case this.SCOPE_STRATEGIES.ALL:
      default:
        s = this.SCOPE_STRATEGIES.ALL;
        break;
    }
    (r.length && (r += na), (r += s));
  }
  return r;
};
ne.prototype.idString = function (e, t) {
  var r = e ? e.value : null,
    s = r;
  return ((!r || (d.isNumber(e.expirationTime) && this.timeExpired(e.expirationTime))) && (s = this.generateId(t)), s);
};
ne.prototype.generateId = function (e) {
  return (
    (e = e || {}),
    cu({
      idVersion: this.generatedIdVersion(),
      time: this.expirationTime(e.lifespan),
      generatedIdSeparator: this.generatedIdSeparator(e.tokenSeparator),
    })
  );
};
ne.prototype.generatedIdVersion = function () {
  return 4;
};
ne.prototype.idTokenSeparator = function () {
  return "-";
};
ne.prototype.generatedIdSeparator = function (e) {
  return e || "z";
};
ne.prototype.timeExpired = function (e) {
  return e <= Date.now();
};
ne.prototype.constrainedValue = function (e, t, r, s) {
  return (
    r &&
      t &&
      !d.isEmptyObject(t) &&
      (t.persistIdForSession === !0 ? (e = F_.apply(this, arguments)) : (e = uu.apply(this, arguments))),
    e
  );
};
var du = function (e, t) {
  ((this._base = e),
    (this._idAction = new ne(t)),
    this._idAction.setDelegate({
      storageKey: function (s, n, a) {
        return this.storageKeyPrefix() + "_" + this.scope(n, a);
      }.bind(this._idAction),
      storageKeyPrefix: function () {
        return "mtClientId";
      },
    }));
};
du.prototype.constrainedValue = function (e, t) {
  var r = t;
  t &&
    d.isNumber(t.expirationPeriod) &&
    ((r = d.extend({}, t)), (r.lifespan = r.expirationPeriod), delete r.expirationPeriod);
  var s = e ? e.clientId : null,
    n = this._idAction.performAction(s, "clientId", e, r);
  return this._base.applyConstraintRules(n, t);
};
var Et = function () {
  Se.apply(this, arguments);
};
Et.prototype = Object.create(Se.prototype);
Et.prototype.constructor = Et;
Et.prototype.SCOPES = {
  HOSTNAME: "hostname",
  FULL: "full",
  FULL_WITHOUT_PARAMS: "fullWithoutParams",
  FULL_WITH_REPLACEMENTS: "fullWithReplacements",
};
Et.prototype.constrainedValue = function (e, t) {
  if (e && t && t.scope)
    switch (t.scope) {
      case this.SCOPES.HOSTNAME:
        e = ou(e);
        break;
      case this.SCOPES.FULL_WITHOUT_PARAMS:
        e = lu(e, t.allowedParams);
        break;
      case this.SCOPES.FULL_WITH_REPLACEMENTS:
        e = N_(e, t.replacements);
        break;
      case this.SCOPES.FULL:
    }
  return e;
};
var hu = function (e) {
  ((this._base = e), (this._urlAction = new Et()));
};
hu.prototype.constrainedValue = function (e, t) {
  var r = e ? e.parentPageUrl : null,
    s = this._urlAction.performAction(r, "parentPageUrl", e, t);
  return this._base.applyConstraintRules(s, t);
};
var B_ = function (i) {
    ((this.base = new sa()), (this.clientId = new du(this.base, i)), (this.parentPageUrl = new hu(this.base)));
  },
  aa = function (e) {
    this._fieldHandlers = new B_(e);
  };
aa.prototype.applyConstraints = function (e, t) {
  return (t && t.fieldConstraints && (e = this.applyFieldConstraints(e, t.fieldConstraints)), e);
};
aa.prototype.applyFieldConstraints = function (e, t) {
  if (t) {
    var r = {},
      s,
      n,
      a;
    for (a in t)
      ((n = t[a]),
        (e.hasOwnProperty(a) || n.generateValue === !0 || n.hasOwnProperty(pr.OVERRIDE_FIELD_VALUE)) &&
          (a in this._fieldHandlers
            ? (s = this._fieldHandlers[a].constrainedValue(e, n))
            : (s = this._fieldHandlers.base.constrainedValue(e, n, a)),
          (r[a] = s)));
    for (a in r) e[a] = r[a];
    e = Ur.mergeAndCleanEventFields(e);
  }
  return e;
};
function pu(i, e, t, r) {
  var s = i || {};
  if (
    ((r =
      r ||
      function (c, h, g) {
        return c[g] || {};
      }),
    e && e[t])
  ) {
    var n,
      a,
      o = s[t] || {};
    s[t] = o;
    for (n in e[t]) {
      var l = r(o, e[t], n);
      o[n] = l;
      for (a in e[t][n]) l[a] = e[t][n][a];
    }
  }
  return s;
}
var Qt = function (e) {
  this.treatment = new aa(e);
};
Qt.prototype.constraintsForEvent = function (e, t, r) {
  if (!t) return Promise.resolve(null);
  var s = this;
  return Promise.resolve(t.constraintProfile(r))
    .then(function (n) {
      if (!n) return null;
      var a = "constraints.profiles." + n;
      return t.value(a, r);
    })
    .then(function (n) {
      var a = null;
      return (
        n &&
          n.precedenceOrderedRules &&
          (a = n.precedenceOrderedRules.reduce(function (o, l) {
            return (s.eventMatchesRule(e, l) && (o = s.updateRules(o, l)), o);
          }, {})),
        a
      );
    });
};
Qt.prototype.eventMatchesRule = function (e, t) {
  var r = !1;
  return (
    e &&
      t.filters &&
      (t.filters === "any"
        ? (r = !0)
        : d.isObject(t.filters) &&
          (r =
            this.eventMatchesNonEmptyFields(e, t.filters.nonEmptyFields) &&
            this.eventMatchesFieldValues(e, t.filters.valueMatches))),
    r
  );
};
Qt.prototype.eventMatchesNonEmptyFields = function (e, t) {
  var r = !1;
  return (
    e &&
      (!t || !d.isArray(t)
        ? (r = !0)
        : (r = t.every(function (s) {
            return Kt.nonEmpty(s, e);
          }))),
    r
  );
};
Qt.prototype.eventMatchesFieldValues = function (e, t) {
  var r = !1;
  return (
    e &&
      (!t || !d.isObject(t) || d.isEmptyObject(t)
        ? (r = !0)
        : (r = Object.keys(t).every(function (s) {
            var n = t[s];
            return Kt.valueMatches(s, e, n);
          }))),
    r
  );
};
Qt.prototype.updateRules = function (e, t) {
  return pu(e, t, "fieldConstraints");
};
var fu = function () {};
fu.prototype.performAction = function (e, t, r) {
  return r !== !0 ? e : null;
};
var yu = function () {};
yu.prototype.performAction = function (e, t, r) {
  return !e || !d.isArray(r) || d.isEmptyArray(r)
    ? e
    : ((e = d.extend({}, e)),
      r.forEach(function (s) {
        delete e[s];
      }),
      d.isEmptyObject(e) ? null : e);
};
var mu = function () {};
mu.prototype.performAction = function (e, t, r) {
  if (!e || !d.isArray(r) || d.isEmptyArray(r)) return e;
  var s = {};
  return (
    r.forEach(function (n) {
      d.isDefinedNonNull(e[n]) && (s[n] = e[n]);
    }),
    d.isEmptyObject(s) ? null : s
  );
};
var V_ = "mtSessionization",
  gu = "_",
  H_ = "-",
  ls = "sessionId",
  cs = "sessionStartTime",
  et = function (e) {
    this._constraintsInstance = e;
  };
et.prototype.performAction = function (e, t, r) {
  if (!d.isDefinedNonNull(e) || !d.isDefined(r)) return e;
  if (d.isDefinedNonNull(r.sessionResetOptions)) {
    if (!d.isDefinedNonNull(r.sessionResetOptions.filters))
      throw new SyntaxError('sessionizationFields Action: unable to find the required config "filters"');
    var s = this._resetSession(e, t, r);
    if (s !== !0) return e;
  }
  e = d.extend({}, e);
  var n = this._storageKey(e, r),
    a = this._constraintsInstance.system.environment,
    o = Q.objectFromStorage(a.localStorageObject(), n) || {};
  (this._shouldCreateNewSession(t, o, r) &&
    ((o.sessionId = this._generateSessionId(r)),
    (o.rawFirstEventTimeInSession = t.eventTime),
    (o.firstEventTimeInSession = e.eventTime),
    (o.eventCount = 0)),
    (o.rawLastEventTimeInSession = t.eventTime),
    (o.lastEventTimeInSession = e.eventTime),
    (o.eventCount += 1),
    Q.saveObjectToStorage(a.localStorageObject(), n, o));
  var l = this._getSessionFieldNames(r);
  return ((e[l.sessionId] = o.sessionId), r.sessionStartTime && (e[l.sessionStartTime] = o.firstEventTimeInSession), e);
};
et.prototype._storageKey = function (e, t) {
  var r = this._scope(e, t);
  return this._storageKeyPrefix(t) + (d.isEmptyString(r) ? "" : gu + r);
};
et.prototype._storageKeyPrefix = function (e) {
  return e && d.isString(e.storageKeyPrefix) && e.storageKeyPrefix.length > 0 ? e.storageKeyPrefix : V_;
};
et.prototype._scope = function (e, t) {
  var r = "";
  return (
    d.isDefined(t) &&
      (d.isString(t.namespace) && (r += t.namespace),
      d.isString(t.scopeFieldName) &&
        d.isDefinedNonNull(e[t.scopeFieldName]) &&
        ((r += gu), (r += e[t.scopeFieldName].toString()))),
    r
  );
};
et.prototype._generateSessionId = function (e) {
  return cu({ idVersion: 1, time: Date.now(), idTokenSeparator: H_, generatedIdSeparator: e.tokenSeparator });
};
et.prototype._shouldCreateNewSession = function (e, t, r) {
  var s = !1;
  return (
    (s |= !d.isDefinedNonNull(t.sessionId)),
    d.isDefinedNonNull(r.endSessionConditions) &&
      (d.isDefinedNonNull(r.endSessionConditions.lifespan) &&
        (s |= e.eventTime >= t.rawFirstEventTimeInSession + r.endSessionConditions.lifespan),
      d.isDefinedNonNull(r.endSessionConditions.idleSpan) &&
        (s |= e.eventTime >= t.rawLastEventTimeInSession + r.endSessionConditions.idleSpan),
      d.isDefinedNonNull(r.endSessionConditions.eventCount) &&
        (s |= t.eventCount >= r.endSessionConditions.eventCount)),
    s
  );
};
et.prototype._resetSession = function (e, t, r) {
  var s = r.sessionResetOptions,
    n = this._constraintsInstance._constraintGenerator;
  if (d.isDefinedNonNull(n) && d.isDefinedNonNull(n.eventMatchesTreatment) && n.eventMatchesTreatment(t, s)) {
    var a = this._storageKey(e, r),
      o = this._constraintsInstance.system.environment;
    return (Q.saveObjectToStorage(o.localStorageObject(), a, void 0), s.newSessionAfterReset);
  }
  return !0;
};
et.prototype._getSessionFieldNames = function (e) {
  var t = { sessionId: ls, sessionStartTime: cs };
  return (
    d.isDefinedNonNull(e.sessionFields) &&
      (d.isDefinedNonNullNonEmpty(e.sessionFields[ls]) && (t.sessionId = e.sessionFields[ls]),
      d.isDefinedNonNullNonEmpty(e.sessionFields[cs]) && (t.sessionStartTime = e.sessionFields[cs])),
    t
  );
};
var oa = function () {};
oa.prototype.performAction = function (e, t, r) {
  if (!e || !r || !d.isString(r.timeReference) || !d.isNumber(r.bucketInterval) || !d.isArray(r.fields)) return e;
  var s = e[r.timeReference];
  if (!d.isNumber(s)) return e;
  var n = this._clampToBoundary(s, r.bucketInterval),
    a = n - s;
  return (
    (e[r.timeReference] = n),
    r.fields.forEach(function (o) {
      var l = e[o];
      d.isNumber(l) && (e[o] += a);
    }),
    e
  );
};
oa.prototype._clampToBoundary = function (e, t) {
  var r = e % t,
    s = e - r,
    n = s + t;
  return r <= t / 2 ? s : n;
};
var it = {
    blacklistedEventAction: "blacklisted",
    denylistedEventAction: "denylisted",
    blacklistedFieldsAction: "blacklistedFields",
    denylistedFieldsAction: "denylistedFields",
    whitelistedFieldsAction: "whitelistedFields",
    allowlistedFieldsAction: "allowlistedFields",
    sessionizationFieldsAction: "sessionizationFields",
    clampingEventAction: "clamping",
  },
  vu = function (e) {
    var t = new fu(),
      r = new yu(),
      s = new mu(),
      n = new et(e),
      a = new oa();
    ((this._actions = {}),
      (this._actions[it.blacklistedEventAction] = t),
      (this._actions[it.denylistedEventAction] = t),
      (this._actions[it.blacklistedFieldsAction] = r),
      (this._actions[it.denylistedFieldsAction] = r),
      (this._actions[it.whitelistedFieldsAction] = s),
      (this._actions[it.allowlistedFieldsAction] = s),
      (this._actions[it.sessionizationFieldsAction] = n),
      (this._actions[it.clampingEventAction] = a));
  };
vu.prototype.getAction = function (e) {
  return this._actions[e];
};
var di = "start",
  $_ = "value",
  q_ = function (e, t) {
    var r = -1,
      s = r;
    if (!d.isDefinedNonNull(t) || e.length === 0 || (d.isDefinedNonNull(e[0]) && t < e[0][di])) return r;
    if (e[e.length - 1][di] < t) s = e.length - 1;
    else
      for (var n = 0; n < e.length; n++) {
        var a = e[n][di];
        if (a === t) {
          s = n;
          break;
        } else if (a > t) {
          s = n - 1;
          break;
        }
      }
    return s;
  },
  Ti = function () {
    Se.apply(this, arguments);
  };
Ti.prototype = Object.create(Se.prototype);
Ti.prototype.constructor = Ti;
Ti.prototype.constrainedValue = function (e, t) {
  var r = t ? t.precision : 0,
    s = t ? t.buckets : null;
  if (d.isDefinedNonNullNonEmpty(s)) {
    s = s.slice().sort(function (o, l) {
      return o[di] - l[di];
    });
    var n = q_(s, e),
      a = s[n];
    d.isDefinedNonNull(a) && (e = a[$_]);
  } else d.isNumber(e) && d.isNumber(r) && r > 0 && (e = Math.floor(e / r) * r);
  return e;
};
var j_ = "mt_serial_number",
  fr = "exp",
  en = "sn",
  tt = function (e) {
    ((e = e || {}),
      (this._nextRotationTime = e.nextRotationTime || Number.POSITIVE_INFINITY),
      (this._storageKey = e.namespace || j_),
      (this._initialSerialNumber = e.initialSerialNumber || 0),
      (this._rotationPeriod = e.rotationPeriod || Number.POSITIVE_INFINITY));
  };
tt.prototype.setDelegate = function (e) {
  d.attachDelegate(this, e);
};
tt.prototype.localStorageObject = function () {
  return Q.localStorageObject();
};
tt.prototype.getNextSerialNumber = function (e) {
  var t = this._storageKey,
    r = this._getCurrentSerialNumberData(t),
    s = r[en];
  return (
    (e = d.isNumber(e) ? e : 1),
    (s = parseInt(s, 10)),
    isNaN(s) && (s = this._initialSerialNumber),
    (s = this._increaseSerialNumber(s, e)),
    (r[en] = s),
    Q.saveObjectToStorage(this.localStorageObject(), this._storageKey, r),
    s
  );
};
tt.prototype.resetSerialNumber = function () {
  var e = Q.objectFromStorage(this.localStorageObject(), this._storageKey);
  d.isDefinedNonNull(e) && this._resetSerialNumber(e[fr]);
};
tt.prototype.getTime = function () {
  return Date.now();
};
tt.prototype._increaseSerialNumber = function (e, t) {
  return e + t;
};
tt.prototype._getCurrentSerialNumberData = function (e) {
  var t = Q.objectFromStorage(this.localStorageObject(), e),
    r,
    s;
  for (
    t
      ? ((r = t[fr]), (r = parseInt(r, 10)), (t[fr] = r = isNaN(r) ? this._nextRotationTime : r))
      : (r = this._nextRotationTime - this._rotationPeriod);
    !t || this.getTime() >= r;
  )
    ((r = s = r + this._rotationPeriod), (t = this._resetSerialNumber(s)));
  return t;
};
tt.prototype._resetSerialNumber = function (e) {
  var t = {};
  return (
    (t[fr] = e),
    (t[en] = this._initialSerialNumber),
    Q.saveObjectToStorage(this.localStorageObject(), this._storageKey, t),
    t
  );
};
var Go = "_",
  W_ = "mtTimestamp",
  lt = function () {
    (Se.apply(this, arguments),
      (this._storage = this._constraintsInstance.system.environment.localStorageObject()),
      (this._precisionEndTimeCache = {}),
      (this._serialNumberGenerator = null));
  };
lt.prototype = Object.create(Se.prototype);
lt.prototype.constructor = lt;
lt.prototype.constrainedValue = function (e, t, r, s) {
  var n = e;
  if (d.isNumber(e) && d.isObject(t) && d.isNumber(t.precision) && t.precision > 0) {
    var a = this._computePrecisionStartTime(e, t);
    ((this._serialNumberGenerator = new tt({
      namespace: this._persistentStorageKey(t, s),
      nextRotationTime: a + t.precision,
      rotationPeriod: t.precision,
    })),
      this._serialNumberGenerator.setDelegate(this._constraintsInstance.system.environment),
      this._serialNumberGenerator.setDelegate({
        getTime: function () {
          return e;
        },
      }));
    var o = this._serialNumberGenerator.getNextSerialNumber();
    ((n = this._computeTimestamp(a, o)), (this._serialNumberGenerator = null));
  }
  return n;
};
lt.prototype._computeTimestamp = function (e, t) {
  return e + t;
};
lt.prototype._persistentStorageKey = function (e, t) {
  var r = e.namespace ? Go + e.namespace : "";
  return (e.storageKeyPrefix || W_) + r + Go + t;
};
lt.prototype._computePrecisionStartTime = function (e, t) {
  var r = t.precision;
  return Math.floor(e / r) * r;
};
var us = "_",
  G_ = "mtHash",
  Y_ = "salt",
  z_ = 10,
  Ve = function () {
    Se.apply(this, arguments);
  };
Ve.prototype = Object.create(Se.prototype);
Ve.prototype.constructor = Ve;
function bu(i, e) {
  var t = i.namespace ? us + i.namespace : "";
  return (i.storageKeyPrefix || G_) + t + us + Y_ + us + e;
}
function Q_() {
  for (var i = ""; i.length < z_;) i += be.randomHexCharacter();
  return i;
}
function X_(i, e) {
  return [i, e]
    .map(function (t) {
      var r = 0;
      if (d.isDefinedNonNullNonEmpty(t))
        for (var s = 0; s < t.length; s++) {
          var n = t.charCodeAt(s);
          r = (r << 5) - r + n;
        }
      var a = Math.abs(r);
      return ((a = parseInt(a, 16)), be.convertNumberToBaseAlphabet(a, be.base62Alphabet));
    })
    .join("");
}
Ve.prototype.constrainedValue = function (e, t, r, s) {
  return d.isDefinedNonNullNonEmpty(e)
    ? this._loadPlatformBasedSalt(t, s).then(function (n) {
        return X_(e, n);
      })
    : e;
};
Ve.prototype.timeExpired = function (e) {
  return e ? e <= Date.now() : !1;
};
Ve.prototype.expirationTime = function (e) {
  return e ? Date.now() + e : null;
};
Ve.prototype._loadPlatformBasedSalt = function (e, t) {
  var r = null,
    s = this,
    n = e.platformBasedSalt;
  return (
    d.isDefinedNonNull(n)
      ? ((r = this._constraintsInstance.system.environment.platformIdentifier(
          n.saltNamespace,
          "userid",
          n.crossDeviceSync || !0,
        )),
        d.isDefinedNonNull(r)
          ? (r = r.then(function (a) {
              return (
                d.isDefinedNonNull(a) ||
                  (s._constraintsInstance.system.logger.warn(
                    "Hash: platform returned an empty salt. Will use default salt generator to generate the salt.",
                  ),
                  (a = s._getSalt(e, t))),
                a
              );
            }))
          : (r = Promise.resolve(this._getSalt(e, t))))
      : (r = Promise.resolve(this._getSalt(e, t))),
    r
  );
};
Ve.prototype._getSalt = function (e, t) {
  var r = this._retrieveSaltFromStorage(e, t),
    s = e.saltLifespan;
  if (!d.isDefinedNonNull(r) || this.timeExpired(r.expirationTime)) {
    var n = this._constraintsInstance.system.environment.localStorageObject(),
      a = Q_();
    ((r = { salt: a, expirationTime: this.expirationTime(s) }), Q.saveObjectToStorage(n, bu(e, t), r));
  }
  return r.salt;
};
Ve.prototype._retrieveSaltFromStorage = function (e, t) {
  var r = this._constraintsInstance.system.environment.localStorageObject(),
    s = Q.objectFromStorage(r, bu(e, t));
  return s;
};
var ri = { ID: "idGenerator", NUMBER: "numberDeres", TIME: "timeDeres", URL: "urlDeres", HASH: "hash" },
  _u = function (e) {
    ((this.actions = {}),
      (this.actions[ri.ID] = new ne(e)),
      (this.actions[ri.NUMBER] = new Ti(e)),
      (this.actions[ri.TIME] = new lt(e)),
      (this.actions[ri.URL] = new Et(e)),
      (this.actions[ri.HASH] = new Ve(e)));
  };
_u.prototype.getAction = function (e) {
  return this.actions[e];
};
var Tu = function (e) {
  ((this._eventActions = new vu(e)), (this._fieldActions = new _u(e)));
};
Tu.prototype.applyConstraints = function (e, t) {
  var r = e;
  if (t && !d.isEmptyObject(t)) {
    var s = [],
      n = this;
    if (t.fieldActions && !d.isEmptyObject(t.fieldActions)) {
      var a = !1,
        o = r;
      ((o = Object.keys(t.fieldActions).reduce(function (h, g) {
        var m = t.fieldActions[g];
        if (m) {
          var P = m.denylisted || m.blacklisted,
            W = m.treatmentType,
            ce = n._fieldActions.getAction(W);
          h = Xs(h, g, !1, function (J, Re, Jt, Zt) {
            if (P) (delete Zt[Re], (a = !0));
            else if (m.hasOwnProperty(pr.OVERRIDE_FIELD_VALUE)) ((Zt[Re] = m[pr.OVERRIDE_FIELD_VALUE]), (a = !0));
            else if (ce) {
              var ut = ce.performAction(J, g, r, m);
              ((Zt[Re] = ut),
                ut instanceof Promise &&
                  s.push(
                    ut.then(function (Mi) {
                      Xs(o, g, !0, function (de, ei, Bu, Vu) {
                        Bu === Jt && (Vu[ei] = Mi);
                      });
                    }),
                  ),
                (a = !0));
            }
          });
        }
        return h;
      }, o)),
        a &&
          (s.length > 0
            ? (r = Promise.all(s).then(function () {
                return o;
              }))
            : (r = o)));
    }
    if (t.eventActions && !d.isEmptyObject(t.eventActions)) {
      var l = Object.keys(t.eventActions),
        c = function (h) {
          return (
            l.forEach(function (g) {
              var m = n._eventActions.getAction(g);
              if (m) {
                var P = t.eventActions[g];
                h = m.performAction(h, e, P);
              }
            }),
            h
          );
        };
      r instanceof Promise
        ? (r = Promise.resolve(r).then(function (h) {
            return c(h);
          }))
        : (r = c(r));
    }
  }
  return r;
};
var J_ = "filters",
  Z_ = "any",
  Gi = "eventActions",
  ds = "fieldActions";
function eT(i, e) {
  var t = i || {};
  return (tT(t, e), iT(t, e), t);
}
function tT(i, e) {
  i[Gi] || (i[Gi] = {});
  var t = i[Gi],
    r = e[Gi];
  r &&
    Object.keys(r).reduce(function (s, n) {
      var a = s[n],
        o = r[n];
      return (
        d.isArray(a)
          ? d.isArray(o) &&
            o.forEach(function (l) {
              a.indexOf(l) === -1 && a.push(l);
            })
          : d.isArray(o)
            ? (s[n] = o.slice())
            : (d.isObject(o) || (!d.isObject(o) && !d.isFunction(o))) && (s[n] = o),
        s
      );
    }, t);
}
function iT(i, e) {
  (i[ds] || (i[ds] = {}),
    pu(i, e, ds, function (t, r, s) {
      return t[s] && t[s].treatmentType === r[s].treatmentType ? t[s] : {};
    }));
}
var Kr = function (e) {
  ((this._constraintsInstance = e), (this.treatment = new Tu(e)));
};
Kr.prototype._combineTreatments = function (e, t, r) {
  var s,
    n = [];
  return (
    d.isArray(e)
      ? (e.forEach(function (a) {
          if (a) {
            var o = "treatmentProfiles." + a,
              l = t.value(o, r).then(function (c) {
                return c && c.treatments ? c.treatments : [];
              });
            n.push(l);
          }
        }),
        (s = Promise.all(n).then(function (a) {
          var o = [];
          return (
            a.forEach(function (l) {
              o = o.concat(l);
            }),
            o
          );
        })))
      : (s = Promise.resolve([])),
    s
  );
};
Kr.prototype.constraintsForEvent = function (e, t, r) {
  if (!t) return Promise.resolve(null);
  var s = this;
  return Promise.resolve(t.constraintProfiles(r))
    .then(function (n) {
      return d.isDefinedNonNull(n)
        ? n
        : Promise.resolve(t.constraintProfile(r)).then(function (a) {
            return d.isDefinedNonNull(a) ? [a] : null;
          });
    })
    .then(function (n) {
      if (d.isDefinedNonNull(n)) {
        if (!d.isArray(n))
          throw new TypeError('"constraintProfiles" should be an Array, but got: ' + (n && n.constructor));
        return s._combineTreatments(n, t, r).then(function (a) {
          if (a.length === 0)
            throw new SyntaxError("The constraintProfiles: " + n.join(", ") + " are not found in the topic config");
          return a;
        });
      } else return Promise.resolve([]);
    })
    .then(function (n) {
      var a = n.reduce(function (o, l) {
        return (s.eventMatchesTreatment(e, l) && (o = eT(o, l)), o);
      }, null);
      return a;
    });
};
Kr.prototype.eventMatchesTreatment = function (e, t) {
  var r = t[J_];
  if (!d.isDefinedNonNull(r)) return !0;
  if (d.isString(r)) return r === Z_;
  if (Object.keys(r).length === 0)
    throw new SyntaxError(
      `Unable to find the filter in 
` + JSON.stringify(t),
    );
  return Object.keys(r).every(function (s) {
    var n = r[s];
    if (n && d.isString(n)) return !1;
    if (!n || !d.isObject(n) || d.isEmptyObject(n))
      throw new SyntaxError(
        "Invalid filter object for field (" +
          s +
          `) in 
` +
          JSON.stringify(t),
      );
    return Object.keys(n).every(function (a) {
      var o = n[a];
      if (Kt[a]) return Kt[a](s, e, o);
      throw new SyntaxError(
        "Unable to find the filter (" +
          a +
          ") for field (" +
          s +
          `)in 
` +
          JSON.stringify(t),
      );
    });
  });
};
var rT = {
  constraintProfile: function (e) {
    return this.value("constraints.defaultProfile", e);
  },
  constraintProfiles: function (e) {
    return this.value("defaultTreatmentProfiles", e);
  },
};
function sT(i) {
  var e = !0;
  return (
    (e &= d.isDefinedNonNull(i)),
    e &&
      ((e &= !d.isEmptyObject(i)),
      (e &= d.isFunction(i.initialized)),
      (e &= d.isFunction(i.value)),
      (e &= d.isFunction(i.constraintProfile))),
    e
  );
}
function nT(i) {
  return ((d.isFunction(i.constraintProfile) && d.isFunction(i.constraintProfiles)) || d.attachMethods(i, rT, i), i);
}
var Br = function (e, t) {
  if (!sT(e)) throw new Error('The topic config is not a valid instance of "mt-client-config".');
  ((this._isInitialized = !1),
    (this._topicConfig = e),
    (this._constraintGenerator = null),
    (this.system = new P_()),
    d.setDelegates(this.system, t || {}));
};
Br.prototype._getConstraintGenerator = function () {
  var e = this;
  return this._constraintGenerator
    ? Promise.resolve(this._constraintGenerator)
    : this._topicConfig.value("treatmentProfiles").then(function (t) {
        return (
          d.isDefinedNonNull(t) ? (e._constraintGenerator = new Kr(e)) : (e._constraintGenerator = new Qt(e)),
          e._constraintGenerator
        );
      });
};
Br.prototype.constraintsForEvent = function (e, t) {
  var r = this;
  return this._getConstraintGenerator().then(function (s) {
    return s.constraintsForEvent(e, r._topicConfig, t);
  });
};
Br.prototype.applyConstraintTreatments = function (e, t) {
  var r = t ? Promise.resolve(t) : this.constraintsForEvent(e),
    s = this;
  return Promise.all([r, this._getConstraintGenerator(), this._topicConfig.value("anonymous")])
    .then(function (n) {
      var a = n[0],
        o = n[1],
        l = n[2];
      return (d.isDefinedNonNull(l) && (e.anonymous = l), o.treatment.applyConstraints(e, a));
    })
    .catch(function (n) {
      return (s.system.logger.warn("An error occurred while applying constraints: " + n.message || n), null);
    });
};
var hs, ps;
function Eu() {
  return [
    "app",
    "appVersion",
    "hardwareFamily",
    "hardwareModel",
    "os",
    "osBuildNumber",
    "osLanguages",
    "osVersion",
    "resourceRevNum",
    "screenHeight",
    "screenWidth",
    "userAgent",
  ];
}
function ku() {
  return ["delegateApp", "hardwareBrand", "storeFrontCountryCode", "storeFrontHeader", "storeFrontLanguage"];
}
function aT() {
  return [
    "baseVersion",
    "clientEventId",
    "connection",
    "eventTime",
    "eventType",
    "eventVersion",
    "timezoneOffset",
    "xpPostFrequency",
    "xpSendMethod",
  ];
}
function Su() {
  return (ps || (ps = Eu().concat(ku())), ps);
}
function oT() {
  return (hs || (hs = Su().concat(aT())), hs);
}
var lT = d.attachDelegate,
  cT = be.cryptoRandomBase62String,
  Vr = be.exceptionString,
  Yo;
function X(i) {
  if (!d.isDefinedNonNull(i)) throw new Error("A processor instance is required for creating BaseEventHandler.");
  ((this._processor = i),
    Yo ||
      ((Yo = !0),
      Su().forEach(function (e) {
        X.prototype[e] = function (t) {
          var r;
          return (t && t.hasOwnProperty(e) ? (r = t[e]) : (r = this.environment()[e]()), r);
        };
      })));
}
X._className = "eventHandlers.base";
X.prototype.setDelegate = function (e) {
  return lT(this, e);
};
X.prototype.environment = function () {
  throw Vr(X._className, "environment");
};
X.prototype.eventRecorder = function () {
  throw Vr(X._className, "eventRecorder");
};
X.prototype.metricsData = function () {
  throw Vr(X._className, "metricsData");
};
X.prototype.processMetricsData = function () {
  throw Vr(X._className, "processMetricsData");
};
X.prototype.knownFields = function () {
  return oT();
};
X.prototype.baseVersion = function () {
  return 1;
};
X.prototype.clientEventId = function (e) {
  return (e && e.clientEventId) || cT(!0);
};
X.prototype.connection = function (e) {
  return (e && e.connection) || this.environment().connectionType();
};
X.prototype.dsId = function (e) {
  return (e && e.dsId) || this.environment().dsId();
};
X.prototype.eventTime = function (e) {
  return (e && e.eventTime) || Date.now();
};
X.prototype.eventVersion = function (e) {
  return (e && e.eventVersion) || null;
};
X.prototype.timezoneOffset = function (e) {
  return (e && e.timezoneOffset) || new Date().getTimezoneOffset();
};
X.prototype.xpPostFrequency = function (e) {
  return (e && e.xpPostFrequency) || this._processor.config.value("postFrequency");
};
X.prototype.xpSendMethod = function (i) {
  return (i && i.xpSendMethod) || this.eventRecorder().sendMethod();
};
var uT = { Base: X },
  dT = d.attachDelegate,
  Pu = be.exceptionString,
  hT = Q.localStorageObject,
  pT = Q.sessionStorageObject,
  zo;
function we() {
  zo ||
    ((zo = !0),
    Eu().forEach(function (i) {
      we.prototype[i] = function () {
        throw Pu(we._className, i);
      };
    }),
    ku().forEach(function (i) {
      we.prototype[i] = function () {};
    }));
}
we._className = "system.environment";
we.prototype.setDelegate = function (e) {
  return dT(this, e);
};
we.prototype.connectionType = function () {
  throw Pu(we._className, "connectionType");
};
we.prototype.dsId = function () {};
we.prototype.localStorageObject = hT;
we.prototype.sessionStorageObject = pT;
we.prototype.platformIdentifier = function () {};
var fT = { Environment: we };
function Iu() {
  this._eventData = {};
}
Iu.prototype.updateData = function () {
  d.extend.apply(null, [this._eventData].concat(Array.prototype.slice.call(arguments)));
};
var wu = { MetricsData: Iu },
  Au = fT.Environment;
function Qe() {
  Au.apply(this, arguments);
}
Qe.prototype = Object.create(Au.prototype);
Qe.prototype.constructor = Qe;
Qe.prototype.consumerId = function () {};
Qe.prototype.consumerNs = function () {};
Qe.prototype.isOffline = function () {};
Qe.prototype.videoViewportHeight = function () {};
Qe.prototype.videoViewportWidth = function () {};
var yT = d.attachDelegate,
  Ru = be.exceptionString,
  Cu = "PlayActivityProcessor.system.eventRecorder",
  Ri = function () {};
Ri.prototype.setDelegate = function (e) {
  return yT(this, e);
};
Ri.prototype.recordEvent = function (e, t) {
  throw Ru(Cu, "recordEvent");
};
Ri.prototype.sendMethod = function () {
  throw Ru(Cu, "sendMethod");
};
Ri.prototype.flushUnreportedEvents = function (e) {};
var mT = wi("mt-metricskit-processor-play-activity"),
  gT = function () {
    ((this.environment = new Qe()), (this.eventRecorder = new Ri()), (this.logger = mT));
  },
  Du = function (e) {
    this._processor = e;
  };
Du.prototype.applyFieldsMap = function (e, t) {
  return this._processor.config.value("fieldsMap").then(function (r) {
    return Ur.applyFieldsMap(e, t, r);
  });
};
var vT = function (e) {
    this.eventFields = new Du(e);
  },
  A = {
    UNKNOWN: "unknown",
    NEXT: "next",
    PREVIOUS: "previous",
    LOCATION: "location",
    INTERVAL: "interval",
    PLAYHEAD: "playhead",
    SCRUB: "scrub",
    TRANSITION: "transition",
    INTERRUPTION: "interruption",
    BUFFERING: "buffering",
    PLAY: "play",
    SEEK: "seek",
    PLAY_OTHER: "playOther",
    SKIP_INTRO: "skipIntro",
    SKIP_TO_LIVE: "skipToLive",
  },
  fe = {
    ACTION_TYPE: "actionType",
    CONSUMER_ID: "consumerId",
    CONSUMER_NS: "consumerNs",
    DS_ID: "dsId",
    EVENT_TYPE: "eventType",
    EVENT_VERSION: "eventVersion",
    IS_OFFLINE: "isOffline",
    VIDEO_VIEWPORT_HEIGHT: "videoViewportHeight",
    VIDEO_VIEWPORT_WIDTH: "videoViewportWidth",
  },
  mt = {
    TYPE: { MANUAL: "manual", AUTOMATIC: "automatic", UNKNOWN: A.UNKNOWN },
    ASSET_PLACEMENT: {
      PRE_ROLL: "preroll",
      POST_ROLL: "postroll",
      MID_ROLL: "midroll",
      FEATURE: "feature",
      CATCH_UP_TO_LIVE: "catchUpToLive",
    },
    PLAY_START_REASON: {
      PLAY: A.PLAY,
      PLAY_OTHER: A.PLAY_OTHER,
      UNPAUSE: "unpause",
      NEXT: A.NEXT,
      PREVIOUS: A.PREVIOUS,
      SEEK: A.SEEK,
      TRANSITION: A.TRANSITION,
      INTERRUPTION: A.INTERRUPTION,
      FOREGROUND: "foreground",
      FOCUS: "focus",
      BUFFERING: A.BUFFERING,
      UNKNOWN: A.UNKNOWN,
      SKIP_TO_LIVE: A.SKIP_TO_LIVE,
    },
    PLAY_START_REASON_TYPE: { SKIP_INTRO: A.SKIP_INTRO, SKIP_TO_LIVE: A.SKIP_TO_LIVE },
    PLAY_STOP_REASON: {
      COMPLETE: "complete",
      TRANSITION: A.TRANSITION,
      PLAY_OTHER: A.PLAY_OTHER,
      PAUSE: "pause",
      SEEK: A.SEEK,
      NEXT: A.NEXT,
      INTERRUPTION: A.INTERRUPTION,
      BACKGROUND: "background",
      EXIT: "exit",
      INACTIVITY: "inactivity",
      BUFFERING: A.BUFFERING,
      ERROR: "error",
      FAILURE: "failure",
      UNKNOWN: A.UNKNOWN,
      CLOSE_PLAYER: "closePlayer",
      SKIP_TO_LIVE: A.SKIP_TO_LIVE,
    },
    PLAY_STOP_REASON_TYPE: { SKIP_INTRO: A.SKIP_INTRO, SKIP_TO_LIVE: A.SKIP_TO_LIVE },
    SEEK_START_REASON: {
      NEXT: A.NEXT,
      PREVIOUS: A.PREVIOUS,
      LOCATION: A.LOCATION,
      INTERVAL: A.INTERVAL,
      PLAYHEAD: A.PLAYHEAD,
      SCRUB: A.SCRUB,
      UNKNOWN: A.UNKNOWN,
      SKIP_INTRO: A.SKIP_INTRO,
    },
    SEEK_STOP_REASON: {
      NEXT: A.NEXT,
      PREVIOUS: A.PREVIOUS,
      LOCATION: A.LOCATION,
      INTERVAL: A.INTERVAL,
      PLAYHEAD: A.PLAYHEAD,
      SCRUB: A.SCRUB,
      UNKNOWN: A.UNKNOWN,
      SEEK: A.SEEK,
      SKIP_INTRO: A.SKIP_INTRO,
    },
    SEEK_STOP_REASON_TYPE: { SKIP_INTRO: A.SKIP_INTRO },
  },
  Ou = {
    ACTIVITY_TYPE: { PLAY: A.PLAY, SEEK: A.SEEK },
    ACTION_TYPE: { START: "start", STOP: "stop" },
    EVENT_TYPE: { PLAY_ACTIVITY: "playActivity", SEEK_ACTIVITY: "seekActivity" },
  },
  la = { INCLUDES_START_POSITIONS: "includesStartPositions", INCLUDES_END_POSITIONS: "includesEndPositions" },
  z = function (e, t) {
    ((this._processor = e),
      (this._activityType = t),
      (this._startMetricsDataPromise = Promise.resolve(null)),
      (this._isStopped = !1));
  };
z.ACTIVITY_TYPE = Ou.ACTIVITY_TYPE;
Object.defineProperties(z.prototype, {
  isStopped: {
    get: function () {
      return this._isStopped;
    },
  },
  type: {
    get: function () {
      return this._activityType;
    },
  },
  startOverallPosition: {
    get: function () {
      return this._startMetricsDataPromise
        ? this._startMetricsDataPromise.then(function (i) {
            return i.overallPosition;
          })
        : Promise.resolve(null);
    },
  },
});
d.extend(z.prototype, mt);
z.prototype.started = function (e, t, r, s) {
  var n = this._startEventHandler(),
    a = this;
  if (n) {
    if (((this._startMetricsDataPromise = n.metricsData.apply(n, arguments)), this.type != z.ACTIVITY_TYPE.SEEK))
      return this._processor.system.eventRecorder.recordEvent(
        this._processor.config.topic(),
        this._startMetricsDataPromise,
      );
  } else
    a._processor.system.logger.error(
      'Failed to record the start event with activityType: "' +
        r +
        '" due to unexpected current type "' +
        this.type +
        '", expected "' +
        z.ACTIVITY_TYPE.PLAY +
        '" or "' +
        z.ACTIVITY_TYPE.SEEK +
        '"',
    );
  return Promise.resolve(null);
};
z.prototype.stopped = function (e, t, r, s) {
  var n = Array.prototype.slice.call(arguments),
    a = this._stopEventHandler(),
    o = this;
  if (a) {
    this._isStopped = !0;
    var l = this._startMetricsDataPromise.then(function (c) {
      var h = [e, t, r, s, c].concat(Array.prototype.slice.call(n, 4));
      return a.metricsData.apply(a, h);
    });
    return o._processor.system.eventRecorder.recordEvent(o._processor.config.topic(), l);
  } else
    o._processor.system.logger.error(
      'Failed to record the stop event with activityType: "' +
        r +
        '" due to unexpected current type "' +
        this.type +
        '", expected "' +
        z.ACTIVITY_TYPE.PLAY +
        '" or "' +
        z.ACTIVITY_TYPE.SEEK +
        '"',
    );
  return Promise.resolve(null);
};
z.prototype._startEventHandler = function () {
  var e;
  switch (this.type) {
    case z.ACTIVITY_TYPE.PLAY:
      e = this._processor.eventHandlers.playStart;
      break;
    case z.ACTIVITY_TYPE.SEEK:
      e = this._processor.eventHandlers.seekStart;
      break;
  }
  return e;
};
z.prototype._stopEventHandler = function () {
  var e;
  switch (this.type) {
    case z.ACTIVITY_TYPE.PLAY:
      e = this._processor.eventHandlers.playStop;
      break;
    case z.ACTIVITY_TYPE.SEEK:
      e = this._processor.eventHandlers.seekStop;
      break;
  }
  return e;
};
var bT = d.isInteger,
  Ci = function (e, t, r) {
    ((this._date = new Date()),
      (this._position = t),
      this._validatePlaybackRate(e),
      (this._playbackRate = e),
      (this._logger = r));
  };
Object.defineProperties(Ci.prototype, {
  playbackRate: {
    get: function () {
      return this._playbackRate;
    },
  },
});
Ci.prototype.update = function (e, t) {
  ((this._date = new Date()), (this._position = t), this._validatePlaybackRate(e), (this._playbackRate = e));
};
Ci.prototype.estimatedTime = function (e) {
  var t;
  bT(e) ? (t = e) : (this._logger.error("VPAFKit error: position should be an integer"), (t = Math.round(e)));
  var r = t - this._position,
    s = this.playbackRate == 0 ? 1 : this.playbackRate,
    n = r / s;
  return this._date.getTime() + Math.round(n);
};
Ci.prototype._validatePlaybackRate = function (e) {
  e == 0 && this._logger.error("VPAFKit error: playbackRate should not be zero.");
};
var _T = d.attachDelegate,
  TT = d.extend,
  Mu = d.isFunction,
  ET = d.isNumber,
  Lu = wu.MetricsData,
  Nu = la.INCLUDES_START_POSITIONS,
  kT = la.INCLUDES_END_POSITIONS,
  B = function (e, t) {
    (Lu.apply(this, arguments),
      (this._processor = e),
      (this._playlist = t),
      (this._playActivity = null),
      (this._playStartPlaylistItem = null),
      (this._seekActivity = null),
      (this._timeTracker = null),
      (this._shouldGenerateTransitions = !0));
  };
B.prototype = Object.create(Lu.prototype);
B.prototype.constructor = B;
TT(B.prototype, mt);
Object.defineProperties(B.prototype, {
  shouldGenerateTransitions: {
    get: function () {
      return this._shouldGenerateTransitions;
    },
    set: function (i) {
      this._shouldGenerateTransitions = i;
    },
  },
});
B.prototype.setDelegate = function (e) {
  return _T(this, e);
};
B.prototype.playStarted = function (e, t, r) {
  return this.playStartedWithPlaybackRate.apply(this, [1].concat(Array.prototype.slice.call(arguments)));
};
B.prototype.playStartedWithPlaybackRate = function (e, t, r, s) {
  var n = Promise.resolve(),
    a = this;
  if (this._hasUnstoppedActivity(this._playActivity))
    this._error("inconsistent state: did you forget to call playStopped?");
  else {
    var o = this._playlistItem(t, Nu);
    o
      ? (n = this._playStarted
          .apply(this, [o].concat(Array.prototype.slice.call(arguments, 1)))
          .then(function () {
            a.shouldGenerateTransitions && (a._timeTracker = new Ci(e, t, a._processor.system.logger));
          })
          .catch(function (l) {
            a._error(l);
          }))
      : this._error(
          'Failed to record play start event due to no active playlist item for the overall position "' + t + '".',
        );
  }
  return n;
};
B.prototype.playStopped = function (e, t, r) {
  var s = this._generatePlaylistTransitionsIfNecessary(e),
    n = this,
    a = Array.prototype.slice.call(arguments);
  return (
    this._hasUnstoppedActivity(this._playActivity)
      ? (s = s
          .then(function () {
            var o = n._playStopped.apply(n, Array.prototype.slice.call(a));
            return ((n._playStartPlaylistItem = null), (n._timeTracker = null), o);
          })
          .catch(function (o) {
            n._error(o);
          }))
      : this._error("inconsistent state: did you forget to call playStarted?"),
    s
  );
};
B.prototype.playTransitioned = function (e) {
  var t = this,
    r = Array.prototype.slice.call(arguments, 1);
  return this.playStopped
    .apply(this, [e, this.TYPE.AUTOMATIC, this.PLAY_STOP_REASON.TRANSITION].concat(r))
    .then(function () {
      return t.playStarted.apply(t, [e, t.TYPE.AUTOMATIC, t.PLAY_START_REASON.TRANSITION].concat(r));
    })
    .catch(function (s) {
      t._error(s);
    });
};
B.prototype.seekStarted = function (e, t, r) {
  var s = Promise.resolve();
  if (this._hasUnstoppedActivity(this._seekActivity))
    this._error("inconsistent state: did you forget to call seekStopped?");
  else {
    var n = this._playlistItem(e, Nu);
    if (n) {
      var a = this._activityArguments.apply(this, [n].concat(Array.prototype.slice.call(arguments)));
      this._seekActivity = new z(this._processor, z.ACTIVITY_TYPE.SEEK);
      var o = this;
      s = this._seekActivity.started.apply(this._seekActivity, a).catch(function (l) {
        o._error(l);
      });
    } else
      this._error(
        'Failed to record seek start event due to no active playlist item for the overall position "' + e + '".',
      );
  }
  return s;
};
B.prototype.seekStopped = function (e, t, r) {
  var s = Promise.resolve(),
    n = this._playlistItem(e, kT);
  if (n && this._hasUnstoppedActivity(this._seekActivity)) {
    var a = this._activityArguments.apply(this, [n].concat(Array.prototype.slice.call(arguments))),
      o = this;
    s = this._seekActivity.stopped.apply(this._seekActivity, a).catch(function (l) {
      o._error(l);
    });
  } else this._error("inconsistent state: did you forget to call seekStarted?");
  return s;
};
B.prototype.synchronize = function (e, t) {
  if (this.shouldGenerateTransitions) {
    var r = e > 0,
      s = this._hasUnstoppedActivity(this._playActivity),
      n = Promise.resolve(),
      a = this;
    return (
      s && r
        ? (n = this._generatePlaylistTransitionsIfNecessary(t)
            .then(function () {
              a._timeTracker.update(e, t);
            })
            .catch(function (o) {
              a._error(o);
            }))
        : s && !r
          ? this._error("inconsistent state: did you forget to call playStopped?")
          : !s && r && this._error("inconsistent state: did you forget to call playStarted?"),
      n
    );
  }
};
B.prototype._playStarted = function (e, t, r, s) {
  var n = this._activityArguments.apply(this, [e].concat(Array.prototype.slice.call(arguments, 1)));
  return (
    (this._playStartPlaylistItem = e),
    (this._playActivity = new z(this._processor, z.ACTIVITY_TYPE.PLAY)),
    this._playActivity.started.apply(this._playActivity, n)
  );
};
B.prototype._playStopped = function (e, t, r) {
  var s = this._playStartPlaylistItem,
    n = this._activityArguments.apply(this, [s].concat(Array.prototype.slice.call(arguments)));
  return this._playActivity.stopped.apply(this._playActivity, n);
};
B.prototype._playlistItem = function (e, t) {
  var r;
  return (
    this._playlist && Mu(this._playlist.getItem) && (r = this._playlist.getItem(e, t)),
    r || this._error("unable to get item from playlist"),
    r
  );
};
B.prototype._playlistItems = function (e, t) {
  var r = [];
  return (
    this._playlist && Mu(this._playlist.getItems)
      ? (r = this._playlist.getItems(e, t))
      : this._error("unable to get items from playlist"),
    r
  );
};
B.prototype._relativePosition = function (e, t) {
  t = t || this._playlistItem(e);
  var r;
  return (t && ET(t.startOverallPosition) && (r = e - t.startOverallPosition + (t.startPosition || 0)), r);
};
B.prototype._combineEventData = function (e, t) {
  var r = this._playlist ? this._playlist.eventData : null,
    s = e ? e.eventData : null,
    n = [];
  return (r && n.push(r), s && n.push(s), this._eventData && n.push(this._eventData), t && (n = n.concat(t)), n);
};
B.prototype._activityArguments = function (e, t, r, s) {
  var n = this._relativePosition(t, e),
    a = this._combineEventData(e, Array.prototype.slice.call(arguments, 4)),
    o = [n, t, r, s].concat(a);
  return o;
};
B.prototype._generatePlaylistTransitionsIfNecessary = function (e) {
  var t = this,
    r = Promise.resolve();
  return (
    this.shouldGenerateTransitions &&
      this._hasUnstoppedActivity(this._playActivity) &&
      (r = this._playActivity.startOverallPosition
        .then(function (s) {
          return s || 0;
        })
        .then(function (s) {
          var n = t._playlistItems(s, e),
            a,
            o,
            l = Promise.resolve();
          t._playlist._returnsOrderedItems || n.sort(t._playlistItemComparator);
          for (var c = 0; c + 1 < n.length; c++)
            if (((o = n[c + 1]), (a = o.startOverallPosition), !(a <= s))) {
              if (a >= e) break;
              l = l.then(
                function () {
                  var h = this,
                    g = h.startOverallPosition,
                    m = { eventTime: t._timeTracker ? t._timeTracker.estimatedTime(g) : null };
                  return t._playStopped(g, t.TYPE.AUTOMATIC, t.PLAY_STOP_REASON.TRANSITION, m).then(function () {
                    return t._playStarted(h, g, t.TYPE.AUTOMATIC, t.PLAY_START_REASON.TRANSITION, m);
                  });
                }.bind(o),
              );
            }
          return l;
        })),
    r
  );
};
B.prototype._hasUnstoppedActivity = function (e) {
  return e && !e.isStopped;
};
B.prototype._error = function (e) {
  this._processor.system.logger.error(this.constructor.name + " error: " + e);
};
B.prototype._playlistItemComparator = function (e, t) {
  return e.startOverallPosition == t.startOverallPosition
    ? 0
    : e.startOverallPosition < t.startOverallPosition
      ? -1
      : 1;
};
var Te = function (e, t) {
  B.apply(this, arguments);
};
Te.prototype = Object.create(B.prototype);
Te.prototype.constructor = Te;
Object.defineProperty(Te.prototype, "shouldGenerateTransitions", {
  get: function () {
    return !1;
  },
  set: function () {
    this._error(
      'Changing "shouldGenerateTransitions" is not allowed in HLSRollItemsMediaActivityTracker. Please use correct play activity tracker if you need to automatically generate transition play activity events ',
    );
  },
});
Te.prototype.playStarted = function (e, t, r, s) {
  return this.playStartedWithPlaybackRate.apply(this, [1].concat(Array.prototype.slice.call(arguments)));
};
Te.prototype.playStartedWithPlaybackRate = function (e, t, r, s, n) {
  var a = Promise.resolve(),
    o = this;
  if (t < n.start * 1e3 || t > (n.start + n.duration) * 1e3)
    return (this._error("The giving overallPosition(" + t + ") is not in the given roll item's timeframe."), a);
  if (this._hasUnstoppedActivity(this._playActivity))
    this._error("inconsistent state: did you forget to call playStopped?");
  else {
    var l = this._playlistItem(n);
    l
      ? (a = this._playStarted
          .apply(this, [l, t, r, s].concat(Array.prototype.slice.call(arguments, 5)))
          .catch(function (c) {
            o._error(c);
          }))
      : this._error(
          'Failed to record play start event due to no active playlist item for the roll item info startOverallPos("' +
            n.start +
            '"), duration("' +
            n.duration +
            '").',
        );
  }
  return a;
};
Te.prototype.jumpFromOverallPosition = function (e, t, r) {
  var s = Promise.resolve(),
    n = Array.prototype.slice.call(arguments, 3),
    a = this;
  return e < t.start * 1e3 || e > (t.start + t.duration) * 1e3
    ? (this._error("The giving overallPosition(" + e + ") is not in the given roll item's timeframe."), s)
    : (this._hasUnstoppedActivity(this._playActivity) &&
        (s = this.playStopped.apply(this, [e, this.TYPE.AUTOMATIC, this.PLAY_STOP_REASON.NEXT].concat(n))),
      (s = s
        .then(function () {
          return a.seekStarted.apply(a, [e, a.TYPE.AUTOMATIC, a.SEEK_START_REASON.NEXT, t].concat(n));
        })
        .then(function () {
          return a.seekStopped.apply(a, [r.start * 1e3, a.TYPE.AUTOMATIC, a.SEEK_STOP_REASON.NEXT, r].concat(n));
        })
        .then(function () {
          return a.playStarted.apply(a, [r.start * 1e3, a.TYPE.AUTOMATIC, a.PLAY_START_REASON.NEXT, r].concat(n));
        })),
      s);
};
Te.prototype.playStopped = function (e, t, r) {
  var s = this,
    n = Promise.resolve();
  if (this._hasUnstoppedActivity(this._playActivity)) {
    if (e < this._playStartPlaylistItem.startOverallPosition || e > this._playStartPlaylistItem.endOverallPosition)
      return (
        this._error(
          "inconsistent state: the stop-overall-position(" +
            e +
            ") is out of the active rollItem(" +
            this._playStartPlaylistItem.startOverallPosition +
            "," +
            this._playStartPlaylistItem.endOverallPosition +
            ").",
        ),
        n
      );
    var a = Array.prototype.slice.call(arguments);
    n = n
      .then(function () {
        var o = s._playStopped.apply(s, Array.prototype.slice.call(a));
        return ((s._playStartPlaylistItem = null), (s._timeTracker = null), o);
      })
      .catch(function (o) {
        s._error(o);
      });
  } else this._error("inconsistent state: did you forget to call playStarted?");
  return n;
};
Te.prototype.seekStarted = function (e, t, r, s) {
  var n = Promise.resolve();
  if (e < s.start * 1e3 || e > (s.start + s.duration) * 1e3)
    return (this._error("The giving overallPosition(" + e + ") is not in the given roll item's timeframe."), n);
  if (this._hasUnstoppedActivity(this._seekActivity))
    this._error("inconsistent state: did you forget to call seekStopped?");
  else {
    var a = this._playlistItem(s);
    if (a) {
      var o = this._activityArguments.apply(this, [a, e, t, r].concat(Array.prototype.slice.call(arguments, 4)));
      this._seekActivity = new z(this._processor, z.ACTIVITY_TYPE.SEEK);
      var l = this;
      n = this._seekActivity.started.apply(this._seekActivity, o).catch(function (c) {
        l._error(c);
      });
    } else
      this._error(
        'Failed to record seek start event due to no active playlist item for the roll item info startOverallPos("' +
          s.start +
          '"), duration("' +
          s.duration +
          '").',
      );
  }
  return n;
};
Te.prototype.seekStopped = function (e, t, r, s) {
  var n = Promise.resolve(),
    a = this._playlistItem(s);
  if (a && this._hasUnstoppedActivity(this._seekActivity)) {
    var o = this._activityArguments.apply(this, [a, e, t, r].concat(Array.prototype.slice.call(arguments, 4))),
      l = this;
    n = this._seekActivity.stopped.apply(this._seekActivity, o).catch(function (c) {
      l._error(c);
    });
  } else this._error("inconsistent state: did you forget to call seekStarted?");
  return n;
};
Te.prototype._playlistItem = function (e) {
  var t;
  return (
    this._playlist &&
      d.isFunction(this._playlist.getItemForRollItem) &&
      (t = this._playlist.getItemForRollItem(e.start * 1e3, e.duration * 1e3)),
    t || this._error("unable to get item from playlist"),
    t
  );
};
Te.prototype._relativePosition = function (e, t) {
  var r;
  return d.isDefinedNonNull(t)
    ? (t && d.isNumber(t.startOverallPosition) && (r = e - t.startOverallPosition + (t.startPosition || 0)), r)
    : (this._error("please provide the active playlist item for calculating the relative position."), r);
};
var Uu = wu.MetricsData,
  kt = function (e) {
    (Uu.apply(this, arguments), (this._startOverallPosition = e), (this._startPosition = 0));
  };
kt.prototype = new Uu();
kt.prototype.constructor = kt;
Object.defineProperties(kt.prototype, {
  startOverallPosition: {
    get: function () {
      return this._startOverallPosition;
    },
  },
  startPosition: {
    get: function () {
      return this._startPosition;
    },
    set: function (i) {
      this._startPosition = i;
    },
  },
  eventData: {
    get: function () {
      return this._eventData;
    },
  },
});
var Bt = function (e, t) {
  (kt.apply(this, arguments), (this._duration = t));
};
Bt.prototype = new kt();
Bt.prototype.constructor = Bt;
Object.defineProperties(Bt.prototype, {
  duration: {
    get: function () {
      return this._duration;
    },
  },
  endOverallPosition: {
    get: function () {
      return this.startOverallPosition + this.duration;
    },
  },
});
Bt.prototype.containsOverallPosition = function (e) {
  return this.startOverallPosition <= e && this.endOverallPosition > e;
};
var Xt = function () {};
Xt.prototype.RANGE_OPTIONS = la;
Object.defineProperties(Xt.prototype, { eventData: { get: function () {} } });
Xt.prototype.getItem = function (e, t) {};
Xt.prototype.getItems = function (e, t) {};
var le = function (e) {
  (Xt.apply(this, arguments),
    (this._startPosition = e),
    (this._mainFeatureMetricsData = d.copyKeysAndValues.apply(
      null,
      [!1, !1, !1, null].concat(Array.prototype.slice.call(arguments, 1)),
    )),
    (this._rollItems = []));
};
le.prototype = new Xt();
le.prototype.constructor = le;
le.prototype.setDelegate = function (e) {
  return d.attachDelegate(this, e);
};
le.prototype.addRollInfoItems = function (e) {
  e &&
    e.length &&
    e.forEach(function (t) {
      this.addRollInfoItem(t);
    }, this);
};
le.prototype.addRollInfoItem = function (e) {
  e && this.addRollItem(e.start * 1e3, e.duration * 1e3, e.metricsData);
};
le.prototype.addRollItem = function (e, t) {
  var r = new Bt(e, t);
  (r.updateData.apply(r, Array.prototype.slice.call(arguments, 2)), this._addRollItem(r));
};
le.prototype.updateMainFeatureMetricsData = function () {
  d.extend.apply(null, [this._mainFeatureMetricsData].concat(Array.prototype.slice.call(arguments)));
};
le.prototype.getItemForRollItem = function (e, t) {
  var r = this._indexOfLastRollItemWithStartBeforePosition(e),
    s = this._rollItems[r];
  return d.isDefinedNonNull(s) && s.duration === t ? s : null;
};
le.prototype.getItem = function (e, t) {
  var r = this._indexOfLastRollItemWithStartBeforePosition(e),
    s;
  if (!d.isInteger(r)) s = this._mainFeatureItemWithStartOverallPosition(this._startPosition);
  else {
    for (; t != this.RANGE_OPTIONS.INCLUDES_START_POSITIONS && this._rollItems[r].startOverallPosition == e && r > 0;)
      r--;
    ((s = this._rollItems[r]),
      !s.containsOverallPosition(e) &&
        (t != this.RANGE_OPTIONS.INCLUDES_END_POSITIONS || s.endOverallPosition != e) &&
        (s = this._mainFeatureItemWithStartOverallPosition(s.endOverallPosition)));
  }
  return s;
};
le.prototype.getItems = function (e, t) {
  var r = [];
  if (!this._rollItems.length) r.push(this._mainFeatureItemWithStartOverallPosition(this._startPosition));
  else {
    var s = this._indexOfLastRollItemWithStartBeforePosition(e);
    for (
      d.isInteger(s) || (r.push(this._mainFeatureItemWithStartOverallPosition(this._startPosition)), (s = 0));
      s < this._rollItems.length;
    ) {
      var n = this._rollItems[s];
      if (n.startOverallPosition > t) break;
      if ((n.endOverallPosition >= e && r.push(n), s++, n.endOverallPosition < t))
        if (s < this._rollItems.length) {
          var a = this._rollItems[s];
          a.startOverallPosition &&
            a.startOverallPosition > n.endOverallPosition &&
            r.push(this._mainFeatureItemWithStartOverallPosition(n.endOverallPosition));
        } else r.push(this._mainFeatureItemWithStartOverallPosition(n.endOverallPosition));
    }
  }
  return r;
};
le.prototype._addRollItem = function (e) {
  if (e) {
    var t = this._insertionIndexForItemWithPosition(e.startOverallPosition);
    this._rollItems.splice(t, 0, e);
  }
};
le.prototype._indexOfLastRollItemWithStartBeforePosition = function (e) {
  var t,
    r = this._rollItems[0];
  return (
    r && d.isInteger(e) && r.startOverallPosition <= e && (t = this._insertionIndexForItemWithPosition(e) - 1), t
  );
};
le.prototype._insertionIndexForItemWithPosition = function (e) {
  for (var t = 0, r = this._rollItems.length; t < r;) {
    var s = Math.floor((t + r) / 2),
      n = this._rollItems[s];
    n.startOverallPosition > e ? (r = s) : (t = s + 1);
  }
  return t;
};
le.prototype._mainFeatureItemWithStartOverallPosition = function (e) {
  var t = new kt(e);
  return ((t.startPosition = this._featurePlayheadProgress(e)), t.updateData(this._mainFeatureMetricsData), t);
};
le.prototype._featurePlayheadProgress = function (e) {
  e = e || 0;
  var t = this._indexOfLastRollItemWithStartBeforePosition(e),
    r = this._startPosition || 0,
    s,
    n;
  d.isInteger(t) || (t = -1);
  for (var a = t; a >= 0; a--)
    ((s = this._rollItems[a]),
      a === 0
        ? (r += s.startOverallPosition)
        : ((n = this._rollItems[a - 1]), (r += s.startOverallPosition - n.endOverallPosition)));
  return r;
};
var Di = function (e) {
  this._processor = e;
};
Di.prototype.createTracker = function (e) {
  var t = new B(this._processor, e);
  return (t.updateData.apply(t, Array.prototype.slice.call(arguments, 1)), t);
};
Di.prototype.createHLSRollItemsMediaActivityTracker = function (e) {
  var t = new Te(this._processor, e);
  return (t.updateData.apply(t, Array.prototype.slice.call(arguments, 1)), t);
};
Di.prototype.createHLSVideoPlaylist = function (e) {
  var t = new le(e);
  return (t.updateMainFeatureMetricsData.apply(t, Array.prototype.slice.call(arguments, 1)), t);
};
Di.prototype.createMediaPlaylist = function (e) {
  return this.createHLSVideoPlaylist.apply(this, arguments);
};
var xu = be.exceptionString,
  Oi = function (e) {
    this._processor = e;
  };
Oi.prototype.knownFields = function () {
  throw xu("PlayActivityEventHandler", "knownFields");
};
Oi.prototype.eventType = function (i) {
  throw xu("PlayActivityEventHandler", "eventType");
};
Oi.prototype.processMetricsData = function () {
  var e = Array.prototype.slice.call(arguments),
    t = this.eventType(e),
    r = this._processor.config,
    s = this._processor._constraints,
    n = this;
  return r
    .metricsDisabledOrBlacklistedEvent(t)
    .then(function (a) {
      if (a) throw "event was disabled";
    })
    .then(function () {
      var a = n._processor.eventHandlers.base,
        o = a.metricsData.apply(a, e);
      return o;
    })
    .then(function (a) {
      var o = [];
      e = [a].concat(e);
      var l = Ur.processMetricsData(n, n.knownFields(), !0, e),
        c = {};
      return (
        Object.keys(l).forEach(function (h) {
          var g = l[h],
            m = Promise.resolve(g).then(function (P) {
              c[h] = P;
            });
          o.push(m);
        }),
        Promise.all(o).then(function () {
          return c;
        })
      );
    })
    .then(function (a) {
      return s.applyConstraintTreatments(a);
    })
    .then(function (a) {
      return r.removeBlacklistedFields(a);
    })
    .catch(function (a) {
      return (
        n._processor.system.logger.error(
          "PlayActivity Processor: Unable to generate the event (" +
            n.eventType(e) +
            ") for the topic " +
            r.topic() +
            ", due to " +
            a,
        ),
        null
      );
    });
};
var ST = d.attachDelegate,
  PT = d.extend,
  ee = function (e, t, r) {
    (Oi.call(this, e), (this._defaultEventType = t), (this._reasonConstants = r), this._defaultActionType);
  };
ee.prototype = Object.create(Oi.prototype);
ee.prototype.constructor = ee;
PT(ee, Ou);
Object.defineProperties(ee.prototype, {
  TYPE: {
    get: function () {
      return mt.TYPE;
    },
  },
  REASON: {
    get: function () {
      return this._reasonConstants;
    },
  },
});
ee.prototype.setDelegate = function (e) {
  return ST(this, e);
};
ee.prototype.knownFields = function () {
  var e = [fe.ACTION_TYPE, fe.EVENT_TYPE, fe.EVENT_VERSION];
  return e;
};
ee.prototype.eventType = function (e) {
  return this._defaultEventType;
};
ee.prototype.eventVersion = function (e) {
  var t = this._processor.eventHandlers.base.eventVersion(e);
  return t !== null ? t : 1;
};
ee.prototype.actionType = function (e) {
  return this._defaultActionType;
};
var Vt = function (e, t, r) {
  (ee.apply(this, arguments), (this._defaultActionType = ee.ACTION_TYPE.START));
};
Vt.prototype = Object.create(ee.prototype);
Vt.prototype.constructor = Vt;
Vt.prototype.metricsData = function (e, t, r, s) {
  var n = { position: e, overallPosition: t, startType: r, startReason: s },
    a = Array.prototype.slice.call(arguments, 4);
  return this.processMetricsData.apply(this, [n].concat(a));
};
var Ht = function (e, t, r) {
  (ee.apply(this, arguments), (this._defaultActionType = ee.ACTION_TYPE.STOP));
};
Ht.prototype = Object.create(ee.prototype);
Ht.prototype.constructor = Ht;
Ht.prototype.metricsData = function (e, t, r, s, n) {
  var a = this.eventType();
  n = n || {};
  var o = {
    position: e,
    overallPosition: t,
    stopType: r,
    stopReason: s,
    startPosition: n.position,
    startOverallPosition: n.overallPosition,
    startTime: n.eventTime,
    startType: n.startType,
    startReason: n.startReason,
    startReasonType: n.startReasonType,
  };
  a === ee.EVENT_TYPE.SEEK_ACTIVITY && (o.startAssetId = n.assetId);
  var l = Array.prototype.slice.call(arguments, 5);
  return this.processMetricsData.apply(this, [o].concat(l));
};
var ca = uT.Base,
  Ee = function (e) {
    ca.apply(this, arguments);
  };
Ee.prototype = Object.create(ca.prototype);
Ee.prototype.constructor = Ee;
Ee.prototype.environment = function () {
  return this._processor.system.environment;
};
Ee.prototype.eventRecorder = function () {
  return this._processor.system.eventRecorder;
};
Ee.prototype.knownFields = function () {
  var e = ca.prototype
    .knownFields()
    .concat([
      fe.ACTION_TYPE,
      fe.CONSUMER_ID,
      fe.CONSUMER_NS,
      fe.DS_ID,
      fe.IS_OFFLINE,
      fe.VIDEO_VIEWPORT_HEIGHT,
      fe.VIDEO_VIEWPORT_WIDTH,
    ]);
  return e;
};
Ee.prototype.consumerId = function (e) {
  var t = fe.CONSUMER_ID;
  return e && t in e ? e[t] : this.environment().consumerId();
};
Ee.prototype.consumerNs = function (e) {
  var t = fe.CONSUMER_NS;
  return e && t in e ? e[t] : this.environment().consumerNs();
};
Ee.prototype.isOffline = function (e) {
  var t = fe.IS_OFFLINE;
  return e && t in e ? e[t] : this.environment().isOffline();
};
Ee.prototype.videoViewportHeight = function (e) {
  var t = fe.VIDEO_VIEWPORT_HEIGHT;
  return e && t in e ? e[t] : this.environment().videoViewportHeight();
};
Ee.prototype.videoViewportWidth = function (e) {
  var t = fe.VIDEO_VIEWPORT_WIDTH;
  return e && t in e ? e[t] : this.environment().videoViewportWidth();
};
Ee.prototype.metricsData = function () {
  var e = Array.prototype.slice.call(arguments),
    t = Ur.processMetricsData(this, this.knownFields(), !0, e);
  return t;
};
var IT = function (e) {
    ((this.base = new Ee(e)),
      (this.playStart = new Vt(e, ee.EVENT_TYPE.PLAY_ACTIVITY, mt.PLAY_START_REASON)),
      (this.playStop = new Ht(e, ee.EVENT_TYPE.PLAY_ACTIVITY, mt.PLAY_STOP_REASON)),
      (this.seekStart = new Vt(e, ee.EVENT_TYPE.SEEK_ACTIVITY, mt.SEEK_START_REASON)),
      (this.seekStop = new Ht(e, ee.EVENT_TYPE.SEEK_ACTIVITY, mt.SEEK_STOP_REASON)));
  },
  Fu = function (e) {
    if (!d.isDefinedNonNull(e)) throw new Error("No delegate is provided to PlayActivityProcessor");
    ((this._initCalled = !1),
      (this._delegatePackage = e),
      (this.system = new gT()),
      (this.config = this._delegatePackage.config),
      (this.eventHandlers = new IT(this)),
      (this.utils = new vT(this)),
      (this.mediaActivityTracker = new Di(this)));
  };
Fu.prototype.init = function () {
  var e = Promise.resolve();
  return (
    this._initCalled ||
      ((this._initCalled = !0),
      this._delegatePackage &&
        (d.setDelegates(this.eventHandlers, this._delegatePackage), d.setDelegates(this.system, this._delegatePackage)),
      nT(this.config),
      (e = this._delegatePackage.init()),
      (this._constraints = new Br(this.config, { environment: this.system.environment }))),
    e
  );
};
Fu.prototype.cleanup = function () {
  (this._delegatePackage && d.isFunction(this._delegatePackage.cleanup) && this._delegatePackage.cleanup(),
    this.config.cleanup(),
    d.resetDelegates(this.eventHandlers),
    d.resetDelegates(this.system),
    d.resetDelegates(this.utils),
    (this.config = null),
    (this.system = null),
    (this.eventHandlers = null),
    (this.utils = null),
    (this._delegatePackage = null),
    (this._constraints = null),
    (this._initCalled = !1));
};
const GT = new Map([
    [S.playbackPlay, "play"],
    [S.hlsLevelLoaded, "hlsMetadataLoaded"],
    [S.playbackPause, "pause"],
    [S.playbackScrub, "scrub"],
    [S.playbackSeek, "seek"],
    [S.playbackSkip, "skip"],
    [S.playbackStop, "stop"],
    [S.playerExit, "exit"],
  ]),
  YT = {
    [I.EXITED_APPLICATION]: "EXIT",
    [I.FAILED_TO_LOAD]: "FAILURE",
    [I.MANUALLY_SELECTED_PLAYBACK_OF_A_DIFF_ITEM]: "PLAY_OTHER",
    [I.NATURAL_END_OF_TRACK]: "COMPLETE",
    [I.PLAYBACK_PAUSED_DUE_TO_INACTIVITY]: "INACTIVITY",
    [I.SCRUB_BEGIN]: "SEEK",
    [I.TRACK_SKIPPED_BACKWARDS]: "SEEK",
    [I.TRACK_SKIPPED_FORWARDS]: "SEEK",
    [I.PLAYBACK_SUSPENDED]: "CLOSE_PLAYER",
    [Vg.NEXT_ITEM]: "NEXT",
  },
  Pe = {
    UNKNOWN: "unknown",
    NEXT: "next",
    TRANSITION: "transition",
    INTERRUPTION: "interruption",
    BUFFERING: "buffering",
    PLAY: "play",
    SEEK: "seek",
    PLAY_OTHER: "playOther",
    SKIP_TO_LIVE: "skipToLive",
  },
  zT = {
    TYPE: { MANUAL: "manual", AUTOMATIC: "automatic" },
    PLAY_START_REASON: {
      PLAY: Pe.PLAY,
      PLAY_OTHER: Pe.PLAY_OTHER,
      UNPAUSE: "unpause",
      NEXT: Pe.NEXT,
      BUFFERING: Pe.BUFFERING,
    },
    PLAY_STOP_REASON: {
      COMPLETE: "complete",
      TRANSITION: Pe.TRANSITION,
      PLAY_OTHER: Pe.PLAY_OTHER,
      PAUSE: "pause",
      SEEK: Pe.SEEK,
      NEXT: Pe.NEXT,
      INTERRUPTION: Pe.INTERRUPTION,
      BACKGROUND: "background",
      EXIT: "exit",
      INACTIVITY: "inactivity",
      BUFFERING: Pe.BUFFERING,
      ERROR: "error",
      FAILURE: "failure",
      UNKNOWN: Pe.UNKNOWN,
      CLOSE_PLAYER: "closePlayer",
      SKIP_TO_LIVE: Pe.SKIP_TO_LIVE,
    },
  };
var wT = ((i) => (
  (i.SEEK_STARTED = "seekStarted"),
  (i.SEEK_STOPPED = "seekStopped"),
  (i.PLAY_STARTED = "playStarted"),
  (i.PLAY_STOPPED = "playStopped"),
  i
))(wT || {});
function QT(i) {
  return Math.round(i * 1e3);
}
function XT() {
  return Array.isArray(navigator.languages)
    ? navigator.languages
    : typeof navigator.language == "string"
      ? [navigator.language]
      : [];
}
function JT(i) {
  return { delegatedPlayback: i.playbackTargetIsWireless ? "Airplay" : "None" };
}
function ZT(i) {
  return i.seekReasonType === je.Interval;
}
function Ku(i, e) {
  if (i == null) throw new Error(e);
}
function eE(i, e) {
  Ku(i, `${e ?? "PAF"} Tracker: Attempted to track event without first calling createTracker()`);
}
function tE(i, e) {
  Ku(i, `${e ?? "PAF"} Tracker: Attempted to create tracker without first calling configure()`);
}
const me = _.createChild("ctp"),
  yr = class yr {
    _isConfigured = !1;
    tracking;
    instance;
    rtcTracker;
    get active() {
      return this.rtcTracker !== void 0;
    }
    get isConfigured() {
      return this._isConfigured;
    }
    requestedEvents = [k.playInitiated, k.mediaCanPlay];
    async configure(e) {
      ((this.instance = e.instance),
        (this.rtcTracker = e.services.playActivity?.getTrackerByType(wc)),
        (this._isConfigured = !0));
    }
    handleEvent(e, t, r) {
      e === k.playInitiated
        ? (me.debug("ClickToPlayTracker.handleEvent", e, t), this.registerPlay(t.item, t.timestamp))
        : e === k.mediaCanPlay &&
          (me.debug("ClickToPlayTracker.handleEvent", e, t), this.trackPlay(this.instance.nowPlayingItem, t.timestamp));
    }
    registerPlay(e, t) {
      if (!this.active || e === void 0) {
        me.debug("Not registring play: inactive");
        return;
      }
      if (t === void 0) {
        me.warn(`registerPlay timestamp value for item ${e.id} is missing, discarding`);
        return;
      }
      return (
        this.tracking !== void 0 && me.warn(`Replacing item ${this.tracking.item.id} with item ${e.id}`),
        me.debug(`Registering ${e.id} initiated at ${t}`),
        (this.tracking = { item: e, initiatedTimestamp: t }),
        this.tracking
      );
    }
    trackPlay(e, t) {
      if (!this.active || e === void 0) {
        me.debug("Not tracking play: inactive");
        return;
      }
      if (this.tracking === void 0) {
        me.warn("ClickToPlayTracker.trackPlay called without a registered tracking item");
        return;
      }
      const r = t ?? Date.now(),
        s = this.tracking.initiatedTimestamp,
        n = r - s;
      if ((me.debug(`trackPlay: item=${e.id}, initiated=${s}, started=${r}, timestampDiff=${n}`), s > r)) {
        me.warn("Initiated timestamp is not before started timestamp, ignoring");
        return;
      }
      const a = this.getReportingAgent(e);
      if (a === void 0) {
        me.warn(`No reporting agent for ${e.id}, discarding`);
        return;
      }
      return (
        me.info(`Reporting playback success after ${n}ms`),
        a.issueReportingEvent(yr.EVENT_ID, {
          event: "playbackStartup",
          playbackStartupResult: "success",
          tapToFirstFrame: n,
          PlayType: e.isLinearStream ? "LIVE" : "VOD",
        }),
        (this.tracking = void 0),
        { item: e, initiatedTimestamp: s, playbackTimestamp: r }
      );
    }
    getReportingAgent(e) {
      if (this.rtcTracker === void 0) {
        me.warn("Could not get RTCReportingAgent from RTCStreamingTracker service");
        return;
      }
      const t = this.rtcTracker.getMediaIdentifiers(e),
        r = this.rtcTracker.reportingAgent?.SessionInfo;
      if (t === void 0 || r === void 0) return;
      if (
        !Object.entries(t).every(function ([n, a]) {
          return r[n] === a;
        })
      ) {
        me.warn(`RTCReportingAgent is not associated with item ${e.id}`);
        return;
      }
      return this.rtcTracker.reportingAgent;
    }
  };
ua(yr, "EVENT_ID", 4101);
let Qo = yr;
function AT() {
  const i = {};
  i.version = cc();
  const e = sc();
  ((i.hlsJSURL = e.hls),
    (i.rtcJSURL = e.rtc),
    (i.hlsJSVersion = window.Hls !== void 0 ? window.Hls.version : "not-loaded"));
  const t = Ib();
  i.instanceId = t?.id;
  const r = t?.services.runtime;
  return (
    (i.runtime =
      r === void 0
        ? void 0
        : {
            browser: `${r.browser.name} ${r.browser.version}`,
            engine: `${r.engine.name} ${r.engine.version}`,
            os: `${r.os.name} ${r.os.version}`,
            mobile: r.isMobile,
            keysystems: r.availableKeySystems,
          }),
    (i.controller = t?._playbackController?.controllerName ?? "none"),
    (i.player = t?._mediaItemPlayback?.getCurrentPlayer()?.playerName ?? "none"),
    (i.queue = {
      size: t?.queue?.length ?? 0,
      position: t?.queue?.position ?? -1,
      currentItem:
        t?.queue?.currentItem === void 0
          ? void 0
          : {
              id: t?.queue?.currentItem.id,
              type: t?.queue?.currentItem.type,
              title: t?.queue?.currentItem.title,
              attributes: t?.queue?.currentItem.attributes ?? {},
            },
    }),
    (i.nowPlayingItem =
      t?.nowPlayingItem === void 0
        ? void 0
        : {
            id: t.nowPlayingItem.id,
            type: t.nowPlayingItem.type,
            title: t.nowPlayingItem.title,
            attributes: t?.queue?.currentItem.attributes ?? {},
          }),
    (i.isPlaying = t?.isPlaying ?? !1),
    (i.playbackModes = {
      shuffle: ["off", "on"][t?.shuffleMode ?? 0],
      repeat: ["off", "one", "all"][t?.repeatMode ?? 0],
      autoplay: t?.autoplayEnabled === !0 ? "on" : "off",
    }),
    (i.devFlags = Object.entries(ai).reduce(function (s, [n, a]) {
      return { ...s, [n]: a.value };
    }, {})),
    i
  );
}
const iE = {
  get info() {
    return AT();
  },
  ...ai,
};
export {
  ws as $,
  Fp as A,
  T as B,
  Ie as C,
  S as D,
  k as E,
  Ln as F,
  I as G,
  cc as H,
  li as I,
  iE as J,
  sc as K,
  WT as L,
  fi as M,
  oe as N,
  Ke as O,
  ae as P,
  De as Q,
  $T as R,
  Or as S,
  jT as T,
  Ib as U,
  Vg as V,
  ot as W,
  kh as X,
  Li as Y,
  dd as Z,
  LT as _,
  Me as a,
  ul as a0,
  qh as a1,
  Oe as a2,
  gh as a3,
  hi as a4,
  pd as a5,
  Eh as a6,
  yt as a7,
  Sh as a8,
  $t as a9,
  G as aA,
  ub as aB,
  zT as aC,
  Qh as aD,
  ue as aE,
  wc as aF,
  Qo as aG,
  qT as aH,
  Uc as aI,
  HT as aJ,
  We as aK,
  Zg as aL,
  UT as aa,
  NT as ab,
  dl as ac,
  cn as ad,
  at as ae,
  st as af,
  kr as ag,
  f as ah,
  x as ai,
  u as aj,
  DT as ak,
  Hd as al,
  lg as am,
  MT as an,
  ke as ao,
  bh as ap,
  _h as aq,
  Th as ar,
  OT as as,
  Wu as at,
  te as au,
  Rt as av,
  L as aw,
  cl as ax,
  ie as ay,
  KT as az,
  QT as b,
  je as c,
  BT as d,
  JT as e,
  xT as f,
  VT as g,
  ho as h,
  Hp as i,
  $p as j,
  YT as k,
  _ as l,
  GT as m,
  Fu as n,
  wT as o,
  Bm as p,
  ZT as q,
  eE as r,
  w as s,
  tE as t,
  Ks as u,
  E as v,
  Ku as w,
  q as x,
  XT as y,
  Sm as z,
};
