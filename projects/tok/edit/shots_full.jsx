// «Ток» — «Что делать, если…» #2 on the Dipper voice (42.1 s). Three.js set: scenes3.js (flat). Characters: Vadik, Gena, Luda (Gena's wife), neighbour, mother-in-law, courier, cat, grandma Zina.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";

OUTFIT.vadik = { body: "#5ED5C6", shade: "#3AA89A", hat: null };
OUTFIT.gena = { body: "#F2F2EE", shade: "#C8C8C0", hat: null };
OUTFIT.zina = { body: "#B84A6A", shade: "#8A3450", hat: null };
OUTFIT.luda = { body: "#9B6AD8", shade: "#7448AE", hat: null };
OUTFIT.sosed = { body: "#7FB85A", shade: "#5A8E3A", hat: null, tie: "#2F5FA8" };
OUTFIT.tesha = { body: "#F29AB8", shade: "#D06E92", hat: null };
OUTFIT.kur = { body: "#F2B21E", shade: "#C88A10", hat: "cap" };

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
const BLUE = "#BFE6FF";
const HAIR_V = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const SPIKES = (col, t = 0) => [P_(`M150 140 L${120 + rnd(Math.floor(t * 15)) * 20} 40 L210 100 L230 ${-10 + rnd(Math.floor(t * 15) + 1) * 20} L280 80 L300 -20 L330 80 L380 ${-10 + rnd(Math.floor(t * 15) + 2) * 20} L400 100 L${470 + rnd(Math.floor(t * 15) + 3) * 20} 40 L450 140 Z`, { fill: col, stroke: { width: 8, color: INK, join: "round" } })];
const CAP_G = [P_("M150 120 C150 20 450 20 450 120 Z", { fill: "#2F5FA8", stroke: { width: 8, color: INK } }), P_("M420 112 L540 120 L430 132 Z", { fill: "#2A5A99", stroke: { width: 6, color: INK } })];
const SHIRT_G = [P_("M200 440 L230 690 M400 440 L370 690", { stroke: { width: 18, color: "#2F5FA8", cap: "round" } })];
const BUN = [P_("M150 150 C140 30 460 30 450 150 C420 100 180 100 150 150 Z", { fill: "#B8602A", stroke: { width: 8, color: INK } }), P_(circ(300, 20, 60, 50), { fill: "#B8602A", stroke: { width: 8, color: INK } }), P_(circ(160, 300, 10, 14), { fill: "#F2C14E", stroke: { width: 4, color: INK } }), P_(circ(440, 300, 10, 14), { fill: "#F2C14E", stroke: { width: 4, color: INK } })];
const COMB = [P_("M190 110 C240 60 330 60 420 100", { stroke: { width: 12, color: "#2A1E1A", cap: "round" } }), P_("M200 130 C250 85 330 80 410 120", { stroke: { width: 8, color: "#2A1E1A", cap: "round" } })];
const CURL = [P_("M150 140 C140 40 460 40 450 140 C420 100 180 100 150 140 Z", { fill: "#C8C0B8", stroke: { width: 8, color: INK } }), ...[[190, 70], [250, 45], [310, 40], [370, 50], [425, 80]].map(([x, y], i) => <rect x={x - 26} y={y - 18} width={52} height={36} radius={16} fill={["#5ED5C6", "#F2C14E", "#D21E34", "#5ED5C6", "#F2C14E"][i]} strokeColor={INK} strokeWidth={6} />)];
const PIZZA_HEAD = [<rect x={150} y={-40} width={300} height={44} radius={6} fill="#E8D2A6" strokeColor={INK} strokeWidth={7} />, <text x={150} y={-34} width={300} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={28} color="#D21E34">PIZZA</text>];
const SCARF = [P_("M140 175 C130 10 470 10 460 175 C430 120 170 120 140 175 Z", { fill: "#E8C14A", stroke: { width: 8, color: INK } }), ...[0, 1, 2, 3].map((i) => P_(circ(210 + i * 60, 70 + (i % 2) * 20, 11, 11), { fill: "#D21E34" }))];
const APRON = [P_("M220 470 L380 470 L400 690 L200 690 Z", { fill: "#F2F2EE", stroke: { width: 6, color: INK } }), ...[0, 1].map((i) => P_(circ(260 + i * 80, 560, 14, 14), { fill: "#5ED5C6" }))];
const SOCKS = [P_(circ(240, 975, 34, 16), { fill: "#F2F2EE", stroke: { width: 5, color: INK } }), P_(circ(360, 975, 34, 16), { fill: "#F2F2EE", stroke: { width: 5, color: INK } })];
const H_SWD = [P_("M250 300 L330 300", { stroke: { width: 26, color: "#E0242C", cap: "round" } }), P_("M330 300 L430 300", { stroke: { width: 8, color: "#C8CCD4", cap: "round" } })];
const H_TEA = [<rect x={280} y={260} width={70} height={70} radius={14} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P_("M350 275 C378 278 378 312 350 315", { stroke: { width: 7, color: INK } })];
const H_MOP = [P_("M160 300 L760 300", { stroke: { width: 30, color: "#1E1418", cap: "round" } }), P_("M160 300 L760 300", { stroke: { width: 20, color: "#C08A4A", cap: "round" } }), <rect x={740} y={200} width={60} height={200} radius={10} fill="#F2E6C8" strokeColor={INK} strokeWidth={8} />, ...[0, 1, 2, 3].map((i) => P_(`M800 ${220 + i * 50} L860 ${215 + i * 52}`, { stroke: { width: 12, color: "#E8DCC0", cap: "round" } }))];
const H_PHONE = [<rect x={270} y={250} width={60} height={100} radius={10} fill="#1E1418" />];
const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]], FWD = [[212, 440], [120, 470], [60, 480], [0, 470]];
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]], SWING = [[212, 440], [170, 380], [210, 320], [260, 300]];
// shaking pose (under current): arms out to both sides (holding the neighbours), jitter, knees wobble
const zapPose = (t, seed = 0) => { const j = (k) => (rnd(Math.floor(t * 30) * 3 + seed * 11 + k) - 0.5); return { ...idle(t, seed), lean: j(1) * 10, bob: j(2) * 16, l: FWD.map(([x, y], i) => [x + j(3 + i) * 14 * i, y + j(7 + i) * 18 * i]), r: FWD.map(([x, y], i) => [x + j(9 + i) * 14 * i, y + j(5 + i) * 18 * i]),
  legL: [[255, 690], [225 + j(4) * 20, 800], [215, 890], [225 + j(6) * 20, 985]], legR: [[345, 690], [375 + j(5) * 20, 800], [385, 890], [375 + j(8) * 20, 985]] }; };
const ZF = { eyes: "shock", brows: "up", mouth: "teeth" };
const jit = (st, t, seed = 0) => ({ ...st, x: st.x + (rnd(Math.floor(t * 30) + seed * 5) - 0.5) * 16 * st.s / 0.5 });
const zt = (t, seed) => ((Math.floor(t * 30) + seed) % 4 < 2 ? BLUE : null);   // skin flashes blue under current

const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const z = opt.zap; const st0 = stand(c, Pp[0], 0, Pp[2], H), st = z ? jit(st0, opt.t || 0, opt.seed || 0) : st0;
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} tint={z ? zt(opt.t || 0, opt.seed || 0) : opt.tint || null} face={{ ...base, ...(z ? ZF : {}), ...opt.face }}
    hold={typeof hold === "function" ? hold(opt) : hold} pose={z ? zapPose(opt.t || 0, opt.seed || 0) : opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const VADIK = MK("vadik", 1.7, (o) => (o.zap || o.fried ? SPIKES("#2A1E1A", o.t || 0) : HAIR_V), { eyes: "open", brows: "up", mouth: "grin" });
const GENA = MK("gena", 1.75, (o) => [...SHIRT_G, ...(o.zap || o.fried ? SPIKES("#3A2A20", (o.t || 0) + 3) : CAP_G)], { eyes: "open", brows: "angry", mouth: "teeth", stache: true });
const LUDA = MK("luda", 1.6, (o) => (o.zap || o.fried ? SPIKES("#B8602A", (o.t || 0) + 5) : BUN), { eyes: "open", brows: "up", mouth: "o" });
const SOSED = MK("sosed", 1.7, COMB, { eyes: "open", brows: "flat", mouth: "flat", glasses: true });
const TESHA = MK("tesha", 1.5, CURL, { eyes: "squint", brows: "angry", mouth: "flat", glasses: true });
const KUR = MK("kur", 1.72, PIZZA_HEAD, { eyes: "open", brows: "up", mouth: "grin" });
const ZINA = MK("zina", 1.5, [...APRON, ...SCARF, ...SOCKS], { eyes: "smug", brows: "flat", mouth: "flat", glasses: true });
// cat: 2D, feet at a world point
function Cat({ c, P, t, zap = false, s0 = 1 }) { const p = proj(c, P[0], 0, P[2]), s = 0.35 * p.f * 960 / p.z / 200 * s0, j = zap ? (rnd(Math.floor(t * 30)) - 0.5) * 10 : 0;
  const fur = zap ? Array.from({ length: 14 }, (_, i) => { const a = Math.PI + i / 13 * Math.PI; return `M${100 + Math.cos(a) * 70} ${110 + Math.sin(a) * 50} L${100 + Math.cos(a) * (100 + rnd(i + Math.floor(t * 15)) * 30)} ${110 + Math.sin(a) * (80 + rnd(i * 3 + Math.floor(t * 15)) * 30)}`; }).join(" ") : "";
  return <frame x={p.px - 100 + j} y={p.py - 200} width={200} height={200} layout="none" origin="bottom" animate={S(s)}>
    {zap ? P_(fur, { stroke: { width: 8, color: "#E08A2A", cap: "round" } }) : null}
    {P_(circ(100, 140, 70, 50), { fill: zap && Math.floor(t * 30) % 4 < 2 ? BLUE : "#F2A040", stroke: { width: 7, color: INK } })}
    {P_(circ(60, 90, 40, 36), { fill: "#F2A040", stroke: { width: 7, color: INK } })}{P_("M30 70 L28 30 L52 58 M70 56 L92 30 L90 70", { fill: "#F2A040", stroke: { width: 6, color: INK, join: "round" } })}
    {P_(circ(48, 88, zap ? 9 : 5, zap ? 9 : 7), { fill: "#FFFFFF", stroke: { width: 3, color: INK } })}{P_(circ(76, 88, zap ? 9 : 5, zap ? 9 : 7), { fill: "#FFFFFF", stroke: { width: 3, color: INK } })}
    {P_(`M170 130 C${zap ? "190 60 175 20 200 0" : "200 120 210 80 190 60"}`, { stroke: { width: 12, color: INK, cap: "round" } })}</frame>; }

const A = { M1: 0, M2: 3.88, M3: 6.19, M4: 7.18, M5: 9.31, M6: 11.96, M7: 15.3, M8: 17.59, M9: 20.52, M10: 24.2, M11: 25.74, M12: 29.37, M13: 31.41, M14: 32.77, M15: 33.17, M16: 36.41, M17: 37.53, M18: 38.74, M19: 42.11 };
export const T = 42.31;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
// chain of people from the socket toward the door / camera
const CH = { v: [-1.15, 0, -1.9], g: [-0.55, 0, -1.65], l: [0.03, 0, -1.4], s: [0.6, 0, -1.15], te: [1.15, 0, -0.9], k: [1.72, 0, -0.65], cat: [2.15, 0, -0.45] };
const CLOSE = (t, k = 0) => look([-0.55 - k * 0.05, 1.45, 0.55 - t * 0.05], [-1.35, 1.05, -2.0], 52);
const WIDE = (t, k = 0) => look([0.45 + k * 0.1, 1.85, 4.3 - t * 0.06], [0.35, 0.95, -1.3], 64);

export const C = {
  M1: (t) => ({ ...CLOSE(t), spark: 1, swd: 1 }),
  M2: (t) => ({ ...look([-0.2, 1.5, 1.2 - t * 0.06], [-1.15, 1.05, -1.9], 55) }),
  M3: (t) => ({ ...look([-0.2, 1.4, 1.3], [-0.4, 1.9, -1.2], 60) }),
  M4: (t) => ({ ...CLOSE(t, 1), swd: key([[0, 0.3], [0.25, 1]], t), spark: t > 0.25 ? 1 : 0 }),
  M6: (t) => ({ ...look([0.2, 1.6, 2.0 - t * 0.05], [-0.85, 1.0, -1.8], 56), spark: 1, swd: 1 }),
  M7: (t) => ({ ...look([0.6, 1.6, 2.3 - t * 0.05], [-0.5, 1.0, -1.6], 58), spark: 1, swd: 1 }),
  M8: (t) => ({ ...look([1.6, 1.6, 2.6 - t * 0.06], [0.6, 0.95, -1.1], 58), spark: 1, swd: 1 }),
  M9: (t) => ({ ...WIDE(t), spark: 1, swd: 1, flick: 0 }),
  M10: (t) => ({ ...look([-1.3, 1.6, 2.6 - t * 0.08], [1.6, 1.3, -2.6], 60), spark: 1, swd: 1, flick: 1 }),
  M12: (t) => ({ ...look([0.6, 1.6, 2.6 - t * 0.06], [2.0, 1.15, -1.8], 60), spark: 1, swd: 1, flick: 1 }),
  M13: (t) => ({ ...look([BOX_[0] - 0.25, BOX_[1] + 0.1, BOX_[2] + 1.6], [BOX_[0], BOX_[1], BOX_[2]], 38), breaker: key([[0.25, 0], [0.45, 1]], t), flick: 1 }),
  M14: (t) => ({ ...WIDE(t, 0.5), breaker: 1 }),
  M15: (t) => ({ ...look([-0.3, 1.5, 1.9], [-0.85, 1.0, -1.8], 58), spark: t < 1.75 ? 1 : 0, swd: 1 }),
  M16: (t) => ({ ...look([0.6, 1.5, 1.6], [-0.4, 1.0, -1.8], 56), breaker: 1 }),
};
const BOX_ = [2.95, 1.55, -2.22];
function Phone({ x, y, s = 1, children, rot = 0 }) {
  return <frame x={x} y={y} width={600} height={1080} layout="none" origin="center" animate={S(s, rot)}>
    <rect x={14} y={18} width={580} height={1060} radius={70} fill="#1E1418" /><rect x={0} y={0} width={580} height={1060} radius={70} fill="#2A2A36" strokeColor={INK} strokeWidth={9} />
    <rect x={26} y={70} width={528} height={920} radius={36} fill="#0E0E14" />{children}</frame>;
}
const views = (n) => n >= 1e6 ? "1 000 000" : Math.round(n).toLocaleString("ru-RU").replace(/,/g, " ");
// everybody in the garland (n = how many have joined), sorted far-to-near
const garland = (c, t, n, o = {}) => { const all = [
  [CH.v, (x) => VADIK(c, CH.v, { zap: !o.off, fried: o.off, t, seed: 1, handL: o.off ? [] : H_SWD, ...x })],
  [CH.g, (x) => GENA(c, CH.g, { zap: !o.off, fried: o.off, t, seed: 2, ...x })],
  [CH.l, (x) => LUDA(c, CH.l, { zap: !o.off, fried: o.off, t, seed: 3, ...x })],
  [CH.s, (x) => SOSED(c, CH.s, { zap: !o.off, t, seed: 4, ...x })],
  [CH.te, (x) => TESHA(c, CH.te, { zap: !o.off, t, seed: 5, ...x })],
  [CH.k, (x) => KUR(c, CH.k, { zap: !o.off, t, seed: 6, ...x })]].slice(0, Math.min(n, 6));
  const fall = o.off ? { pose: mix(crouch(1), { lean: 25, l: DOWN, r: DOWN }), face: { eyes: "squint", brows: "flat", mouth: "o" } } : {};
  const out = all.map(([p, f]) => f(fall));
  const bolts = o.off ? [] : all.flatMap(([p], i) => Sparks(stand(c, p[0], 0, p[2], 1.7), t, i * 3));
  return [...out, ...(n >= 7 ? [<Cat c={c} P={CH.cat} t={t} zap={!o.off} />] : []), ...bolts]; };

export const SHOTS = [
  // 0.00 hook: Vadik zapped at the socket, hair on end
  { name: "M1", at: A.M1, scene: "flat", capY: 1700, p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [3.8, 1.06]], t), x: Math.sin(t * 70) * 5, y: 0 }),
    mid: (t) => { const c = C.M1(t); return [VADIK(c, CH.v, { zap: true, t, seed: 1, handL: H_SWD }), ...Sparks(stand(c, CH.v[0], 0, CH.v[2], 1.7), t, 1)]; },
    top: (t) => [<Label x={60} y={200} w={960} size={42} text="УДАРИЛО ТОКОМ — ЧТО ДЕЛАТЬ?" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />, <Flash a={Math.floor(t * 30) % 6 === 0 ? 0.35 : 0} />] },
  // 3.88 Vadik films «Электрик за пять минут»
  { name: "M2", at: A.M2, scene: "flat", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [VADIK(C.M2(t), CH.v, { face: { eyes: "happy", brows: "up", mouth: "talk", talk: [[0, 2.2]], look: [1, 0] }, handR: H_SWD, pose: mix(idle(t, 2), { r: armLoop(t, [[0, HOLD], [0.35, UPA], [0.7, HOLD]]), l: gesture(t, 1, ["wave", "hip", "point", "hip"]) }) })],
    top: (t) => [<Label x={620} y={200} w={380} size={44} text="● REC" bg="#D21E34" fg="#FFFFFF" s={1} rot={3} />, <Label x={70} y={1550} w={940} size={44} text="«ЭЛЕКТРИК ЗА 5 МИНУТ»" bg="#FFFFFF" s={pop(t, 0.3, 9)} rot={-2} />] },
  // 6.19 the light is still on: lamp close-up, Vadik waves it off
  { name: "M3", at: A.M3, scene: "flat", capY: 1720, p: C.M3, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.0, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => [VADIK(C.M3(t), CH.v, { face: { eyes: "happy", brows: "up", mouth: "grin", look: [1, -1] }, handL: H_SWD, pose: mix(idle(t, 1), { r: armLoop(t, [[0, HOLD], [0.25, [[212, 440], [130, 380], [110, 300], [150, 230]]], [0.5, HOLD]]), l: HIPS }) })],
    top: (t) => [<Label x={240} y={330} w={600} size={50} text="СВЕТ ГОРИТ" bg="#FFE45C" s={pop(t, 0.15, 9)} rot={-3} />, <Boom x={220} y={470} text="ДА НОРМ!" s={pop(t, 0.45, 9)} col="#FFFFFF" rot={4} size={90} />] },
  // 7.18 screwdriver into the socket: TRRRR
  { name: "M4", at: A.M4, scene: "flat", capY: 1700, p: C.M4, enter: "cut", cam: (t) => ({ s: 1.03, x: t > 0.25 ? Math.sin(t * 80) * 12 : 0, y: t > 0.25 ? Math.sin(t * 67) * 7 : 0 }),
    mid: (t) => { const c = C.M4(t), z = t > 0.25; return [VADIK(c, CH.v, z ? { zap: true, t, seed: 1, handL: H_SWD } : { face: { eyes: "happy", mouth: "grin", look: [-1, 0.3] }, handL: H_SWD, pose: mix(idle(t), { l: armSeq(t, [[0, HOLD], [0.25, REACH]]), r: HIPS }) }), ...(z ? Sparks(stand(c, CH.v[0], 0, CH.v[2], 1.7), t, 1) : [])]; },
    top: (t) => [<Boom x={120} y={220} text="ТРРРРР!" s={pop(t, 0.25, 9)} col="#FFE45C" rot={-6} size={130} />, <Flash a={t > 0.25 && t < 0.45 ? 0.8 * (1 - (t - 0.25) / 0.2) : 0} />] },
  // 9.31 blue diagram: current clenches the muscles, the hand grips the wire
  { name: "M5", at: A.M5, scene: "flat", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const g = ease((t - 0.8) / 0.8), f = Math.floor(t * 15);
      const finger = (i) => { const a = lerp(-0.2, 1.9, g) + i * 0.05, bx = 560 + i * 44, by = 900; return P_(`M${bx} ${by} L${bx + Math.cos(-a) * 0 + Math.sin(a) * 90} ${by - Math.cos(a) * 90}`, { stroke: { width: 34, color: "#9FE4FF", cap: "round" } }); };
      return [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />,
        ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
        P_("M80 1010 L1000 1010", { stroke: { width: 26, color: "#E8A020", cap: "round" } }), <text x={80} y={1050} width={400} fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#E8A020">провод</text>,
        P_("M140 760 L560 860 L560 960 L140 900 Z", { fill: "#1A4F80", stroke: { width: 10, color: "#9FE4FF", join: "round" } }),
        ...[0, 1, 2].map((i) => P_(`M${200 + i * 110} ${800 + i * 22} C${240 + i * 110} ${790 + i * 22 - g * 30} ${280 + i * 110} ${800 + i * 22 - g * 30} ${320 + i * 110} ${820 + i * 22}`, { stroke: { width: 12, color: g > 0.5 ? "#FF6A5A" : "#9FE4FF", cap: "round" } })),
        ...[0, 1, 2, 3].map(finger), P_(circ(590, 960, 60, 40), { fill: "#1A4F80", stroke: { width: 10, color: "#9FE4FF" } }),
        ...Bolt({ a: [1000, 1000], b: [600, 940], t, seed: 1, w: 14 }), ...Bolt({ a: [560, 900], b: [160, 820], t, seed: 4, w: 12 }),
        <Label x={90} y={240} w={900} size={46} text={t < 1.4 ? "ТОК СВОДИТ МЫШЦЫ" : "РУКА САМА СЖИМАЕТ"} bg="#FFE45C" s={1} rot={-2} />,
        g > 0.9 ? <Boom x={200} y={1220} text="НЕ ОТПУСТИТЬ!" s={pop(t, 1.7, 9)} col="#FF6A5A" rot={-4} size={80} w={680} /> : null]; } },
  // 11.96 Gena runs in and grabs him: both shake
  { name: "M6", at: A.M6, scene: "flat", p: C.M6, enter: "whip", cam: (t) => ({ s: 1.0, x: t > 2.2 ? Math.sin(t * 70) * 6 : 0, y: 0 }),
    mid: (t) => { const c = C.M6(t), g = along(t, 0, 1.0, [1.2, 0, -0.6], CH.g), z = t > 2.2; return [
      VADIK(c, CH.v, { zap: true, t, seed: 1, handL: H_SWD }),
      z ? GENA(c, CH.g, { zap: true, t, seed: 2 }) : GENA(c, g, { flip: true, face: { eyes: "open", brows: "angry", mouth: "talk", talk: [[1.2, 2.0]], look: [-1, 0] }, pose: g[3] ? mix(walk(t, 2.6, 1.2), { r: REACH }) : mix(idle(t, 3), { r: REACH, l: armLoop(t, [[0, REACH], [0.25, UPA], [0.5, REACH]]) }) }),
      ...Sparks(stand(c, CH.v[0], 0, CH.v[2], 1.7), t, 1), ...(z ? Sparks(stand(c, CH.g[0], 0, CH.g[2], 1.75), t, 4) : [])]; },
    top: (t) => [<Boom x={200} y={220} text="ДЕРЖИСЬ, БРАТАН!" s={pop(t, 1.35, 9)} col="#FFFFFF" rot={-5} size={84} w={720} />, <Label x={380} y={1560} w={320} size={90} text="×2" bg="#FFE45C" s={pop(t, 2.2, 9)} rot={4} />] },
  // 15.30 Gena's wife grabs Gena: three
  { name: "M7", at: A.M7, scene: "flat", p: C.M7, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.sin(t * 70) * 6, y: 0 }),
    mid: (t) => { const c = C.M7(t), l = along(t, 0, 0.7, [1.6, 0, -0.5], CH.l), z = t > 0.9; return [
      VADIK(c, CH.v, { zap: true, t, seed: 1, handL: H_SWD }), GENA(c, CH.g, { zap: true, t, seed: 2 }),
      z ? LUDA(c, CH.l, { zap: true, t, seed: 3 }) : LUDA(c, l, { flip: true, face: { eyes: "shock", brows: "up", mouth: "o", look: [-1, 0] }, pose: l[3] ? mix(walk(t, 2.4, 1.1), { r: REACH }) : mix(idle(t, 3), { r: REACH }) }),
      ...Sparks(stand(c, CH.v[0], 0, CH.v[2], 1.7), t, 1), ...Sparks(stand(c, CH.g[0], 0, CH.g[2], 1.75), t, 4), ...(z ? Sparks(stand(c, CH.l[0], 0, CH.l[2], 1.6), t, 7) : [])]; },
    top: (t) => [<Label x={110} y={220} w={860} size={50} text="ЖЕНА ГЕНЫ" bg="#FFFFFF" s={pop(t, 0.1, 9)} rot={-2} />, <Label x={380} y={1560} w={320} size={90} text="×3" bg="#FFE45C" s={pop(t, 1.39, 9)} rot={-4} />] },
  // 17.59 neighbour, mother-in-law, courier with pizza, cat — each joins on its word
  { name: "M8", at: A.M8, scene: "flat", p: C.M8, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.sin(t * 70) * 6, y: 0 }),
    mid: (t) => { const c = C.M8(t), j = [0.39, 1.16, 1.55, 2.72], n = 3 + j.filter((x) => t > x).length; return garland(c, t, n); },
    top: (t) => { const j = [0.39, 1.16, 1.55, 2.72], n = 3 + j.filter((x) => t > x).length, names = ["СОСЕД", "ТЁЩА", "КУРЬЕР", "КОТ"];
      return [<Label x={380} y={1560} w={320} size={90} text={`×${Math.min(n, 6)}${n >= 7 ? "+🐈" : ""}`} bg="#FFE45C" s={1} rot={-3} />,
        ...names.map((nm, i) => t > j[i] && t < (j[i + 1] || 9) ? <Label x={240} y={220} w={600} size={60} text={nm + "!"} bg="#FFFFFF" s={pop(t, j[i], 9)} rot={i % 2 ? 3 : -3} /> : null)]; } },
  // 20.52 the whole stairwell is a garland: 7 people and a cat
  { name: "M9", at: A.M9, scene: "flat", p: C.M9, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 70) * 4, y: 0 }),
    mid: (t) => garland(C.M9(t), t, 7),
    top: (t) => [<Label x={150} y={200} w={780} size={58} text="ГИРЛЯНДА" bg="#FFE45C" s={pop(t, 1.4, 9)} rot={-3} />, <Label x={150} y={1560} w={780} size={56} text="7 ЧЕЛОВЕК + 🐈" bg="#FFFFFF" s={pop(t, 2.32, 9)} rot={2} />] },
  // 24.20 lights flicker on the whole floor (view toward the stairwell)
  { name: "M10", at: A.M10, scene: "flat", p: C.M10, enter: "cut", cam: (t) => ({ s: 1.02, x: Math.sin(t * 70) * 4, y: 0 }),
    mid: (t) => garland(C.M10(t), t, 7),
    top: (t) => [<Label x={130} y={200} w={820} size={50} text="МИГАЕТ ВЕСЬ ЭТАЖ" bg="#FFFFFF" s={pop(t, 0.15, 9)} rot={-2} />] },
  // 25.74 blue diagram: the current runs through every person
  { name: "M11", at: A.M11, scene: "flat", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const n = 5, u = (t * 1.4) % 1;
      const man = (x, i, on) => [P_(circ(x, 820, 46, 46), { fill: on ? "#FFE45C" : "#1A4F80", stroke: { width: 9, color: "#9FE4FF" } }), P_(`M${x} 866 L${x} 1010 M${x} 1010 L${x - 40} 1110 M${x} 1010 L${x + 40} 1110 M${x - 90} 910 L${x + 90} 910`, { stroke: { width: 14, color: on ? "#FFE45C" : "#9FE4FF", cap: "round" } })];
      const lit = Math.floor(t * 3.2);
      return [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />,
        ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
        <rect x={40} y={860} width={60} height={90} radius={10} fill="#F4F4F0" strokeColor="#9FE4FF" strokeWidth={6} />, <text x={20} y={960} width={140} fontFamily="Montserrat" fontWeight={800} fontSize={30} color="#9FE4FF">220 В</text>,
        ...Array.from({ length: n }, (_, i) => man(200 + i * 180, i, i <= lit)),
        ...Array.from({ length: 6 }, (_, k) => { const x = 100 + ((u + k / 6) % 1) * 900; return P_(`M${x} 900 L${x + 30} 910 L${x} 920`, { stroke: { width: 8, color: "#FFE45C", cap: "round" } }); }),
        <Label x={90} y={240} w={900} size={46} text={t < 1.92 ? "ЧЕЛОВЕК = ПРОВОД" : "ХВАТАЕШЬ — ТЫ В ЦЕПИ"} bg="#FFE45C" s={1} rot={-2} />,
        t > 1.92 ? P_("M120 1260 L960 1260", { stroke: { width: 0, color: "#000" } }) : null]; } },
  // 29.37 grandma Zina walks to the panel in socks, with her tea, calm
  { name: "M12", at: A.M12, scene: "flat", p: C.M12, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.sin(t * 70) * 3, y: 0 }),
    mid: (t) => { const c = C.M12(t), z = along(t, 0, 1.8, [3.3, 0, -0.2], [2.85, 0, -1.75]); return [...garland(c, t, 7), ZINA(c, z, { face: { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, blinks: [1.2] }, handR: H_TEA, pose: z[3] ? mix(walk(t, 1.0, 0.6), { r: HOLD }) : mix(idle(t, 2), { r: HOLD, l: armSeq(t, [[1.6, DOWN], [2.0, UPA]]) }) })]; },
    top: (t) => [<Label x={230} y={200} w={620} size={58} text="БАБУШКА ЗИНА" bg="#FFE45C" s={pop(t, 0.15, 9)} rot={-3} />, <Label x={280} y={1560} w={520} size={46} text="БЕЗ ТАПОК" bg="#FFFFFF" s={pop(t, 1.14, 9)} rot={3} />] },
  // 31.41 close-up: she flips the breaker — ЩЁЛК, lights out
  { name: "M13", at: A.M13, scene: "flat", p: C.M13, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.3, 1.05]], t), x: 0, y: 0 }),
    top: (t) => { const y = key([[0, 380], [0.25, 820], [0.45, 1060], [1.3, 1100]], t), x = key([[0, 1000], [0.25, 640]], t);
      return [P_(`M1180 ${y + 240} C1000 ${y + 200} ${x + 140} ${y + 60} ${x + 40} ${y}`, { stroke: { width: 120, color: "#B84A6A", cap: "round" } }), P_(`M1180 ${y + 240} C1000 ${y + 200} ${x + 140} ${y + 60} ${x + 40} ${y}`, { stroke: { width: 8, color: INK } }),
        P_(circ(x, y - 10, 62, 56), { fill: "#F2CFA6", stroke: { width: 9, color: INK } }), P_(`M${x - 30} ${y - 60} C${x - 40} ${y - 110} ${x - 10} ${y - 130} ${x + 8} ${y - 70}`, { fill: "#F2CFA6", stroke: { width: 8, color: INK } }),
        <Boom x={220} y={280} text="ЩЁЛК" s={pop(t, 0.42, 9)} col="#FFFFFF" rot={-6} size={110} />, <Label x={250} y={1560} w={580} size={50} text="АВТОМАТ — ВНИЗ" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-2} />]; } },
  // 32.77 «Всё.» — lights out, the garland drops
  { name: "M14", at: A.M14, scene: "flat", p: C.M14, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => garland(C.M14(t), t, 7, { off: true }),
    top: (t) => [<Label x={340} y={1560} w={400} size={80} text="ВСЁ." bg="#FFE45C" s={pop(t, 0.02, 9)} rot={-3} />] },
  // 33.17 no panel nearby? A dry wooden mop knocks the hand off the wire
  { name: "M15", at: A.M15, scene: "flat", p: C.M15, enter: "whip", cam: (t) => ({ s: 1.0, x: t < 1.75 ? Math.sin(t * 70) * 5 : 0, y: 0 }),
    mid: (t) => { const c = C.M15(t), hit = t > 1.75; return [
      VADIK(c, hit ? along(t, 1.75, 2.1, CH.v, [-0.8, 0, -1.6]) : CH.v, hit ? { fried: true, t, face: { eyes: "squint", brows: "flat", mouth: "o" }, pose: mix(crouch(0.5), { lean: 20, l: UPA, r: UPA }) } : { zap: true, t, seed: 1, handL: H_SWD }),
      ZINA(c, [-0.2, 0, -1.45], { flip: true, face: { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true }, handR: H_MOP, pose: mix(idle(t, 2), { lean: hit ? -8 : 4, r: armSeq(t, [[0.3, HOLD], [1.4, SWING], [1.75, REACH], [2.4, HOLD]]), l: HIPS }) }),
      ...(hit ? [] : Sparks(stand(c, CH.v[0], 0, CH.v[2], 1.7), t, 1))]; },
    top: (t) => [<Label x={110} y={200} w={860} size={48} text="НЕТ ЩИТКА РЯДОМ?" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-2} />, <Boom x={220} y={1180} text="БАЦ!" s={pop(t, 1.75, 9)} col="#FFE45C" rot={6} size={120} />,
      <Label x={60} y={1560} w={960} size={44} text="СУХАЯ ДЕРЕВЯННАЯ ШВАБРА" bg="#FFE45C" s={pop(t, 0.9, 9)} rot={2} />] },
  // 36.41 and call an ambulance right away
  { name: "M16", at: A.M16, scene: "flat", p: C.M16, enter: "cut", blur: 10, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Phone x={240} y={330} s={0.95} rot={-3}>
      <rect x={26} y={70} width={528} height={920} radius={36} fill="#0E3A2A" />{P_(circ(290, 420, 120, 120), { fill: "#2FBF6A", opacity: 0.25 + 0.2 * Math.sin(t * 8) })}{P_(circ(290, 420, 80, 80), { fill: "#2FBF6A" })}
      {P_("M255 395 C255 380 270 375 278 390 L290 410 C294 418 290 425 284 428 C292 445 305 458 322 466 C325 460 332 456 340 460 L360 472 C375 480 370 495 355 495 C300 495 255 450 255 395 Z", { fill: "#FFFFFF" })}
      <text x={26} y={620} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={120} color="#FFFFFF">103</text>
      <text x={26} y={780} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#9FE4C0">СКОРАЯ · вызов…</text></Phone>,
      <Label x={110} y={1560} w={860} size={44} text="СЕРДЦЕ МОЖЕТ СБОИТЬ ПОЗЖЕ" bg="#FFFFFF" s={pop(t, 0.3, 9)} rot={-2} />] },
  // 37.53 the reel got a million...
  { name: "M17", at: A.M17, scene: "flat", p: C.M2, enter: "whip", blur: 10, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Phone x={240} y={300} s={1.0} rot={-3}>
      <rect x={26} y={70} width={528} height={700} radius={36} fill="#3A3A4A" />{P_(circ(290, 420, 90, 90), { fill: "#FFFFFF", opacity: 0.85 })}{P_("M265 375 L330 420 L265 465 Z", { fill: "#1E1418" })}
      <text x={26} y={800} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={66} color="#FFFFFF">{views(key([[0, 1200], [1.0, 1000000]], t))}</text>
      <text x={26} y={890} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={34} color="#AAA4B4">просмотров</text></Phone>] },
  // 38.74 ...not «Электрик за 5 минут» but «Новогодняя гирлянда из соседей»
  { name: "M18", at: A.M18, scene: "flat", p: C.M9, enter: "cut", blur: 10, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [VADIK(C.M9(0), [-0.55, 0, 1.4], { fried: true, t, face: { eyes: "open", brows: "flat", mouth: "flat", sweat: true, look: [1, -0.5] }, pose: mix(idle(t, 1), { r: DOWN, l: DOWN, lean: 4 }) })],
    top: (t) => { const sw = t > 1.67, lt = Math.floor(t * 6);
      return [<Phone x={430} y={360} s={0.78} rot={6}>
        {sw ? [<rect x={26} y={70} width={528} height={700} radius={36} fill="#1A1A2A" />, P_("M60 200 C160 280 260 140 360 230 C440 300 500 200 540 240", { stroke: { width: 8, color: "#2F7A3A" } }),
          ...Array.from({ length: 9 }, (_, i) => P_(circ(70 + i * 56, 215 + Math.sin(i * 1.3) * 40, 16, 22), { fill: ["#FFE45C", "#FF5A4A", "#5ED5C6", "#B79AEA"][(i + lt) % 4] })),
          ...Array.from({ length: 6 }, (_, i) => [P_(circ(110 + i * 75, 450, 26, 26), { fill: "#F2CFA6", stroke: { width: 5, color: INK } }), P_(`M${110 + i * 75} 476 L${110 + i * 75} 560 M${75 + i * 75} 500 L${145 + i * 75} 500`, { stroke: { width: 8, color: "#FFE45C", cap: "round" } })]).flat(),
          <text x={26} y={620} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#FFFFFF">«НОВОГОДНЯЯ ГИРЛЯНДА</text>, <text x={26} y={670} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#FFFFFF">ИЗ СОСЕДЕЙ»</text>,
          <text x={26} y={800} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={66} color="#FFE45C">1 000 000</text>]
          : [<rect x={26} y={70} width={528} height={700} radius={36} fill="#5A4A40" />, <text x={26} y={380} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#FFFFFF">«ЭЛЕКТРИК ЗА 5 МИНУТ»</text>,
            t > 0.5 ? P_("M70 360 L510 450 M70 450 L510 360", { stroke: { width: 18, color: "#D21E34", cap: "round" } }) : null,
            <text x={26} y={800} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={80} color="#FF5A4A">12</text>]}</Phone>]; } },
  // 42.11 loop: first frame
  { name: "M19", at: A.M19, scene: "flat", capY: 1700, p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [VADIK(C.M1(0), CH.v, { zap: true, t: 0, seed: 1, handL: H_SWD }), ...Sparks(stand(C.M1(0), CH.v[0], 0, CH.v[2], 1.7), 0, 1)],
    top: () => [<Label x={60} y={200} w={960} size={42} text="УДАРИЛО ТОКОМ — ЧТО ДЕЛАТЬ?" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
