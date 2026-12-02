// «Шумовые полосы» — 31.85 s, Dipper. Three.js set: scenes3.js (highway).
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
const BOSS = MK("boss", 1.78, (o) => (o.party ? PARTY : WHITEHAT), { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
const DRV = MK("drv", 1.7, HAIR, { eyes: "squint", brows: "flat", mouth: "flat" });
// a sleepy driver head in the car window (screen space over the car)
const Zz = (x, y, t) => [0, 1, 2].map((i) => { const u = (t * 0.6 + i / 3) % 1; return <text x={x + u * 40} y={y - u * 120} width={200} fontFamily="Montserrat" fontWeight={800} fontSize={40 + i * 10} color="#FFFFFF" strokeColor={INK} strokeWidth={5} opacity={1 - u}>Z</text>; });
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />, ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];

// ---------- cab interior overlay (passenger-seat view, driver on the left) ----------
const jit = (t, a) => [(Math.sin(t * 83) + Math.sin(t * 131)) * a, (Math.cos(t * 97) + Math.sin(t * 61)) * a];
function Cab({ t, who = "drv", sleep = 0, shake = 0, wake = false, steer = 0, party = false, spill = 0 }) {
  const [dx, dy] = jit(t, shake * 9), nod = sleep * (12 + Math.sin(t * 2.2) * 8), sw = Math.sin(t * 3) * 12 + shake * Math.sin(t * 40) * 35;
  const face = wake ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : sleep > 0.5 ? { eyes: "happy", brows: "flat", mouth: "o" } : { eyes: "open", brows: "flat", mouth: "flat" };
  const Q = who === "boss" ? "boss" : "drv", hold = who === "boss" ? (party ? PARTY : WHITEHAT) : HAIR;
  return <frame x={dx} y={dy} width={1080} height={1920} layout="none">
    <rect x={-40} y={-40} width={1160} height={330} fill="#1E1A22" /><rect x={-40} y={270} width={1160} height={14} fill="#2E2A34" />
    {P_("M1080 270 L1080 1300 L960 1300 L1010 270 Z", { fill: "#1E1A22" })}
    <frame x={1080 * 0.5 - 40} y={270} width={80} height={200} layout="none" origin="top" animate={S(1, sw)}><rect x={38} y={0} width={4} height={90} fill="#E8E8E8" />{P_("M40 90 L10 150 L25 150 L0 200 L80 200 L55 150 L70 150 Z", { fill: "#3F9A4A", stroke: { width: 4, color: INK } })}</frame>
    {party ? [0, 1, 2].map((i) => [P_(`M${760 + i * 90} ${900 - i * 40} L${790 + i * 80} 1200`, { stroke: { width: 3, color: "#E8E8E8" } }), P_(circ(760 + i * 90, 860 - i * 40 + Math.sin(t * 3 + i) * 10, 55, 68), { fill: ["#E86A9A", "#FFE45C", "#6AB8EE"][i], stroke: { width: 6, color: INK } })]).flat() : null}
    <Toon env="skin" x={-60} y={470 + nod} s={1.25} o={Q} dur={4} sit face={face} hold={hold} pose={{ l: [[212, 440], [210, 560], [300, 600], [380, 560]], r: [[388, 440], [420, 560], [400, 620], [380, 600]], lean: -nod * 0.6 }} anim={[{ property: "rotation", from: sleep * 10, to: sleep * 10, at: 0, duration: 0.02 }]} />
    <rect x={-40} y={1180} width={1160} height={800} fill="#2A2A30" /><rect x={-40} y={1170} width={1160} height={30} fill="#3A3A42" />
    {[0, 1].map((i) => [P_(circ(620 + i * 170, 1330, 66, 66), { fill: "#111116", stroke: { width: 6, color: "#6A6A74" } }), P_(`M${620 + i * 170} 1330 L${620 + i * 170 + Math.cos(-2.4 + (i ? 1.2 : 0.4) + shake * Math.sin(t * 50) * 0.3) * 52} ${1330 + Math.sin(-2.4 + (i ? 1.2 : 0.4)) * 52}`, { stroke: { width: 6, color: "#FF5A4A", cap: "round" } })]).flat()}
    <rect x={880} y={1080} width={70} height={100} radius={10} fill="#FFFFFF" strokeColor={INK} strokeWidth={5} />{spill > 0 ? P_(`M915 1080 C${900 - spill * 60} ${1020 - spill * 80} ${860 - spill * 140} ${1060 - spill * 30} ${820 - spill * 160} 1180`, { stroke: { width: 22, color: "#6A3A1A", cap: "round" }, opacity: 0.9 }) : null}
    <frame x={110} y={960} width={440} height={440} layout="none" origin="center" animate={S(1, steer * 60 + shake * Math.sin(t * 45) * 8)}>{P_(circ(220, 220, 200, 200), { stroke: { width: 36, color: "#16161A" } })}{P_("M30 220 L410 220 M220 220 L220 420", { stroke: { width: 30, color: "#16161A", cap: "round" } })}{P_(circ(220, 220, 44, 44), { fill: "#2A2A30", stroke: { width: 6, color: "#444" } })}</frame>
  </frame>;
}

const A = { M1: 0, M2: 2.74, M3: 4.76, M4: 8.24, M5: 11.2, M6: 14.27, M7: 16.41, M8: 18.93, M9: 21.33, M10: 23.52, M10b: 24.6, M11: 26.12, M11b: 28.0, M12: 29.6, M13: 31.85 };
export const T = 32.05;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const PX = 52;
// car path (x along road, z lane): drifting to the shoulder (z 2.3 = right wheels on the grooves), then a swerve back
const pathDrift = (t, x0, sp, t0, t1, zEnd = 2.3) => { const x = x0 + t * sp, u = cl((t - t0) / (t1 - t0)); return [x, lerp(0.4, zEnd, ease(u)), u > 0 && u < 1 ? -0.1 : 0]; };
const POV = (car) => look([car[0] + 0.3, 1.25, car[1] + 0.35], [car[0] + 22, 0.9, car[1] + 0.35 + (car[2] ? 2.5 : 0)], 64);
export const C = {
  // day: the mill cuts grooves (only behind it)
  M1: (t) => { const mx = -14 + t * 1.6; return { ...look([mx + 3.0, 1.0, 5.6], [mx - 0.6, 0.7, 2.7], 58), millpos: mx, mill: 1, cut: mx - 1.3, pov: 0 }; },
  M2: (t) => ({ ...look([-12.5, 1.6, 7.6 - t * 0.1], [-11.0, 1.0, 2.7], 58), millpos: -9.6, mill: 0, cut: -10.9 }),
  M3: (t) => ({ ...look([-11.8, 1.5, 6.8 - t * 0.08], [-10.6, 1.2, 2.8], 56), millpos: -9.6, mill: 0, cut: -10.9 }),
  M4: (t) => { const car = [10 + t * 8, 0.4, 0]; return { ...POV(car), night: 1, car, pov: 1 }; },
  M5: (t) => { const car = pathDrift(t, 20, 8, 0.2, 2.6); return { ...look([car[0] - 7, 5.5, car[1] - 1.2], [car[0] + 6, 0, car[1] + 1.2], 52), night: 1, car }; },
  M6: (t) => { const car = [26 + t * 8, 2.3, 0]; return { ...look([car[0] + 3.0, 0.7, 5.0], [car[0] + 1.2, 0.3, 2.8], 52), night: 1, car, shake: 1 }; },
  M7: (t) => { const car = [62 + t * 8, lerp(2.3, 0.4, ease(cl((t - 0.9) / 1.0))), t > 0.9 && t < 1.9 ? 0.12 : 0]; return { ...POV(car), night: 1, car, pov: 1 }; },
  M8: (t) => { const car = [10 + t * 8, 0.4, 0]; return { ...POV(car), night: 1, car, pov: 1 }; },
  M9: (t) => { const car = pathDrift(t, PX - 30, 9, 0.2, 2.0); return { ...look([car[0] - 7, 5.5, car[1] - 1.2], [car[0] + 7, 0, car[1] + 1.4], 52), night: 1, car }; },
  M10: (t) => { const car = [PX - 9 + t * 9, 2.3, 0]; return { ...POV(car), night: 1, car, pov: 1 }; },
  M10b: (t) => { const x = PX - 7 + t * 9, car = [x, lerp(2.3, 0.6, ease(cl(t / 0.9))), t < 0.9 ? 0.14 : 0]; return { ...look([PX + 10, 1.5, -1.6], [PX - 3, 0.9, 2.6], 50), night: 1, car, shake: t < 0.6 ? 1 : 0 }; },
  M11: (t) => ({ ...look([-11.0, 1.5, 8.2 - t * 0.08], [-11.0, 1.2, 3.0], 56), car: [-6.5, 0.6, Math.PI * 0.02], millpos: -12.5 }),
  M11b: (t) => ({ ...look([-24 + t * 2, 6.5, -1.5], [-12 + t * 2, 0, 2.7], 50), mill: 1, column: 1, millx: t * 2.0, cut: -14 + t * 2 - 1.3 }),
  M12: (t) => ({ ...look([-11.0, 1.5, 8.2 - t * 0.06], [-11.0, 1.2, 3.0], 56), millpos: -12.5 }),
};
const DUST = (c, mx, t) => Array.from({ length: 6 }, (_, k) => { const u = (t * 2 + k / 6) % 1, p = proj(c, mx - 1.3 - u * 0.6, 0.2 + u * 0.6, 2.7 + Math.sin(k * 3) * 0.3); return P_(circ(p.px, p.py, 14 + u * 30, 14 + u * 30), { fill: "#E8D8B8", opacity: 0.7 * (1 - u) }); });
const BIGPOLE = (c) => null;

export const SHOTS = [
  // 0.00 the road worker's mill cuts thousands of grooves into the shoulder; dust flies
  { name: "M1", at: A.M1, scene: "hwy", p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [2.7, 1.06]], t), x: Math.sin(t * 60) * 3, y: Math.sin(t * 47) * 2 }),
    mid: (t) => { const c = C.M1(t), mx = c.millpos; return [...DUST(c, mx, t), DOR(c, [mx + 0.6, 0, 3.8], { flip: true, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0.5] }, pose: mix(walk(t, 0.8, 0.5), { r: CHEST, l: CHEST }) })]; },
    top: (t) => [<Label x={40} y={180} w={1000} size={40} text="ЗАЧЕМ ЭТИ ПОЛОСЫ НА ОБОЧИНЕ?" bg="#FFE45C" s={1} rot={-3} />, <Boom x={560} y={560} text="ВЖЖЖЖ!" s={Math.floor(t * 4) % 2 ? 1 : 0.92} col="#FFFFFF" rot={6} size={80} w={460} />] },
  // 2.74 the boss walks onto the grooves, stomps, scowls
  { name: "M2", at: A.M2, scene: "hwy", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M2(t), b = along(t, 0, 0.9, [-12.9, 0, 3.8], [-12.0, 0, 2.9]); return [DOR(c, [-10.3, 0, 4.0], { flip: true, face: { eyes: "open", brows: "up", mouth: "flat", look: [-1, 0] }, pose: mix(idle(t, 1), { r: HOLD, l: HIPS }) }),
      BOSS(c, b, { face: { eyes: "squint", brows: "angry", mouth: "flat", stache: true, look: [0, 1] }, pose: b[3] ? walk(t, 1.0, 0.6) : mix(idle(t, 2), kneeUp(Math.abs(Math.sin(t * 6)) * 0.6, "r"), { r: HIPS, l: HIPS }) })]; },
    top: (t) => [t > 1.3 ? <Boom x={280} y={1380} text="ТОП! ТОП!" s={pop(t, 1.3, 9)} col="#FFFFFF" rot={5} size={90} w={520} /> : null] },
  // 4.76 «Кто вообще ездит по обочине? Деньги в канаву!» — kicks the mill, laughs
  { name: "M3", at: A.M3, scene: "hwy", p: C.M3, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 1.6 && t < 1.8 ? 10 : 0, y: 0 }),
    mid: (t) => { const c = C.M3(t); return [DOR(c, [-9.4, 0, 3.9], { flip: true, face: t > 1.7 ? { eyes: "shock", brows: "up", mouth: "o" } : { eyes: "open", brows: "flat", mouth: "flat" }, pose: mix(idle(t, 1), { r: t > 1.7 ? [[212, 440], [150, 400], [180, 320], [230, 280]] : HOLD, l: HIPS }) }),
      BOSS(c, [-11.0, 0, 3.4], { flip: true, face: t < 2.6 ? { eyes: "squint", brows: "angry", mouth: "talk", talk: [[0, 2.6]], stache: true } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: t > 1.4 && t < 1.9 ? mix(idle(t, 2), kneeUp(1, "l"), { r: HIPS, l: UPA }) : t < 2.6 ? mix(idle(t, 2), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) : laughPose(t, 2) })]; },
    top: (t) => [<Boom x={90} y={220} text="ДЕНЬГИ В КАНАВУ!" s={pop(t, 0.6, 9)} col="#FFFFFF" rot={-3} size={86} w={900} />, <Boom x={250} y={1380} text="БАМ!" s={pop(t, 1.6, 0.8)} col="#FFE45C" rot={-6} size={110} w={500} />, <Boom x={200} y={1380} text="ХА-ХА-ХА!" s={pop(t, 2.6, 9)} col="#FFE45C" rot={4} size={100} w={680} />] },
  // 8.24 at night drivers fall asleep at the wheel (cab view)
  { name: "M4", at: A.M4, scene: "hwy", p: C.M4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} sleep={key([[0, 0], [1.4, 0.6], [2.0, 0.2], [2.6, 1]], t)} />, ...Zz(430, 520, t), <Label x={360} y={330} w={360} size={56} text="02:47" bg="#1E1418" fg="#9AFFD0" s={1} rot={0} />] },
  // 11.20 the car quietly drifts right — towards the ditch and the pole (drone view)
  { name: "M5", at: A.M5, scene: "hwy", p: C.M5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [] },
  // 14.27 the wheel hits the grooves: DRRRRR (low close-up, shaking)
  { name: "M6", at: A.M6, scene: "hwy", p: C.M6, enter: "cut", cam: (t) => ({ s: 1.04, x: Math.sin(t * 90) * 12, y: Math.sin(t * 77) * 10 }),
    top: (t) => [<Boom x={140} y={300} text="ДРРРРРР!" s={1} col="#FFE45C" rot={Math.sin(t * 30) * 4} size={130} w={800} />] },
  // 16.41 inside: everything shakes, coffee spills, the driver wakes and steers back
  { name: "M7", at: A.M7, scene: "hwy", p: C.M7, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} shake={t < 1.2 ? 1 : 0} wake={t > 0.3} steer={t > 0.9 && t < 1.9 ? -1 : 0} spill={cl(t / 0.6)} />] },
  // 18.93 a month later the boss drives home from the party
  { name: "M8", at: A.M8, scene: "hwy", p: C.M8, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} who="boss" party sleep={key([[0, 0], [1.6, 0], [2.3, 0.5]], t)} />, <Label x={190} y={330} w={700} size={50} text="ЧЕРЕЗ МЕСЯЦ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />] },
  // 21.33 his eyes close; the car drifts right towards the pole
  { name: "M9", at: A.M9, scene: "hwy", p: C.M9, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [] },
  // 23.52 DRRRRR! he wakes up
  { name: "M10", at: A.M10, scene: "hwy", p: C.M10, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} who="boss" party shake={1} wake={t > 0.25} steer={t > 0.6 ? -1 : 0} spill={cl(t / 0.5)} />, <Boom x={140} y={300} text="ДРРРРРР!" s={1} col="#FFE45C" rot={Math.sin(t * 30) * 4} size={130} w={800} />] },
  // 24.60 the car swerves away a metre from the pole
  { name: "M10b", at: A.M10b, scene: "hwy", p: C.M10b, enter: "cut", cam: (t) => ({ s: 1.0, x: t < 0.6 ? Math.sin(t * 90) * 10 : 0, y: 0 }),
    top: (t) => [<Label x={330} y={300} w={420} size={66} text="1 МЕТР" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 0.5, 9)} rot={-3} />] },
  // 26.12 next morning: the boss signs the order on the car bonnet
  { name: "M11", at: A.M11, scene: "hwy", p: C.M11, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M11(t); return [DOR(c, [-10.0, 0, 3.6], { flip: true, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: mix(idle(t, 1), { r: HIPS, l: HIPS }) }), BOSS(c, [-11.6, 0, 3.0], { handR: H_PEN, face: { eyes: "open", brows: "sad", mouth: "flat", sweat: true, stache: true }, pose: mix(idle(t, 2), { r: armLoop(t, [[0, CHEST], [0.25, HOLD], [0.5, CHEST]]), l: HIPS, lean: 10 }) })]; },
    top: (t) => [<Boom x={160} y={260} text="ПОДПИСАНО ✍" s={pop(t, 1.2, 9)} col="#FFFFFF" rot={-4} size={80} w={760} />] },
  // 28.00 grooves on every highway — a column of mills
  { name: "M11b", at: A.M11b, scene: "hwy", p: C.M11b, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={130} y={260} w={820} size={52} text="НА ВСЕ ТРАССЫ" bg="#8FD06A" s={pop(t, 0.05, 9)} rot={-3} />] },
  // 29.60 the road worker gets a bonus — and a new alarm clock that rings
  { name: "M12", at: A.M12, scene: "hwy", p: C.M12, enter: "cut", cam: () => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => { const c = C.M12(t); return [DOR(c, [-9.9, 0, 3.6], { flip: true, handR: H_CASH, handL: t > 0.9 ? H_CLOCK : [], face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: mix(idle(t, 1), { r: CHEST, l: t > 0.9 ? CHEST : HIPS, bob: t > 1.3 ? Math.sin(t * 40) * 4 : 0 }) }), BOSS(c, [-12.0, 0, 3.0], { face: { eyes: "open", brows: "sad", mouth: "flat", stache: true }, pose: mix(idle(t, 2), { r: armSeq(t, [[0, REACH_], [0.6, HIPS]]), l: HIPS }) })]; },
    top: (t) => [<Boom x={280} y={1380} text="ДЗЫНЬ!" s={pop(t, 1.3, 9)} col="#FFE45C" rot={6} size={100} w={520} />] },
  // 31.85 loop
  { name: "M13", at: A.M13, scene: "hwy", p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [DOR(c, [c.millpos + 0.6, 0, 3.8], { flip: true, face: { eyes: "smug", brows: "up", mouth: "smirk" }, pose: mix(idle(0, 1), { r: CHEST, l: CHEST }) })]; },
    top: () => [<Label x={40} y={180} w={1000} size={40} text="ЗАЧЕМ ЭТИ ПОЛОСЫ НА ОБОЧИНЕ?" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
