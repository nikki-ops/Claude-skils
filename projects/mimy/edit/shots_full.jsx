// «Мимы» — 31.9 s, Dipper. Three.js set: scenes3.js (street). Easter eggs: the first-frame mime is the chief cop (moustache + toothpick); a tiny hidden mime in every 3D shot.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.cop = { body: "#3A5A8A", shade: "#2A4268", hat: null, tie: "#1E2A40" };
OUTFIT.mime = { body: "#FFFFFF", shade: "#D8D8D8", hat: null };
OUTFIT.mayor = { body: "#2A2A34", shade: "#18181E", hat: null, tie: "#D21E34" };
OUTFIT.drv = { body: "#E8503A", shade: "#B8382A", hat: null };
OUTFIT.drv2 = { body: "#F2C14E", shade: "#C8962A", hat: null };
const EXTRA = [["#E86A7A", "#B84A5A", "beret"], ["#8FD06A", "#5A9A3A", "visor"], ["#B79AEA", "#8A6CC4", null], ["#6AB8EE", "#3A88C0", "straw"], ["#F29A5A", "#C86A2A", null], ["#9AA0A8", "#6A7078", "cap"], ["#E8C0D0", "#C090A8", null], ["#5ED5C6", "#3AA89A", "bowler"]];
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
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]], FIST = [[212, 440], [140, 380], [130, 300], [160, 250]];
const BOXL = [[212, 440], [130, 420], [90, 330], [100, 240]], CLAP = [[212, 440], [170, 470], [230, 430], [292, 410]], SHRUG = [[212, 440], [130, 470], [90, 420], [60, 380]];
const COPCAP = [P_("M140 120 C140 40 460 40 460 120 Z", { fill: "#2A4268", stroke: { width: 8, color: INK } }), P_("M130 120 L470 120 L490 145 L110 145 Z", { fill: "#1E2A40", stroke: { width: 7, color: INK } }), P_(circ(300, 82, 22, 20), { fill: "#F2C14E", stroke: { width: 5, color: INK } })];
const PICK = [P_("M318 300 L392 278", { stroke: { width: 9, color: "#C8A060", cap: "round" } })];
const STRIPES = [...[0, 1, 2, 3, 4].map((i) => P_(`M172 ${470 + i * 44} L428 ${470 + i * 44}`, { stroke: { width: 18, color: "#1E1418" } })), P_("M230 430 L215 690 M370 430 L385 690", { stroke: { width: 14, color: "#D21E34" } })];
const BERET = [P_("M150 110 C140 30 440 20 460 100 C400 125 200 125 150 110 Z", { fill: "#1E1418", stroke: { width: 8, color: INK } }), P_("M300 30 L305 0", { stroke: { width: 10, color: "#1E1418", cap: "round" } })];
const TEAR = [P_("M215 245 C205 265 225 265 215 245 Z", { fill: "#1E1418" }), P_("M248 285 L352 285", { stroke: { width: 0, color: "#fff" } })];
const SASH = [P_("M190 430 L410 690", { stroke: { width: 28, color: "#F2C14E" } }), P_("M200 448 L420 708", { stroke: { width: 10, color: "#2F5FA8" } }), P_("M180 412 L400 672", { stroke: { width: 8, color: "#D21E34" } })];
const HAIR_M = [P_("M160 120 C170 50 430 40 440 120 C380 90 220 90 160 120 Z", { fill: "#8A8A90", stroke: { width: 8, color: INK } })];
const HAIR_D = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const BUN = [P_("M150 150 C140 30 460 30 450 150 C420 100 180 100 150 150 Z", { fill: "#B8602A", stroke: { width: 8, color: INK } }), P_(circ(300, 20, 60, 50), { fill: "#B8602A", stroke: { width: 8, color: INK } })];
const H_CASH = [<rect x={260} y={262} width={110} height={60} radius={6} fill="#8FD06A" strokeColor={INK} strokeWidth={6} />, P_(circ(315, 292, 14, 14), { stroke: { width: 5, color: "#3A7A2A" } })];
const H_BOOK = [<rect x={262} y={250} width={90} height={110} radius={8} fill="#F4F4F0" strokeColor={INK} strokeWidth={6} />, P_("M276 280 L338 280 M276 300 L338 300 M276 320 L320 320", { stroke: { width: 5, color: "#9AA0A8" } })];
const WHITE = "#F7F6F2";
const MK = (o, H, hold, base, tint = null) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H * (opt.k || 1));
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} tint={opt.tint || tint} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const COP = MK("cop", 1.82, [...COPCAP, ...PICK], { eyes: "smug", brows: "angry", mouth: "grin", stache: true });
const MIME = MK("mime", 1.7, (o) => [...STRIPES, ...BERET, ...TEAR, ...(o.chief ? PICK : [])], { eyes: "open", brows: "up", mouth: "o" }, WHITE);
const MAYOR = MK("mayor", 1.78, [...SASH, ...HAIR_M], { eyes: "smug", brows: "flat", mouth: "smirk", glasses: true });
const DRV = MK("drv", 1.75, HAIR_D, { eyes: "squint", brows: "angry", mouth: "teeth" });
const DRV2 = MK("drv2", 1.62, BUN, { eyes: "open", brows: "angry", mouth: "teeth" });
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.55 + (i % 3) * 0.1, [], { eyes: ["happy", "open", "squint", "happy"][i % 4], brows: ["up", "angry", "up", "flat"][i % 4], mouth: ["grin", "o", "teeth", "grin"][i % 4], glasses: i % 3 === 1, stache: i % 4 === 3 }));
const angry = (t, s = 0) => mix(idle(t, s), { r: armLoop(t + s, [[0, FIST], [0.25, REACH], [0.5, FIST]]), l: armLoop(t + s + 0.12, [[0, FIST], [0.25, HIPS], [0.5, FIST]]), lean: Math.sin(t * 10) * 4, bob: Math.abs(Math.sin(t * 10)) * -10 });
const mimic = (t, s = 0) => { const p = angry(t - 0.15, s); return { ...p, lean: p.lean * 2.2, bob: p.bob * 1.6 }; };
const clapping = (t, s = 0) => mix(idle(t, s), { r: armLoop(t + s * 0.1, [[0, CLAP], [0.12, HOLD], [0.24, CLAP]]), l: armLoop(t + s * 0.1, [[0, CLAP], [0.12, HOLD], [0.24, CLAP]]), bob: Math.abs(Math.sin(t * 12 + s)) * -8 });
const booing = (t, s = 0) => mix(idle(t, s), { r: armLoop(t + s * 0.1, [[0, [[212, 440], [150, 400], [210, 330], [270, 300]]], [0.3, [[212, 440], [150, 410], [200, 340], [262, 312]]], [0.6, [[212, 440], [150, 400], [210, 330], [270, 300]]]]), l: armLoop(t, [[0, REACH], [0.3, FIST], [0.6, REACH]]) });
const MF = { eyes: "squint", brows: "angry", mouth: "teeth" };

const A = { M1: 0, M2: 3.52, M3: 6.34, M4: 9.19, M5: 10.51, M6: 13.45, M7: 14.87, M8: 17.19, M9: 19.59, M10: 22.69, M11: 25.37, M12: 28.8, M13: 31.87 };
export const T = 32.07;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const HOOK = (t) => look([6.1, 1.45, 7.6 - t * 0.12], [6.0, 1.2, 2.6], 50);
export const C = {
  M1: (t) => ({ ...HOOK(t), light: 0, c1: [3.0, 1.4, 0] }),
  M2: (t) => ({ ...look([1.5, 1.5, 8.5 - t * 0.1], [2.5, 1.1, 2.0], 52), light: 0, c1: [3.0, 1.4, 0], c2: t > 1.4 ? [lerp(-30, 40, cl((t - 1.4) / 1.3)), -2.2, 0] : null }),
  M3: (t) => ({ ...look([-3.6, 1.5, 0.9 + t * 0.08], [-4.4, 1.25, 5.2], 56), light: 0 }),
  M4: (t) => ({ ...look([7.2, 1.4, 7.2 - t * 0.1], [6.8, 1.35, 4.6], 48), light: 0 }),
  M5: (t) => ({ ...look([8.6, 1.5, 9.2 - t * 0.05], [8.4, 1.1, 2.4], 56), light: 0, c1: [lerp(-6, 9.5, cl(t / 0.9)), 1.4, 0] }),
  M6: (t) => ({ ...look([8.0, 2.4, 13.5 - t * 0.2], [8.0, 1.0, 3.5], 58), light: 0, c1: [9.5, 1.4, 0] }),
  M7: (t) => ({ ...look([8.6, 2.0, 13.0 - t * 0.1], [8.8, 1.1, 4.0], 52), light: 0, c1: [9.5, 1.4, 0] }),
  M9: (t) => ({ ...look([0, 7.5 - t * 0.6, 20 - t * 0.8], [0, 0.6, -1.0], 55), light: 1, notraffic: 1 }),
  M11: (t) => ({ ...look([-3.6, 1.5, 1.1 + t * 0.06], [-4.4, 1.3, 5.2], 54), light: 1 }),
  M12: (t) => ({ ...look([6.3, 0.95, 5.8 - t * 0.12], [6.4, 1.25, 2.9], 46), light: 1, c1: [3.0, 1.4, 0] }),
};
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />,
  ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];
// easter egg: a tiny mime hidden somewhere in every 3D shot
const HID = (c, P, t, k = 0.7) => MIME(c, P, { k, face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: mix(idle(t, 9), { r: armLoop(t, [[0, BOXL], [0.5, UPA], [1, BOXL]]), l: BOXL }) });
// background pedestrians walking on both sidewalks (skipped if behind the camera)
const PEDS = (c, t) => [[-1, -6.6, 0], [1, -7.4, 1], [-1, -7.0, 2], [1, -6.4, 3], [-1, 6.8, 4], [1, 8.2, 5], [-1, 7.6, 6]].map(([d, z, i]) => {
  if (z > 0 && c.cz > 9) return null; const x = ((((t * 1.3 * d + i * 9.7) % 60) + 60) % 60) - 30; const p = proj(c, x, 0.18, z); if (p.z < 1.5 || p.px < -300 || p.px > 1380) return null;
  return EXT[i % EXT.length](c, [x, 0.18, z], { flip: d < 0, face: { eyes: "open", mouth: "flat", look: [d, 0] }, pose: mix(walk(t + i, 1.1, 0.8), { r: i % 3 === 0 ? HOLD : undefined }) }); }).filter(Boolean).sort((a, b) => 0);
const CROWD = [[3.2, 0, 6.3], [4.3, 0, 7.4], [5.3, 0, 6.6], [6.4, 0, 7.6], [7.6, 0, 6.8], [8.7, 0, 7.8], [10.6, 0, 6.6], [11.8, 0, 7.6], [12.9, 0, 6.5]];

export const SHOTS = [
  // 0.00 hook: a mime (moustache + toothpick = the chief cop!) mocks a yelling driver at the zebra
  { name: "M1", at: A.M1, scene: "street", capY: 1700, p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [3.5, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M1(t); return [...PEDS(c, t), HID(c, [14.5, 0.18, -7.5], t), DRV(c, [5.2, 0, 3.0], { face: { ...MF, talk: [[0, 3.5]], mouth: "talk" }, pose: angry(t) }), MIME(c, [6.9, 0, 3.2], { chief: true, flip: true, face: { ...MF, stache: true }, pose: mimic(t) })]; },
    top: (t) => [<Label x={60} y={200} w={980} size={36} text="МЭР УВОЛИЛ ГАИШНИКОВ — НАНЯЛ МИМОВ" bg="#FFE45C" s={1} rot={-3} />] },
  // 3.52 the cops took bribes, drivers did what they wanted
  { name: "M2", at: A.M2, scene: "street", p: C.M2, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M2(t); return [...PEDS(c, t), HID(c, [-3.5, 3.52, -9.5], t, 0.8), DRV(c, [2.4, 0, 3.0], { flip: true, face: { eyes: "open", brows: "flat", mouth: "flat", look: [-1, 0] }, handR: t < 1.0 ? H_CASH : [], pose: mix(idle(t, 1), { r: armSeq(t, [[0, HOLD], [0.6, REACH]]), l: HIPS }) }),
      COP(c, [1.2, 0, 3.4], { face: { eyes: "smug", brows: "smug", mouth: "grin", stache: true, look: [1, 0] }, handR: t > 1.0 ? H_CASH : [], pose: mix(idle(t, 2), { r: armSeq(t, [[0.6, HOLD], [1.0, REACH], [1.5, [[212, 440], [170, 420], [220, 350], [280, 330]]]]), l: HIPS }) })]; },
    top: (t) => [<Label x={300} y={200} w={480} size={60} text="ВЗЯТКА" bg="#8FD06A" s={pop(t, 0.6, 9)} rot={-3} />, <Boom x={180} y={1450} text="ВЖУХ!" s={pop(t, 1.7, 9)} col="#FFFFFF" rot={5} size={110} />] },
  // 6.34 «Мимы? Тебя засмеют!» — the chief cop laughs at the mayor
  { name: "M3", at: A.M3, scene: "street", p: C.M3, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [2.8, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M3(t); return [...PEDS(c, t), HID(c, [-8.4, 0.18, 8.6], t, 0.75), MAYOR(c, [-5.3, 0, 5.0], { face: { eyes: "smug", brows: "flat", mouth: "smirk", glasses: true, look: [1, 0] }, pose: mix(idle(t, 3), { r: HOLD, l: HIPS }) }),
      COP(c, [-3.6, 0, 5.1], { flip: true, face: t < 1.6 ? { eyes: "open", brows: "up", mouth: "talk", talk: [[0, 1.6]], stache: true, look: [-1, 0] } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: t < 1.6 ? mix(idle(t, 2), { r: gesture(t, 1, ["point", "up", "point"]), l: HIPS }) : laughPose(t, 2) })]; },
    top: (t) => [<Boom x={150} y={220} text="МИМЫ?!" s={pop(t, 0.05, 9)} col="#FFFFFF" rot={-5} size={110} w={780} />, <Boom x={150} y={1420} text="ХА-ХА-ХА!" s={pop(t, 1.78, 9)} col="#FFE45C" rot={4} size={110} w={780} />] },
  // 9.19 but mimes didn't fine anybody
  { name: "M4", at: A.M4, scene: "street", capY: 1700, p: C.M4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t); return [MIME(c, [6.8, 0, 3.2], { face: { eyes: "happy", brows: "up", mouth: "grin" }, handR: t < 0.6 ? H_BOOK : [], pose: mix(idle(t, 4), { r: t < 0.6 ? HOLD : SHRUG, l: t < 0.6 ? HIPS : SHRUG }) })]; },
    top: (t) => [<Label x={170} y={220} w={740} size={56} text="НИКАКИХ ШТРАФОВ" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-2} />, t > 0.6 ? <Boom x={150} y={430} text="ХРЯСЬ" s={pop(t, 0.6, 9)} col="#FF6A5A" rot={6} size={90} w={780} /> : null] },
  // 10.51 a car runs the red — the mime walks next to the driver copying him
  { name: "M5", at: A.M5, scene: "street", p: C.M5, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M5(t); if (t < 1.0) return [...PEDS(c, t), HID(c, [3.0, 3.52, -9.5], t, 0.8)]; const w = along(t, 1.0, 2.9, [10.5, 0, 3.0], [8.0, 0, 3.0]), m = along(t, 1.0, 2.9, [11.6, 0, 3.4], [9.1, 0, 3.4]);
      return [...PEDS(c, t), HID(c, [3.0, 3.52, -9.5], t, 0.8), DRV(c, w, { flip: true, face: { ...MF, look: [-1, 0] }, pose: w[3] ? mix(walk(t, 1.6, 0.9), { r: FIST }) : angry(t) }), MIME(c, m, { flip: true, face: { ...MF }, pose: m[3] ? mix(walk(t, 1.6, 1.3), { r: FIST, lean: 12 }) : mimic(t) })]; },
    top: (t) => [<Label x={290} y={200} w={500} size={60} text="НА КРАСНЫЙ" bg="#FF5A4A" fg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />] },
  // 13.45 in front of the whole street
  { name: "M6", at: A.M6, scene: "street", p: C.M6, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M6(t); return [...PEDS(c, t), HID(c, [15.5, 0.18, -6.8], t, 0.8), DRV(c, [8.0, 0, 3.0], { face: MF, pose: angry(t) }), MIME(c, [9.2, 0, 3.4], { flip: true, face: MF, pose: mimic(t) }),
      ...CROWD.map((p, i) => EXT[i % EXT.length](c, p, { flip: p[0] > 8.6, face: { eyes: "happy", mouth: "grin", look: [p[0] > 8.6 ? -1 : 1, 0.5] }, pose: mix(idle(t, i), { r: i % 2 ? [[212, 440], [130, 440], [70, 420], [10, 400]] : HIPS, l: HIPS }) }))]; },
    top: (t) => [<Label x={150} y={200} w={780} size={50} text="НА ГЛАЗАХ У ВСЕХ" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-2} />] },
  // 14.87 people clap the mimes and boo the drivers
  { name: "M7", at: A.M7, scene: "street", p: C.M7, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.sin(t * 40) * 3, y: 0 }),
    mid: (t) => { const c = C.M7(t); const crowd = [[6.5, 0, 6.6], [7.1, 0, 7.8], [10.3, 0, 6.4], [10.8, 0, 7.6], [5.9, 0, 8.4], [11.4, 0, 7.0]].map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]);
      return [...PEDS(c, t), HID(c, [13.5, 3.52, -9.5], t, 0.8), DRV(c, [8.0, 0, 3.0], { tint: "#E89090", face: { eyes: "open", brows: "up", mouth: "flat", sweat: true }, pose: mix(crouch(0.35), { r: DOWN, l: DOWN, lean: 6 }) }), MIME(c, [9.2, 0, 3.4], { flip: true, face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: mix(idle(t, 5), { r: UPA, l: [[212, 440], [150, 470], [100, 520], [60, 560]] }) }),
        ...crowd.map(([p, i]) => EXT[(i + 3) % EXT.length](c, p, { flip: p[0] > 9, face: i % 2 ? { eyes: "happy", mouth: "grin" } : { eyes: "squint", brows: "angry", mouth: "o" }, pose: i % 2 ? clapping(t, i) : booing(t, i) }))]; },
    top: (t) => [<Boom x={150} y={200} text="👏 БРАВО!" s={pop(t, 0.2, 9)} col="#8FD06A" rot={-4} size={100} w={780} />, <Boom x={200} y={1430} text="БУУУУ!" s={pop(t, 0.95, 9)} col="#FF5A4A" rot={5} size={110} w={700} />] },
  // 17.19 card: a fine can be bought off — shame can't
  { name: "M8", at: A.M8, scene: "street", p: C.M1, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => Card([
      <frame x={140} y={560} width={800} height={340} layout="none"><rect x={0} y={0} width={800} height={340} radius={30} fill="#123A60" strokeColor="#9FE4FF" strokeWidth={6} />
        <rect x={60} y={90} width={170} height={100} radius={10} fill="#8FD06A" strokeColor="#9FE4FF" strokeWidth={6} /><text x={270} y={100} width={520} fontFamily="Montserrat" fontWeight={800} fontSize={66} color="#FFFFFF">ШТРАФ</text>
        <text x={270} y={190} width={520} fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#8FD06A">{t > 0.2 ? "откупился ✓" : ""}</text></frame>,
      <frame x={140} y={980} width={800} height={340} layout="none"><rect x={0} y={0} width={800} height={340} radius={30} fill="#123A60" strokeColor="#9FE4FF" strokeWidth={6} />
        {P_(circ(140, 150, 70, 70), { fill: "#FFE45C", stroke: { width: 6, color: "#9FE4FF" } })}{P_("M110 130 L120 140 M170 130 L160 140 M110 190 C130 170 150 170 170 190", { stroke: { width: 8, color: INK, cap: "round" } })}
        <text x={270} y={100} width={520} fontFamily="Montserrat" fontWeight={800} fontSize={66} color="#FFFFFF">ПОЗОР</text>
        <text x={270} y={190} width={520} fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#FF6A5A">{t > 1.5 ? "не откупишь ✗" : ""}</text></frame>], "ЧТО СТРАШНЕЕ?") },
  // 19.59 first 20 mimes, then 400+: a street full of mimes
  { name: "M9", at: A.M9, scene: "street", p: C.M9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M9(t), n = t < 1.57 ? 20 : 60; const pts = Array.from({ length: n }, (_, i) => { let x = ((i * 37) % 31) - 15 + Math.sin(i) * 0.6; if (Math.abs(x) < 5) x += x < 0 ? -5 : 5; return [x, 0.18, i % 2 ? 4.8 + (i % 5) * 0.7 : -4.8 - (i % 5) * 0.7]; });
      return pts.sort((a, b) => a[2] - b[2]).map((p, i) => MIME(c, p, { k: 1, flip: i % 2 === 1, face: { eyes: ["happy", "open", "squint"][i % 3], brows: "up", mouth: ["grin", "o", "teeth"][i % 3] }, pose: mix(idle(t, i), { r: armLoop(t + i * 0.2, [[0, BOXL], [0.5, UPA], [1, BOXL]]), l: armLoop(t + i * 0.3, [[0, BOXL], [0.6, FIST], [1.2, BOXL]]) }) })); },
    top: (t) => [<Label x={290} y={220} w={500} size={110} text={t < 1.57 ? "20" : String(Math.round(key([[1.57, 20], [2.6, 400]], t))) + (t > 2.6 ? "+" : "")} bg="#FFE45C" s={1} rot={-3} />, <Label x={340} y={420} w={400} size={44} text="МИМОВ" bg="#FFFFFF" s={1} rot={2} />] },
  // 22.69 deaths on the roads: halved in ten years
  { name: "M10", at: A.M10, scene: "street", p: C.M1, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const u = ease((t - 0.3) / 2.0), N = 10; return Card([
      P_("M140 1300 L960 1300 M140 1300 L140 640", { stroke: { width: 8, color: "#9FE4FF", cap: "round" } }),
      ...Array.from({ length: N }, (_, i) => { const h = lerp(560, 280, i / (N - 1)) * (i / (N - 1) <= u ? 1 : 0); return h > 0 ? <rect x={170 + i * 78} y={1300 - h} width={58} height={h} radius={8} fill={i === 0 ? "#FF5A4A" : i === N - 1 ? "#8FD06A" : "#6AB8EE"} /> : null; }),
      <text x={130} y={1330} width={300} fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#9FE4FF">год 1</text>, <text x={760} y={1330} width={300} fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#9FE4FF">год 10</text>,
      u > 0.95 ? <Label x={300} y={480} w={480} size={84} text="−50%" bg="#8FD06A" s={pop(t, 2.3, 9)} rot={-4} /> : null], "СМЕРТЕЙ НА ДОРОГАХ"); } },
  // 25.37 the mayor's offer to the chief cop: quit — or become a mime
  { name: "M11", at: A.M11, scene: "street", p: C.M11, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [3.4, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.M11(t); return [...PEDS(c, t), HID(c, [-8.4, 0.18, 8.6], t, 0.75), MAYOR(c, [-5.3, 0, 5.0], { face: { eyes: "smug", brows: "smug", mouth: "smirk", glasses: true, look: [1, 0] }, handR: H_BOOK, pose: mix(idle(t, 3), { r: REACH, l: HIPS }) }),
      COP(c, [-3.6, 0, 5.1], { flip: true, face: { eyes: "shock", brows: "up", mouth: "o", sweat: true, stache: true, look: [-1, 0] }, pose: mix(idle(t, 2), { r: DOWN, l: DOWN, lean: -6 }) })]; },
    top: (t) => [<Label x={110} y={240} w={420} size={46} text="УВОЛИТЬСЯ" bg="#FFFFFF" s={pop(t, 1.9, 9)} rot={-4} />, <Label x={560} y={240} w={420} size={46} text="В МИМЫ" bg={t > 3.1 ? "#FFE45C" : "#FFFFFF"} s={pop(t, 2.9, 9) * (t > 3.1 ? 1.12 : 1)} rot={4} />] },
  // 28.80 «Угадай, кто…» — a mime at the main intersection, face just out of frame
  { name: "M12", at: A.M12, scene: "street", capY: 1700, p: C.M12, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M12(t); return [...PEDS(c, t), HID(c, [9.0, 0.18, -6.5], t, 0.8), MIME(c, [6.4, 0, 3.0], { chief: true, face: { ...MF, stache: true }, pose: mix(idle(t, 6), { r: armLoop(t, [[0, BOXL], [0.4, [[212, 440], [130, 440], [90, 360], [110, 280]]], [0.8, BOXL]]), l: armLoop(t + 0.2, [[0, BOXL], [0.4, UPA], [0.8, BOXL]]) }) })]; },
    top: (t) => [<rect x={0} y={0} width={1080} height={1180} fill="#1E1418" />, <Label x={210} y={520} w={660} size={70} text="УГАДАЙ, КТО?" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={-3} />] },
  // 31.87 loop: first frame
  { name: "M13", at: A.M13, scene: "street", capY: 1700, p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.M1(0); return [...PEDS(c, 0), HID(c, [14.5, 0.18, -7.5], 0), DRV(c, [5.2, 0, 3.0], { face: { ...MF }, pose: angry(0) }), MIME(c, [6.9, 0, 3.2], { chief: true, flip: true, face: { ...MF, stache: true }, pose: mimic(0) })]; },
    top: () => [<Label x={60} y={200} w={980} size={36} text="МЭР УВОЛИЛ ГАИШНИКОВ — НАНЯЛ МИМОВ" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
