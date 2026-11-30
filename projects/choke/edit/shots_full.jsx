// «Choking» — Loophole Lab #1 (What to do if…) on the Dipper EN voice (38.4 s). Three.js set: scenes3.js (diner).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.vinnie = { body: "#5ED5C6", shade: "#3AA89A", hat: null };
OUTFIT.greg = { body: "#F2F2EE", shade: "#C8C8C0", hat: null };
OUTFIT.rose = { body: "#B84A6A", shade: "#8A3450", hat: null };
OUTFIT.waiter = { body: "#FFFFFF", shade: "#D0D0D0", hat: null, tie: "#D21E34" };
OUTFIT.cook = { body: "#F4F4F0", shade: "#CFCFC8", hat: null };
OUTFIT.trucker = { body: "#C8303C", shade: "#962230", hat: null, plaid: true };
OUTFIT.mail = { body: "#2F5FA8", shade: "#204680", hat: "cap" };
OUTFIT.sheriff = { body: "#C8A86A", shade: "#9A7E48", hat: null, tie: "#5A3A20" };
const EXTRA = [["#E86A7A", "#B84A5A", "beret"], ["#8FD06A", "#5A9A3A", "visor"], ["#F2C14E", "#C8962A", null], ["#B79AEA", "#8A6CC4", "bowler"], ["#6AB8EE", "#3A88C0", "straw"], ["#F29A5A", "#C86A2A", null], ["#9AA0A8", "#6A7078", "cap"], ["#E8C0D0", "#C090A8", null]];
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
const PURPLE = "#B98AD6", RED = "#E89090";
const HAIR_V = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const CAP_G = [P_("M150 120 C150 20 450 20 450 120 Z", { fill: "#2F5FA8", stroke: { width: 8, color: INK } }), P_("M420 112 L540 120 L430 132 Z", { fill: "#2A5A99", stroke: { width: 6, color: INK } })];
const SHIRT_G = [P_("M200 440 L230 690 M400 440 L370 690", { stroke: { width: 18, color: "#2F5FA8", cap: "round" } })];
const PAPER_HAT = [P_("M170 120 L210 50 L390 50 L430 120 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } }), P_("M200 100 L400 100", { stroke: { width: 8, color: "#D21E34" } })];
const CHEF_HAT = [P_("M200 120 L200 40 C150 40 150 -40 220 -30 C230 -90 370 -90 380 -30 C450 -40 450 40 400 40 L400 120 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } })];
const TRUCK_CAP = [P_("M150 120 C150 20 450 20 450 120 Z", { fill: "#2A2A2E", stroke: { width: 8, color: INK } }), P_("M230 40 C260 30 340 30 370 40 L370 90 L230 90 Z", { fill: "#FFFFFF" }), P_("M150 120 L60 128 L160 135 Z", { fill: "#2A2A2E", stroke: { width: 6, color: INK } }), P_("M210 230 C230 330 370 330 390 230 C380 300 220 300 210 230 Z", { fill: "#6A4A30" })];
const COWBOY = [P_("M60 130 C80 100 520 100 540 130 C520 150 80 150 60 130 Z", { fill: "#8A6A40", stroke: { width: 8, color: INK } }), P_("M190 120 C180 10 260 30 300 40 C340 30 420 10 410 120 Z", { fill: "#9A7A4A", stroke: { width: 8, color: INK } }), P_("M200 105 L400 105", { stroke: { width: 10, color: "#5A3A20" } }),
  P_("M370 500 L382 525 L410 528 L388 545 L396 572 L370 557 L344 572 L352 545 L330 528 L358 525 Z", { fill: "#F2C14E", stroke: { width: 5, color: INK } }), P_("M250 290 C270 310 330 310 350 290", { stroke: { width: 14, color: "#5A3A20", cap: "round" } })];
const SCARF = [P_("M140 175 C130 10 470 10 460 175 C430 120 170 120 140 175 Z", { fill: "#E8C14A", stroke: { width: 8, color: INK } }), ...[0, 1, 2, 3].map((i) => P_(circ(210 + i * 60, 70 + (i % 2) * 20, 11, 11), { fill: "#D21E34" }))];
const APRON = [P_("M220 470 L380 470 L400 690 L200 690 Z", { fill: "#F2F2EE", stroke: { width: 6, color: INK } })];
const BAG = [P_("M200 440 L420 640", { stroke: { width: 14, color: "#6A4A30" } }), <rect x={380} y={600} width={110} height={90} radius={10} fill="#8A5A30" strokeColor={INK} strokeWidth={6} />];
const BURGER = (s = 1) => [P_(`M${300 - 90 * s} ${300} C${300 - 90 * s} ${300 - 80 * s} ${300 + 90 * s} ${300 - 80 * s} ${300 + 90 * s} ${300} Z`, { fill: "#E0A050", stroke: { width: 7, color: INK } }),
  <rect x={300 - 95 * s} y={300} width={190 * s} height={22 * s} radius={8} fill="#5A3020" strokeColor={INK} strokeWidth={5} />, <rect x={300 - 100 * s} y={300 + 20 * s} width={200 * s} height={14 * s} radius={6} fill="#6ACB4A" />,
  <rect x={300 - 95 * s} y={300 + 32 * s} width={190 * s} height={22 * s} radius={8} fill="#5A3020" strokeColor={INK} strokeWidth={5} />, <rect x={300 - 98 * s} y={300 + 52 * s} width={196 * s} height={12 * s} radius={6} fill="#F2C14E" />,
  <rect x={300 - 95 * s} y={300 + 62 * s} width={190 * s} height={22 * s} radius={8} fill="#5A3020" strokeColor={INK} strokeWidth={5} />, P_(`M${300 - 90 * s} ${300 + 84 * s} L${300 + 90 * s} ${300 + 84 * s} C${300 + 90 * s} ${300 + 120 * s} ${300 - 90 * s} ${300 + 120 * s} ${300 - 90 * s} ${300 + 84 * s} Z`, { fill: "#E0A050", stroke: { width: 7, color: INK } })];
const H_BURGER = BURGER(1.0).map((n) => n);
const H_SODA = [<rect x={270} y={240} width={64} height={110} radius={10} fill="#D21E34" strokeColor={INK} strokeWidth={6} />, P_("M300 240 L312 190", { stroke: { width: 8, color: "#FFFFFF", cap: "round" } })];
const H_MUGC = [<rect x={280} y={265} width={64} height={64} radius={12} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P_("M344 278 C370 280 370 312 344 315", { stroke: { width: 7, color: INK } })];
const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]];
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]], NECK = [[212, 440], [180, 420], [230, 380], [282, 372]];
const SLAP_UP = [[212, 440], [150, 360], [140, 260], [180, 180]], SLAP_DN = [[212, 440], [150, 470], [110, 520], [60, 540]], HUG = [[212, 440], [180, 520], [260, 560], [330, 560]];
const choke = (t, seed = 0) => mix(idle(t * 2, seed), { lean: 6 + Math.sin(t * 22) * 4, bob: Math.sin(t * 18) * 6, l: NECK.map(([x, y]) => [x + Math.sin(t * 20) * 4, y]), r: NECK.map(([x, y]) => [x + Math.sin(t * 20 + 1) * 4, y]) });
const CF = { eyes: "shock", brows: "up", mouth: "o", sweat: true };

const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], 0, Pp[2], H);
  const up = opt.upside ? { ...st, y: st.y - (opt.lift ?? 0.12) * st.s * 985 / H } : st;
  return <Toon env="skin" {...up} o={o} dur={4} flip={opt.flip} tint={opt.tint || null} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []}
    anim={opt.upside ? [{ property: "rotation", from: 180 + (opt.rot || 0), to: 180 + (opt.rot || 0), at: 0, duration: 0.02 }] : []} />; };
const VINNIE = MK("vinnie", 1.7, HAIR_V, { eyes: "open", brows: "up", mouth: "grin" });
const GREG = MK("greg", 1.75, [...SHIRT_G, ...CAP_G], { eyes: "open", brows: "angry", mouth: "teeth", stache: true });
const ROSE = MK("rose", 1.5, [...APRON, ...SCARF], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true });
const WAITER = MK("waiter", 1.72, PAPER_HAT, { eyes: "open", brows: "angry", mouth: "teeth" });
const COOK = MK("cook", 1.8, CHEF_HAT, { eyes: "squint", brows: "angry", mouth: "teeth", stache: true });
const TRUCKER = MK("trucker", 1.85, TRUCK_CAP, { eyes: "squint", brows: "angry", mouth: "teeth" });
const MAILMAN = MK("mail", 1.7, BAG, { eyes: "open", brows: "up", mouth: "grin" });
const SHERIFF = MK("sheriff", 1.8, COWBOY, { eyes: "smug", brows: "flat", mouth: "flat" });
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.55 + (i % 3) * 0.1, [], { eyes: ["open", "squint", "happy", "open"][i % 4], brows: ["angry", "up", "angry", "flat"][i % 4], mouth: ["teeth", "grin", "o", "teeth"][i % 4], glasses: i % 3 === 1, stache: i % 4 === 3 }));

const A = { M1: 0, M2: 2.92, M3: 5.18, M4: 5.99, M5: 9.0, M6: 10.53, M7: 12.12, M8: 14.54, M9: 19.13, M10: 21.88, M11: 24.24, M12: 29.18, M13: 32.55, M14: 36.05, M15: 36.86, M16: 38.39 };
export const T = 38.59;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const VP = [0.2, 0, -1.25], SHP = [2.15, 0, -1.7], ROSEB = [-2.0, 0, -0.1];
const MID = (t, k = 0) => look([0.75 + k * 0.1, 1.5, 1.4 - t * 0.05], [0.15, 1.05, -1.5], 54);
const WIDE = (t) => look([1.3, 1.95, 4.4 - t * 0.06], [0.6, 0.9, -1.2], 64);
const QUEUE = Array.from({ length: 13 }, (_, i) => [0.75 + i * 0.32, 0, -1.05 + i * 0.36]);
export const C = {
  M1: (t) => ({ ...look([0.6, 1.45, 0.75 - t * 0.05], [0.15, 1.25, -1.3], 52) }),
  M2: (t) => ({ ...MID(t) }),
  M4: (t) => ({ ...MID(t, 1) }),
  M5: (t) => ({ ...look([0.9, 1.3, 1.2 - t * 0.05], [0.2, 0.95, -1.4], 56) }),
  M7: (t) => ({ ...MID(t) }),
  M8: (t) => ({ ...WIDE(t) }),
  M10: (t) => ({ ...look([-0.6, 1.4, 1.9 - t * 0.05], [-1.9, 1.0, -0.3], 52) }),
  M11: (t) => ({ ...look([0.9, 1.4, 1.2 - t * 0.04], [0.0, 1.05, -1.4], 54) }),
  M12: (t) => ({ ...look([0.9, 1.6, 2.4], [1.0, 1.1, -1.6], 62), splash: key([[2.45, 0], [3.3, 1]], t) }),
  M14: (t) => ({ ...look([2.4, 1.55, -0.05], [2.12, 1.4, -1.75], 50), splash: 1 }),
  M15: (t) => ({ ...look([1.4, 1.5, 0.6 - t * 0.05], [1.85, 1.2, -1.8], 52) }),
};
const views = (n) => Math.round(n).toLocaleString("en-US");
const Card = (t, lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />,
  ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];
// flying bite: screen-space arc from Vinnie's mouth to the sheriff's mug
const Bite = ({ a, b, u }) => { if (u <= 0 || u >= 1) return null; const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 260;
  return <frame x={x - 40} y={y - 30} width={80} height={60} layout="none" origin="center" animate={S(2.2, u * 720)}>{P_("M10 30 C10 5 70 5 70 30 C70 55 10 55 10 30 Z", { fill: "#E0A050", stroke: { width: 6, color: INK } })}<rect x={14} y={26} width={52} height={10} fill="#5A3020" /></frame>; };

export const SHOTS = [
  // 0.00 hook: Vinnie choking, purple, hands at the throat
  { name: "M1", at: A.M1, scene: "diner", capY: 1700, p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [2.9, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [VINNIE(C.M1(t), VP, { tint: PURPLE, face: CF, pose: choke(t) })],
    top: (t) => [<Label x={70} y={200} w={940} size={46} text="CHOKING — WHAT DO YOU DO?" bg="#FFE45C" s={1} rot={-3} />] },
  // 2.92 one bite of the Triple Monster Burger
  { name: "M2", at: A.M2, scene: "diner", p: C.M2, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.2, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => [VINNIE(C.M2(t), VP, { face: t < 1.4 ? { eyes: "happy", brows: "up", mouth: "grin", look: [1, -0.5] } : { eyes: "squint", brows: "up", mouth: "flat" }, handR: H_BURGER, pose: mix(idle(t, 2), { r: armSeq(t, [[0, HOLD], [1.0, [[212, 440], [150, 400], [200, 330], [260, 300]]], [1.5, HOLD]]), l: HIPS }) }),
      GREG(C.M2(t), [-0.7, 0, -1.6], { face: { eyes: "happy", mouth: "grin", look: [1, 0] }, pose: mix(idle(t, 3), { r: gesture(t, 2, ["wave", "hip", "up", "hip"]), l: HIPS }) })],
    top: (t) => [<Label x={110} y={210} w={860} size={46} text="TRIPLE MONSTER BURGER" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-2} />, <Boom x={220} y={1450} text="CHOMP!" s={pop(t, 1.15, 9)} col="#F2C14E" rot={5} size={110} />] },
  // 5.18 wrong pipe
  { name: "M3", at: A.M3, scene: "diner", capY: 1700, p: C.M1, enter: "cut", cam: (t) => ({ s: 1.05, x: Math.sin(t * 60) * 6, y: 0 }),
    mid: (t) => [VINNIE(C.M1(t), VP, { tint: t > 0.25 ? RED : null, face: CF, pose: choke(t, 1) })],
    top: (t) => [<Boom x={160} y={260} text="WRONG PIPE!" s={pop(t, 0.05, 9)} col="#FF6A5A" rot={-5} size={100} w={760} />] },
  // 5.99 Greg: «Wash it down!» -> worse
  { name: "M4", at: A.M4, scene: "diner", p: C.M4, enter: "whip", cam: (t) => ({ s: 1.0, x: t > 2.0 ? Math.sin(t * 60) * 5 : 0, y: 0 }),
    mid: (t) => { const c = C.M4(t), g = along(t, 0, 0.7, [-0.9, 0, -0.8], [-0.45, 0, -1.25]); return [
      GREG(c, g, { face: { eyes: "open", brows: "angry", mouth: "talk", talk: [[0.6, 1.9]], look: [1, 0] }, handR: t < 1.5 ? H_SODA : [], pose: g[3] ? mix(walk(t, 2.2, 1), { r: HOLD }) : mix(idle(t, 3), { r: armSeq(t, [[0.7, HOLD], [1.2, REACH]]), l: armLoop(t, [[0, HIPS], [0.3, UPA], [0.6, HIPS]]) }) }),
      VINNIE(c, VP, { tint: t > 2.0 ? PURPLE : RED, face: CF, handR: t > 1.5 ? H_SODA : [], pose: t > 1.5 ? mix(choke(t), { r: armSeq(t, [[1.5, HOLD], [1.8, [[212, 440], [150, 400], [200, 330], [260, 300]]]]) }) : choke(t) })]; },
    top: (t) => [<Boom x={200} y={230} text="WASH IT DOWN!" s={pop(t, 0.5, 9)} col="#FFFFFF" rot={-5} size={92} w={720} />, <Label x={330} y={1560} w={420} size={70} text="WORSE" bg="#FF6A5A" fg="#FFFFFF" s={pop(t, 2.0, 9)} rot={3} />] },
  // 9.00 the waiter flips him upside down
  { name: "M5", at: A.M5, scene: "diner", p: C.M5, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M5(t), up = t > 0.4; return [
      WAITER(c, [0.75, 0, -1.4], { flip: true, face: { eyes: "squint", brows: "angry", mouth: "teeth", look: [-1, 0] }, pose: mix(idle(t, 4), { r: up ? UPA : REACH, l: up ? UPA : REACH, lean: up ? -4 : 6 }) }),
      VINNIE(c, up ? [0.3, 0, -1.4] : VP, up ? { upside: true, lift: 0.35, rot: Math.sin(t * 8) * 6, tint: PURPLE, face: CF, pose: mix(idle(t), { l: UPA, r: UPA }) } : { tint: PURPLE, face: CF, pose: choke(t) })]; },
    top: (t) => [<Boom x={160} y={230} text="UPSIDE DOWN!" s={pop(t, 0.4, 9)} col="#FFFFFF" rot={4} size={92} w={760} />] },
  // 10.53 the cook shakes him by the ankles
  { name: "M6", at: A.M6, scene: "diner", p: C.M5, enter: "cut", cam: (t) => ({ s: 1.02, x: Math.sin(t * 50) * 6, y: Math.sin(t * 37) * 6 }),
    mid: (t) => { const c = C.M5(t + 1.5), sh = Math.sin(t * 28); return [
      COOK(c, [0.78, 0, -1.4], { flip: true, face: { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: mix(idle(t, 5), { r: UPA.map(([x, y]) => [x, y + sh * 30]), l: UPA.map(([x, y]) => [x, y + sh * 30]), bob: sh * 8 }) }),
      VINNIE(c, [0.3, 0, -1.4], { upside: true, lift: 0.33 + sh * 0.06, rot: sh * 10, tint: PURPLE, face: CF, pose: mix(idle(t), { l: UPA.map(([x, y]) => [x - sh * 30, y]), r: UPA.map(([x, y]) => [x + sh * 30, y]) }) })]; },
    top: (t) => [<Label x={290} y={210} w={500} size={56} text="THE COOK" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={200} y={1450} text="SHAKE! SHAKE!" s={pop(t, 0.4, 9)} col="#F2C14E" rot={-4} size={96} w={720} />] },
  // 12.12 a trucker pounds his back like a rug
  { name: "M7", at: A.M7, scene: "diner", p: C.M7, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.floor(t * 6) % 2 ? 6 : -6, y: 0 }),
    mid: (t) => { const c = C.M7(t), hit = Math.abs(Math.sin(t * 9)); return [
      VINNIE(c, VP, { tint: PURPLE, face: CF, pose: mix(choke(t), { lean: 28 + hit * 8 }) }),
      TRUCKER(c, [-0.35, 0, -1.4], { face: { eyes: "squint", brows: "angry", mouth: "teeth", look: [1, 0] }, pose: mix(idle(t, 6), { l: HIPS, r: armLoop(t, [[0, SLAP_UP], [0.17, SLAP_DN], [0.35, SLAP_UP]]).map(([x, y]) => [600 - x, y]) }) })]; },
    top: (t) => [<Label x={270} y={210} w={540} size={56} text="A TRUCKER" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={2} />, <Boom x={240} y={1450} text={Math.floor(t * 3) % 2 ? "THUMP!" : "WHAM!"} s={1} col="#FFFFFF" rot={Math.floor(t * 3) % 2 ? 6 : -6} size={110} />] },
  // 14.54 the whole diner lined up to whack Vinnie: 12 people and a mailman
  { name: "M8", at: A.M8, scene: "diner", p: C.M8, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M8(t); const ppl = QUEUE.map((p, i) => [p, i]).reverse().map(([p, i]) => {
        const o = { face: { look: [-1, 0] }, pose: mix(idle(t, i), { r: i === 0 ? armLoop(t, [[0, SLAP_UP], [0.17, SLAP_DN], [0.35, SLAP_UP]]).map(([x, y]) => [600 - x, y]) : armLoop(t + i * 0.13, [[0, SLAP_UP], [0.4, UPA], [0.8, SLAP_UP]]), l: HIPS }), flip: true };
        if (i === 0) return TRUCKER(c, p, o); if (i === 1) return COOK(c, p, o); if (i === 2) return WAITER(c, p, o); if (i === 12) return MAILMAN(c, p, { ...o, face: { eyes: "happy", mouth: "grin", look: [-1, 0] } });
        return EXT[(i - 3) % EXT.length](c, p, o); });
      return [...ppl.slice(0, 12), VINNIE(c, [0.25, 0, -1.4], { tint: PURPLE, face: CF, pose: mix(choke(t), { lean: 26 }) }), ppl[12]]; },
    top: (t) => [<Label x={90} y={200} w={900} size={48} text="THE LINE TO WHACK VINNIE" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={-2} />, <Label x={150} y={1560} w={780} size={52} text="12 PEOPLE + A MAILMAN" bg="#FFFFFF" s={pop(t, 2.93, 9)} rot={2} />] },
  // 19.13 blue card: soda ✗, upside down ✗
  { name: "M9", at: A.M9, scene: "diner", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => Card(t, [
      <frame x={140} y={560} width={800} height={340} layout="none"><rect x={0} y={0} width={800} height={340} radius={30} fill="#123A60" strokeColor="#9FE4FF" strokeWidth={6} />
        <rect x={60} y={70} width={110} height={200} radius={16} fill="#D21E34" strokeColor="#9FE4FF" strokeWidth={6} /><text x={220} y={120} width={560} fontFamily="Montserrat" fontWeight={800} fontSize={62} color="#FFFFFF">SODA</text>
        {pop(t, 0.6, 9) > 0 ? P_("M600 80 L740 260 M740 80 L600 260", { stroke: { width: 30, color: "#FF5A4A", cap: "round" } }) : null}</frame>,
      <frame x={140} y={980} width={800} height={340} layout="none"><rect x={0} y={0} width={800} height={340} radius={30} fill="#123A60" strokeColor="#9FE4FF" strokeWidth={6} />
        <frame x={40} y={20} width={200} height={300} layout="none" origin="center" animate={S(1, 180)}>{P_(circ(100, 60, 44, 44), { fill: "#9FE4FF" })}{P_("M100 104 L100 210 M100 210 L60 290 M100 210 L140 290 M30 140 L170 140", { stroke: { width: 16, color: "#9FE4FF", cap: "round" } })}</frame>
        <text x={220} y={80} width={560} fontFamily="Montserrat" fontWeight={800} fontSize={58} color="#FFFFFF">UPSIDE</text><text x={220} y={160} width={560} fontFamily="Montserrat" fontWeight={800} fontSize={58} color="#FFFFFF">DOWN</text>
        {pop(t, 1.9, 9) > 0 ? P_("M600 80 L740 260 M740 80 L600 260", { stroke: { width: 30, color: "#FF5A4A", cap: "round" } }) : null}</frame>], "WON'T WORK") },
  // 21.88 Grandma Rose doesn't even put down her coffee — gets up and walks over
  { name: "M10", at: A.M10, scene: "diner", p: C.M10, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [2.3, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M10(t), z = along(t, 1.2, 2.4, ROSEB, [-1.2, 0, -0.6]); return [ROSE(c, z, { face: { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, blinks: [0.8], look: [1, 0] }, handR: H_MUGC, pose: z[3] ? mix(walk(t, 1.0, 0.6), { r: HOLD }) : mix(idle(t, 2), { r: armLoop(t, [[0, HOLD], [0.6, [[212, 440], [170, 420], [220, 360], [270, 330]]], [1.2, HOLD]]), l: HIPS }) })]; },
    top: (t) => [<Label x={190} y={200} w={700} size={58} text="GRANDMA ROSE" bg="#FFE45C" s={pop(t, 0.15, 9)} rot={-3} />] },
  // 24.24 behind him; fist above the belly button; in and up ×3
  { name: "M11", at: A.M11, scene: "diner", p: C.M11, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: [3.24, 3.88, 4.53].some((k) => t > k && t < k + 0.15) ? -10 : 0 }),
    mid: (t) => { const c = C.M11(t), push = [3.24, 3.88, 4.53].reduce((a, k) => Math.max(a, t > k && t < k + 0.3 ? Math.sin((t - k) / 0.3 * Math.PI) : 0), 0); return [
      ROSE(c, [-0.3, 0, -1.55], { face: { eyes: "squint", brows: "angry", mouth: "flat", glasses: true }, handL: H_MUGC, pose: mix(idle(t, 2), { l: HOLD, r: HUG, lean: 4 - push * 6 }) }),
      VINNIE(c, VP, { tint: PURPLE, face: CF, pose: mix(choke(t), { lean: 10, bob: -push * 30 }) })]; },
    top: (t) => [<Label x={230} y={200} w={620} size={52} text="STAND BEHIND" bg="#FFFFFF" s={pop(t, 0.05, 0.86)} rot={-2} />,
      t > 0.86 ? <frame x={660} y={330} width={380} height={460} layout="none"><rect x={0} y={0} width={380} height={460} radius={30} fill="#0B2440" strokeColor="#9FE4FF" strokeWidth={8} />
        {P_("M120 60 C80 60 80 120 120 120 L120 120 C150 140 90 160 90 220 L90 400 L290 400 L290 220 C290 160 230 140 260 120 C300 120 300 60 260 60 Z", { stroke: { width: 10, color: "#9FE4FF", join: "round" } })}
        {P_(circ(190, 290, 9, 9), { fill: "#9FE4FF" })}{P_(circ(190, 248, 30, 24), { fill: "#FFE45C", stroke: { width: 6, color: INK } })}
        {P_("M190 248 L190 170 M170 190 L190 165 L210 190", { stroke: { width: 10, color: "#FF6A5A", cap: "round", join: "round" } })}
        <text x={0} y={410} width={380} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={27} color="#FFE45C">ABOVE BELLY BUTTON</text></frame> : null,
      <Label x={250} y={1560} w={580} size={60} text="IN & UP!" bg="#FFE45C" s={pop(t, 2.6, 9)} rot={3} />] },
  // 29.18 POP! the bite flies across the diner into the sheriff's coffee
  { name: "M12", at: A.M12, scene: "diner", p: C.M12, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 2.45 && t < 2.8 ? Math.sin(t * 70) * 10 : 0, y: 0 }),
    mid: (t) => { const c = C.M12(t), a = proj(c, VP[0], 1.55, VP[2]), b = proj(c, 2.05, 1.14, -2.15), hit = t > 2.45; return [
      SHERIFF(c, SHP, { face: hit ? { eyes: "shock", brows: "up", mouth: "o", look: [-1, 0] } : { eyes: "smug", brows: "flat", mouth: "flat", look: [1, 0] }, tint: hit ? "#C89A70" : null, pose: mix(idle(t, 7), { r: hit ? UPA : HOLD, l: HIPS }) }),
      ROSE(c, [-0.3, 0, -1.55], { face: { eyes: "smug", brows: "smug", mouth: "smirk", glasses: true }, handL: H_MUGC, pose: mix(idle(t, 2), { l: HOLD, r: DOWN }) }),
      VINNIE(c, VP, { face: t < 0.2 ? CF : { eyes: "happy", brows: "up", mouth: "grin" }, tint: t < 0.2 ? PURPLE : null, pose: t < 0.2 ? choke(t) : mix(idle(t, 1), { l: UPA, r: UPA }) }),
      <Bite a={[a.px, a.py]} b={[b.px, b.py]} u={(t - 0.1) / 2.35} />]; },
    top: (t) => [<Boom x={160} y={230} text="POP!" s={pop(t, 0.02, 9)} col="#FFE45C" rot={-6} size={140} />, <Boom x={340} y={1420} text="SPLASH!" s={pop(t, 2.45, 9)} col="#C89A70" rot={5} size={100} w={620} />] },
  // 32.55 rule card: can cough -> let him cough; can't -> in & up
  { name: "M13", at: A.M13, scene: "diner", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => Card(t, [
      <Label x={110} y={620} w={860} size={50} text="CAN COUGH?" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-2} />, <Label x={110} y={760} w={860} size={50} text="LET HIM COUGH 👍" bg="#8FD06A" s={pop(t, 0.9, 9)} rot={1} />,
      <Label x={110} y={1000} w={860} size={50} text="CAN'T COUGH?" bg="#FFFFFF" s={pop(t, 1.88, 9)} rot={2} />, <Label x={110} y={1140} w={860} size={56} text="IN & UP ✊⬆" bg="#FFE45C" s={pop(t, 2.83, 9)} rot={-2} />], "WHAT TO DO") },
  // 36.05 «And the sheriff?» — coffee on his face
  { name: "M14", at: A.M14, scene: "diner", capY: 1720, p: C.M14, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [0.8, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => [SHERIFF(C.M14(t), SHP, { tint: "#C89A70", face: { eyes: "open", brows: "flat", mouth: "flat", look: [0, 0] }, pose: mix(idle(t, 7), { r: DOWN, l: DOWN }) })],
    top: (t) => [<Label x={290} y={420} w={500} size={54} text="THE SHERIFF" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={2} />] },
  // 36.86 he ordered the Triple Monster Burger
  { name: "M15", at: A.M15, scene: "diner", p: C.M15, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M15(t); return [SHERIFF(c, SHP, { face: { eyes: "happy", brows: "up", mouth: "grin", look: [-1, 0] }, pose: mix(idle(t, 7), { r: gesture(t, 3, ["point", "up", "point"]), l: HIPS }) }),
      WAITER(c, along(t, 0, 0.8, [1.0, 0, -0.8], [1.5, 0, -1.4]), { face: { eyes: "open", mouth: "grin", look: [1, 0] }, handR: BURGER(0.8), pose: mix(idle(t, 4), { r: HOLD, l: HIPS }) })]; },
    top: (t) => [<Label x={60} y={200} w={960} size={44} text="1× TRIPLE MONSTER BURGER" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={-2} />] },
  // 38.39 loop: first frame
  { name: "M16", at: A.M16, scene: "diner", capY: 1700, p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [VINNIE(C.M1(0), VP, { tint: PURPLE, face: CF, pose: choke(0) })],
    top: () => [<Label x={70} y={200} w={940} size={46} text="CHOKING — WHAT DO YOU DO?" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
