// «Авианосец изо льда» — 36.5 s, Dipper. Three.js set: scenes3.js ('lab': workshop x≈0, hall x≈20, ocean x≈100).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.eng = { body: "#E8E4D8", shade: "#C0BCB0", hat: null, tie: "#2F5FA8" };
OUTFIT.adm = { body: "#1E2A4A", shade: "#121A30", hat: null, tie: "#F2C14E" };
OUTFIT.gen = { body: "#5A6A3A", shade: "#3E4A28", hat: null, tie: "#8A2020" };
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
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], CHEST = [[212, 440], [170, 520], [225, 545], [280, 530]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]];
const POUR = [[212, 440], [160, 420], [180, 360], [240, 330]], AIM = [[212, 440], [130, 440], [70, 440], [10, 440]];
const HAIR_E = [P_("M150 130 C150 40 450 30 450 130 C420 90 380 120 350 90 C320 120 280 90 250 120 C220 90 180 110 150 130 Z", { fill: "#E8E8E8", stroke: { width: 8, color: INK } })];
const ADM_CAP = [P_("M130 120 C130 40 470 40 470 120 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } }), P_("M120 120 L480 120 L500 145 L100 145 Z", { fill: "#1E1418", stroke: { width: 6, color: INK } }), P_(circ(300, 88, 24, 20), { fill: "#F2C14E", stroke: { width: 5, color: INK } }), P_("M200 480 L230 470 M370 470 L400 480", { stroke: { width: 14, color: "#F2C14E", cap: "round" } })];
const GEN_CAP = [P_("M130 120 C130 50 470 50 470 120 Z", { fill: "#5A6A3A", stroke: { width: 8, color: INK } }), P_("M120 120 L480 120 L500 145 L100 145 Z", { fill: "#2A2A2A", stroke: { width: 6, color: INK } })];
const H_SACK = [P_("M240 220 C230 300 250 360 300 370 C350 360 370 300 360 220 Z", { fill: "#C8A870", stroke: { width: 6, color: INK } }), ...[0, 1, 2, 3].map((i) => P_(circ(380 + i * 18, 300 + i * 22, 6, 6), { fill: "#C8A870" }))];
const H_PISTOL = [<rect x={270} y={280} width={130} height={34} radius={8} fill="#2A2A2E" strokeColor={INK} strokeWidth={5} />, <rect x={270} y={300} width={34} height={60} radius={6} fill="#4A3A2A" strokeColor={INK} strokeWidth={5} />];
const H_BLOCK = [<rect x={250} y={240} width={110} height={100} radius={8} fill="#D8CBB0" strokeColor={INK} strokeWidth={6} />, ...[0, 1, 2, 3, 4].map((i) => P_(circ(268 + (i * 37) % 80, 260 + (i * 23) % 70, 5, 3), { fill: "#9A7A4A" }))];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || null} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const ENG = MK("eng", 1.72, HAIR_E, { eyes: "smug", brows: "up", mouth: "smirk", glasses: true });
const ADM = MK("adm", 1.8, ADM_CAP, { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
const GEN = MK("gen", 1.75, GEN_CAP, { eyes: "squint", brows: "angry", mouth: "flat" });
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />, ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];

const A = { M1: 0, M2: 4.5, M3: 6.74, M4: 10.24, M5: 12.68, M6: 18.84, M7: 21.29, M8: 23.05, M9: 26.85, M10: 31.82, M11: 33.5, M12: 36.46 };
export const T = 36.66;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const WS = (t) => look([1.4, 1.6, 1.6 - t * 0.06], [0.0, 1.3, -3.0], 54);
const HALL = (t, k = 0) => look([20 + k * 0.3, 1.7, 6.2 - t * 0.1], [20, 1.2, -1.6], 56);
const SHOOTER = [18.7, 0, -0.6], ADMP = [21.4, 0, -0.6];
export const C = {
  M1: (t) => ({ ...WS(t), steam: 1 }), M3: (t) => ({ ...look([76 + t * 3, 12, -10], [100, 3, -40], 56) }),
  M4: (t) => ({ ...look([21.2, 1.5, 1.2 - t * 0.05], [21.9, 1.4, -1.0], 54) }),
  M6: (t) => ({ ...look([124 - t * 3, 10, -14], [100, 3, -40], 56) }), M7: (t) => ({ ...HALL(t) }),
  M8: (t) => ({ ...HALL(t, -0.5), cube1: cl((t - 1.1) / 0.9) }), M9: (t) => ({ ...HALL(t, 0.6), cube1: 1 }),
  M10: (t) => ({ ...look([100, 22 + t * 2, -6], [100, 2, -40], 58) }), M11: (t) => ({ ...WS(t + 2), steam: 0.4 }),
};

export const SHOTS = [
  // 0.00 hook: the engineer pours sawdust into a bucket of water
  { name: "M1", at: A.M1, scene: "lab", p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [4.4, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [ENG(C.M1(t), [-0.6, 0, -2.6], { handR: H_SACK, face: { eyes: "smug", brows: "up", mouth: "smirk", glasses: true, look: [1, 0.5] }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, CHEST], [0.6, POUR], [1.2, CHEST]]), l: HIPS }) })],
    top: (t) => [<Label x={110} y={180} w={860} size={50} text="АВИАНОСЕЦ ИЗО ЛЬДА" bg="#9FE4FF" s={1} rot={-3} />, <Boom x={600} y={520} text="ШУРХ!" s={Math.floor(t * 3) % 2 ? 1 : 0.9} col="#C8A870" rot={6} size={80} w={360} />] },
  // 4.50 war, not enough steel for ships
  { name: "M2", at: A.M2, scene: "lab", p: C.M1, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => Card([<rect x={240} y={760} width={600} height={120} radius={10} fill="#9AA0A8" strokeColor="#9FE4FF" strokeWidth={8} />, <text x={240} y={790} width={600} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={60} color="#1E1418">СТАЛЬ</text>,
      pop(t, 0.6, 9) > 0 ? P_("M220 700 L860 940 M860 700 L220 940", { stroke: { width: 30, color: "#FF5A4A", cap: "round" } }) : null], "ВОЙНА: СТАЛИ НЕ ХВАТАЕТ") },
  // 6.74 an ice aircraft carrier, 600 metres long
  { name: "M3", at: A.M3, scene: "lab", p: C.M3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={290} y={200} w={500} size={70} text="600 М" bg="#9FE4FF" s={pop(t, 1.9, 9)} rot={-3} />, <Label x={140} y={1480} w={800} size={50} text="ИЗО ЛЬДА 🧊" bg="#FFFFFF" s={pop(t, 0.6, 9)} rot={2} />] },
  // 10.24 «Он растает к обеду!» — the admiral laughs
  { name: "M4", at: A.M4, scene: "lab", p: C.M4, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [ADM(C.M4(t), ADMP, { face: t < 1.4 ? { eyes: "smug", brows: "up", mouth: "talk", talk: [[0, 1.4]], stache: true } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: t < 1.4 ? mix(idle(t, 2), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) : laughPose(t, 2) })],
    top: (t) => [<Boom x={110} y={220} text="РАСТАЕТ К ОБЕДУ!" s={pop(t, 0.05, 9)} col="#FFFFFF" rot={-4} size={86} w={860} />, <Boom x={200} y={1400} text="ХА-ХА-ХА!" s={pop(t, 1.4, 9)} col="#FFE45C" rot={4} size={100} w={700} />, <Label x={290} y={420} w={500} size={46} text="АДМИРАЛ" bg="#FFFFFF" s={pop(t, 0.3, 9)} rot={2} />] },
  // 12.68 why: ordinary ice cracks; ice + sawdust holds like rebar in concrete / papier-mâché
  { name: "M5", at: A.M5, scene: "lab", p: C.M1, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const crack = t > 0.8, u = cl((t - 2.4) / 1.2); return Card([
      <frame x={90} y={520} width={420} height={420} layout="none"><rect x={0} y={0} width={420} height={420} radius={24} fill="#123A60" strokeColor="#9FE4FF" strokeWidth={6} /><rect x={90} y={90} width={240} height={240} radius={12} fill="#CFE8F8" strokeColor="#9FE4FF" strokeWidth={6} />
        {crack ? P_("M120 100 L190 200 L150 260 L230 330 M260 90 L230 180 L300 240", { stroke: { width: 10, color: "#0B2440", cap: "round" } }) : null}<text x={0} y={350} width={420} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#FFFFFF">ЛЁД</text>{crack ? <text x={0} y={30} width={420} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#FF5A4A">ТРЕСК</text> : null}</frame>,
      <frame x={570} y={520} width={420} height={420} layout="none"><rect x={0} y={0} width={420} height={420} radius={24} fill="#123A60" strokeColor="#9FE4FF" strokeWidth={6} /><rect x={90} y={90} width={240} height={240} radius={12} fill="#D8CBB0" strokeColor="#9FE4FF" strokeWidth={6} />
        {...Array.from({ length: 16 }, (_, i) => P_(`M${100 + (i * 53) % 220} ${100 + (i * 37) % 220} l${20 + (i % 3) * 8} ${(i % 2 ? 1 : -1) * 10}`, { stroke: { width: 7, color: "#8A6A3A", cap: "round" } }))}<text x={0} y={350} width={420} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={36} color="#FFFFFF">ЛЁД + ОПИЛКИ</text>{crack ? <text x={0} y={30} width={420} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#8FE08A">ДЕРЖИТ</text> : null}</frame>,
      u > 0 ? <frame x={140} y={1020} width={800} height={340} layout="none" origin="center" animate={S(u)}><rect x={0} y={0} width={800} height={300} radius={24} fill="#123A60" strokeColor="#9FE4FF" strokeWidth={6} /><rect x={60} y={80} width={680} height={140} radius={10} fill="#B8B8B0" />
        {...[0, 1, 2, 3].map((i) => P_(`M60 ${100 + i * 34} L740 ${100 + i * 34}`, { stroke: { width: 10, color: "#8A4A2A" } }))}<text x={0} y={10} width={800} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#FFE45C">КАК АРМАТУРА В БЕТОНЕ</text></frame> : null], "ПОЧЕМУ НЕ КОЛЕТСЯ?"); } },
  // 18.84 it melted for weeks
  { name: "M6", at: A.M6, scene: "lab", p: C.M6, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={130} y={200} w={820} size={52} text="ТАЯЛ НЕДЕЛЯМИ ☀" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />, <Label x={290} y={1480} w={500} size={66} text={"ДЕНЬ " + Math.round(key([[0.2, 1], [2.2, 42]], t))} bg="#FFFFFF" s={1} rot={2} />] },
  // 21.29 at the meeting the generals did not believe
  { name: "M7", at: A.M7, scene: "lab", p: C.M7, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M7(t); return [GEN(c, [18.6, 0, -3.0], { face: { eyes: "squint", brows: "angry", mouth: "flat", look: [1, 0] }, pose: mix(idle(t, 3), { r: HIPS, l: HIPS }) }), ADM(c, ADMP, { flip: true, face: { eyes: "smug", brows: "smug", mouth: "smirk", stache: true }, pose: mix(idle(t, 2), { r: HIPS, l: [[212, 440], [150, 400], [180, 320], [230, 280]] }) }), GEN(c, [20.6, 0, -3.1], { face: { eyes: "open", brows: "angry", mouth: "o" }, pose: mix(idle(t, 4), { r: gesture(t, 2, ["wave", "hip"]), l: HIPS }) })]; },
    top: (t) => [<Label x={190} y={200} w={700} size={54} text="НЕ ВЕРИМ!" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />] },
  // 23.05 a shot at ordinary ice — it shatters
  { name: "M8", at: A.M8, scene: "lab", p: C.M8, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 1.1 && t < 1.3 ? 10 : 0, y: 0 }),
    mid: (t) => { const c = C.M8(t); return [ENG(c, SHOOTER, { handR: H_PISTOL, face: { eyes: "squint", brows: "angry", mouth: "flat", glasses: true, look: [1, 0] }, pose: mix(idle(t, 1), { r: t > 0.5 ? AIM.map(([x, y]) => [600 - x, y]) : CHEST, l: HIPS }), flip: true }), ADM(c, ADMP, { flip: true, face: { eyes: "smug", brows: "up", mouth: "smirk", stache: true }, pose: mix(idle(t, 2), { r: HIPS, l: HIPS }) })]; },
    top: (t) => [<Label x={130} y={200} w={820} size={50} text="ОБЫЧНЫЙ ЛЁД" bg="#CFE8F8" s={pop(t, 0.1, 9)} rot={-2} />, <Boom x={240} y={430} text="ДЗЫНЬ!" s={pop(t, 1.1, 9)} col="#9FE4FF" rot={-6} size={120} w={600} />] },
  // 26.85 a shot at the sawdust ice — the bullet bounces off and whizzes past the admiral's leg
  { name: "M9", at: A.M9, scene: "lab", p: C.M9, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 1.4 && t < 1.7 ? Math.sin(t * 90) * 10 : 0, y: 0 }),
    mid: (t) => { const c = C.M9(t), cube = proj(c, 20.8, 1.1, -1.8), leg = proj(c, ADMP[0], 0.3, ADMP[2]), u = cl((t - 1.2) / 0.4); return [ENG(c, SHOOTER, { flip: true, handR: H_PISTOL, face: { eyes: "squint", brows: "angry", mouth: "flat", glasses: true }, pose: mix(idle(t, 1), { r: AIM.map(([x, y]) => [600 - x, y]), l: HIPS }) }),
      ADM(c, ADMP, { flip: true, face: t > 1.5 ? { eyes: "shock", brows: "up", mouth: "o", sweat: true, stache: true } : { eyes: "smug", brows: "smug", mouth: "grin", stache: true }, pose: t > 1.5 ? mix(idle(t * 3, 2), { r: UPA, l: UPA, lean: -10, bob: t < 2.1 ? -40 * Math.sin((t - 1.5) / 0.6 * Math.PI) : 0 }) : mix(idle(t, 2), { r: HIPS, l: HIPS }) }),
      ...(u > 0 && u < 1 ? [P_(`M${cube.px} ${cube.py} L${lerp(cube.px, leg.px - 40, u)} ${lerp(cube.py, leg.py, u)}`, { stroke: { width: 8, color: "#FFE45C", cap: "round" } })] : [])]; },
    top: (t) => [<Label x={130} y={200} w={820} size={48} text="ЛЁД + ОПИЛКИ" bg="#D8CBB0" s={pop(t, 0.1, 9)} rot={-2} />, <Boom x={180} y={420} text="ДЗЗЗИНЬ — ВЖИК!" s={pop(t, 1.2, 9)} col="#FFE45C" rot={5} size={86} w={760} />, <Label x={210} y={1480} w={660} size={52} text="ТОГО САМОГО" bg="#FFFFFF" s={pop(t, 4.1, 9)} rot={-2} />] },
  // 31.82 the carrier was never built
  { name: "M10", at: A.M10, scene: "lab", p: C.M10, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={150} y={200} w={780} size={52} text="ТАК И НЕ ПОСТРОИЛИ" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 33.50 but the material got the inventor's name — pykrete
  { name: "M11", at: A.M11, scene: "lab", p: C.M11, enter: "cut", cam: () => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => [ENG(C.M11(t), [-0.6, 0, -2.6], { handR: H_BLOCK, face: { eyes: "happy", brows: "up", mouth: "grin", glasses: true }, pose: mix(idle(t, 1), { r: CHEST, l: HIPS }) })],
    top: (t) => [<Label x={290} y={200} w={500} size={74} text="ПАЙКРИТ" bg="#D8CBB0" s={pop(t, 2.0, 9)} rot={-3} />] },
  // 36.46 loop
  { name: "M12", at: A.M12, scene: "lab", p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [ENG(C.M1(0), [-0.6, 0, -2.6], { handR: H_SACK, face: { eyes: "smug", brows: "up", mouth: "smirk", glasses: true, look: [1, 0.5] }, pose: mix(idle(0, 1), { r: CHEST, l: HIPS }) })],
    top: () => [<Label x={110} y={180} w={860} size={50} text="АВИАНОСЕЦ ИЗО ЛЬДА" bg="#9FE4FF" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
