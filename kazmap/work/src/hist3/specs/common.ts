// Shared bits for KazMap №3 specs: portrait crops (public-domain files from Wikimedia Commons), the five reasons, places.
import { Pic } from "../kit3";
import { Glyph } from "../icons3";
import FR from "../data/fronts.json";

export const PIC: Record<string, Pic> = {
  hitler: { src: "hitler", z: 1.85, fx: 0.42, fy: 0.0 }, // head only: the armband stays out of frame
  stalin: { src: "stalin", z: 1.35, fx: 0.5, fy: 0.1 },
  zhukov: { src: "zhukov", z: 1.2, fx: 0.55, fy: 0.06 },
  panfilov: { src: "panfilov", z: 1.3, fx: 0.55, fy: 0.08 },
  moldagulova: { src: "moldagulova", z: 1.25, fx: 0.25, fy: 0.12 },
  koshkarbayev: { src: "koshkarbayev", z: 2.8, fx: 0.889, fy: 0.186 },
  bigeldinov: { src: "bigeldinov", z: 1.5, fx: 0.5, fy: 0.155 },
  momyshuly: { src: "momyshuly", z: 1.7, fx: 0.864, fy: 0.389 },
  mametova: { src: "mametova", z: 1.4, fx: 0.43, fy: 0.165 },
  paulus: { src: "paulus", z: 3.2, fx: 0.195, fy: 0.1 },
  halder: { src: "halder", z: 3.0, fx: 0.29, fy: 0.646 }, jambyl: { src: "jambyl", z: 1.4, fx: 0.5, fy: 0.378 }, kaisenov: { src: "" }, bulatov: { src: "" },
};
export const R5: [Glyph, string][] = [["rail", "КЕҢІСТІК"], ["people", "РЕЗЕРВ"], ["factory", "ТЫЛ"], ["question", "ҚАТЕЛІКТЕР"], ["plane", "ОДАҚТАСТАР"]];
export const F41 = FR.f41 as [number, number][];
export const F42 = FR.f42 as [number, number][];
export const F43 = (FR as any).f43 as [number, number][];
export const F44 = (FR as any).f44 as [number, number][];
export const L = {
  moscow: [37.62, 55.75], len: [30.31, 59.95], kiev: [30.52, 50.45], minsk: [27.56, 53.9], brest: [23.68, 52.08], stal: [44.5, 48.7],
  berlin: [13.4, 52.52], almaty: [76.95, 43.25], akmola: [71.43, 51.17], karaganda: [73.1, 49.8], shym: [69.6, 42.32], balkhash: [74.98, 46.85],
  ridder: [83.51, 50.34], aktobe: [57.2, 50.28], orda: [47.5, 48.72], guryev: [51.92, 47.11], uralsk: [51.37, 51.23], astr: [48.03, 46.35],
  arkh: [40.54, 64.54], vyazma: [34.3, 55.21], volok: [35.95, 56.03], smol: [32.05, 54.78], kalach: [43.53, 48.69], kursk: [36.19, 51.73],
  prokh: [36.47, 51.04], nevel: [30.13, 56.02], novosok: [30.15, 56.34], sverd: [60.6, 56.84], novosib: [82.92, 55.03], tash: [69.24, 41.3],
  elbrus: [42.44, 43.35], grozny: [45.7, 43.32], baku: [49.87, 40.41], rostov: [39.72, 47.23], kharkov: [36.23, 49.99], volkhov: [32.32, 59.92],
  murmansk: [33.08, 68.97], reich: [13.376, 52.519], bialy: [23.16, 53.13],
} as Record<string, [number, number]>;
