// «Двойка обоим» — 27.89 s, Dipper. Three.js set: scenes3.js ('cls'). Board on z=-4; teacher stands at (1.7,0,-3.3); Vasya at the board (-1.0,0,-3.45);
// Petya sits at (0.32, 1.1) (front desk, centre column), Vasya's seat next to him (-0.32, 1.1).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.mi = { body: "#B8344A", shade: "#8A2234", hat: null };
OUTFIT.vasya = { body: "#3A6FD0", shade: "#2A52A0", hat: null };
OUTFIT.petya = { body: "#F2B33A", shade: "#C88A20", hat: null };
const KIDC = [["#E86A9A", "#C04A78"], ["#40A060", "#2E7A46"], ["#8A6AD0", "#6A4AA8"], ["#E8703A", "#C0522A"], ["#3AB8C0", "#2A8A90"], ["#D04040", "#A02E2E"], ["#7A8A9A", "#5A6A7A"], ["#C0A040", "#907820"]];
KIDC.forEach(([b, s], i) => (OUTFIT["k" + i] = { body: b, shade: s, hat: null }));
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
const stand = (c, X, Y, Z, H = 1.7) => { const p = proj(c, X, Y, Z), s = H * p.f * 960 / (p.z * 985); return { x: p.px - 300, y: p.py - 500 - 485 * s, s, z: p.z }; };
const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const toS = (st, lx, ly) => [st.x + 300 + (lx - 300) * st.s, st.y + 500 + (ly - 500) * st.s];

function Boom({ x, y, text, s = 1, rot = -8, col = "#FFD34A", size = 110, w = 640 }) {
  if (s <= 0.01) return null;
  return <frame x={x} y={y} width={w} height={size * 1.8} layout="none" origin="center" animate={S(s, rot)}>
    <text x={6} y={10} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color="#1E1418">{text}</text>
    <text x={0} y={0} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color={col} strokeColor="#1E1418" strokeWidth={6}>{text}</text></frame>;
}
const Flash = ({ a, col = "#FFFFFF" }) => (a > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={col} opacity={a} /> : null);

// ---- looks ----
const BUN = [P_("M150 150 C140 40 460 40 450 150 C420 90 180 90 150 150 Z", { fill: "#9A9AA2", stroke: { width: 8, color: INK } }), P_(circ(300, 40, 70, 55), { fill: "#9A9AA2", stroke: { width: 8, color: INK } }), P_("M260 30 C290 10 320 15 340 40", { stroke: { width: 6, color: "#6A6A72", cap: "round" } })];
const COLLAR = [P_("M250 420 L300 470 L350 420 L330 410 L300 440 L270 410 Z", { fill: "#FFFFFF", stroke: { width: 5, color: INK } }), P_(circ(300, 480, 12, 10), { fill: "#E8D8C0", stroke: { width: 4, color: INK } })];
const HAIR = (col, kind = 0) => kind === 0 ? [P_("M160 130 C170 40 290 20 330 70 C360 20 450 50 440 130 C400 90 360 110 330 100 C290 80 220 90 160 130 Z", { fill: col, stroke: { width: 8, color: INK } })]
  : kind === 1 ? [P_("M170 110 L190 40 L230 95 L260 20 L300 90 L340 25 L365 95 L410 40 L430 110 Z", { fill: col, stroke: { width: 7, color: INK, join: "round" } })]
  : [P_("M150 160 C140 40 460 40 450 160 C420 100 180 100 150 160 Z", { fill: col, stroke: { width: 8, color: INK } }), P_(circ(130, 220, 34, 50), { fill: col, stroke: { width: 7, color: INK } }), P_(circ(470, 220, 34, 50), { fill: col, stroke: { width: 7, color: INK } })];
const HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]];
const LIFT = [[212, 440], [130, 330], [150, 120], [220, -20]], POINT = [[212, 440], [120, 470], [60, 420], [-20, 380]];
const MOUTHC = [[212, 440], [170, 400], [230, 330], [280, 300]], DESKA = [[212, 440], [190, 520], [230, 570], [270, 590]];
const CHESTG = [[212, 440], [180, 530], [215, 575], [255, 565]];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} face={{ ...base, ...opt.face }} hold={[...(typeof hold === "function" ? hold(opt) : hold), ...(opt.hold || [])]} pose={opt.pose} anim={opt.anim || []} handR={opt.handR || []} handL={opt.handL || []} />; };
const MI = MK("mi", 1.68, [...COLLAR, ...BUN], { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true });
const VASYA = MK("vasya", 1.38, HAIR("#6A4A2A", 0), { eyes: "open", brows: "flat", mouth: "flat" });
const PETYA = MK("petya", 1.38, HAIR("#D8642A", 1), { eyes: "smug", brows: "smug", mouth: "smirk" });
const KID = (i) => MK("k" + (i % 8), 1.32 + (i % 3) * 0.04, HAIR(["#2A1E1A", "#E8C060", "#6A4A2A", "#1E1E2A"][i % 4], [0, 2, 1, 2, 0][i % 5]), { eyes: "open", brows: "flat", mouth: "flat" });
const SITY = -0.12;
// pupils in the seats (col, row, side) -> world feet point
const COLS = [-2.6, 0, 2.6], ROWS = [0.6, 2.0, 3.4, 4.8];
const seat = (ci, ri, sd) => [COLS[ci] + sd * 0.32, SITY, ROWS[ri] + 0.5];
const KIDS = []; let ki = 0; for (let ri = 0; ri < 4; ri++) for (let ci = 0; ci < 3; ci++) for (const sd of [-1, 1]) { if (ri === 0 && ci === 1) continue; if ((ri * 3 + ci + (sd > 0 ? 1 : 0)) % 5 === 3) continue; KIDS.push({ p: seat(ci, ri, sd), i: ki++ }); }
const PET = seat(1, 0, 1), VAS = seat(1, 0, -1);
// 2D desk (front panel + top) drawn over seated pupils, seen from the board side
const Desk2D = (c, cx, rz) => { const q = (pts) => pts.map(([x, y, z]) => { const p = proj(c, x, y, z); return `${p.px.toFixed(1)} ${p.py.toFixed(1)}`; });
  const top = q([[cx - 0.6, 0.72, rz - 0.25], [cx + 0.6, 0.72, rz - 0.25], [cx + 0.6, 0.72, rz + 0.25], [cx - 0.6, 0.72, rz + 0.25]]), fr = q([[cx - 0.6, 0.72, rz - 0.25], [cx + 0.6, 0.72, rz - 0.25], [cx + 0.58, 0.32, rz - 0.25], [cx - 0.58, 0.32, rz - 0.25]]);
  return [P_("M" + fr.join(" L") + " Z", { fill: "#7A4E2A", stroke: { width: 5, color: INK, join: "round" } }), P_("M" + top.join(" L") + " Z", { fill: "#B8844A", stroke: { width: 5, color: INK, join: "round" } })]; };
// draw a set of seated people + all desks sorted by depth (far first)
const Class = (c, people, t, skipDesk = null) => { const items = people.map((o) => ({ z: proj(c, o.p[0], 0.5, o.p[2]).z, n: o.n }));
  for (const cx of COLS) for (const rz of ROWS) { const z = proj(c, cx, 0.5, rz - 0.25).z; if (z > 0.3) items.push({ z, n: Desk2D(c, cx, rz) }); }
  return items.filter((o) => o.z > 0.25).sort((a, b) => b.z - a.z).map((o) => o.n).flat(); };
const kidsNodes = (c, t, opt = () => ({})) => KIDS.map((k) => ({ p: k.p, n: KID(k.i)(c, k.p, { sit: true, face: { blinks: [0.5 + rnd(k.i) * 2] }, pose: mix(idle(t, k.i), { r: DESKA, l: DESKA }), ...opt(k) }) }));
const Thought = (st, text, t, k = 0) => { const [x, y] = toS(st, 420, 40), b = Math.sin(t * 3 + k) * 6;
  return [P_(circ(x - 30, y + 60 + b, 12, 12), { fill: "#FFFFFF", stroke: { width: 4, color: INK } }), P_(circ(x + 40, y - 10 + b, 70 * Math.max(0.85, st.s * 1.3), 44 * Math.max(0.85, st.s * 1.3)), { fill: "#FFFFFF", stroke: { width: 5, color: INK } }),
    <text x={x - 60} y={y - 34 + b} width={200} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={Math.max(40, 50 * st.s * 1.3)} color="#1E1418">{text}</text>]; };
const Sweat = (st, t, n = 5) => Array.from({ length: n }, (_, i) => { const u = (t * 1.2 + i / n) % 1, [x, y] = toS(st, 300 + (i % 2 ? 160 : -160) + (i - 2) * 10, 140 + u * 260);
  return P_(`M${x} ${y - 22} C${x + 14} ${y} ${x + 14} ${y + 14} ${x} ${y + 16} C${x - 14} ${y + 14} ${x - 14} ${y} ${x} ${y - 22} Z`, { fill: "#9AD4FF", stroke: { width: 4, color: INK }, opacity: 1 - u * 0.5 }); });
// journal (2D close-up)
function Journal({ t, five = 0, two = 0, pen = null }) {
  const rows = [["Васильев В.", five ? "5" : ""], ["Иванов И.", "4"], ["Кузнецова А.", "3"], ["Петров П.", "5"], ["Смирнов Д.", "4"], ["Марья Ивановна", two ? "2" : ""]];
  return <frame x={60} y={360} width={960} height={1060} layout="none" origin="center" animate={S(1, -3)}>
    <rect x={14} y={18} width={940} height={1040} radius={14} fill="#1E1418" /><rect x={0} y={0} width={940} height={1040} radius={14} fill="#2A4A8A" strokeColor={INK} strokeWidth={7} />
    <rect x={30} y={30} width={880} height={980} radius={8} fill="#FBF6E8" strokeColor={INK} strokeWidth={5} />
    <text x={30} y={60} width={880} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={52} color="#2A4A8A">ЖУРНАЛ 6 «Б»</text>
    {rows.map(([n, g], i) => [<rect x={60} y={170 + i * 135} width={820} height={3} fill="#9AB0D0" />, <text x={70} y={195 + i * 135} width={560} fontFamily="Montserrat" fontWeight={800} fontSize={i === 5 ? 50 : 46} color={i === 5 ? "#B8344A" : "#2A2A3A"}>{n}</text>, <rect x={680} y={185 + i * 135} width={3} height={100} fill="#9AB0D0" />,
      g ? <frame x={700} y={160 + i * 135} width={160} height={140} layout="none" origin="center" animate={S(i === 5 ? Math.max(0.01, two) : i === 0 ? Math.max(0.01, five) : 1, -6)}><text x={0} y={0} width={160} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={120} color="#E02030">{g}</text></frame> : null])}
    {pen ? [P_(`M${pen[0]} ${pen[1]} L${pen[0] + 160} ${pen[1] - 160}`, { stroke: { width: 30, color: INK, cap: "round" } }), P_(`M${pen[0]} ${pen[1]} L${pen[0] + 160} ${pen[1] - 160}`, { stroke: { width: 20, color: "#E02030", cap: "round" } }), P_(circ(pen[0] + 190, pen[1] - 180, 70, 60), { fill: "#F2CFA6", stroke: { width: 7, color: INK } })] : null}
  </frame>;
}

// ---------- timing ----------
const A = { S1: 0, S1b: 3.13, S2: 4.47, S2b: 5.27, S2c: 7.7, S3: 8.5, S4: 10.13, S5: 13.25, S5b: 14.76, S6: 17.07, S6b: 18.62, S7: 19.11, S7b: 19.9, S8: 21.11, S9: 22.29, S10: 24.47, S10b: 26.3, S11: 27.3 };
export const T = 27.89;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const MIP = [1.7, 0, -3.3], VB = [-1.0, 0, -3.45];
const HIT = 1.05;
export const C = {
  S1: (t) => ({ ...look([0.5 + t * 0.03, 1.4, -0.4 - t * 0.1], [1.2, 1.4, -4], 54), rule: 1, chalk: t > HIT ? cl((t - HIT) / 1.1) : 0, chalkAt: [0.75, 1.55] }),
  S1b: (t) => ({ ...look([1.05, 0.95, -1.45 + t * 0.08], [1.7, 1.5, -3.3], 46), rule: 1 }),
  S2: (t) => ({ ...look([-0.5, 1.3, -1.2], [-1.3, 1.25, -3.6], 50), rule: 1 }),
  S2b: (t) => ({ ...look([-1.6, 1.72, -2.1 + t * 0.06], [-1.6, 1.72, -4], 72), rule: 1 }),
  S2c: (t) => ({ ...look([-0.75, 1.25, -2.2], [-1.0, 1.2, -3.45], 44), rule: 1 }),
  S3: (t) => ({ ...look([0.3, 2.35 - t * 0.04, -2.3], [0.0, 0.45, 3.2], 60), rule: 1 }),
  S4: (t) => ({ ...look([0.75, 1.15, -0.75 + t * 0.04], [0.2, 0.95, 1.1], 50), rule: 1 }),
  S5: (t) => ({ ...look([1.05, 0.95, -1.5], [1.7, 1.5, -3.3], 48), rule: 1 }),
  S5b: (t) => ({ ...look([0.7, 1.45, -1.3], [1.0, 1.45, -4], 56), rule: 1, tw: cl((t - 0.1) / 2.0) }),
  S6: (t) => ({ ...look([-0.75, 1.3, -1.7], [-1.5, 1.2, -3.6], 54), rule: 1, tw: 1, ans: cl((t - 0.15) / 1.3) }),
  S7: (t) => ({ ...look([0.75, 1.15, -0.75], [0.2, 0.95, 1.1], 46), rule: 1, tw: 1, ans: 1 }),
  S7b: (t) => ({ ...look([0.8, 1.45, -0.9 + t * 0.1], [1.15, 1.4, -4], 56), rule: 1, tw: 1, ans: 1 }),
  S8: (t) => ({ ...look([-1.7 + t * 2.0, 2.1, -2.2], [-1.7 + t * 2.0, 2.25, -4], 60), rule: 1, tw: 1, ans: 1 }),
  S9: (t) => ({ ...look([0.75, 1.3, -0.85], [-0.15, 1.1, 1.2], 52), rule: 1, tw: 1, ans: 1 }),
  S10: (t) => ({ ...look([-1.5, 1.25, 0.4], [-2.6, 1.1, -2.6], 46), rule: 1, tw: 1, ans: 1 }),
};
// teacher pose for the smack: pointer raised, then slammed onto the board
const S1mid = (t) => { const c = C.S1(t), st = stand(c, ...MIP, 1.68), sw = key([[0, 0], [0.75, 0], [HIT, 1], [HIT + 0.25, 0.7], [2.2, 0.75], [3.2, 0.2]], t);
  const hand = toS(st, 380, lerp(60, 120, sw)), hitP = proj(c, 0.75, 1.55, -3.95), up = [hand[0] + 60, hand[1] - 380], tip = [lerp(up[0], hitP.px, sw), lerp(up[1], hitP.py, sw)];
  return [MI(c, MIP, { face: t > HIT ? { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true } : { eyes: "squint", brows: "angry", mouth: "flat", glasses: true }, pose: mix(idle(t, 1), { r: LIFT, l: HIPS, lean: -sw * 6 }) }),
    P_(`M${hand[0]} ${hand[1]} L${tip[0]} ${tip[1]}`, { stroke: { width: 18, color: INK, cap: "round" } }), P_(`M${hand[0]} ${hand[1]} L${tip[0]} ${tip[1]}`, { stroke: { width: 10, color: "#C8863A", cap: "round" } })]; };
const S1top = (t) => { const c = C.S1(t), hp = proj(c, 0.75, 1.55, -3.95); return [<Flash a={t > HIT && t < HIT + 0.06 ? 0.35 : 0} />, <Boom x={hp.px - 280} y={hp.py - 240} text="ТРЕСЬ!" s={pop(t, HIT, 1.0)} col="#FFFFFF" rot={-6} size={120} w={560} />]; };

export const SHOTS = [
  // 0.00 hook: Marya Ivanovna slams the pointer on the board — chalk flies
  { name: "S1", at: A.S1, scene: "cls", p: C.S1, cam: (t) => ({ s: 1.0, x: t > HIT && t < HIT + 0.3 ? Math.sin(t * 120) * 12 : 0, y: 0 }), mid: S1mid, top: S1top },
  // 3.13 low angle: «Кто подскажет — двойка обоим!»
  { name: "S1b", at: A.S1b, scene: "cls", p: C.S1b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), blur: 5,
    mid: (t) => { const c = C.S1b(t); return [MI(c, MIP, { face: { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true }, pose: mix(idle(t, 1), { r: POINT, l: HIPS, lean: Math.sin(t * 8) * 2 }) })]; },
    top: (t) => [<Boom x={110} y={300} text="ДВОЙКА ОБОИМ!" s={pop(t, 0.75, 9)} col="#FF5A4A" rot={-4} size={92} w={860} />] },
  // 4.47 Vasya at the board with the chalk
  { name: "S2", at: A.S2, scene: "cls", p: C.S2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S2(t); return [VASYA(c, VB, { flip: true, face: { eyes: "open", brows: "sad", mouth: "flat", look: [-1, -0.5] }, pose: mix(idle(t, 2), { r: [[212, 440], [130, 400], [70, 350], [20, 330]], l: DOWN }) })]; },
    top: () => [] },
  // 5.27 the task: price up 10%, then down 10%
  { name: "S2b", at: A.S2b, scene: "cls", p: C.S2b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Boom x={640} y={1060} text="↑10%" s={pop(t, 0.35, 9)} col="#8FD06A" rot={-6} size={100} w={380} />, <Boom x={640} y={1220} text="↓10%" s={pop(t, 1.75, 9)} col="#FF5A4A" rot={6} size={100} w={380} />] },
  // 7.70 Vasya sweats buckets
  { name: "S2c", at: A.S2c, scene: "cls", p: C.S2c, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), blur: 5,
    mid: (t) => { const c = C.S2c(t); return [VASYA(c, VB, { flip: true, face: { eyes: "shock", brows: "sad", mouth: "o", sweat: true, look: [-1, 0] }, pose: mix(idle(t, 2), { r: [[212, 440], [130, 400], [70, 350], [20, 330]], l: DOWN, bob: Math.sin(t * 30) * 3 }) })]; },
    top: (t) => Sweat(stand(C.S2c(t), ...VB, 1.38), t, 6) },
  // 8.50 the whole class knows the answer — and keeps quiet (hands over mouths)
  { name: "S3", at: A.S3, scene: "cls", p: C.S3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const c = C.S3(t), quiet = t > 1.1; const ppl = [...kidsNodes(c, t, (k) => ({ face: { eyes: "smug", brows: "up", mouth: quiet ? "flat" : "smirk" }, pose: mix(idle(t, k.i), { r: quiet ? MOUTHC : DESKA, l: DESKA }) })), { p: PET, n: PETYA(c, PET, { sit: true, face: { eyes: "smug", brows: "up", mouth: "flat" }, pose: mix(idle(t, 9), { r: quiet ? MOUTHC : DESKA, l: DESKA }) }) }];
      const bubbles = t < 1.1 ? KIDS.filter((k, i) => i % 2 === 0).map((k) => Thought(stand(c, k.p[0], k.p[1], k.p[2], 1.34), "198", t, k.i)).flat() : [];
      return [...Class(c, ppl, t), ...bubbles, <Boom x={240} y={260} text={quiet ? "ТСС…" : ""} s={pop(t, 1.15, 9)} col="#FFFFFF" rot={-4} size={100} w={600} />]; } },
  // 10.13 Petya raises his hand: «а правда, что тут все пишут двести?»
  { name: "S4", at: A.S4, scene: "cls", p: C.S4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }), blur: 4,
    top: (t) => { const c = C.S4(t); return Class(c, [{ p: PET, n: PETYA(c, PET, { sit: true, face: { eyes: t > 0.9 ? "open" : "smug", brows: "up", mouth: t > 0.9 ? "o" : "smirk", blush: t > 0.9, blinks: [1.6] }, pose: mix(idle(t, 9), { r: armSeq(t, [[0, DESKA], [0.45, UPA]]), l: DESKA }) }) }], t); } },
  // 13.25 «Конечно пишут, двоечники!»
  { name: "S5", at: A.S5, scene: "cls", p: C.S5, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), blur: 5,
    mid: (t) => { const c = C.S5(t); return [MI(c, MIP, { face: { eyes: "happy", brows: "smug", mouth: "grin", glasses: true }, pose: mix(laughPose(t, 1), { r: POINT }) })]; },
    top: (t) => [<Boom x={150} y={300} text="ДВОЕЧНИКИ!" s={pop(t, 0.6, 9)} col="#FFE45C" rot={-4} size={96} w={780} />] },
  // 14.76 she writes it herself: «200 — ЛОВУШКА!» and a big circled 198
  { name: "S5b", at: A.S5b, scene: "cls", p: C.S5b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S5b(t), w = Math.sin(t * 22) * 30; return [MI(c, [1.55, 0, -3.5], { flip: true, face: { eyes: "smug", brows: "smug", mouth: "grin", glasses: true, look: [-1, -0.5] }, pose: mix(idle(t, 1), { r: [[212, 440], [130, 380], [80 + w * 0.3, 300 + w], [20, 280 + w]], l: HIPS }) })]; },
    top: () => [] },
  // 17.07 Vasya writes «Ответ: 198»
  { name: "S6", at: A.S6, scene: "cls", p: C.S6, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S6(t), w = Math.sin(t * 25) * 20; return [VASYA(c, [-1.1, 0, -3.45], { flip: true, face: { eyes: "happy", brows: "up", mouth: "grin", look: [-1, 0.5] }, pose: mix(idle(t, 2), { r: [[212, 440], [130, 480], [60, 520 + w], [0, 540 + w]], l: DOWN }) })]; },
    top: () => [] },
  // 18.62 «Пятёрка»
  { name: "S6b", at: A.S6b, scene: "cls", p: C.S6, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<rect x={0} y={0} width={1080} height={1920} fill="#000000" opacity={0.35} />, <Journal t={t} five={pop(t, 0.12, 9)} pen={[760, 300]} />] },
  // 19.11 Petya didn't hint — innocent halo
  { name: "S7", at: A.S7, scene: "cls", p: C.S7, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }), blur: 4,
    top: (t) => { const c = C.S7(t), st = stand(c, ...PET, 1.38), [hx, hy] = toS(st, 300, -20); return [...Class(c, [{ p: PET, n: PETYA(c, PET, { sit: true, face: { eyes: "happy", brows: "up", mouth: "smirk" }, pose: mix(idle(t, 9), { r: [[212, 440], [160, 420], [110, 470], [70, 520]], l: [[212, 440], [160, 420], [110, 470], [70, 520]] }) }) }], t),
      P_(circ(hx, hy + Math.sin(t * 4) * 8, 130 * st.s, 30 * st.s), { stroke: { width: 16, color: "#FFE45C" } })]; } },
  // 19.90 the teacher said it herself (she taps the circled 198 proudly)
  { name: "S7b", at: A.S7b, scene: "cls", p: C.S7b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S7b(t); return [MI(c, MIP, { face: { eyes: "smug", brows: "smug", mouth: "grin", glasses: true }, pose: mix(idle(t, 1), { r: [[212, 440], [120, 420], [40, 380], [-40, 330 + Math.abs(Math.sin(t * 8)) * 30]], l: HIPS }) })]; },
    top: (t) => { const c = C.S7b(t), p = proj(c, 0.88, 1.48, -3.95); return [P_(`M${p.px - 260} ${p.py + 260} L${p.px - 70} ${p.py + 70}`, { stroke: { width: 18, color: "#FFE45C", cap: "round" }, opacity: t > 0.3 ? 1 : 0 }), P_(`M${p.px - 70} ${p.py + 70} L${p.px - 120} ${p.py + 80} M${p.px - 70} ${p.py + 70} L${p.px - 80} ${p.py + 120}`, { stroke: { width: 18, color: "#FFE45C", cap: "round" }, opacity: t > 0.3 ? 1 : 0 })]; } },
  // 21.11 the rule is on the board: «КТО ПОДСКАЖЕТ — ДВОЙКА ОБОИМ!»
  { name: "S8", at: A.S8, scene: "cls", p: C.S8, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }), top: () => [] },
  // 22.29 Vasya stands up at his desk and points: «Вы подсказали. Двойка обоим.»
  { name: "S9", at: A.S9, scene: "cls", p: C.S9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const c = C.S9(t), up = ease(t / 0.4), vp = [VAS[0], lerp(SITY, 0, up), VAS[2] + up * 0.25];
      const ppl = [...kidsNodes(c, t, (k) => ({ face: { eyes: "shock", brows: "up", mouth: "o" } })), { p: PET, n: PETYA(c, PET, { sit: true, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: mix(idle(t, 9), { r: DESKA, l: DESKA }) }) },
        { p: [vp[0], 0, vp[2] + 0.3], n: VASYA(c, vp, { sit: up < 0.5, face: { eyes: "squint", brows: "angry", mouth: t > 0.6 ? "teeth" : "flat" }, pose: mix(idle(t, 2), { r: armSeq(t, [[0.3, DOWN], [0.6, POINT]]), l: HIPS }) }) }];
      return [...Class(c, ppl, t), <Boom x={140} y={280} text="ДВОЙКА ОБОИМ!" s={pop(t, 1.45, 9)} col="#FF5A4A" rot={-4} size={88} w={820} />]; } },
  // 24.47 the class watches her open the journal…
  { name: "S10", at: A.S10, scene: "cls", p: C.S10, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S10(t); return [MI(c, [-2.25, 0, -2.6], { face: { eyes: "open", brows: "sad", mouth: "flat", glasses: true, sweat: true }, pose: mix(idle(t, 1), { r: CHESTG, l: CHESTG }), hold: [<rect x={200} y={520} width={200} height={70} radius={6} fill="#2A4A8A" strokeColor={INK} strokeWidth={6} />] })]; },
    top: (t) => { const c = C.S10(t); return KIDS.filter((k) => k.p[0] < -1).slice(0, 3).map((k) => { const st = stand(c, k.p[0], k.p[1], k.p[2], 1.34); return st.z > 0.4 ? [<Toon env="skin" {...st} o={"k" + (k.i % 8)} dur={4} sit face={{ eyes: "shock", brows: "up", mouth: "o", look: [-1, -0.5] }} hold={HAIR("#2A1E1A", k.i % 3)} pose={mix(idle(t, k.i), { r: DESKA, l: DESKA })} />] : []; }).flat(); } },
  // 26.30 …and give a 2 — to herself
  { name: "S10b", at: A.S10b, scene: "cls", p: C.S10, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<rect x={0} y={0} width={1080} height={1920} fill="#000000" opacity={0.35} />, <Journal t={t} five={1} two={pop(t, 0.45, 9)} pen={[760, 980 - Math.abs(Math.sin(t * 14)) * 20]} />, <Boom x={160} y={1460} text="…СЕБЕ" s={pop(t, 0.62, 9)} col="#FF5A4A" rot={-5} size={100} w={760} />] },
  // 27.30 loop back to the start
  { name: "S11", at: A.S11, scene: "cls", p: () => C.S1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), mid: () => S1mid(0), top: () => S1top(0) },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
