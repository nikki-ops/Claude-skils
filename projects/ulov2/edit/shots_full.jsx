// «Улавливатель» — 19 shots on the Dipper voice (51.3 s). Three.js set: scenes3.js (mtn, beach). Characters: 2D Toon + motion.mjs.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";

OUTFIT.worker = { body: "#F28C1A", shade: "#C06A10", hat: null };
OUTFIT.boss = { body: "#2A3346", shade: "#1A2130", hat: null, tie: "#C8302C" };
OUTFIT.dr1 = { body: "#5B8DE8", shade: "#3A64B8", hat: "cap" };
OUTFIT.dr2 = { body: "#8FD06A", shade: "#5FA048", hat: null };
OUTFIT.dr3 = { body: "#B79AE8", shade: "#8A70C0", hat: "visor" };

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

// same road math as scenes3.js
const xr = (z) => (z > 40 ? 22 * Math.sin((z - 40) / 28) * Math.min(1, (z - 40) / 25) : z < 0 ? -0.0016 * z * z : 0);
const yr = (z) => (z > -200 ? 0.12 * z : -24 + (z + 200) * 0.01);
const RA = 0.5236, RD = [Math.sin(RA), 0, -Math.cos(RA)], RN = [-RD[2], 0, RD[0]];
const ramp0 = () => [xr(-6) + 3.6, yr(-6), -6];
const rampP = (t) => { const p = ramp0(); return [p[0] + RD[0] * t, p[1] + 0.02 * t, p[2] + RD[2] * t]; };
const roadP = (z, lane = 2) => [xr(z) + lane, yr(z), z];
const onRamp = (t, side) => { const p = rampP(t); return [p[0] + RN[0] * side, p[1], p[2] + RN[2] * side]; };   // side: + right

// --- props / lettering ---
const HELMET = (col = "#F2C21A") => [P_("M170 120 C170 30 430 30 430 120 Z", { fill: col, stroke: { width: 8, color: INK } }), <rect x={150} y={108} width={300} height={26} radius={10} fill={col} strokeColor={INK} strokeWidth={7} />];
const VEST = [P_("M215 470 L230 690 M385 470 L370 690", { stroke: { width: 14, color: "#E8F0A0", cap: "round" } })];
const SHOVEL = (rot = 0) => [<frame x={340} y={360} width={300} height={500} layout="none" origin="center" animate={S(1, rot)}>{P_("M60 40 L220 420", { stroke: { width: 16, color: "#8A5A30", cap: "round" } })}{P_("M190 400 C220 390 260 430 250 480 C210 490 180 470 175 430 Z", { fill: "#9AA0AA", stroke: { width: 7, color: INK } })}</frame>];
const PHONE = [<rect x={380} y={470} width={100} height={160} radius={14} fill="#2A2A36" strokeColor={INK} strokeWidth={7} />, <rect x={392} y={484} width={76} height={120} radius={6} fill="#8FD0F0" />];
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
function Speedo({ x, y, v, s = 1, shake = 0 }) {
  const a = (-210 + (v / 160) * 240) * Math.PI / 180;
  return <frame x={x + shake} y={y} width={420} height={420} layout="none" origin="center" animate={S(s)}>
    {P_(circ(210, 210, 200), { fill: "#1E1A22", stroke: { width: 12, color: INK } })}{P_(circ(210, 210, 178), { stroke: { width: 6, color: "#55505E" } })}
    {Array.from({ length: 9 }, (_, i) => { const b = (-210 + i * 30) * Math.PI / 180; return P_(`M${210 + Math.cos(b) * 150} ${210 + Math.sin(b) * 150} L${210 + Math.cos(b) * 176} ${210 + Math.sin(b) * 176}`, { stroke: { width: 8, color: i >= 6 ? "#FF4A3A" : "#F2F2F2", cap: "round" } }); })}
    {P_(`M210 210 L${210 + Math.cos(a) * 150} ${210 + Math.sin(a) * 150}`, { stroke: { width: 12, color: "#FF4A3A", cap: "round" } })}{P_(circ(210, 210, 18), { fill: "#F2F2F2" })}
    <text x={0} y={270} width={420} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={72} color="#FFFFFF">{String(Math.round(v))}</text>
    <text x={0} y={350} width={420} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={30} color="#AAA4B4">км/ч</text></frame>;
}
const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]], FWD = [[212, 440], [120, 520], [70, 560], [20, 560]];

// ---------- v2: everyone acts. Hand props (handR/handL) are drawn at the hand, +x = along the forearm ----------
const H_SHOVEL = [P_("M240 300 L470 300", { stroke: { width: 15, color: "#8A5A30", cap: "round" } }), P_("M455 262 C515 250 548 300 535 350 C498 362 462 344 458 326 Z", { fill: "#9AA0AA", stroke: { width: 7, color: INK } })];
const H_SHOVEL_FULL = [...H_SHOVEL, ...[0, 1, 2, 3].map((i) => P_(circ(490 + (i % 2) * 18, 285 + i * 8, 11, 8), { fill: "#8A8378", stroke: { width: 4, color: INK } }))];
const H_PHONE = [<rect x={262} y={230} width={80} height={130} radius={12} fill="#2A2A36" strokeColor={INK} strokeWidth={6} />, <rect x={272} y={242} width={60} height={100} radius={6} fill="#8FD0F0" />];
const H_PAPER = [<rect x={300} y={210} width={190} height={240} radius={8} fill="#FBF6E6" strokeColor={INK} strokeWidth={6} />, <text x={300} y={240} width={190} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={30} color="#D21E34">ПРИКАЗ</text>,
  ...[0, 1, 2, 3].map((i) => <rect x={320} y={300 + i * 30} width={150 - (i % 2) * 40} height={10} radius={5} fill="#BFB8A4" />)];
const H_CUP = [<rect x={290} y={240} width={70} height={90} radius={10} fill="#F2F2EE" strokeColor={INK} strokeWidth={6} />, <rect x={290} y={262} width={70} height={22} fill="#8A5A30" />, P_("M300 230 C305 205 325 215 320 190", { stroke: { width: 6, color: "#DDDDDD", cap: "round" } })];
const W_GRIP = [[212, 440], [150, 520], [200, 560], [280, 560]];         // both hands forward on a wheel/handle
const HANDS_UP = [[212, 440], [110, 400], [90, 300], [120, 200]];
// screen position of a point in a Toon's local 600x1000 box
const toScreen = (st, lx, ly, flip = false) => ({ x: st.x + 300 + (flip ? -1 : 1) * (lx - 300) * st.s, y: st.y + 500 + (ly - 500) * st.s });
// a burst of 2D stones flying from (x,y): dir +1 right / -1 left
function Stones({ t, t0, x, y, dir = 1, n = 9, s = 1, up = 1 }) {
  const u = t - t0; if (u < 0 || u > 1.1) return null;
  return <frame x={0} y={0} width={1080} height={1920} layout="none">{Array.from({ length: n }, (_, i) => { const vx = dir * (180 + 260 * ((i * 37) % 10) / 10) * s, vy = -(380 + 300 * ((i * 53) % 10) / 10) * s * up;
    const px = x + vx * u, py = y + vy * u + 1500 * s * u * u; const r = (12 + (i % 4) * 5) * s;
    return P_(`M${px - r} ${py} L${px - r * 0.3} ${py - r} L${px + r} ${py - r * 0.4} L${px + r * 0.6} ${py + r * 0.8} L${px - r * 0.6} ${py + r * 0.7} Z`, { fill: i % 3 ? "#8A8378" : "#6E685E", stroke: { width: 4 * s, color: INK } }); })}</frame>;
}
const Flash = ({ on }) => (on ? <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={0.75} /> : null);
// cab window frame + wheel for in-cab close-ups
const CabOverlay = ({ t, shake = 0 }) => [<rect x={0} y={1300} width={1080} height={620} fill="#2A2730" />, <rect x={0} y={1280} width={1080} height={40} radius={10} fill="#3A3742" />, <rect x={-40} y={-40} width={1160} height={2000} fill="none" strokeColor="#2A2A30" strokeWidth={150} />,
  <frame x={0} y={1180 + Math.sin(t * 40) * shake} width={1080} height={540} layout="none">{P_(circ(540, 300, 300, 300), { stroke: { width: 46, color: "#55505E" } })}{P_(circ(540, 300, 300, 300), { stroke: { width: 8, color: INK } })}{P_("M240 300 L840 300 M540 300 L540 600", { stroke: { width: 34, color: "#55505E" } })}{P_(circ(540, 300, 60, 60), { fill: "#6A6574", stroke: { width: 6, color: INK } })}</frame>];
function Pedal({ t, t0, t1 }) {   // close-up: shoe presses the brake pedal and it sinks to the floor
  const u = cl((t - t0) / (t1 - t0)), py = lerp(900, 1500, u * u);
  return <frame x={0} y={0} width={1080} height={1920} layout="none">
    <rect x={0} y={0} width={1080} height={1920} fill="#1C1A20" /><rect x={0} y={1560} width={1080} height={360} fill="#2A2730" />
    <rect x={330} y={py} width={420} height={110} radius={20} fill="#55525E" strokeColor={INK} strokeWidth={10} />{P_(`M540 ${py + 110} L540 1560`, { stroke: { width: 26, color: "#3A3742" } })}
    {P_(`M${380} ${py - 330} C430 ${py - 120} 480 ${py - 30} 520 ${py - 10} L780 ${py - 10} C800 ${py - 60} 760 ${py - 120} 700 ${py - 130} L600 ${py - 140} C560 ${py - 250} 540 ${py - 330} 530 ${py - 420} Z`, { fill: "#1E1418", stroke: { width: 8, color: "#000" } })}
    <rect x={430} y={0} width={110} height={py - 330} fill="#2A3346" /></frame>;
}

const A = { U1: 0, U2: 2.75, U3: 4.81, U4: 8.59, U5: 11.52, U6: 15.10, U7: 16.38, U7b: 17.85, U8: 18.86, U9: 21.68, U10: 22.89, U11: 24.50, U12: 28.34, U13: 31.18, U14: 33.79, U15: 36.08, U16: 37.67, U17: 39.31, U18: 42.59, U19: 47.01, U20: 48.29, U21: 51.35 };
export const T = 51.55;
export const CAP_Y = 1730;
const G = { grade: 3 };
const look = (eye, tgt, fov = 50) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const WPOS = onRamp(6.2, -1.6);
export const C = {
  U1: (t) => { const e = onRamp(2.2 + t * 0.25, -2.4), g = onRamp(9, -0.8); return { ...look([e[0], e[1] + 1.7, e[2]], [g[0], g[1] + 1.3, g[2]], 52), dz: 15, tilt: key([[0, 0.5], [1.5, 0.9]], t) }; },
  U2: (t) => { const a = rampP(0), b = rampP(70); return { ...look([a[0] - 14, a[1] + key([[0, 9], [2, 12]], t), a[2] + 18], [lerp(a[0], b[0], 0.6), b[1] + 2, lerp(a[2], b[2], 0.6)], 55), dz: 15, tilt: 0.9 }; },
  U3: (t) => { const e = onRamp(2.6, -2.6), g = onRamp(8, 0.4); return { ...look([e[0], e[1] + 1.6, e[2]], [g[0], g[1] + 1.5, g[2]], 50) }; },
  U4: (t) => { const s = rampP(2); return { ...look([s[0] - 6, s[1] + 2.2, s[2] + key([[0, 10], [2.9, 8.5]], t)], [s[0] + 3, s[1] + 2.4, s[2] - 2], 55) }; },
  U5: (t) => ({ ...look([key([[0, 80], [3.6, 50]], t), key([[0, 150], [3.6, 100]], t), key([[0, 300], [3.6, 250]], t)], [-10, -20, -60], 58), fm: "road", fu: key([[0, 200], [3.6, 165]], t), fspd: 3 }),
  U6: (t) => { const z = 84 - t * 5, r = roadP(z); return { ...look([r[0] + 2, r[1] + 3.0, r[2] + 6], [r[0] + 1.5, r[1] + 2.0, r[2] - 30], 60) }; },
  U7: (t) => { const z = 60 - t * 6, r = roadP(z); return { ...look([r[0] + 2.6, r[1] + 0.9, r[2] - 6.6], [r[0] + 1.1, r[1] + 0.6, r[2] - 5.0], 45), fm: "road", fu: z, fspd: 6, fglow: key([[0, 0.6], [1.4, 1.2]], t), smoke: key([[0.4, 0], [1.4, 0.9]], t), smokeOn: "fura" }; },
  U8: (t) => { const z = key([[0, 48], [2.8, 10]], t), r = roadP(z); return { ...look([r[0] - 9, r[1] + 3, r[2] - 14 - t * 2], [r[0], r[1] + 2, r[2]], 55), fm: "road", fu: z, fspd: 12, fglow: 1.2, smoke: 0.8, smokeOn: "fura" }; },
  U9: (t) => { const w = WPOS; return { ...look([w[0] - 1.4, w[1] + 1.6, w[2] + 4.0], [w[0], w[1] + 1.55, w[2]], 50) }; },
  U10: (t) => { const w = onRamp(4.2, -1.2); return { ...look([w[0] - 2.4, w[1] + 1.3, w[2] + 3.0], [w[0] + 0.2, w[1] + 0.7, w[2] - 0.4], 52) }; },
  U11: (t) => ({ cx: 0.3, cy: 1.3, cz: 4.4, tx: 0, ty: 0.85, tz: 0, fov: 52, ...G }),
  U12: (t) => { const u = key([[0, 2], [2.6, 15]], t), p = rampP(u), e = rampP(24); return { ...look([e[0] - RN[0] * 2.5, e[1] + 2.6, e[2] - RN[2] * 2.5], [p[0], p[1] + 1.6, p[2]], 48), fm: "ramp", fu: u, fsink: key([[0, 0], [2.6, 0.55]], t), fspd: key([[0, 8], [2.6, 0]], t), fountain: key([[0, 1], [2.4, 0.2]], t), fsrc: "fura" }; },
  U13: (t) => U3cam(t),
  U14: (t) => { const z = 110 - t * 4, r = roadP(z); return { ...look([r[0] + 2, r[1] + 2.2, r[2] + 6], [r[0] + 2, r[1] + 1.6, r[2] - 30], 60) }; },
  U15: (t) => { const z = 80 - t * 6, r = roadP(z); return { ...look([r[0] + 2.4, r[1] + 0.7, r[2] - 3.4], [r[0] + 1.0, r[1] + 0.45, r[2] - 1.8], 45), sm: "road", su: z, sspd: 6, sglow: 1.2, smoke: 1, smokeOn: "svc" }; },
  U16: (t) => { const z = 70 - t * 8, r = roadP(z); return { ...look([r[0] + 2, r[1] + 2.2, r[2] + 6], [r[0] + 1, r[1] + 1.2, r[2] - 30], 60) }; },
  U17: (t) => { const z = key([[0, 50], [3.3, 14]], t), r = roadP(z); return { ...look([r[0] + 0.2, r[1] + 2.3, r[2] - 1.2], [r[0] - 6, r[1] - 2, r[2] - 50], 62), sm: "road", su: z, sspd: 12, sglow: 1.2 }; },
  U18: (t) => { const A0 = roadP(14), A1 = roadP(2), A2 = rampP(0), A3 = rampP(21); const bz = (u) => { const m = 1 - u; return [0, 1, 2].map((k) => m * m * m * A0[k] + 3 * m * m * u * A1[k] + 3 * m * u * u * A2[k] + u * u * u * A3[k]); };
    const u = key([[0, 0], [1.4, 0.45], [3.8, 1]], t), p = bz(u), q = bz(Math.min(1, u + 0.02)), yaw = Math.atan2(-(q[0] - p[0]), -(q[2] - p[2])), onR = u > 0.42;
    return { ...look([p[0] - 11, p[1] + 5, p[2] + 12], [p[0], p[1] + 0.8, p[2]], 52), sm: "pt", spx: p[0], spy: p[1], spz: p[2], syaw: yaw, ssink: onR ? key([[1.4, 0], [3.7, 0.5]], t) : 0, sspd: key([[0, 12], [1.4, 10], [3.8, 0]], t), fountain: onR ? key([[1.3, 1], [3.6, 0.6], [4.4, 0]], t) : 0, fsrc: "svc", sglow: 1 }; },
  U19: (t) => { const p = rampP(21); return { ...look([p[0] + RD[0] * 12 - RN[0] * 5, p[1] + 2.0, p[2] + RD[2] * 12 - RN[2] * 5], [p[0] + RD[0] * 3.5 + RN[0] * 0.5, p[1] + 1.0, p[2] + RD[2] * 3.5 + RN[2] * 0.5], 55), sm: "ramp", su: 21, ssink: 0.5 }; },
};
const U3cam = C.U3;
const YAW = { U1: 14, U2: -12, U3: -15, U4: 13, U5: 10, U6: -10, U7: 16, U8: -14, U9: 15, U10: -14, U11: 18, U12: 12, U13: 15, U14: -10, U15: -16, U16: 10, U17: 9, U18: -12, U19: 14 };
const vary = (name) => { const f = C[name], a = YAW[name] * Math.PI / 180; return (t) => { const c = f(t), dx = c.cx - c.tx, dz = c.cz - c.tz, ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, cx: c.tx + dx * ca - dz * sa, cz: c.tz + dx * sa + dz * ca, cy: c.cy + (c.cy - c.ty) * 0.12, fov: (c.fov ?? 50) - 3 }; }; };
for (const k of Object.keys(YAW)) C[k] = vary(k);
const WORKER = (c, Pp, extra = {}, t = 0) => <Toon env="skin" {...stand(c, Pp[0], Pp[1], Pp[2], 1.7)} o="worker" dur={4} face={{ eyes: "smug", brows: "smug", mouth: "smirk" }} hold={[...HELMET(), ...VEST]} pose={mix(idle(t, 1), { r: gesture(t, 2), l: HIPS })} {...extra} />;
const BOSS = (c, Pp, extra = {}, t = 0) => <Toon env="skin" {...stand(c, Pp[0], Pp[1], Pp[2], 1.75)} o="boss" dur={4} face={{ eyes: "open", brows: "angry", mouth: "teeth", glasses: true }} hold={HELMET("#F2F2F2")} pose={mix(idle(t, 3), { r: gesture(t, 1, ["point", "fwd", "up", "point"]), l: HIPS })} {...extra} />;
// shovel cycle: 0 scoop (crouch, blade down) .. 0.55 lift .. 0.75 throw (arms up-forward) .. 1
const SC_DN = [[212, 440], [170, 560], [210, 650], [280, 690]], SC_UP = [[212, 440], [150, 400], [170, 300], [240, 250]];
const shovelPose = (ph) => mix(crouch(ph < 0.5 ? 0.45 * (1 - Math.abs(ph - 0.25) * 2) + 0.1 : 0), { lean: ph < 0.5 ? 14 : ph < 0.8 ? -10 : 0,
  r: armSeq(ph, [[0, SC_DN], [0.5, SC_DN], [0.72, SC_UP], [1, SC_DN]]), l: armSeq(ph, [[0, [[212, 440], [200, 560], [250, 620], [300, 640]]], [0.5, [[212, 440], [200, 560], [250, 620], [300, 640]]], [0.72, [[212, 440], [180, 440], [220, 360], [280, 330]]], [1, [[212, 440], [200, 560], [250, 620], [300, 640]]]]) });
const shoveler = (c, Pp, t, per, flip, face, extraHold = [], o = "worker", HAT = HELMET()) => { const ph = (t % per) / per, st = stand(c, Pp[0], Pp[1], Pp[2], o === "boss" ? 1.75 : 1.7);
  const hand = toScreen(st, 560, 260, flip);
  return [<Toon env="skin" {...st} o={o} dur={4} flip={flip} face={face} pose={shovelPose(ph)} handR={ph < 0.7 ? H_SHOVEL_FULL : H_SHOVEL} hold={[...HAT, ...extraHold]} />,
    <Stones t={t % per} t0={0.72 * per} x={hand.x} y={hand.y} dir={flip ? -1 : 1} s={st.s * 1.4} />]; };

export const SHOTS = [
  // 0.00 hook: worker throws gravel with full swings, dump truck pours behind him
  { name: "U1", at: A.U1, scene: "mtn", p: C.U1, cam: (t) => ({ s: key([[0, 1.0], [2.7, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => shoveler(C.U1(t), WPOS, t, 0.9, false, { eyes: "squint", brows: "angry", mouth: "teeth" }, VEST) },
  // 2.75 the ramp: 100 m into a dead end (worker small, still throwing)
  { name: "U2", at: A.U2, scene: "mtn", p: C.U2, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => shoveler(C.U2(t), onRamp(10, -2), t, 0.9, false, { eyes: "smug", brows: "smug", mouth: "smirk" }, VEST),
    top: (t) => [<Label x={290} y={250} w={500} size={70} text="100 М" bg="#FFE45C" s={pop(t, 0.2, 9)} rot={-4} />, <Label x={290} y={1560} w={500} size={64} text="ТУПИК" bg="#D21E34" fg="#FFFFFF" s={pop(t, 1.2, 9)} rot={3} />] },
  // 4.81 boss storms in, turns purple, points, kicks the gravel
  { name: "U3", at: A.U3, scene: "mtn", p: C.U3, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 3.0 && t < 3.25 ? Math.sin(t * 80) * 10 : 0, y: 0 }),
    mid: (t) => { const c = C.U3(t), bp = along(t, 0, 1.3, onRamp(13, 3.6), onRamp(8.4, 1.0)), wp = onRamp(6.6, -0.9), st = stand(c, bp[0], bp[1], bp[2], 1.75), foot = toScreen(st, 360, 960);
      const purple = cl((t - 2.3) / 0.5);
      return [<Toon env="skin" {...st} o="boss" dur={4} flip={bp[3]} tint={purple > 0.5 ? "#9A5AC8" : null} face={{ eyes: purple > 0.5 ? "squint" : "open", brows: "angry", mouth: "teeth", glasses: true, look: [-1, 0] }} hold={HELMET("#F2F2F2")}
          pose={bp[3] ? mix(walk(t, 2), { r: "fwd" && [[212, 440], [150, 520], [120, 600], [150, 660]] }) : t > 2.9 && t < 3.4 ? mix(kneeUp(Math.sin((t - 2.9) / 0.5 * Math.PI), "r"), { lean: -8, r: HIPS, l: HIPS }) : mix(idle(t, 3), { lean: Math.sin(t * 9) * 3, r: armLoop(t, [[0, "point"], [0.2, "fwd"], [0.4, "point"]]), l: HIPS })} />,
        WORKER(c, wp, { face: { eyes: "open", brows: "up", mouth: "o", look: [1, 0] }, handR: H_SHOVEL, pose: mix(idle(t, 1), { lean: -6, r: W_GRIP, l: HIPS }) }, t),
        <Stones t={t} t0={3.1} x={foot.x} y={foot.y} dir={-1} n={12} s={st.s * 1.6} />]; },
    top: (t) => [<Boom x={210} y={150} text="ДЕНЬГИ В ПЕСОК!" s={pop(t, 2.64, 9)} rot={-6} size={84} w={660} />] },
  // 8.59 drivers walk up, one takes a selfie with the sign (flash), others crack up
  { name: "U4", at: A.U4, scene: "mtn", p: C.U4, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.9, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.U4(t), s = rampP(2); return [["dr1", -2.6, 0.5, 0], ["dr2", -0.6, 1.8, 0.3], ["dr3", 1.4, 0.6, 0.15]].map(([o, dx, dz, d], i) => {
      const goal = [s[0] - 3.2 + dx * 0.8, s[1], s[2] + 5.2 + dz * 0.4], start = [goal[0] - 6, goal[1], goal[2] + 3], w = along(t, d, d + 1.1, start, goal);
      const pose = w[3] ? walk(t + i * 0.3, 1.8) : i === 1 ? mix(idle(t, 2), { r: HANDS_UP, lean: -6 }) : laughPose(t, i * 1.3);
      return <Toon env="skin" {...stand(c, w[0], w[1], w[2], 1.7)} o={o} dur={4} face={{ eyes: w[3] ? "open" : "happy", brows: "up", mouth: "grin", look: i === 1 ? [0.6, -1] : [0, 0] }} pose={pose} handR={i === 1 && !w[3] ? H_PHONE : []} />; }); },
    top: (t) => [<Boom x={230} y={170} text="ХА-ХА-ХА" s={pop(t, 1.2, 9)} col="#FFFFFF" rot={-5} />, <Flash on={(t > 1.7 && t < 1.82) || (t > 2.3 && t < 2.42)} />] },
  // 11.52 serpentine, city below
  { name: "U5", at: A.U5, scene: "mtn", p: C.U5, enter: "fade", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={190} y={230} w={700} size={60} text="12 КМ СПУСКА" bg="#FFFFFF" s={pop(t, 1.22, 9)} rot={-3} />, <Label x={300} y={1560} w={480} size={64} text="ГОРОД" bg="#FFE45C" s={pop(t, 2.69, 9)} rot={3} />] },
  // 15.10 in the truck cab: the driver rides the brakes, starts to worry
  { name: "U6", at: A.U6, scene: "mtn", p: C.U6, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 30) * 2, y: 0 }),
    top: (t) => [<Toon env="skin" x={180} y={640} s={1.35} o="dr3" dur={2} face={{ eyes: t < 0.7 ? "open" : "shock", brows: "up", mouth: t < 0.7 ? "flat" : "o", look: [0, 1], sweat: t > 0.7 }} pose={mix(idle(t, 1), { r: W_GRIP, l: W_GRIP, lean: Math.sin(t * 6) * 2 })} />, ...CabOverlay({ t, shake: 3 })] },
  // 16.38 brake discs glow red
  { name: "U7", at: A.U7, scene: "mtn", p: C.U7, enter: "cut", cam: (t) => ({ s: 1.04, x: Math.sin(t * 40) * 3, y: 0 }),
    top: (t) => [<Boom x={220} y={240} text="ТОРМОЗА ГОРЯТ" s={pop(t, 0.3, 9) * 0.85} col="#FF6A3A" rot={-4} size={90} />] },
  // 17.85 the brake pedal goes to the floor
  { name: "U7b", at: A.U7b, scene: "mtn", p: C.U7, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Pedal t={t} t0={0.1} t1={0.8} />, <Boom x={220} y={300} text="НЕ ДЕРЖАТ!" s={pop(t, 0.6, 9)} col="#FF6A3A" rot={-5} size={96} />] },
  // 18.86 the truck runs away: 100 → 120
  { name: "U8", at: A.U8, scene: "mtn", p: C.U8, enter: "whip", cam: (t) => ({ s: 1.02, x: Math.sin(t * 50) * 6, y: Math.sin(t * 43) * 4 }),
    top: (t) => [<Speedo x={330} y={200} v={t < 1.0 ? key([[0, 85], [1.0, 100]], t) : key([[1.0, 100], [2.1, 120]], t)} s={0.95} shake={Math.sin(t * 60) * 4} />] },
  // 21.68 the worker's secret: taps his helmet, winks
  { name: "U9", at: A.U9, scene: "mtn", blur: 6, p: C.U9, enter: "cut", cam: (t) => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => { const c = C.U9(t); return [WORKER(c, WPOS, { face: { eyes: t > 0.6 ? "smug" : "open", brows: "smug", mouth: "grin", look: [0, 0] }, handL: H_SHOVEL, pose: mix(idle(t, 2), { lean: -4, r: armSeq(t, [[0, "hip"], [0.35, [[212, 440], [130, 380], [150, 250], [220, 150]]]]), l: [[212, 440], [192, 540], [178, 630], [176, 700]] }) }, t)]; },
    top: (t) => [<Label x={290} y={230} w={500} size={70} text="СЕКРЕТ" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={4} />] },
  // 22.89 he crouches and lets the loose gravel run through his fingers
  { name: "U10", at: A.U10, scene: "mtn", p: C.U10, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.6, 1.08]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.U10(t), pp = onRamp(4.2, -1.2), st = stand(c, pp[0], pp[1], pp[2], 1.7), hand = toScreen(st, 330, 560);
      return [<Toon env="skin" {...st} o="worker" dur={2} face={{ eyes: "smug", brows: "smug", mouth: "smirk", look: [0.5, 1] }} hold={[...HELMET(), ...VEST]} pose={mix(crouch(0.8), { lean: 10, r: armSeq(t, [[0, [[212, 440], [170, 600], [230, 700], [300, 720]]], [0.6, [[212, 440], [170, 520], [240, 560], [320, 540]]]]), l: HIPS })} />,
        ...(t > 0.6 ? Array.from({ length: 8 }, (_, i) => { const u = ((t - 0.6) * 1.4 + i / 8) % 1, x = hand.x + (i % 3 - 1) * 14 * st.s, y = hand.y + u * 260 * st.s; return P_(circ(x, y, 10 * st.s, 8 * st.s), { fill: "#8A8378", stroke: { width: 3, color: INK } }); }) : [])]; },
    top: (t) => [<Label x={170} y={250} w={740} size={58} text="НЕ УТРАМБОВАН" bg="#FFFFFF" s={pop(t, 0.6, 9)} rot={-3} />] },
  // 24.50 beach: he runs, the legs sink, he slows and gets stuck
  { name: "U11", at: A.U11, scene: "beach", p: C.U11, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.U11(t), x = key([[0, -1.3], [2.2, 0.2], [3.8, 0.5]], t), sink = key([[1.7, 0], [3.0, 0.3]], t), st = stand(c, x, -sink, 0, 1.7), gy = st.y + 500 + 470 * st.s;
      return [<Toon env="skin" {...st} o="dr1" dur={4} face={t < 1.97 ? { eyes: "happy", brows: "up", mouth: "grin" } : { eyes: "shock", brows: "up", mouth: "o", sweat: true }} pose={t < 3.0 ? walk(t, t < 1.97 ? 2.4 : 1.0, t < 1.97 ? 1.2 : 0.5) : mix(idle(t, 1), { r: HANDS_UP, l: HANDS_UP, lean: Math.sin(t * 12) * 6 })} />,
        P_(`M0 ${gy} C300 ${gy - 20} 780 ${gy - 20} 1080 ${gy} L1080 1920 L0 1920 Z`, { fill: "#E2C98E" }), ...[0, 1, 2].map((k) => P_(circ(st.x + 300 + (k - 1) * 70 * st.s, gy - 6, 40 * st.s, 12 * st.s), { fill: "#D2B67A" }))]; },
    top: (t) => [<Label x={220} y={240} w={640} size={60} text="КАК ПЕСОК" bg="#FFE45C" s={pop(t, 0.6, 9)} rot={-3} />, <Boom x={220} y={430} text="ВЯЗНУТ!" s={pop(t, 2.2, 9)} col="#FFFFFF" rot={6} size={96} />] },
  // 28.34 front view: the truck ploughs into the gravel and stops
  { name: "U12", at: A.U12, scene: "mtn", p: C.U12, enter: "whip", cam: (t) => ({ s: 1.02, x: Math.sin(t * 30) * 6 * (1 - cl(t / 2.6)), y: 0 }),
    top: (t) => [<Speedo x={640} y={170} v={key([[0, 110], [2.6, 0]], t)} s={0.6} />, <Boom x={180} y={300} text="ХРУСТ!" s={pop(t, 0.3, 9) * 0.9} col="#FFFFFF" rot={-6} />] },
  // 31.18 boss shoves the order into the worker's face, worker shrugs
  { name: "U13", at: A.U13, scene: "mtn", p: C.U13, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.U13(t), wp = onRamp(6.6, -0.9), bp = onRamp(8.0, 0.5); return [
      BOSS(c, bp, { face: { eyes: "smug", brows: "angry", mouth: "talk", talk: [[0.2, 2.4]], glasses: true, look: [-1, 0] }, handR: H_PAPER, pose: mix(idle(t, 3), { lean: -6, r: armSeq(t, [[0, "hip"], [0.4, [[212, 440], [120, 470], [40, 440], [-40, 420]]]]), l: HIPS }) }, t),
      WORKER(c, wp, { face: { eyes: "smug", brows: "up", mouth: "flat", look: [1, 0] }, handR: H_SHOVEL, pose: mix(idle(t, 1), { r: t > 1.4 ? HANDS_UP : W_GRIP, l: t > 1.4 ? HANDS_UP : HIPS }) }, t)]; },
    top: (t) => [<Label x={170} y={230} w={740} size={50} text="ПН: ЗАКАТАТЬ АСФАЛЬТОМ" bg="#FFFFFF" s={pop(t, 0.8, 9)} rot={-3} />] },
  // 33.79 Friday: the boss drives down himself, sipping coffee
  { name: "U14", at: A.U14, scene: "mtn", p: C.U14, enter: "fade", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Toon env="skin" x={180} y={640} s={1.35} o="boss" dur={2} face={{ eyes: "smug", brows: "smug", mouth: "smirk", glasses: true, blinks: [1.2] }} hold={HELMET("#F2F2F2")} handR={H_CUP} pose={mix(idle(t, 1), { r: armLoop(t, [[0, [[212, 440], [150, 520], [200, 520], [260, 470]]], [0.9, [[212, 440], [150, 450], [210, 380], [250, 330]]], [1.8, [[212, 440], [150, 520], [200, 520], [260, 470]]]]), l: W_GRIP })} />,
      ...CabOverlay({ t }), <Label x={290} y={200} w={500} size={70} text="ПЯТНИЦА" bg="#FFE45C" s={pop(t, 0.2, 9)} rot={-4} />] },
  // 36.08 smoke from his wheels
  { name: "U15", at: A.U15, scene: "mtn", p: C.U15, enter: "cut", cam: (t) => ({ s: 1.04, x: Math.sin(t * 40) * 3, y: 0 }),
    top: (t) => [<Boom x={220} y={240} text="ЗАПАХ ГАРИ" s={pop(t, 0.6, 9) * 0.9} col="#FF6A3A" rot={-4} size={96} />] },
  // 37.67 his pedal goes to the floor, coffee flies
  { name: "U16", at: A.U16, scene: "mtn", p: C.U16, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.sin(t * 50) * 6, y: 0 }),
    top: (t) => t < 0.8 ? [<Pedal t={t} t0={0.05} t1={0.7} />] : [<Toon env="skin" x={180} y={640} s={1.35} o="boss" dur={2} face={{ eyes: "shock", brows: "up", mouth: "o", glasses: true, sweat: true }} hold={HELMET("#F2F2F2")} pose={mix(idle(t, 1), { r: HANDS_UP, l: W_GRIP, lean: -6 })} />,
      ...CabOverlay({ t, shake: 8 }), P_(`M${700 + (t - 0.8) * 300} ${600 - (t - 0.8) * 500} l60 0 l-10 80 l-40 0 Z`, { fill: "#F2F2EE", stroke: { width: 6, color: INK } }), <Boom x={220} y={240} text="ТОРМОЗ В ПОЛ!" s={pop(t, 0.8, 9)} col="#FFFFFF" rot={-5} size={90} />] },
  // 39.31 110 km/h; city ahead; 41.19 the ramp on the right
  { name: "U17", at: A.U17, scene: "mtn", p: C.U17, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 50) * 5, y: Math.sin(t * 41) * 3 }),
    top: (t) => [<Speedo x={60} y={1260} v={110} s={0.7} shake={Math.sin(t * 60) * 4} />, t > 1.88 ? P_(`M${760} ${key([[1.88, 900], [3.2, 1000]], t)} l120 0 l0 -60 l90 100 l-90 100 l0 -60 l-120 0 Z`, { fill: "#2E9E4E", stroke: { width: 8, color: INK } }) : null,
      <Label x={560} y={230} w={460} size={60} text="ТУПИК" bg="#2E9E4E" fg="#FFFFFF" s={pop(t, 1.88, 9)} rot={4} />] },
  // 42.59 he swerves in, gravel fountain, sinks to the hubs... and stops
  { name: "U18", at: A.U18, scene: "mtn", p: C.U18, enter: "cut", cam: (t) => ({ s: 1.02, x: t > 0.9 && t < 3.8 ? Math.sin(t * 60) * 8 * (1 - (t - 0.9) / 2.9) : 0, y: 0 }),
    top: (t) => [<Boom x={220} y={260} text="ХРУСТ!" s={pop(t, 0.85, 1.2)} col="#FFFFFF" rot={-6} />, <Label x={290} y={1560} w={500} size={66} text="СТОП." bg="#2E9E4E" fg="#FFFFFF" s={pop(t, 3.8, 9)} rot={-3} />] },
  // 47.01 one metre from the end: boss climbs out knee-deep, worker strolls up with the shovel
  { name: "U19", at: A.U19, scene: "mtn", p: C.U19, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.3, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.U19(t), p = rampP(21), q = [p[0] - RN[0] * 1.9 + RD[0] * 4.2, p[1] - 0.45, p[2] - RN[2] * 1.9 + RD[2] * 4.2], st = stand(c, q[0], q[1], q[2], 1.75), gy = st.y + 500 + 300 * st.s;
      const wq = along(t, 0, 1.0, [q[0] - RN[0] * 4.5, q[1] + 0.45, q[2] - RN[2] * 4.5], [q[0] - RN[0] * 1.4 + RD[0] * 0.3, q[1] + 0.45, q[2] - RN[2] * 1.4 + RD[2] * 0.3]);
      return [<Toon env="skin" {...st} o="boss" dur={2} face={{ eyes: "shock", brows: "up", mouth: "o", glasses: true, sweat: true }} hold={HELMET("#F2F2F2")} pose={mix(idle(t, 1), { lean: Math.sin(t * 14) * 4, r: HANDS_UP, l: HANDS_UP })} />,
        ...Array.from({ length: 14 }, (_, i) => P_(circ(st.x + 300 + (i - 7) * 26 * st.s, gy + (i % 3) * 6 * st.s, 18 * st.s, 12 * st.s), { fill: i % 2 ? "#8A8378" : "#6E685E", stroke: { width: 3, color: INK } })),
        WORKER(c, wq, { flip: wq[3], face: { eyes: "smug", brows: "smug", mouth: "grin", look: [-1, 0] }, handR: H_SHOVEL, pose: wq[3] ? walk(t, 1.6) : mix(idle(t, 1), { r: W_GRIP, l: HIPS }) }, t)]; },
    top: (t) => [<Label x={340} y={230} w={400} size={80} text="1 М" bg="#FFE45C" s={pop(t, 0.2, 9)} rot={-4} />] },
  // 48.29 Monday: no asphalt — the boss himself shovels gravel next to the worker
  { name: "U20", at: A.U20, scene: "mtn", p: (t) => C.U1(t * 0.6), enter: "fade", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.U1(t * 0.6); return [...shoveler(c, onRamp(8.0, -2.15), t + 0.4, 1.1, false, { eyes: "squint", brows: "sad", mouth: "flat", glasses: true, sweat: true }, [], "boss", HELMET("#F2F2F2")),
      ...shoveler(c, WPOS, t, 0.9, false, { eyes: "smug", brows: "smug", mouth: "grin" }, VEST)]; },
    top: (t) => [<Label x={190} y={600} w={700} size={64} text="ПН: ЕЩЁ ГРАВИЙ" bg="#FFE45C" s={pop(t, 1.79, 1.2)} rot={-3} />] },
  // 51.35 loop: identical to the first frame
  { name: "U21", at: A.U21, scene: "mtn", p: () => C.U1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => shoveler(C.U1(0), WPOS, 0, 0.9, false, { eyes: "squint", brows: "angry", mouth: "teeth" }, VEST) },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
