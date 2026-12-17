// Shared bits for KazMap №6 specs (Second World War, 1919–1945): colours, places, pictures, the five steps.
import { Pic } from "../kit6";
import { Glyph } from "../icons6";
import FR from "../data/fronts.json";
import type { El } from "../engine6";

// Colours: Germany blue, its conquests light blue, Italy green, Japan orange, USSR red, Britain gold, France violet,
// USA cyan, China olive, Kazakhstan teal (KazMap rule). Neutral grey.
export const K = {
  de: "#3F6FB8", occ: "#86A6DA", ax: "#6E7FAE", it: "#3E9A5C", jp: "#E9782A", jpo: "#F2A766", su: "#C9343F", uk: "#E0B92E",
  fr: "#8E5CC4", vi: "#B9A3DC", us: "#4BB5C9", cn: "#93A83A", kz: "#16A89B", pl: "#D47FA6", cz: "#4BA3C7", at: "#C98AB0",
  es: "#C98A3A", eth: "#5E9E44", neu: "#8C8C8C", gold: "#F2C230", red: "#E0262E", white: "#F6F6F6",
};

// Pictures in public/hist6/img (Wikimedia Commons; licences in materials/hist06/YOUTUBE.md). z = zoom, fx/fy = focus.
const p = (src: string, z = 1.0, fx = 0.5, fy = 0.25): Pic => ({ src, z, fx, fy });
export const PIC: Record<string, Pic> = {
  wilson: p("wilson", 1.25, 0.5, 0.2), clemenceau: p("clemenceau", 1.25, 0.5, 0.2), mussolini: p("mussolini", 1.2, 0.5, 0.2),
  hitler: p("hitler", 1.0, 0.5, 0.4), stalin: p("stalin", 1.35, 0.5, 0.1), chamberlain: p("chamberlain", 1.2, 0.5, 0.2),
  churchill: p("churchill", 1.35, 0.5, 0.25), fdr: p("fdr", 1.4, 0.5, 0.22), hirohito: p("hirohito", 1.3, 0.5, 0.15),
  tojo: p("tojo", 1.3, 0.5, 0.18), franco: p("franco", 1.25, 0.5, 0.18), selassie: p("selassie", 1.3, 0.5, 0.15),
  zhukov: p("zhukov", 1.25, 0.5, 0.2), panfilov: p("panfilov", 1.2, 0.5, 0.2), momyshuly: p("momyshuly", 1.2, 0.5, 0.3),
  mametova: p("mametova", 1.15, 0.5, 0.2), moldagulova: p("moldagulova", 1.15, 0.5, 0.2), koshkarbayev: p("koshkarbayev", 1.2, 0.5, 0.25),
  rommel: { src: "" }, montgomery: p("montgomery", 1.25, 0.5, 0.2), eisenhower: p("eisenhower", 1.25, 0.5, 0.2),
  degaulle: p("degaulle", 1.2, 0.5, 0.2), petain: p("petain", 1.2, 0.5, 0.2), paulus: p("paulus", 1.0, 0.5, 0.3), chiang: p("chiang", 1.2, 0.5, 0.2),
};
// Full-screen photo: key → picture + caption (shown big in the background between map scenes).
export const full = (src: string, a: number, b: number, cap: string, year: string, o: Partial<Extract<El, { k: "full" }>> = {}): El =>
  ({ k: "full", pic: { src, fx: 0.5, fy: 0.5 }, cap, year, a, b, ...o });

export const STEPS: [Glyph, string][] = [["scroll", "ВЕРСАЛЬ"], ["money", "ДАҒДАРЫС"], ["chain", "ЖАЗАСЫЗДЫҚ"], ["pen", "МЮНХЕН"], ["question", "ПАКТ"]];
export const STT = "СОҒЫСҚА АПАРҒАН БЕС БАСПАЛДАҚ";

export const F41 = FR.f41 as [number, number][];
export const F42 = FR.f42 as [number, number][];
export const F43 = (FR as any).f43 as [number, number][];
export const F44 = (FR as any).f44 as [number, number][];
export const FK43 = (FR as any).fk43 as [number, number][] | undefined;

export const L = {
  berlin: [13.4, 52.52], paris: [2.35, 48.86], versailles: [2.12, 48.8], london: [-0.12, 51.5], dunkirk: [2.38, 51.03], ardennes: [5.6, 50.05],
  moscow: [37.62, 55.75], munich: [11.58, 48.14], prague: [14.42, 50.08], vienna: [16.37, 48.2], warsaw: [21.01, 52.23], rome: [12.5, 41.9],
  geneva: [6.14, 46.2], ruhr: [7.2, 51.45], ny: [-74.0, 40.71], wash: [-77.04, 38.9], mukden: [123.43, 41.8], addis: [38.75, 9.02],
  rhine: [7.0, 50.4], madrid: [-3.7, 40.42], guernica: [-2.68, 43.31], shanghai: [121.47, 31.23], nanjing: [118.8, 32.06], beijing: [116.4, 39.9],
  khalkhin: [118.2, 47.7], helsinki: [24.94, 60.17], tobruk: [23.96, 32.08], alamein: [28.95, 30.83], cairo: [31.24, 30.04], athens: [23.73, 37.98],
  belgrade: [20.46, 44.82], murmansk: [33.08, 68.97], tehran: [51.39, 35.69], kiev: [30.52, 50.45], leningrad: [30.31, 59.95],
  volok: [35.95, 56.03], almaty: [76.95, 43.25], shym: [69.6, 42.32], pearl: [202.05, 21.35], tokyo: [139.69, 35.69], manila: [120.98, 14.6],
  singapore: [103.82, 1.35], jakarta: [106.85, -6.2], midway: [182.63, 28.2], stal: [44.5, 48.7], kursk: [36.19, 51.73], sicily: [14.0, 37.5],
  norm: [-0.6, 49.35], minsk: [27.56, 53.9], guadal: [160.0, -9.6], saipan: [145.75, 15.18], iwo: [141.32, 24.78], leyte: [125.0, 10.8],
  okinawa: [127.8, 26.3], yalta: [34.16, 44.5], hiroshima: [132.46, 34.39], nagasaki: [129.87, 32.75], casa: [-7.6, 33.57], sf: [-122.42, 37.77],
  reich: [13.376, 52.519], baku: [49.87, 40.41], ukhta: [53.7, 63.6], ural: [60.6, 56.8], novosib: [82.9, 55.0], karaganda: [73.1, 49.8],
} as Record<string, [number, number]>;
