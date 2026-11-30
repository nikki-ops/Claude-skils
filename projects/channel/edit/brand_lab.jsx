import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
OUTFIT.labguy = { body: "#5ED5C6", shade: "#3AA89A", hat: null };
OUTFIT.rose = { body: "#B84A6A", shade: "#8A3450", hat: null };
const P = (d, o = {}) => <path d={d} x={0} y={0} {...o} />;
const circ = (cx, cy, rx, ry = rx) => { const k = 0.5523, ox = rx * k, oy = ry * k; return `M${cx} ${cy - ry} C${cx + ox} ${cy - ry} ${cx + rx} ${cy - oy} ${cx + rx} ${cy} C${cx + rx} ${cy + oy} ${cx + ox} ${cy + ry} ${cx} ${cy + ry} C${cx - ox} ${cy + ry} ${cx - rx} ${cy + oy} ${cx - rx} ${cy} C${cx - rx} ${cy - oy} ${cx - ox} ${cy - ry} ${cx} ${cy - ry} Z`; };
const HAIR = [P("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const GOGGLES = [P("M150 130 C200 110 400 110 450 130", { stroke: { width: 22, color: "#2F5FA8", cap: "round" } }), P(circ(240, 118, 48, 40), { fill: "#9FE4FF", stroke: { width: 10, color: INK } }), P(circ(360, 118, 48, 40), { fill: "#9FE4FF", stroke: { width: 10, color: INK } }), P("M222 100 L246 92 M342 100 L366 92", { stroke: { width: 8, color: "#FFFFFF", cap: "round" } })];
const COAT = [P("M200 430 L300 560 L400 430", { stroke: { width: 10, color: INK, cap: "round" } }), P("M175 450 L160 700 L250 700 L270 520 Z M425 450 L440 700 L350 700 L330 520 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } })];
const SCARF = [P("M140 175 C130 10 470 10 460 175 C430 120 170 120 140 175 Z", { fill: "#E8C14A", stroke: { width: 8, color: INK } }), ...[0, 1, 2, 3].map((i) => P(circ(210 + i * 60, 70 + (i % 2) * 20, 11, 11), { fill: "#D21E34" }))];
const APRON = [P("M220 470 L380 470 L400 690 L200 690 Z", { fill: "#F2F2EE", stroke: { width: 6, color: INK } })];
const TEA = [<rect x={280} y={260} width={70} height={70} radius={14} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P("M350 275 C378 278 378 312 350 315", { stroke: { width: 7, color: INK } })];
export function Bulb({ x, y, s = 1 }) {
  return <frame x={x} y={y} width={200} height={260} layout="none" origin="center" animate={[{ property: "scale", from: s, to: s, at: 0, duration: 0.02 }]}>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = -Math.PI + i / 6 * Math.PI; return P(`M${100 + Math.cos(a) * 95} ${95 + Math.sin(a) * 95} L${100 + Math.cos(a) * 130} ${95 + Math.sin(a) * 130}`, { stroke: { width: 12, color: "#FFE45C", cap: "round" } }); })}
    {P("M100 15 C150 15 180 50 180 92 C180 130 150 150 140 175 L60 175 C50 150 20 130 20 92 C20 50 50 15 100 15 Z", { fill: "#FFE45C", stroke: { width: 10, color: INK } })}
    {P("M70 70 C80 50 100 45 115 48", { stroke: { width: 10, color: "#FFFFFF", cap: "round" } })}
    <rect x={62} y={178} width={76} height={50} radius={8} fill="#A8A8B0" strokeColor={INK} strokeWidth={8} />{P("M64 195 L136 195 M64 212 L136 212", { stroke: { width: 6, color: INK } })}</frame>;
}
const Bolt = (x, y, s = 1) => P(`M${x} ${y} L${x - 40 * s} ${y + 90 * s} L${x + 5 * s} ${y + 90 * s} L${x - 25 * s} ${y + 180 * s} L${x + 60 * s} ${y + 60 * s} L${x + 15 * s} ${y + 60 * s} L${x + 45 * s} ${y} Z`, { fill: "#FFE45C", stroke: { width: 9, color: INK, join: "round" } });
export const avatar = [
  <Toon env="skin" x={110} y={250} s={1.15} o="labguy" dur={2} face={{ eyes: "smug", brows: "smug", mouth: "smirk" }} hold={[...COAT, ...HAIR, ...GOGGLES]} />,
  <Bulb x={545} y={70} s={0.85} />,
];
export const banner = [
  <Bulb x={590} y={420} s={0.6} />, Bolt(1990, 470, 0.9),
  <Toon env="skin" x={60} y={260} s={0.75} o="labguy" dur={2} face={{ eyes: "smug", brows: "smug", mouth: "smirk" }} arms={{ r: ["up"] }} hold={[...COAT, ...HAIR, ...GOGGLES]} />,
  <Toon env="skin" x={2060} y={330} s={0.7} o="rose" dur={2} face={{ eyes: "smug", brows: "flat", mouth: "smirk", glasses: true }} hold={[...APRON, ...SCARF]} handR={TEA} />,
];
