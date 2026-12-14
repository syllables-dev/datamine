import { i as c, L as f, d as h } from "./main.js";
import { r as v } from "./requestFlexibleAlbumTracks.js";
var g = function (t, o, n, i) {
  function u(e) {
    return e instanceof n
      ? e
      : new n(function (a) {
          a(e);
        });
  }
  return new (n || (n = Promise))(function (e, a) {
    function d(r) {
      try {
        l(i.next(r));
      } catch (s) {
        a(s);
      }
    }
    function p(r) {
      try {
        l(i.throw(r));
      } catch (s) {
        a(s);
      }
    }
    function l(r) {
      r.done ? e(r.value) : u(r.value).then(d, p);
    }
    l((i = i.apply(t, o || [])).next());
  });
};
const m = { instruction: { instruction: "noOperation" } },
  _ = {
    $intentKind: "ScheduleRefreshAlbumTracklistIntent",
    perform(t, o) {
      var n, i;
      return g(this, void 0, void 0, function* () {
        const u = (n = t.metadata) === null || n === void 0 ? void 0 : n.storeAdamID,
          e = (i = t.metadata) === null || i === void 0 ? void 0 : i.availableAt;
        if (c(u) || c(e))
          return (f.warn(o, `Incomplete metadata for an album update: ${JSON.stringify(t.metadata)}`), m);
        let a;
        try {
          a = yield v(u, o, e);
        } catch (d) {
          return (f.error(o, `Fetching the ${u} album update failed: ${d}`), m);
        }
        return {
          instruction: { instruction: "noOperation" },
          invalidationRulesChange: {
            operation: "replace",
            newRules: {
              eventTriggers: h(t.pageIntent, o, {
                storeAdamID: u,
                availableAt: e,
                response: a,
                pageSections: t.pageSections,
                prominentItemIdentifier: t.prominentItemIdentifier,
              }),
            },
          },
        };
      });
    },
  };
export { _ as ScheduleRefreshAlbumTracklistIntentController };
