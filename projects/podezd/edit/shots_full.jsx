// «Последний подъезд» — 33.3 s, Dipper. Three.js set: scenes3.js (yard at night / day, generator garage x≈13, roof tubs).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.pred = { body: "#7A5A3A", shade: "#5A3E26", hat: null, tie: "#D21E34" };
OUTFIT.ded = { body: "#6A7A5A", shade: "#4A5A3A", hat: null };
OUTFIT.zina = { body: "#B84A6A", shade: "#8A3450", hat: null };
const EXTRA = [["#E86A7A", "#B84A5A", null], ["#6AB8EE", "#3A88C0", "cap"], ["#B79AEA", "#8A6CC4", null], ["#F2C14E", "#C8962A", null], ["#5ED5C6", "#3AA89A", "beret"], ["#8FD06A", "#5FA048", null]];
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
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], CHEST = [[212, 440], [170, 520], [225, 545], [280, 530]], VOTE = [[212, 440], [140, 360], [130, 250], [150, 150]];
const HAT = [P_("M150 110 C150 20 450 20 450 110 Z", { fill: "#3A2A1A", stroke: { width: 8, color: INK } }), P_("M100 112 L500 112", { stroke: { width: 16, color: "#3A2A1A", cap: "round" } })];
const CAPG = [P_("M150 120 C150 10 450 10 450 120 Z", { fill: "#6A6A72", stroke: { width: 8, color: INK } }), P_("M420 112 L545 124 L430 136 Z", { fill: "#55555C", stroke: { width: 6, color: INK } })];
const BEARD = [P_("M200 300 C210 420 390 420 400 300 C370 360 230 360 200 300 Z", { fill: "#F4F2EE", stroke: { width: 6, color: INK } })];
const SCARF = [P_("M140 175 C130 10 470 10 460 175 C430 120 170 120 140 175 Z", { fill: "#E8C14A", stroke: { width: 8, color: INK } }), ...[0, 1, 2, 3].map((i) => P_(circ(210 + i * 60, 70 + (i % 2) * 20, 11, 11), { fill: "#D21E34" }))];
const APRON = [P_("M220 470 L380 470 L400 690 L200 690 Z", { fill: "#F2F2EE", stroke: { width: 6, color: INK } })];
const H_FOLDER = [<rect x={250} y={250} width={120} height={150} radius={8} fill="#2F5FA8" strokeColor={INK} strokeWidth={6} />];
const H_LOCK = [<rect x={260} y={280} width={80} height={70} radius={10} fill="#C8A040" strokeColor={INK} strokeWidth={6} />, P_("M275 280 C275 230 325 230 325 280", { stroke: { width: 10, color: "#8A8A90" } })];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const PRED = MK("pred", 1.75, HAT, { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
const DED = MK("ded", 1.65, [...CAPG, ...BEARD], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true });
const ZINA = MK("zina", 1.5, [...APRON, ...SCARF], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true });
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.58 + (i % 3) * 0.08, [], { eyes: "open", brows: "up", mouth: "o" }));
// cat in a tie — 2D, sitting; s = screen scale
function Cat({ x, y, s = 1, tie = true, chair = false, t = 0 }) { const tl = Math.sin(t * 3) * 10;
  return <frame x={x} y={y} width={300} height={320} layout="none" origin="bottom" animate={S(s)}>
    {chair ? [<rect x={30} y={20} width={240} height={250} radius={30} fill="#7A2A1A" strokeColor={INK} strokeWidth={8} />, <rect x={10} y={180} width={280} height={120} radius={24} fill="#8A3A24" strokeColor={INK} strokeWidth={8} />] : null}
    {P_(`M220 250 C280 ${230 + tl} 290 ${160 + tl} 260 130`, { stroke: { width: 18, color: INK, cap: "round" } })}{P_(`M220 250 C280 ${230 + tl} 290 ${160 + tl} 260 130`, { stroke: { width: 10, color: "#F2A040", cap: "round" } })}
    {P_(circ(150, 230, 85, 70), { fill: "#F2A040", stroke: { width: 8, color: INK } })}{P_(circ(150, 120, 70, 62), { fill: "#F2A040", stroke: { width: 8, color: INK } })}
    {P_("M95 85 L90 30 L130 70 M170 70 L210 30 L205 85", { fill: "#F2A040", stroke: { width: 7, color: INK, join: "round" } })}
    {P_(circ(125, 118, 9, 12), { fill: INK })}{P_(circ(175, 118, 9, 12), { fill: INK })}{P_("M140 145 L150 152 L160 145", { stroke: { width: 5, color: INK, cap: "round" } })}
    {tie ? P_("M150 175 L168 200 L158 280 L150 292 L142 280 L132 200 Z", { fill: "#D21E34", stroke: { width: 5, color: INK } }) : null}</frame>; }
const Cat3 = (c, t, chair = true) => { const p = proj(c, 0.6, 0.62, -1.2), s = 1.5 * p.f * 960 / p.z / 300; return <Cat x={p.px - 150} y={p.py - 320} s={s} t={t} />; };
const Z = (x, y, t) => [0, 1, 2].map((i) => { const u = (t * 0.6 + i / 3) % 1; return <text x={x + u * 40} y={y - u * 120} width={200} fontFamily="Montserrat" fontWeight={800} fontSize={40 + i * 10} color="#FFFFFF" strokeColor={INK} strokeWidth={5} opacity={1 - u}>Z</text>; });
const Rain = ({ t }) => <frame x={0} y={0} width={1080} height={1920} layout="none">{Array.from({ length: 60 }, (_, i) => { const x = (i * 157.3 + t * 200) % 1240 - 80, y = ((i * 97.1 + t * 2400) % 2100) - 120; return P_(`M${x} ${y} L${x - 18} ${y + 80}`, { stroke: { width: 4, color: "#BFD8FF", cap: "round" }, opacity: 0.5 }); })}</frame>;

const A = { M1: 0, M2: 3.58, M3: 4.75, M4: 9.98, M5: 11.78, M6: 14.72, M7: 17.88, M8: 21.84, M9: 23.72, M10: 27.07, M11: 28.9, M12: 31.6, M13: 33.26 };
export const T = 33.46;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const FAR = (t) => look([0, 4.5, 18 - t * 0.4], [0, 6.5, -6], 58);
const YARD = (t) => look([-0.8, 1.9, 6.2 - t * 0.08], [-0.4, 1.8, -2.5], 58);
const RES = [[-3.2, 0, -1.0], [-1.8, 0, -0.6], [1.6, 0, -0.8], [3.0, 0, -1.2], [-4.4, 0, 0.6], [4.2, 0, 0.4]];
export const C = {
  M1: (t) => ({ ...FAR(t), night: 1, lit: 1 }), M2: (t) => ({ ...look([0, 3.0, 9 - t * 0.3], [0, 6.0, -5], 52), night: 1, lit: 1 }),
  M3: (t) => ({ ...YARD(t), night: 0 }), M5: (t) => ({ ...FAR(t), night: 1, city: 0, lit: 0 }),
  M6: (t) => ({ ...look([9.5, 1.8, 7.5 - t * 0.1], [12.6, 1.0, 3.8], 54), night: 0.4, lit: 1 }),
  M7: (t) => ({ ...look([0.6, 17.6, -3.2 - t * 0.1], [0.6, 15.9, -8.5], 60), night: 0, tubs: 1 }),
  M9: (t) => ({ ...YARD(t), night: 0 }), M11: (t) => ({ ...FAR(t), night: 0 }), M10: (t) => ({ ...look([1.2, 1.4, 3.2 - t * 0.1], [0.6, 1.0, -1.4], 52), night: 0, chair: 1 }), M12: (t) => ({ ...look([2.2, 1.6, 3.8 - t * 0.08], [0.4, 1.1, -1.4], 56), night: 0, chair: 1 }),
};

export const SHOTS = [
  // 0.00 hook: the whole city sleeps at night — one entrance is lit, a cat in a tie sits in its window
  { name: "M1", at: A.M1, scene: "yard", p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [3.5, 1.08]], t), x: 0, y: 0 }),
    top: (t) => [<Label x={30} y={180} w={1020} size={34} text="ВЕСЬ МИР УСНУЛ. КРОМЕ ОДНОГО ПОДЪЕЗДА" bg="#FFE45C" s={1} rot={-3} />, <Cat x={390} y={560} s={0.9} t={t} />, ...Z(760, 1300, t)] },
  // 3.58 except one entrance — the lit column
  { name: "M2", at: A.M2, scene: "yard", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={230} y={200} w={620} size={58} text="ПОДЪЕЗД №2" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 4.75 the chairman: «I am the ruler of the Earth»
  { name: "M3", at: A.M3, scene: "yard", p: C.M3, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [5, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M3(t); return [...RES.slice(0, 4).map((p, i) => EXT[i](c, p, { flip: p[0] > 0, face: { eyes: "open", brows: "up", mouth: i % 2 ? "o" : "flat", look: [p[0] > 0 ? -1 : 1, 0] }, pose: mix(idle(t, i), { r: DOWN, l: HIPS }) })), PRED(c, [-0.2, 0, -2.3], { handR: H_FOLDER, face: { eyes: "smug", brows: "smug", mouth: "talk", talk: [[2.8, 5.2]], stache: true }, pose: mix(idle(t, 1), { r: CHEST, l: t > 2.8 ? gesture(t, 1, ["up", "point", "up"]) : HIPS }) })]; },
    top: (t) => [<Label x={140} y={190} w={800} size={52} text="ПРЕДСЕДАТЕЛЬ ТСЖ" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-2} />, <Boom x={70} y={340} text="Я — ПРАВИТЕЛЬ ЗЕМЛИ!" s={pop(t, 3.6, 9)} col="#FFE45C" rot={-3} size={74} w={940} />] },
  // 9.98 first decree — raise the fees
  { name: "M4", at: A.M4, scene: "yard", p: C.M3, enter: "cut", cam: () => ({ s: 1.1, x: 0, y: 0 }),
    mid: (t) => [PRED(C.M3(t + 5), [-0.2, 0, -2.3], { handR: H_FOLDER, face: { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: laughPose(t, 1) })],
    top: (t) => [<Label x={190} y={200} w={700} size={56} text="УКАЗ №1" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={230} y={360} w={620} size={70} text="ВЗНОСЫ +100%" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 1.2, 9)} rot={3} />] },
  // 11.78 day 10 — the whole city goes dark
  { name: "M5", at: A.M5, scene: "yard", p: C.M5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={330} y={200} w={420} size={64} text="ДЕНЬ 10" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={240} y={420} text="ЩЁЛК." s={pop(t, 0.9, 9)} col="#FFFFFF" rot={-5} size={110} w={600} />] },
  // 14.72 grandpa's generator from 1991
  { name: "M6", at: A.M6, scene: "yard", p: C.M6, enter: "whip", cam: (t) => ({ s: 1.0, x: t > 1.2 ? Math.sin(t * 60) * 3 : 0, y: 0 }),
    mid: (t) => [DED(C.M6(t), [11.6, 0, 4.6], { face: { eyes: "smug", brows: "up", mouth: "smirk", glasses: true }, pose: mix(idle(t, 2), { r: armSeq(t, [[0, CHEST], [0.6, [[212, 440], [150, 480], [100, 520], [60, 560]]], [1.2, HIPS]]), l: HIPS }) })],
    top: (t) => [<Label x={290} y={200} w={500} size={60} text="С 1991 ГОДА" bg="#FFE45C" s={pop(t, 1.2, 9)} rot={-3} />, <Boom x={200} y={380} text="ВРРРУМ!" s={pop(t, 1.2, 9)} col="#FFFFFF" rot={5} size={110} w={680} />] },
  // 17.88 then the water ran out — grandma Zina collects rain in every bathtub
  { name: "M7", at: A.M7, scene: "yard", p: C.M7, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [ZINA(C.M7(t), [1.6, 15.4, -7.3], { flip: true, face: { eyes: "smug", brows: "flat", mouth: "smirk", glasses: true }, pose: mix(idle(t, 3), { r: UPA, l: HIPS }) })],
    top: (t) => [<Rain t={t} />, <Label x={190} y={200} w={700} size={56} text="ВОДЫ НЕТ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={140} y={1480} w={800} size={46} text="ВСЕ ВАННЫ ПОДЪЕЗДА" bg="#6AB8EE" fg="#FFFFFF" s={pop(t, 2.2, 9)} rot={2} />] },
  // 21.84 the chairman puts a lock on the tubs
  { name: "M8", at: A.M8, scene: "yard", p: C.M7, enter: "cut", cam: () => ({ s: 1.06, x: 0, y: 0 }),
    mid: (t) => { const c = C.M7(t + 4); return [ZINA(c, [3.6, 15.4, -7.3], { flip: true, face: { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true }, pose: mix(idle(t, 3), { r: HIPS, l: HIPS }) }), PRED(c, [0.2, 15.4, -7.4], { handR: H_LOCK, face: { eyes: "smug", brows: "smug", mouth: "grin", stache: true }, pose: mix(idle(t, 1), { r: CHEST, l: HIPS }) })]; },
    top: (t) => [<Rain t={t} />, <Boom x={240} y={260} text="КЛАЦ!" s={pop(t, 1.0, 9)} col="#C8A040" rot={-5} size={120} w={600} />] },
  // 23.72 the general meeting: 20 votes against 1
  { name: "M9", at: A.M9, scene: "yard", p: C.M9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M9(t), up = t > 1.7; return [...RES.map((p, i) => EXT[i](c, p, { flip: p[0] > 0, face: { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: mix(idle(t, i), { r: up ? VOTE : HIPS, l: HIPS }) })), ZINA(c, [-0.8, 0, 0.8], { face: { eyes: "smug", brows: "angry", mouth: "flat", glasses: true }, pose: mix(idle(t, 7), { r: up ? VOTE : HIPS, l: HIPS }) }), DED(c, [0.9, 0, 0.9], { flip: true, face: { eyes: "smug", brows: "angry", mouth: "flat", glasses: true }, pose: mix(idle(t, 8), { r: up ? VOTE : HIPS, l: HIPS }) }),
      PRED(c, [-0.2, 0, -2.3], { face: { eyes: "shock", brows: "up", mouth: "o", sweat: true, stache: true }, pose: mix(idle(t, 1), { r: up ? UPA : DOWN, l: DOWN }) })]; },
    top: (t) => [<Label x={190} y={200} w={700} size={56} text="ОБЩЕЕ СОБРАНИЕ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={290} y={1480} w={500} size={80} text="20 : 1" bg="#FFE45C" s={pop(t, 1.7, 9)} rot={3} />] },
  // 27.07 the new chairman — the cat
  { name: "M10", at: A.M10, scene: "yard", p: C.M10, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.8, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M10(t); return [ZINA(c, [-0.45, 0, -1.0], { face: { eyes: "happy", brows: "up", mouth: "grin", glasses: true }, pose: mix(idle(t, 3), { r: VOTE, l: HIPS }) }), Cat3(c, t), DED(c, [1.7, 0, -1.0], { flip: true, face: { eyes: "happy", brows: "up", mouth: "grin", glasses: true }, pose: mix(idle(t, 4), { r: VOTE, l: HIPS }) })]; },
    top: (t) => [ <Label x={190} y={200} w={700} size={52} text="НОВЫЙ ПРЕДСЕДАТЕЛЬ" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={-3} />] },
  // 28.90 a year later the world woke up and noticed nothing
  { name: "M11", at: A.M11, scene: "yard", p: C.M11, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={290} y={200} w={500} size={64} text="ДЕНЬ 365" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={240} y={380} text="*ЗЕВОК*" s={pop(t, 0.8, 9)} col="#FFFFFF" rot={4} size={100} w={600} />] },
  // 31.60 ...except the cat in the chairman's chair
  { name: "M12", at: A.M12, scene: "yard", p: C.M12, enter: "cut", cam: () => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => { const c = C.M12(t); return [EXT[1](c, [-0.6, 0, -0.6], { face: { eyes: "shock", brows: "up", mouth: "o", look: [1, 0] }, pose: mix(idle(t, 1), { r: UPA, l: DOWN }) }), Cat3(c, t), EXT[3](c, [-1.7, 0, -0.2], { face: { eyes: "open", brows: "up", mouth: "o", look: [1, 0] }, pose: mix(idle(t, 2), { r: DOWN, l: HIPS }) })]; },
    top: (t) => [ <Label x={140} y={1480} w={800} size={46} text="ПРЕДСЕДАТЕЛЬ ТСЖ: КОТ" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={2} />] },
  // 33.26 loop
  { name: "M13", at: A.M13, scene: "yard", p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: () => [<Label x={30} y={180} w={1020} size={34} text="ВЕСЬ МИР УСНУЛ. КРОМЕ ОДНОГО ПОДЪЕЗДА" bg="#FFE45C" s={1} rot={-3} />, <Cat x={390} y={560} s={0.9} t={0} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
