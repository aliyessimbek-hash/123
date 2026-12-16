import { Spec } from "../engine5";
import * as A from "./a";
import * as B from "./b";
import * as C from "./c";
const all: Record<string, () => Spec> = { ...A, ...B, ...C } as any;
export const SPECS: (() => Spec)[] = Array.from({ length: 40 }, (_, k) => {
  const f = all[`s${String(k).padStart(2, "0")}`];
  if (!f) throw new Error(`missing spec s${k}`);
  return f;
});
