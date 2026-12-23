import { fromRoot } from "@/config";

export const device = "iPhone18,1";

export const color = 0xfc_3c_44;

const nativeDir = fromRoot("datamine/ios");

export const buildPath = `${nativeDir}/build.json`;
export const catalogDir = `${nativeDir}/catalog`;
export const regressionPath = `${nativeDir}/regression.json`;
