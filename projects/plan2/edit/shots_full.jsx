// «План выживания #2: Чеснок» — 27 s, Dipper. Three.js set: scenes3.js (yard + nose scanner, stink, garlic cart).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.lyoha = { body: "#F29A3A", shade: "#C8722A", hat: null };
OUTFIT.zina = { body: "#B84A6A", shade: "#8A3450", hat: null };
OUTFIT.zorg = { body: "#5A3A8A", shade: "#3A2468", hat: null };
OUTFIT.emp = { body: "#D8B03A", shade: "#A8862A", hat: null };
const EXTRA = [["#E86A7A", "#B84A5A", null], ["#6AB8EE", "#3A88C0", "cap"], ["#B79AEA", "#8A6CC4", null], ["#F2C14E", "#C8962A", null], ["#5ED5C6", "#3AA89A", "beret"], ["#E8C0D0", "#C090A8", null], ["#8FD06A", "#5FA048", null], ["#9AA0A8", "#6A7078", "cap"]];
EXTRA.forEach(([b, s, h], i) => (OUTFIT["ex" + i] = { body: b, shade: s, hat: h }));
const lerp = (a, b, u) => a + (b - a) * u, cl = (u) => (u < 0 ? 0 : u > 1 ? 1 : u), ease = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const key = (kf, t) => { if (t <= kf[0][0]) return kf[0][1]; for (let i = 0; i < kf.length - 1; i++) { const [a, va] = kf[i], [b, vb] = kf[i + 1]; if (t < b) return lerp(va, vb, ease((t - a) / (b - a))); } return kf[kf.length - 1][1]; };
const pop = (t, t0, len = 0.6) => (t < t0 || t > t0 + len ? 0 : t < t0 + 0.08 ? (t - t0) / 0.08 * 1.25 : t < t0 + 0.16 ? lerp(1.25, 1.0, (t - t0 - 0.08) / 0.08) : 1);
const circ = (cx, cy, rx, ry = rx) => { const k = 0.5523, ox = rx * k, oy = ry * k; return `M${cx} ${cy - ry} C${cx + ox} ${cy - ry} ${cx + rx} ${cy - oy} ${cx + rx} ${cy} C${cx + rx} ${cy + oy} ${cx + ox} ${cy + ry} ${cx} ${cy + ry} C${cx - ox} ${cy + ry} ${cx - rx} ${cy + oy} ${cx - rx} ${cy} C${cx - rx} ${cy - oy} ${cx - ox} ${cy - ry} ${cx} ${cy - ry} Z`; };
const P_ = (d, o = {}) => <path d={d} x={0} y={0} {...o} />;
const S = (s, r = 0) => [{ property: "scale", from: s, to: s, at: 0, duration: 0.02 }, { property: "rotation", from: r, to: r, at: 0, duration: 0.02 }];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const proj = (c, X, Y, Z) => { const ro = [c.cx, c.cy, c.cz], ww = nrm(sub([c.tx, c.ty, c.tz], ro)), uu = nrm(crs(ww, [0, 1, 0])), vv = crs(uu, ww), d = sub([X, Y, Z], ro), z = dot(d, ww), f = 1 / Math.tan((c.fov ?? 50) * Math.PI / 360);
  return { px: 540 + dot(d, uu) / z * f * 960, py: 960 - dot(d, vv) / z * f * 960, z, f }; };
const stand = (c, X, Y, Z, H = 1.7) => { const p = proj(c, X, Y, Z), s = H * p.f * 960 / (p.z * 985); return { x: p.px - 300, y: p.py - 500 - 485 * s, s }; };
const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

function Boom({ x, y, text, s = 1, rot = -8, col = "#FFD34A", size = 110, w = 640 }) {
  if (s <= 0.01) return null;
  return <frame x={x} y={y} width={w} height={size * 1.8} layout="none" origin="center" animate={S(s, rot)}>
    <text x={6} y={10} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color="#1E1418">{text}</text>
    <text x={0} y={0} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color={col} strokeColor="#1E1418" strokeWidth={6}>{text}</text></frame>;
}
function Label({ x, y, text, s = 1, w = 520, bg = "#FFFFFF", fg = "#1E1418", size = 56, rot = 0 }) {
  if (s <= 0.01) return null;
  return <frame x={x} y={y} width={w} height={size * 1.7} layout="none" origin="center" animate={S(s, rot)}>
    <rect x={8} y={10} width={w} height={size * 1.6} radius={18} fill="#1E1418" /><rect x={0} y={0} width={w} height={size * 1.6} radius={18} fill={bg} strokeColor="#1E1418" strokeWidth={7} />
    <text x={0} y={size * 0.28} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color={fg}>{text}</text></frame>;
}
const Flash = ({ a, col = "#E6F4FF" }) => (a > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={col} opacity={a} /> : null);
// zig-zag lightning bolt between two screen points, re-randomised every 2 frames
const Bolt = ({ a, b, t, seed = 0, w = 10, col = "#FFE45C" }) => { const n = 6, f = Math.floor(t * 15) + seed * 13; let d = `M${a[0]} ${a[1]}`;
  for (let i = 1; i < n; i++) { const u = i / n, nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny) || 1, o = (rnd(f + i) - 0.5) * 70; d += ` L${lerp(a[0], b[0], u) + nx / l * o} ${lerp(a[1], b[1], u) + ny / l * o}`; }
  d += ` L${b[0]} ${b[1]}`; return [P_(d, { stroke: { width: w + 10, color: "#1E1418", cap: "round", join: "round" } }), P_(d, { stroke: { width: w, color: col, cap: "round", join: "round" } })]; };
// bolts around a toon placed with stand(): local head/body points -> screen
const toS = (st, lx, ly) => [st.x + 300 + (lx - 300) * st.s, st.y + 500 + (ly - 500) * st.s];
const Sparks = (st, t, seed = 0) => [0, 1, 2].map((i) => { const a = (rnd(Math.floor(t * 15) + i * 7 + seed) * 6.28), r = 330 + 60 * rnd(i + seed); return Bolt({ a: toS(st, 300 + Math.cos(a) * 230, 260 + Math.sin(a) * 230), b: toS(st, 300 + Math.cos(a) * r, 260 + Math.sin(a) * r), t, seed: seed + i, w: 9 }); });

// ---- looks & props ----
const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]];
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], SHOW = [[212, 440], [170, 520], [225, 545], [280, 530]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]];
const HUG = [[212, 440], [210, 480], [250, 490], [290, 470]], CARRY = [[212, 440], [170, 380], [190, 300], [240, 260]], CHEER = [[212, 440], [140, 360], [130, 250], [150, 150]];
const ANT = [P_("M230 120 C210 40 190 20 170 0 M370 120 C390 40 410 20 430 0", { stroke: { width: 10, color: INK, cap: "round" } }), P_(circ(170, 0, 22, 22), { fill: "#FFE45C", stroke: { width: 6, color: INK } }), P_(circ(430, 0, 22, 22), { fill: "#FFE45C", stroke: { width: 6, color: INK } })];
const CROWN = [P_("M170 90 L200 -20 L250 60 L300 -40 L350 60 L400 -20 L430 90 Z", { fill: "#F2C14E", stroke: { width: 8, color: INK, join: "round" } }), ...[200, 300, 400].map((x) => P_(circ(x, x === 300 ? -40 : -20, 14, 14), { fill: "#D21E34", stroke: { width: 4, color: INK } }))];
const VEST = [P_("M180 450 L420 450 L430 600 L170 600 Z", { fill: "#F2C14E", stroke: { width: 6, color: INK } }), P_("M175 520 L425 520", { stroke: { width: 14, color: "#E8E8E8" } })];
const HAIR_L = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#8A5A30", stroke: { width: 8, color: INK } })];
const SCARF = [P_("M140 175 C130 10 470 10 460 175 C430 120 170 120 140 175 Z", { fill: "#E8C14A", stroke: { width: 8, color: INK } }), ...[0, 1, 2, 3].map((i) => P_(circ(210 + i * 60, 70 + (i % 2) * 20, 11, 11), { fill: "#D21E34" }))];
const APRON = [P_("M220 470 L380 470 L400 690 L200 690 Z", { fill: "#F2F2EE", stroke: { width: 6, color: INK } })];
const FROST = [P_("M150 140 C200 100 260 120 300 100 C340 120 400 100 450 140", { stroke: { width: 14, color: "#FFFFFF", cap: "round" } }), P_("M200 300 L210 330 M390 300 L380 330", { stroke: { width: 6, color: "#FFFFFF", cap: "round" } })];
const H_SCAN = [<rect x={260} y={250} width={120} height={80} radius={14} fill="#2A2A36" strokeColor={INK} strokeWidth={6} />, <rect x={272} y={262} width={96} height={56} radius={8} fill="#FF7A2A" />, P_("M380 290 L470 250", { stroke: { width: 10, color: "#9AA0A8", cap: "round" } })];
const H_BOX = [<rect x={240} y={220} width={160} height={120} radius={8} fill="#C98E52" strokeColor={INK} strokeWidth={6} />];
const H_THERMOS = [<rect x={270} y={230} width={60} height={130} radius={14} fill="#D21E34" strokeColor={INK} strokeWidth={6} />];
const H_PEL = [<rect x={250} y={250} width={110} height={80} radius={8} fill="#FFFFFF" strokeColor={INK} strokeWidth={5} />, <rect x={250} y={250} width={110} height={26} fill="#2F5FA8" />];
const H_MOP = [P_("M200 300 L620 300", { stroke: { width: 16, color: "#B07A40", cap: "round" } }), <rect x={600} y={240} width={40} height={120} radius={8} fill="#F2E6C8" strokeColor={INK} strokeWidth={6} />];
const H_COMM = [<rect x={270} y={250} width={60} height={100} radius={10} fill="#2A2A36" />, P_("M300 250 L300 200", { stroke: { width: 6, color: "#9AA0A8" } }), P_(circ(300, 196, 8, 8), { fill: "#FF5A4A" })];
const GREEN = "#8FE08A", ICE = "#CFE8F8";
const MK = (o, H, hold, base, tint = null) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || tint} face={{ ...base, ...opt.face }} hold={opt.hold || (typeof hold === "function" ? hold(opt) : hold)} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const LYOHA = MK("lyoha", 1.72, (o) => [...VEST, ...HAIR_L, ...(o.frost ? FROST : [])], { eyes: "smug", brows: "up", mouth: "smirk" });
const ZINA = MK("zina", 1.5, (o) => [...APRON, ...SCARF, ...(o.frost ? FROST : [])], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true });
const ZORG = MK("zorg", 1.55, ANT, { eyes: "smug", brows: "angry", mouth: "grin" }, GREEN);
const EMP = MK("emp", 2.6, [...ANT, ...CROWN], { eyes: "open", brows: "angry", mouth: "flat" }, GREEN);
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.55 + (i % 3) * 0.1, (o) => (o.frost ? FROST : []), { eyes: "open", brows: "up", mouth: "o" }));
function Cat({ c, P, t, s0 = 1 }) { const p = proj(c, P[0], P[1] || 0, P[2]), s = 0.35 * p.f * 960 / p.z / 200 * s0;
  return <frame x={p.px - 100} y={p.py - 200} width={200} height={200} layout="none" origin="bottom" animate={S(s)}>{P_(circ(100, 140, 70, 50), { fill: "#F2A040", stroke: { width: 7, color: INK } })}{P_(circ(60, 90, 40, 36), { fill: "#F2A040", stroke: { width: 7, color: INK } })}
    {P_("M30 70 L28 30 L52 58 M70 56 L92 30 L90 70", { fill: "#F2A040", stroke: { width: 6, color: INK, join: "round" } })}{P_("M20 64 C40 20 90 20 100 64 Z", { fill: "#D21E34", stroke: { width: 5, color: INK } })}{P_(circ(48, 88, 5, 7), { fill: INK })}{P_(circ(76, 88, 5, 7), { fill: INK })}{P_("M170 130 C200 120 210 80 190 60", { stroke: { width: 12, color: INK, cap: "round" } })}</frame>; }
// thermal-camera overlay: dark blue wash + warm blobs at given world points
const Thermal = (c, pts = [], label = "ТЕПЛОВИЗОР") => [<rect x={0} y={0} width={1080} height={1920} fill="#0A1A5A" opacity={0.72} />, ...pts.map((P) => { const p = proj(c, P[0], (P[1] || 0) + 0.9, P[2]), r = Math.max(30, 0.6 * p.f * 960 / p.z); return [P_(circ(p.px, p.py, r * 1.4, r * 2.2), { fill: "#FF3A1A", opacity: 0.55 }), P_(circ(p.px, p.py, r * 0.9, r * 1.5), { fill: "#FFB21A", opacity: 0.85 }), P_(circ(p.px, p.py - r * 0.3, r * 0.45, r * 0.7), { fill: "#FFF6B0" })]; }).flat(),
  <rect x={40} y={40} width={1000} height={1840} radius={30} fill="none" strokeColor="#8AFFB0" strokeWidth={6} opacity={0.7} />, <Label x={340} y={420} w={400} size={40} text={label} bg="#8AFFB0" s={1} rot={0} />];

OUTFIT.ded = { body: "#6A7A5A", shade: "#4A5A3A", hat: null };
OUTFIT.petya = { body: "#F4F2EE", shade: "#C8C4B8", hat: null };
const PANAMA = [P_("M150 120 C150 10 450 10 450 120 Z", { fill: "#6A6A72", stroke: { width: 8, color: INK } }), P_("M420 112 L545 124 L430 136 Z", { fill: "#55555C", stroke: { width: 6, color: INK } })];
const BEARD = [P_("M200 300 C210 420 390 420 400 300 C370 360 230 360 200 300 Z", { fill: "#F4F2EE", stroke: { width: 6, color: INK } })];
const DED = MK("ded", 1.65, [...PANAMA, ...BEARD], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true });
const MASK = [P_(circ(250, 250, 46, 40), { fill: "#CFE8F8", stroke: { width: 9, color: INK } }), P_(circ(350, 250, 46, 40), { fill: "#CFE8F8", stroke: { width: 9, color: INK } }), P_("M160 230 L204 240 M396 240 L440 230", { stroke: { width: 12, color: "#3A3A42" } }),
  P_("M240 300 C240 280 360 280 360 300 L350 380 C340 400 260 400 250 380 Z", { fill: "#5A6A5A", stroke: { width: 8, color: INK } }), P_(circ(300, 420, 38, 34), { fill: "#3A4A3A", stroke: { width: 8, color: INK } }), P_("M280 410 L320 410 M280 430 L320 430", { stroke: { width: 5, color: "#9AA0A8" } })];
const CRACK = [P_("M225 225 L250 250 L238 270 M330 228 L352 252 L372 240", { stroke: { width: 5, color: INK } })];
const H_GARLIC = [<frame x={0} y={0} width={600} height={600} layout="none" origin="center" animate={S(1.7)}>{[P_("M300 215 C285 230 290 240 300 245", { stroke: { width: 8, color: "#C8C0A8", cap: "round" } }), P_("M260 300 C250 250 280 240 300 240 C320 240 350 250 340 300 C335 330 265 330 260 300 Z", { fill: "#FFFFFF", stroke: { width: 9, color: INK } }), P_("M300 245 L300 322 M280 250 C270 280 275 310 285 322 M320 250 C330 280 325 310 315 322", { stroke: { width: 6, color: "#B07AD8" } })]}</frame>];
const H_SOCK = (t) => [P_("M280 170 L325 170 L325 290 C325 330 380 320 390 345 C395 370 350 380 300 360 C280 350 280 330 280 300 Z", { fill: "#E8E2D0", stroke: { width: 8, color: INK, join: "round" } }), P_("M280 195 L325 195 M280 215 L325 215", { stroke: { width: 8, color: "#D21E34" } }), P_(circ(352, 352, 14, 10), { fill: "#B8A880" }),
  ...[0, 1, 2].map((i) => P_(`M${250 + i * 50} 150 C${235 + i * 50} ${120 - (t * 120 % 40)} ${275 + i * 50} ${90 - (t * 120 % 40)} ${255 + i * 50} ${50 - (t * 120 % 40)}`, { stroke: { width: 9, color: "#9AD83A", cap: "round" } }))];
const H_EARSCAN = [<rect x={250} y={240} width={120} height={100} radius={14} fill="#2A2A36" strokeColor={INK} strokeWidth={6} />, <rect x={262} y={252} width={96} height={60} radius={8} fill="#FFB21A" />, P_("M330 240 C300 120 470 60 500 160 C520 230 460 250 450 300 C440 340 400 330 400 300", { fill: "#F2A0A8", stroke: { width: 8, color: INK } }), P_("M420 140 C470 150 470 210 430 230", { stroke: { width: 6, color: "#C86A78" } })];
const H_TAPE = [<rect x={240} y={260} width={140} height={60} radius={10} fill="#C8B888" strokeColor={INK} strokeWidth={5} />];
const ALIENS = [0, 1].map((i) => MK("zorg", 1.45 + i * 0.12, ANT, { eyes: "open", brows: "angry", mouth: "teeth" }, GREEN));
const Stinks = (n, t, seed = 0) => Array.from({ length: n }, (_, i) => { const u = (t * 0.6 + rnd(i + seed)) % 1, x = 60 + rnd(i * 3 + seed) * 960, y = 1700 - u * 1500; return P_(`M${x} ${y} C${x - 30} ${y - 40} ${x + 30} ${y - 80} ${x} ${y - 120}`, { stroke: { width: 12, color: "#9AD83A", cap: "round" }, opacity: Math.sin(u * Math.PI) * 0.8 }); });
const Puffs = (c, P, t, a = 1, col = "#4A4A4A") => { const p = proj(c, P[0], P[1], P[2]); return Array.from({ length: 9 }, (_, i) => { const u = (t * 1.2 + i / 9) % 1, r = 40 + u * 150; return P_(circ(p.px + Math.sin(i * 2.4) * 120 * u, p.py - u * 520, r, r * 0.85), { fill: col, opacity: a * 0.85 * (1 - u) }); }); };
const Shake = (t, a = 8) => ({ s: 1.02, x: Math.sin(t * 70) * a, y: Math.cos(t * 55) * a * 0.6 });
const A = { G1: 0, G2: 2.34, G3: 4.09, G4: 7.22, G5: 8.69, G6: 10.41, G7: 13.07, G8: 14.69, G9: 16.48, G10: 18.25, G11: 19.84, G12: 21.94, G13: 23.93, G14: 25.57, G15: 26.78 };
export const T = 26.98;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const DEDP = [-2.5, 0, -2.3], ZP = [0, 0, 0.2];
const AL = [[-0.6, 0, -1.0], [0.3, 0, -1.5]];
const RUN = Array.from({ length: 7 }, (_, i) => [-9 + i * 2.6, 0, -1.6 + (i % 3) * 1.6]);
const QUEUE = Array.from({ length: 6 }, (_, i) => i);
const EAT = [[-4.2, 0, 0.4], [-2.8, 0, 1.6], [-0.8, 0, 0.8], [1.2, 0, 1.8], [2.8, 0, 0.2], [-1.8, 0, -0.6], [4.4, 0, 1.2]];
const N = { nose: 1, spin: 0 };
export const C = {
  G1: (t) => ({ ...look([-1.0, 2.0, 9.0 - t * 0.2], [-0.5, 4.2, -2.0], 64), ufo: [0, key([[0, 13], [2.2, 8.2]], t), -2.2, 1.5], ...N, sniff: 1 }),
  G2: (t) => ({ ...look([-4.6, 1.0, 3.0 - t * 0.08], [-6.0, 2.4, -1.2], 58), ufo: [-6.6, 5.4, -1.4, 0.9], ...N, sniff: 1, beam: 0.25 }),
  G3: (t) => ({ ...look([0.7, 1.5, 3.8 - t * 0.06], [0.0, 1.5, 0.0], 54), ufo: [1.2, 8.5, -6, 1.3], ...N }),
  G5: (t) => ({ ...look([0.9, 1.5, -1.2 - t * 0.05], [0, 1.25, -4.3], 52) }),
  G6: (t) => ({ ...look([1.3, 1.7, 3.0 - t * 0.06], [1.0, 1.1, -2.2], 56), cart: 1 }),
  G7: (t) => ({ ...look([0, 2.2, 8.5 - t * 0.2], [0, 3.4, -3], 62), stink: key([[0, 0.3], [1.0, 1]], t), green: 1, cart: 1 }),
  G8: (t) => ({ ...look([0.0, 6.4, 7.0], [0, 9.6, -2], 50), ufo: [0, 10, -2, 1.4], ...N, sniff: t < 0.6 ? 1 : 0, smoke: key([[0.5, 0], [0.8, 1]], t), stink: 1, green: 1 }),
  G9: (t) => ({ ...look([0.7, 1.4, 3.6], [0.0, 1.1, 0.0], 56), stink: 1, green: 1 }),
  G10: (t) => ({ ...look([0.0, 1.5, 3.4 - t * 0.05], [-0.1, 1.2, -1.2], 56), stink: 1, green: 1 }),
  G11: (t) => ({ ...look([-1.7, 1.4, 1.5], [-1.7, 1.0, -2.0], 62), stink: 1, green: 1 }),
  G12: (t) => ({ ...look([-1.8, 1.0, 4.6], [-1.6, 4.0, -2.5], 72), ufo: [-0.8, key([[0.2, 8.5], [1.2, 12.5], [1.9, 30]], t), -3, 1.4], ...N, smoke: 1, green: t < 1.5 ? 1 : 0, stink: key([[0, 1], [1.8, 0]], t) }),
  G13: (t) => ({ ...look([0.6, 1.55, 2.6], [0.0, 1.45, 0.2], 50), ufo: [1.0, 8.5, -6, 1.3], ...N, smoke: 1 }),
};
export const SHOTS = [
  // 0.00 hook: saucer with a giant sniffing nose drops over the yard, people scatter
  { name: "G1", at: A.G1, scene: "yard", p: C.G1, cam: (t) => ({ s: key([[0, 1.0], [2.3, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.G1(t); return RUN.map((p, i) => [[p[0] + ((t * 3 + i * 1.3) % 6) * (i % 2 ? 1 : -1), 0, p[2]], i]).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => EXT[i % EXT.length](c, p, { flip: !(i % 2), face: { eyes: "shock", brows: "up", mouth: "o" }, pose: mix(walk(t + i * 0.4, 2.2, 1), { r: UPA, l: UPA }) })); },
    top: (t) => [<Label x={190} y={170} w={700} size={52} text="ПЛАН ВЫЖИВАНИЯ #2" bg="#FFE45C" s={1} rot={-3} />, <Boom x={560} y={600} text="НЮХ!" s={Math.floor(t * 5) % 2 ? 1 : 0} col="#F2A0A8" rot={8} size={90} w={420} />] },
  // 2.34 now it searched by smell — the nose finds a guy hiding next to a car
  { name: "G2", at: A.G2, scene: "yard", p: C.G2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [EXT[1](C.G2(t), [-6.0, 0, -0.1], { flip: true, face: { eyes: "shock", brows: "up", mouth: "o", sweat: true, look: [-1, -1] }, pose: mix(crouch(0.6), { r: HUG, l: HUG, bob: Math.sin(t * 50) * 4 }) })],
    top: (t) => [<Label x={240} y={190} w={600} size={56} text="ИЩЕТ ПО ЗАПАХУ" bg="#F2A0A8" s={pop(t, 0.1, 9)} rot={-3} />, <Boom x={140} y={1420} text="НЮХ-НЮХ…" s={pop(t, 0.9, 9)} col="#FFFFFF" rot={4} size={80} w={800} />] },
  // 4.09 Zorg mocks: «Морозилка не поможет, земляне!»
  { name: "G3", at: A.G3, scene: "yard", p: C.G3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [ZORG(C.G3(t), ZP, { handR: H_SCAN, face: { eyes: "smug", brows: "angry", mouth: "talk", talk: [[0.9, 2.45]] }, pose: mix(idle(t, 1), { r: SHOW, l: gesture(t, 2, ["point", "up", "point"]) }) })],
    top: (t) => [<Label x={190} y={190} w={700} size={56} text="КОМАНДИР ЗОРГ" bg="#8FE08A" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={90} y={1380} text="МОРОЗИЛКА НЕ ПОМОЖЕТ!" s={pop(t, 0.95, 9)} col="#9FE4FF" rot={-3} size={66} w={900} />] },
  // 7.22 «Я чую вас за километр!» — he laughs
  { name: "G4", at: A.G4, scene: "yard", p: (t) => C.G3(t + 3), enter: "cut", cam: () => ({ s: 1.1, x: 0, y: 0 }),
    mid: (t) => [ZORG(C.G3(t + 3), ZP, { handR: H_SCAN, face: t < 1.0 ? { eyes: "smug", brows: "angry", mouth: "talk", talk: [[0, 1.0]] } : { eyes: "happy", brows: "up", mouth: "grin" }, pose: t < 1.0 ? mix(idle(t, 1), { r: SHOW, l: armSeq(t, [[0, HIPS], [0.2, [[212, 440], [150, 400], [150, 330], [200, 290]]]]) }) : laughPose(t, 1) })],
    top: (t) => [<Boom x={140} y={1380} text="ЧУЮ ЗА 1 КМ!" s={pop(t, 0.05, 9)} col="#8FE08A" rot={-4} size={96} w={800} />] },
  // 8.69 but granny Zina had a plan — she steps out holding a garlic bulb
  { name: "G5", at: A.G5, scene: "yard", p: C.G5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [ZINA(C.G5(t), along(t, 0, 0.7, [0, 0, -4.7], [0, 0, -4.0]), { handR: H_GARLIC, face: { eyes: "smug", brows: "flat", mouth: "smirk", glasses: true }, pose: mix(idle(t, 2), { r: armSeq(t, [[0, HOLD], [0.6, SHOW]]), l: HIPS }) })],
    top: (t) => [<Label x={190} y={190} w={700} size={56} text="БАБУШКА ЗИНА" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />] },
  // 10.41 she hands every neighbour three bulbs from her cart
  { name: "G6", at: A.G6, scene: "yard", p: C.G6, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.G6(t); return [ZINA(c, [0.3, 0, -1.1], { face: { eyes: "smug", brows: "flat", mouth: "talk", talk: [[0, 2.6]], glasses: true }, handR: H_GARLIC, pose: mix(idle(t, 2), { r: armLoop(t, [[0, HOLD], [0.35, REACH], [0.7, HOLD]]), l: HIPS }) }),
      ...QUEUE.map((i) => { const x = 4.6 - ((t * 1.6 + i * 1.5) % 9), got = x < 0.3; return [[x, 0, -2.4], i, got]; }).sort((a, b) => a[0][2] - b[0][2]).map(([p, i, got]) => EXT[(i + 2) % EXT.length](c, p, { flip: true, handR: got ? H_GARLIC : [], face: got ? { eyes: "open", brows: "up", mouth: "o" } : { eyes: "open", brows: "flat", mouth: "flat" }, pose: mix(walk(t + i, 1, 0.6), { r: got ? SHOW : DOWN }) }))]; },
    top: (t) => [<Label x={290} y={190} w={500} size={64} text="×3 ГОЛОВКИ" bg="#F6F2E6" s={pop(t, 1.4, 9)} rot={-3} />] },
  // 13.07 the city ate garlic for three days — green fog rises over the block
  { name: "G7", at: A.G7, scene: "yard", p: C.G7, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.G7(t); return EAT.map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => EXT[i % EXT.length](c, p, { flip: p[0] > 0, handR: H_GARLIC, face: { eyes: "squint", brows: "flat", mouth: "talk", talk: [[0, 2]] }, pose: mix(idle(t, i), { r: armLoop(t + i * 0.2, [[0, HOLD], [0.25, SHOW], [0.5, HOLD]]) }) })); },
    top: (t) => [...Stinks(10, t), <Label x={290} y={190} w={500} size={64} text={"ДЕНЬ " + (1 + Math.min(2, Math.floor(t / 0.5)))} bg="#9AD83A" s={1} rot={-3} />] },
  // 14.69 the nose scanner sniffs — and starts smoking
  { name: "G8", at: A.G8, scene: "yard", p: C.G8, enter: "whip", cam: (t) => (t > 0.6 ? Shake(t, 10) : { s: 1.0, x: 0, y: 0 }),
    top: (t) => [...(t > 0.55 ? Puffs(C.G8(t), [0, 10 - 1.95 * 1.4, -2 + 0.9 * 1.4], t, cl((t - 0.55) * 4)) : []), ...Stinks(8, t, 3), <Boom x={160} y={300} text={t < 0.6 ? "НЮХ…" : "КХЕ-КХЕ!"} s={t < 0.6 ? pop(t, 0.05, 9) : pop(t, 0.6, 9)} col={t < 0.6 ? "#F2A0A8" : "#FF7A2A"} rot={-4} size={110} w={760} />] },
  // 16.48 Zorg sniffs — and faints
  { name: "G9", at: A.G9, scene: "yard", p: C.G9, enter: "cut", cam: (t) => (t > 1.2 && t < 1.45 ? Shake(t, 12) : { s: 1.0, x: 0, y: 0 }),
    mid: (t) => [ZORG(C.G9(t), ZP, { face: t < 0.7 ? { eyes: "smug", brows: "up", mouth: "o" } : { eyes: "squint", brows: "sad", mouth: "teeth", sweat: true }, pose: mix(idle(t, 1), { r: t < 0.7 ? [[212, 440], [150, 400], [150, 330], [215, 300]] : UPA, l: t < 0.7 ? HIPS : UPA, lean: key([[0.7, 0], [1.25, -88]], t), bob: key([[0.7, 0], [1.25, 280]], t) }) })],
    top: (t) => [...Stinks(6, t, 5), <Boom x={240} y={1360} text="БУХ!" s={pop(t, 1.25, 9)} col="#FFE45C" rot={6} size={130} w={600} />] },
  // 18.25 the aliens put on gas masks — smug again
  { name: "G10", at: A.G10, scene: "yard", p: C.G10, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.G10(t); return [...AL.map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => ALIENS[i](c, p, { flip: i === 1, face: { eyes: "smug", brows: "angry", mouth: "none" }, hold: MASK, pose: mix(idle(t, i), { r: HUG, l: HUG }) })),
      ZORG(c, [-0.1, 0, -0.2], { face: { eyes: "smug", brows: "angry", mouth: "none" }, hold: [...ANT, ...MASK], pose: mix(idle(t, 3), { r: armSeq(t, [[0, UPA], [0.4, HIPS]]), l: HIPS }) })]; },
    top: (t) => [...Stinks(6, t, 7), <Label x={240} y={190} w={600} size={58} text="ПРОТИВОГАЗЫ" bg="#9AA0A8" fg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />] },
  // 19.84 then grandpa from the 1st floor takes off his socks — the masks crack
  { name: "G11", at: A.G11, scene: "yard", p: C.G11, enter: "whip", cam: (t) => (t > 1.75 ? Shake(t, 9) : { s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.G11(t), off = t > 1.6, bust = t > 1.85; return [DED(c, DEDP, { sit: true, handR: off ? H_SOCK(t) : [], face: off ? { eyes: "smug", brows: "flat", mouth: "smirk", glasses: true, look: [1, 0] } : { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, look: [0.5, 1] }, pose: off ? mix(idle(t, 2), { r: SHOW, l: HOLD }) : mix(idle(t, 2), { r: armLoop(t, [[0, DOWN], [0.3, [[212, 440], [190, 560], [170, 680], [160, 760]]], [0.6, DOWN]]), l: HOLD, lean: 14 }) }),
      ...[[-1.15, 0, -1.5], [-0.6, 0, -2.7]].map((p, i) => ALIENS[i](c, p, { flip: true, face: bust ? { eyes: "shock", brows: "up", mouth: "teeth", sweat: true } : { eyes: "smug", brows: "angry", mouth: "none" }, hold: bust ? CRACK : MASK, pose: mix(idle(t, i), bust ? { r: UPA, l: UPA, bob: Math.sin(t * 40) * 5 } : { r: HUG, l: HUG }) }))]; },
    top: (t) => [<Label x={190} y={190} w={700} size={54} text="ДЕД С 1-ГО ЭТАЖА" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, ...(t > 1.6 ? Stinks(14, t, 9) : []), <Boom x={140} y={1380} text="ХРУСЬ!" s={pop(t, 1.85, 9)} col="#9AD83A" rot={-5} size={120} w={800} />] },
  // 21.94 the ship leaves in twelve seconds; grandpa waves the sock
  { name: "G12", at: A.G12, scene: "yard", p: C.G12, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [...Puffs(C.G12(t), [-0.8, key([[0.2, 8.5], [1.2, 12.5], [1.9, 30]], t) - 2, -3], t, 0.7), DED(C.G12(t), DEDP, { sit: true, handR: H_SOCK(t), face: { eyes: "happy", brows: "flat", mouth: "grin", glasses: true, look: [0.5, -1] }, pose: mix(idle(t, 2), { r: armLoop(t, [[0, CHEER], [0.25, SHOW], [0.5, CHEER]]), l: HOLD }) })],
    top: (t) => [<Label x={290} y={190} w={500} size={92} text={"0:" + String(Math.min(12, Math.floor(key([[0.1, 0], [1.8, 12]], t)))).padStart(2, "0")} bg="#FFFFFF" s={1} rot={-3} />, <Boom x={240} y={600} text="ВЖУХ!" s={pop(t, 0.3, 9)} col="#9AFFD0" rot={6} size={100} w={600} />] },
  // 23.93 Zorg swears to come back (smoke, cracked visor)
  { name: "G13", at: A.G13, scene: "yard", p: C.G13, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [ZORG(C.G13(t), ZP, { face: { eyes: "open", brows: "angry", mouth: "talk", talk: [[0, 1.0]], sweat: true }, hold: [...ANT, ...CRACK], pose: mix(idle(t, 1), { r: armLoop(t, [[0, CHEER], [0.18, UPA], [0.36, CHEER]]), l: HIPS }) })],
    top: (t) => [<Boom x={160} y={1380} text="Я ВЕРНУСЬ!" s={pop(t, 0.1, 9)} col="#FF5A4A" rot={-4} size={110} w={760} />] },
  // 25.57 …with a scanner that listens (giant ear)
  { name: "G14", at: A.G14, scene: "yard", p: (t) => C.G13(t + 1.6), enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [1.2, 1.08]], t), x: 0, y: 0 }),
    mid: (t) => [ZORG(C.G13(t + 1.6), ZP, { handR: H_EARSCAN, face: { eyes: "smug", brows: "angry", mouth: "grin" }, pose: mix(idle(t, 1), { r: SHOW, l: HIPS }) })],
    top: (t) => [<Label x={170} y={190} w={740} size={56} text="ЧАСТЬ 3: ЗВУК" bg="#FFE45C" s={pop(t, 0.2, 9)} rot={2} />] },
  // 26.78 loop to the first frame
  { name: "G15", at: A.G15, scene: "yard", p: () => C.G1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.G1(0); return RUN.map((p, i) => [[p[0] + ((i * 1.3) % 6) * (i % 2 ? 1 : -1), 0, p[2]], i]).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => EXT[i % EXT.length](c, p, { flip: !(i % 2), face: { eyes: "shock", brows: "up", mouth: "o" }, pose: mix(walk(i * 0.4, 2.2, 1), { r: UPA, l: UPA }) })); },
    top: () => [<Label x={190} y={170} w={700} size={52} text="ПЛАН ВЫЖИВАНИЯ #2" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
