// KazMap №2 — own flat icons (no copied art). Drawn in a 100×100 box centred on 0,0.
import React from "react";
import { C2, FONT } from "./kit5";

export type Glyph = "ship" | "steam" | "fire" | "battle" | "crown" | "scroll" | "rail" | "anchor" | "people" | "bread" | "rifle"
  | "money" | "chain" | "yurt" | "horse" | "skull" | "wire" | "sea" | "shield" | "fort" | "cannon" | "fleet" | "question" | "hourglass"
  | "palace" | "snow" | "eagle" | "pen" | "flag" | "tank" | "star" | "cross" | "factory" | "plane" | "soldier"
  | "unit" | "armor" | "radar" | "oil" | "sub" | "ballot" | "candle"
  | "tanker" | "barrel" | "pipe" | "coal" | "ev" | "bank" | "dollar" | "yuan" | "satellite" | "tankfarm" | "lock" | "bulb" | "globe" | "news" | "train" | "fuel" | "plastic" | "wind" | "eye" | "switch" | "hand" | "box";

const G: Record<Glyph, (c: string) => React.ReactNode> = {
  ship: (c) => <g><path d="M-40,8 L40,8 L28,28 L-32,28 Z" fill={c} /><rect x={-2} y={-40} width={4} height={48} fill="#2A2A2A" />
    <path d="M3,-38 L30,-4 L3,0 Z" fill="#F4F4F4" /><path d="M-3,-34 L-26,-4 L-3,-2 Z" fill="#E2E2E2" /><path d="M-2,-46 L14,-42 L-2,-38 Z" fill="#D3141E" /></g>,
  steam: (c) => <g><path d="M-44,8 L44,8 L34,26 L-38,26 Z" fill={c} /><rect x={-26} y={-6} width={46} height={14} fill="#3A3A3A" />
    <rect x={-14} y={-30} width={9} height={24} fill="#2A2A2A" /><rect x={4} y={-30} width={9} height={24} fill="#2A2A2A" />
    <circle cx={-6} cy={-40} r={8} fill="#9A9A9A" opacity={0.8} /><circle cx={6} cy={-46} r={6} fill="#BBB" opacity={0.7} /></g>,
  fire: () => <g><path d="M0,40 C-26,36 -30,10 -16,-6 C-14,6 -8,10 -4,8 C-10,-14 0,-30 10,-42 C10,-24 30,-12 28,12 C26,32 14,40 0,40 Z" fill="#FF7A1A" />
    <path d="M0,40 C-12,36 -14,22 -6,12 C-4,20 2,22 4,18 C2,8 8,0 12,-6 C14,10 20,18 16,28 C13,36 7,40 0,40 Z" fill="#FFD24A" /></g>,
  battle: () => <g>{[1, -1].map((m) => <g key={m} transform={`rotate(${m * 45})`}><path d="M-4,-36 L4,-36 L4,14 L-4,14 Z" fill="#ECECEC" /><path d="M-4,-36 L0,-42 L4,-36 Z" fill="#ECECEC" />
    <rect x={-13} y={14} width={26} height={5} fill={C2.gold} /><rect x={-3} y={19} width={6} height={13} fill="#8A5A2A" /></g>)}</g>,
  crown: () => <g><path d="M-34,24 L-34,-14 L-18,2 L0,-26 L18,2 L34,-14 L34,24 Z" fill="#F2C230" stroke="#8A6418" strokeWidth={3} />
    {[-22, 0, 22].map((x) => <circle key={x} cx={x} cy={14} r={4} fill="#C21818" />)}</g>,
  scroll: () => <g><rect x={-30} y={-26} width={60} height={52} rx={4} fill="#E8D6A8" /><rect x={-36} y={-30} width={10} height={60} rx={5} fill="#C9AE70" />
    <rect x={26} y={-30} width={10} height={60} rx={5} fill="#C9AE70" />{[-14, -4, 6, 16].map((y) => <rect key={y} x={-20} y={y - 2} width={40} height={3} fill="#7A6236" />)}</g>,
  rail: (c) => <g><rect x={-40} y={-18} width={48} height={30} rx={3} fill={c} /><rect x={8} y={-30} width={28} height={42} rx={3} fill={c} /><rect x={-34} y={-34} width={10} height={16} fill={c} />
    <rect x={14} y={-24} width={16} height={12} fill="#9FD3FF" />{[-28, -8, 22].map((x) => <circle key={x} cx={x} cy={20} r={9} fill="#2A2A2A" stroke={c} strokeWidth={3} />)}
    <rect x={-46} y={30} width={92} height={4} fill={c} /></g>,
  anchor: (c) => <g fill="none" stroke={c} strokeWidth={7} strokeLinecap="round"><circle cy={-30} r={8} /><line x1={0} y1={-22} x2={0} y2={34} /><line x1={-16} y1={-10} x2={16} y2={-10} />
    <path d="M-32,10 C-30,30 -12,36 0,34 C12,36 30,30 32,10" /></g>,
  people: (c) => <g fill={c}>{[-24, 0, 24].map((x, i) => <g key={x} transform={`translate(${x},${i === 1 ? -6 : 4})`}><circle cy={-18} r={10} /><path d="M-15,30 L-13,0 C-12,-6 12,-6 13,0 L15,30 Z" /></g>)}</g>,
  bread: () => <g><ellipse cx={0} cy={6} rx={38} ry={22} fill="#C98A3A" stroke="#6B4318" strokeWidth={3} />{[-18, 0, 18].map((x) => <path key={x} d={`M${x - 6},-6 L${x + 6},12`} stroke="#6B4318" strokeWidth={4} />)}</g>,
  rifle: (c) => <g transform="rotate(-35)"><rect x={-44} y={-4} width={70} height={7} fill={c} /><path d="M-44,-4 L-58,10 L-50,14 L-36,3 Z" fill="#8A5A2A" />
    <rect x={26} y={-6} width={22} height={3} fill="#DDD" /><rect x={-10} y={3} width={6} height={10} fill={c} /></g>,
  money: () => <g><rect x={-40} y={-22} width={80} height={44} rx={5} fill="#3E8E4A" stroke="#1E4A24" strokeWidth={3} /><circle r={13} fill="#7BC283" />
    <text y={9} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1E4A24" fontFamily={FONT}>$</text></g>,
  chain: (c) => <g fill="none" stroke={c} strokeWidth={7}><rect x={-44} y={-12} width={30} height={24} rx={12} /><rect x={-20} y={-12} width={30} height={24} rx={12} />
    <path d="M14,-12 L22,-12 C30,-12 30,12 22,12 L14,12" /><path d="M30,-20 L40,-30 M34,0 L46,0 M30,20 L40,30" stroke="#F2C230" strokeWidth={5} /></g>,
  yurt: (c) => <g><path d="M-38,30 L-38,4 Q-38,-6 -30,-10 L0,-30 L30,-10 Q38,-6 38,4 L38,30 Z" fill={c} /><path d="M-38,4 L38,4" stroke="#9E2A2A" strokeWidth={4} />
    <rect x={-9} y={10} width={18} height={20} fill="#3A2A1A" /><path d="M-30,-10 L30,-10" stroke="#9E2A2A" strokeWidth={3} /></g>,
  horse: (c) => <g><path d="M-34,34 L-28,6 C-34,-2 -30,-14 -20,-18 L-14,-32 L-6,-24 C6,-24 14,-18 18,-10 L28,-2 L22,4 L12,0 C8,6 4,14 6,34 Z" fill={c} />
    <circle cx={-2} cy={-44} r={7} fill={c} /><path d="M-8,-36 L4,-36 L6,-20 L-10,-18 Z" fill={c} /></g>,
  skull: () => <g><path d="M-26,4 C-30,-26 30,-26 26,4 L20,14 L20,26 L-20,26 L-20,14 Z" fill="#EDEDED" /><circle cx={-11} cy={-2} r={7} fill="#111" /><circle cx={11} cy={-2} r={7} fill="#111" /></g>,
  wire: (c) => <g><rect x={-3} y={-40} width={6} height={74} fill="#8A5A2A" /><rect x={-26} y={-32} width={52} height={5} fill="#8A5A2A" />
    <path d="M-48,-26 Q-24,-14 0,-26 Q24,-14 48,-26" fill="none" stroke={c} strokeWidth={3} /><path d="M-10,0 L4,-12 L0,0 L12,-4 L-6,14 L-2,2 Z" fill="#FFD24A" /></g>,
  sea: () => <g fill="none" stroke="#5FC3FF" strokeWidth={6} strokeLinecap="round">{[-16, 0, 16].map((y) => <path key={y} d={`M-38,${y} Q-28,${y - 10} -18,${y} T2,${y} T22,${y} T42,${y}`} />)}</g>,
  shield: (c) => <path d="M0,-38 L32,-26 L30,6 C28,24 14,34 0,40 C-14,34 -28,24 -30,6 L-32,-26 Z" fill={c} stroke="#F2C230" strokeWidth={4} />,
  fort: (c) => <g fill={c}><rect x={-38} y={-6} width={76} height={36} />{[-38, -20, -2, 16, 32].map((x) => <rect key={x} x={x} y={-18} width={8} height={12} />)}
    <rect x={-10} y={-34} width={20} height={28} /><path d="M-10,-34 L0,-46 L10,-34 Z" /><rect x={-7} y={10} width={14} height={20} fill="#1A1A1A" /></g>,
  cannon: (c) => <g><rect x={-30} y={-12} width={62} height={16} rx={7} fill={c} transform="rotate(-14)" /><circle cx={-8} cy={16} r={14} fill="none" stroke="#8A5A2A" strokeWidth={5} />
    <circle cx={34} cy={-30} r={6} fill="#999" opacity={0.7} /></g>,
  fleet: (c) => <g transform="scale(0.62)">{[[-38, 8], [30, 0], [0, -30]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><path d="M-34,6 L34,6 L24,22 L-26,22 Z" fill={c} />
    <rect x={-2} y={-30} width={4} height={36} fill="#2A2A2A" /><path d="M3,-28 L24,-2 L3,0 Z" fill="#F4F4F4" /></g>)}</g>,
  question: () => <text y={24} textAnchor="middle" fontSize={70} fontWeight={900} fill="#F2C230" fontFamily={FONT}>?</text>,
  hourglass: (c) => <g><path d="M-24,-36 L24,-36 L24,-30 C24,-12 6,-6 6,0 C6,6 24,12 24,30 L24,36 L-24,36 L-24,30 C-24,12 -6,6 -6,0 C-6,-6 -24,-12 -24,-30 Z" fill="none" stroke={c} strokeWidth={5} />
    <path d="M-14,26 L14,26 L4,14 L-4,14 Z" fill="#F2C230" /></g>,
  palace: (c) => <g fill={c}><rect x={-40} y={0} width={80} height={30} /><rect x={-12} y={-20} width={24} height={20} /><path d="M-14,-20 C-14,-40 14,-40 14,-20 Z" />
    <rect x={-1.5} y={-50} width={3} height={12} />{[-32, -20, 14, 26].map((x) => <rect key={x} x={x} y={8} width={6} height={14} fill="#1A1A1A" />)}</g>,
  snow: (c) => <g stroke={c} strokeWidth={5} strokeLinecap="round">{[0, 60, 120].map((r) => <g key={r} transform={`rotate(${r})`}><line x1={0} y1={-38} x2={0} y2={38} />
    <path d="M-9,-28 L0,-20 L9,-28 M-9,28 L0,20 L9,28" fill="none" /></g>)}</g>,
  eagle: (c) => <g fill={c}><path d="M0,-12 C-10,-30 -30,-36 -44,-28 C-34,-22 -30,-12 -24,-4 C-30,0 -34,6 -36,14 C-24,10 -12,8 -6,12 L0,36 L6,12 C12,8 24,10 36,14 C34,6 30,0 24,-4 C30,-12 34,-22 44,-28 C30,-36 10,-30 0,-12 Z" />
    <circle cx={-6} cy={-22} r={6} /><circle cx={6} cy={-22} r={6} /></g>,
  pen: (c) => <g><path d="M-30,30 L-24,14 L18,-28 C22,-32 30,-24 26,-20 L-16,22 Z" fill={c} /><path d="M-30,30 L-24,14 L-16,22 Z" fill="#2A2A2A" /></g>,
  tank: (c) => <g><rect x={-40} y={2} width={80} height={20} rx={10} fill="#2A2A2A" />{[-28, -14, 0, 14, 28].map((x) => <circle key={x} cx={x} cy={12} r={6} fill="#777" />)}
    <path d="M-34,2 L-28,-12 L28,-12 L34,2 Z" fill={c} /><rect x={-14} y={-26} width={28} height={16} rx={4} fill={c} /><rect x={12} y={-22} width={34} height={6} fill={c} /></g>,
  star: () => <path d="M0,-40 L11,-12 L40,-12 L17,6 L26,36 L0,18 L-26,36 L-17,6 L-40,-12 L-11,-12 Z" fill="#D3141E" stroke="#F2C230" strokeWidth={3} />,
  cross: () => <g><path d="M-8,-38 L8,-38 L8,-8 L38,-8 L38,8 L8,8 L8,38 L-8,38 L-8,8 L-38,8 L-38,-8 L-8,-8 Z" fill="#fff" />
    <path d="M-4,-34 L4,-34 L4,-4 L34,-4 L34,4 L4,4 L4,34 L-4,34 L-4,4 L-34,4 L-34,-4 L-4,-4 Z" fill="#111" /></g>,
  factory: (c) => <g fill={c}><path d="M-40,34 L-40,-6 L-18,6 L-18,-6 L4,6 L4,-6 L26,6 L26,-34 L38,-34 L38,34 Z" />{[-30, -8, 14].map((x) => <rect key={x} x={x} y={14} width={10} height={10} fill="#F2C230" />)}</g>,
  plane: (c) => <g fill={c}><path d="M-6,-40 C-2,-46 2,-46 6,-40 L6,-6 L42,10 L42,18 L6,10 L4,30 L16,38 L16,42 L0,38 L-16,42 L-16,38 L-4,30 L-6,10 L-42,18 L-42,10 L-6,-6 Z" /></g>,
  soldier: (c) => <g fill={c}><path d="M-16,-30 C-16,-46 16,-46 16,-30 L20,-28 L-20,-28 Z" /><circle cy={-20} r={10} /><path d="M-16,-8 L16,-8 L20,24 L10,24 L8,42 L-8,42 L-10,24 L-20,24 Z" />
    <rect x={18} y={-30} width={4} height={50} fill="#4A3418" /></g>,
  // NATO-style map unit symbols (neutral, no national insignia): infantry = box with X, armour = box with track oval
  unit: (c) => <g><rect x={-40} y={-27} width={80} height={54} rx={3} fill={c} stroke="#fff" strokeWidth={4} /><path d="M-40,-27 L40,27 M40,-27 L-40,27" stroke="#fff" strokeWidth={3} opacity={0.9} /></g>,
  armor: (c) => <g><rect x={-38} y={-24} width={76} height={48} fill={c} stroke="#fff" strokeWidth={5} /><rect x={-24} y={-12} width={48} height={24} rx={12} fill="none" stroke="#fff" strokeWidth={5} /></g>,
  radar: (c) => <g><rect x={-3} y={-6} width={6} height={40} fill={c} /><path d="M-24,34 L24,34" stroke={c} strokeWidth={6} /><path d="M-30,-30 C-20,0 20,0 30,-30" fill="none" stroke={c} strokeWidth={6} />
    <circle cx={0} cy={-14} r={4} fill={c} />{[16, 26].map((r) => <path key={r} d={`M${r * 0.7},${-38 - r * 0.2} A${r},${r} 0 0 1 ${r * 1.2},${-22 - r * 0.4}`} fill="none" stroke="#7FD4FF" strokeWidth={4} />)}</g>,
  oil: () => <g><path d="M0,-40 C10,-22 26,-4 26,12 C26,28 14,38 0,38 C-14,38 -26,28 -26,12 C-26,-4 -10,-22 0,-40 Z" fill="#1C1C1C" stroke="#F2C230" strokeWidth={3} />
    <path d="M-12,14 C-12,22 -6,28 2,28" fill="none" stroke="#777" strokeWidth={4} strokeLinecap="round" /></g>,
  sub: (c) => <g><path d="M-44,10 C-44,-2 -34,-6 -20,-6 L30,-6 C40,-6 46,2 46,10 C46,16 40,20 30,20 L-34,20 C-40,20 -44,16 -44,10 Z" fill={c} />
    <rect x={-6} y={-24} width={18} height={20} rx={3} fill={c} /><rect x={4} y={-36} width={3} height={14} fill={c} /><path d="M-48,20 L48,20" stroke="#5FC3FF" strokeWidth={3} /></g>,
  ballot: () => <g><rect x={-32} y={-4} width={64} height={40} rx={3} fill="#E8E8E8" stroke="#333" strokeWidth={3} /><rect x={-16} y={-4} width={32} height={5} fill="#333" />
    <rect x={-12} y={-38} width={24} height={34} fill="#fff" stroke="#333" strokeWidth={3} /><path d="M-6,-22 L-1,-16 L8,-30" fill="none" stroke="#C21818" strokeWidth={4} /></g>,
  candle: () => <g><rect x={-10} y={-8} width={20} height={44} rx={3} fill="#EFE6D2" /><path d="M0,-12 C-8,-20 -6,-30 0,-40 C6,-30 8,-20 0,-12 Z" fill="#FFB43A" />
    <path d="M0,-16 C-3,-20 -2,-25 0,-30 C2,-25 3,-20 0,-16 Z" fill="#FFF0B0" /></g>,
  flag: (c) => <g><rect x={-30} y={-40} width={4} height={80} fill="#8A5A2A" /><path d="M-26,-38 C-6,-46 10,-30 34,-38 L34,-4 C10,4 -6,-12 -26,-4 Z" fill={c} /></g>,
  tanker: (c) => <g><path d="M-46,4 L46,4 L38,24 L-40,24 Z" fill={c} /><rect x={-40} y={-4} width={56} height={8} fill="#2E2E2E" />
    {[-32, -18, -4, 10].map((x) => <rect key={x} x={x} y={-9} width={10} height={6} rx={2} fill="#9A9A9A" />)}<rect x={22} y={-22} width={16} height={26} fill="#EEE" /><rect x={30} y={-30} width={5} height={10} fill="#C21818" /></g>,
  barrel: (c) => <g><rect x={-26} y={-36} width={52} height={72} rx={9} fill={c} stroke="#111" strokeWidth={3} />{[-18, 18].map((y) => <rect key={y} x={-27} y={y - 3} width={54} height={6} fill="#111" opacity={0.55} />)}
    <ellipse cx={0} cy={-34} rx={22} ry={5} fill="#000" opacity={0.25} /></g>,
  pipe: (c) => <g><rect x={-46} y={-10} width={92} height={20} rx={4} fill={c} stroke="#222" strokeWidth={3} />{[-24, 0, 24].map((x) => <rect key={x} x={x - 3} y={-14} width={6} height={28} rx={2} fill="#333" />)}<rect x={-30} y={10} width={6} height={22} fill="#555" /><rect x={24} y={10} width={6} height={22} fill="#555" /></g>,
  coal: () => <g><path d="M-36,28 L-30,0 L-12,-10 L4,-4 L18,-16 L34,-4 L38,28 Z" fill="#232323" stroke="#555" strokeWidth={3} /><path d="M-18,-2 L-8,-8 M10,-8 L20,-12" stroke="#777" strokeWidth={3} />
    <path d="M-6,-24 C-14,-32 -10,-40 -4,-46 C-2,-38 6,-36 4,-26 Z" fill="#888" opacity={0.7} /></g>,
  ev: (c) => <g><path d="M-42,14 L-36,-6 C-34,-12 -28,-16 -22,-16 L18,-16 C26,-16 30,-12 34,-6 L42,6 L42,20 L-42,20 Z" fill={c} /><rect x={-28} y={-10} width={22} height={12} rx={2} fill="#9FD3FF" /><rect x={-2} y={-10} width={22} height={12} rx={2} fill="#9FD3FF" />
    {[-24, 24].map((x) => <circle key={x} cx={x} cy={22} r={9} fill="#222" stroke="#DDD" strokeWidth={3} />)}<path d="M2,-40 L-8,-24 L0,-24 L-4,-10 L10,-30 L2,-30 Z" fill="#F2C230" /></g>,
  bank: (c) => <g fill={c}><path d="M-42,-18 L0,-42 L42,-18 Z" />{[-30, -12, 6, 24].map((x) => <rect key={x} x={x} y={-12} width={8} height={36} />)}<rect x={-44} y={26} width={88} height={8} /></g>,
  dollar: () => <g><rect x={-44} y={-24} width={88} height={48} rx={5} fill="#3E8E4A" stroke="#1E4A24" strokeWidth={3} /><circle r={16} fill="#7BC283" /><text y={11} textAnchor="middle" fontSize={30} fontWeight={900} fill="#1E4A24" fontFamily={FONT}>$</text></g>,
  yuan: () => <g><rect x={-44} y={-24} width={88} height={48} rx={5} fill="#C0392B" stroke="#6B1A12" strokeWidth={3} /><circle r={16} fill="#F28B7E" /><text y={11} textAnchor="middle" fontSize={30} fontWeight={900} fill="#6B1A12" fontFamily={FONT}>¥</text></g>,
  satellite: (c) => <g><rect x={-10} y={-10} width={20} height={20} fill={c} /><rect x={-46} y={-8} width={30} height={16} fill="#3B6FD8" stroke="#DDE" strokeWidth={2} /><rect x={16} y={-8} width={30} height={16} fill="#3B6FD8" stroke="#DDE" strokeWidth={2} />
    <path d="M0,10 L0,22" stroke={c} strokeWidth={4} /><path d="M-10,30 C-4,22 4,22 10,30" fill="none" stroke={c} strokeWidth={4} /></g>,
  tankfarm: (c) => <g>{[[-22, -14], [22, -14], [-22, 22], [22, 22]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={17} fill="#DADADA" stroke="#333" strokeWidth={3} /><circle cx={x} cy={y} r={12} fill={c} opacity={0.5} /></g>)}</g>,
  lock: (c) => <g><path d="M-18,-6 L-18,-20 C-18,-42 18,-42 18,-20 L18,-6" fill="none" stroke={c} strokeWidth={8} /><rect x={-28} y={-8} width={56} height={44} rx={6} fill={c} /><circle cy={12} r={6} fill="#222" /></g>,
  bulb: (c) => <g><path d="M0,-42 C-24,-42 -32,-22 -26,-6 C-22,4 -14,10 -12,22 L12,22 C14,10 22,4 26,-6 C32,-22 24,-42 0,-42 Z" fill={c} /><rect x={-12} y={24} width={24} height={14} rx={3} fill="#888" /></g>,
  globe: (c) => <g fill="none" stroke={c} strokeWidth={5}><circle r={38} /><ellipse rx={16} ry={38} /><path d="M-38,0 L38,0 M-32,-20 L32,-20 M-32,20 L32,20" /></g>,
  news: () => <g><rect x={-38} y={-32} width={76} height={64} rx={4} fill="#F2F2F2" stroke="#333" strokeWidth={3} /><rect x={-30} y={-24} width={60} height={12} fill="#222" />{[-4, 8, 20].map((y) => <rect key={y} x={-30} y={y} width={60} height={5} fill="#777" />)}</g>,
  train: (c) => <g><rect x={-36} y={-34} width={72} height={58} rx={12} fill={c} /><rect x={-28} y={-26} width={56} height={22} rx={4} fill="#9FD3FF" />{[-18, 18].map((x) => <circle key={x} cx={x} cy={12} r={6} fill="#F2C230" />)}
    <path d="M-26,24 L-36,40 M26,24 L36,40" stroke="#888" strokeWidth={5} /></g>,
  fuel: (c) => <g><rect x={-28} y={-36} width={40} height={72} rx={5} fill={c} /><rect x={-20} y={-28} width={24} height={18} fill="#EEE" /><path d="M12,-20 L26,-10 L26,20 C26,28 34,28 34,20 L34,-4" fill="none" stroke={c} strokeWidth={5} /></g>,
  plastic: (c) => <g><path d="M-14,-40 L14,-40 L14,-30 C26,-24 28,-12 28,0 L28,34 C28,40 -28,40 -28,34 L-28,0 C-28,-12 -26,-24 -14,-30 Z" fill={c} opacity={0.85} stroke="#fff" strokeWidth={3} /></g>,
  wind: (c) => <g><rect x={-3} y={-10} width={6} height={50} fill={c} />{[0, 120, 240].map((r) => <path key={r} d="M0,-10 L-6,-46 L6,-46 Z" fill={c} transform={`rotate(${r} 0 -10)`} />)}</g>,
  eye: (c) => <g><path d="M-44,0 C-24,-30 24,-30 44,0 C24,30 -24,30 -44,0 Z" fill="#EEE" stroke={c} strokeWidth={4} /><circle r={14} fill={c} /><circle r={6} fill="#111" /></g>,
  switch: (c) => <g><rect x={-40} y={-20} width={80} height={40} rx={20} fill={c} /><circle cx={18} r={16} fill="#fff" /></g>,
  hand: (c) => <g fill={c}><path d="M-40,6 L-10,-14 L10,-6 L40,-14 L40,10 L14,30 L-14,24 L-40,20 Z" /><path d="M-10,-14 L6,4 L-4,10" fill="none" stroke="#222" strokeWidth={3} /></g>,
  box: (c) => <g><path d="M-36,-14 L0,-32 L36,-14 L36,26 L0,44 L-36,26 Z" fill={c} /><path d="M-36,-14 L0,4 L36,-14 M0,4 L0,44" stroke="#222" strokeWidth={3} fill="none" /></g>,
};

export const Icon: React.FC<{ x?: number; y?: number; g: Glyph; size: number; k?: number; label?: string; color?: string; disc?: boolean; inline?: boolean }> = ({ x = 0, y = 0, g, size, k = 1, label, color = "#F0F0F0", disc = true, inline }) => {
  const svg = (
    <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible", display: "block", filter: inline ? undefined : "drop-shadow(0 3px 6px rgba(0,0,0,0.6))" }}>
      {disc && !inline && <circle r={47} fill="rgba(16,16,16,0.85)" stroke="#fff" strokeWidth={3.5} />}
      <g transform={inline ? "scale(0.95)" : "scale(0.72)"}>{G[g](color)}</g>
    </svg>
  );
  if (inline) return svg;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, opacity: Math.min(1, k * 1.5) }}>
      {svg}
      {label && <div style={{ position: "absolute", left: "50%", top: size + 2, transform: "translateX(-50%)", background: "rgba(246,246,246,0.95)", color: "#151515", fontFamily: FONT,
        fontWeight: 800, fontSize: 17, padding: "1px 8px", borderRadius: 3, whiteSpace: "nowrap" }}>{label}</div>}
    </div>
  );
};
