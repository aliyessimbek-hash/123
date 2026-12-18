// Shared bits for KazMap №7 specs (1916 uprising): colours, places, pictures, the four causes.
import { Pic } from "../kit7";
import { Glyph } from "../icons7";
import type { El } from "../engine7";

// Colours: Russian Empire red, the Steppe governorate (north) and Turkestan (south) in two warm tones, the rising teal
// (KazMap rule: Kazakhs teal), punitive troops dark red, Germany/Austria grey-blue, China olive, protectorates muted.
export const K = {
  ru: "#C9343F", steppe: "#D98A3A", turk: "#C9A23A", kz: "#16A89B", rise: "#16A89B", pun: "#8E1F2A", de: "#4E6E9E", ah: "#9C88B8",
  ot: "#C98A3A", cn: "#93A83A", prot: "#8A7A62", neu: "#8C8C8C", gold: "#F2C230", red: "#E0262E", white: "#F6F6F6", set: "#E9D9B0",
  ural: "#5B8FD0", turgai: "#E0573E", akmola: "#5EAA5E", semey: "#A877C8", syr: "#E2B83C", zhet: "#2FB3A6", ferg: "#D776A6", samk: "#B07A4E",
  trans: "#8A8AB8", bukey: "#C9A06A",
};

// Pictures in public/hist7/img (Wikimedia Commons; licences in materials/hist07/YOUTUBE.md). z = zoom, fx/fy = focus.
const p = (src: string, z = 1.0, fx = 0.5, fy = 0.25): Pic => ({ src, z, fx, fy });
export const PIC: Record<string, Pic> = {
  nicholas: p("nicholas", 1.25, 0.5, 0.18), kuropatkin: p("kuropatkin", 1.5, 0.5, 0.12), amangeldy: p("amangeldy", 1.15, 0.5, 0.2),
  bokeikhanov: p("bokeikhanov", 1.15, 0.5, 0.2), baitursynov: p("baitursynov", 1.05, 0.45, 0.3), dulatov: p("dulatov", 1.2, 0.5, 0.2),
  jambyl: p("jambyl", 1.2, 0.5, 0.3), none: { src: "" },
};
// Full-screen photo: key → picture + caption (shown big in the background between map scenes).
export const full = (src: string, a: number, b: number, cap: string, year: string, o: Partial<Extract<El, { k: "full" }>> = {}): El =>
  ({ k: "full", pic: { src, fx: 0.5, fy: 0.5 }, cap, year, a, b, ...o });

export const CAUSES: [Glyph, string][] = [["yurt", "ЖЕР"], ["money", "САЛЫҚ"], ["chain", "ӘДІЛЕТСІЗДІК"], ["scroll", "ЖАРЛЫҚ"]];
export const CT = "КӨТЕРІЛІСКЕ АПАРҒАН СЕБЕПТЕР";

export const L = {
  petro: [30.31, 59.95], moscow: [37.62, 55.75], minsk: [27.56, 53.9], kiev: [30.52, 50.45], berlin: [13.4, 52.52], vienna: [16.37, 48.2],
  samara: [50.1, 53.2], orenburg: [55.1, 51.77], orsk: [58.57, 51.2], aktobe: [57.2, 50.28], irgiz: [61.27, 48.62], turgai: [63.47, 49.63],
  kostanay: [63.62, 53.21], akmola: [71.45, 51.17], semey: [80.25, 50.41], uralsk: [51.37, 51.23], petropavl: [69.15, 54.87],
  tashkent: [69.28, 41.31], khujand: [69.62, 40.28], jizzakh: [67.84, 40.12], samarkand: [66.96, 39.65], andijan: [72.34, 40.78],
  perovsk: [65.51, 44.85], kazaly: [62.1, 45.76], verny: [76.95, 43.25], kastek: [75.97, 43.08], samsy: [75.15, 43.42], uzyn: [76.31, 43.22],
  shelek: [78.25, 43.6], kegen: [79.22, 43.02], karakol: [78.39, 42.49], tokmak: [75.3, 42.84], pishpek: [74.59, 42.87], naryn: [75.99, 41.43],
  zharkent: [80.0, 44.17], kulja: [81.32, 43.92], aksu: [80.26, 41.17], uchturpan: [79.2, 41.21], przh: [78.39, 42.49], kopal: [79.1, 45.3],
  lepsy: [80.6, 46.3], aulieata: [71.37, 42.9], chimkent: [69.6, 42.32], kazalinsk: [62.1, 45.76],
} as Record<string, [number, number]>;

// The Eastern Front at the end of 1916 (after the Brusilov offensive): Gulf of Riga → Dvinsk → Baranovichi → Pinsk → Kovel → Brody → Carpathians.
export const F16: [number, number][] = [[23.6, 57.05], [24.6, 56.75], [26.5, 55.95], [26.6, 55.1], [26.9, 54.4], [26.0, 53.15], [25.7, 52.4],
  [26.0, 51.9], [25.3, 51.3], [25.1, 50.4], [24.9, 49.8], [24.6, 49.3], [24.7, 49.05], [24.8, 48.5], [24.5, 48.0], [25.0, 47.5]];
// Tashkent–Orenburg railway and on to the front (the way the mobilised workers went west).
export const RAIL: [number, number][] = [[69.28, 41.31], [68.3, 43.3], [65.51, 44.85], [63.2, 45.6], [62.1, 45.76], [61.67, 46.8], [59.6, 47.8],
  [57.2, 50.28], [55.1, 51.77], [50.1, 53.2], [45.0, 53.2], [39.7, 54.6], [37.62, 55.75], [32.0, 54.8], [27.56, 53.9]];
