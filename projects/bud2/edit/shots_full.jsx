// «Будильники 2» — 33.2 s, Dipper. Three.js set: scenes3.js (dorm rooms / corridor x≈20 / auditorium x≈50). Easter egg: the ×100 box from part 1 on the student's shelf.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
import { Alarm } from "../../budilniki/edit/shots.jsx";
OUTFIT.student = { body: "#E8B23A", shade: "#B9862A", hat: null };
OUTFIT.mate1 = { body: "#5B8DE8", shade: "#3A64B8", hat: null };
OUTFIT.mate2 = { body: "#E86A7A", shade: "#B84858", hat: null };
OUTFIT.mate3 = { body: "#8FD06A", shade: "#5FA048", hat: null };
OUTFIT.prof = { body: "#7A6A5A", shade: "#54483C", hat: null, tie: "#C9302C" };
OUTFIT.pajama = { body: "#9DB4E8", shade: "#6F88C0", hat: null };
OUTFIT.dean = { body: "#4F5B78", shade: "#353E55", hat: null, tie: "#E8B23A" };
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
const CLK = ["#E2453C", "#F2C14E", "#5ED5C6", "#B79AE8", "#4C9AE8", "#F28C3A"];
const HAIR = [P_("M170 110 C190 40 260 30 300 60 C330 20 400 30 420 90 C380 70 340 80 330 100 C300 70 230 70 170 110 Z", { fill: "#4A3226", stroke: { width: 8, color: INK } })];
const NIGHTCAP = [P_("M150 120 C160 20 330 -20 420 60 C470 100 500 160 520 200 C470 150 420 120 300 110 C230 105 180 110 150 120 Z", { fill: "#6F88C0", stroke: { width: 8, color: INK } }), P_(circ(525, 205, 26, 26), { fill: "#FFFFFF", stroke: { width: 6, color: INK } })];
const PLUGS = (k = 1) => [P_(circ(150, 255, 22 * k, 30 * k), { fill: "#F28C3A", stroke: { width: 6, color: INK } }), P_(circ(452, 255, 22 * k, 30 * k), { fill: "#F28C3A", stroke: { width: 6, color: INK } })];
const DRUM2D = [<rect x={170} y={470} width={260} height={170} radius={20} fill="#D21E34" strokeColor={INK} strokeWidth={8} />, P_(circ(300, 470, 130, 34), { fill: "#F4F0E8", stroke: { width: 8, color: INK } }),
  P_("M180 520 L240 620 L300 520 L360 620 L420 520", { stroke: { width: 6, color: "#F2C14E", join: "round" } })];
const STICKS = [P_("M250 300 L470 250", { stroke: { width: 14, color: "#D8B080", cap: "round" } }), P_(circ(472, 250, 14, 14), { fill: "#D8B080", stroke: { width: 4, color: INK } })];
const H_NOTE = [<rect x={250} y={230} width={130} height={100} radius={6} fill="#FFF8D8" strokeColor={INK} strokeWidth={6} />];
const BOX100 = [P_("M120 230 L480 230 L460 470 L140 470 Z", { fill: "#C98E52", stroke: { width: 10, color: INK } }), <text x={140} y={300} width={320} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={80} color="#5A3A20">×100</text>];
const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]];
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]], EAR = [[212, 440], [150, 400], [140, 320], [160, 262]];
const CARRY = [[212, 440], [180, 520], [210, 590], [260, 600]], KNOCK = [[212, 440], [100, 380], [40, 300], [-10, 240]], CHEER = [[212, 440], [140, 360], [130, 250], [150, 150]];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="in" {...st} o={o} dur={4} flip={opt.flip} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} anim={opt.anim || []} shadow={opt.shadow ?? true} />; };
const STUD = MK("student", 1.7, (o) => [...HAIR, ...(o.plugs ? PLUGS(1) : []), ...(o.drum ? DRUM2D : [])], { eyes: "smug", brows: "smug", mouth: "smirk" });
const GROM = MK("pajama", 1.72, (o) => [...NIGHTCAP, ...(o.plugs ? PLUGS(o.plugs) : [])], { eyes: "open", brows: "angry", mouth: "teeth", glasses: true, stache: true });
const GROMD = MK("prof", 1.75, (o) => [...(o.box ? BOX100 : [])], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, stache: true });
const DEAN = MK("dean", 1.78, [], { eyes: "open", brows: "flat", mouth: "talk", glasses: true });
const MATES = ["mate1", "mate2", "mate3"].map((o, i) => MK(o, 1.62 + i * 0.05, [], { eyes: "open", brows: "up", mouth: "o" }));
// lying on a bed: body centre at a world point, rotated ±90° (head toward the shared wall)
const LIE = (who, c, P, rot, opt = {}) => { const p = proj(c, P[0], P[1], P[2]), s = 1.7 * p.f * 960 / (p.z * 985);
  return who(c, [0, 0, 0], { ...opt, shadow: false, anim: [{ property: "rotation", from: rot, to: rot, at: 0, duration: 0.02 }], _st: { x: p.px - 300, y: p.py - 500, s } }); };
const MKL = (o, hold, base) => (c, P, rot, opt = {}) => { const p = proj(c, P[0], P[1], P[2]), s = 1.7 * p.f * 960 / (p.z * 985);
  return <Toon env="in" x={p.px - 300} y={p.py - 500} s={s} o={o} dur={4} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose || { l: DOWN, r: DOWN }} shadow={false} anim={[{ property: "rotation", from: rot + (opt.wob || 0), to: rot + (opt.wob || 0), at: 0, duration: 0.02 }]} />; };
const STUD_L = MKL("student", (o) => [...HAIR, ...(o.plugs ? PLUGS(1) : [])], { eyes: "happy", brows: "flat", mouth: "smirk" });
const GROM_L = MKL("pajama", (o) => [...NIGHTCAP, ...PLUGS(o.plugs || 1.3)], { eyes: "happy", brows: "flat", mouth: "o", glasses: true, stache: true });
const SBED = [-1.2, 0.72, -2.42], GBED = [1.2, 0.72, -2.42];
const Zzz = (x, y, t) => [0, 1, 2].map((i) => { const u = (t * 0.7 + i / 3) % 1; return <text x={x + u * 60 + i * 10} y={y - u * 160} width={200} fontFamily="Montserrat" fontWeight={800} fontSize={44 + i * 14} color="#FFFFFF" strokeColor={INK} strokeWidth={5} opacity={1 - u}>Z</text>; });
const ringAt = (c, P, t, s = 0.5, col = "#E2453C") => { const p = proj(c, P[0], P[1], P[2]); const k = s * 1.6 / p.z; return <Alarm x={p.px - 100} y={p.py - 200} s={k} col={col} ring={1} t={t} />; };

const A = { M1: 0, M2: 2.93, M3: 6.07, M4: 8.63, M5: 11.58, M6: 13.37, M7: 17.5, M8: 20.21, M9: 22.53, M10: 25.07, M11: 26.34, M12: 27.99, M13: 30.06, M14: 30.86, M15: 33.15 };
export const T = 33.35;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const HOUSE = (t, k = 0) => look([0.1 * k, 1.6, 3.6 - t * 0.06], [0, 1.1, -1.6], 60);
const SROOM = (t) => look([-1.0, 1.45, 1.5 - t * 0.06], [-1.9, 1.0, -1.6], 54);
const GROOM = (t) => look([1.2, 1.45, 1.2 - t * 0.06], [1.6, 0.9, -2.2], 54);
const COR = (t, k = 0) => look([20 + k, 1.55, 4.2 - t * 0.06], [20 + k * 0.7, 1.1, -1.6], 56);
export const C = {
  M1: (t) => ({ ...SROOM(t), night: 0, drum: 0, lamp: 0.3 }),
  M2: (t) => ({ ...HOUSE(t), night: 1, lamp: 0.8, drum: 0 }),
  M3: (t) => ({ ...HOUSE(t, 1), night: 1, lamp: 0.8, drum: 0 }),
  M4: (t) => ({ ...COR(t), night: 1, drum: t > 2.1 ? 1 : 2 }),
  M5: (t) => ({ ...look([20.2, 1.25, 1.3], [20.25, 0.8, -1.7], 52), night: 1, drum: 1, gdoor: key([[0.6, 0], [1.1, 0.35]], t) }),
  M6: (t) => ({ ...GROOM(t), night: 1, drum: 2 }),
  M7: (t) => ({ ...HOUSE(t), night: 1, lamp: 0, drum: 2 }),
  M8: (t) => ({ ...look([1.25, 1.35, 1.0 - t * 0.05], [1.35, 0.7, -2.5], 58), night: 0, drum: 2 }),
  M9: (t) => ({ ...look([47.5, 1.9, 3.2 - t * 0.12], [46.2, 2.2, -4.9], 52), night: 0, clock: t < 1.57 ? 0 : 15 }),
  M10: (t) => ({ ...look([50.2, 1.7, 4.0 - t * 0.1], [50.6, 1.2, -2.0], 58), night: 0, clock: 15 }),
  M11: (t) => ({ ...look([18.0, 1.5, 2.2 - t * 0.06], [18.3, 1.0, -1.2], 54), night: 0, drum: 2 }),
  M12: (t) => ({ ...COR(t), night: 0, drum: 2, gdoor: 0.15 }),
  M13: (t) => ({ ...look([1.25, 1.45, 1.3 - t * 0.05], [1.35, 0.9, -2.5], 58), night: 0, drum: 2 }),
  M14: (t) => ({ ...SROOM(t), night: 1, lamp: 0.8, drum: 2 }),
};

export const SHOTS = [
  // 0.00 hook: the student with a huge drum — sticks up, but never hits it
  { name: "M1", at: A.M1, scene: "dorm", capY: 1700, p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [2.9, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [STUD(C.M1(t), [-1.25, 0, -1.1], { face: { eyes: "smug", brows: "smug", mouth: "smirk", look: [-1, 0.6] }, handR: STICKS, handL: STICKS, pose: mix(idle(t, 1), { r: armLoop(t, [[0, UPA], [0.6, [[212, 440], [150, 420], [120, 360], [110, 300]]], [1.2, UPA]]), l: armLoop(t + 0.3, [[0, UPA], [0.6, [[212, 440], [150, 420], [120, 360], [110, 300]]], [1.2, UPA]]) }) })],
    top: (t) => [<Label x={290} y={170} w={500} size={60} text="БУДИЛЬНИКИ 2" bg="#FFE45C" s={1} rot={-4} />, <Label x={90} y={330} w={900} size={42} text="КУПИЛ БАРАБАН — И НЕ УДАРИЛ" bg="#FFFFFF" s={1} rot={2} />] },
  // 2.93 after 100 alarm clocks Gromov sleeps only in earplugs
  { name: "M2", at: A.M2, scene: "dorm", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M2(t); return [STUD(c, [-1.0, 0, -1.3], { face: { eyes: "smug", brows: "smug", mouth: "smirk", look: [1, 0] }, pose: mix(idle(t, 1), { r: HIPS, l: HIPS }) }),
      GROM(c, [1.0, 0, -1.3], { plugs: t > 1.4 ? 1 : 0, face: { eyes: "squint", brows: "angry", mouth: "teeth" }, handR: t < 1.4 ? [P_(circ(300, 300, 24, 32), { fill: "#F28C3A", stroke: { width: 6, color: INK } })] : [], pose: mix(idle(t, 2), { r: armSeq(t, [[0.4, HOLD], [1.2, EAR], [1.6, DOWN]]), l: armSeq(t, [[0.4, DOWN], [1.2, EAR], [1.6, DOWN]]) }) })]; },
    top: (t) => [<Label x={160} y={200} w={760} size={52} text="ПРОФЕССОР ГРОМОВ" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-2} />, <Label x={300} y={1560} w={480} size={64} text="БЕРУШИ" bg="#F28C3A" fg="#FFFFFF" s={pop(t, 2.3, 9)} rot={3} />] },
  // 6.07 «Теперь звени сколько хочешь!» — he yells at the wall
  { name: "M3", at: A.M3, scene: "dorm", p: C.M3, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 1.7 ? Math.sin(t * 60) * 6 : 0, y: 0 }),
    mid: (t) => { const c = C.M3(t); return [STUD(c, [-0.8, 0, -1.3], { face: { eyes: "smug", brows: "smug", mouth: "smirk", look: [1, 0] }, pose: mix(idle(t, 1), { r: HIPS, l: [[212, 440], [150, 470], [110, 430], [100, 380]] }) }),
      GROM(c, [0.75, 0, -1.3], { plugs: 1, face: { eyes: "squint", brows: "angry", mouth: "talk", talk: [[0, 1.6]], look: [-1, 0] }, pose: mix(idle(t, 2), { r: t > 1.7 ? armLoop(t, [[0, KNOCK], [0.15, HOLD], [0.3, KNOCK]]) : gesture(t, 1, ["point", "up", "point"]), l: HIPS, lean: -6 }) })]; },
    top: (t) => [<Boom x={110} y={220} text="ТЕПЕРЬ ЗВЕНИ" s={pop(t, 0.05, 9)} col="#FFFFFF" rot={-4} size={96} w={860} />, <Boom x={110} y={360} text="СКОЛЬКО ХОЧЕШЬ!" s={pop(t, 0.6, 9)} col="#FFE45C" rot={3} size={84} w={860} />] },
  // 8.63 night: the student sneaks to Gromov's door with the drum
  { name: "M4", at: A.M4, scene: "dorm", p: C.M4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t), w = along(t, 0, 1.9, [16.5, 0, -0.8], [19.9, 0, -1.2]); return [STUD(c, w, { drum: t < 2.1, face: { eyes: "smug", brows: "up", mouth: "flat", look: [1, 0] }, pose: w[3] ? mix(walk(t, 0.9, 0.5), { r: CARRY, l: CARRY, lean: 6 }) : mix(crouch(t < 2.4 ? 0.4 : 0), { r: t < 2.1 ? CARRY : [[212, 440], [150, 400], [200, 320], [250, 290]], l: CARRY }) })]; },
    top: (t) => [<Label x={330} y={200} w={420} size={56} text="НОЧЬ" bg="#2A3A6A" fg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 11.58 the note: «До встречи ночью» — Gromov peeks out
  { name: "M5", at: A.M5, scene: "dorm", p: C.M5, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.7, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M5(t); return t > 0.8 ? [GROM(c, [19.75, 0, -1.75], { face: { eyes: "shock", brows: "up", mouth: "o", sweat: true, look: [0.5, 1] }, pose: mix(idle(t, 2), { r: DOWN, l: [[212, 440], [150, 400], [180, 320], [230, 280]] }) })] : []; },
    top: (t) => [<frame x={240} y={1060} width={600} height={360} layout="none" origin="center" animate={S(1, -4)}><rect x={10} y={14} width={600} height={340} radius={14} fill="#1E1418" /><rect x={0} y={0} width={600} height={340} radius={14} fill="#FFF8D8" strokeColor={INK} strokeWidth={8} />
      <text x={0} y={70} width={600} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={62} color="#1E1418">ДО ВСТРЕЧИ</text><text x={0} y={160} width={600} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={62} color="#D21E34">НОЧЬЮ 🥁</text></frame>] },
  // 13.37 earplugs deeper. The strongest. −40 dB
  { name: "M6", at: A.M6, scene: "dorm", p: C.M6, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [4, 1.08]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M6(t), k = key([[0, 1], [1.4, 1.6], [2.4, 2.1]], t); return [GROM(c, [1.5, 0, -1.6], { plugs: k, face: { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: mix(idle(t, 2), { r: armLoop(t, [[0, EAR], [0.2, [[212, 440], [160, 400], [160, 330], [190, 280]]], [0.4, EAR]]), l: armLoop(t + 0.1, [[0, EAR], [0.2, [[212, 440], [160, 400], [160, 330], [190, 280]]], [0.4, EAR]]) }) })]; },
    top: (t) => [<Boom x={200} y={220} text="ВЖИИИК!" s={pop(t, 0.3, 9)} col="#F28C3A" rot={-5} size={100} w={680} />, <Label x={190} y={1560} w={700} size={56} text="САМЫЕ МОЩНЫЕ" bg="#FFFFFF" s={pop(t, 1.89, 2.9) } rot={-2} />, <Label x={330} y={1560} w={420} size={84} text="−40 дБ" bg="#FFE45C" s={pop(t, 2.9, 9)} rot={3} />] },
  // 17.50 a quiet night; the student never even took out the sticks
  { name: "M7", at: A.M7, scene: "dorm", p: C.M7, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M7(t), a = proj(c, ...SBED), b = proj(c, ...GBED); return [STUD_L(c, SBED, 90, { face: { eyes: "happy", brows: "flat", mouth: "smirk" } }), GROM_L(c, GBED, -90, { plugs: 2 }), ...Zzz(a.px - 40, a.py - 120, t), ...Zzz(b.px, b.py - 120, t + 0.5)]; },
    top: (t) => [<Label x={290} y={200} w={500} size={60} text="ТИШИНА" bg="#2A3A6A" fg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />, <Label x={140} y={1560} w={800} size={44} text="ПАЛОЧКИ ДАЖЕ НЕ ДОСТАЛ" bg="#FFFFFF" s={pop(t, 1.13, 9)} rot={2} />] },
  // 20.21 his own alarm rings — he can't hear it
  { name: "M8", at: A.M8, scene: "dorm", p: C.M8, enter: "cut", cam: (t) => ({ s: 1.04, x: Math.sin(t * 50) * 4, y: 0 }),
    mid: (t) => { const c = C.M8(t), b = proj(c, ...GBED); return [GROM_L(c, GBED, -90, { plugs: 2 }), ringAt(c, [1.95, 0.62, -1.9], t, 1.2), ...Zzz(b.px, b.py - 160, t)]; },
    top: (t) => [<Boom x={190} y={220} text="ДЗЫНЬ! 7:00" s={pop(t, 0.05, 9)} col="#FFE45C" rot={-5} size={96} w={700} />, <Label x={240} y={1560} w={600} size={56} text="НЕ СЛЫШИТ" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 1.3, 9)} rot={3} />] },
  // 22.53 9:00 — no Gromov. 9:15
  { name: "M9", at: A.M9, scene: "dorm", p: C.M9, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M9(t); return [...[[47.0, 0, -1.0], [49.0, 0, -1.1], [51.5, 0, -1.0]].map((p, i) => MATES[i](c, p, { face: { eyes: "open", brows: "up", mouth: i === 1 ? "o" : "flat", look: [-0.5, -1] }, pose: mix(idle(t, i), { r: DOWN, l: HIPS }) })),
      STUD(c, [48.0, 0, 0.6], { face: { eyes: "smug", brows: "smug", mouth: "smirk", look: [-0.5, -1] }, pose: mix(idle(t, 4), { r: HIPS, l: HIPS }) })]; },
    top: (t) => [<Label x={330} y={200} w={420} size={84} text={t < 1.57 ? "9:00" : "9:15"} bg={t < 1.57 ? "#FFFFFF" : "#FFE45C"} s={1} rot={-3} />, <Label x={230} y={1560} w={620} size={52} text="ГРОМОВА НЕТ" bg="#FFFFFF" s={pop(t, 0.8, 9)} rot={2} />] },
  // 25.07 exam postponed
  { name: "M10", at: A.M10, scene: "dorm", p: C.M10, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M10(t); return [DEAN(c, [51.0, 0, -2.6], { flip: true, handR: [<rect x={250} y={240} width={110} height={140} radius={6} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />], face: { eyes: "open", brows: "flat", mouth: "talk", talk: [[0, 1.2]], glasses: true, look: [-1, 0] }, pose: mix(idle(t, 3), { r: HOLD, l: HIPS }) }),
      ...[[47.0, 0, -1.0], [49.0, 0, -1.1], [51.5, 0, 0.2]].map((p, i) => MATES[i](c, p, { face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: mix(jump(((t * 1.6 + i * 0.3) % 1)), { r: CHEER, l: CHEER }) })),
      STUD(c, [48.2, 0, 1.2], { face: { eyes: "smug", brows: "smug", mouth: "smirk" }, pose: mix(idle(t, 4), { r: HIPS, l: HIPS }) })]; },
    top: (t) => [<Label x={80} y={200} w={920} size={50} text="ЭКЗАМЕН ПЕРЕНОСИТСЯ" bg="#FFE45C" s={pop(t, 0.05, 9)} rot={-2} />] },
  // 26.34 Gromov bought 100 alarm clocks
  { name: "M11", at: A.M11, scene: "dorm", p: C.M11, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M11(t), w = along(t, 0, 1.4, [16.0, 0, -0.6], [18.6, 0, -1.0]); return [GROMD(c, w, { box: true, face: { eyes: "squint", brows: "angry", mouth: "teeth", look: [1, 0] }, pose: w[3] ? mix(walk(t, 0.9, 0.6), { r: CARRY, l: CARRY }) : mix(idle(t, 2), { r: CARRY, l: CARRY }) })]; },
    top: (t) => [<Label x={330} y={200} w={420} size={90} text="×100" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={-4} />] },
  // 27.99 every morning they wake the whole wing
  { name: "M12", at: A.M12, scene: "dorm", p: C.M12, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.sin(t * 60) * 5, y: Math.sin(t * 47) * 3 }),
    mid: (t) => { const c = C.M12(t); return [...[[18.7, 0, -1.3], [19.0, 0, -0.2], [21.3, 0, -1.3], [21.1, 0, -0.1]].map((p, i) => MATES[i % 3](c, p, { flip: p[0] > 20, face: { eyes: "squint", brows: "angry", mouth: "teeth", look: [p[0] > 20 ? -1 : 1, 0] }, pose: mix(idle(t, i), { r: EAR, l: EAR, bob: Math.sin(t * 14 + i) * 6 }) })),
      ...Array.from({ length: 9 }, (_, i) => ringAt(c, [19.55 + (i % 3) * 0.45, 0.5 + Math.floor(i / 3) * 0.6, -1.7], t + i * 0.13, 0.8, CLK[i % CLK.length]))]; },
    top: (t) => [<Boom x={140} y={220} text="ДЗЫНЬ-ДЗЫНЬ!" s={pop(t, 0.05, 9)} col="#FFE45C" rot={-4} size={96} w={800} />, <Label x={230} y={1560} w={620} size={52} text="ВСЁ КРЫЛО" bg="#FFFFFF" s={pop(t, 0.6, 9)} rot={2} />] },
  // 30.06 ...except Gromov
  { name: "M13", at: A.M13, scene: "dorm", p: C.M13, enter: "cut", cam: () => ({ s: 1.05, x: 0, y: 0 }),
    mid: (t) => { const c = C.M13(t), b = proj(c, ...GBED); return [GROM_L(c, GBED, -90, { plugs: 2 }), ...Array.from({ length: 6 }, (_, i) => ringAt(c, [0.9 + i * 0.35, 1.05 + (i % 2) * 0.3, -2.75], t + i * 0.1, 0.8, CLK[i % CLK.length])), ...Zzz(b.px, b.py - 160, t)]; },
    top: (t) => [<Label x={190} y={1560} w={700} size={54} text="КРОМЕ ГРОМОВА" bg="#FFE45C" s={pop(t, 0.05, 9)} rot={-3} />] },
  // 30.86 the student sold the drum — and bought earplugs
  { name: "M14", at: A.M14, scene: "dorm", capY: 1700, p: C.M14, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [2.2, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [STUD(C.M14(t), [-1.25, 0, -1.1], { plugs: t > 1.6, face: { eyes: "smug", brows: "smug", mouth: "smirk", look: [-1, 0.4] }, pose: mix(idle(t, 1), { r: armSeq(t, [[1.0, HOLD], [1.5, EAR], [2.0, HIPS]]), l: armSeq(t, [[1.0, DOWN], [1.5, EAR], [2.0, HIPS]]) }) })],
    top: (t) => [<Label x={290} y={200} w={500} size={62} text="ПРОДАНО" bg="#8FD06A" s={pop(t, 0.3, 9)} rot={-4} />, <Label x={300} y={360} w={480} size={58} text="+ БЕРУШИ" bg="#F28C3A" fg="#FFFFFF" s={pop(t, 1.67, 9)} rot={3} />] },
  // 33.15 loop: first frame
  { name: "M15", at: A.M15, scene: "dorm", capY: 1700, p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [STUD(C.M1(0), [-1.25, 0, -1.1], { face: { eyes: "smug", brows: "smug", mouth: "smirk", look: [-1, 0.6] }, handR: STICKS, handL: STICKS, pose: mix(idle(0, 1), { r: UPA, l: UPA }) })],
    top: () => [<Label x={290} y={170} w={500} size={60} text="БУДИЛЬНИКИ 2" bg="#FFE45C" s={1} rot={-4} />, <Label x={90} y={330} w={900} size={42} text="КУПИЛ БАРАБАН — И НЕ УДАРИЛ" bg="#FFFFFF" s={1} rot={2} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
