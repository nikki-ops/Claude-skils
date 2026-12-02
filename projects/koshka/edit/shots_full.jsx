// «Кошачьи глаза» — 30.98 s, Dipper. Three.js set: scenes3.js (cliff road).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.dor = { body: "#F26A1E", shade: "#C84E10", hat: null };
OUTFIT.boss = { body: "#3A3A4A", shade: "#26262E", hat: null, tie: "#D21E34" };
OUTFIT.drv = { body: "#6AB8EE", shade: "#3A88C0", hat: null };
OUTFIT.percy = { body: "#7A8A5A", shade: "#5A6A3A", hat: null };
OUTFIT.mayor = { body: "#2A2A3A", shade: "#1A1A26", hat: null, tie: "#D21E34" };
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
const REACH_ = [[212, 440], [130, 460], [70, 470], [20, 450]];
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], CHEST = [[212, 440], [170, 520], [225, 545], [280, 530]], WHEEL = [[212, 440], [180, 470], [240, 470], [290, 450]];
const HARDHAT = [P_("M140 130 C140 20 460 20 460 130 Z", { fill: "#F2C14E", stroke: { width: 8, color: INK } }), P_("M110 130 L490 130", { stroke: { width: 14, color: "#E8A820", cap: "round" } }), P_("M300 30 L300 125", { stroke: { width: 8, color: "#E8A820" } })];
const VEST = [P_("M180 450 L420 450 L430 600 L170 600 Z", { fill: "#F2E01E", stroke: { width: 6, color: INK } }), P_("M175 520 L425 520", { stroke: { width: 14, color: "#E8E8E8" } })];
const WHITEHAT = [P_("M140 130 C140 20 460 20 460 130 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } }), P_("M110 130 L490 130", { stroke: { width: 14, color: "#E8E8E8", cap: "round" } })];
const HAIR = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const PARTY = [P_("M240 120 L300 -60 L360 120 Z", { fill: "#E86A9A", stroke: { width: 6, color: INK, join: "round" } }), P_(circ(300, -60, 16, 16), { fill: "#FFE45C", stroke: { width: 4, color: INK } })];
const H_PEN = [<rect x={250} y={240} width={110} height={140} radius={6} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P_("M370 300 L430 250", { stroke: { width: 8, color: "#2F5FA8", cap: "round" } })];
const H_CLOCK = [P_(circ(300, 300, 44, 44), { fill: "#E2453C", stroke: { width: 6, color: INK } }), P_(circ(300, 300, 30, 30), { fill: "#FBF4E2" }), P_(circ(268, 258, 14, 14), { fill: "#C9962E", stroke: { width: 4, color: INK } }), P_(circ(332, 258, 14, 14), { fill: "#C9962E", stroke: { width: 4, color: INK } })];
const H_CASH = [<rect x={260} y={262} width={110} height={60} radius={6} fill="#8FD06A" strokeColor={INK} strokeWidth={6} />];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || null} face={{ ...base, ...opt.face }} hold={typeof hold === "function" ? hold(opt) : hold} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const DOR = MK("dor", 1.75, [...VEST, ...HARDHAT], { eyes: "smug", brows: "up", mouth: "smirk" });
const BOSS = MK("boss", 1.78, (o) => (o.band ? BANDAGE : o.party ? PARTY : WHITEHAT), { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
const DRV = MK("drv", 1.7, HAIR, { eyes: "squint", brows: "flat", mouth: "flat" });
// a sleepy driver head in the car window (screen space over the car)
const Zz = (x, y, t) => [0, 1, 2].map((i) => { const u = (t * 0.6 + i / 3) % 1; return <text x={x + u * 40} y={y - u * 120} width={200} fontFamily="Montserrat" fontWeight={800} fontSize={40 + i * 10} color="#FFFFFF" strokeColor={INK} strokeWidth={5} opacity={1 - u}>Z</text>; });
const Card = (lines, title) => [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />, ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
  title ? <Label x={90} y={240} w={900} size={46} text={title} bg="#FFE45C" s={1} rot={-2} /> : null, ...lines];

// ---------- cab interior overlay (passenger-seat view, driver on the left) ----------
const jit = (t, a) => [(Math.sin(t * 83) + Math.sin(t * 131)) * a, (Math.cos(t * 97) + Math.sin(t * 61)) * a];
function Cab({ t, who = "drv", sleep = 0, shake = 0, wake = false, steer = 0, party = false, spill = 0, face: faceO = null, armR = null, extra = null, o: oO = null, hat = null }) {
  const [dx, dy] = jit(t, shake * 9), nod = sleep * (12 + Math.sin(t * 2.2) * 8), sw = Math.sin(t * 3) * 12 + shake * Math.sin(t * 40) * 35;
  const face = wake ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : sleep > 0.5 ? { eyes: "happy", brows: "flat", mouth: "o" } : { eyes: "open", brows: "flat", mouth: "flat" };
  const face2 = faceO || face, Q = oO || (who === "boss" ? "boss" : "drv"), hold = hat || (who === "boss" ? (party ? PARTY : WHITEHAT) : HAIR);
  return <frame x={dx} y={dy} width={1080} height={1920} layout="none">
    <rect x={-40} y={-40} width={1160} height={330} fill="#1E1A22" /><rect x={-40} y={270} width={1160} height={14} fill="#2E2A34" />
    {P_("M1080 270 L1080 1300 L960 1300 L1010 270 Z", { fill: "#1E1A22" })}
    <frame x={1080 * 0.5 - 40} y={270} width={80} height={200} layout="none" origin="top" animate={S(1, sw)}><rect x={38} y={0} width={4} height={90} fill="#E8E8E8" />{P_("M40 90 L10 150 L25 150 L0 200 L80 200 L55 150 L70 150 Z", { fill: "#3F9A4A", stroke: { width: 4, color: INK } })}</frame>
    {party ? [0, 1, 2].map((i) => [P_(`M${760 + i * 90} ${900 - i * 40} L${790 + i * 80} 1200`, { stroke: { width: 3, color: "#E8E8E8" } }), P_(circ(760 + i * 90, 860 - i * 40 + Math.sin(t * 3 + i) * 10, 55, 68), { fill: ["#E86A9A", "#FFE45C", "#6AB8EE"][i], stroke: { width: 6, color: INK } })]).flat() : null}
    <Toon env="skin" x={-60} y={470 + nod} s={1.25} o={Q} dur={4} sit face={face2} hold={hold} pose={{ l: [[212, 440], [210, 560], [300, 600], [380, 560]], r: armR || [[388, 440], [420, 560], [400, 620], [380, 600]], lean: -nod * 0.6 }} anim={[{ property: "rotation", from: sleep * 10, to: sleep * 10, at: 0, duration: 0.02 }]} />
    {extra}<rect x={-40} y={1180} width={1160} height={800} fill="#2A2A30" /><rect x={-40} y={1170} width={1160} height={30} fill="#3A3A42" />
    {[0, 1].map((i) => [P_(circ(620 + i * 170, 1330, 66, 66), { fill: "#111116", stroke: { width: 6, color: "#6A6A74" } }), P_(`M${620 + i * 170} 1330 L${620 + i * 170 + Math.cos(-2.4 + (i ? 1.2 : 0.4) + shake * Math.sin(t * 50) * 0.3) * 52} ${1330 + Math.sin(-2.4 + (i ? 1.2 : 0.4)) * 52}`, { stroke: { width: 6, color: "#FF5A4A", cap: "round" } })]).flat()}
    <rect x={880} y={1080} width={70} height={100} radius={10} fill="#FFFFFF" strokeColor={INK} strokeWidth={5} />{spill > 0 ? P_(`M915 1080 C${900 - spill * 60} ${1020 - spill * 80} ${860 - spill * 140} ${1060 - spill * 30} ${820 - spill * 160} 1180`, { stroke: { width: 22, color: "#6A3A1A", cap: "round" }, opacity: 0.9 }) : null}
    <frame x={110} y={960} width={440} height={440} layout="none" origin="center" animate={S(1, steer * 60 + shake * Math.sin(t * 45) * 8)}>{P_(circ(220, 220, 200, 200), { stroke: { width: 36, color: "#16161A" } })}{P_("M30 220 L410 220 M220 220 L220 420", { stroke: { width: 30, color: "#16161A", cap: "round" } })}{P_(circ(220, 220, 44, 44), { fill: "#2A2A30", stroke: { width: 6, color: "#444" } })}</frame>
  </frame>;
}

// ---------- props & cat ----------
const FLATCAP = [P_("M150 115 C150 25 440 20 455 105 L500 120 C470 130 200 130 150 115 Z", { fill: "#6A6258", stroke: { width: 8, color: INK, join: "round" } })];
const TOPHAT = [<rect x={225} y={-120} width={150} height={190} radius={6} fill="#16161C" strokeColor={INK} strokeWidth={7} />, <rect x={225} y={30} width={150} height={24} fill="#D21E34" />, P_("M160 74 L440 74", { stroke: { width: 22, color: INK, cap: "round" } })];
const H_HAMMER = [P_("M300 300 L300 170", { stroke: { width: 22, color: INK, cap: "round" } }), P_("M300 300 L300 170", { stroke: { width: 12, color: "#B07A40", cap: "round" } }), <rect x={250} y={140} width={100} height={46} radius={8} fill="#8A8E96" strokeColor={INK} strokeWidth={6} />];
function Cat2({ x, y, s = 1, glow = 0, yawn = 0, fur = false, belt = false, t = 0 }) { const tl = Math.sin(t * 3) * 10;
  return <frame x={x} y={y} width={300} height={320} layout="none" origin="bottom" animate={S(s)}>
    {fur ? P_(Array.from({ length: 14 }, (_, i) => { const a = Math.PI + i / 13 * Math.PI; return `M${150 + Math.cos(a) * 80} ${220 + Math.sin(a) * 60} L${150 + Math.cos(a) * (115 + rnd(i + Math.floor(t * 15)) * 30)} ${220 + Math.sin(a) * (95 + rnd(i * 3 + Math.floor(t * 15)) * 30)}`; }).join(" "), { stroke: { width: 10, color: "#E08A2A", cap: "round" } }) : null}
    {P_(`M220 250 C280 ${230 + tl} 290 ${fur ? 60 : 160 + tl} 260 ${fur ? 20 : 130}`, { stroke: { width: 18, color: INK, cap: "round" } })}{P_(`M220 250 C280 ${230 + tl} 290 ${fur ? 60 : 160 + tl} 260 ${fur ? 20 : 130}`, { stroke: { width: 10, color: "#F2A040", cap: "round" } })}
    {P_(circ(150, 230, 85, 70), { fill: "#F2A040", stroke: { width: 8, color: INK } })}{P_(circ(150, 120, 70, 62), { fill: "#F2A040", stroke: { width: 8, color: INK } })}
    {P_("M95 85 L90 30 L130 70 M170 70 L210 30 L205 85", { fill: "#F2A040", stroke: { width: 7, color: INK, join: "round" } })}
    {glow > 0 ? [P_(circ(125, 115, 30, 30), { fill: "#FFE45C", opacity: 0.45 * glow }), P_(circ(175, 115, 30, 30), { fill: "#FFE45C", opacity: 0.45 * glow }), P_(circ(125, 115, 15, 15), { fill: "#FFF27A", stroke: { width: 4, color: INK } }), P_(circ(175, 115, 15, 15), { fill: "#FFF27A", stroke: { width: 4, color: INK } }), P_("M125 104 L125 126 M175 104 L175 126", { stroke: { width: 5, color: INK, cap: "round" } })]
      : yawn > 0.5 ? [P_("M112 112 L138 116 M162 116 L188 112", { stroke: { width: 6, color: INK, cap: "round" } })] : [P_(circ(125, 118, 9, 12), { fill: INK }), P_(circ(175, 118, 9, 12), { fill: INK })]}
    {yawn > 0 ? P_(circ(150, 152, 18 * yawn + 4, 22 * yawn + 3), { fill: "#C83A4A", stroke: { width: 5, color: INK } }) : P_("M140 145 L150 152 L160 145", { stroke: { width: 5, color: INK, cap: "round" } })}
    {belt ? P_("M60 60 L250 300", { stroke: { width: 26, color: "#2A2A30", cap: "butt" } }) : null}</frame>; }
const catAt = (c, X, Y, Z, o = {}) => { const p = proj(c, X, Y, Z); if (p.z <= 0.2) return null; const s = 0.55 * p.f * 960 / (p.z * 320); return <Cat2 x={p.px - 150} y={p.py - 320} s={s} {...o} />; };
const PERCY = MK("percy", 1.75, FLATCAP, { eyes: "open", brows: "flat", mouth: "flat" });
const MAYOR = MK("mayor", 1.78, TOPHAT, { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
const ROCKS = (p, t, n = 6) => Array.from({ length: n }, (_, k) => { const u = (t * 3 + k / n) % 1, x = p[0] + (rnd(k) - 0.5) * 120 * u, y = p[1] - Math.sin(u * Math.PI) * 50, r = 6 + rnd(k + 7) * 8; return P_(circ(x, y, r, r), { fill: "#E8E0D0", opacity: 1 - u }); });

const A = { K1: 0, K2: 5.31, K3: 6.97, K3b: 9.4, K4: 12.06, K5: 14.61, K6a: 16.43, K6b: 18.09, K7: 22.21, K7b: 23.9, K8a: 25.61, K8b: 26.71, K9: 27.59 };
export const T = 30.98;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const LANE = 1.7, CAT = [34.3, 1.11, 1.7];
const POVc = (c) => look([c[0] + 0.3, 1.25, c[1] + 0.35], [c[0] + 22, 1.0, c[1] + 0.35], 64);
const turn = (s) => { const R = 5.7, L = R * Math.PI / 2; if (s <= 26) return [s, LANE, 0]; if (s <= 26 + L) { const f = (s - 26) / R; return [26 + R * Math.sin(f), -4 + R * Math.cos(f), f, 0, s]; } return [31.7, -4 - (s - 26 - L), Math.PI / 2, 0, s]; };
const brake = (t, x0, x1, d) => { const u = cl(t / d); return [lerp(x0, x1, 1 - (1 - u) * (1 - u)), LANE, 0, u < 1 ? -0.035 : 0]; };
export const C = {
  K1: (t) => ({ ...look([8.5 + t * 0.06, 1.3, 8.6], [8.5, 0.8, 0.8], 55), studsN: 17 }),
  K2: (t) => ({ ...look([31.4 + t * 0.4, 1.3, 3.3], [34.3, 1.1, 1.7], 44), night: 1, studsN: 0 }),
  K3: (t) => ({ ...look([14, 3.5, 13], [24, 0.5, 0], 55), night: 1, studsN: 0, car: [15 + t * 2.6, LANE, 0] }),
  K3b: (t) => { const c = [21.4 + t * 2.2, LANE, 0]; return { ...POVc(c), night: 1, studsN: 0, car: c, pov: 1 }; },
  K4: (t) => { const cx = 27.2 + t * 0.6, u = 0; return { ...look(v3([cx + 1.6 + ease(cl(t / 2.5)) * 2.2, 1.4, 0.6 + ease(cl(t / 2.5)) * 0.6], [33.6, 3.4, 1.7], u), v3([34.3, 1.1, 1.7], [42, -18, 1.7], u), 40), night: 1, studsN: 0, hl: 14, car: t < 1.4 ? [cx, LANE, 0] : null }; },
  K5: (t) => ({ ...look([30.8, 0.9, 7.4], [32.8, 0.6, 1.7], 55), night: 1, studsN: 0, hl: 30, car: brake(t, 28.7, 32.05, 0.8), pebbles: t > 0.75 ? (t - 0.75) * 1.4 : -1 }),
  K6a: (t) => ({ ...look([12.4, 0.32, 1.0], [11.0, 0.05, 0.0], 42), night: 1, studs: 1, car: [-14 + t * 9, LANE, 0] }),
  K6b: (t) => ({ ...look([10, 13, 17], [28, 0, -5], 52), night: 0.8, flare: 1, studScale: 2.6, studs: cl(t / 2.6) * 0.75 + 0.15, car: turn(4 + t * 7.5) }),
  K7: (t) => { const c1 = [-34 + t * 16, LANE, 0]; return { ...look([c1[0] - 6, 1.5, 3.6], [c1[0] + 8, 1.0, 1.7], 56), night: 1, studs: 0.55, car1: c1 }; },
  K7b: (t) => { const c1 = [-6 + t * 13, LANE, 0]; return { ...POVc(c1), night: 1, studs: 0.55, car1: c1, pov1: 1 }; },
  K8a: (t) => ({ ...look([27.5, 0.45, -1.2], [12, 0.4, 0.8], 50), night: 1, studs: 1, flare: 1, car1: [16.5 + t * 8, LANE, 0] }),
  K8b: (t) => ({ ...look([30.8, 0.9, 7.4], [32.8, 0.6, 1.7], 55), night: 1, studs: 1, hl: 30, car1: brake(t, 28.9, 32.05, 0.6), pebbles: t > 0.5 ? (t - 0.5) * 1.4 : -1 }),
  K9: (t) => { const c1 = [-60 + t * 10, LANE, 0]; return { ...POVc(c1), night: 0, studs: 0, car1: c1, pov1: 1 }; },
};
const v3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const CATP = [[388, 440], [470, 480], [560, 500], [640, 480]], CATP2 = [[388, 440], [470, 470], [560, 470], [640, 450]];
export const SHOTS = [
  // 0.00 Percy hammers glass studs into the road; the mayor laughs
  { name: "K1", at: A.K1, scene: "cliff", p: C.K1, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.K1(t), hit = Math.floor(t * 3) % 2 === 0; return [PERCY(c, [7.1, 0, 0.7], { handR: H_HAMMER, face: { eyes: "squint", brows: "angry", mouth: "flat", look: [1, 1] }, pose: mix(crouch(0.7), { r: armLoop(t, [[0, [[212, 440], [300, 380], [360, 330], [390, 300]]], [0.17, [[212, 440], [300, 520], [380, 600], [420, 650]]], [0.33, [[212, 440], [300, 380], [360, 330], [390, 300]]]]), l: [[212, 440], [290, 560], [360, 640], [400, 690]] }) }),
      MAYOR(c, [9.9, 0, 1.8], { flip: true, face: t > 1.9 ? { eyes: "happy", brows: "up", mouth: "grin", stache: true } : { eyes: "smug", brows: "smug", mouth: "grin", stache: true }, pose: t > 1.9 && t < 4.9 ? mix(idle(t, 2), { r: [[212, 440], [150, 430], [90, 420], [40, 410]], l: HIPS }) : laughPose(t, 2) })]; },
    top: (t) => [<Label x={60} y={180} w={960} size={44} text="ЭТО ПРИДУМАЛА КОШКА 🐱" bg="#FFE45C" s={1} rot={-3} />, t < 1.9 ? <Boom x={60} y={1300} text="ТУК! ТУК!" s={Math.floor(t * 6) % 2 ? 1 : 0.9} col="#FFFFFF" rot={-5} size={80} w={500} /> : <Boom x={500} y={1300} text="ХА-ХА-ХА!" s={pop(t, 1.9, 9)} col="#FFE45C" rot={5} size={86} w={540} />] },
  // 5.31 it all started with a cat (night, fog, cat on a fence, eyes glowing)
  { name: "K2", at: A.K2, scene: "cliff", p: C.K2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.K2(t); return [catAt(c, ...CAT, { glow: 1, t })]; } },
  // 6.97 night, fog, Percy drives along the cliff
  { name: "K3", at: A.K3, scene: "cliff", p: C.K3, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }) },
  // 9.40 inside: two eyes flash in the headlights
  { name: "K3b", at: A.K3b, scene: "cliff", p: C.K3b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const c = C.K3b(t), p = proj(c, ...CAT), on = cl((t - 1.0) / 0.15); return [<Cab t={t} o="percy" hat={FLATCAP} wake={t > 1.1} />, on > 0 ? [P_(circ(p.px - 14, p.py, 14, 14), { fill: "#FFF27A", stroke: { width: 3, color: INK }, opacity: on }), P_(circ(p.px + 14, p.py, 14, 14), { fill: "#FFF27A", stroke: { width: 3, color: INK }, opacity: on }), P_(circ(p.px - 14, p.py, 34, 34), { fill: "#FFE45C", opacity: 0.35 * on }), P_(circ(p.px + 14, p.py, 34, 34), { fill: "#FFE45C", opacity: 0.35 * on })] : null, <Boom x={560} y={900} text="?!" s={pop(t, 1.15, 9)} col="#FFE45C" rot={6} size={120} w={300} />]; } },
  // 12.06 a cat on the fence — so that's the edge (crane up over the abyss)
  { name: "K4", at: A.K4, scene: "cliff", p: C.K4, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.K4(t); return [catAt(c, ...CAT, { glow: 1, t })]; } },
  // 14.61 he brakes a metre from the drop; pebbles fall; the cat puffs up
  { name: "K5", at: A.K5, scene: "cliff", p: C.K5, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 0.6 && t < 0.9 ? Math.sin(t * 100) * 10 : 0, y: 0 }),
    mid: (t) => { const c = C.K5(t); return [catAt(c, 34.3, 1.11, 0.2, { glow: t < 0.6 ? 1 : 0, fur: t > 0.7, t })]; },
    top: (t) => [<Boom x={120} y={300} text="СКРИИИП!" s={pop(t, 0.05, 9)} col="#FFFFFF" rot={-5} size={100} w={760} />, <Boom x={600} y={1250} text="ШШШ!" s={pop(t, 0.8, 9)} col="#F2A040" rot={6} size={90} w={380} />] },
  // 16.43 the invention: headlights hit a glass stud — it glows
  { name: "K6a", at: A.K6a, scene: "cliff", p: C.K6a, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={190} y={300} w={700} size={48} text="«КОШАЧЬИ ГЛАЗА»" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={-3} />] },
  // 18.09 the chain lights up ahead and shows where the road turns
  { name: "K6b", at: A.K6b, scene: "cliff", p: C.K6b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }) },
  // 22.21 a month later the mayor speeds towards the same cliff
  { name: "K7", at: A.K7, scene: "cliff", p: C.K7, enter: "whip", cam: () => ({ s: 1.0, x: Math.sin(0) * 0, y: 0 }),
    top: (t) => [<Label x={190} y={300} w={700} size={50} text="ЧЕРЕЗ МЕСЯЦ" bg="#FFFFFF" s={pop(t, 0.05, 9)} rot={-3} />] },
  // 23.90 the mayor in the cab, carefree, whistling
  { name: "K7b", at: A.K7b, scene: "cliff", p: C.K7b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} o="mayor" hat={TOPHAT} face={{ eyes: "happy", brows: "up", mouth: "o", stache: true }} steer={Math.sin(t * 2) * 0.2} />, <Boom x={560} y={880} text="♪ ♫" s={1} col="#FFFFFF" rot={Math.sin(t * 4) * 8} size={90} w={300} />] },
  // 25.61 the eyes flash
  { name: "K8a", at: A.K8a, scene: "cliff", p: C.K8a, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Boom x={160} y={300} text="ВСПЫХ!" s={pop(t, 0.1, 9)} col="#FFE45C" rot={-5} size={110} w={700} />] },
  // 26.71 he brakes at the edge
  { name: "K8b", at: A.K8b, scene: "cliff", p: C.K8b, enter: "cut", cam: (t) => ({ s: 1.0, x: t > 0.45 && t < 0.7 ? Math.sin(t * 100) * 10 : 0, y: 0 }),
    mid: (t) => { const c = C.K8b(t); return [catAt(c, 34.3, 1.11, 0.2, { glow: 1, t })]; },
    top: (t) => [<Boom x={120} y={300} text="СКРИИИП!" s={pop(t, 0.05, 9)} col="#FFFFFF" rot={-5} size={100} w={760} />] },
  // 27.59 now the mayor always drives with a cat (seat-belted); the cat yawns
  { name: "K9", at: A.K9, scene: "cliff", p: C.K9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} o="mayor" hat={TOPHAT} face={{ eyes: "open", brows: "sad", mouth: "flat", sweat: true, stache: true, look: [1, 0] }} armR={Math.floor(t * 2.5) % 2 ? CATP : CATP2} extra={<Cat2 x={560} y={1200 - 320} s={1.25} yawn={t > 2.2 ? cl((t - 2.2) / 0.3) : 0} belt t={t} />} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
