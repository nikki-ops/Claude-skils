// «Хвосты крыс» — 27.6 s, Dipper. Three.js set: scenes3.js (town / farm at x≈60). Easter egg: one rat WITH a tail hidden in every 3D shot.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.gov = { body: "#F4F0E4", shade: "#D0C8B4", hat: null, tie: "#2F5FA8" };
OUTFIT.hunt = { body: "#8A6A44", shade: "#6A4E30", hat: null };
OUTFIT.hunt2 = { body: "#5A7A9A", shade: "#3E5A78", hat: null };
OUTFIT.clerk = { body: "#4F5B78", shade: "#353E55", hat: null, tie: "#D21E34" };
OUTFIT.farm = { body: "#C86A3A", shade: "#9A4A2A", hat: "straw" };
const EXTRA = [["#E86A7A", "#B84A5A", "beret"], ["#8FD06A", "#5A9A3A", null], ["#B79AEA", "#8A6CC4", "bowler"], ["#6AB8EE", "#3A88C0", "straw"], ["#F29A5A", "#C86A2A", null], ["#E8C0D0", "#C090A8", null]];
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
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]], SHOW = [[212, 440], [150, 400], [140, 320], [170, 250]];
const RUB = [[212, 440], [200, 520], [260, 530], [300, 520]], CARRY = [[212, 440], [170, 380], [190, 300], [240, 260]];
const HELMET = [P_("M130 130 C130 20 470 20 470 130 Z", { fill: "#F4EAD0", stroke: { width: 8, color: INK } }), P_("M90 128 C150 112 450 112 510 128 C470 150 130 150 90 128 Z", { fill: "#E8DCC0", stroke: { width: 7, color: INK } }), P_("M140 110 L460 110", { stroke: { width: 10, color: "#8A6A40" } })];
const NONLA = [P_("M60 140 L300 -10 L540 140 Z", { fill: "#E8D29A", stroke: { width: 8, color: INK, join: "round" } }), P_("M140 110 L460 110 M200 70 L400 70", { stroke: { width: 4, color: "#B89A5A" } })];
const SACK = [P_("M160 470 C120 520 120 660 200 690 L280 690 C340 660 330 520 290 470 Z", { fill: "#C8A870", stroke: { width: 7, color: INK } }), P_("M190 470 L260 470", { stroke: { width: 8, color: "#6A4A2A" } }), ...[0, 1, 2].map((i) => P_(`M${215 + i * 18} 470 C${210 + i * 18} 420 ${240 + i * 22} 400 ${255 + i * 20} 380`, { stroke: { width: 5, color: "#C88A8A", cap: "round" } }))];
const H_SCROLL = [<rect x={250} y={230} width={120} height={150} radius={6} fill="#FFF8D8" strokeColor={INK} strokeWidth={6} />, P_("M265 270 L355 270 M265 295 L355 295 M265 320 L330 320", { stroke: { width: 5, color: "#9A8A6A" } })];
const H_COIN = [P_(circ(300, 300, 34, 34), { fill: "#F2C14E", stroke: { width: 6, color: INK } }), <text x={266} y={278} width={70} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={32} color="#8A6A1A">1¢</text>];
const H_TAIL = [P_("M270 300 C330 260 380 340 440 290 C470 265 490 280 500 300", { stroke: { width: 9, color: "#C88A8A", cap: "round" } })];
const H_SCISS = [P_("M260 290 L420 310 M260 320 L420 300", { stroke: { width: 9, color: "#9AA0A8", cap: "round" } }), P_(circ(250, 285, 16, 16), { stroke: { width: 6, color: "#D21E34" } }), P_(circ(250, 325, 16, 16), { stroke: { width: 6, color: "#D21E34" } })];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const GOV = MK("gov", 1.8, [...HELMET], { eyes: "smug", brows: "smug", mouth: "smirk", stache: true });
const HUNT = MK("hunt", 1.62, (o) => [...NONLA, ...(o.sack ? SACK : [])], { eyes: "happy", brows: "up", mouth: "grin" });
const HUNT2 = MK("hunt2", 1.66, (o) => [...NONLA, ...(o.sack ? SACK : [])], { eyes: "smug", brows: "smug", mouth: "smirk" });
const CLERK = MK("clerk", 1.7, [], { eyes: "open", brows: "flat", mouth: "flat", glasses: true });
const FARM = MK("farm", 1.7, [], { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.55 + (i % 3) * 0.1, [], { eyes: "shock", brows: "up", mouth: "o" }));
// rat: 2D, feet at a world point; tail=false => stump
function Rat({ c, P, t, tail = false, flip = false, k = 1, run = true }) { const p = proj(c, P[0], P[1] || 0, P[2]); if (p.z < 0.3) return null; const s = 0.6 * k * p.f * 960 / p.z / 200, b = run ? Math.abs(Math.sin(t * 30 + P[0] * 3)) * 6 : 0;
  return <frame x={p.px - 100} y={p.py - 120 - b} width={200} height={120} layout="none" origin="bottom" animate={S(flip ? -s : s)}>
    {tail ? P_("M40 80 C0 70 -10 40 -40 50", { stroke: { width: 7, color: "#C88A8A", cap: "round" } }) : P_(circ(40, 82, 6, 6), { fill: "#C88A8A", stroke: { width: 3, color: INK } })}
    {P_("M40 80 C40 40 120 30 150 60 C175 72 185 85 175 95 C140 108 60 110 40 80 Z", { fill: "#8A8A92", stroke: { width: 6, color: INK } })}
    {P_(circ(140, 52, 14, 14), { fill: "#E8A0A8", stroke: { width: 5, color: INK } })}{P_(circ(160, 72, 5, 5), { fill: INK })}{P_(circ(182, 92, 6, 6), { fill: "#E86A7A" })}
    {P_(run ? `M80 100 L${70 + Math.sin(t * 30 + P[0]) * 10} 118 M130 100 L${140 - Math.sin(t * 30 + P[0]) * 10} 118` : "M80 100 L80 116 M130 100 L130 116", { stroke: { width: 6, color: INK, cap: "round" } })}</frame>; }
// a running swarm on the road: n rats running along +x (toward a camera placed at +x) or across
const swarm = (c, t, n, sp = 4, x0 = -14, x1 = 14, seed = 0) => Array.from({ length: n }, (_, i) => { const r = Math.sin(i * 12.9898 + seed) * 43758.5453, u = r - Math.floor(r);
  const L = x1 - x0, x = x0 + ((((t * sp * (0.8 + u * 0.5) + i * 1.37) % L) + L) % L), z = -3.4 + ((i * 7.31) % 7.0); return [x, 0, z]; })
  .filter((p) => proj(c, p[0], 0, p[2]).z > 0.4).sort((a, b) => proj(c, b[0], 0, b[2]).z - proj(c, a[0], 0, a[2]).z).map((p, i) => <Rat c={c} P={p} t={t} />);
const HONEST = (c, P, t) => <Rat c={c} P={P} t={t} tail run={false} k={1.0} />;
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />,
  ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];

const A = { M1: 0, M2: 2.51, M3: 4.53, M4: 7.16, M5: 10.05, M6: 12.71, M7: 14.03, M8: 16.04, M9: 18.34, M10: 20.95, M11: 22.86, M12: 24.28, M13: 25.62, M14: 27.63 };
export const T = 27.83;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const HOOK = (t) => look([14 - t * 0.3, 0.7, 0.8], [-6, 0.6, -0.6], 62);
const BAL = (t, k = 0) => look([1.2 + k * 0.3, 2.6, -4.0 - t * 0.08], [0.5, 4.3, -9.3], 50);
const BOOTH = (t) => look([-1.4, 1.5, 1.0 - t * 0.05], [-3.2, 1.1, 6.0], 58);
const FARMC = (t) => look([60.4, 1.7, 5.6 - t * 0.1], [60.0, 0.5, -0.6], 60);
export const C = {
  M1: (t) => ({ ...HOOK(t) }), M2: (t) => ({ ...BAL(t) }), M3: (t) => ({ ...BAL(t, 1) }), M4: (t) => ({ ...BAL(t, 2) }),
  M5: (t) => ({ ...BOOTH(t) }), M7: (t) => ({ ...look([3, 1.6, 6.5 - t * 0.2], [2, 0.4, -1.0], 60) }),
  M8: (t) => ({ ...look([1.9, 1.1, 8.6 - t * 0.05], [1.5, 0.6, 3.8], 50) }),
  M10: (t) => ({ ...FARMC(t), cages: 0 }), M12: (t) => ({ ...FARMC(t), cages: key([[0.2, 0], [0.6, 1]], t) }),
  M13: (t) => ({ ...HOOK(t + 1.2) }),
};
const GOVBAL = [0.5, 3.48, -9.25];

export const SHOTS = [
  // 0.00 hook: thousands of TAILLESS rats stampede down the street toward the camera
  { name: "M1", at: A.M1, scene: "town", capY: 1700, p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [2.5, 1.06]], t), x: Math.sin(t * 50) * 4, y: 0 }),
    mid: (t) => { const c = C.M1(t); return [HONEST(c, [-6, 0.18, -4.8], t), ...[[-2, 0, 5.0], [4, 0, -5.2], [7, 0, 5.4]].map((p, i) => EXT[i](c, [p[0], 0.18, p[2]], { pose: mix(jump(((t * 1.8 + i * 0.3) % 1)), { r: UPA, l: UPA }) })), ...swarm(c, t, 110, 5)]; },
    top: (t) => [<Label x={60} y={190} w={960} size={46} text="ТЫСЯЧИ КРЫС БЕЗ ХВОСТОВ" bg="#FFE45C" s={1} rot={-3} />] },
  // 2.51 the governor's decree
  { name: "M2", at: A.M2, scene: "town", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M2(t); return [HONEST(c, [3.0, 3.53, -9.3], t), GOV(c, GOVBAL, { handR: H_SCROLL, face: { eyes: "smug", brows: "smug", mouth: "talk", talk: [[0, 2]], stache: true }, pose: mix(idle(t, 1), { r: HOLD, l: gesture(t, 2, ["up", "hip", "point", "hip"]) }) })]; },
    top: (t) => [<Label x={330} y={200} w={420} size={66} text="УКАЗ" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />, <Label x={210} y={1560} w={660} size={50} text="ГУБЕРНАТОР" bg="#FFE45C" s={pop(t, 0.6, 9)} rot={2} />] },
  // 4.53 «Цент за каждую крысу! Принёс хвост — получил деньги»
  { name: "M3", at: A.M3, scene: "town", p: C.M3, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [2.6, 1.08]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M3(t); return [GOV(c, GOVBAL, { handR: H_COIN, handL: t > 1.1 ? H_TAIL : [], face: { eyes: "smug", brows: "up", mouth: "talk", talk: [[0, 2.4]], stache: true }, pose: mix(idle(t, 1), { r: SHOW, l: t > 1.1 ? SHOW : HIPS }) })]; },
    top: (t) => [<Label x={170} y={200} w={360} size={84} text="1¢" bg="#F2C14E" s={pop(t, 0.1, 9)} rot={-4} />, <Boom x={480} y={210} text="=" s={pop(t, 1.1, 9)} col="#FFFFFF" size={110} w={140} rot={0} />, <Label x={600} y={200} w={330} size={60} text="ХВОСТ" bg="#FFFFFF" s={pop(t, 1.2, 9)} rot={3} />] },
  // 7.16 «Через месяц крыс не останется»
  { name: "M4", at: A.M4, scene: "town", p: C.M4, enter: "cut", cam: () => ({ s: 1.02, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t); return [HONEST(c, [-1.2, 3.53, -9.4], t), GOV(c, GOVBAL, { face: t < 1.6 ? { eyes: "smug", brows: "smug", mouth: "talk", talk: [[0, 1.6]], stache: true } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: t < 1.6 ? mix(idle(t, 1), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) : laughPose(t, 1) })]; },
    top: (t) => [<Label x={110} y={200} w={860} size={46} text="ЧЕРЕЗ МЕСЯЦ — 0 КРЫС" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-2} />, <Boom x={200} y={1430} text="ХА-ХА!" s={pop(t, 1.75, 9)} col="#FFE45C" rot={4} size={110} w={680} />] },
  // 10.05 tails by the sack: 20 000 a day
  { name: "M5", at: A.M5, scene: "town", p: C.M5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M5(t), q = [[-3.3, 0.18, 5.3], [-2.5, 0.18, 5.0], [-1.7, 0.18, 4.8], [-0.9, 0.18, 4.6]].reverse();
      return [HONEST(c, [-6.6, 0.18, 7.4], t), CLERK(c, [-4.8, 0.18, 6.9], { flip: false, face: { eyes: "open", brows: "up", mouth: "o", glasses: true, look: [1, 0] }, pose: mix(idle(t, 3), { r: armLoop(t, [[0, HOLD], [0.25, REACH], [0.5, HOLD]]), l: HIPS }) }),
        ...q.map((p, i) => (i % 2 ? HUNT2 : HUNT)(c, p, { sack: true, flip: true, face: { look: [-1, 0] }, pose: mix(idle(t, i), { r: CARRY, l: HIPS }) }))]; },
    top: (t) => [<Label x={110} y={200} w={860} size={50} text="ХВОСТЫ МЕШКАМИ" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-2} />, <Label x={250} y={1560} w={580} size={64} text={String(Math.round(key([[1.45, 0], [2.4, 20000]], t))).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " / ДЕНЬ"} bg="#FFE45C" s={t > 1.45 ? 1 : 0} rot={3} />] },
  // 12.71 the governor rubs his hands
  { name: "M6", at: A.M6, scene: "town", p: C.M3, enter: "cut", cam: () => ({ s: 1.06, x: 0, y: 0 }),
    mid: (t) => { const c = C.M3(t + 2); return [GOV(c, GOVBAL, { face: { eyes: "smug", brows: "smug", mouth: "grin", stache: true }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, RUB], [0.12, HOLD], [0.24, RUB]]), l: armLoop(t + 0.06, [[0, RUB], [0.12, HOLD], [0.24, RUB]]) }) })]; },
    top: (t) => [<Boom x={190} y={220} text="ШУРХ-ШУРХ" s={pop(t, 0.1, 9)} col="#F2C14E" rot={-4} size={96} w={700} />] },
  // 14.03 ...but there were MORE rats
  { name: "M7", at: A.M7, scene: "town", p: C.M7, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M7(t); return [HONEST(c, [9.5, 0.18, -5.2], t), ...swarm(c, t, Math.round(key([[0, 40], [1.8, 170]], t)), 2.5, -6, 10, 3)]; },
    top: (t) => [<Label x={190} y={200} w={700} size={60} text="КРЫС БОЛЬШЕ?!" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />] },
  // 16.04 hunters cut the tail off — and let the rat go
  { name: "M8", at: A.M8, scene: "town", p: C.M8, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M8(t), cut = t > 0.8, rx = cut ? 1.3 - (t - 0.9) * 3.5 : 1.3; return [HONEST(c, [0.2, 0.18, 4.6], t),
      HUNT(c, [1.9, 0.18, 4.4], { face: { eyes: "smug", brows: "smug", mouth: "grin", look: [-1, 0.5] }, handR: H_SCISS, handL: cut ? H_TAIL : [], pose: mix(crouch(0.6), { r: REACH, l: cut ? SHOW : REACH }) }),
      <Rat c={c} P={[rx, 0.02, 3.9]} t={t} tail={!cut} flip={cut} run={cut} k={1.5} />]; },
    top: (t) => [<Boom x={220} y={240} text="ЧИК!" s={pop(t, 0.8, 9)} col="#FFFFFF" rot={-6} size={130} w={640} />, <Label x={190} y={1560} w={700} size={50} text="…И ОТПУСТИЛ" bg="#FFE45C" s={pop(t, 1.2, 9)} rot={2} />] },
  // 18.34 blue loop: new rats = new tails
  { name: "M9", at: A.M9, scene: "town", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const a0 = t * 1.6; const node = (i, txt, col) => { const a = a0 * 0 + i / 3 * Math.PI * 2 - Math.PI / 2; return <Label x={540 + Math.cos(a) * 280 - 200} y={960 + Math.sin(a) * 300 - 40} w={400} size={40} text={txt} bg={col} s={pop(t, 0.2 + i * 0.4, 9)} rot={0} />; };
      return Card([...[0, 1, 2].map((i) => { const a = i / 3 * Math.PI * 2 - Math.PI / 2 + 0.6, b = a + 1.2; return P_(`M${540 + Math.cos(a) * 300} ${960 + Math.sin(a) * 300} A300 300 0 0 1 ${540 + Math.cos(b) * 300} ${960 + Math.sin(b) * 300}`, { stroke: { width: 12, color: "#9FE4FF", cap: "round" } }); }),
        P_(circ(540 + Math.cos(a0) * 300, 960 + Math.sin(a0) * 300, 22, 22), { fill: "#FFE45C" }),
        node(0, "🐀 КРЫСА", "#FFFFFF"), node(1, "✂ ХВОСТ → 1¢", "#F2C14E"), node(2, "🐀🐀🐀 ПЛОДИТСЯ", "#8FD06A")], "НОВЫЕ КРЫСЫ = НОВЫЕ ХВОСТЫ"); } },
  // 20.95 rat farms outside town
  { name: "M10", at: A.M10, scene: "town", p: C.M10, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M10(t); const caged = []; for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) caged.push([60 - 3.6 + k * 1.6 - 0.35 + j * 0.35, 0.02, -1.6 + r * 1.4 + (j % 2) * 0.15]);
      return [HONEST(c, [58.0, 0.02, 1.9], t), ...caged.sort((a, b) => a[2] - b[2]).map((p, i) => <Rat c={c} P={p} t={t + i} run={i % 3 === 0} flip={i % 2 === 1} k={0.6} />), FARM(c, [61.3, 0.02, 1.2], { flip: true, face: { eyes: "smug", brows: "smug", mouth: "grin", stache: true, look: [-1, 0] }, pose: mix(idle(t, 2), { r: armLoop(t, [[0, RUB], [0.12, HOLD], [0.24, RUB]]), l: HIPS }) })]; },
    top: (t) => [<Label x={170} y={200} w={740} size={58} text="КРЫСИНАЯ ФЕРМА" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 22.86 the governor cancels the reward
  { name: "M11", at: A.M11, scene: "town", p: C.M3, enter: "cut", cam: (t) => ({ s: 1.05, x: Math.sin(t * 50) * 4, y: 0 }),
    mid: (t) => { const c = C.M3(t + 2.5); return [GOV(c, GOVBAL, { handR: t < 0.6 ? H_SCROLL : [], face: { eyes: "squint", brows: "angry", mouth: "teeth", stache: true }, pose: mix(idle(t, 1), { r: t < 0.6 ? HOLD : UPA, l: t < 0.6 ? HOLD : UPA }) })]; },
    top: (t) => [<Boom x={220} y={230} text="ТРРРЕСК!" s={pop(t, 0.55, 9)} col="#FFFFFF" rot={-5} size={100} w={640} />, <Label x={90} y={1560} w={900} size={48} text="НАГРАДА ОТМЕНЕНА" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 0.7, 9)} rot={2} />] },
  // 24.28 the farmers open the cages
  { name: "M12", at: A.M12, scene: "town", p: C.M12, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M12(t), u = cl((t - 0.5) / 0.8); const out = []; for (let i = 0; i < 24; i++) { const k = i % 4, r = Math.floor(i / 4) % 2; out.push([60 - 3.6 + k * 1.6 + (i % 3 - 1) * 0.3, 0.02, -1.6 + r * 1.4 + u * (3 + (i % 5))]); }
      return [HONEST(c, [58.0, 0.02, 1.9], t), ...out.sort((a, b) => a[2] - b[2]).map((p, i) => <Rat c={c} P={p} t={t + i} run={u > 0} k={0.7} />), FARM(c, [61.3, 0.02, 1.2], { flip: true, face: { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: mix(idle(t, 2), { r: UPA, l: HIPS }) })]; },
    top: (t) => [<Boom x={240} y={230} text="КЛАЦ!" s={pop(t, 0.3, 9)} col="#FFE45C" rot={-5} size={120} w={600} />] },
  // 25.62 ...and thousands of rats ran through the city (the governor runs too)
  { name: "M13", at: A.M13, scene: "town", capY: 1700, p: C.M13, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 50) * 5, y: 0 }),
    mid: (t) => { const c = C.M13(t), g = along(t, 0, 2.0, [-3, 0, 0.4], [6, 0, 0.6]); return [HONEST(c, [-6, 0.18, -4.8], t), ...swarm(c, t + 1.2, Math.round(key([[0, 60], [1.5, 120]], t)), 5), GOV(c, g, { face: { eyes: "shock", brows: "up", mouth: "o", sweat: true, stache: true }, pose: mix(walk(t, 2.6, 1.2), { r: UPA, l: UPA }) })]; },
    top: (t) => [<Label x={60} y={190} w={960} size={46} text="ТЫСЯЧИ КРЫС БЕЗ ХВОСТОВ" bg="#FFE45C" s={pop(t, 1.3, 9)} rot={-3} />] },
  // 27.63 loop: first frame
  { name: "M14", at: A.M14, scene: "town", capY: 1700, p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [HONEST(c, [-6, 0.18, -4.8], 0), ...[[-2, 0, 5.0], [4, 0, -5.2], [7, 0, 5.4]].map((p, i) => EXT[i](c, [p[0], 0.18, p[2]], { pose: mix(jump((i * 0.3) % 1), { r: UPA, l: UPA }) })), ...swarm(c, 0, 70, 5)]; },
    top: () => [<Label x={60} y={190} w={960} size={46} text="ТЫСЯЧИ КРЫС БЕЗ ХВОСТОВ" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
