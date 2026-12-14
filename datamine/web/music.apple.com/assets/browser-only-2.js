import { g as P, a as l, w as g } from "./main.js";
import { WebPush as p } from "./index-1.js";
import { A as f } from "./consts.js";
import "./binary-array.js";
const i = "webPush",
  w = [f];
function T() {
  const o = P(i);
  if (!o) throw new Error("getPushConnection called before Push.setup");
  return o;
}
class v {
  static setup(a, r, u) {
    const n = u.loggerFor("Onyx Push: Music");
    let s;
    const e = new p({ allowedTopics: w, environment: "prod" }, n),
      c = g({ connectionState: "disconnected", connected: !1 });
    return (
      r.state.subscribe(async (t) => {
        t.user && ((s = l()), e.connect(s));
      }),
      e.addEventListener("connectionStateChange", async () => {
        if (e.connected && e.pushToken)
          try {
            (await r.registerDeviceBrowser(e.pushToken), s && e.savePushConnection(s), n.info("Connected"));
          } catch (t) {
            n.error("Failed to register push token", t);
          }
        c.set({ connectionState: e.state, connected: e.connected });
      }),
      e.addEventListener("pushMessage", () => {}),
      e.addEventListener("channelMessage", () => {}),
      e.addEventListener("error", (t) => {
        const { status: d, retriable: h } = t.detail;
        n.error("Push connection error", { status: d, retriable: h });
      }),
      a.set(i, { webPush: e, webPushState: c }),
      e
    );
  }
}
export { v as Push, T as getPushConnection };
