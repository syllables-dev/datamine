import { A as o, o as s } from "./main.js";
import { a as d, m as i, r as m } from "./libraryPinsAPI.js";
const P = {
  $intentKind: o.Name,
  async perform(a, r) {
    const { itemId: e } = a;
    try {
      const t = await d(e, r);
      return { pins: await i(t, r), status: s.SUCCESS };
    } catch (t) {
      if (t?.userInfo?.status == "400") {
        const n = await m(r);
        return { pins: await i(n, r), status: s.MAX_PINS };
      }
      throw new Error(`an error occurred at AddLibraryPinIntentController: ${t}`);
    }
  },
};
export { P as AddLibraryPinIntentController };
