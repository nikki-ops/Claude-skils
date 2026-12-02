// «Пакет с плесенью» — 24.4 s, Dipper. Three.js set: scenes3.js (office + kitchen fridge x≈40).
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

OUTFIT.lyoha2 = { body: "#6AB8EE", shade: "#3A88C0", hat: null };
OUTFIT.stas = { body: "#F4F2EE", shade: "#C8C4B8", hat: null, tie: "#2F5FA8" };
OUTFIT.boss = { body: "#3A3A4A", shade: "#26262E", hat: null, tie: "#D21E34" };
OUTFIT.gena = { body: "#B79AEA", shade: "#8A6CC4", hat: null };
const HAIR_M = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const SLICK = [P_("M150 150 C140 40 300 0 450 80 C430 60 380 60 340 70 C300 60 220 70 150 150 Z", { fill: "#3A2A1A", stroke: { width: 8, color: INK } })];
const BALD = [P_("M140 210 C120 170 150 140 170 150 M460 210 C480 170 450 140 430 150", { stroke: { width: 16, color: "#5A4A3A", cap: "round" } })];
const LYO = MK("lyoha2", 1.72, HAIR_L, { eyes: "smug", brows: "up", mouth: "smirk" });
const STAS = MK("stas", 1.76, SLICK, { eyes: "smug", brows: "smug", mouth: "smirk" });
const BOSS = MK("boss", 1.8, BALD, { eyes: "smug", brows: "angry", mouth: "flat", stache: true });
const OFF = EXTRA.map((_, i) => MK("ex" + i, 1.58 + (i % 3) * 0.08, i % 2 ? HAIR_M : [], { eyes: "open", brows: "up", mouth: "flat", glasses: i % 3 === 2 }));
const H_BAG = [P_("M240 220 L360 220 L372 350 L228 350 Z", { fill: "#F6F2EA", stroke: { width: 7, color: INK, join: "round" } }), P_("M240 220 L250 200 L350 200 L360 220", { fill: "#E8E2D0", stroke: { width: 6, color: INK } }),
  ...[[262, 250, 14], [320, 262, 18], [290, 305, 12], [345, 320, 10], [255, 325, 9], [300, 240, 8]].map(([x, y, r], i) => P_(circ(x, y, r, r * 0.85), { fill: ["#6AA83A", "#3F7A2A", "#9AC84A"][i % 3] }))];
const H_SAND = [P_("M230 300 C230 260 370 260 370 300 Z", { fill: "#E8B87A", stroke: { width: 7, color: INK } }), <rect x={226} y={300} width={148} height={16} fill="#7AD83A" strokeColor={INK} strokeWidth={5} />, <rect x={226} y={316} width={148} height={14} fill="#F2E6C8" strokeColor={INK} strokeWidth={5} />, P_("M230 330 L370 330 C370 350 230 350 230 330 Z", { fill: "#E8B87A", stroke: { width: 7, color: INK } })];
const EARS = [[212, 440], [140, 400], [130, 300], [170, 250]], MOUTH = [[212, 440], [150, 400], [170, 330], [235, 320]];
const Puffs = (c, P, t, a = 1, col = "#4A4A4A") => { const p = proj(c, P[0], P[1], P[2]); return Array.from({ length: 9 }, (_, i) => { const u = (t * 1.2 + i / 9) % 1, r = 30 + u * 110; return P_(circ(p.px + Math.sin(i * 2.4) * 120 * u, p.py - u * 420, r, r * 0.85), { fill: col, opacity: a * 0.85 * (1 - u) }); }); };
const Shake = (t, a = 8) => ({ s: 1.02, x: Math.sin(t * 70) * a, y: Math.cos(t * 55) * a * 0.6 });
const Tears = (c, P, H, t) => { const st = stand(c, P[0], P[1] || 0, P[2], H); return [250, 350].flatMap((ex, k) => { const [x, y] = toS(st, ex, 270); return [0, 1, 2].map((i) => { const u = (t * 1.6 + i / 3) % 1, dx = (k ? 1 : -1) * (40 + u * 160) * st.s * 2; return P_(circ(x + dx, y + u * 260 * st.s * 2, 14 * st.s * 2 + 4, 20 * st.s * 2 + 5), { fill: "#6AC8FF", stroke: { width: 4, color: INK }, opacity: 1 - u * 0.3 }); }); }); };
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
export const CAP_Y = 1730;
const A = { P1: 0, P2: 3.26, P3: 6.33, P4: 8.2, P5: 10.19, P6: 11.94, P7: 14.71, P8: 15.29, P9: 16.99, P10: 19.24, P11: 20.66, P12: 23.19 };
export const T = 24.448;
const KIT = (t, k = 0) => look([40.3 + k * 0.1, 1.55, 1.3 - t * 0.06], [39.3, 1.2, -2.4], 56);
const LP = [39.95, 0, -1.6], SP_ = [40.0, 0, -1.5];
export const C = {
  P1: (t) => ({ ...KIT(t), fridge: 1, nobag: 1 }),
  P2: (t) => ({ ...look([40.6, 1.5, 1.1 - t * 0.05], [39.6, 1.2, -2.2], 54), fridge: key([[1.6, 1], [2.6, 0.2]], t), nobag: t < 2.0 ? 1 : 0 }),
  P3: (t) => ({ ...look([18.6, 1.5, 2.6 - t * 0.06], [18.2, 1.25, -1.0], 54) }),
  P5: (t) => ({ ...KIT(t, 1), fridge: 1 }),
  P6: (t) => ({ ...KIT(t), fridge: key([[0.3, 0], [0.9, 1]], t), nobag: t > 1.6 ? 1 : 0 }),
  P7: (t) => ({ ...look([40.7, 1.5, 1.3], [39.95, 1.3, -1.5], 50), fridge: 1, nobag: 1 }),
  P10: (t) => ({ ...look([20.3, 1.3, 1.0 - t * 0.04], [19.8, 1.0, -1.9], 52) }),
  P11: (t) => ({ ...look([42.4, 1.7, 2.4 - t * 0.1], [39.6, 1.0, -1.8], 60), fridge: 1 }),
};
const queue = (c, t) => Array.from({ length: 6 }, (_, i) => { const u = (t * 0.35 + i / 6) % 1; return [[43.6 - u * 4.4, 0, -1.2 + (i % 2) * 0.5], i]; }).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => OFF[i](c, p, { flip: true, handR: H_BAG, face: { eyes: "smug", brows: "up", mouth: "smirk" }, pose: mix(walk(t + i * 0.3, 1, 0.6), { r: HOLD }) }));
export const SHOTS = [
  // 0.00 hook: Lyokha opens the fridge — his lunch is gone again
  { name: "P1", at: A.P1, scene: "office", p: C.P1, cam: (t) => ({ s: key([[0, 1.0], [3.2, 1.07]], t), x: 0, y: 0 }),
    mid: (t) => [LYO(C.P1(t), LP, { face: t < 0.6 ? { eyes: "open", brows: "up", mouth: "smirk", look: [-1, 0] } : { eyes: "shock", brows: "angry", mouth: "teeth", look: [-1, 0] }, pose: mix(idle(t, 1), { r: t < 0.6 ? REACH : UPA, l: t < 0.6 ? HIPS : UPA }) })],
    top: (t) => [<Label x={190} y={180} w={700} size={52} text={"ОБЕД УКРАЛИ: " + Math.min(5, 1 + Math.floor(t * 1.6)) + " РАЗ"} bg="#FFE45C" s={1} rot={-3} />, <Boom x={140} y={1380} text="ОПЯТЬ?!" s={pop(t, 0.6, 9)} col="#FF5A4A" rot={-4} size={130} w={800} />] },
  // 3.26 he brings a weird bag with painted mould and puts it in
  { name: "P2", at: A.P2, scene: "office", p: C.P2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [LYO(C.P2(t), [40.05, 0, -1.4], { handR: t < 2.0 ? H_BAG : [], face: { eyes: "smug", brows: "up", mouth: "smirk", look: [t < 1.3 ? 1 : -1, 0] }, pose: mix(idle(t, 2), { r: t < 1.3 ? SHOW : t < 2.0 ? REACH : HIPS, l: HIPS }) })],
    top: (t) => [<Label x={140} y={180} w={800} size={52} text="ПАКЕТ С ПЛЕСЕНЬЮ" bg="#9AC84A" s={pop(t, 0.6, 9)} rot={-3} />] },
  // 6.33 manager Stas laughs across the office
  { name: "P3", at: A.P3, scene: "office", p: C.P3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.P3(t); return [LYO(c, [17.5, 0, -1.1], { handR: H_BAG, face: { eyes: "smug", brows: "flat", mouth: "flat", look: [1, 0] }, pose: mix(idle(t, 2), { r: HOLD, l: HIPS }) }), STAS(c, [19.0, 0, -0.8], { flip: true, face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: laughPose(t, 1) })]; },
    top: (t) => [<Label x={190} y={180} w={700} size={58} text="МЕНЕДЖЕР СТАС" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={200} y={1380} text="ХА-ХА-ХА!" s={pop(t, 0.8, 9)} col="#FFE45C" rot={4} size={110} w={700} />] },
  // 8.20 «Ты серьёзно? Это же рисунок!»
  { name: "P4", at: A.P4, scene: "office", p: (t) => C.P3(t + 1.9), enter: "cut", cam: () => ({ s: 1.08, x: 0, y: 0 }),
    mid: (t) => { const c = C.P3(t + 1.9); return [LYO(c, [17.5, 0, -1.1], { handR: H_BAG, face: { eyes: "smug", brows: "flat", mouth: "flat", look: [1, 0] }, pose: mix(idle(t, 2), { r: HOLD, l: HIPS }) }), STAS(c, [19.0, 0, -0.8], { flip: true, face: { eyes: "smug", brows: "up", mouth: "talk", talk: [[0, 1.8]], look: [-1, 0] }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, REACH], [0.3, SHOW], [0.6, REACH]]), l: HIPS }) })]; },
    top: (t) => [<Boom x={90} y={1380} text="ЭТО ЖЕ РИСУНОК!" s={pop(t, 0.95, 9)} col="#FFFFFF" rot={-3} size={84} w={900} />] },
  // 10.19 a whole week nobody touches it — colleagues look in and recoil
  { name: "P5", at: A.P5, scene: "office", p: C.P5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.P5(t), k = Math.min(2, Math.floor(t / 0.6)); return [OFF[k * 2](c, [40.0, 0, -1.5], { face: { eyes: "shock", brows: "angry", mouth: "teeth", look: [-1, 0] }, pose: mix(idle(t, k), { r: UPA, l: MOUTH, lean: 10 }) })]; },
    top: (t) => [<Label x={290} y={180} w={500} size={60} text={"ДЕНЬ " + Math.min(7, 1 + Math.floor(t * 3.6))} bg="#FFFFFF" s={1} rot={-3} />, <Boom x={240} y={1380} text="ФУ!" s={pop(t % 0.6, 0.05, 9)} col="#9AC84A" rot={5} size={130} w={600} />] },
  // 11.94 Friday: Stas sneaks to the fridge — «Плесень ненастоящая»
  { name: "P6", at: A.P6, scene: "office", p: C.P6, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [STAS(C.P6(t), along(t, 0, 0.6, [41.2, 0, -1.2], SP_), { handR: t > 1.6 ? H_BAG : [], face: t > 1.3 ? { eyes: "smug", brows: "smug", mouth: "talk", talk: [[1.3, 2.4]] } : { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: t < 0.6 ? mix(walk(t, 0.6, 0.4), { r: MOUTH, l: HIPS, bob: -10 }) : mix(idle(t, 1), { r: t < 1.6 ? REACH : SHOW, l: HIPS }) })],
    top: (t) => [<Label x={290} y={180} w={500} size={60} text="ПЯТНИЦА" bg="#FFE45C" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={90} y={1380} text="«ПЛЕСЕНЬ НЕНАСТОЯЩАЯ»" s={pop(t, 1.35, 9)} col="#9AC84A" rot={-3} size={66} w={900} />] },
  // 14.71 he bites
  { name: "P7", at: A.P7, scene: "office", p: C.P7, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [STAS(C.P7(t), SP_, { handR: H_SAND, face: { eyes: "happy", brows: "up", mouth: "o" }, pose: mix(idle(t, 1), { r: MOUTH, l: HIPS }) })],
    top: (t) => [<Boom x={240} y={1380} text="ХРУМ!" s={pop(t, 0.2, 9)} col="#FFFFFF" rot={5} size={120} w={600} />] },
  // 15.29 the mould really was fake — he chews smugly
  { name: "P8", at: A.P8, scene: "office", p: (t) => C.P7(t + 0.6), enter: "cut", cam: () => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => [STAS(C.P7(t + 0.6), SP_, { handR: H_SAND, face: { eyes: "smug", brows: "smug", mouth: "talk", talk: [[0, 1.7]] }, pose: mix(idle(t, 1), { r: SHOW, l: armSeq(t, [[0, HIPS], [0.6, CHEER]]) }) })],
    top: (t) => [<Label x={190} y={180} w={700} size={60} text="НЕНАСТОЯЩАЯ ✓" bg="#FFFFFF" s={pop(t, 0.3, 9)} rot={-3} />] },
  // 16.99 but the wasabi instead of butter was real
  { name: "P9", at: A.P9, scene: "office", p: (t) => C.P7(t + 2.3), enter: "cut", cam: (t) => (t > 0.5 ? Shake(t, 10) : { s: 1.04, x: 0, y: 0 }),
    mid: (t) => { const c = C.P7(t + 2.3), hot = cl((t - 0.4) / 0.8); return [...(t > 0.9 ? Puffs(c, [SP_[0], 1.95, SP_[2]], t, 0.9, "#FFFFFF") : []), STAS(c, SP_, { handR: H_SAND, tint: hot > 0.5 ? "#FF7A5A" : null, face: t < 0.4 ? { eyes: "smug", brows: "smug", mouth: "talk", talk: [[0, 0.4]] } : { eyes: "shock", brows: "up", mouth: "teeth", sweat: true }, pose: mix(idle(t, 1), t < 0.4 ? { r: SHOW, l: HIPS } : { r: HOLD, l: MOUTH, bob: Math.sin(t * 50) * 6 }) })]; },
    top: (t) => [<Label x={140} y={180} w={800} size={54} text="ВАСАБИ ВМЕСТО МАСЛА" bg="#7AD83A" s={pop(t, 0.3, 9)} rot={-3} />, <Boom x={240} y={1380} text="АААА!" s={pop(t, 1.1, 9)} col="#FF5A4A" rot={4} size={130} w={600} />] },
  // 19.24 Stas cries until lunch
  { name: "P10", at: A.P10, scene: "office", p: C.P10, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.P10(t), P = [19.8, 0, -1.75]; return [STAS(c, P, { sit: true, tint: "#FFA08A", face: { eyes: "squint", brows: "sad", mouth: "teeth" }, pose: { r: MOUTH, l: HOLD, bob: Math.sin(t * 30) * 4 } }), ...Tears(c, P, 1.76, t)]; },
    top: (t) => [<Label x={290} y={180} w={500} size={64} text={"10:" + String(Math.floor(key([[0, 0], [1.4, 59]], t))).padStart(2, "0")} bg="#FFFFFF" s={1} rot={-3} />] },
  // 20.66 next day: the whole office walks in with mould bags
  { name: "P11", at: A.P11, scene: "office", p: C.P11, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => queue(C.P11(t), t),
    top: (t) => [<Label x={110} y={180} w={860} size={56} text="НА СЛЕДУЮЩИЙ ДЕНЬ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />] },
  // 23.19 Stas too — sheepishly holding his own mould bag
  { name: "P12", at: A.P12, scene: "office", p: (t) => C.P7(t + 3), enter: "cut", cam: () => ({ s: 1.06, x: 0, y: 0 }),
    mid: (t) => [STAS(C.P7(t + 3), SP_, { handR: H_BAG, face: { eyes: "open", brows: "sad", mouth: "smirk", look: [-1, 1] }, pose: mix(idle(t, 1), { r: SHOW, l: armLoop(t, [[0, MOUTH], [0.3, [[212, 440], [160, 380], [150, 300], [180, 240]]], [0.6, MOUTH]]) }) })],
    top: (t) => [<Boom x={160} y={1380} text="СТАС — ТОЖЕ" s={pop(t, 0.1, 9)} col="#9AC84A" rot={-3} size={96} w={760} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
