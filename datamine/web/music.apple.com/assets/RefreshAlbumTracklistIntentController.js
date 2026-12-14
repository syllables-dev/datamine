import { e as p, L as m, M as w, s as R, r as y, i as c, f as P, h as N } from "./main.js";
import { r as O } from "./requestFlexibleAlbumTracks.js";
var C = function (e, i, r, t) {
  function s(n) {
    return n instanceof r
      ? n
      : new r(function (o) {
          o(n);
        });
  }
  return new (r || (r = Promise))(function (n, o) {
    function a(u) {
      try {
        f(t.next(u));
      } catch (l) {
        o(l);
      }
    }
    function d(u) {
      try {
        f(t.throw(u));
      } catch (l) {
        o(l);
      }
    }
    function f(u) {
      u.done ? n(u.value) : s(u.value).then(a, d);
    }
    f((t = t.apply(e, i || [])).next());
  });
};
const T = 0,
  S = 1,
  _ = "trackLockup",
  b = "containerDetailHeaderLockup",
  v = { instruction: { instruction: "noOperation" } },
  U = {
    $intentKind: "RefreshAlbumTracklistIntent",
    perform(e, i) {
      var r, t, s, n;
      return C(this, void 0, void 0, function* () {
        const { storeAdamID: o } = e;
        let a;
        if (p(e.response)) a = e.response;
        else
          try {
            a = yield O(o, i, (r = e.retry) === null || r === void 0 ? void 0 : r.availableAt);
          } catch (E) {
            return (m.error(i, `Fetching the ${o} album update failed: ${E}`), v);
          }
        const d = (t = a.body) === null || t === void 0 ? void 0 : t.data;
        if (!d || d.length === 0)
          return (m.error(i, `No resource identifiers in the fetched content for the album ${o}.`), v);
        const f = (s = a.body) === null || s === void 0 ? void 0 : s.resources;
        if (!f) return (m.error(i, `No resource map in the fetched content for the album ${o}.`), v);
        const u = new w(f, i),
          l = u.resource(d[0]);
        if (!l) return (m.warn(i, `No album in the fetched content for the album ${o}.`), v);
        const g = (n = R(l, u, i, !0, S, !1, e.prominentItemIdentifier)) !== null && n !== void 0 ? n : [],
          I = p(e.pageSections) ? K(e.pageSections, l, u, i, g) : M(L(l, u, i, g));
        let h = { instruction: { instruction: "updateItems", items: I } };
        I.length === 0 && (m.log(i, `Nothing to update on the page for the album ${o}.`), (h = v));
        const D = k(e, l, i);
        return p(D) ? Object.assign(Object.assign({}, h), { invalidationRulesChange: D }) : h;
      });
    },
  };
function k(e, i, r) {
  var t;
  if (c(e.retry) || !(!((t = i.attributes) === null || t === void 0) && t.isPrerelease)) return null;
  const s = N(i, e.retry, r, { pageSections: e.pageSections, prominentItemIdentifier: e.prominentItemIdentifier });
  return c(s)
    ? (m.warn(r, `The album ${e.storeAdamID} is still pre-release after its countdown. Not retrying.`), null)
    : { operation: "replace", newRules: { eventTriggers: s } };
}
function L(e, i, r, t) {
  const s = [],
    n = y(e, i, T, r);
  (n && s.push(n), s.push(...t));
  const o = P(e, i, r);
  return (o && s.push(o), s);
}
function M(e) {
  const i = [];
  return (
    e.forEach((r) => {
      const t = r.itemKind;
      c(t) ||
        r.items.forEach((s) => {
          i.push({ item: s, kind: t, sectionID: r.id });
        });
    }),
    i
  );
}
function K(e, i, r, t, s) {
  const n = B(e, s),
    o = y(i, r, T, t),
    a = $(e, o);
  return (p(a) && n.push(a), n);
}
function $(e, i) {
  var r;
  if (c(i)) return null;
  const t = e.find((a) => a.itemKind === b),
    s = (r = t?.items) === null || r === void 0 ? void 0 : r[0];
  if (c(t) || c(s)) return null;
  const n = i.items[0];
  return c(n)
    ? null
    : {
        item: Object.assign(Object.assign({}, s), {
          playButton: n.playButton,
          shuffleButton: n.shuffleButton,
          isPreviewMode: n.isPreviewMode,
          quaternaryTitle: n.quaternaryTitle,
          releaseBadge: n.releaseBadge,
          expectedAvailableDateTime: n.expectedAvailableDateTime,
          isReleaseCountdownEnabled: n.isReleaseCountdownEnabled,
          pushNotificationChannelId: n.pushNotificationChannelId,
        }),
        kind: b,
        sectionID: t.id,
      };
}
function B(e, i) {
  const r = H(i);
  if (r.size === 0) return [];
  const t = [];
  return (
    e.forEach((s) => {
      s.itemKind === _ &&
        s.items.forEach((n) => {
          const o = x(n, r);
          c(o) || t.push({ item: o, kind: _, sectionID: s.id });
        });
    }),
    t
  );
}
function H(e) {
  const i = new Map();
  return (
    e.forEach((r) => {
      r.items.forEach((t) => {
        var s, n;
        const o =
          (n = (s = t.contentDescriptor) === null || s === void 0 ? void 0 : s.identifiers) === null || n === void 0
            ? void 0
            : n.storeAdamID;
        p(o) && i.set(o, t);
      });
    }),
    i
  );
}
function x(e, i) {
  var r, t, s, n;
  const o =
    (t = (r = e.contentDescriptor) === null || r === void 0 ? void 0 : r.identifiers) === null || t === void 0
      ? void 0
      : t.storeAdamID;
  if (c(o)) return null;
  const a = i.get(o);
  if (c(a)) return null;
  const d = !A(e) && A(a),
    f =
      ((s = e.isPrerelease) !== null && s !== void 0 ? s : !1) !==
      ((n = a.isPrerelease) !== null && n !== void 0 ? n : !1);
  return !d && !f
    ? null
    : Object.assign(
        Object.assign(Object.assign({}, e), { isPrerelease: a.isPrerelease }),
        d ? { playAction: a.playAction, isDisabled: a.isDisabled, isPreviewMode: a.isPreviewMode } : {},
      );
}
function A(e) {
  return p(e.playAction) && !e.isDisabled;
}
export { U as RefreshAlbumTracklistIntentController };
