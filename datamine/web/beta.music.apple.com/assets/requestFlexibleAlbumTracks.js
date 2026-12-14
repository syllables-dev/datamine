import { j as i, C as o, k as u, l, n as a, e as m } from "./main.js";
function d(n, e, r) {
  const t = { kind: o.Album, identifiers: { storeAdamID: encodeURIComponent(n) } },
    s = new u(l(t, e), e);
  return (a(s, e), m(r) && s.queryString.addParameters({ availableAt: r }), s);
}
function f(n, e, r) {
  const t = d(n, e, r);
  return i(t, n, e);
}
export { f as r };
