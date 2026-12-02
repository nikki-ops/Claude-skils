// «План выживания #3: Перфоратор» — 24.8 s, Dipper. Three.js set: scenes3.js (yard + ear dish, dust, smoke, sign).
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
const H_GARLIC = [P_("M300 215 C285 230 290 240 300 245", { stroke: { width: 8, color: "#C8C0A8", cap: "round" } }), P_("M260 300 C250 250 280 240 300 240 C320 240 350 250 340 300 C335 330 265 330 260 300 Z", { fill: "#F6F2E6", stroke: { width: 7, color: INK } }), P_("M300 245 L300 322 M280 250 C270 280 275 310 285 322 M320 250 C330 280 325 310 315 322", { stroke: { width: 4, color: "#C8B8D8" } })];
const H_SOCK = (t) => [P_("M280 170 L325 170 L325 290 C325 330 380 320 390 345 C395 370 350 380 300 360 C280 350 280 330 280 300 Z", { fill: "#E8E2D0", stroke: { width: 8, color: INK, join: "round" } }), P_("M280 195 L325 195 M280 215 L325 215", { stroke: { width: 8, color: "#D21E34" } }), P_(circ(352, 352, 14, 10), { fill: "#B8A880" }),
  ...[0, 1, 2].map((i) => P_(`M${250 + i * 50} 150 C${235 + i * 50} ${120 - (t * 120 % 40)} ${275 + i * 50} ${90 - (t * 120 % 40)} ${255 + i * 50} ${50 - (t * 120 % 40)}`, { stroke: { width: 9, color: "#9AD83A", cap: "round" } }))];
const H_EARSCAN = [<rect x={250} y={240} width={120} height={100} radius={14} fill="#2A2A36" strokeColor={INK} strokeWidth={6} />, <rect x={262} y={252} width={96} height={60} radius={8} fill="#FFB21A" />, P_("M330 240 C300 120 470 60 500 160 C520 230 460 250 450 300 C440 340 400 330 400 300", { fill: "#F2A0A8", stroke: { width: 8, color: INK } }), P_("M420 140 C470 150 470 210 430 230", { stroke: { width: 6, color: "#C86A78" } })];
const H_TAPE = [<rect x={240} y={260} width={140} height={60} radius={10} fill="#C8B888" strokeColor={INK} strokeWidth={5} />];
const ALIENS = [0, 1].map((i) => MK("zorg", 1.45 + i * 0.12, ANT, { eyes: "open", brows: "angry", mouth: "teeth" }, GREEN));
const Stinks = (n, t, seed = 0) => Array.from({ length: n }, (_, i) => { const u = (t * 0.6 + rnd(i + seed)) % 1, x = 60 + rnd(i * 3 + seed) * 960, y = 1700 - u * 1500; return P_(`M${x} ${y} C${x - 30} ${y - 40} ${x + 30} ${y - 80} ${x} ${y - 120}`, { stroke: { width: 12, color: "#9AD83A", cap: "round" }, opacity: Math.sin(u * Math.PI) * 0.8 }); });
const Puffs = (c, P, t, a = 1, col = "#4A4A4A") => { const p = proj(c, P[0], P[1], P[2]); return Array.from({ length: 9 }, (_, i) => { const u = (t * 1.2 + i / 9) % 1, r = 40 + u * 150; return P_(circ(p.px + Math.sin(i * 2.4) * 120 * u, p.py - u * 520, r, r * 0.85), { fill: col, opacity: a * 0.85 * (1 - u) }); }); };
const Shake = (t, a = 8) => ({ s: 1.02, x: Math.sin(t * 70) * a, y: Math.cos(t * 55) * a * 0.6 });
const MOUST = [P_("M230 330 C260 300 290 320 300 325 C310 320 340 300 370 330 C340 345 310 335 300 335 C290 335 260 345 230 330 Z", { fill: "#5A3A22", stroke: { width: 5, color: INK } })];
const TANK = [P_("M200 440 L250 440 L300 520 L350 440 L400 440 L410 640 L190 640 Z", { fill: "#F8F8F4", stroke: { width: 6, color: INK } }), P_("M190 640 L410 640 L420 700 L180 700 Z", { fill: "#3A5A9A", stroke: { width: 6, color: INK } })];
const PETYA = MK("petya", 1.75, [...TANK, ...MOUST], { eyes: "smug", brows: "flat", mouth: "grin" });
const H_DRILL = (t, on = 0) => [<frame x={0} y={0} width={600} height={600} layout="none" origin="center" animate={S(2.0, on ? Math.sin(t * 90) * 4 : 0)}>{[<rect x={240} y={240} width={150} height={70} radius={18} fill="#FF7A2A" strokeColor={INK} strokeWidth={7} />, <rect x={270} y={300} width={50} height={80} radius={10} fill="#2A2A36" strokeColor={INK} strokeWidth={6} />, <rect x={388} y={262} width={40} height={28} radius={6} fill="#2A2A36" />, P_(`M428 276 L${520 + (on ? Math.sin(t * 120) * 6 : 0)} 276`, { stroke: { width: 12, color: "#9AA0A8", cap: "round" } })]}</frame>];
const Waves = (c, P, t, n = 3, col = "#FFFFFF", amp = 1) => { const p = proj(c, P[0], P[1], P[2]); return Array.from({ length: n }, (_, i) => { const u = (t * 1.5 + i / n) % 1, r = (30 + u * 220) * amp; return P_(`M${p.px + r * 0.5} ${p.py - r * 0.85} C${p.px + r * 1.05} ${p.py - r * 0.4} ${p.px + r * 1.05} ${p.py + r * 0.4} ${p.px + r * 0.5} ${p.py + r * 0.85}`, { stroke: { width: 10, color: col, cap: "round" }, opacity: 1 - u }); }); };
const EARS = [[212, 440], [140, 400], [130, 300], [170, 250]];
const A = { H1: 0, H2: 1.88, H3: 4.83, H4: 7.05, H5: 8.79, H6: 10.46, H7: 12.74, H8: 14.77, H9: 16.5, H10: 18.25, H11: 19.22, H12: 20.59, H13: 22.54, H14: 24.2 };
export const T = 24.835;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const ZP = [0, 0, 0.2], PP = [-2.8, 12.06, -4.3];
const FROZ = [[-1.3, 0, 2.6], [1.7, 0, 2.9], [-4.2, 0, 0.4], [-2.6, 0, 1.6], [-0.6, 0, 0.6], [1.4, 0, 1.6], [2.8, 0, 0.0], [-1.8, 0, -0.8], [4.2, 0, 1.0]];
const BAL = (t) => look([-1.4, 11.2, 0.8 - t * 0.05], [-2.8, 12.7, -4.3], 48);
export const C = {
  H1: (t) => ({ ...look([-0.4, 1.3, 6.4 - t * 0.15], [0.2, 2.2, -1], 64), ufo: [1.0, key([[0, 12], [1.8, 6.6]], t), -3, 1.2], ear: 1 }),
  H2: (t) => ({ ...look([1.4, 1.5, 2.6 - t * 0.05], [0.6, 1.4, -0.6], 54) }),
  H3: (t) => ({ ...look([0.6, 1.55, 2.5 - t * 0.04], [0.0, 1.45, 0.2], 50), ufo: [1.4, 8.5, -6, 1.3], ear: 1 }),
  H4: (t) => ({ ...look([0, 1.8, 7.0 - t * 0.1], [0, 1.9, -1], 60) }),
  H5: (t) => ({ ...look([1.6, 1.4, 1.2], [0.2, 1.1, -3.6], 56) }),
  H6: (t) => ({ ...BAL(t) }),
  H7: (t) => ({ ...look([1.6, 1.5, -1.6], [0.2, 1.3, -4.4], 54) }),
  H8: (t) => ({ ...BAL(t + 2), dust: t > 1.1 ? 1 : 0, dustAt: [PP[0] + 0.6, PP[1] + 1.2, PP[2]] }),
  H9: (t) => ({ ...look([0, 4.5, 14], [0, 8, -6], 62), dust: 1, dustAt: [PP[0], PP[1] + 1.0, PP[2]], ufo: [6, 17, -2, 1.4], ear: 1, earShake: 0.5 }),
  H10: (t) => ({ ...look([6.5, 13.2, 6.0], [0, 14.0, -2], 50), ufo: [0, 17, -2, 1.6], ear: 1, earShake: 1, smoke: key([[0.3, 0], [0.6, 0.5]], t) }),
  H11: (t) => ({ ...look([0.6, 1.55, 2.4], [0.0, 1.45, 0.2], 50), ufo: [1.4, 8.5, -6, 1.3], ear: 1, earShake: 1, smoke: 1 }),
  H13: (t) => ({ ...look([1.4, 1.5, 5.4 - t * 0.1], [2.6, 2.0, 0.6], 56), sign: key([[0, 0.05], [0.4, 1]], t), ufo: [4.6, key([[0.9, 8], [1.6, 30]], t), -3, 1.3], ear: 1, beam: t > 0.6 && t < 1.0 ? 1 : 0 }),
};
const drillBoom = (t, on) => <Boom x={130} y={1380} text={"БРР" + "Р".repeat(1 + Math.floor(t * 6) % 4) + "!"} s={on ? (Math.floor(t * 10) % 2 ? 1 : 0.92) : 0} col="#FF7A2A" rot={-4} size={110} w={820} />;
export const SHOTS = [
  // 0.00 hook: the saucer drops a giant listening dish; Zorg below: «Тссс!»
  { name: "H1", at: A.H1, scene: "yard", p: C.H1, cam: (t) => ({ s: key([[0, 1.0], [1.9, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [ZORG(C.H1(t), [0.3, 0, 2.0], { handR: H_EARSCAN, face: { eyes: "smug", brows: "angry", mouth: "o" }, pose: mix(idle(t, 1), { r: SHOW, l: [[212, 440], [150, 400], [170, 330], [235, 320]] }) })],
    top: (t) => [<Label x={190} y={170} w={700} size={52} text="ПЛАН ВЫЖИВАНИЯ #3" bg="#FFE45C" s={1} rot={-3} />, <Boom x={240} y={560} text="ТССС!" s={pop(t, 0.3, 9)} col="#FFFFFF" rot={5} size={120} w={600} />] },
  // 1.88 the new scanner hears anyone — even breathing
  { name: "H2", at: A.H2, scene: "yard", p: C.H2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.H2(t); return [EXT[2](c, [0.6, 0, -0.6], { face: { eyes: "shock", brows: "up", mouth: "o", sweat: true }, pose: mix(idle(t, 2), { r: HUG, l: HUG, bob: Math.sin(t * 6) * 6 }) }), ...(t > 0.6 ? Waves(c, [0.75, 1.38, -0.6], t, 3, "#FFE45C") : [])]; },
    top: (t) => [<Label x={190} y={190} w={700} size={56} text="СЛЫШИТ ДЫХАНИЕ" bg="#FFB21A" s={pop(t, 0.1, 9)} rot={-3} />, <Boom x={560} y={600} text="ВДОХ…" s={pop(t, 1.5, 9)} col="#FFFFFF" rot={8} size={70} w={420} />] },
  // 4.83 «Только пикни, землянин!» — Zorg whispers
  { name: "H3", at: A.H3, scene: "yard", p: C.H3, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.2, 1.08]], t), x: 0, y: 0 }),
    mid: (t) => [ZORG(C.H3(t), ZP, { handR: H_EARSCAN, face: { eyes: "smug", brows: "angry", mouth: "talk", talk: [[0, 1.4]] }, pose: mix(idle(t, 1), { r: SHOW, l: gesture(t, 3, ["point", "up", "point"]), lean: 6 }) })],
    top: (t) => [<Boom x={90} y={1380} text="ТОЛЬКО ПИКНИ…" s={pop(t, 0.1, 9)} col="#8FE08A" rot={-3} size={84} w={900} />] },
  // 7.05 the whole city freezes — not a sound
  { name: "H4", at: A.H4, scene: "yard", p: C.H4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.H4(t); return [...FROZ.map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => EXT[i % EXT.length](c, p, { flip: p[0] > 0, face: { eyes: "shock", brows: "up", mouth: i % 2 ? "flat" : "none" }, pose: i % 2 ? mix(walk(0.3 + i * 0.2, 1, 0.8), { r: [[212, 440], [150, 400], [170, 330], [235, 320]], l: UPA }) : mix(idle(0, i), { r: HUG, l: [[212, 440], [150, 400], [170, 330], [235, 320]] }) })), <Cat c={c} P={[0.3, 0, 3.2]} t={0} s0={1.7} />]; },
    top: (t) => [<Label x={290} y={190} w={500} size={64} text="0 ДЕЦИБЕЛ" bg="#FFFFFF" s={pop(t, 1.1, 9)} rot={-3} />] },
  // 8.79 but Lyokha knew one person — he tiptoes to the entrance
  { name: "H5", at: A.H5, scene: "yard", p: C.H5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [LYOHA(C.H5(t), along(t, 0, 1.6, [1.4, 0, -1.6], [0.5, 0, -3.6]), { flip: true, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, -1] }, pose: mix(walk(t, 0.5, 0.35), { r: [[212, 440], [150, 400], [170, 330], [235, 320]], l: UPA, bob: -14 }) })],
    top: (t) => [<Label x={290} y={190} w={500} size={60} text="ЛЁХА" bg="#F29A3A" fg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />] },
  // 10.46 the 5th-floor neighbour, renovating for the 8th year
  { name: "H6", at: A.H6, scene: "yard", p: C.H6, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [PETYA(C.H6(t), PP, { handR: H_DRILL(t), face: { eyes: "smug", brows: "flat", mouth: "grin", look: [1, 1] }, pose: mix(idle(t, 4), { r: HOLD, l: HIPS }) })],
    top: (t) => [<Label x={190} y={190} w={700} size={54} text="ДЯДЯ ПЕТЯ, 5 ЭТАЖ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={140} y={1440} w={800} size={62} text={"РЕМОНТ: " + Math.min(8, 1 + Math.floor(key([[0.6, 0], [2.0, 7.99]], t))) + "-Й ГОД"} bg="#FF7A2A" fg="#FFFFFF" s={pop(t, 0.6, 9)} rot={2} />] },
  // 12.74 Lyokha knocks: «Дядь Петь, сверли»
  { name: "H7", at: A.H7, scene: "yard", p: C.H7, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [LYOHA(C.H7(t), [0.5, 0, -4.3], { flip: true, face: t < 1.1 ? { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] } : { eyes: "smug", brows: "up", mouth: "talk", talk: [[1.1, 2.0]] }, pose: mix(idle(t, 2), { r: t < 1.1 ? armLoop(t, [[0, SHOW], [0.15, REACH], [0.3, SHOW]]) : [[212, 440], [150, 400], [170, 330], [235, 320]], l: HIPS }) })],
    top: (t) => [<Boom x={160} y={300} text="ТУК-ТУК" s={t < 1.1 ? pop(t, 0.1, 9) : 0} col="#FFFFFF" rot={-4} size={100} w={760} />, <Boom x={90} y={1380} text="«ДЯДЬ ПЕТЬ, СВЕРЛИ»" s={pop(t, 1.1, 9)} col="#FFE45C" rot={-3} size={70} w={900} />] },
  // 14.77 and uncle Petya switched on the perforator
  { name: "H8", at: A.H8, scene: "yard", p: C.H8, enter: "whip", cam: (t) => (t > 1.1 ? Shake(t, 10) : { s: 1.0, x: 0, y: 0 }),
    mid: (t) => [PETYA(C.H8(t), PP, { handR: H_DRILL(t, t > 1.1), face: t > 1.1 ? { eyes: "happy", brows: "up", mouth: "teeth" } : { eyes: "smug", brows: "up", mouth: "grin" }, pose: mix(idle(t, 4), { r: armSeq(t, [[0, HOLD], [0.8, SHOW]]), l: t > 1.1 ? SHOW : HIPS, bob: t > 1.1 ? Math.sin(t * 80) * 6 : 0 }) })],
    top: (t) => [<Label x={240} y={190} w={600} size={60} text="ПЕРФОРАТОР" bg="#FF7A2A" fg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />, drillBoom(t, t > 1.1)] },
  // 16.50 at 7 a.m. On a Sunday — the whole block shakes
  { name: "H9", at: A.H9, scene: "yard", p: C.H9, enter: "whip", cam: (t) => Shake(t, 12),
    mid: (t) => Waves(C.H9(t), [PP[0] + 0.8, PP[1] + 1.2, PP[2]], t, 4, "#FF7A2A", 2),
    top: (t) => [<Label x={290} y={190} w={500} size={92} text="07:00" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={190} y={1380} w={700} size={66} text="ВОСКРЕСЕНЬЕ" bg="#D21E34" fg="#FFFFFF" s={pop(t, 0.85, 9)} rot={2} />] },
  // 18.25 the scanner squeals — the dish shakes and smokes
  { name: "H10", at: A.H10, scene: "yard", p: C.H10, enter: "cut", cam: (t) => Shake(t, 14),
    top: (t) => [<Boom x={130} y={1380} text="ВИИИИИ!" s={Math.floor(t * 12) % 2 ? 1 : 0.9} col="#FF5A4A" rot={-5} size={130} w={820} />] },
  // 19.22 Zorg grabs his ears, steam from his head
  { name: "H11", at: A.H11, scene: "yard", p: C.H11, enter: "whip", cam: (t) => Shake(t, 8),
    mid: (t) => { const c = C.H11(t); return [...Puffs(c, [0, 2.0, 0.2], t, 0.8, "#FFFFFF"), ZORG(c, ZP, { face: { eyes: "squint", brows: "sad", mouth: "teeth", sweat: true }, pose: mix(idle(t, 1), { r: EARS, l: EARS, lean: Math.sin(t * 30) * 6 }) })]; },
    top: (t) => [<Boom x={160} y={1380} text="АААА!" s={pop(t, 0.1, 9)} col="#FFFFFF" rot={4} size={130} w={760} />] },
  // 20.59 an hour later the aliens write a report
  { name: "H12", at: A.H12, scene: "yard", p: C.H11, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<rect x={0} y={0} width={1080} height={1920} fill="#2A1A4A" opacity={0.6} />, <frame x={150} y={330} width={780} height={1000} layout="none" origin="center" animate={S(1, -3)}><rect x={0} y={0} width={780} height={1000} radius={20} fill="#F4F2EA" strokeColor={INK} strokeWidth={9} />
      <text x={0} y={60} width={780} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={56} color="#5A3A8A">ОТЧЁТ №3</text><text x={0} y={140} width={780} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={34} color="#8A8A94">ПЛАНЕТА: ЗЕМЛЯ</text>
      <text x={60} y={300} width={660} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={72} color="#1E1418">{"НЕПРИГОДНА ДЛЯ ЖИЗНИ".slice(0, Math.floor(key([[1.0, 0], [1.9, 20]], t)))}</text>
      <rect x={220} y={720} width={340} height={150} radius={75} fill="none" strokeColor="#D21E34" strokeWidth={10} opacity={t > 1.6 ? 1 : 0} /><text x={220} y={760} width={340} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={50} color="#D21E34" opacity={t > 1.6 ? 1 : 0}>ЗОРГ</text></frame>,
      <Label x={290} y={170} w={500} size={58} text="ЧЕРЕЗ ЧАС" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />] },
  // 22.54 they plant a sign in the yard and leave
  { name: "H13", at: A.H13, scene: "yard", p: C.H13, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.H13(t), up = t < 0.6 ? 0 : (t - 0.6) * 10; return t > 1.0 ? [] : [ZORG(c, [4.0, up, 0.8], { flip: true, face: { eyes: "squint", brows: "sad", mouth: "flat" }, pose: mix(idle(t, 1), { r: t < 0.4 ? REACH : EARS, l: EARS }) })]; },
    top: (t) => [<Boom x={160} y={1380} text="«ТАМ СВЕРЛЯТ»" s={pop(t, 1.65, 9)} col="#FFE45C" rot={-3} size={86} w={760} />] },
  // 24.20 the twist: now the neighbours plug their ears — he's still drilling
  { name: "H14", at: A.H14, scene: "yard", p: C.H2, enter: "cut", cam: (t) => Shake(t, 10),
    mid: (t) => { const c = C.H2(t + 3); return [ZINA(c, [-0.2, 0, -1.0], { face: { eyes: "squint", brows: "sad", mouth: "teeth", glasses: true }, pose: mix(idle(t, 2), { r: EARS, l: EARS }) }), LYOHA(c, [0.9, 0, -0.5], { flip: true, face: { eyes: "squint", brows: "sad", mouth: "teeth", sweat: true }, pose: mix(idle(t, 3), { r: EARS, l: EARS }) })]; },
    top: (t) => [drillBoom(t, true)] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
