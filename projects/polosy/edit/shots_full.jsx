// «Шумовые полосы» — 31.85 s, Dipper. Three.js set: scenes3.js (highway).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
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
const Driver = (c, carP, t, who = "drv", sleep = true, jolt = 0) => { const o = { sit: true, face: jolt > 0 ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : sleep ? { eyes: "happy", brows: "flat", mouth: "o" } : { eyes: "open", brows: "flat", mouth: "flat" }, pose: { l: WHEEL, r: WHEEL } };
  const Q = who === "boss" ? BOSS : DRV; const z = carP[1] - 0.95, x = carP[0] - 0.2;
  const win = proj(c, x, 1.0, z), bot = proj(c, x, 0.42, z), a1 = proj(c, x - 0.9, 1.0, z), a2 = proj(c, x + 0.9, 1.0, z), w = Math.abs(a2.px - a1.px);
  return [Q(c, [x, 0.35 + (jolt > 0 ? Math.abs(Math.sin(t * 40)) * 0.08 : 0), z], o), <rect x={Math.min(a1.px, a2.px)} y={win.py} width={w} height={Math.max(10, bot.py - win.py)} radius={10} fill="#9A1E2A" />, <rect x={Math.min(a1.px, a2.px)} y={win.py} width={w} height={8} fill="#6A1218" />]; };
const Zz = (x, y, t) => [0, 1, 2].map((i) => { const u = (t * 0.6 + i / 3) % 1; return <text x={x + u * 40} y={y - u * 120} width={200} fontFamily="Montserrat" fontWeight={800} fontSize={40 + i * 10} color="#FFFFFF" strokeColor={INK} strokeWidth={5} opacity={1 - u}>Z</text>; });
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />, ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];

const A = { M1: 0, M2: 4.76, M3: 8.24, M4: 11.2, M5: 14.27, M6: 18.93, M7: 21.33, M8: 23.52, M9: 26.12, M10: 29.6, M11: 31.85 };
export const T = 32.05;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const drift = (t, t0, t1) => { const u = cl((t - t0) / (t1 - t0)); return [lerp(0.4, 2.55, ease(u)), u > 0 && u < 1 ? -0.12 : 0]; };
const CHASE = (x, t) => look([x - 1.0, 1.7, -3.6], [x + 0.8, 1.0, 1.4], 62);
export const C = {
  M1: (t) => { const x = -20 + t * 9, [z, yaw] = drift(t, 0.2, 1.4); return { ...CHASE(x, t), night: 1, car: [x, z, yaw], shake: t > 1.3 && t < 3.2 ? 1 : 0 }; },
  M2: (t) => ({ ...look([-10.4, 1.6, 9.6 - t * 0.1], [-10.4, 1.1, 3.0], 58), mill: 1, millx: t * 0.4 }),
  M4: (t) => { const x = -20 + t * 9, [z, yaw] = drift(t, 0.4, 2.8); return { ...CHASE(x, t), night: 1, car: [x, z, yaw] }; },
  M6: (t) => { const x = -20 + t * 9; return { ...CHASE(x, t), night: 1, car: [x, 0.4, 0] }; },
  M7: (t) => { const x = -20 + t * 9, [z, yaw] = drift(t, 0.3, 1.8); return { ...CHASE(x, t), night: 1, car: [x, z, yaw] }; },
  M8: (t) => { const x = 13 + Math.min(t, 0.5) * 6; return { ...look([x + 1.0, 1.7, -2.0], [x + 0.4, 1.0, 3.0], 62), night: 1, car: [x, 2.6, 0], shake: t < 1.8 ? 1 : 0 }; },
  M9: (t) => ({ ...look([-10.4, 1.6, 9.6 - t * 0.1], [-10.4, 1.2, 3.0], 58) }),
};
const hl = (c, x, z) => { const p = proj(c, x + 2.2, 0.8, z); return P_(`M${p.px} ${p.py} L${p.px + 900} ${p.py - 120} L${p.px + 900} ${p.py + 260} Z`, { fill: "#FFF2C0", opacity: 0.18 }); };

export const SHOTS = [
  // 0.00 hook: a sleepy driver drifts onto the shoulder grooves — DRRRR! — and jolts awake
  { name: "M1", at: A.M1, scene: "hwy", p: C.M1, cam: (t) => ({ s: 1.0, x: t > 1.3 && t < 3.2 ? Math.sin(t * 80) * 10 : 0, y: t > 1.3 && t < 3.2 ? Math.sin(t * 67) * 6 : 0 }),
    mid: (t) => { const c = C.M1(t), car = c.car; return [...Driver(c, car, t, "drv", t < 1.3, t > 1.3 ? 1 : 0), ...(t < 1.3 ? Zz(500, 1000, t) : [])]; },
    top: (t) => [<Label x={40} y={180} w={1000} size={40} text="ЗАЧЕМ ЭТИ ПОЛОСЫ НА ОБОЧИНЕ?" bg="#FFE45C" s={1} rot={-3} />, <Boom x={160} y={1250} text="ДРРРРРР!" s={t > 1.3 ? pop(t, 1.3, 9) : 0} col="#FFE45C" rot={-5} size={130} w={760} />] },
  // 4.76 the boss: «Деньги в канаву!» — laughs at the road worker cutting grooves
  { name: "M2", at: A.M2, scene: "hwy", p: C.M2, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 50) * 2, y: 0 }),
    mid: (t) => { const c = C.M2(t); return [DOR(c, [-11.2, 0, 4.4], { face: { eyes: "smug", brows: "up", mouth: "smirk" }, pose: mix(idle(t, 1), { r: HOLD, l: HIPS }) }), BOSS(c, [-9.4, 0, 4.8], { flip: true, face: t < 2.8 ? { eyes: "smug", brows: "up", mouth: "talk", talk: [[0, 2.8]], stache: true } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: t < 2.8 ? mix(idle(t, 2), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) : laughPose(t, 2) })]; },
    top: (t) => [<Label x={290} y={190} w={500} size={52} text="НАЧАЛЬНИК" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />, <Boom x={110} y={330} text="ДЕНЬГИ В КАНАВУ!" s={pop(t, 1.6, 9)} col="#FFFFFF" rot={-3} size={84} w={860} />, <Boom x={200} y={1350} text="ХА-ХА-ХА!" s={pop(t, 2.8, 9)} col="#FFE45C" rot={4} size={100} w={680} />] },
  // 8.24 at night drivers fall asleep at the wheel
  { name: "M3", at: A.M3, scene: "hwy", p: C.M4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t); return [...Driver(c, c.car, t, "drv", true), ...Zz(520, 980, t)]; },
    top: (t) => [<Label x={330} y={190} w={420} size={60} text="02:47" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 11.20 the car drifts right — one second to the ditch
  { name: "M4", at: A.M4, scene: "hwy", p: C.M4, enter: "cut", cam: () => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t + 0.4); return [...Driver(c, c.car, t, "drv", true), ...Zz(560, 980, t)]; },
    top: (t) => [<Label x={290} y={190} w={500} size={60} text="1 СЕКУНДА" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 1.6, 9)} rot={-3} />] },
  // 14.27 how grooves work: like an alarm clock
  { name: "M5", at: A.M5, scene: "hwy", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const u = cl((t - 0.6) / 1.6), wx = lerp(300, 720, u), hit = u > 0.55; return Card([<rect x={120} y={700} width={840} height={360} radius={20} fill="#3A3A44" />, ...Array.from({ length: 12 }, (_, i) => <rect x={600 + i * 30} y={700} width={14} height={360} fill="#1A1A20" />),
      <rect x={570} y={700} width={10} height={360} fill="#F4F4F0" />, P_(circ(wx, 880, 70, 70), { fill: "#1E1418", stroke: { width: 10, color: "#9FE4FF" } }), hit ? P_(`M${wx - 110} 760 l-40 -40 M${wx + 110} 760 l40 -40 M${wx} 790 l0 -70`, { stroke: { width: 12, color: "#FFE45C", cap: "round" } }) : null,
      <text x={600} y={1080} width={360} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={36} color="#9FE4FF">КАНАВКИ</text>, hit ? <Label x={240} y={1220} w={600} size={60} text="ДРРРРР = ⏰" bg="#FFE45C" s={pop(t, 1.6, 9)} rot={-2} /> : null], "КАК ЭТО РАБОТАЕТ"); } },
  // 18.93 a month later the boss drives home from the office party
  { name: "M6", at: A.M6, scene: "hwy", p: C.M6, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M6(t); return [...Driver(c, c.car, t, "boss", false)]; },
    top: (t) => [<Label x={190} y={190} w={700} size={52} text="ЧЕРЕЗ МЕСЯЦ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={230} y={330} w={620} size={50} text="С КОРПОРАТИВА 🎉" bg="#E86A9A" fg="#FFFFFF" s={pop(t, 0.9, 9)} rot={3} />] },
  // 21.33 eyes closed, the car drifts right
  { name: "M7", at: A.M7, scene: "hwy", p: C.M7, enter: "cut", cam: () => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => { const c = C.M7(t); return [...Driver(c, c.car, t, "boss", true), ...Zz(540, 980, t)]; },
    top: () => [] },
  // 23.52 DRRRRR! he wakes a metre from the pole
  { name: "M8", at: A.M8, scene: "hwy", p: C.M8, enter: "cut", cam: (t) => ({ s: 1.0, x: t < 1.8 ? Math.sin(t * 80) * 14 : 0, y: t < 1.8 ? Math.sin(t * 67) * 8 : 0 }),
    mid: (t) => { const c = C.M8(t); return [...Driver(c, c.car, t, "boss", false, t < 1.8 ? 1 : 0)]; },
    top: (t) => [<Boom x={140} y={240} text="ДРРРРРР!" s={pop(t, 0.02, 9)} col="#FFE45C" rot={-5} size={130} w={800} />, <Label x={290} y={1480} w={500} size={64} text="1 МЕТР" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 1.6, 9)} rot={3} />] },
  // 26.12 next morning: the order — grooves on every highway; bonus for the road worker
  { name: "M9", at: A.M9, scene: "hwy", p: C.M9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M9(t); return [DOR(c, [-11.2, 0, 4.4], { face: t > 3.4 ? { eyes: "happy", brows: "up", mouth: "grin" } : { eyes: "smug", brows: "up", mouth: "smirk" }, handR: t > 3.4 ? H_CASH : [], handL: t > 5.0 ? H_CLOCK : [], pose: mix(idle(t, 1), { r: t > 3.4 ? CHEST : HIPS, l: t > 5.0 ? CHEST : HIPS }) }), BOSS(c, [-9.4, 0, 4.8], { flip: true, handR: t < 3.4 ? H_PEN : [], face: { eyes: "open", brows: "sad", mouth: "flat", stache: true }, pose: mix(idle(t, 2), { r: CHEST, l: HIPS }) })]; },
    top: (t) => [<Label x={110} y={190} w={860} size={46} text="ПРИКАЗ: НА ВСЕ ТРАССЫ" bg="#FFFFFF" s={pop(t, 0.6, 9)} rot={-3} />, <Label x={290} y={1480} w={500} size={60} text="ПРЕМИЯ" bg="#8FD06A" s={pop(t, 3.5, 9)} rot={3} />] },
  // 29.60 ...and a new alarm clock
  { name: "M10", at: A.M10, scene: "hwy", p: C.M9, enter: "cut", cam: () => ({ s: 1.08, x: 0, y: 0 }),
    mid: (t) => { const c = C.M9(t + 3.5); return [DOR(c, [-11.2, 0, 4.4], { face: { eyes: "happy", brows: "up", mouth: "grin" }, handL: H_CLOCK, pose: mix(idle(t, 1), { r: HIPS, l: CHEST }) })]; },
    top: (t) => [<Label x={190} y={190} w={700} size={56} text="И БУДИЛЬНИК ⏰" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={-3} />] },
  // 31.85 loop
  { name: "M11", at: A.M11, scene: "hwy", p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [...Driver(c, c.car, 0, "drv", true)]; },
    top: () => [<Label x={40} y={180} w={1000} size={40} text="ЗАЧЕМ ЭТИ ПОЛОСЫ НА ОБОЧИНЕ?" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
