// «Кривой ствол» — 40.86 s, Dipper. Three.js set: scenes3.js ('street'): our brick corner at (0,0,0), alley x 0..5 z>0, MG nest across the street.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.pvt = { body: "#7A8A4E", shade: "#56653A", hat: null };
OUTFIT.pvt2 = { body: "#6E7E46", shade: "#4E5C32", hat: null };
OUTFIT.sgt = { body: "#5E6A3C", shade: "#424C28", hat: null };
OUTFIT.gun = { body: "#7E838A", shade: "#5A5F66", hat: null };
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
const toS = (st, lx, ly) => [st.x + 300 + (lx - 300) * st.s, st.y + 500 + (ly - 500) * st.s];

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
const Flash = ({ a, col = "#FFF4D0" }) => (a > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={col} opacity={a} /> : null);
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />, ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={52} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];

// ---- rifle (2D, local px): grip at (x,y), axis rotated by ang (deg), barrel bends by `bend` rad (positive = clockwise on screen) ----
function rifle(x, y, ang = 0, bend = 0, o = {}) {
  const sc = o.sc || 1, a0 = ang * Math.PI / 180, ca = Math.cos(a0), sa = Math.sin(a0);
  const T = ([px, py]) => [x + (px * ca - py * sa) * sc, y + (px * sa + py * ca) * sc];
  const pts = (arr) => arr.map(T).map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`);
  const poly = (arr) => "M" + pts(arr).join(" L") + " Z";
  // barrel centre line: straight 100..(100+L1), arc radius R by `bend`, tip straight L2
  const L1 = o.l1 ?? 120, R = 70, L2 = o.l2 ?? 90; const bp = [[100, 0], [100 + L1, 0]]; const n = 10;
  for (let i = 1; i <= n; i++) { const b = bend * i / n; bp.push([100 + L1 + R * Math.sin(b), R * (1 - Math.cos(b))]); }
  const e = bp[bp.length - 1]; bp.push([e[0] + L2 * Math.cos(bend), e[1] + L2 * Math.sin(bend)]);
  const bd = "M" + pts(bp).join(" L");
  const out = [
    P_(poly([[-160, -6], [-20, -12], [-10, 16], [-60, 20], [-160, 40]]), { fill: "#8A5A32", stroke: { width: 6 * sc, color: INK, join: "round" } }),
    P_(poly([[-20, -16], [100, -14], [100, 12], [-20, 14]]), { fill: "#3A3C40", stroke: { width: 6 * sc, color: INK, join: "round" } }),
    P_(poly([[-5, 12], [10, 12], [6, 40], [-8, 40]]), { fill: "#3A3C40", stroke: { width: 5 * sc, color: INK } }),
    P_(poly([[20, 10], [100, 8], [100, 22], [30, 24]]), { fill: "#8A5A32", stroke: { width: 5 * sc, color: INK } }),
    P_(bd, { stroke: { width: 22 * sc, color: INK, cap: "round", join: "round" } }), P_(bd, { stroke: { width: 11 * sc, color: "#5A5E66", cap: "round", join: "round" } }),
  ];
  if (o.mirror) { const m = bp[11]; const [mx, my] = T([m[0], m[1] - 55]); const [sx, sy] = T(m);
    out.push(P_(`M${sx} ${sy} L${mx} ${my}`, { stroke: { width: 7 * sc, color: INK, cap: "round" } }), P_(circ(mx, my, 22 * sc, 22 * sc), { fill: "#CFE6F2", stroke: { width: 6 * sc, color: "#8A6A3A" } }), P_(circ(mx - 6 * sc, my - 6 * sc, 6 * sc, 6 * sc), { fill: "#FFFFFF" })); }
  if (o.flash) { const [fx, fy] = T(bp[bp.length - 1]); out.push(P_(Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 26 : 70, a = i / 16 * 6.283; return `${i ? "L" : "M"}${fx + Math.cos(a) * r * sc} ${fy + Math.sin(a) * r * sc}`; }).join(" ") + " Z", { fill: "#FFE45C", stroke: { width: 6, color: INK, join: "round" } })); }
  return out;
}
// ---- headgear & props ----
const HELMET = [P_("M130 140 C130 30 470 30 470 140 Z", { fill: "#5A6A38", stroke: { width: 8, color: INK } }), P_("M105 140 L495 140", { stroke: { width: 16, color: "#4A5A2E", cap: "round" } }), P_("M200 70 C240 50 300 46 340 52", { stroke: { width: 8, color: "#7A8A52", cap: "round" } })];
const CAP = [P_("M150 130 C150 40 450 40 450 130 Z", { fill: "#4E5A30", stroke: { width: 8, color: INK } }), P_("M120 135 C200 120 400 120 480 135 C470 150 130 150 120 135 Z", { fill: "#2A2A22", stroke: { width: 6, color: INK } }), P_("M160 110 L440 110", { stroke: { width: 10, color: "#3A4224" } })];
const GREYHELM = [P_("M125 150 C120 30 480 30 475 150 L505 178 L95 178 Z", { fill: "#6E747A", stroke: { width: 8, color: INK, join: "round" } }), P_("M150 120 L450 120", { stroke: { width: 8, color: "#575C62" } }), P_("M200 70 C240 52 300 48 340 54", { stroke: { width: 8, color: "#9AA0A6", cap: "round" } })];
const HAIRMESS = [P_("M170 110 L190 40 L230 95 L260 20 L300 90 L340 25 L365 95 L410 40 L430 110 Z", { fill: "#2A1E1A", stroke: { width: 7, color: INK, join: "round" } })];
const flyHelmet = (x, y, rot, s = 1) => <frame x={x} y={y} width={300} height={160} layout="none" origin="center" animate={S(s, rot)}>{P_("M30 120 C30 10 270 10 270 120 Z", { fill: "#5A6A38", stroke: { width: 8, color: INK } })}{P_("M10 120 L290 120", { stroke: { width: 14, color: "#4A5A2E", cap: "round" } })}{P_(circ(150, 60, 16, 16), { fill: "#1E1418" })}</frame>;
// helmet on a stick (sergeant), local px; hole after the shot
const STICK = (hole, tipX = -120, tipY = 120) => [P_(`M250 560 L${tipX + 40} ${tipY + 60}`, { stroke: { width: 16, color: INK, cap: "round" } }), P_(`M250 560 L${tipX + 40} ${tipY + 60}`, { stroke: { width: 8, color: "#9A6A3A", cap: "round" } }),
  P_(`M${tipX - 60} ${tipY + 70} C${tipX - 60} ${tipY - 30} ${tipX + 140} ${tipY - 30} ${tipX + 140} ${tipY + 70} Z`, { fill: "#5A6A38", stroke: { width: 8, color: INK } }), P_(`M${tipX - 80} ${tipY + 70} L${tipX + 160} ${tipY + 70}`, { stroke: { width: 14, color: "#4A5A2E", cap: "round" } }),
  ...(hole ? [P_(circ(tipX + 40, tipY + 25, 16, 16), { fill: "#FFF4C0", stroke: { width: 5, color: INK } }), P_(circ(tipX + 90, tipY + 35, 13, 13), { fill: "#FFF4C0", stroke: { width: 5, color: INK } })] : [])];
const HELM_HOLE_CHEST = [P_("M180 600 C180 480 420 480 420 600 Z", { fill: "#5A6A38", stroke: { width: 8, color: INK } }), P_("M160 600 L440 600", { stroke: { width: 14, color: "#4A5A2E", cap: "round" } }), P_(circ(300, 545, 26, 26), { fill: "#FFF4C0", stroke: { width: 6, color: INK } })];
// MG held by the gunner: front view (muzzle at the camera) / side view (points right)
const MG_FRONT = (fire, t) => [P_("M300 610 L180 800 M300 610 L420 800", { stroke: { width: 14, color: INK, cap: "round" } }),
  <rect x={235} y={470} width={130} height={60} radius={8} fill="#3A3C40" strokeColor={INK} strokeWidth={6} />, <rect x={290} y={445} width={20} height={30} fill="#3A3C40" strokeColor={INK} strokeWidth={5} />,
  P_(circ(300, 560, 52, 52), { fill: "#4A4E54", stroke: { width: 7, color: INK } }), ...Array.from({ length: 8 }, (_, i) => P_(circ(300 + Math.cos(i * 0.785) * 36, 560 + Math.sin(i * 0.785) * 36, 6, 6), { fill: "#1E1418" })), P_(circ(300, 560, 16, 16), { fill: "#0E0A0C" }),
  P_("M370 540 C400 560 420 600 410 650", { stroke: { width: 14, color: "#C8A040", cap: "round" } }),
  ...(fire && Math.floor(t * 30) % 2 === 0 ? [P_(Array.from({ length: 18 }, (_, i) => { const r = i % 2 ? 40 : 120 + rnd(i + Math.floor(t * 30)) * 50, a = i / 18 * 6.283; return `${i ? "L" : "M"}${300 + Math.cos(a) * r} ${560 + Math.sin(a) * r}`; }).join(" ") + " Z", { fill: "#FFE45C", stroke: { width: 6, color: INK, join: "round" }, opacity: 0.95 })] : [])];
const MG_SIDE = (fire, t) => [P_("M330 600 L260 790 M360 600 L440 790", { stroke: { width: 14, color: INK, cap: "round" } }),
  <rect x={220} y={530} width={150} height={56} radius={8} fill="#3A3C40" strokeColor={INK} strokeWidth={6} />, <rect x={370} y={538} width={190} height={40} radius={18} fill="#4A4E54" strokeColor={INK} strokeWidth={6} />,
  ...Array.from({ length: 5 }, (_, i) => P_(circ(400 + i * 32, 558, 6, 6), { fill: "#1E1418" })), <rect x={560} y={550} width={50} height={16} fill="#3A3C40" strokeColor={INK} strokeWidth={5} />,
  P_("M300 586 C300 640 280 680 250 700", { stroke: { width: 14, color: "#C8A040", cap: "round" } }),
  ...(fire && Math.floor(t * 30) % 2 === 0 ? [P_(Array.from({ length: 14 }, (_, i) => { const r = i % 2 ? 22 : 70 + rnd(i + Math.floor(t * 30)) * 30, a = i / 14 * 6.283; return `${i ? "L" : "M"}${640 + Math.cos(a) * r * 1.3} ${558 + Math.sin(a) * r * 0.8}`; }).join(" ") + " Z", { fill: "#FFE45C", stroke: { width: 6, color: INK, join: "round" } })] : [])];
const HANDLE = [<rect x={250} y={520} width={90} height={40} radius={10} fill="#3A3C40" strokeColor={INK} strokeWidth={6} />, P_("M270 560 L265 610 M320 560 L325 610", { stroke: { width: 12, color: INK, cap: "round" } })];

const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]];
const CHESTG = [[212, 440], [180, 530], [215, 575], [255, 565]];        // both hands on a held object at the chest
const MGGRIP = [[212, 440], [170, 540], [200, 600], [235, 600]];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} tint={opt.tint || null} face={{ ...base, ...opt.face }} hold={[...(opt.under || []), ...(opt.hat === null ? [] : opt.hat || (typeof hold === "function" ? hold(opt) : hold)), ...(opt.hold || [])]} pose={opt.pose} anim={opt.anim || []} handR={opt.handR || []} handL={opt.handL || []} />; };
const HERO = MK("pvt", 1.72, HELMET, { eyes: "smug", brows: "up", mouth: "smirk" });
const SOL = MK("pvt2", 1.7, HELMET, { eyes: "open", brows: "flat", mouth: "flat" });
const SGT = MK("sgt", 1.8, CAP, { eyes: "squint", brows: "angry", mouth: "teeth", stache: true });
const GUN = MK("gun", 1.75, GREYHELM, { eyes: "squint", brows: "angry", mouth: "teeth" });
const lie = (F, c, Pp, opt = {}, H = 1.7) => F(c, [Pp[0], (Pp[1] || 0) - H * 0.4, Pp[2]], { ...opt, anim: [{ property: "rotation", from: opt.dir ?? 90, to: opt.dir ?? 90, at: 0, duration: 0.02 }] });

// ---- nest geometry (matches scenes3.js) ----
const NEST = [-16, 0, -9.5], YAW = Math.atan2(16, 9.5), DIR = [Math.sin(YAW), Math.cos(YAW)];
const nestW = (lx, ly, lz) => [NEST[0] + lx * Math.cos(YAW) + lz * Math.sin(YAW), ly, NEST[2] - lx * Math.sin(YAW) + lz * Math.cos(YAW)];
const GPOS = nestW(0, 0, -0.35);      // gunner feet (behind the gun)
const BAGS = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const a = -1.6 + (i + (r % 2) * 0.5) * 0.4; if (a > 1.6) continue; BAGS.push([nestW(Math.sin(a) * 1.25, 0.15 + r * 0.25, Math.cos(a) * 1.25), a + Math.PI / 2]); }
// 2D sandbags drawn over the gunner: only the bags nearer to the camera than the gunner
const Bags2D = (c, gp = GPOS) => { const gz = proj(c, gp[0], 1, gp[2]).z;
  return BAGS.map(([w, ry]) => { const p = proj(c, ...w); if (p.z > gz - 0.05) return null; const k = p.f * 960 / p.z, tx = Math.cos(ry), tz = -Math.sin(ry);
    const p2 = proj(c, w[0] + tx * 0.38, w[1], w[2] + tz * 0.38), p1 = proj(c, w[0] - tx * 0.38, w[1], w[2] - tz * 0.38), rx = Math.max(0.17 * k, Math.hypot(p2.px - p1.px, p2.py - p1.py) / 2 + 0.12 * k), ang = Math.atan2(p2.py - p1.py, p2.px - p1.px) * 180 / Math.PI;
    return { z: p.z, n: <frame x={p.px - rx} y={p.py - 0.16 * k} width={rx * 2} height={0.32 * k} layout="none" origin="center" animate={S(1, ang)}><rect x={0} y={0} width={rx * 2} height={0.32 * k} radius={0.16 * k} fill="#A89A72" strokeColor={INK} strokeWidth={5} /><rect x={rx * 0.3} y={0.05 * k} width={rx * 1.2} height={0.07 * k} radius={0.03 * k} fill="#C4B88E" /></frame> }; })
    .filter(Boolean).sort((a, b) => b.z - a.z).map((o) => o.n); };

// ---------- timing ----------
const A = { S1: 0, S2: 3.02, S3: 6.33, S4: 7.56, S5: 9.0, S6: 11.79, S6b: 13.4, S7: 14.6, S7b: 16.57, S8: 17.65, S9: 20.02, S9b: 21.53, S10: 24.65, S10b: 26.19, S11: 27.24, S11b: 28.43, S11c: 29.41, S12: 30.38, S12b: 30.86, S13: 33.44, S13b: 34.6, S14: 35.56, S15: 37.65, S16: 40.2 };
export const T = 40.86;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const v3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const KRUM = { x: 0.35, y: 0.3, z: 0.1, yaw: 0 };
const CHEW = (T_) => key([[11.6, 0.05], [14.6, 0.55], [17.5, 0.62]], T_);
const HEL = (T_) => (T_ < 10.4 ? 1 : T_ < 11.4 ? 2 : 3);
const BASE = (T_) => ({ chew: CHEW(T_), helmets: HEL(T_) });

export const C = {
  S1: (t) => ({ ...look([2.5 - t * 0.03, 1.25, 7.0 - t * 0.2], [2.1, 0.95, 3.0], 46), ...BASE(0) }),
  S2: (t) => ({ ...look([1.7, 1.45, 7.6], [1.8, 1.2, 3.0], 46), ...BASE(3) }),
  S3: (t) => ({ ...look([2.15, 1.55, 4.9 - t * 0.12], [2.3, 1.45, 3.0], 38), ...BASE(6) }),
  S4: (t) => ({ ...look([-20.0 + t * 0.1, 2.1, -3.0], [-15.6, 0.9, -9.8], 38), ...BASE(8), noMG: 1 }),
  S5: (t) => ({ ...look([2.9, 1.5, 5.4 - t * 0.1], [0.3, 1.3, 0.4], 48), ...BASE(9 + t), fire: (t > 0.75 && t < 1.25) || (t > 1.75 && t < 2.3) ? 1 : 0, aim: [-0.1, 1.6, -0.3], dust: (t > 0.75 && t < 1.4) || (t > 1.75 && t < 2.5) ? 1 : 0 }),
  S6: (t) => ({ ...look([-2.3 + t * 0.12, 1.45, -4.0 + t * 0.2], [-0.35, 1.4, 0.1], 46), ...BASE(11.79 + t), fire: 1, dust: 1, aim: [-0.35, 1.4, -0.12] }),
  S6b: (t) => ({ ...look([-1.25, 1.55, -1.75 + t * 0.05], [-0.25, 1.45, 0.1], 50), ...BASE(13.4 + t), fire: 1, dust: 1, aim: [-0.3, 1.5, -0.12] }),
  S7: (t) => ({ ...look([2.6, 1.6, 4.6], [0.3, 1.6, 0.4], 50), ...BASE(14.6 + t), fire: t > 1.2 && t < 1.75 ? 1 : 0, aim: [-0.6, 2.4, -0.6], dust: t > 1.2 && t < 1.9 ? 0.6 : 0 }),
  S7b: (t) => ({ ...look([2.2, 1.55, 3.6], [1.0, 1.35, 1.2], 44), ...BASE(16.6) }),
  S8: (t) => ({ ...look([3.2, 1.0, 6.9 - t * 0.2], [1.3, 0.45, 1.8], 46), ...BASE(17.7) }),
  S10: (t) => ({ ...look([-2.9 + t * 0.2, 0.7, -3.2 + t * 0.2], [-0.1, 0.4, -0.2], 34), ...BASE(24.7), krum: KRUM }),
  S10b: (t) => ({ ...look([-0.9 + t * 0.06, 0.78, -1.15 + t * 0.06], [0.1, 0.52, -0.33], 36), ...BASE(26.2), krum: KRUM }),
  S11: (t) => ({ ...look([0.0, 0.62, -0.33], [GPOS[0], 1.25, GPOS[2]], 9 - t * 0.8), ...BASE(27), krum: KRUM, noMG: 1 }),
  S11b: (t) => ({ ...look([-4.5, 1.55, -3.4], [GPOS[0], 1.25, GPOS[2]], 24), ...BASE(28), krum: KRUM, noMG: 1 }),
  S11c: (t) => ({ ...look([GPOS[0] + 0.1, 1.5, GPOS[2] + 0.1], [0.0, 0.9, 0.0], 8 - t * 0.8), ...BASE(29), krum: KRUM, noMG: 1 }),
  S12: (t) => ({ ...look([-1.3, 0.45, -1.5], [-0.05, 0.33, -0.15], 42), ...BASE(30), krum: KRUM, kflash: t < 0.14 ? 1 : 0, shot: t > 0.05 ? cl((t - 0.05) / 0.9) * 0.6 : 0 }),
  S12b: (t) => ({ ...look([-20.0, 2.1, -3.2], [-15.8, 0.8, -9.6], 40), ...BASE(31), krum: KRUM, shot: t < 0.3 ? 0.6 + t / 0.3 * 0.4 : 1, boom: t > 0.3 ? cl((t - 0.3) / 1.6) : 0 }),
  S13: (t) => ({ ...look([-12.6, 1.55, -6.0], [GPOS[0], 1.3, GPOS[2]], 34), ...BASE(33), boom: 1 }),
  S13b: (t) => ({ ...look([-4.2, 0.75, -3.2], [-0.1, 0.4, -0.3], 16), ...BASE(34), krum: { ...KRUM, wave: 1 }, boom: 1 }),
  S14: (t) => ({ ...look([2.3, 1.45, 6.6 - t * 0.15], [2.0, 1.2, 3.0], 44), ...BASE(36) }),
  S15: (t) => ({ ...look([2.5, 1.5, 7.4 - t * 0.12], [2.1, 1.15, 3.0], 48), ...BASE(38) }),
};

// ---- S1 bend-over-knee pose ----
const bendPose = (t, u) => mix(idle(t, 1), kneeUp(1, "r"), { l: [[212, 440], [160, 560], [150, 640], [175, 700]], r: [[212, 440], [150, 560], [110, 650], [95 - u * 10, 700 + u * 50]], lean: 4 + u * 6, bob: u * 10 });
const S1mid = (t) => { const c = C.S1(t), u = key([[0, 0.25], [0.6, 0.35], [2.2, 0.9], [2.6, 1.0]], t), jig = Math.sin(t * 40) * 0.02 * (t < 2.6 ? 1 : 0);
  return [HERO(c, [2.05, 0, 3.0], { face: t < 2.6 ? { eyes: "squint", brows: "angry", mouth: "teeth", sweat: true } : { eyes: "smug", brows: "up", mouth: "smirk" }, pose: bendPose(t, u), hold: rifle(175, 700, 0, u + jig, { l1: 110 }) })]; };

export const SHOTS = [
  // 0.00 hook: he bends the brand-new rifle over his knee (empty rifle crate behind him)
  { name: "S1", at: A.S1, scene: "street", p: C.S1, cam: (t) => ({ s: 1.0, x: t < 2.6 ? Math.sin(t * 50) * 3 : 0, y: 0 }), mid: S1mid,
    top: (t) => [<Boom x={420} y={1250} text="СКРРРЫП!" s={t > 0.4 && t < 2.7 ? 0.92 + 0.08 * Math.abs(Math.sin(t * 9)) : 0} col="#FFFFFF" rot={7} size={80} w={560} />] },
  // 3.02 the sergeant storms in and shakes him by the collar
  { name: "S2", at: A.S2, scene: "street", p: C.S2, enter: "whip", cam: (t) => ({ s: 1.0, x: t > 0.5 ? Math.sin(t * 60) * 5 : 0, y: 0 }),
    mid: (t) => { const c = C.S2(t), sp = along(t, 0, 0.45, [-0.4, 0, 3.4], [1.15, 0, 3.15]), sh = t > 0.5 ? Math.sin(t * 28) * 0.06 : 0;
      return [SGT(c, sp, { face: { eyes: "squint", brows: "angry", mouth: t > 0.5 ? "teeth" : "o", stache: true, sweat: t > 1.6 }, pose: sp[3] ? walk(t, 2.2) : mix(idle(t, 2), { r: [[212, 440], [110, 470], [40, 470], [-20, 450]], l: [[212, 440], [120, 470], [60, 460], [10, 450]], lean: 8 + Math.sin(t * 28) * 3 }) }),
        HERO(c, [2.35 + sh, 0, 3.0], { flip: true, face: { eyes: "shock", brows: "up", mouth: "o", sweat: true, look: [-1, 0] }, pose: mix(idle(t, 1), { r: CHESTG, l: CHESTG, lean: -sh * 60 }), hold: rifle(215, 575, -8, 1.0, { sc: 0.9 }) })]; },
    top: (t) => [<Boom x={150} y={300} text="ПОСЛЕДНЮЮ?!" s={pop(t, 2.15, 9)} col="#FF5A4A" rot={-4} size={96} w={800} />] },
  // 6.33 close-up: he grins and winks — he has a plan
  { name: "S3", at: A.S3, scene: "street", p: C.S3, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), blur: 5,
    mid: (t) => { const c = C.S3(t); return [HERO(c, [2.3, 0, 3.0], { face: { eyes: t > 0.6 && t < 1.0 ? "happy" : "smug", brows: "smug", mouth: "smirk", look: [0.5, 0] }, pose: mix(idle(t, 1), { r: CHESTG, l: CHESTG }), hold: rifle(215, 575, -12, 1.0, { sc: 0.9 }) })]; },
    top: () => [] },
  // 7.56 across the street: the machine gunner behind sandbags, firing
  { name: "S4", at: A.S4, scene: "street", p: C.S4, enter: "whip", cam: (t) => ({ s: 1.02, x: Math.sin(t * 70) * 3, y: 0 }),
    mid: (t) => { const c = C.S4(t); return [GUN(c, GPOS, { face: { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: mix(idle(t, 3), { r: MGGRIP, l: MGGRIP, bob: Math.sin(t * 60) * 4 }), hold: MG_SIDE(true, t) })]; },
    top: (t) => [...Bags2D(C.S4(t)), <Boom x={330} y={330} text="ТРА-ТА-ТА!" s={0.95 + 0.05 * Math.sin(t * 30)} col="#FFE45C" rot={-5} size={90} w={680} />] },
  // 9.00 one soldier peeks out — helmet shot off; the second one tries — same
  { name: "S5", at: A.S5, scene: "street", p: C.S5, enter: "whip", cam: (t) => ({ s: 1.0, x: (t > 0.8 && t < 1.1) || (t > 1.8 && t < 2.1) ? Math.sin(t * 110) * 10 : 0, y: 0 }),
    mid: (t) => { const c = C.S5(t);
      const z1 = key([[0, 1.0], [0.55, 0.45], [0.85, 0.45], [1.05, 1.5]], t), hit1 = t > 0.85, z2 = key([[0, 2.6], [1.3, 2.6], [1.6, 0.5], [1.85, 0.5], [2.05, 1.9]], t), hit2 = t > 1.85;
      return [SOL(c, [0.55, 0, z2], { hat: hit2 ? HAIRMESS : HELMET, face: hit2 ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : { eyes: "open", brows: "flat", mouth: "flat", look: [-1, -0.5] }, pose: mix(idle(t, 5), { r: DOWN, l: hit2 ? UPA : DOWN, lean: t > 1.3 && t < 1.85 ? -14 : 0 }) }),
        SOL(c, [0.45, 0, z1], { hat: hit1 ? HAIRMESS : HELMET, face: hit1 ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : { eyes: "smug", brows: "flat", mouth: "flat", look: [-1, -0.5] }, pose: mix(idle(t, 4), { r: hit1 ? UPA : DOWN, l: hit1 ? UPA : DOWN, lean: t > 0.3 && t < 0.85 ? -14 : 0 }) })]; },
    top: (t) => { const c = C.S5(t), out = [];
      for (const [t0, z] of [[0.85, 0.45], [1.85, 0.5]]) if (t > t0 && t < t0 + 0.8) { const u = (t - t0) / 0.8, p = proj(c, 0.4 - u * 0.2, 1.85 + u * 1.6 - u * u * 2.2, z - 0.3 + u * 1.8); out.push(flyHelmet(p.px - 150, p.py - 80, u * 540, 0.9)); }
      out.push(<Boom x={140} y={330} text="ДЗЫНЬ!" s={pop(t, 0.85, 0.7) || pop(t, 1.85, 0.7)} col="#FFFFFF" rot={-6} size={110} w={600} />); return out; } },
  // 11.79 the gun chews the corner, brick by brick
  { name: "S6", at: A.S6, scene: "street", p: C.S6, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 70) * 5, y: Math.cos(t * 53) * 3 }),
    top: (t) => [<Boom x={160} y={330} text="ТРА-ТА-ТА!" s={0.95 + 0.05 * Math.sin(t * 30)} col="#FFE45C" rot={-5} size={90} w={680} />] },
  { name: "S6b", at: A.S6b, scene: "street", p: C.S6b, enter: "cut", cam: (t) => ({ s: 1.02, x: Math.sin(t * 70) * 6, y: Math.cos(t * 53) * 4 }),
    top: (t) => [<Boom x={480} y={1250} text="ХРЯСЬ!" s={Math.floor(t * 4) % 2 ? 1 : 0.85} col="#FF8A4A" rot={6} size={90} w={480} />] },
  // 14.60 the sergeant sticks a helmet out on a stick
  { name: "S7", at: A.S7, scene: "street", p: C.S7, enter: "whip", cam: (t) => ({ s: 1.0, x: t > 1.2 && t < 1.6 ? Math.sin(t * 110) * 8 : 0, y: 0 }),
    mid: (t) => { const c = C.S7(t), ext = key([[0, 0], [0.6, 1], [1.8, 1], [2.0, 0.3]], t), jerk = t > 1.25 && t < 1.7 ? Math.sin(t * 80) * 12 : 0;
      return [SOL(c, [1.5, 0, 2.4], { face: { eyes: "open", brows: "up", mouth: "o", look: [-1, -0.5] }, pose: mix(idle(t, 6), { r: DOWN, l: DOWN }) }),
        SGT(c, [0.75, 0, 1.2], { face: { eyes: t > 1.8 ? "shock" : "squint", brows: t > 1.8 ? "up" : "flat", mouth: t > 1.8 ? "o" : "flat", stache: true, look: [-1, -0.5], sweat: t > 1.8 }, pose: mix(idle(t, 2), { r: [[212, 440], [180, 500], [200, 540], [240, 560]], l: [[212, 440], [170, 500], [200, 545], [245, 565]], lean: -6 * ext }), hold: STICK(t > 1.3, lerp(60, -160, ext) + jerk, lerp(260, 60, ext) + jerk) })]; },
    top: (t) => [<Boom x={140} y={330} text="ДЗЫНЬ!" s={pop(t, 1.3, 9)} col="#FFFFFF" rot={-6} size={110} w={600} />] },
  // 16.57 he pulls it back — two holes, he stares through them
  { name: "S7b", at: A.S7b, scene: "street", p: C.S7b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), blur: 5,
    mid: (t) => { const c = C.S7b(t); return [SGT(c, [0.85, 0, 1.25], { flip: true, face: { eyes: "shock", brows: "up", mouth: "o", stache: true, sweat: true }, pose: mix(idle(t, 2), { r: CHESTG, l: CHESTG, bob: Math.sin(t * 30) * 3 }), hold: HELM_HOLE_CHEST })]; },
    top: () => [] },
  // 17.65 the private crawls to the corner with the crooked rifle; the others stare
  { name: "S8", at: A.S8, scene: "street", p: C.S8, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S8(t), hp = along(t, 0, 2.3, [1.9, 0, 3.0], [1.05, 0, 1.25]), cr = Math.sin(t * 9);
      return [SGT(c, [3.6, 0, 1.6], { flip: true, face: { eyes: "open", brows: "up", mouth: "o", stache: true, look: [-1, 0.5] }, pose: mix(idle(t, 2), { r: HIPS, l: HIPS }) }),
        SOL(c, [3.9, 0, 2.6], { flip: true, hat: HAIRMESS, face: { eyes: "open", brows: "up", mouth: "o", look: [-1, 0.5] }, pose: mix(idle(t, 5), { r: DOWN, l: DOWN }) }),
        lie(HERO, c, hp, { dir: -80, face: { eyes: "smug", brows: "flat", mouth: "smirk", look: [0, -1] }, pose: mix(idle(t, 1), { r: [[212, 440], [180 + cr * 20, 380], [200, 300], [230, 260 + cr * 20]], l: [[212, 440], [180 - cr * 20, 380], [200, 300], [230, 260 - cr * 20]], legL: [[255, 690], [250 + cr * 30, 790], [245, 880], [240, 985]], legR: [[345, 690], [350 - cr * 30, 790], [355, 880], [360, 985]] }), hold: rifle(300, 260, -90, 1.0, { sc: 0.85 }) }, 1.72)]; },
    top: () => [] },
  // 20.02 blueprint: a barrel is just a pipe
  { name: "S9", at: A.S9, scene: "street", p: C.S1, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => Card([...Pipe(0, t, 0.25), <text x={0} y={1300} width={1080} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={84} color="#FFFFFF">СТВОЛ = ТРУБА</text>], "КАК ЭТО РАБОТАЕТ") },
  // 21.53 bend it like a hose: water (then the bullet) leaves where the end points
  { name: "S9b", at: A.S9b, scene: "street", p: C.S1, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const b = key([[0, 0], [0.5, 1.0]], t); return Card([...Pipe(b, t, t < 0.6 ? -1 : 0.62, t > 0.5 && t < 1.4), ...(t > 0.6 ? [] : [])], "КАК ЭТО РАБОТАЕТ"); } },
  // 24.65 from the street: only the bent barrel sticks out of the corner
  { name: "S10", at: A.S10, scene: "street", p: C.S10, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }), top: () => [] },
  // 26.19 and a little mirror on top
  { name: "S10b", at: A.S10b, scene: "street", p: C.S10b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const c = C.S10b(t), p = proj(c, 0.11, 0.6, -0.33), a = 0.5 + 0.5 * Math.sin(t * 10), r = 40 + 40 * a; return [P_(`M${p.px} ${p.py - r} L${p.px + 9} ${p.py - 9} L${p.px + r} ${p.py} L${p.px + 9} ${p.py + 9} L${p.px} ${p.py + r} L${p.px - 9} ${p.py + 9} L${p.px - r} ${p.py} L${p.px - 9} ${p.py - 9} Z`, { fill: "#FFF6C0", stroke: { width: 4, color: INK }, opacity: t > 0.25 ? 1 : 0 })]; } },
  // 27.24 in the mirror: the gunner
  { name: "S11", at: A.S11, scene: "street", p: C.S11, enter: "cut", iris: () => ({ r: 420, cy: 900 }), cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S11(t); return [GUN(c, GPOS, { face: { eyes: "squint", brows: "angry", mouth: "teeth", look: [Math.sin(t * 3), 0] }, pose: mix(idle(t, 3), { r: MGGRIP, l: MGGRIP }), hold: MG_FRONT(false, t) })]; },
    top: (t) => Bags2D(C.S11(t)) },
  // 28.43 he searches for a head
  { name: "S11b", at: A.S11b, scene: "street", p: C.S11b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S11b(t), lk = Math.sin(t * 5); return [GUN(c, GPOS, { face: { eyes: "open", brows: "angry", mouth: "flat", look: [lk, -0.3] }, pose: mix(idle(t, 3), { r: MGGRIP, l: MGGRIP, lean: lk * 4 }), hold: MG_FRONT(false, t) })]; },
    top: (t) => [...Bags2D(C.S11b(t)), <Boom x={620} y={420} text="?" s={pop(t, 0.3, 9)} col="#FFFFFF" rot={8} size={150} w={200} />] },
  // 29.41 his view: no head at the corner — only the barrel
  { name: "S11c", at: A.S11c, scene: "street", p: C.S11c, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const c = C.S11c(t), p = proj(c, -0.1, 1.55, -0.15), r = 0.16 * p.f * 960 / p.z; return [P_(circ(p.px, p.py, r, r * 1.1), { stroke: { width: 10, color: "#FFFFFF", dash: [26, 18] }, opacity: 0.9 }), <Boom x={p.px - 100} y={p.py - r - 40} text="?!" s={pop(t, 0.35, 9)} col="#FFFFFF" rot={-6} size={120} w={200} />]; } },
  // 30.38 shot
  { name: "S12", at: A.S12, scene: "street", p: C.S12, enter: "cut", cam: (t) => ({ s: 1.0, x: t < 0.2 ? Math.sin(t * 120) * 14 : 0, y: 0 }),
    top: (t) => [<Flash a={t < 0.08 ? 0.6 : 0} />, <Boom x={200} y={330} text="БАХ!" s={pop(t, 0.02, 9)} col="#FFE45C" rot={-6} size={140} w={600} />] },
  // 30.86 the bullet hits the machine gun — it flies apart
  { name: "S12b", at: A.S12b, scene: "street", p: C.S12b, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 0.3 && t < 0.7 ? Math.sin(t * 110) * 14 : 0, y: 0 }),
    mid: (t) => { const c = C.S12b(t), hit = t > 0.3; return [GUN(c, nestW(-0.75, 0, -0.55), { face: hit ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: hit ? mix(idle(t, 3), { r: UPA, l: UPA, bob: -Math.abs(Math.sin(t * 6)) * 20 }) : mix(idle(t, 3), { r: [[212, 440], [150, 520], [80, 560], [20, 560]], l: [[212, 440], [150, 520], [80, 560], [20, 560]] }) })]; },
    top: (t) => [<Flash a={t > 0.3 && t < 0.4 ? 0.7 : 0} />, ...Bags2D(C.S12b(t), nestW(-0.75, 0, -0.55)), <Boom x={140} y={330} text="БДЫЩ!" s={pop(t, 0.3, 9)} col="#FF8A4A" rot={-5} size={130} w={640} />] },
  // 33.44 the gunner is left holding only the handle
  { name: "S13", at: A.S13, scene: "street", p: C.S13, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S13(t); return [GUN(c, GPOS, { face: { eyes: "open", brows: "sad", mouth: "flat", sweat: true, blinks: [0.5] }, pose: mix(idle(t, 3), { r: CHESTG, l: DOWN }), hold: HANDLE })]; },
    top: (t) => Bags2D(C.S13(t)) },
  // 34.60 the crooked barrel waves at him from the corner
  { name: "S13b", at: A.S13b, scene: "street", p: C.S13b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Boom x={300} y={360} text="ПОКА-ПОКА!" s={pop(t, 0.15, 9)} col="#FFFFFF" rot={-4} size={90} w={680} />] },
  // 35.56 it's real: 1944 — the private shows the curved barrel
  { name: "S14", at: A.S14, scene: "street", p: C.S14, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S14(t); return [SGT(c, [1.1, 0, 3.2], { face: { eyes: "smug", brows: "flat", mouth: "smirk", stache: true, look: [1, 0] }, pose: mix(idle(t, 2), { r: HIPS, l: HIPS }) }),
      HERO(c, [2.3, 0, 3.0], { face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: mix(idle(t, 1), { r: CHESTG, l: CHESTG }), hold: rifle(205, 575, -15, 1.0, { sc: 0.95, mirror: true }) })]; },
    top: (t) => [<Label x={340} y={300} w={400} size={110} text="1944" bg="#FFE45C" s={pop(t, 1.35, 9)} rot={-4} />] },
  // 37.65 the sergeant now bends barrels for the whole platoon himself
  { name: "S15", at: A.S15, scene: "street", p: C.S15, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S15(t), ph = (t % 0.85) / 0.85, u = ease(ph * 1.4), k = Math.floor(t / 0.85);
      const pile = Array.from({ length: Math.min(6, k + 1) }, (_, i) => rifle(-60 + i * 8, 900 - i * 26, -6 + rnd(i) * 12, 1.0, { sc: 0.85 })).flat();
      return [SOL(c, [3.6, 0, 3.4], { flip: true, face: { eyes: "open", brows: "up", mouth: "o" }, pose: mix(idle(t, 5), { r: CHESTG, l: CHESTG }), hold: rifle(215, 575, -10, 0, { sc: 0.9 }) }),
        SOL(c, [4.4, 0, 4.4], { flip: true, face: { eyes: "open", brows: "flat", mouth: "flat" }, pose: mix(idle(t, 7), { r: CHESTG, l: CHESTG }), hold: rifle(215, 575, -10, 0, { sc: 0.9 }) }),
        SGT(c, [2.1, 0, 3.0], { face: { eyes: "squint", brows: "angry", mouth: "teeth", stache: true, sweat: true }, pose: bendPose(t, u), hold: rifle(175, 700, 0, u, { l1: 110 }), under: pile }),
        HERO(c, [0.9, 0, 3.4], { face: { eyes: "smug", brows: "smug", mouth: "smirk", look: [1, 0] }, pose: mix(idle(t, 1), { r: HIPS, l: HIPS }) })]; },
    top: (t) => [<Boom x={420} y={1250} text="СКРЫП!" s={(t % 0.85) / 0.85 > 0.3 && (t % 0.85) / 0.85 < 0.75 ? 1 : 0} col="#FFFFFF" rot={7} size={80} w={480} />] },
  // 40.20 loop back to the start
  { name: "S16", at: A.S16, scene: "street", p: () => C.S1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), mid: () => S1mid(0), top: () => SHOTS[0].top(0) },
];
// blueprint pipe: bend b (0..1 => 0..60°), water flow, bullet position u (-1 none)
function Pipe(b, t, bu = -1, water = false) {
  const x0 = 110, y0 = 1100, L1 = 300, R = 200, ang = b * 1.05, L2 = 150, pts = [[x0, y0], [x0 + L1, y0]];
  for (let i = 1; i <= 16; i++) { const a = ang * i / 16; pts.push([x0 + L1 + R * Math.sin(a), y0 - R * (1 - Math.cos(a))]); }
  const e = pts[pts.length - 1], dx = Math.cos(ang), dy = -Math.sin(ang); pts.push([e[0] + L2 * dx, e[1] + L2 * dy]);
  const d = "M" + pts.map((p) => p.join(" ")).join(" L"), tip = pts[pts.length - 1];
  const out = [P_(d, { stroke: { width: 92, color: "#FFFFFF", cap: "butt", join: "round" } }), P_(d, { stroke: { width: 70, color: "#0B2440", cap: "butt", join: "round" } }), P_(d, { stroke: { width: 6, color: "#6AB8EE", dash: [24, 16], cap: "butt" } })];
  if (water) out.push(...Array.from({ length: 10 }, (_, i) => { const u = ((t * 2 + i / 10) % 1), x = tip[0] + dx * u * 600, y = tip[1] + dy * u * 600 + u * u * 160; return P_(circ(x, y, 20 - u * 8, 20 - u * 8), { fill: "#6AB8EE", stroke: { width: 4, color: "#FFFFFF" } }); }));
  if (bu >= 0) { // bullet runs along the pipe then flies off straight where the end points
    const u = ((t * 0.9) % 1.2); let bx, by; const n = pts.length - 1; if (u < 1) { const f = u * n, i = Math.min(n - 1, Math.floor(f)), r = f - i; bx = lerp(pts[i][0], pts[i + 1][0], r); by = lerp(pts[i][1], pts[i + 1][1], r); } else { bx = tip[0] + dx * (u - 1) * 2000; by = tip[1] + dy * (u - 1) * 2000; }
    out.push(P_(circ(bx, by, 22, 14), { fill: "#FFE45C", stroke: { width: 5, color: INK } }));
    out.push(P_(`M${tip[0] + dx * 60} ${tip[1] + dy * 60} L${tip[0] + dx * 300} ${tip[1] + dy * 300}`, { stroke: { width: 10, color: "#FFE45C", dash: [30, 20], cap: "round" } }));
  }
  return out;
}
for (const s of SHOTS) s.enter = s.enter || "cut";
