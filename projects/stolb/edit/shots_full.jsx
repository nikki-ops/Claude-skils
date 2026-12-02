// «Столб, который ломается» — 30.56 s, Dipper. Three.js set: scenes3.js (highway + breakaway pole).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.dor = { body: "#F26A1E", shade: "#C84E10", hat: null };
OUTFIT.boss = { body: "#3A3A4A", shade: "#26262E", hat: null, tie: "#D21E34" };
OUTFIT.drv = { body: "#6AB8EE", shade: "#3A88C0", hat: null };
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
const REACH_ = [[212, 440], [130, 460], [70, 470], [20, 450]];
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], CHEST = [[212, 440], [170, 520], [225, 545], [280, 530]], WHEEL = [[212, 440], [180, 470], [240, 470], [290, 450]];
const HARDHAT = [P_("M140 130 C140 20 460 20 460 130 Z", { fill: "#F2C14E", stroke: { width: 8, color: INK } }), P_("M110 130 L490 130", { stroke: { width: 14, color: "#E8A820", cap: "round" } }), P_("M300 30 L300 125", { stroke: { width: 8, color: "#E8A820" } })];
const VEST = [P_("M180 450 L420 450 L430 600 L170 600 Z", { fill: "#F2E01E", stroke: { width: 6, color: INK } }), P_("M175 520 L425 520", { stroke: { width: 14, color: "#E8E8E8" } })];
const WHITEHAT = [P_("M140 130 C140 20 460 20 460 130 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } }), P_("M110 130 L490 130", { stroke: { width: 14, color: "#E8E8E8", cap: "round" } })];
const HAIR = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const PARTY = [P_("M240 120 L300 -60 L360 120 Z", { fill: "#E86A9A", stroke: { width: 6, color: INK, join: "round" } }), P_(circ(300, -60, 16, 16), { fill: "#FFE45C", stroke: { width: 4, color: INK } })];
const H_PEN = [<rect x={250} y={240} width={110} height={140} radius={6} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P_("M370 300 L430 250", { stroke: { width: 8, color: "#2F5FA8", cap: "round" } })];
const H_CLOCK = [P_(circ(300, 300, 44, 44), { fill: "#E2453C", stroke: { width: 6, color: INK } }), P_(circ(300, 300, 30, 30), { fill: "#FBF4E2" }), P_(circ(268, 258, 14, 14), { fill: "#C9962E", stroke: { width: 4, color: INK } }), P_(circ(332, 258, 14, 14), { fill: "#C9962E", stroke: { width: 4, color: INK } })];
const H_CASH = [<rect x={260} y={262} width={110} height={60} radius={6} fill="#8FD06A" strokeColor={INK} strokeWidth={6} />];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || null} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const DOR = MK("dor", 1.75, [...VEST, ...HARDHAT], { eyes: "smug", brows: "up", mouth: "smirk" });
const BOSS = MK("boss", 1.78, (o) => (o.band ? BANDAGE : o.party ? PARTY : WHITEHAT), { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
const DRV = MK("drv", 1.7, HAIR, { eyes: "squint", brows: "flat", mouth: "flat" });
// a sleepy driver head in the car window (screen space over the car)
const Zz = (x, y, t) => [0, 1, 2].map((i) => { const u = (t * 0.6 + i / 3) % 1; return <text x={x + u * 40} y={y - u * 120} width={200} fontFamily="Montserrat" fontWeight={800} fontSize={40 + i * 10} color="#FFFFFF" strokeColor={INK} strokeWidth={5} opacity={1 - u}>Z</text>; });
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />, ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];

// ---------- cab interior overlay (passenger-seat view, driver on the left) ----------
const jit = (t, a) => [(Math.sin(t * 83) + Math.sin(t * 131)) * a, (Math.cos(t * 97) + Math.sin(t * 61)) * a];
function Cab({ t, who = "drv", sleep = 0, shake = 0, wake = false, steer = 0, party = false, spill = 0, face: faceO = null, armR = null, extra = null }) {
  const [dx, dy] = jit(t, shake * 9), nod = sleep * (12 + Math.sin(t * 2.2) * 8), sw = Math.sin(t * 3) * 12 + shake * Math.sin(t * 40) * 35;
  const face = wake ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : sleep > 0.5 ? { eyes: "happy", brows: "flat", mouth: "o" } : { eyes: "open", brows: "flat", mouth: "flat" };
  const face2 = faceO || face, Q = who === "boss" ? "boss" : "drv", hold = who === "boss" ? (party ? PARTY : WHITEHAT) : HAIR;
  return <frame x={dx} y={dy} width={1080} height={1920} layout="none">
    <rect x={-40} y={-40} width={1160} height={330} fill="#1E1A22" /><rect x={-40} y={270} width={1160} height={14} fill="#2E2A34" />
    {P_("M1080 270 L1080 1300 L960 1300 L1010 270 Z", { fill: "#1E1A22" })}
    <frame x={1080 * 0.5 - 40} y={270} width={80} height={200} layout="none" origin="top" animate={S(1, sw)}><rect x={38} y={0} width={4} height={90} fill="#E8E8E8" />{P_("M40 90 L10 150 L25 150 L0 200 L80 200 L55 150 L70 150 Z", { fill: "#3F9A4A", stroke: { width: 4, color: INK } })}</frame>
    {party ? [0, 1, 2].map((i) => [P_(`M${760 + i * 90} ${900 - i * 40} L${790 + i * 80} 1200`, { stroke: { width: 3, color: "#E8E8E8" } }), P_(circ(760 + i * 90, 860 - i * 40 + Math.sin(t * 3 + i) * 10, 55, 68), { fill: ["#E86A9A", "#FFE45C", "#6AB8EE"][i], stroke: { width: 6, color: INK } })]).flat() : null}
    <Toon env="skin" x={-60} y={470 + nod} s={1.25} o={Q} dur={4} sit face={face2} hold={hold} pose={{ l: [[212, 440], [210, 560], [300, 600], [380, 560]], r: armR || [[388, 440], [420, 560], [400, 620], [380, 600]], lean: -nod * 0.6 }} anim={[{ property: "rotation", from: sleep * 10, to: sleep * 10, at: 0, duration: 0.02 }]} />
    <rect x={-40} y={1180} width={1160} height={800} fill="#2A2A30" /><rect x={-40} y={1170} width={1160} height={30} fill="#3A3A42" />
    {[0, 1].map((i) => [P_(circ(620 + i * 170, 1330, 66, 66), { fill: "#111116", stroke: { width: 6, color: "#6A6A74" } }), P_(`M${620 + i * 170} 1330 L${620 + i * 170 + Math.cos(-2.4 + (i ? 1.2 : 0.4) + shake * Math.sin(t * 50) * 0.3) * 52} ${1330 + Math.sin(-2.4 + (i ? 1.2 : 0.4)) * 52}`, { stroke: { width: 6, color: "#FF5A4A", cap: "round" } })]).flat()}
    <rect x={880} y={1080} width={70} height={100} radius={10} fill="#FFFFFF" strokeColor={INK} strokeWidth={5} />{spill > 0 ? P_(`M915 1080 C${900 - spill * 60} ${1020 - spill * 80} ${860 - spill * 140} ${1060 - spill * 30} ${820 - spill * 160} 1180`, { stroke: { width: 22, color: "#6A3A1A", cap: "round" }, opacity: 0.9 }) : null}
    <frame x={110} y={960} width={440} height={440} layout="none" origin="center" animate={S(1, steer * 60 + shake * Math.sin(t * 45) * 8)}>{P_(circ(220, 220, 200, 200), { stroke: { width: 36, color: "#16161A" } })}{P_("M30 220 L410 220 M220 220 L220 420", { stroke: { width: 30, color: "#16161A", cap: "round" } })}{P_(circ(220, 220, 44, 44), { fill: "#2A2A30", stroke: { width: 6, color: "#444" } })}</frame>
  </frame>;
}

// ---------- props ----------
const H_WRENCH = [P_("M300 300 L300 170", { stroke: { width: 26, color: INK, cap: "round" } }), P_("M300 300 L300 170", { stroke: { width: 16, color: "#B8BCC4", cap: "round" } }), P_("M270 150 C270 110 330 110 330 150 L315 160 L315 140 L285 140 L285 160 Z", { fill: "#B8BCC4", stroke: { width: 6, color: INK } })];
const BANDAGE = [P_("M150 95 C200 60 400 60 450 95 L455 140 C400 110 200 110 145 140 Z", { fill: "#FFFFFF", stroke: { width: 6, color: INK } }), P_("M430 100 L480 70 M440 120 L490 120", { stroke: { width: 10, color: "#FFFFFF", cap: "round" } }), P_("M180 450 L420 590", { stroke: { width: 40, color: "#FFFFFF", cap: "round" } }), P_("M180 450 L420 590", { stroke: { width: 4, color: "#C8C8C8" } })];
const H_CAST = [<rect x={250} y={250} width={100} height={110} radius={30} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />];
const H_PAPER = [<rect x={230} y={210} width={140} height={180} radius={6} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P_("M255 250 L345 250 M255 280 L345 280 M255 310 L320 310", { stroke: { width: 5, color: "#9A9A9A" } })];
const PAIN = [[212, 440], [200, 560], [260, 700], [320, 760]];
const THUMB = [[388, 440], [440, 380], [470, 320], [480, 270]];
const BILLS = (t, t0) => (t < t0 ? [] : Array.from({ length: 10 }, (_, k) => { const u = t - t0, x = 140 + rnd(k) * 800 + Math.sin(u * 3 + k) * 40, y = -80 + u * (420 + rnd(k + 9) * 260); return <frame x={x} y={y} width={120} height={60} layout="none" origin="center" animate={S(1, Math.sin(u * 5 + k) * 40)}><rect x={0} y={0} width={120} height={60} radius={6} fill="#8FD06A" strokeColor={INK} strokeWidth={5} /><text x={0} y={8} width={120} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={36} color="#2F6A2A">₽</text></frame>; }));
const GLINT = (c, t, on) => on <= 0 ? [] : [[0.3, 0.3], [0.3, -0.3], [-0.3, 0.3], [-0.3, -0.3]].map(([bx, bz], k) => { const p = proj(c, PX + bx, 0.55, BPZ + bz), a = 0.5 + 0.5 * Math.sin(t * 12 + k * 1.7), r = 26 + 22 * a; return P_(`M${p.px} ${p.py - r} L${p.px + 7} ${p.py - 7} L${p.px + r} ${p.py} L${p.px + 7} ${p.py + 7} L${p.px} ${p.py + r} L${p.px - 7} ${p.py + 7} L${p.px - r} ${p.py} L${p.px - 7} ${p.py - 7} Z`, { fill: "#FFF6C0", stroke: { width: 4, color: INK }, opacity: on }); });

const A = { S1: 0, S2: 3.12, S3: 5.62, S4: 7.97, S5: 12.29, S6: 13.79, S7: 15.24, S8: 18.43, S9: 20.34, S10: 23.23, S10b: 24.39, S11: 25.55, S11b: 27.23, S12: 28.93, S13: 30.36 };
export const T = 30.56;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const PX = 21, BPZ = 3.1, CX = -35;
const POV = (car) => look([car[0] + 0.3, 1.25, car[1] + 0.35], [car[0] + 22, 0.9, car[1] + 0.35], 64);
const v3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const IMP = 0.33; // S6 impact moment
const car7 = (t) => [PX - 1.9 + t * 4.2, 2.5, 0];
const fly7 = (t) => 0.2 + 0.8 * cl(t / 2.3);
const crashT = 22.75 - 20.34;
const car9 = (t) => [t < crashT ? CX - 2.35 - 8 * (crashT - t) : CX - 2.35, 2.5, 0];
export const C = {
  S1: (t) => look([PX - 0.4 + t * 0.15, 1.2, 7.4 - t * 0.3], [PX - 0.4, 1.3, 3.1], 56),
  S2: (t) => look([PX - 0.35, 1.5, 8.8], [PX - 0.35, 1.4, 3.4], 62),
  S3: (t) => look([PX - 0.5, 1.4, 8.2], [PX - 0.3, 1.3, 3.2], 58),
  S4: (t) => { const u = ease(cl(t / 1.0)); return { ...look(v3([PX - 0.7, 1.4, 7.4], [PX + 1.0, 1.0, 5.0], u), v3([PX - 0.5, 1.3, 3.2], [PX, 0.35, 3.1], u), 52), slip: t > 1.1 ? Math.max(0, Math.sin((t - 1.1) * 3)) * 0.3 : 0, glint: t > 2.7 ? 1 : 0 }; },
  S5: (t) => ({ ...look([PX + 7, 1.0, 5.4], [PX - 6, 1.0, 2.4], 50), night: 1, car: [PX - 24 + t * 14, 2.5, 0] }),
  S6: (t) => ({ ...look([PX + 2.4, 0.8, 6.2], [PX - 0.4, 0.6, 2.8], 46), night: 1, car: [PX - 2.6 + t * 1.2, 2.5, 0], fly: cl((t - IMP) / 1.12) * 0.2, bolts: cl((t - IMP) / 1.1), puff: 0 }),
  S7: (t) => ({ ...look([PX + 3.5, 3.2, 16], [PX + 3.5, 2.4, 2.8], 50), night: 1, car: car7(t), fly: fly7(t), bolts: 1 + t, puff: t > 2.3 ? 1 - cl((t - 2.3) / 0.9) : 0, puffAt: [PX + 1.5, BPZ - 0.4] }),
  S8: (t) => { const car = [PX + 14 + t * 8, 0.4, 0]; return { ...POV(car), night: 1, car, pov: 1, fly: 1 }; },
  S9: (t) => { const ex = Math.min(car9(t)[0] + 1.2, CX - 1.5); return { ...look([ex, 1.8, 9.4], [ex, 1.3, 2.8], 66), car1: car9(t), crumple: cl((t - crashT) / 0.12), shake1: t > crashT && t < crashT + 0.5 ? 1 : 0, puff: t > crashT ? 0.8 : 0, puffAt: [CX - 0.8, 2.5] }; },
  S10: (t) => ({ ...look([CX - 2.2 + t * 0.15, 1.6, 8.6], [CX - 1.4, 1.0, 2.8], 54), car1: [CX - 2.35, 2.5, 0], crumple: 1, puff: 1, puffAt: [CX - 0.8, 2.5] }),
  S10b: (t) => ({ ...look([CX - 3.6, 1.5, 8.6], [CX - 3.6, 1.2, 3.0], 54), car1: [CX - 2.35, 2.5, 0], crumple: 1, puff: 0.7, puffAt: [CX - 0.8, 2.5] }),
  S11: (t) => look([CX - 4.4, 1.5, 7.8], [CX - 4.4, 1.25, 3.4], 52),
  S11b: (t) => ({ ...look([PX + 6 + t * 3, 5.5, -5], [PX + 50 + t * 3, 1.0, 3.1], 50), row: cl(t / 1.3) * 8 }),
  S12: (t) => ({ ...look([PX - 1.7, 1.5, 8.6], [PX - 1.7, 1.25, 3.3], 56), row: 8 }),
};

export const SHOTS = [
  // 0.00 the road worker tightens the bolts of a new shiny pole
  { name: "S1", at: A.S1, scene: "hwy", p: C.S1, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S1(t); return [DOR(c, [PX - 0.95, 0, 3.5], { handR: H_WRENCH, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [1, 0.6] }, pose: t < 2.2 ? mix(crouch(0.55), { r: armLoop(t, [[0, [[212, 440], [250, 560], [330, 640], [390, 690]]], [0.22, [[212, 440], [260, 590], [350, 700], [400, 760]]], [0.44, [[212, 440], [250, 560], [330, 640], [390, 690]]]]), l: HIPS }) : mix(idle(t, 1), { r: [[212, 440], [300, 420], [370, 380], [420, 340]], l: HIPS }) })]; },
    top: (t) => [<Label x={40} y={180} w={1000} size={42} text="ЭТОТ СТОЛБ ЛОМАЕТСЯ СПЕЦИАЛЬНО" bg="#FFE45C" s={1} rot={-3} />, t < 2.2 ? <Boom x={560} y={1330} text="ВЖИК-ВЖИК" s={Math.floor(t * 4) % 2 ? 1 : 0.9} col="#FFFFFF" rot={6} size={70} w={480} /> : null] },
  // 3.12 the boss walks in laughing: «straw poles?»
  { name: "S2", at: A.S2, scene: "hwy", p: C.S2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S2(t), b = along(t, 0, 1.0, [PX - 4.2, 0, 3.7], [PX - 1.55, 0, 3.7]); return [DOR(c, [PX + 0.85, 0, 3.9], { flip: true, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: mix(idle(t, 1), { r: HIPS, l: HIPS }) }),
      BOSS(c, b, { face: t < 1.0 ? { eyes: "smug", brows: "smug", mouth: "grin", stache: true } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: b[3] ? walk(t, 1.1, 0.6) : t < 1.6 ? mix(idle(t, 2), { r: [[212, 440], [300, 430], [380, 410], [450, 390]], l: HIPS }) : laughPose(t, 2) })]; },
    top: (t) => [<Boom x={120} y={300} text="ИЗ СОЛОМЫ?!" s={pop(t, 1.0, 9)} col="#FFFFFF" rot={-4} size={90} w={840} />] },
  // 5.62 he kicks it — the pole doesn't budge — he hops holding his foot
  { name: "S3", at: A.S3, scene: "hwy", p: C.S3, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 0.35 && t < 0.5 ? Math.sin(t * 120) * 12 : 0, y: 0 }),
    mid: (t) => { const c = C.S3(t), hop = t > 0.8 ? Math.abs(Math.sin(t * 9)) : 0, bx = PX - 0.75 - cl((t - 0.8) / 1.5) * 0.45;
      return [DOR(c, [PX + 0.85, 0, 3.9], { flip: true, face: t > 0.4 ? { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] } : { eyes: "open", brows: "up", mouth: "o" }, pose: mix(idle(t, 1), { r: HIPS, l: HIPS }) }),
        BOSS(c, [bx, 0, 3.6], { face: t < 0.4 ? { eyes: "squint", brows: "angry", mouth: "grin", stache: true } : { eyes: "squint", brows: "sad", mouth: "o", sweat: true, stache: true }, pose: t < 0.25 ? mix(idle(t, 2), kneeUp(t / 0.25 * 0.5, "r"), { r: HIPS, l: HIPS }) : t < 0.8 ? mix(idle(t, 2), kneeUp(1, "r"), { r: HIPS, l: UPA }) : mix(idle(t, 2), kneeUp(1, "r"), { r: PAIN, l: UPA, bob: -hop * 60 }) })]; },
    top: (t) => [<Boom x={300} y={1300} text="БАМ!" s={pop(t, 0.35, 0.7)} col="#FFE45C" rot={-6} size={120} w={480} />, <Boom x={130} y={300} text="АЙ-АЙ-АЙ!" s={pop(t, 0.9, 9)} col="#FFFFFF" rot={4} size={100} w={820} />] },
  // 7.97 the secret is at the bottom: slip plate + bolts
  { name: "S4", at: A.S4, scene: "hwy", p: C.S4, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S4(t); return t < 0.6 ? [BOSS(c, [PX - 1.6, 0, 3.6], { face: { eyes: "squint", brows: "sad", mouth: "o", sweat: true, stache: true }, pose: mix(idle(t, 2), kneeUp(1, "r"), { r: PAIN, l: UPA, bob: -Math.abs(Math.sin(t * 9)) * 60 }) })] : []; },
    top: (t) => { const c = C.S4(t); return [...GLINT(c, t, t > 2.7 ? 1 : 0), <Boom x={240} y={300} text="СКОЛЬЗЬ!" s={t > 1.1 && t < 2.6 ? pop(t, 1.1, 9) : 0} col="#FFFFFF" rot={-4} size={90} w={600} />]; } },
  // 12.29 night: a car comes straight at it
  { name: "S5", at: A.S5, scene: "hwy", p: C.S5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }), top: () => [] },
  // 13.79 impact: the plate shoots out, bolts fly (slow-mo)
  { name: "S6", at: A.S6, scene: "hwy", p: C.S6, enter: "cut", cam: (t) => ({ s: 1.04, x: t > IMP && t < IMP + 0.3 ? Math.sin(t * 110) * 14 : 0, y: 0 }),
    top: (t) => [<Flash a={t > IMP && t < IMP + 0.12 ? 0.7 : 0} col="#FFFFFF" />, <Boom x={240} y={320} text="БАХ!" s={pop(t, IMP, 9)} col="#FFE45C" rot={-6} size={140} w={600} />] },
  // 15.24 the pole snaps off, flips over the roof and lands behind (slow-mo)
  { name: "S7", at: A.S7, scene: "hwy", p: C.S7, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 2.3 && t < 2.6 ? Math.sin(t * 100) * 10 : 0, y: 0 }),
    top: (t) => [<Boom x={150} y={300} text="ЩЁЛК!" s={pop(t, 0.15, 1.6)} col="#FFFFFF" rot={-5} size={110} w={560} />, <Boom x={380} y={1320} text="БУМ!" s={pop(t, 2.3, 9)} col="#FFE45C" rot={5} size={120} w={480} />] },
  // 18.43 driver: shock -> fine; the coffee didn't even spill
  { name: "S8", at: A.S8, scene: "hwy", p: C.S8, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} wake={t < 0.8} shake={t < 0.4 ? 0.5 : 0} face={t >= 0.8 ? { eyes: "happy", brows: "up", mouth: "grin" } : null} armR={t > 1.0 ? THUMB : null} />, <Boom x={600} y={1000} text="ЦЕЛ ✓" s={pop(t, 1.05, 9)} col="#8FD06A" rot={6} size={80} w={420} />] },
  // 20.34 a week later the boss drives his black car into the old concrete pole
  { name: "S9", at: A.S9, scene: "hwy", p: C.S9, enter: "whip", cam: (t) => ({ s: 1.0, x: t > crashT && t < crashT + 0.4 ? Math.sin(t * 120) * 18 : 0, y: 0 }),
    top: (t) => [<Label x={190} y={300} w={700} size={52} text="ЧЕРЕЗ НЕДЕЛЮ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Flash a={t > crashT && t < crashT + 0.1 ? 0.75 : 0} col="#FFFFFF" />, <Boom x={200} y={1300} text="ХРЯСЬ!" s={pop(t, crashT, 9)} col="#FF5A4A" rot={-5} size={130} w={680} />] },
  // 23.23 the car is an accordion, the concrete pole stands
  { name: "S10", at: A.S10, scene: "hwy", p: C.S10, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), top: () => [] },
  // 24.39 the boss in casts and bandages
  { name: "S10b", at: A.S10b, scene: "hwy", p: C.S10b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S10b(t); return [BOSS(c, [CX - 4.6, 0, 3.9], { band: true, handR: H_CAST, face: { eyes: "squint", brows: "sad", mouth: "flat", sweat: true, stache: true }, pose: mix(idle(t, 2), { r: CHEST, l: DOWN, lean: 6 + Math.sin(t * 3) * 4 }) })]; },
    top: (t) => { const c = C.S10b(t), st = stand(c, CX - 4.6, 0, 3.9, 1.78), h = toS(st, 300, 60); return [0, 1, 2].map((k) => { const a = t * 4 + k * 2.1; return <text x={h[0] + Math.cos(a) * 110 - 30} y={h[1] + Math.sin(a) * 30 - 40} width={80} fontFamily="Montserrat" fontWeight={800} fontSize={60} color="#FFE45C" strokeColor={INK} strokeWidth={5}>★</text>; }); } },
  // 25.55 next morning: signs with his left hand
  { name: "S11", at: A.S11, scene: "hwy", p: C.S11, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S11(t); return [DOR(c, [CX - 3.4, 0, 3.7], { flip: true, handR: H_PAPER, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: mix(idle(t, 1), { r: [[212, 440], [150, 500], [100, 520], [60, 510]], l: HIPS }) }),
      BOSS(c, [CX - 5.2, 0, 3.6], { band: true, handR: H_CAST, handL: H_PEN, face: { eyes: "squint", brows: "angry", mouth: "flat", sweat: true, stache: true }, pose: mix(idle(t, 2), { r: CHEST, l: armLoop(t, [[0, [[212, 440], [300, 460], [380, 470], [440, 450]]], [0.18, [[212, 440], [300, 470], [390, 490], [450, 480]]], [0.36, [[212, 440], [300, 460], [380, 470], [440, 450]]]]), lean: 8 }) })]; },
    top: (t) => [<Boom x={160} y={300} text="ПОДПИСАНО ✍" s={pop(t, 1.0, 9)} col="#FFFFFF" rot={-4} size={80} w={760} />] },
  // 27.23 all poles — breakaway: a whole row pops up along the highway
  { name: "S11b", at: A.S11b, scene: "hwy", p: C.S11b, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Boom x={120} y={300} text="ВСЕ СТОЛБЫ!" s={pop(t, 0.1, 9)} col="#8FD06A" rot={-4} size={90} w={840} />] },
  // 28.93 the road worker gets a bonus — money rain
  { name: "S12", at: A.S12, scene: "hwy", p: C.S12, enter: "cut", cam: () => ({ s: 1.03, x: 0, y: 0 }),
    mid: (t) => { const c = C.S12(t); return [BOSS(c, [PX - 2.5, 0, 3.8], { band: true, handR: H_CAST, handL: t < 0.5 ? H_CASH : [], face: { eyes: "open", brows: "sad", mouth: "flat", sweat: true, stache: true }, pose: mix(idle(t, 2), { r: CHEST, l: t < 0.5 ? [[212, 440], [300, 470], [380, 480], [440, 470]] : DOWN }) }),
      DOR(c, [PX - 0.9, 0, 3.8], { flip: true, handR: t > 0.4 ? H_CASH : [], face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: t > 0.5 ? mix(idle(t, 1), { r: UPA, l: UPA, bob: -Math.abs(Math.sin(t * 8)) * 30 }) : mix(idle(t, 1), { r: [[212, 440], [150, 480], [100, 490], [60, 470]], l: HIPS }) })]; },
    top: (t) => [...BILLS(t, 0.5)] },
  // 30.36 loop back to the start
  { name: "S13", at: A.S13, scene: "hwy", p: () => C.S1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => SHOTS[0].mid(0), top: () => SHOTS[0].top(0) },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
