// «Громоотвод» — 30.7 s, Dipper. Three.js set: scenes3.js (old town square, bell tower, powder tower).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.ringer = { body: "#7A5A3A", shade: "#5A3E26", hat: null };
OUTFIT.inv = { body: "#3F8A5A", shade: "#2A6A40", hat: null, tie: "#F4EAD0" };
OUTFIT.cnc = { body: "#B8303C", shade: "#8A2028", hat: null, tie: "#F2C14E" };
OUTFIT.cnc2 = { body: "#3A3A6A", shade: "#26264A", hat: null, tie: "#F4EAD0" };
OUTFIT.lady = { body: "#E86A9A", shade: "#B84A72", hat: null };
OUTFIT.dandy = { body: "#6AB8EE", shade: "#3A88C0", hat: null, tie: "#D21E34" };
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
const PULL_UP = [[212, 440], [180, 360], [200, 270], [240, 200]], PULL_DN = [[212, 440], [190, 500], [220, 560], [250, 600]];
const HOOD = [P_("M120 180 C100 20 500 20 480 180 C470 120 130 120 120 180 Z", { fill: "#5A3E26", stroke: { width: 8, color: INK } }), P_("M120 180 C110 260 150 340 200 380 M480 180 C490 260 450 340 400 380", { stroke: { width: 14, color: "#5A3E26", cap: "round" } })];
const WIG = [P_("M140 150 C140 20 460 20 460 150 C440 110 160 110 140 150 Z", { fill: "#F4F2EE", stroke: { width: 8, color: INK } }), ...[[150, 200], [450, 200], [140, 260], [460, 260]].map(([x, y]) => P_(circ(x, y, 34, 30), { fill: "#F4F2EE", stroke: { width: 6, color: INK } }))];
const TRICORN = [P_("M110 120 L300 40 L490 120 C420 150 180 150 110 120 Z", { fill: "#1E1E24", stroke: { width: 8, color: INK, join: "round" } }), P_("M300 60 L300 100", { stroke: { width: 6, color: "#F2C14E" } })];
const BONNET = [P_("M120 170 C90 10 510 10 480 170 C430 120 170 120 120 170 Z", { fill: "#F4E2B8", stroke: { width: 8, color: INK } }), P_(circ(440, 80, 28, 22), { fill: "#E86A9A", stroke: { width: 5, color: INK } })];
// lightning-rod hat / umbrella (the fashion of the time)
const ROD_HAT = (t) => [P_("M150 110 C150 40 450 40 450 110 Z", { fill: "#1E1E24", stroke: { width: 8, color: INK } }), P_("M120 112 L480 112", { stroke: { width: 14, color: "#1E1E24", cap: "round" } }), P_("M300 50 L300 -170", { stroke: { width: 10, color: "#9AA0A8", cap: "round" } }), P_("M300 -170 L285 -140 M300 -170 L315 -140", { stroke: { width: 6, color: "#9AA0A8", cap: "round" } }),
  P_(`M300 -60 C380 0 ${420 + Math.sin(t * 6) * 10} 200 ${430 + Math.sin(t * 6) * 14} 980`, { stroke: { width: 6, color: "#B8B8C0", cap: "round" } })];
const UMB = (t) => [P_("M250 300 L250 -60", { stroke: { width: 9, color: "#3A3A3A", cap: "round" } }), P_("M60 -60 C80 -200 420 -200 440 -60 C400 -80 360 -80 330 -60 C300 -80 200 -80 170 -60 C140 -80 100 -80 60 -60 Z", { fill: "#E86A9A", stroke: { width: 7, color: INK } }),
  P_("M250 -175 L250 -330", { stroke: { width: 9, color: "#9AA0A8", cap: "round" } }), P_(`M250 -260 C150 -200 ${90 + Math.sin(t * 6) * 10} 100 ${80 + Math.sin(t * 6) * 12} 640`, { stroke: { width: 5, color: "#B8B8C0", cap: "round" } })];
const H_ROD = [P_("M240 300 L560 300", { stroke: { width: 14, color: "#9AA0A8", cap: "round" } }), P_("M560 300 L530 285 M560 300 L530 315", { stroke: { width: 8, color: "#9AA0A8", cap: "round" } })];
const H_SCROLL = [<rect x={250} y={230} width={120} height={150} radius={6} fill="#FFF8D8" strokeColor={INK} strokeWidth={6} />];
const H_TEA = [<rect x={280} y={260} width={70} height={70} radius={14} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P_("M350 275 C378 278 378 312 350 315", { stroke: { width: 7, color: INK } })];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || null} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const RINGER = MK("ringer", 1.7, HOOD, { eyes: "squint", brows: "angry", mouth: "teeth" });
const INV = MK("inv", 1.75, WIG, { eyes: "smug", brows: "up", mouth: "smirk", glasses: true });
const CNC = MK("cnc", 1.75, [...WIG, ...TRICORN], { eyes: "happy", brows: "up", mouth: "grin", stache: true });
const CNC2 = MK("cnc2", 1.8, WIG, { eyes: "happy", brows: "up", mouth: "grin", glasses: true });
const DANDY = MK("dandy", 1.78, (o) => ROD_HAT(o.t || 0), { eyes: "smug", brows: "smug", mouth: "smirk", stache: true });
const LADY = MK("lady", 1.62, BONNET, { eyes: "smug", brows: "up", mouth: "smirk" });
// 2D lightning from the top of the frame to a world point
const strike = (c, P, t, seed = 0, w = 16) => { const p = proj(c, P[0], P[1], P[2]); return Bolt({ a: [p.px + (rnd(seed) - 0.5) * 300, -40], b: [p.px, p.py], t, seed, w, col: "#FFF6C0" }); };
const Rain = ({ t, a = 1 }) => <frame x={0} y={0} width={1080} height={1920} layout="none">{Array.from({ length: 70 }, (_, i) => { const x = (i * 157.3 + t * 300) % 1240 - 80, y = ((i * 97.1 + t * 2600) % 2100) - 120; return P_(`M${x} ${y} L${x - 22} ${y + 90}`, { stroke: { width: 4, color: "#BFD8FF", cap: "round" }, opacity: 0.45 * a }); })}</frame>;
const flashAt = (t, ks) => ks.reduce((m, k) => Math.max(m, t > k && t < k + 0.25 ? 1 - (t - k) / 0.25 : 0), 0);

const A = { M1: 0, M2: 3.93, M3: 5.93, M4: 8.55, M5: 11.46, M6: 12.83, M7: 14.42, M8: 17.28, M9: 19.61, M10: 22.51, M11: 23.16, M12: 25.07, M13: 26.93, M14: 28.29, M15: 30.74 };
export const T = 30.94;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const RP = [-3.2, 11.15, -5.0];
const BELFRY = (t) => look([-1.4 - t * 0.05, 12.7, -1.9], [-3.8, 12.2, -5.6], 52);
export const C = {
  M1: (t) => ({ ...BELFRY(t), night: 1, swing: 1, flash: flashAt(t, [0.2, 2.4]) }),
  M2: (t) => ({ ...look([3, 6, 14 - t * 0.3], [-4, 11, -6], 55), night: 1, swing: 1, flash: flashAt(t, [1.2]) }),
  M3: (t) => ({ ...look([-4.6, 6.6, 4.4 - t * 0.08], [-11.4, 6.2, -2.0], 50), night: 0 }),
  M4: (t) => ({ ...look([5, 4.6, 3.4 - t * 0.08], [5, 5.0, -2.3], 54), night: 0 }),
  M5: (t) => ({ ...look([-4.6, 6.6, 4.2], [-11.8, 6.6, -2.4], 40), night: 0 }),
  M6: (t) => ({ ...BELFRY(t + 2), night: 1, swing: 1, flash: flashAt(t, [0.9]) }),
  M7: (t) => ({ ...look([4, 9, 26 - t * 0.6], [4, 8, -40], 58), night: 1, swing: 1, flash: flashAt(t, [0.35, 1.25, 2.05, 2.6]) }),
  M9: (t) => ({ ...look([17, 2.6, 6 - t * 0.15], [26, 5.0, -4], 55), night: 1, flash: flashAt(t, [1.6]) }),
  M10: (t) => ({ ...look([33, 4, 12], [26, 8, -4], 58), night: 1, flash: flashAt(t, [0.05, 0.3]) }),
  M11: (t) => ({ ...look([36, 7, 22 - t * 0.6], [26, 9, -4], 64), night: 1, flash: 0, boom: cl(t / 1.9) }),
  M12: (t) => ({ ...look([0, 14 - t * 0.5, 26 - t * 0.6], [0, 6, -6], 62), night: 0, rods: 1, boom: 1 }),
  M13: (t) => ({ ...look([-2, 2.0, 11.0 - t * 0.1], [-2, 2.4, 4.8], 60), night: 0, rods: 1, boom: 1 }),
  M14: (t) => ({ ...look([-3.6, 1.7, 2.4 - t * 0.05], [-4, 2.2, -4.2], 56), night: 1, rods: 1, boom: 1, flash: flashAt(t, [0.8, 1.9]) }),
};

export const SHOTS = [
  // 0.00 hook: a bell-ringer in a thunderstorm pulls the rope with all his strength; lightning nearby
  { name: "M1", at: A.M1, scene: "town", capY: 1720, p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [3.9, 1.06]], t), x: flashAt(t, [0.2, 2.4]) * 12, y: 0 }),
    mid: (t) => { const c = C.M1(t); return [RINGER(c, RP, { face: { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, PULL_UP], [0.26, PULL_DN], [0.52, PULL_UP]]), l: armLoop(t, [[0, PULL_UP], [0.26, PULL_DN], [0.52, PULL_UP]]), bob: Math.max(0, Math.sin(t * 12)) * 30 }) })]; },
    top: (t) => [<Rain t={t} />, ...(flashAt(t, [0.2, 2.4]) > 0.2 ? strike(C.M1(t), [-10, 6, -12], t, 3) : []), <Flash a={flashAt(t, [0.2, 2.4]) * 0.5} />,
      <Label x={40} y={180} w={1000} size={40} text="ЗВОНИЛИ, ЧТОБЫ ОТОГНАТЬ МОЛНИЮ" bg="#FFE45C" s={1} rot={-3} />, <Boom x={560} y={420} text="БОМ!" s={Math.sin(t * 12) > 0.6 ? 1 : 0} col="#F2C14E" rot={8} size={110} w={400} />] },
  // 3.93 the belief: the sound scares lightning away
  { name: "M2", at: A.M2, scene: "town", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [],
    top: (t) => { const c = C.M2(t), b = proj(c, -4, 12.6, -6); return [<Rain t={t} />, ...[0, 1, 2].map((i) => { const r = 60 + ((t * 300 + i * 120) % 360); return P_(circ(b.px, b.py, r, r * 0.8), { stroke: { width: 10, color: "#FFE45C" }, opacity: 1 - r / 420 }); }),
      ...(flashAt(t, [1.2]) > 0.2 ? Bolt({ a: [900, -40], b: [b.px + 380, b.py - 200], t, seed: 5, w: 14, col: "#FFF6C0" }) : []), <Flash a={flashAt(t, [1.2]) * 0.4} />,
      <Label x={110} y={200} w={860} size={50} text="ЗВОН ОТГОНЯЕТ МОЛНИЮ?" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-2} />]; } },
  // 5.93 an inventor puts an iron rod on his roof
  { name: "M3", at: A.M3, scene: "town", p: C.M3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M3(t); return [INV(c, [-11.0, 5.2, -1.6], { flip: true, face: { eyes: "smug", brows: "up", mouth: "smirk", glasses: true, look: [-1, -0.4] }, handR: t < 1.2 ? H_ROD : [], pose: mix(idle(t, 1), { r: t < 1.2 ? SHOW : armSeq(t, [[1.2, REACH], [1.8, HIPS]]), l: HIPS }) })]; },
    top: (t) => [<Label x={170} y={200} w={740} size={56} text="ЖЕЛЕЗНЫЙ ПРУТ" bg="#FFE45C" s={pop(t, 1.3, 9)} rot={-3} />] },
  // 8.55 «Молнию палкой не остановишь!» — the town council laughs from the balcony
  { name: "M4", at: A.M4, scene: "town", p: C.M4, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t); return [CNC2(c, [3.9, 4.2, -2.0], { pose: laughPose(t, 2) }), CNC(c, [5.0, 4.2, -2.0], { face: t < 1.8 ? { eyes: "open", brows: "up", mouth: "talk", talk: [[0, 1.8]], stache: true } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: t < 1.8 ? mix(idle(t, 1), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) : laughPose(t, 1) }), CNC2(c, [6.1, 4.2, -2.0], { flip: true, pose: laughPose(t, 3) })]; },
    top: (t) => [<Boom x={90} y={220} text="ПАЛКОЙ МОЛНИЮ?!" s={pop(t, 0.1, 9)} col="#FFFFFF" rot={-4} size={86} w={900} />, <Boom x={200} y={1420} text="ХА-ХА-ХА!" s={pop(t, 1.8, 9)} col="#FFE45C" rot={4} size={110} w={700} />, <Label x={190} y={1590} w={700} size={46} text="ГОРОДСКОЙ СОВЕТ" bg="#FFFFFF" s={pop(t, 0.4, 9)} rot={-2} />] },
  // 11.46 the rod was called nonsense
  { name: "M5", at: A.M5, scene: "town", p: C.M5, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 0.4 && t < 0.6 ? 10 : 0, y: 0 }),
    mid: (t) => { const c = C.M5(t); return [INV(c, [-11.0, 5.2, -1.6], { flip: true, face: { eyes: "open", brows: "sad", mouth: "flat", glasses: true }, pose: mix(idle(t, 1), { r: DOWN, l: DOWN }) })]; },
    top: (t) => [<frame x={200} y={820} width={700} height={220} layout="none" origin="center" animate={S(t < 0.4 ? 0 : pop(t, 0.4, 9) * 1.1, -12)}><rect x={0} y={0} width={680} height={200} radius={20} fill="none" strokeColor="#D21E34" strokeWidth={16} /><text x={0} y={36} width={680} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={110} color="#D21E34">ГЛУПОСТЬ</text></frame>] },
  // 12.83 the ringers keep ringing
  { name: "M6", at: A.M6, scene: "town", capY: 1720, p: C.M6, enter: "whip", cam: (t) => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => { const c = C.M6(t); return [RINGER(c, RP, { face: { eyes: "squint", brows: "angry", mouth: "teeth", sweat: true }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, PULL_UP], [0.26, PULL_DN], [0.52, PULL_UP]]), l: armLoop(t, [[0, PULL_UP], [0.26, PULL_DN], [0.52, PULL_UP]]), bob: Math.max(0, Math.sin(t * 12)) * 30 }) })]; },
    top: (t) => [<Rain t={t} />, <Flash a={flashAt(t, [0.9]) * 0.5} />, <Boom x={140} y={240} text="БОМ! БОМ!" s={1} col="#F2C14E" rot={-5} size={110} w={800} />] },
  // 14.42 lightning picks the tallest towers — the belfries
  { name: "M7", at: A.M7, scene: "town", p: C.M7, enter: "whip", cam: (t) => ({ s: 1.0, x: flashAt(t, [0.35, 1.25, 2.05, 2.6]) * 10, y: 0 }),
    mid: () => [],
    top: (t) => { const c = C.M7(t), tw = [[-12, 20, -50], [28, 18, -42], [-30, 18, -40], [8, 18, -46]], ks = [0.35, 1.25, 2.05, 2.6]; return [<Rain t={t} />, ...ks.flatMap((k, i) => (t > k && t < k + 0.35 ? strike(c, tw[i], t, i * 7, 18) : [])), <Flash a={flashAt(t, ks) * 0.45} />,
      <Label x={110} y={200} w={860} size={50} text="⚡ САМЫЕ ВЫСОКИЕ БАШНИ" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-2} />]; } },
  // 17.28 card: 30 years — a hundred bell-ringers
  { name: "M8", at: A.M8, scene: "town", p: C.M3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const n = Math.round(key([[0.4, 0], [1.9, 100]], t)); return [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />, ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
      <Label x={190} y={260} w={700} size={60} text="30 ЛЕТ" bg="#FFFFFF" s={1} rot={-2} />,
      ...Array.from({ length: Math.min(100, n) }, (_, i) => { const x = 110 + (i % 10) * 88, y = 520 + Math.floor(i / 10) * 92; return [P_(circ(x, y, 24, 24), { fill: "#9FE4FF" }), P_(`M${x} ${y + 24} L${x} ${y + 64} M${x - 22} ${y + 40} L${x + 22} ${y + 40}`, { stroke: { width: 7, color: "#9FE4FF", cap: "round" } })]; }).flat(),
      <Label x={160} y={1500} w={760} size={56} text={`${n} ЗВОНАРЕЙ`} bg="#FF5A4A" fg="#FFFFFF" s={1} rot={2} />]; } },
  // 19.61 a tower without a rod with 100 tons of gunpowder
  { name: "M9", at: A.M9, scene: "town", p: C.M9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [],
    top: (t) => [<Rain t={t} />, <Flash a={flashAt(t, [1.6]) * 0.4} />, <Label x={190} y={200} w={700} size={58} text="БЕЗ ПРУТА" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-3} />, <Label x={250} y={1560} w={580} size={70} text="100 ТОНН 💣" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 1.6, 9)} rot={3} />] },
  // 22.51 lightning
  { name: "M10", at: A.M10, scene: "town", p: C.M10, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.sin(t * 90) * 14, y: 0 }),
    mid: () => [],
    top: (t) => [<Rain t={t} />, ...strike(C.M10(t), [26, 13, -4], t, 11, 26), <Flash a={0.7 * (1 - t / 0.65)} col="#EEF4FF" />, <Boom x={240} y={260} text="ТРАХ!" s={1} col="#FFF6C0" rot={-6} size={140} w={600} />] },
  // 23.16 the explosion takes out a sixth of the town
  { name: "M11", at: A.M11, scene: "town", p: C.M11, enter: "cut", cam: (t) => ({ s: 1.02, x: t < 1.2 ? Math.sin(t * 80) * 18 * (1 - t / 1.2) : 0, y: t < 1.2 ? Math.sin(t * 67) * 12 * (1 - t / 1.2) : 0 }),
    mid: () => [],
    top: (t) => [<Flash a={t < 0.3 ? 0.9 * (1 - t / 0.3) : 0} col="#FFE8B0" />, <Boom x={130} y={240} text="БА-БАХ!!!" s={pop(t, 0.05, 9) * 1.2} col="#FF6A1A" rot={-5} size={140} w={820} />, <Label x={120} y={1560} w={840} size={50} text="1/6 ГОРОДА" bg="#FFFFFF" s={pop(t, 0.9, 9)} rot={2} />] },
  // 25.07 after that — rods everywhere
  { name: "M12", at: A.M12, scene: "town", p: C.M12, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [],
    top: (t) => [<Label x={170} y={200} w={740} size={56} text="ПРУТ — НА КАЖДУЮ КРЫШУ" bg="#8FD06A" s={pop(t, 0.2, 9)} rot={-3} />] },
  // 26.93 even on hats and umbrellas
  { name: "M13", at: A.M13, scene: "town", p: C.M13, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M13(t), d = along(t, 0, 1.4, [-3.4, 0, 5.4], [-2.7, 0, 5.4]), l = along(t, 0, 1.4, [-0.6, 0, 5.0], [-1.3, 0, 5.0]); return [LADY(c, l, { t, flip: true, handR: UMB(t), face: { eyes: "smug", brows: "up", mouth: "smirk" }, pose: l[3] ? mix(walk(t, 0.9, 0.5), { r: SHOW }) : mix(idle(t, 2), { r: SHOW, l: HIPS }) }), DANDY(c, d, { t, face: { eyes: "smug", brows: "smug", mouth: "smirk", stache: true }, pose: d[3] ? mix(walk(t, 0.9, 0.5), { r: HIPS }) : mix(idle(t, 1), { r: HIPS, l: HIPS }) })]; },
    top: (t) => [<Label x={150} y={200} w={780} size={52} text="ШЛЯПЫ И ЗОНТИКИ ⚡" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />, <Label x={300} y={360} w={480} size={44} text="МОДА 1778" bg="#FFFFFF" s={pop(t, 0.5, 9)} rot={2} />] },
  // 28.29 the ringers stopped climbing up during storms — the ringer sips tea at the tower door; lightning hits the rod harmlessly
  { name: "M14", at: A.M14, scene: "town", capY: 1720, p: C.M14, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M14(t); return [RINGER(c, [-3.4, 0, -3.8], { face: { eyes: "smug", brows: "flat", mouth: "smirk", look: [0, -1] }, handR: H_TEA, pose: mix(idle(t, 3), { r: HOLD, l: HIPS }) })]; },
    top: (t) => [<Rain t={t} a={0.8} />, ...(flashAt(t, [0.8, 1.9]) > 0.2 ? strike(C.M14(t), [-4, 20.5, -6], t, 13, 18) : []), <Flash a={flashAt(t, [0.8, 1.9]) * 0.35} />, <Label x={260} y={200} w={560} size={56} text="ПУСТЬ БЬЁТ" bg="#FFFFFF" s={pop(t, 0.9, 9)} rot={-3} />] },
  // 30.74 loop: first frame
  { name: "M15", at: A.M15, scene: "town", capY: 1720, p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [RINGER(c, RP, { pose: mix(idle(0, 1), { r: PULL_UP, l: PULL_UP }) })]; },
    top: () => [<Rain t={0} />, <Label x={40} y={180} w={1000} size={40} text="ЗВОНИЛИ, ЧТОБЫ ОТОГНАТЬ МОЛНИЮ" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
