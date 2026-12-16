// Shared bits for KazMap №4 specs: portraits (public-domain files from Wikimedia Commons), the five obstacles, places, colours.
import { C2, Pic } from "../kit4";
import { Glyph } from "../icons4";
import FR from "../data/fronts.json";

// A card whose picture is missing renders as a text card (engine4 noPic). Hitler is ALWAYS a text card (platform policy).
export const PIC: Record<string, Pic> = {
  bismarck: { src: "bismarck", z: 1.5, fx: 0.5, fy: 0.22 },
  wilhelm2: { src: "wilhelm2", z: 1.5, fx: 0.5, fy: 0.2 },
  hindenburg: { src: "hindenburg", z: 1.4, fx: 0.5, fy: 0.2 },
  hitler: { src: "" },
  churchill: { src: "churchill", z: 1.35, fx: 0.5, fy: 0.25 },
  fdr: { src: "fdr", z: 1.4, fx: 0.5, fy: 0.22 },
  monty: { src: "monty", z: 1.5, fx: 0.5, fy: 0.22 },
  rommel: { src: "" },
  stalin: { src: "stalin", z: 1.35, fx: 0.5, fy: 0.1 },
  koshkarbayev: { src: "koshkarbayev", z: 2.8, fx: 0.889, fy: 0.186 },
  bigeldinov: { src: "bigeldinov", z: 1.5, fx: 0.5, fy: 0.155 },
  amangeldy: { src: "amangeldy", z: 1.3, fx: 0.5, fy: 0.2 },
  proclam: { src: "proclam", z: 1.0, fx: 0.5, fy: 0.5 },
  trench: { src: "trench", z: 1.0, fx: 0.5, fy: 0.5 },
  jaws: { src: "jaws", z: 1.0, fx: 0.5, fy: 0.5 },
  arizona: { src: "arizona", z: 1.0, fx: 0.5, fy: 0.5 },
  radar: { src: "radar", z: 1.0, fx: 0.5, fy: 0.5 },
  convoy: { src: "convoy", z: 1.0, fx: 0.5, fy: 0.5 },
};
export const OB: [Glyph, string][] = [["fleet", "ЛА-МАНШ"], ["radar", "РАДАР"], ["rail", "ШЫҒЫС ТЕРЕҢДІГІ"], ["factory", "АМЕРИКА ЗАУЫТТАРЫ"], ["oil", "МҰНАЙ"]];
export const OBT = "ГЕРМАНИЯНЫҢ ЖОЛЫНДАҒЫ БЕС КЕДЕРГІ";
export const K = {
  de: C2.g4, occ: C2.go4, uk: C2.uk4, fr: C2.fr4, vi: C2.vi4, su: C2.su4, ah: C2.ah4, it: C2.it4, ot: C2.ot4, pl: C2.pl4, cz: C2.cz4, at: C2.at4,
  us: C2.us4, kz: C2.kaz, gold: C2.gold, red: C2.red, blue: C2.blue4, neu: C2.neu4,
};
export const F41 = FR.f41 as [number, number][];
export const F42 = FR.f42 as [number, number][];
export const F43 = (FR as any).f43 as [number, number][];
export const F44 = (FR as any).f44 as [number, number][];
export const WF = (FR as any).wf as [number, number][];
export const BL18 = (FR as any).bl18 as [number, number][];
export const DEM = (FR as any).dem as [number, number][];
export const L = {
  berlin: [13.4, 52.52], paris: [2.35, 48.86], versailles: [2.12, 48.8], london: [-0.12, 51.5], dunkirk: [2.38, 51.03], sedan: [4.94, 49.7],
  marne: [3.4, 48.95], brest: [23.68, 52.08], petro: [30.31, 59.95], moscow: [37.62, 55.75], munich: [11.58, 48.14], prague: [14.42, 50.08],
  vienna: [16.37, 48.2], gleiwitz: [18.67, 50.29], warsaw: [21.01, 52.23], kiel: [10.13, 54.32], scapa: [-3.1, 58.9], munchen: [11.58, 48.14],
  ausch: [19.2, 50.03], trebl: [22.05, 52.63], majd: [22.6, 51.22], maikop: [40.1, 44.6], elbrus: [42.44, 43.35], grozny: [45.7, 43.32],
  baku: [49.87, 40.41], stal: [44.5, 48.7], uralsk: [51.37, 51.23], guryev: [51.92, 47.11], emba: [53.3, 47.3], alamein: [28.95, 30.83],
  qattara: [27.6, 29.6], suez: [32.55, 29.97], cairo: [31.24, 30.04], tobruk: [23.96, 32.08], casa: [-7.6, 33.57], algiers: [3.06, 36.75],
  oran: [-0.64, 35.7], tunis: [10.18, 36.8], sicily: [14.0, 37.5], rome: [12.5, 41.9], kursk: [36.19, 51.73], norm: [-0.6, 49.35],
  minsk: [27.56, 53.9], vitebsk: [30.2, 55.19], bobr: [29.2, 53.14], buch: [26.1, 44.43], hels: [24.94, 60.17], reims: [4.03, 49.26],
  almaty: [76.95, 43.25], shym: [69.6, 42.32], vichy: [3.43, 46.13], rhine: [7.0, 50.4], ardennes: [5.6, 50.05], bletchley: [-0.74, 51.99],
  liverpool: [-3.0, 53.4], reich: [13.376, 52.519], bavaria: [11.5, 48.8], denmark: [9.5, 56.0], vienna2: [16.37, 48.2], rome2: [12.5, 41.9],
  elbe: [12.2, 51.5], karlshorst: [13.53, 52.49],
} as Record<string, [number, number]>;
