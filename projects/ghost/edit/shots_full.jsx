// «The Ghost Army» (Loophole Lab) — 29.8 s, Dipper EN. Three.js set: scenes3.js ('field').
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.gi = { body: "#6A7A44", shade: "#4E5A30", hat: null };
OUTFIT.farm = { body: "#4A6AA8", shade: "#34508A", hat: "beret" };
OUTFIT.farm2 = { body: "#A85A4A", shade: "#843E32", hat: "straw" };
OUTFIT.gen = { body: "#6A6E76", shade: "#4A4E56", hat: null, tie: "#2A2A2E" };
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
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], CHEST = [[212, 440], [170, 520], [225, 545], [280, 530]], LIFT = [[212, 440], [150, 360], [160, 260], [200, 180]];
const BINO = [[212, 440], [170, 420], [220, 360], [270, 330]];
const HELMET = [P_("M130 140 C130 30 470 30 470 140 Z", { fill: "#5A6A38", stroke: { width: 8, color: INK } }), P_("M110 140 L490 140", { stroke: { width: 14, color: "#4A5A2E", cap: "round" } })];
const PEAK = [P_("M140 120 C140 30 460 30 460 120 Z", { fill: "#5A5E66", stroke: { width: 8, color: INK } }), P_("M120 120 L480 120 L500 145 L100 145 Z", { fill: "#1E1E22", stroke: { width: 6, color: INK } })];
const MONO = [P_(circ(360, 226, 30, 30), { stroke: { width: 6, color: "#C8A040" } }), P_("M390 226 C420 280 400 330 380 360", { stroke: { width: 3, color: "#C8A040" } })];
const H_FORK = [P_("M200 300 L560 300", { stroke: { width: 12, color: "#8A6A40", cap: "round" } }), P_("M560 270 L620 270 M560 300 L620 300 M560 330 L620 330 M560 270 L560 330", { stroke: { width: 7, color: "#9AA0A8", cap: "round" } })];
const H_BRUSH = [P_("M240 300 L400 300", { stroke: { width: 10, color: "#8A6A40", cap: "round" } }), P_(circ(410, 300, 16, 12), { fill: "#D21E34" })];
const H_MIC = [P_("M260 300 L360 300", { stroke: { width: 10, color: "#2A2A2E", cap: "round" } }), P_(circ(380, 300, 28, 28), { fill: "#3A3A40", stroke: { width: 5, color: INK } })];
const H_PUMP = [<rect x={260} y={250} width={50} height={140} radius={8} fill="#9AA0A8" strokeColor={INK} strokeWidth={5} />, P_("M285 250 L285 200 M255 200 L315 200", { stroke: { width: 10, color: INK, cap: "round" } })];
const H_BINO_ = [<rect x={260} y={270} width={44} height={60} radius={12} fill="#2A2A2E" />, <rect x={310} y={270} width={44} height={60} radius={12} fill="#2A2A2E" />];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const GI = MK("gi", 1.75, HELMET, { eyes: "smug", brows: "up", mouth: "smirk" });
const FARM = MK("farm", 1.68, [], { eyes: "shock", brows: "up", mouth: "o", stache: true });
const FARM2 = MK("farm2", 1.6, [], { eyes: "shock", brows: "up", mouth: "o" });
const GENL = MK("gen", 1.8, [...PEAK, ...MONO], { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />, ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];

const A = { M1: 0, M2: 2.88, M3: 8.01, M4: 13.07, M5: 16.17, M6: 20.71, M7: 22.4, M8: 24.98, M9: 29.81 };
export const T = 30.01;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const LIFTCAM = (t) => look([-2.5, 2.4, 8.5 - t * 0.12], [-0.8, 1.6, 0.5], 62);
const SQUAD = [[-1.7, 0, 1.9], [1.4, 0, 2.3], [-2.4, 0, -0.6], [2.2, 0, 0.4]];
export const C = {
  M1: (t) => ({ ...LIFTCAM(t), lift: key([[0, 0], [0.8, 1.1]], t), n: 0 }),
  M2: (t) => ({ ...look([2, 1.7, 7 - t * 0.1], [3, 1.3, 2.5], 56), lift: 0, n: 0 }),
  M3: (t) => ({ ...look([22, 3.0, 8 - t * 0.2], [24, 1.5, -6], 56), infl: key([[0.3, 0.05], [3.0, 1]], t), speak: 1, n: 12 }),
  M4: (t) => ({ ...look([60.6, 1.6, 4.6 - t * 0.06], [60.2, 1.3, -2.4], 56), n: 12 }),
  M5: (t) => ({ ...look([20, 2.2, 8 - t * 0.2], [28, 1.4, -10], 56), infl: 1, n: 12 }),
  M8: (t) => ({ ...LIFTCAM(t + 1), lift: key([[0.3, 0], [1.0, 1.1]], t), n: 0 }),
};
const squad = (c, t, lift) => SQUAD.map((p, i) => GI(c, [p[0], 0, p[2]], { flip: p[0] > 0, face: { eyes: "smug", brows: "up", mouth: i % 2 ? "grin" : "smirk" }, pose: mix(idle(t, i), { r: lift > 0.3 ? LIFT : HOLD, l: lift > 0.3 ? LIFT : HOLD, bob: lift > 0.3 ? Math.sin(t * 4 + i) * 4 : 0 }) }));
const farmers = (c, t, react) => [FARM(c, [-2.9, 0, 3.6], { flip: false, handR: react ? [] : H_FORK, face: react ? { eyes: "shock", brows: "up", mouth: "o", stache: true } : { eyes: "open", brows: "flat", mouth: "flat", stache: true }, pose: mix(idle(t, 5), { r: react ? UPA : CHEST, l: react ? UPA : HIPS }) }),
  FARM2(c, [-3.9, 0, 2.9], { face: react ? { eyes: "shock", brows: "up", mouth: "o" } : { eyes: "open", mouth: "flat" }, pose: mix(idle(t, 6), { r: react ? UPA : HOLD, l: HIPS }) })];

export const SHOTS = [
  // 0.00 hook: four soldiers lift a tank and carry it away; farmers drop their pitchforks
  { name: "M1", at: A.M1, scene: "field", p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [2.8, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M1(t); return [...squad(c, t, key([[0, 0], [0.8, 1.1]], t)), ...farmers(c, t, t > 1.0)]; },
    top: (t) => [<Label x={110} y={180} w={860} size={48} text="4 SOLDIERS. 1 TANK." bg="#FFE45C" s={1} rot={-3} />, <Boom x={420} y={500} text="CLANG!" s={pop(t, 1.1, 9)} col="#FFFFFF" rot={5} size={90} w={500} />] },
  // 2.88 a secret unit: artists, designers, sound engineers
  { name: "M2", at: A.M2, scene: "field", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M2(t); return [GI(c, [1.4, 0, 2.0], { handR: H_BRUSH, pose: mix(idle(t, 1), { r: armLoop(t, [[0, CHEST], [0.3, [[212, 440], [160, 480], [220, 440], [280, 420]]], [0.6, CHEST]]), l: HIPS }) }), GI(c, [3.0, 0, 1.6], { handR: H_MIC, face: { eyes: "happy", mouth: "talk", talk: [[0, 5]] }, pose: mix(idle(t, 2), { r: CHEST, l: HIPS }) }), GI(c, [4.6, 0, 2.2], { flip: true, face: { eyes: "smug", brows: "up", mouth: "grin", glasses: true }, pose: mix(idle(t, 3), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) })]; },
    top: (t) => [<Label x={190} y={180} w={700} size={52} text="TOP SECRET UNIT" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />, <Label x={130} y={1300} w={360} size={40} text="ARTISTS" bg="#FFFFFF" s={pop(t, 1.0, 9)} rot={-3} />, <Label x={520} y={1300} w={420} size={40} text="DESIGNERS" bg="#FFFFFF" s={pop(t, 2.2, 9)} rot={3} />, <Label x={210} y={1420} w={660} size={40} text="SOUND ENGINEERS" bg="#FFFFFF" s={pop(t, 3.6, 9)} rot={-2} />] },
  // 8.01 inflatable tanks, rubber trucks, speakers all night
  { name: "M3", at: A.M3, scene: "field", p: C.M3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M3(t); return [GI(c, [19.5, 0, -3.0], { handR: H_PUMP, pose: mix(idle(t, 1), { r: armLoop(t, [[0, CHEST], [0.2, DOWN], [0.4, CHEST]]), l: HIPS, bob: Math.abs(Math.sin(t * 15)) * 18 }) }), GI(c, [25, 0, -3.0], { flip: true, handR: H_PUMP, pose: mix(idle(t, 2), { r: armLoop(t + 0.1, [[0, CHEST], [0.2, DOWN], [0.4, CHEST]]), l: HIPS, bob: Math.abs(Math.sin(t * 15 + 1)) * 18 }) })]; },
    top: (t) => [<Label x={190} y={180} w={700} size={52} text="INFLATABLE TANKS" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />, <Boom x={160} y={340} text="PSSSHHH!" s={pop(t, 0.6, 2.4)} col="#FFFFFF" rot={-4} size={90} w={700} />, <Boom x={160} y={340} text="VRRRRRM!" s={pop(t, 3.0, 9)} col="#F2C14E" rot={4} size={100} w={700} />] },
  // 13.07 the enemy general laughs: «Tanks don't appear out of nowhere»
  { name: "M4", at: A.M4, scene: "field", p: C.M4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [GENL(C.M4(t), [60.3, 0, 0.6], { face: t < 2.2 ? { eyes: "smug", brows: "up", mouth: "talk", talk: [[0, 2.2]], stache: true } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: t < 2.2 ? mix(idle(t, 1), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) : laughPose(t, 1) })],
    top: (t) => [<Boom x={90} y={200} text={'"TANKS DON\'T APPEAR'} s={pop(t, 0.1, 9)} col="#FFFFFF" rot={-3} size={64} w={900} />, <Boom x={90} y={300} text={'OUT OF NOWHERE!"'} s={pop(t, 0.6, 9)} col="#FFFFFF" rot={2} size={64} w={900} />, <Boom x={210} y={1400} text="HA-HA-HA!" s={pop(t, 2.2, 9)} col="#FFE45C" rot={4} size={100} w={660} />] },
  // 16.17 his scouts see a whole armoured division — where there was none
  { name: "M5", at: A.M5, scene: "field", p: C.M5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M5(t); return [GENL(c, [21.2, 0, 4.6], { flip: false, handR: [], face: { eyes: "shock", brows: "up", mouth: "o", stache: true }, pose: mix(idle(t, 1), { r: BINO, l: BINO }) })]; },
    top: (t) => [<Label x={130} y={180} w={820} size={48} text="A WHOLE DIVISION?!" bg="#FFFFFF" s={pop(t, 0.3, 9)} rot={-2} />, <Label x={230} y={1420} w={620} size={50} text="MOVE THE TROOPS!" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 3.4, 9)} rot={3} />] },
  // 20.71 the real army struck somewhere else
  { name: "M6", at: A.M6, scene: "field", p: C.M5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const u = ease(t / 1.2); return Card([<rect x={120} y={500} width={840} height={900} radius={30} fill="#E8DCB8" />, P_("M160 900 C300 800 450 1000 600 860 C700 780 820 900 920 820", { stroke: { width: 10, color: "#7A9A5A" } }),
      ...[0, 1, 2].map((i) => <rect x={640 + i * 70} y={600} width={56} height={36} radius={6} fill="#9AA0A8" strokeColor="#1E1418" strokeWidth={4} />), <text x={600} y={650} width={300} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={36} color="#8A8A8A">FAKE</text>,
      P_(`M300 1350 L${lerp(300, 260, u)} ${lerp(1350, 760, u)}`, { stroke: { width: 30, color: "#2F5FA8", cap: "round" } }), P_(`M${lerp(300, 260, u) - 40} ${lerp(1350, 760, u) + 40} L${lerp(300, 260, u)} ${lerp(1350, 760, u)} L${lerp(300, 260, u) + 40} ${lerp(1350, 760, u) + 40}`, { stroke: { width: 30, color: "#2F5FA8", cap: "round", join: "round" } }),
      <text x={150} y={1300} width={400} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#2F5FA8">REAL ARMY</text>], "STRIKE SOMEWHERE ELSE"); } },
  // 22.40 they pulled it off more than twenty times
  { name: "M7", at: A.M7, scene: "field", p: C.M5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => Card([<Label x={290} y={800} w={500} size={150} text={String(Math.min(20, Math.round(key([[0, 1], [1.8, 20]], t)))) + "+"} bg="#FFE45C" s={1} rot={-3} />, <Label x={240} y={1150} w={600} size={60} text="TIMES" bg="#FFFFFF" s={1} rot={2} />], "THE GHOST ARMY") },
  // 24.98 the two farmers who saw it — «Americans are very strong»
  { name: "M8", at: A.M8, scene: "field", p: C.M8, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M8(t); return [...squad(c, t, key([[0.3, 0], [1.0, 1.1]], t + 0.0)), ...farmers(c, t, true)]; },
    top: (t) => [<Boom x={60} y={220} text={'"AMERICANS ARE'} s={pop(t, 3.4, 9)} col="#FFFFFF" rot={-3} size={76} w={960} />, <Boom x={60} y={330} text={'VERY STRONG."'} s={pop(t, 3.9, 9)} col="#FFE45C" rot={2} size={80} w={960} />] },
  // 29.81 loop
  { name: "M9", at: A.M9, scene: "field", p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [...squad(c, 0, 0), ...farmers(c, 0, false)]; },
    top: () => [<Label x={110} y={180} w={860} size={48} text="4 SOLDIERS. 1 TANK." bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
