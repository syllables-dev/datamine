import { g as T, m as I, C as A } from "./main.js";
import { S as l, A as S, C as p } from "./consts.js";
const m = "albumChannels";
function N() {
  const b = T(m);
  if (!b) throw new Error("getAlbumChannels called before AlbumChannels.setup");
  return b;
}
class g {
  constructor(e, s, i, c) {
    ((this.channelIdToAdamId = new Map()),
      (this.adamIdToChannelId = new Map()),
      (this.desiredSubscriptions = new Map()),
      (this.pendingSubscriptions = new Map()),
      (this.failedSubscriptions = new Set()),
      (this.prefetchTimers = new Map()),
      (this.handleConnectionStateChange = () => {
        this.pushConnection.connected &&
          (this.pendingSubscriptions.clear(), this.failedSubscriptions.clear(), this.reconcile());
      }),
      (this.handleChannelMessage = (h) => {
        const { channelId: r, payload: a } = h.data,
          n = this.channelIdToAdamId.get(r);
        if (n) {
          this.log.info(`Push message received: ${n} (${r})`, a);
          const t = a?.goLiveTimestamp,
            o = Date.parse(t),
            u = Date.now();
          if (isNaN(o)) {
            this.log.error(`Invalid or missing timestamp in ${n} push payload`);
            return;
          }
          if (o < u) {
            this.log.info(`Timestamp ${t} received in ${n} payload is in the past, ignoring push`);
            return;
          }
          if (this.hasTimer(n)) {
            this.log.info(`${n} is already scheduled, ignoring duplicate push`);
            return;
          }
          const C = Math.floor(Math.random() * (o - u)),
            d = setTimeout(async () => {
              this.prefetchTimers.delete(n);
              try {
                await this.jet.perform(
                  I({
                    scope: "page",
                    kind: "cloudChannelPushNotification",
                    metadata: { storeAdamID: n, availableAt: t },
                  }),
                );
              } catch (f) {
                this.log.error(`${n} update failed`, f);
              }
            }, C);
          this.setTimer(n, d);
        }
      }),
      (this.handleChannelSubscriptionResponse = (h) => {
        const { messageId: r, status: a, payload: n } = h.data;
        if (!this.pendingSubscriptions.has(r)) return;
        const { adamId: t, channelId: o } = this.pendingSubscriptions.get(r);
        switch (a) {
          case l.SUCCESS:
            (this.adamIdToChannelId.set(t, o),
              this.channelIdToAdamId.set(o, t),
              this.log.info(`Subscribed to APNs: ${t} (${o})`));
            break;
          case l.BAD_REQUEST:
            this.log.error(`Could not subscribe - bad request: ${t} (${o})`);
            break;
          case l.INTERNAL_ERROR:
            this.log.error(`Could not subscribe - internal error: ${t} (${o})`);
            break;
          case l.SUBSCRIPTION_FAILURE: {
            const d = n?.appChannelSubscriptionResponse?.[0]?.subscriptionChannelResponse?.[0]?.channelStatus;
            this.handleChannelSubscriptionFailure(d, t, o);
            break;
          }
        }
        (a !== l.SUCCESS && this.failedSubscriptions.add(t), this.pendingSubscriptions.delete(r), this.reconcile());
      }),
      (this.jet = s),
      (this.log = e),
      (this.pushConnection = i),
      (this.localLibraryState = c),
      this.pushConnection.addEventListener("channelMessage", this.handleChannelMessage),
      this.pushConnection.addEventListener("channelSubscriptionResponse", this.handleChannelSubscriptionResponse),
      this.pushConnection.addEventListener("connectionStateChange", this.handleConnectionStateChange));
  }
  static setup(e, s, i, c, h) {
    const r = s.loggerFor("AlbumChannels"),
      a = new g(r, i, c, h);
    return (e.set(m, a), a);
  }
  watchAlbum(e, s) {
    const i = () => {};
    if (!e || !s) return i;
    const c = this.localLibraryState.subscribeToUpdates(e);
    if (!c) return i;
    const h = c.subscribe(() => {
      this.localLibraryState.get(e, A.Album)?.inLibrary ? this.subscribe(e, s) : this.unsubscribe(e);
    });
    return () => {
      (h(), this.localLibraryState.unsubscribeFromUpdates(e), this.unsubscribe(e));
    };
  }
  subscribe(e, s) {
    (this.desiredSubscriptions.set(e, s), this.reconcile());
  }
  unsubscribe(e) {
    (this.deleteTimer(e), this.desiredSubscriptions.delete(e), this.failedSubscriptions.delete(e), this.reconcile());
  }
  reconcile() {
    if (this.pushConnection.connected) {
      for (const [e, s] of this.desiredSubscriptions) {
        if (this.adamIdToChannelId.has(e) || this.isPending(e) || this.failedSubscriptions.has(e)) continue;
        this.log.info(`Subscribing to APNs: ${e} (${s})`);
        const i = this.pushConnection.subscribeChannels([{ topic: S, subscribe: [{ channelId: s }] }]);
        this.pendingSubscriptions.set(i, { adamId: e, channelId: s });
      }
      for (const [e, s] of this.adamIdToChannelId)
        this.desiredSubscriptions.has(e) ||
          (this.pushConnection.unsubscribeChannels(S, [s]),
          this.adamIdToChannelId.delete(e),
          this.channelIdToAdamId.delete(s),
          this.log.info(`Unsubscribed from APNs: ${e} (${s})`));
    }
  }
  isPending(e) {
    for (const s of this.pendingSubscriptions.values()) if (s.adamId === e) return !0;
    return !1;
  }
  handleChannelSubscriptionFailure(e, s, i) {
    switch (e) {
      case p.CHANNEL_ID_INVALID:
        this.log.error(`Could not subscribe - channel ID invalid: ${s} (${i})`);
        break;
      case p.TOO_MANY_GLOBAL_SUBSCRIPTIONS:
        this.log.error(`Could not subscribe - too many global subscriptions: ${s} (${i})`);
        break;
      case p.TOO_MANY_DEVICE_APP_SUBSCRIPTIONS:
        this.log.error(`Could not subscribe - too many device app subscriptions: ${s} (${i})`);
        break;
    }
  }
  hasTimer(e) {
    return this.prefetchTimers.has(e);
  }
  setTimer(e, s) {
    this.prefetchTimers.set(e, s);
  }
  deleteTimer(e) {
    (clearTimeout(this.prefetchTimers.get(e)), this.prefetchTimers.delete(e));
  }
}
export { g as AlbumChannels, N as getAlbumChannels };
