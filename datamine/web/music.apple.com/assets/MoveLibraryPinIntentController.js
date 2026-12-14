import { p as o, o as a } from "./main.js";
import { c as i, m as s } from "./libraryPinsAPI.js";
const y = {
  $intentKind: o.Name,
  async perform(t, n) {
    const { itemId: e } = t;
    try {
      const r = await i(e, t.after, n);
      return { pins: await s(r, n), status: a.SUCCESS };
    } catch (r) {
      throw new Error(`an error occurred at MoveLibraryPinIntentController: ${r}`);
    }
  },
};
export { y as MoveLibraryPinIntentController };
