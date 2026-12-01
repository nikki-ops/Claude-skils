// «Платное враньё» — 35.9 s, Dipper. Three.js set: scenes3.js (office: meeting x≈0, open space x≈20, kiosk x≈40, cafe x≈50). Balance counters float above every head.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.boss = { body: "#3A3A4A", shade: "#26262E", hat: null, tie: "#D21E34" };
OUTFIT.misha = { body: "#8FD06A", shade: "#5FA048", hat: null };
OUTFIT.coll = { body: "#1E1E24", shade: "#101014", hat: null, tie: "#1E1E24" };
OUTFIT.sell = { body: "#F2C14E", shade: "#C8962A", hat: "cap" };
const EXTRA = [["#E86A7A", "#B84A5A", null], ["#6AB8EE", "#3A88C0", null], ["#B79AEA", "#8A6CC4", null], ["#F29A5A", "#C86A2A", null], ["#5ED5C6", "#3AA89A", null], ["#E8C0D0", "#C090A8", null]];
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
const CHEST = [[212, 440], [210, 470], [260, 470], [300, 460]], CHEER = [[212, 440], [140, 360], [130, 250], [150, 150]], GRAB = [[212, 440], [130, 400], [80, 330], [40, 300]];
const BALD = [P_("M180 150 C200 120 240 112 260 116", { stroke: { width: 8, color: "#FFFFFF", cap: "round" }, opacity: 0.6 }), P_("M140 210 C120 170 150 140 170 150 M460 210 C480 170 450 140 430 150", { stroke: { width: 16, color: "#5A4A3A", cap: "round" } })];
const HAIR_M = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const SHADES = [<rect x={190} y={205} width={100} height={50} radius={14} fill="#111111" />, <rect x={310} y={205} width={100} height={50} radius={14} fill="#111111" />, P_("M290 222 L310 222", { stroke: { width: 8, color: "#111111" } })];
const H_SIGN = (txt) => [<rect x={240} y={200} width={200} height={130} radius={10} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, <text x={240} y={232} width={200} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={48} color="#1E1418">{txt}</text>];
const H_WATCH = [P_(circ(300, 300, 36, 36), { fill: "#F2C14E", stroke: { width: 6, color: INK } }), P_(circ(300, 300, 24, 24), { fill: "#FFFFFF" }), P_("M300 300 L300 284 M300 300 L312 306", { stroke: { width: 4, color: INK } })];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || null} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const BORIS = MK("boss", 1.78, BALD, { eyes: "smug", brows: "smug", mouth: "smirk", stache: true });
const MISHA = MK("misha", 1.68, HAIR_M, { eyes: "open", brows: "up", mouth: "smirk", glasses: true });
const COLL = MK("coll", 2.0, SHADES, { eyes: "open", brows: "angry", mouth: "flat" });
const SELL = MK("sell", 1.68, [], { eyes: "open", brows: "flat", mouth: "flat" });
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.58 + (i % 3) * 0.08, i % 2 ? HAIR_M : [], { eyes: ["open", "smug", "open", "happy"][i % 4], brows: ["up", "flat", "angry", "up"][i % 4], mouth: ["flat", "smirk", "o", "grin"][i % 4], glasses: i % 3 === 2 }));
// balance badge above a character's head
const fmt = (v) => (v < 0 ? "−" : "") + Math.abs(Math.round(v)).toLocaleString("ru-RU").replace(/,/g, " ") + " ₽";
function BAL({ c, P, H = 1.7, v, hit = -1, t = 0, big = 1 }) { const st = stand(c, P[0], P[1] || 0, P[2], H), [x, y] = toS(st, 300, -60), s = Math.max(0.45, Math.min(1.3, st.s * 2.2)) * big;
  const neg = v < 0, fl = hit >= 0 && t > hit && t < hit + 0.5;
  return <frame x={x - 170} y={y - 70} width={340} height={70} layout="none" origin="bottom" animate={S(s * (fl ? 1.15 : 1))}>
    <rect x={6} y={8} width={340} height={64} radius={32} fill="#1E1418" /><rect x={0} y={0} width={340} height={64} radius={32} fill={neg ? "#FF5A4A" : fl ? "#FFE45C" : "#FFFFFF"} strokeColor="#1E1418" strokeWidth={6} />
    <text x={0} y={10} width={340} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={38} color={neg ? "#FFFFFF" : "#1E1418"}>{fmt(v)}</text></frame>; }
// flying "−100 ₽" from a head
function MINUS({ c, P, H = 1.7, t, t0, amt = 100 }) { if (t < t0 || t > t0 + 1.1) return null; const st = stand(c, P[0], P[1] || 0, P[2], H), [x, y] = toS(st, 300, -80), u = (t - t0) / 1.1;
  return <frame x={x - 220} y={y - 200 - u * 160} width={440} height={130} layout="none" origin="center" animate={S(pop(t, t0, 9) * 1.2, -6)}><text x={6} y={8} width={440} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={96} color="#1E1418" opacity={1 - u * 0.6}>−{amt} ₽</text><text x={0} y={0} width={440} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={96} color="#FF5A4A" strokeColor="#1E1418" strokeWidth={6} opacity={1 - u * 0.6}>−{amt} ₽</text></frame>; }
const Bubble = ({ x, y, text, s = 1, w = 560, rot = -3 }) => (s <= 0.01 ? null : <frame x={x} y={y} width={w} height={130} layout="none" origin="center" animate={S(s, rot)}>
  <rect x={8} y={10} width={w} height={110} radius={40} fill="#1E1418" /><rect x={0} y={0} width={w} height={110} radius={40} fill="#FFFFFF" strokeColor="#1E1418" strokeWidth={7} />{P_(`M${w * 0.3} 108 L${w * 0.25} 160 L${w * 0.4} 108 Z`, { fill: "#FFFFFF", stroke: { width: 6, color: "#1E1418", join: "round" } })}
  <text x={0} y={22} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={56} color="#1E1418">{text}</text></frame>);

const A = { M1: 0, M2: 3.96, M3: 6.23, M4: 8.01, M5: 9.08, M6: 10.8, M7: 13.16, M8: 18.84, M9: 20.75, M10: 23.0, M11: 25.52, M12: 28.06, M13: 30.14, M14: 31.43, M15: 35.88 };
export const T = 36.08;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const BOSSP = [-2.55, 0, -0.75], MISHAP = [17.4, 0, -1.15];
const MEET = (t, k = 0) => look([-1.0 + k * 0.15, 1.6, 2.5 - t * 0.06], [-1.95, 1.0, -1.4], 62);
const BOSSC = (t) => look([-0.9, 1.5, 0.9 - t * 0.05], [-2.6, 1.3, -0.9], 52);
const STAFF = [[-1.8, 0, -2.75], [-0.6, 0, -2.75], [0.6, 0, -2.75], [1.8, 0, -2.75], [2.9, 0, -1.2]];
export const C = {
  M1: (t) => ({ ...BOSSC(t), chair: 0, clock: 10 }), M2: (t) => ({ ...look([22.5, 1.9, 3.6 - t * 0.1], [18.8, 1.0, -1.6], 60) }),
  M3: (t) => ({ ...look([19.9, 1.55, 1.6 - t * 0.06], [18.6, 1.4, -1.6], 54) }), M4: (t) => ({ ...look([40.3, 1.5, 2.2 - t * 0.05], [40.0, 1.3, -2.5], 54) }),
  M5: (t) => ({ ...look([50, 1.4, 2.6 - t * 0.06], [50, 0.9, -1.4], 60) }), M6: (t) => ({ ...MEET(t), chair: 0, clock: 10 }),
  M7: (t) => ({ ...BOSSC(t * 0.3), chair: 0, clock: 11 }), M8: (t) => ({ ...MEET(t, 1), chair: 0, clock: 13 }),
  M9: (t) => ({ ...MEET(t), chair: 0, clock: 13 }), M10: (t) => ({ ...MEET(t, 1), chair: t > 2.2 ? 1 : 0, clock: 13 }),
  M11: (t) => ({ ...look([18.6, 1.45, 1.2 - t * 0.05], [17.4, 1.2, -1.3], 52) }), M12: (t) => ({ ...look([20.5, 1.8, 3.2 - t * 0.08], [18.0, 1.4, -1.4], 58) }),
  M13: (t) => ({ ...MEET(t), chair: 0, clock: 14 }), M14: (t) => ({ ...MEET(t, 1), chair: 0, clock: 14 }),
};
const staff = (c, t, mood = 0, vals = [4200, 3100, 5600, 2800, 3900]) => STAFF.map((p, i) => [EXT[i](c, p, { flip: p[0] > 2.5, face: mood === 2 ? { eyes: "happy", brows: "up", mouth: "grin" } : mood === 1 ? { eyes: "shock", brows: "up", mouth: "o", look: [-1, 0] } : { look: [-1, 0] }, pose: mood === 2 ? mix(jump(((t * 1.6 + i * 0.27) % 1)), { r: CHEER, l: CHEER }) : mix(idle(t, i), { r: i % 2 ? HOLD : DOWN, l: DOWN }) }), <BAL c={c} P={p} H={1.62} v={vals[i]} />]).flat();

export const SHOTS = [
  // 0.00 hook: «Премии будут!» → −100 ₽
  { name: "M1", at: A.M1, scene: "office", capY: 1700, p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [3.9, 1.06]], t), x: t > 1.89 && t < 2.2 ? Math.sin(t * 80) * 8 : 0, y: 0 }),
    mid: (t) => { const c = C.M1(t); return [BORIS(c, BOSSP, { face: { eyes: "smug", brows: "smug", mouth: t < 1.9 ? "talk" : "smirk", talk: [[0, 1.9]], stache: true, look: [1, 0] }, pose: mix(idle(t, 1), { r: gesture(t, 1, ["up", "point", "up"]), l: HIPS }) }), <BAL c={c} P={BOSSP} H={1.78} v={t < 1.89 ? 50000 : 49900} hit={1.89} t={t} big={1.2} />, <MINUS c={c} P={BOSSP} H={1.78} t={t} t0={1.89} />]; },
    top: (t) => [<Label x={60} y={180} w={960} size={44} text="СОВРАЛ — МИНУС 100 ₽" bg="#FFE45C" s={1} rot={-3} />, <Bubble x={420} y={560} text="ПРЕМИИ БУДУТ!" s={t < 1.89 ? pop(t, 0.05, 9) : 0} w={600} />] },
  // 3.96 every lie costs money — open space with counters
  { name: "M2", at: A.M2, scene: "office", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M2(t), P = [[15.6, 0, -1.6], [18.0, 0, -1.6], [20.4, 0, -1.6], [16.8, 0, 0.4], [19.2, 0, 0.4]]; return P.map((p, i) => [EXT[i](c, p, { face: { look: [i % 2 ? -1 : 1, 0] }, pose: mix(idle(t, i), { r: gesture(t, i, ["hip", "wave", "point"]), l: DOWN }) }), <BAL c={c} P={p} H={1.62} v={[3200, 870, 15400, 640, 2100][i]} hit={i === 1 ? 1.0 : -1} t={t} />]).flat().concat([<MINUS c={c} P={P[1]} H={1.62} t={t} t0={1.0} />]); },
    top: (t) => [<Label x={150} y={200} w={780} size={56} text="1 ЛОЖЬ = −100 ₽" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 6.23 a balance above every head (close)
  { name: "M3", at: A.M3, scene: "office", p: C.M3, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M3(t), a = [17.9, 0, -1.0], b = [19.3, 0, -1.1]; return [EXT[2](c, a, { face: { eyes: "open", brows: "up", mouth: "o", look: [0, -1] }, pose: mix(idle(t, 2), { r: SHOW, l: DOWN }) }), EXT[4](c, b, { flip: true, face: { eyes: "smug", brows: "flat", mouth: "smirk", look: [0, -1] }, pose: mix(idle(t, 4), { r: DOWN, l: HIPS }) }), <BAL c={c} P={a} H={1.62} v={15400} />, <BAL c={c} P={b} H={1.62} v={2100} />]; },
    top: (t) => [<Label x={290} y={200} w={500} size={64} text="БАЛАНС" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />] },
  // 8.01 sellers are silent: price on a sign
  { name: "M4", at: A.M4, scene: "office", p: C.M4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t), s = [40.3, 0, -2.75], b = [39.0, 0, -0.9]; return [SELL(c, s, { face: { eyes: "open", brows: "flat", mouth: "flat" }, pose: mix(idle(t, 1), { r: HOLD, l: HOLD }) }), EXT[0](c, b, { face: { look: [1, -0.5] }, pose: mix(idle(t, 3), { r: HOLD, l: DOWN }) }), <BAL c={c} P={s} H={1.68} v={7800} />]; },
    top: (t) => [<Label x={190} y={200} w={700} size={56} text="ПРОДАВЦЫ МОЛЧАТ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-2} />, <Label x={420} y={620} w={240} size={70} text="99 ₽" bg="#FFFFFF" s={pop(t, 0.3, 9)} rot={4} />, <Boom x={360} y={1430} text="🤐" s={pop(t, 0.3, 9)} col="#FFFFFF" rot={0} size={120} w={360} />] },
  // 9.08 dates last ten seconds
  { name: "M5", at: A.M5, scene: "office", p: C.M5, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M5(t), up = t > 1.2; return [EXT[1](c, [48.95, 0, -1.4], { sit: !up, face: up ? { eyes: "open", brows: "up", mouth: "o" } : { eyes: "happy", mouth: "grin", look: [1, 0] }, pose: up ? walk(t, 1.2, 0.8) : null }), EXT[5](c, [51.05, 0, -1.4], { flip: true, sit: !up, face: up ? { eyes: "squint", brows: "angry", mouth: "flat" } : { eyes: "happy", mouth: "smirk", look: [-1, 0] }, pose: up ? walk(t, 1.2, 0.8) : null })]; },
    top: (t) => [<Label x={210} y={200} w={660} size={56} text="СВИДАНИЕ" bg="#B84A6A" fg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Label x={330} y={1560} w={420} size={84} text={"0:" + String(Math.max(0, 10 - Math.floor(t * 6))).padStart(2, "0")} bg="#FFE45C" s={1} rot={2} />] },
  // 10.80 Boris Palych lied all his life
  { name: "M6", at: A.M6, scene: "office", p: C.M6, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M6(t); return [...staff(c, t), BORIS(c, BOSSP, { face: { eyes: "smug", brows: "smug", mouth: "smirk", stache: true, look: [1, 0] }, pose: mix(idle(t, 1), { r: HIPS, l: HIPS }) }), <BAL c={c} P={BOSSP} H={1.78} v={49900} big={1.1} />]; },
    top: (t) => [<Label x={190} y={200} w={700} size={58} text="БОРИС ПАЛЫЧ" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 13.16 three lies, three hits
  { name: "M7", at: A.M7, scene: "office", capY: 1700, p: C.M7, enter: "cut", cam: (t) => ({ s: key([[0, 1.02], [5.6, 1.1]], t), x: [0.88, 2.78, 4.72].some((k) => t > k && t < k + 0.25) ? Math.sin(t * 80) * 8 : 0, y: 0 }),
    mid: (t) => { const c = C.M7(t), v = 49900 - (t > 0.88 ? 100 : 0) - (t > 2.78 ? 100 : 0) - (t > 4.72 ? 200 : 0); return [BORIS(c, BOSSP, { face: { eyes: "smug", brows: "smug", mouth: "talk", talk: [[0, 0.8], [1.56, 2.7], [3.56, 4.7]], stache: true, look: [1, 0], sweat: t > 3 }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, CHEST], [0.8, SHOW], [1.6, CHEST]]), l: HIPS }) }),
      <BAL c={c} P={BOSSP} H={1.78} v={v} hit={t > 4.72 ? 4.72 : t > 2.78 ? 2.78 : 0.88} t={t} big={1.2} />, <MINUS c={c} P={BOSSP} H={1.78} t={t} t0={0.88} />, <MINUS c={c} P={BOSSP} H={1.78} t={t} t0={2.78} />, <MINUS c={c} P={BOSSP} H={1.78} t={t} t0={4.72} amt={200} />]; },
    top: (t) => [<Bubble x={420} y={560} text={t < 1.56 ? "Я ВАС ЦЕНЮ" : t < 3.56 ? "ОТПУСК СОГЛАСУЮ" : "ЗАРПЛАТУ ПОДНИМЕМ"} s={t < 0.88 || (t > 1.56 && t < 2.78) || (t > 3.56 && t < 4.72) ? 1 : 0} w={620} />] },
  // 18.84 by lunch his balance went negative
  { name: "M8", at: A.M8, scene: "office", p: C.M8, enter: "whip", cam: (t) => ({ s: 1.0, x: t > 1.2 ? Math.sin(t * 60) * 4 : 0, y: 0 }),
    mid: (t) => { const c = C.M8(t), v = key([[0, 49500], [1.6, -84300]], t); return [...staff(c, t, 1), BORIS(c, BOSSP, { tint: v < 0 ? "#E89090" : null, face: { eyes: "shock", brows: "up", mouth: "o", sweat: true, stache: true }, pose: mix(idle(t * 2, 1), { r: UPA, l: UPA }) }), <BAL c={c} P={BOSSP} H={1.78} v={v} big={1.3} />]; },
    top: (t) => [<Label x={290} y={200} w={500} size={60} text="13:00" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />, <Boom x={170} y={1420} text="В МИНУСЕ!" s={pop(t, 1.6, 9)} col="#FF5A4A" rot={4} size={100} w={740} />] },
  // 20.75 the bank sends collectors straight to the meeting
  { name: "M9", at: A.M9, scene: "office", p: C.M9, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M9(t), a = along(t, 0, 1.4, [6.2, 0, 1.4], [-1.2, 0, 0.2]), b = along(t, 0.2, 1.6, [6.8, 0, 0.6], [-1.6, 0, -0.5]); return [...staff(c, t, 1), BORIS(c, BOSSP, { tint: "#E89090", face: { eyes: "shock", brows: "up", mouth: "o", sweat: true, stache: true, look: [1, 0] }, pose: mix(crouch(0.3), { r: UPA, l: UPA }) }), <BAL c={c} P={BOSSP} H={1.78} v={-84300} big={1.1} />,
      COLL(c, b, { flip: true, face: { eyes: "open", brows: "angry", mouth: "flat" }, pose: b[3] ? walk(t, 1.2, 0.8) : mix(idle(t, 5), { r: HIPS, l: HIPS }) }), COLL(c, a, { flip: true, face: { eyes: "open", brows: "angry", mouth: "flat" }, pose: a[3] ? walk(t, 1.2, 0.8) : mix(idle(t, 6), { r: HIPS, l: HIPS }) })]; },
    top: (t) => [<Label x={230} y={200} w={620} size={58} text="КОЛЛЕКТОРЫ" bg="#1E1E24" fg="#FFFFFF" s={pop(t, 0.3, 9)} rot={-3} />] },
  // 23.00 they take his watch, his car and his chair
  { name: "M10", at: A.M10, scene: "office", p: C.M10, enter: "cut", cam: () => ({ s: 1.02, x: 0, y: 0 }),
    mid: (t) => { const c = C.M10(t), chairGone = t > 2.2; return [...staff(c, t, 1), BORIS(c, chairGone ? [-2.55, 0, -0.75] : BOSSP, { tint: "#E89090", face: { eyes: "open", brows: "sad", mouth: "flat", sweat: true, stache: true }, handR: t < 0.6 ? H_WATCH : [], pose: chairGone ? mix(crouch(0.7), { r: DOWN, l: DOWN, lean: 8 }) : mix(idle(t, 1), { r: t < 0.6 ? SHOW : DOWN, l: DOWN }) }),
      COLL(c, [-1.6, 0, -0.5], { flip: true, handR: t > 0.6 ? H_WATCH : [], pose: mix(idle(t, 5), { r: t > 0.6 ? SHOW : GRAB, l: HIPS }) }), COLL(c, chairGone ? along(t, 2.2, 3.0, [-1.2, 0, 0.2], [5.5, 0, 1.2]) : [-1.2, 0, 0.2], { flip: !chairGone, handR: [], pose: mix(chairGone ? walk(t, 1.2, 0.8) : idle(t, 6), { r: t > 1.2 ? SHOW : HIPS, l: chairGone ? [[212, 440], [160, 520], [200, 600], [260, 620]] : HIPS }) })]; },
    top: (t) => [<Label x={110} y={200} w={280} size={50} text="ЧАСЫ" bg="#FFFFFF" s={pop(t, 0.6, 9)} rot={-4} />, <Label x={400} y={200} w={300} size={50} text="МАШИНА" bg="#FFFFFF" s={pop(t, 1.25, 9)} rot={3} />, <Label x={710} y={200} w={280} size={50} text="КРЕСЛО" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 2.2, 9)} rot={-3} />] },
  // 25.52 intern Misha never lied
  { name: "M11", at: A.M11, scene: "office", p: C.M11, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M11(t); return [MISHA(c, MISHAP, { face: { eyes: "open", brows: "up", mouth: "smirk", glasses: true, look: [1, 0] }, pose: mix(idle(t, 2), { r: armLoop(t, [[0, HOLD], [0.2, [[212, 440], [180, 520], [240, 540], [300, 520]]], [0.4, HOLD]]), l: HOLD }) }), <BAL c={c} P={MISHAP} H={1.68} v={key([[0, 120000], [2.5, 980000]], t)} big={1.2} />]; },
    top: (t) => [<Label x={190} y={200} w={700} size={56} text="СТАЖЁР МИША" bg="#8FD06A" s={pop(t, 0.2, 9)} rot={-3} />, <Label x={230} y={1560} w={620} size={48} text="0 РАЗ СОВРАЛ" bg="#FFFFFF" s={pop(t, 1.6, 9)} rot={2} />] },
  // 28.06 the biggest balance in the office
  { name: "M12", at: A.M12, scene: "office", p: C.M12, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M12(t), P = [[15.6, 0, -1.6], [20.4, 0, -1.6], [16.4, 0, 0.3]]; return [...P.map((p, i) => [EXT[i + 2](c, p, { face: { eyes: "shock", brows: "up", mouth: "o", look: [p[0] < 17.4 ? 1 : -1, 0] }, pose: mix(idle(t, i), { r: DOWN, l: DOWN }) }), <BAL c={c} P={p} H={1.62} v={[3200, 15400, 640][i]} />]).flat(),
      MISHA(c, MISHAP, { face: { eyes: "smug", brows: "up", mouth: "smirk", glasses: true }, pose: mix(idle(t, 2), { r: HIPS, l: HIPS }) }), <BAL c={c} P={MISHAP} H={1.68} v={980000} big={1.6} />]; },
    top: (t) => [<Label x={150} y={200} w={780} size={50} text="САМЫЙ БОЛЬШОЙ" bg="#FFE45C" s={pop(t, 0.4, 9)} rot={-3} />] },
  // 30.14 the chair goes to Misha
  { name: "M13", at: A.M13, scene: "office", p: C.M13, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M13(t); return [...staff(c, t, 0), MISHA(c, BOSSP, { sit: true, face: { eyes: "happy", brows: "up", mouth: "grin", glasses: true, look: [1, 0] }, pose: { l: HOLD, r: HOLD } }), <BAL c={c} P={BOSSP} H={1.68} v={980000} big={1.1} />]; },
    top: (t) => [<Label x={170} y={200} w={740} size={56} text="КРЕСЛО — МИШЕ" bg="#8FD06A" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 31.43 first order: «Премии будут» — nothing is deducted
  { name: "M14", at: A.M14, scene: "office", p: C.M14, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M14(t); return [...staff(c, t, t > 3.0 ? 2 : 0, t > 3.0 ? [14200, 13100, 15600, 12800, 13900] : undefined), MISHA(c, BOSSP, { face: { eyes: "smug", brows: "up", mouth: t < 2.3 ? "talk" : "grin", talk: [[1.6, 2.3]], glasses: true, look: [1, 0] }, pose: mix(idle(t, 2), { r: t > 1.6 ? SHOW : HOLD, l: HIPS }) }), <BAL c={c} P={BOSSP} H={1.68} v={980000 - (t > 3.0 ? 50000 : 0)} big={1.1} />]; },
    top: (t) => [<Bubble x={420} y={560} text="ПРЕМИИ БУДУТ!" s={t > 1.6 && t < 3.0 ? 1 : 0} w={600} />, <Label x={340} y={1560} w={400} size={84} text="−0 ₽" bg="#8FD06A" s={pop(t, 2.63, 9)} rot={-3} />] },
  // 35.88 loop: first frame
  { name: "M15", at: A.M15, scene: "office", capY: 1700, p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [BORIS(c, BOSSP, { face: { eyes: "smug", brows: "smug", mouth: "talk", stache: true, look: [1, 0] }, pose: mix(idle(0, 1), { r: UPA, l: HIPS }) }), <BAL c={c} P={BOSSP} H={1.78} v={50000} big={1.2} />]; },
    top: () => [<Label x={60} y={180} w={960} size={44} text="СОВРАЛ — МИНУС 100 ₽" bg="#FFE45C" s={1} rot={-3} />, <Bubble x={420} y={560} text="ПРЕМИИ БУДУТ!" s={1} w={600} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
