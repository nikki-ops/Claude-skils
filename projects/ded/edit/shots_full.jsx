// «Дед не берёт трубку» — 33 s, Dipper. Three.js set: scenes3.js (yard).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.ded = { body: "#6A7A5A", shade: "#4A5A3A", hat: null };
OUTFIT.vnuk = { body: "#F2C14E", shade: "#C8962A", hat: "cap" };
OUTFIT.alien = { body: "#5A3A8A", shade: "#3A2468", hat: null };
const EXTRA = [["#E86A7A", "#B84A5A", null], ["#6AB8EE", "#3A88C0", "cap"], ["#B79AEA", "#8A6CC4", null], ["#F29A5A", "#C86A2A", null], ["#5ED5C6", "#3AA89A", "beret"], ["#E8C0D0", "#C090A8", null]];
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
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], EAR = [[212, 440], [150, 400], [140, 320], [160, 262]], SHOW = [[212, 440], [150, 400], [140, 320], [170, 250]];
const WAG = [[212, 440], [150, 380], [150, 300], [170, 220]], WATER = [[212, 440], [150, 480], [90, 500], [40, 520]];
const PANAMA = [P_("M150 120 C150 10 450 10 450 120 Z", { fill: "#6A6A72", stroke: { width: 8, color: INK } }), P_("M420 112 L545 124 L430 136 Z", { fill: "#55555C", stroke: { width: 6, color: INK } }), P_("M300 20 L300 40", { stroke: { width: 10, color: INK, cap: "round" } })];
const BEARD = [P_("M200 300 C210 420 390 420 400 300 C370 360 230 360 200 300 Z", { fill: "#F4F2EE", stroke: { width: 6, color: INK } })];
const ANT = [P_("M230 120 C210 40 190 20 170 0 M370 120 C390 40 410 20 430 0", { stroke: { width: 10, color: INK, cap: "round" } }), P_(circ(170, 0, 22, 22), { fill: "#FFE45C", stroke: { width: 6, color: INK } }), P_(circ(430, 0, 22, 22), { fill: "#FFE45C", stroke: { width: 6, color: INK } })];
const H_PHONE = [<rect x={270} y={250} width={56} height={96} radius={10} fill="#1E1418" />, <rect x={276} y={258} width={44} height={70} radius={6} fill="#6AB8EE" />];
const H_RING = (t) => [<rect x={270} y={250} width={56} height={96} radius={10} fill="#1E1418" />, <rect x={276} y={258} width={44} height={70} radius={6} fill={Math.floor(t * 8) % 2 ? "#8FD06A" : "#FFE45C"} />];
const H_CAN = [<rect x={250} y={260} width={110} height={90} radius={14} fill="#3F8A5A" strokeColor={INK} strokeWidth={6} />, P_("M360 280 L460 240", { stroke: { width: 14, color: "#3F8A5A", cap: "round" } })];
const GREEN = "#8FE08A";
const MK = (o, H, hold, base, tint = null) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || tint} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const DED = MK("ded", 1.65, [...PANAMA, ...BEARD], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true });
const VNUK = MK("vnuk", 1.62, [], { eyes: "happy", brows: "up", mouth: "grin" });
const ALIEN = MK("alien", 1.5, ANT, { eyes: "open", brows: "angry", mouth: "teeth" }, GREEN);
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.58 + (i % 3) * 0.08, [], { eyes: "shock", brows: "up", mouth: "o" }));
function Phone({ x, y, s = 1, children, rot = 0 }) { return <frame x={x} y={y} width={600} height={1080} layout="none" origin="center" animate={S(s, rot)}>
  <rect x={14} y={18} width={580} height={1060} radius={70} fill="#1E1418" /><rect x={0} y={0} width={580} height={1060} radius={70} fill="#2A2A36" strokeColor={INK} strokeWidth={9} /><rect x={26} y={70} width={528} height={920} radius={36} fill="#F4F4F0" />{children}</frame>; }
const Sms = ({ y, text, s = 1, col = "#E8E8EE" }) => (s <= 0.01 ? null : <frame x={40} y={y} width={500} height={150} layout="none" origin="center" animate={S(s)}><rect x={0} y={0} width={500} height={130} radius={30} fill={col} strokeColor="#C8C8D0" strokeWidth={3} /><text x={0} y={40} width={500} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={29} color="#1E1418">{text}</text></frame>);

const A = { M1: 0, M2: 3.49, M3: 6.49, M4: 8.69, M5: 11.98, M6: 13.49, M7: 16.57, M8: 18.8, M9: 23.31, M10: 25.29, M11: 28.13, M12: 31.37, M13: 32.98 };
export const T = 33.18;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const DEDP = [-2.5, 0, -2.3];
const PEOPLE = [[-0.4, 0, -0.6], [-3.6, 0, 0.2], [0.6, 0, -2.4], [-4.2, 0, -2.6], [0.5, 0, 1.6], [1.4, 0, -0.8]];
const WIDE = (t) => look([-1.4, 2.2, 6.6 - t * 0.12], [-1.4, 3.6, -2.0], 64);
export const C = {
  M1: (t) => ({ ...WIDE(t), ufo: [-0.5, 9.6, -3, 1.6], beam: 0 }),
  M2: (t) => ({ ...look([4.2, 2.0, 5.6 - t * 0.1], [2.0, 3.4, 0.5], 60), ufo: [2, 8.5, 0.5, 0.8], beam: 0 }),
  M4: (t) => ({ ...look([-0.6, 1.5, 2.6 - t * 0.05], [-2.2, 1.0, -2.3], 54) }),
  M5: (t) => ({ ...look([-0.4, 2.2, 3.2], [-1.6, 3.4, -1.8], 62), ufo: [-0.8, 8.0, -1.6, 0.8], beam: 0 }),
  M9: (t) => ({ ...look([8.5, 1.6, 9.0 - t * 0.1], [6.0, 0.8, 3.4], 56) }),
  M10: (t) => ({ ...WIDE(t), ufo: [-0.5, 9.6 + t * 3, -3, 1.6], beam: 0 }),
  M12: (t) => ({ ...look([-1.0, 1.4, 0.4 - t * 0.05], [-2.4, 1.1, -2.3], 50) }),
};
const Beam = (c, P) => { const p = proj(c, P[0], 0, P[2]), w = Math.max(120, 1.6 * p.f * 960 / p.z); return <rect x={p.px - w / 2} y={0} width={w} height={p.py} fill="#9AFFD0" opacity={0.3} />; };
const ringPeople = (c, t, lift = 0) => PEOPLE.flatMap((p, i) => { const up = lift > 0 ? Math.max(0, (lift - i * 0.12)) * 5 : 0; return [...(lift > 0 && lift - i * 0.12 > 0 && lift < 1.05 ? [Beam(c, p)] : []), EXT[i](c, [p[0], up, p[2]], { flip: p[0] > 0, handR: H_PHONE, face: up > 0.2 ? { eyes: "shock", brows: "up", mouth: "o" } : { eyes: "open", brows: "up", mouth: "talk", talk: [[0, 4]] }, pose: up > 0.2 ? mix(idle(t, i), { r: EAR, l: UPA, lean: Math.sin(t * 6 + i) * 8 }) : mix(idle(t, i), { r: EAR, l: HIPS }) })]; });

export const SHOTS = [
  // 0.00 hook: the whole yard answers the phone and floats up into the beam — except grandpa on the bench
  { name: "M1", at: A.M1, scene: "yard", p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [3.4, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M1(t); return [...ringPeople(c, t, cl((t - 0.3) / 3.2)), DED(c, DEDP, { sit: true, face: { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, look: [0.6, 0.6] }, handR: H_RING(t), pose: { l: HOLD, r: HOLD } })]; },
    top: (t) => [<Label x={60} y={180} w={960} size={44} text="ВСЕ ВЗЯЛИ ТРУБКУ. КРОМЕ ДЕДА" bg="#FFE45C" s={1} rot={-3} />, <Boom x={580} y={1060} text="ДРРЫНЬ!" s={Math.floor(t * 4) % 2 ? 1 : 0.92} col="#FFFFFF" rot={6} size={70} w={420} />] },
  // 3.49 whoever answered got teleported
  { name: "M2", at: A.M2, scene: "yard", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M2(t), up = t < 0.8 ? 0 : (t - 0.8) * 4; return [...(t > 0.8 ? [Beam(c, [2.0, 0, 0.5])] : []), EXT[0](c, [2.0, up, 0.5], { handR: H_PHONE, face: t < 0.8 ? { eyes: "open", mouth: "talk", talk: [[0, 0.8]] } : { eyes: "shock", brows: "up", mouth: "o" }, pose: t < 0.8 ? mix(idle(t, 0), { r: EAR, l: HIPS }) : mix(idle(t, 0), { r: EAR, l: UPA, lean: Math.sin(t * 6) * 8 }) })]; },
    top: (t) => [<Label x={330} y={200} w={420} size={60} text="«АЛЛО?»" bg="#FFFFFF" s={pop(t, 0.1, 0.8)} rot={-3} />, <Boom x={150} y={240} text="ВЖУУУХ!" s={pop(t, 0.8, 9)} col="#9AFFD0" rot={-5} size={110} w={780} />] },
  // 6.49 eight billion people in one minute
  { name: "M3", at: A.M3, scene: "yard", p: C.M1, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B1030" />, ...Array.from({ length: 60 }, (_, i) => P_(circ((i * 173) % 1080, (i * 331) % 1920, 3, 3), { fill: "#FFFFFF", opacity: 0.7 })),
      P_(circ(540, 1000, 330, 330), { fill: "#3A88C0", stroke: { width: 10, color: "#9FE4FF" } }), P_("M330 860 C400 820 470 900 520 860 C560 830 600 900 650 880 M300 1100 C380 1060 460 1140 560 1100 M600 1180 C660 1150 720 1200 760 1160", { stroke: { width: 40, color: "#5FA048", cap: "round" } }),
      ...Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2 + t * 0.4, x = 540 + Math.cos(a) * 340, y = 1000 + Math.sin(a) * 340; return P_(`M${x} ${y} L${540 + Math.cos(a) * 760} ${1000 + Math.sin(a) * 760}`, { stroke: { width: 16, color: "#9AFFD0", cap: "round" }, opacity: 0.6 }); }),
      <Label x={130} y={240} w={820} size={86} text={Math.round(key([[0, 0], [1.7, 8000000000]], t)).toLocaleString("ru-RU").replace(/,/g, " ")} bg="#FFE45C" s={1} rot={-2} />, <Label x={290} y={1480} w={500} size={54} text="ЗА 1 МИНУТУ" bg="#FFFFFF" s={pop(t, 1.0, 9)} rot={3} />] },
  // 8.69 that morning the grandson laughed: «Дед, ну возьми трубку!»
  { name: "M4", at: A.M4, scene: "yard", p: C.M4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t); return [DED(c, DEDP, { sit: true, face: { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, look: [1, 0] }, handR: H_RING(t), pose: { l: HOLD, r: HOLD } }), VNUK(c, [-1.2, 0, -1.9], { flip: true, face: t < 2.3 ? { eyes: "happy", brows: "up", mouth: "talk", talk: [[0, 2.3]] } : { eyes: "happy", brows: "up", mouth: "grin" }, pose: t < 2.3 ? mix(idle(t, 2), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) : laughPose(t, 2) })]; },
    top: (t) => [<Label x={330} y={180} w={420} size={54} text="УТРОМ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={90} y={330} text="ДЕД, ВОЗЬМИ ТРУБКУ!" s={pop(t, 0.3, 9)} col="#FFFFFF" rot={-3} size={74} w={900} />] },
  // 11.98 the grandson answered. Grandpa — didn't
  { name: "M5", at: A.M5, scene: "yard", p: C.M5, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M5(t), up = t < 0.25 ? 0 : (t - 0.25) * 6; return [...(t > 0.25 ? [Beam(c, [-0.8, 0, -1.6])] : []), DED(c, DEDP, { sit: true, face: { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, look: [1, -1] }, handR: H_RING(t), pose: { l: HOLD, r: HOLD } }), VNUK(c, [-0.8, up, -1.6], { flip: true, handR: H_PHONE, face: { eyes: "shock", brows: "up", mouth: "o" }, pose: mix(idle(t, 3), { r: EAR, l: UPA }) })]; },
    top: (t) => [<Boom x={130} y={250} text="ВЖУУУХ!" s={pop(t, 0.25, 9)} col="#9AFFD0" rot={-5} size={110} w={780} />] },
  // 13.49 grandpa's survival plan: unknown number — don't answer
  { name: "M6", at: A.M6, scene: "yard", p: C.M4, enter: "whip", cam: (t) => ({ s: key([[0, 1.04], [3, 1.1]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t + 2); return [DED(c, DEDP, { sit: true, face: { eyes: "smug", brows: "smug", mouth: "smirk", glasses: true, look: [1, 0] }, handR: H_RING(t), pose: { l: armLoop(t, [[0, WAG], [0.2, [[212, 440], [150, 380], [130, 300], [140, 220]]], [0.4, WAG]]), r: HOLD } })]; },
    top: (t) => [<Label x={110} y={190} w={860} size={50} text="ПЛАН ВЫЖИВАНИЯ:" bg="#FFE45C" s={pop(t, 0.05, 9)} rot={-2} />, <Label x={60} y={1540} w={960} size={44} text="НЕЗНАКОМЫЙ НОМЕР — НЕ БРАТЬ" bg="#FFFFFF" s={pop(t, 1.45, 9)} rot={2} />] },
  // 16.57 the aliens called him four thousand times
  { name: "M7", at: A.M7, scene: "yard", p: C.M4, enter: "whip", blur: 12, cam: (t) => ({ s: 1.0, x: Math.sin(t * 60) * 4, y: 0 }),
    top: (t) => [<Phone x={240} y={300} s={1} rot={-3}><text x={26} y={130} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={46} color="#1E1418">Пропущенные</text>
      <text x={26} y={300} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={150} color="#D21E34">{Math.round(key([[0, 1], [1.9, 4000]], t))}</text>
      {...[0, 1, 2, 3].map((i) => <text x={60} y={560 + i * 90} width={480} fontFamily="Montserrat" fontWeight={800} fontSize={34} color="#8A8A94">{"+7 9XX XXX-XX-" + String(10 + ((i + Math.floor(t * 8)) * 37) % 89)}</text>)}</Phone>] },
  // 18.80 scam messages from the aliens
  { name: "M8", at: A.M8, scene: "yard", p: C.M4, enter: "cut", blur: 12, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Phone x={240} y={300} s={1} rot={2}><text x={26} y={110} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#1E1418">Незнакомый номер</text>
      <Sms y={200} text="Вы выиграли миллион!" s={pop(t, 0.3, 9)} /><Sms y={380} text="Мама, срочно переведи" s={pop(t, 1.6, 9)} /><Sms y={560} text="Служба безопасности банка" s={pop(t, 2.95, 9)} /></Phone>] },
  // 23.31 grandpa mutes the phone and goes to his garden
  { name: "M9", at: A.M9, scene: "yard", p: C.M9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M9(t), w = along(t, 0, 1.0, [4.4, 0, 1.0], [5.2, 0, 2.4]); return [DED(c, w, { face: { eyes: "happy", brows: "flat", mouth: "smirk", glasses: true }, handR: H_CAN, pose: w[3] ? mix(walk(t, 0.8, 0.5), { r: HOLD }) : mix(idle(t, 2), { r: armLoop(t, [[0, WATER], [0.6, HOLD], [1.2, WATER]]), l: HIPS }) })]; },
    top: (t) => [<Label x={250} y={200} w={580} size={56} text="ЗВУК ВЫКЛ." bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={290} y={1480} w={500} size={54} text="ОГОРОД" bg="#8FD06A" s={pop(t, 1.3, 9)} rot={2} />] },
  // 25.29 a week later the aliens give up and return everyone
  { name: "M10", at: A.M10, scene: "yard", p: C.M10, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M10(t); return [...ringPeople(c, t, cl(1 - t / 1.8)), DED(c, DEDP, { sit: true, face: { eyes: "smug", brows: "flat", mouth: "flat", glasses: true }, pose: { l: HOLD, r: HOLD } })]; },
    top: (t) => [<Label x={190} y={200} w={700} size={56} text="ЧЕРЕЗ НЕДЕЛЮ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={140} y={1480} w={800} size={50} text="ПРИШЕЛЬЦЫ СДАЛИСЬ" bg="#FFE45C" s={pop(t, 0.8, 9)} rot={2} />] },
  // 28.13 SMS: «Земля, спасибо, что вы есть»
  { name: "M11", at: A.M11, scene: "yard", p: C.M12, enter: "cut", blur: 12, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Phone x={240} y={300} s={1} rot={-2}><text x={26} y={110} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#1E1418">Незнакомый номер</text><Sms y={240} text="Земля, спасибо, что вы есть" s={pop(t, 0.3, 9)} col="#D8F4D0" /></Phone>] },
  // 31.37 grandpa deletes it
  { name: "M12", at: A.M12, scene: "yard", p: C.M12, enter: "cut", cam: () => ({ s: 1.05, x: 0, y: 0 }),
    mid: (t) => { const c = C.M12(t); return [DED(c, DEDP, { sit: true, face: { eyes: "smug", brows: "smug", mouth: "smirk", glasses: true, look: [0.5, 0.6] }, handR: H_PHONE, pose: { l: HOLD, r: armSeq(t, [[0, HOLD], [0.3, SHOW], [0.6, HOLD]]) } })]; },
    top: (t) => [<Label x={290} y={200} w={500} size={62} text="🗑 УДАЛИТЬ" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />] },
  // 32.98 loop
  { name: "M13", at: A.M13, scene: "yard", p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [...ringPeople(c, 0, 0), DED(c, DEDP, { sit: true, face: { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, look: [0.6, 0.6] }, handR: H_RING(0), pose: { l: HOLD, r: HOLD } })]; },
    top: () => [<Label x={60} y={180} w={960} size={44} text="ВСЕ ВЗЯЛИ ТРУБКУ. КРОМЕ ДЕДА" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
