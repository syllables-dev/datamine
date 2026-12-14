import { G as n, o as e } from "./main.js";
import { r as i, m as s } from "./libraryPinsAPI.js";
const y = {
  $intentKind: n.Name,
  async perform(a, t) {
    try {
      const r = await i(t);
      return { pins: await s(r, t), status: e.SUCCESS };
    } catch (r) {
      throw new Error(`an error occurred at GetLibraryPinsIntentController: ${r}`);
    }
  },
};
export { y as GetLibraryPinsIntentController };
