// «План выживания #1: Морозилка» — 35.3 s, Dipper. Three.js set: scenes3.js (market: shop x≈0, freezer room x≈22, exterior x≈-30).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.lyoha = { body: "#F29A3A", shade: "#C8722A", hat: null };
OUTFIT.zina = { body: "#B84A6A", shade: "#8A3450", hat: null };
OUTFIT.zorg = { body: "#5A3A8A", shade: "#3A2468", hat: null };
OUTFIT.emp = { body: "#D8B03A", shade: "#A8862A", hat: null };
const EXTRA = [["#E86A7A", "#B84A5A", null], ["#6AB8EE", "#3A88C0", "cap"], ["#B79AEA", "#8A6CC4", null], ["#F2C14E", "#C8962A", null], ["#5ED5C6", "#3AA89A", "beret"], ["#E8C0D0", "#C090A8", null], ["#8FD06A", "#5FA048", null], ["#9AA0A8", "#6A7078", "cap"]];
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
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], SHOW = [[212, 440], [150, 400], [140, 320], [170, 250]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]];
const HUG = [[212, 440], [210, 480], [250, 490], [290, 470]], CARRY = [[212, 440], [170, 380], [190, 300], [240, 260]], CHEER = [[212, 440], [140, 360], [130, 250], [150, 150]];
const ANT = [P_("M230 120 C210 40 190 20 170 0 M370 120 C390 40 410 20 430 0", { stroke: { width: 10, color: INK, cap: "round" } }), P_(circ(170, 0, 22, 22), { fill: "#FFE45C", stroke: { width: 6, color: INK } }), P_(circ(430, 0, 22, 22), { fill: "#FFE45C", stroke: { width: 6, color: INK } })];
const CROWN = [P_("M170 90 L200 -20 L250 60 L300 -40 L350 60 L400 -20 L430 90 Z", { fill: "#F2C14E", stroke: { width: 8, color: INK, join: "round" } }), ...[200, 300, 400].map((x) => P_(circ(x, x === 300 ? -40 : -20, 14, 14), { fill: "#D21E34", stroke: { width: 4, color: INK } }))];
const VEST = [P_("M180 450 L420 450 L430 600 L170 600 Z", { fill: "#F2C14E", stroke: { width: 6, color: INK } }), P_("M175 520 L425 520", { stroke: { width: 14, color: "#E8E8E8" } })];
const HAIR_L = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#8A5A30", stroke: { width: 8, color: INK } })];
const SCARF = [P_("M140 175 C130 10 470 10 460 175 C430 120 170 120 140 175 Z", { fill: "#E8C14A", stroke: { width: 8, color: INK } }), ...[0, 1, 2, 3].map((i) => P_(circ(210 + i * 60, 70 + (i % 2) * 20, 11, 11), { fill: "#D21E34" }))];
const APRON = [P_("M220 470 L380 470 L400 690 L200 690 Z", { fill: "#F2F2EE", stroke: { width: 6, color: INK } })];
const FROST = [P_("M150 140 C200 100 260 120 300 100 C340 120 400 100 450 140", { stroke: { width: 14, color: "#FFFFFF", cap: "round" } }), P_("M200 300 L210 330 M390 300 L380 330", { stroke: { width: 6, color: "#FFFFFF", cap: "round" } })];
const H_SCAN = [<rect x={260} y={250} width={120} height={80} radius={14} fill="#2A2A36" strokeColor={INK} strokeWidth={6} />, <rect x={272} y={262} width={96} height={56} radius={8} fill="#FF7A2A" />, P_("M380 290 L470 250", { stroke: { width: 10, color: "#9AA0A8", cap: "round" } })];
const H_BOX = [<rect x={240} y={220} width={160} height={120} radius={8} fill="#C98E52" strokeColor={INK} strokeWidth={6} />];
const H_THERMOS = [<rect x={270} y={230} width={60} height={130} radius={14} fill="#D21E34" strokeColor={INK} strokeWidth={6} />];
const H_PEL = [<rect x={250} y={250} width={110} height={80} radius={8} fill="#FFFFFF" strokeColor={INK} strokeWidth={5} />, <rect x={250} y={250} width={110} height={26} fill="#2F5FA8" />];
const H_MOP = [P_("M200 300 L620 300", { stroke: { width: 16, color: "#B07A40", cap: "round" } }), <rect x={600} y={240} width={40} height={120} radius={8} fill="#F2E6C8" strokeColor={INK} strokeWidth={6} />];
const H_COMM = [<rect x={270} y={250} width={60} height={100} radius={10} fill="#2A2A36" />, P_("M300 250 L300 200", { stroke: { width: 6, color: "#9AA0A8" } }), P_(circ(300, 196, 8, 8), { fill: "#FF5A4A" })];
const GREEN = "#8FE08A", ICE = "#CFE8F8";
const MK = (o, H, hold, base, tint = null) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || tint} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const LYOHA = MK("lyoha", 1.72, (o) => [...VEST, ...HAIR_L, ...(o.frost ? FROST : [])], { eyes: "smug", brows: "up", mouth: "smirk" });
const ZINA = MK("zina", 1.5, (o) => [...APRON, ...SCARF, ...(o.frost ? FROST : [])], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true });
const ZORG = MK("zorg", 1.55, ANT, { eyes: "smug", brows: "angry", mouth: "grin" }, GREEN);
const EMP = MK("emp", 2.6, [...ANT, ...CROWN], { eyes: "open", brows: "angry", mouth: "flat" }, GREEN);
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.55 + (i % 3) * 0.1, (o) => (o.frost ? FROST : []), { eyes: "open", brows: "up", mouth: "o" }));
function Cat({ c, P, t, s0 = 1 }) { const p = proj(c, P[0], P[1] || 0, P[2]), s = 0.35 * p.f * 960 / p.z / 200 * s0;
  return <frame x={p.px - 100} y={p.py - 200} width={200} height={200} layout="none" origin="bottom" animate={S(s)}>{P_(circ(100, 140, 70, 50), { fill: "#F2A040", stroke: { width: 7, color: INK } })}{P_(circ(60, 90, 40, 36), { fill: "#F2A040", stroke: { width: 7, color: INK } })}
    {P_("M30 70 L28 30 L52 58 M70 56 L92 30 L90 70", { fill: "#F2A040", stroke: { width: 6, color: INK, join: "round" } })}{P_("M20 64 C40 20 90 20 100 64 Z", { fill: "#D21E34", stroke: { width: 5, color: INK } })}{P_(circ(48, 88, 5, 7), { fill: INK })}{P_(circ(76, 88, 5, 7), { fill: INK })}{P_("M170 130 C200 120 210 80 190 60", { stroke: { width: 12, color: INK, cap: "round" } })}</frame>; }
// thermal-camera overlay: dark blue wash + warm blobs at given world points
const Thermal = (c, pts = [], label = "ТЕПЛОВИЗОР") => [<rect x={0} y={0} width={1080} height={1920} fill="#0A1A5A" opacity={0.72} />, ...pts.map((P) => { const p = proj(c, P[0], (P[1] || 0) + 0.9, P[2]), r = Math.max(30, 0.6 * p.f * 960 / p.z); return [P_(circ(p.px, p.py, r * 1.4, r * 2.2), { fill: "#FF3A1A", opacity: 0.55 }), P_(circ(p.px, p.py, r * 0.9, r * 1.5), { fill: "#FFB21A", opacity: 0.85 }), P_(circ(p.px, p.py - r * 0.3, r * 0.45, r * 0.7), { fill: "#FFF6B0" })]; }).flat(),
  <rect x={40} y={40} width={1000} height={1840} radius={30} fill="none" strokeColor="#8AFFB0" strokeWidth={6} opacity={0.7} />, <Label x={340} y={420} w={400} size={40} text={label} bg="#8AFFB0" s={1} rot={0} />];

const A = { M1: 0, M2: 3.4, M3: 5.49, M4: 8.19, M5: 10.86, M6: 12.8, M7: 16.74, M8: 19.21, M9: 21.84, M10: 24.34, M11: 26.41, M12: 27.87, M13: 31.39, M14: 32.85, M15: 35.29 };
export const T = 35.49;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const EX = -30;
const FREEZE = (t) => look([19.6, 1.9, 5.6 - t * 0.1], [21.4, 1.2, -1.2], 62);
const CROWDF = Array.from({ length: 20 }, (_, i) => [18.4 + (i % 5) * 1.0 + (Math.floor(i / 5) % 2) * 0.5, 0, -3.4 + Math.floor(i / 5) * 1.6]);
const OUT = Array.from({ length: 14 }, (_, i) => [EX - 6 + (i % 7) * 2.0, 0, 1.0 + Math.floor(i / 7) * 2.4]);
export const C = {
  M1: (t) => ({ ...FREEZE(t), frost: 0 }),
  M2: (t) => ({ ...look([EX, 9, 22 - t * 0.5], [EX, 2, -4], 60), ufo: [EX + 3, 10, 4, 1.4] }),
  M3: (t) => ({ ...look([EX - 1.2, 1.35, 4.2 - t * 0.06], [EX - 1, 1.4, 1.0], 54), ufo: [EX + 3, 6.0, -2, 0.9] }),
  M5: (t) => ({ ...look([2.4, 1.5, 4.6 - t * 0.08], [1.8, 1.2, 0.4], 56) }),
  M6: (t) => ({ ...look([12.0, 1.6, 3.4 - t * 0.06], [15.8, 1.4, -0.5], 56), frost: key([[1.2, 0], [2.0, 1]], t) }),
  M7: (t) => ({ ...look([EX + 6, 2.6, 12 - t * 0.2], [EX, 1.4, -2], 60) }),
  M8: (t) => ({ ...look([12.5, 1.5, 2.6 - t * 0.05], [15.4, 1.0, -0.4], 56), frost: 1 }),
  M9: (t) => ({ ...look([EX, 12, 24 - t * 0.6], [EX, 1, -6], 60), ufo: [EX - 6 + t * 4, 9, 6, 1.3] }),
  M11: (t) => ({ ...look([EX + 1, 2.0, 9 - t * 0.2], [EX, 4.5, -2], 62), ufo2: [EX, key([[0, 30], [1.3, 10]], t), -3, 1.8] }),
  M12: (t) => ({ ...look([EX + 1.0, 2.4, 12 - t * 0.12], [EX - 0.6, 2.0, -1], 62), ufo2: [EX, 10, -3, 1.8] }),
  M13: (t) => ({ ...look([EX + 2.2, 1.5, 6.0], [EX + 2.2, 1.2, 2], 56), ufo2: [EX, 10, -3, 1.8] }),
  M14: (t) => ({ ...look([EX, 1.6, 6.0 - t * 0.12], [EX, 2.6, 0], 60), ufo: [EX, 6.2, -3, 1.1] }),
};
const frozenCrowd = (c, t) => CROWDF.map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => EXT[i % EXT.length](c, p, { frost: true, tint: ICE, face: { eyes: ["squint", "open", "squint", "smug"][i % 4], brows: "up", mouth: ["teeth", "o", "flat", "teeth"][i % 4] }, handR: i % 4 === 1 ? H_PEL : [], pose: mix(idle(t * 3, i), { r: HUG, l: HUG, bob: Math.sin(t * 40 + i) * 3 }) }));

export const SHOTS = [
  // 0.00 hook: 300 frozen people inside the freezer among the dumplings; a cat in a hat
  { name: "M1", at: A.M1, scene: "market", p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [3.3, 1.06]], t), x: Math.sin(t * 50) * 2, y: 0 }),
    mid: (t) => { const c = C.M1(t); return [...frozenCrowd(c, t), LYOHA(c, [19.0, 0, 0.6], { frost: true, tint: ICE, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: mix(idle(t * 3, 9), { r: HUG, l: [[212, 440], [150, 380], [150, 300], [170, 220]] }) }), <Cat c={c} P={[20.4, 0, 1.2]} t={t} />]; },
    top: (t) => [<Label x={190} y={170} w={700} size={52} text="ПЛАН ВЫЖИВАНИЯ #1" bg="#FFE45C" s={1} rot={-3} />, <Label x={290} y={310} w={500} size={60} text="−20°C" bg="#9FE4FF" s={1} rot={3} />] },
  // 3.40 the aliens were looking for people by heat
  { name: "M2", at: A.M2, scene: "market", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M2(t); return OUT.slice(0, 10).map((p, i) => EXT[i % EXT.length](c, p, { flip: i % 2, pose: mix(walk(t + i, 0.6, 0.5), {}) })); },
    top: (t) => [...Thermal(C.M2(t), OUT.slice(0, 10)), <Label x={150} y={200} w={780} size={50} text="ИЩУТ ПО ТЕПЛУ" bg="#FF7A2A" fg="#FFFFFF" s={pop(t, 0.3, 9)} rot={-2} />] },
  // 5.49 commander Zorg's scanner
  { name: "M3", at: A.M3, scene: "market", p: C.M3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [ZORG(C.M3(t), [EX - 1, 0, 1.0], { handR: H_SCAN, face: { eyes: "smug", brows: "angry", mouth: "grin", look: [1, 0] }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, SHOW], [0.5, REACH], [1.0, SHOW]]), l: HIPS }) })],
    top: (t) => [<Label x={170} y={200} w={740} size={56} text="КОМАНДИР ЗОРГ" bg="#8FE08A" s={pop(t, 0.1, 9)} rot={-3} />, <Label x={260} y={1560} w={560} size={48} text="СКАНЕР: 1 КМ" bg="#FFFFFF" s={pop(t, 1.0, 9)} rot={2} />] },
  // 8.19 «Земляне, вам негде спрятаться!»
  { name: "M4", at: A.M4, scene: "market", p: C.M3, enter: "cut", cam: (t) => ({ s: 1.08, x: 0, y: 0 }),
    mid: (t) => [ZORG(C.M3(t + 2.7), [EX - 1, 0, 1.0], { handR: H_SCAN, face: t < 1.9 ? { eyes: "smug", brows: "angry", mouth: "talk", talk: [[0, 1.9]] } : { eyes: "happy", brows: "up", mouth: "grin" }, pose: t < 1.9 ? mix(idle(t, 1), { r: SHOW, l: gesture(t, 1, ["point", "up", "point"]) }) : laughPose(t, 1) })],
    top: (t) => [<Boom x={90} y={220} text="ВАМ НЕГДЕ СПРЯТАТЬСЯ!" s={pop(t, 0.1, 9)} col="#8FE08A" rot={-4} size={70} w={900} />, <Boom x={200} y={1420} text="ХА-ХА-ХА!" s={pop(t, 1.9, 9)} col="#FFE45C" rot={4} size={110} w={700} />] },
  // 10.86 but Lyokha worked as a loader at «Копеечка»
  { name: "M5", at: A.M5, scene: "market", p: C.M5, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [LYOHA(C.M5(t), along(t, 0, 1.6, [0.8, 0, 1.2], [2.6, 0, 0.4]), { handR: H_BOX, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [1, 0] }, pose: mix(walk(t, 1, 0.6), { r: HOLD, l: HOLD }) })],
    top: (t) => [<Label x={290} y={200} w={500} size={60} text="ЛЁХА" bg="#F29A3A" fg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />, <Label x={290} y={1560} w={500} size={52} text="ГРУЗЧИК" bg="#FFFFFF" s={pop(t, 0.9, 9)} rot={2} />] },
  // 12.80 he knew: −20 in the freezer; the scanner sees only dumplings
  { name: "M6", at: A.M6, scene: "market", p: C.M6, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [LYOHA(C.M6(t), [14.6, 0, 0.6], { face: { eyes: "smug", brows: "up", mouth: "smirk", look: [1, 0] }, pose: mix(idle(t, 2), { r: armSeq(t, [[0, HOLD], [0.8, REACH]]), l: [[212, 440], [150, 380], [150, 300], [170, 220]] }) })],
    top: (t) => [<Label x={330} y={200} w={420} size={70} text="−20°C" bg="#9FE4FF" s={pop(t, 0.3, 9)} rot={-3} />, ...(t > 2.4 ? [<rect x={0} y={0} width={1080} height={1920} fill="#0A1A5A" opacity={0.72} />, <Label x={340} y={420} w={400} size={40} text="ТЕПЛОВИЗОР" bg="#8AFFB0" s={1} rot={0} />, <Label x={140} y={900} w={800} size={64} text="ТОЛЬКО ПЕЛЬМЕНИ" bg="#9FE4FF" s={pop(t, 2.5, 9)} rot={-2} />] : [])] },
  // 16.74 he brought the whole entrance, then the whole district
  { name: "M7", at: A.M7, scene: "market", p: C.M7, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M7(t), n = Math.round(key([[0, 6], [2.4, 16]], t)); return Array.from({ length: n }, (_, i) => { const u = ((t * 0.35 + i * 0.09) % 1), p = [EX + 7 - u * 7, 0, 6 - u * 9]; return [p, i]; }).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => i === 0 ? LYOHA(c, p, { flip: true, pose: mix(walk(t, 1.2, 0.7), { r: CHEER }) }) : EXT[i % EXT.length](c, p, { flip: true, face: { eyes: "open", brows: "up", mouth: "o" }, pose: walk(t + i * 0.3, 1.2, 0.7) })); },
    top: (t) => [<Label x={190} y={200} w={700} size={56} text={t < 0.8 ? "ВЕСЬ ПОДЪЕЗД" : "ВЕСЬ РАЙОН"} bg="#FFE45C" s={1} rot={-3} />, <Label x={340} y={1560} w={400} size={90} text={String(Math.round(key([[0, 20], [2.4, 300]], t)))} bg="#FFFFFF" s={1} rot={3} />] },
  // 19.21 granny Zina brought a thermos — it stayed outside
  { name: "M8", at: A.M8, scene: "market", p: C.M8, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M8(t), out = t > 1.3; return [ZINA(c, along(t, 1.3, 2.3, [13.6, 0, 0.8], [16.6, 0, -0.4]), { handR: out ? [] : H_THERMOS, face: out ? { eyes: "smug", brows: "flat", mouth: "smirk", glasses: true } : { eyes: "open", brows: "up", mouth: "o", glasses: true, look: [1, 0] }, pose: out ? walk(t, 0.9, 0.5) : mix(idle(t, 2), { r: HOLD, l: HIPS }) }),
      LYOHA(c, [15.4, 0, -0.6], { flip: true, face: { eyes: "open", brows: "angry", mouth: "teeth", look: [-1, 0] }, pose: mix(idle(t, 3), { r: t < 1.3 ? [[212, 440], [150, 380], [120, 320], [140, 250]] : HIPS, l: HIPS }) })]; },
    top: (t) => [<Label x={190} y={200} w={700} size={56} text="БАБУШКА ЗИНА" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={190} y={1420} text="ТЕРМОС — НЕЛЬЗЯ!" s={pop(t, 0.6, 1.4)} col="#FF5A4A" rot={-4} size={80} w={720} />] },
  // 21.84 Zorg flies over the city: not a single warm spot
  { name: "M9", at: A.M9, scene: "market", p: C.M9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [...Thermal(C.M9(t), [[EX - 4, 0.0, -4.6]], "ТЕПЛОВИЗОР"), <Label x={190} y={1000} w={700} size={70} text="0 ЛЮДЕЙ" bg="#9FE4FF" s={pop(t, 1.0, 9)} rot={-2} />, <Label x={240} y={1560} w={600} size={44} text="(1 ТЕРМОС)" bg="#FFFFFF" s={pop(t, 1.8, 9)} rot={2} />] },
  // 24.34 «Земля пуста!» — he reports to the emperor
  { name: "M10", at: A.M10, scene: "market", p: C.M3, enter: "cut", cam: () => ({ s: 1.06, x: 0, y: 0 }),
    mid: (t) => [ZORG(C.M3(t + 4), [EX - 1, 0, 1.0], { handR: H_COMM, face: { eyes: "happy", brows: "up", mouth: "talk", talk: [[0, 1.6]] }, pose: mix(idle(t, 1), { r: [[212, 440], [150, 400], [140, 320], [160, 262]], l: CHEER }) })],
    top: (t) => [<Boom x={150} y={240} text="ЗЕМЛЯ ПУСТА!" s={pop(t, 0.05, 9)} col="#8FE08A" rot={-4} size={100} w={800} />] },
  // 26.41 the emperor arrives in person
  { name: "M11", at: A.M11, scene: "market", p: C.M11, enter: "whip", cam: (t) => ({ s: 1.0, x: t > 1.2 && t < 1.4 ? Math.sin(t * 90) * 12 : 0, y: 0 }),
    mid: (t) => [ZORG(C.M11(t), [EX + 1.6, 0, 4.2], { flip: true, face: { eyes: "happy", brows: "up", mouth: "grin", look: [-1, -1] }, pose: mix(idle(t, 1), { r: CHEER, l: HIPS }) })],
    top: (t) => [<Label x={230} y={200} w={620} size={58} text="ИМПЕРАТОР" bg="#F2C14E" s={pop(t, 0.6, 9)} rot={-3} />] },
  // 27.87 and out of the freezer come 300 people — frosted, with dumplings
  { name: "M12", at: A.M12, scene: "market", p: C.M12, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M12(t), n = Math.round(key([[0.2, 1], [2.0, 12]], t)); return [EMP(c, [EX - 2.6, 0, 4.0], { flip: false, face: { eyes: "shock", brows: "up", mouth: "o" }, pose: mix(idle(t, 5), { r: UPA, l: UPA }) }), ZORG(c, [EX - 1.2, 0, 5.4], { face: { eyes: "shock", brows: "up", mouth: "o", sweat: true }, pose: mix(idle(t, 1), { r: DOWN, l: DOWN }) }),
      ...Array.from({ length: n }, (_, i) => [[EX + 0.5 + (i % 4) * 1.1, 0, -3.6 + Math.floor(i / 4) * 1.4 + Math.min(1, t * 0.6) * 1.5], i]).sort((a, b) => a[0][2] - b[0][2]).map(([p, i]) => i === 0 ? LYOHA(c, p, { frost: true, tint: ICE, flip: true, handR: H_PEL, face: { eyes: "smug", brows: "up", mouth: "grin" }, pose: mix(idle(t, 9), { r: SHOW, l: CHEER }) }) : EXT[i % EXT.length](c, p, { frost: true, tint: ICE, flip: true, handR: i % 3 === 0 ? H_PEL : [], face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: mix(idle(t, i), { r: i % 3 === 0 ? SHOW : CHEER, l: HIPS }) }))]; },
    top: (t) => [<Boom x={190} y={220} text="СЮРПРИЗ!" s={pop(t, 0.3, 9)} col="#9FE4FF" rot={-4} size={120} w={700} />, <Label x={90} y={1560} w={900} size={40} text="300 ЧЕЛОВЕК В ИНЕЕ С ПЕЛЬМЕНЯМИ" bg="#FFFFFF" s={pop(t, 1.6, 9)} rot={2} />] },
  // 31.39 Zorg demoted to cleaner
  { name: "M13", at: A.M13, scene: "market", p: C.M13, enter: "cut", cam: () => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => [ZORG(C.M13(t), [EX + 2.2, 0, 2.2], { handR: H_MOP, tint: GREEN, face: { eyes: "open", brows: "sad", mouth: "flat", sweat: true }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, REACH], [0.4, HOLD], [0.8, REACH]]), l: HOLD, lean: 8 }) })],
    top: (t) => [<Label x={230} y={200} w={620} size={58} text="УБОРЩИК ЗОРГ" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 32.85 a week later he came back. With a new scanner…
  { name: "M14", at: A.M14, scene: "market", p: C.M14, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.4, 1.08]], t), x: 0, y: 0 }),
    mid: (t) => [ZORG(C.M14(t), [EX, 0, 2.6], { handR: [<rect x={240} y={230} width={160} height={110} radius={14} fill="#2A2A36" strokeColor={INK} strokeWidth={6} />, <rect x={254} y={244} width={132} height={82} radius={8} fill="#8FE08A" />, P_("M400 260 L500 180 M400 300 L520 280", { stroke: { width: 10, color: "#9AA0A8", cap: "round" } })], face: { eyes: "smug", brows: "angry", mouth: "grin" }, pose: mix(idle(t, 1), { r: SHOW, l: HIPS }) })],
    top: (t) => [<Label x={150} y={200} w={780} size={50} text="ЧЕРЕЗ НЕДЕЛЮ…" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={170} y={1500} w={740} size={56} text="ЧАСТЬ 2: ЗАПАХ" bg="#FFE45C" s={pop(t, 1.5, 9)} rot={2} />] },
  // 35.29 loop: first frame
  { name: "M15", at: A.M15, scene: "market", p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [...frozenCrowd(c, 0), LYOHA(c, [19.0, 0, 0.6], { frost: true, tint: ICE, pose: mix(idle(0, 9), { r: HUG, l: HUG }) }), <Cat c={c} P={[20.4, 0, 1.2]} t={0} />]; },
    top: () => [<Label x={190} y={170} w={700} size={52} text="ПЛАН ВЫЖИВАНИЯ #1" bg="#FFE45C" s={1} rot={-3} />, <Label x={290} y={310} w={500} size={60} text="−20°C" bg="#9FE4FF" s={1} rot={3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
