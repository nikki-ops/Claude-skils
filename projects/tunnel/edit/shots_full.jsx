// «Синие пещеры» — 28.93 s, Dipper. Three.js set: scenes3.js (tunnel).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.dor = { body: "#F26A1E", shade: "#C84E10", hat: null };
OUTFIT.boss = { body: "#3A3A4A", shade: "#26262E", hat: null, tie: "#D21E34" };
OUTFIT.drv = { body: "#6AB8EE", shade: "#3A88C0", hat: null };
OUTFIT.eng = { body: "#2F5FA8", shade: "#1F3F78", hat: null };
OUTFIT.t1 = { body: "#E86A9A", shade: "#B84A7A", hat: null };
OUTFIT.t2 = { body: "#4AC08A", shade: "#2A906A", hat: null };
OUTFIT.t3 = { body: "#FFB84A", shade: "#D8902A", hat: null };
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
function Cab({ t, who = "drv", sleep = 0, shake = 0, wake = false, steer = 0, party = false, spill = 0, face: faceO = null, armR = null, extra = null }) {
  const [dx, dy] = jit(t, shake * 9), nod = sleep * (12 + Math.sin(t * 2.2) * 8), sw = Math.sin(t * 3) * 12 + shake * Math.sin(t * 40) * 35;
  const face = wake ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : sleep > 0.5 ? { eyes: "happy", brows: "flat", mouth: "o" } : { eyes: "open", brows: "flat", mouth: "flat" };
  const face2 = faceO || face, Q = who === "boss" ? "boss" : "drv", hold = who === "boss" ? (party ? PARTY : WHITEHAT) : HAIR;
  return <frame x={dx} y={dy} width={1080} height={1920} layout="none">
    <rect x={-40} y={-40} width={1160} height={330} fill="#1E1A22" /><rect x={-40} y={270} width={1160} height={14} fill="#2E2A34" />
    {P_("M1080 270 L1080 1300 L960 1300 L1010 270 Z", { fill: "#1E1A22" })}
    <frame x={1080 * 0.5 - 40} y={270} width={80} height={200} layout="none" origin="top" animate={S(1, sw)}><rect x={38} y={0} width={4} height={90} fill="#E8E8E8" />{P_("M40 90 L10 150 L25 150 L0 200 L80 200 L55 150 L70 150 Z", { fill: "#3F9A4A", stroke: { width: 4, color: INK } })}</frame>
    {party ? [0, 1, 2].map((i) => [P_(`M${760 + i * 90} ${900 - i * 40} L${790 + i * 80} 1200`, { stroke: { width: 3, color: "#E8E8E8" } }), P_(circ(760 + i * 90, 860 - i * 40 + Math.sin(t * 3 + i) * 10, 55, 68), { fill: ["#E86A9A", "#FFE45C", "#6AB8EE"][i], stroke: { width: 6, color: INK } })]).flat() : null}
    <Toon env="skin" x={-60} y={470 + nod} s={1.25} o={Q} dur={4} sit face={face2} hold={hold} pose={{ l: [[212, 440], [210, 560], [300, 600], [380, 560]], r: armR || [[388, 440], [420, 560], [400, 620], [380, 600]], lean: -nod * 0.6 }} anim={[{ property: "rotation", from: sleep * 10, to: sleep * 10, at: 0, duration: 0.02 }]} />
    <rect x={-40} y={1180} width={1160} height={800} fill="#2A2A30" /><rect x={-40} y={1170} width={1160} height={30} fill="#3A3A42" />
    {[0, 1].map((i) => [P_(circ(620 + i * 170, 1330, 66, 66), { fill: "#111116", stroke: { width: 6, color: "#6A6A74" } }), P_(`M${620 + i * 170} 1330 L${620 + i * 170 + Math.cos(-2.4 + (i ? 1.2 : 0.4) + shake * Math.sin(t * 50) * 0.3) * 52} ${1330 + Math.sin(-2.4 + (i ? 1.2 : 0.4)) * 52}`, { stroke: { width: 6, color: "#FF5A4A", cap: "round" } })]).flat()}
    <rect x={880} y={1080} width={70} height={100} radius={10} fill="#FFFFFF" strokeColor={INK} strokeWidth={5} />{spill > 0 ? P_(`M915 1080 C${900 - spill * 60} ${1020 - spill * 80} ${860 - spill * 140} ${1060 - spill * 30} ${820 - spill * 160} 1180`, { stroke: { width: 22, color: "#6A3A1A", cap: "round" }, opacity: 0.9 }) : null}
    <frame x={110} y={960} width={440} height={440} layout="none" origin="center" animate={S(1, steer * 60 + shake * Math.sin(t * 45) * 8)}>{P_(circ(220, 220, 200, 200), { stroke: { width: 36, color: "#16161A" } })}{P_("M30 220 L410 220 M220 220 L220 420", { stroke: { width: 30, color: "#16161A", cap: "round" } })}{P_(circ(220, 220, 44, 44), { fill: "#2A2A30", stroke: { width: 6, color: "#444" } })}</frame>
  </frame>;
}

// ---------- props ----------
const H_WRENCH = [P_("M300 300 L300 170", { stroke: { width: 26, color: INK, cap: "round" } }), P_("M300 300 L300 170", { stroke: { width: 16, color: "#B8BCC4", cap: "round" } }), P_("M270 150 C270 110 330 110 330 150 L315 160 L315 140 L285 140 L285 160 Z", { fill: "#B8BCC4", stroke: { width: 6, color: INK } })];
const BANDAGE = [P_("M150 95 C200 60 400 60 450 95 L455 140 C400 110 200 110 145 140 Z", { fill: "#FFFFFF", stroke: { width: 6, color: INK } }), P_("M430 100 L480 70 M440 120 L490 120", { stroke: { width: 10, color: "#FFFFFF", cap: "round" } }), P_("M180 450 L420 590", { stroke: { width: 40, color: "#FFFFFF", cap: "round" } }), P_("M180 450 L420 590", { stroke: { width: 4, color: "#C8C8C8" } })];
const H_CAST = [<rect x={250} y={250} width={100} height={110} radius={30} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />];
const H_PAPER = [<rect x={230} y={210} width={140} height={180} radius={6} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P_("M255 250 L345 250 M255 280 L345 280 M255 310 L320 310", { stroke: { width: 5, color: "#9A9A9A" } })];
const PAIN = [[212, 440], [200, 560], [260, 700], [320, 760]];
const THUMB = [[388, 440], [440, 380], [470, 320], [480, 270]];
const BILLS = (t, t0) => (t < t0 ? [] : Array.from({ length: 10 }, (_, k) => { const u = t - t0, x = 140 + rnd(k) * 800 + Math.sin(u * 3 + k) * 40, y = -80 + u * (420 + rnd(k + 9) * 260); return <frame x={x} y={y} width={120} height={60} layout="none" origin="center" animate={S(1, Math.sin(u * 5 + k) * 40)}><rect x={0} y={0} width={120} height={60} radius={6} fill="#8FD06A" strokeColor={INK} strokeWidth={5} /><text x={0} y={8} width={120} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={36} color="#2F6A2A">₽</text></frame>; }));
const GLINT = (c, t, on) => on <= 0 ? [] : [[0.3, 0.3], [0.3, -0.3], [-0.3, 0.3], [-0.3, -0.3]].map(([bx, bz], k) => { const p = proj(c, PX + bx, 0.55, BPZ + bz), a = 0.5 + 0.5 * Math.sin(t * 12 + k * 1.7), r = 26 + 22 * a; return P_(`M${p.px} ${p.py - r} L${p.px + 7} ${p.py - 7} L${p.px + r} ${p.py} L${p.px + 7} ${p.py + 7} L${p.px} ${p.py + r} L${p.px - 7} ${p.py + 7} L${p.px - r} ${p.py} L${p.px - 7} ${p.py - 7} Z`, { fill: "#FFF6C0", stroke: { width: 4, color: INK }, opacity: on }); });

const ENG = MK("eng", 1.75, HARDHAT, { eyes: "squint", brows: "angry", mouth: "flat" });
const TUR = (o, hair) => MK(o, 1.7, hair, { eyes: "happy", brows: "up", mouth: "grin" });
const T1 = TUR("t1", HAIR), T2 = TUR("t2", [P_("M150 110 C160 10 440 10 450 110 C420 70 180 70 150 110 Z", { fill: "#E8C040", stroke: { width: 8, color: INK } })]), T3 = TUR("t3", HAIR);
const H_DRILL = [<rect x={280} y={262} width={170} height={70} radius={14} fill="#F2C14E" strokeColor={INK} strokeWidth={6} />, <rect x={300} y={226} width={40} height={40} radius={6} fill="#333338" strokeColor={INK} strokeWidth={5} />, P_("M450 297 L560 297", { stroke: { width: 16, color: INK, cap: "round" } }), P_("M450 297 L556 297", { stroke: { width: 8, color: "#B8BCC4", cap: "round" } })];
const H_PHONE = [<rect x={262} y={220} width={70} height={120} radius={12} fill="#16161A" strokeColor={INK} strokeWidth={5} />, <rect x={270} y={232} width={54} height={92} radius={6} fill="#8AC8FF" />];
const ARM_FWD = [[212, 440], [300, 440], [380, 430], [440, 420]], SELFIE = [[212, 440], [150, 360], [100, 280], [80, 220]];
const ROCKS = (p, t, n = 8, dir = -1) => Array.from({ length: n }, (_, k) => { const u = (t * 3 + k / n) % 1, a = (rnd(k) - 0.5) * 1.6, x = p[0] + dir * u * (120 + rnd(k + 3) * 200), y = p[1] - Math.sin(u * Math.PI) * (80 + rnd(k + 5) * 120) + u * 80 + a * 40, r = 10 + rnd(k + 7) * 14; return P_(`M${x - r} ${y} L${x - r * 0.3} ${y - r} L${x + r} ${y - r * 0.4} L${x + r * 0.6} ${y + r} Z`, { fill: "#7A7470", stroke: { width: 4, color: INK }, opacity: 1 - u * 0.3 }); });
const TINT = (a, col = "#3A6CFF") => (a > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={col} opacity={a} /> : null);
const BUBBLE = (x, y, s, t) => s <= 0.01 ? null : <frame x={x} y={y} width={360} height={300} layout="none" origin="center" animate={S(s, 0)}>
  {P_(circ(40, 270, 14, 14), { fill: "#FFFFFF", stroke: { width: 5, color: INK } })}{P_(circ(80, 230, 22, 22), { fill: "#FFFFFF", stroke: { width: 5, color: INK } })}
  {P_(circ(210, 120, 150, 110), { fill: "#FFFFFF", stroke: { width: 7, color: INK } })}
  {Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4 + t * 2; return P_(`M${210 + Math.cos(a) * 50} ${120 + Math.sin(a) * 50} L${210 + Math.cos(a) * 80} ${120 + Math.sin(a) * 80}`, { stroke: { width: 10, color: "#FFB020", cap: "round" } }); })}
  {P_(circ(210, 120, 40, 40), { fill: "#FFD34A", stroke: { width: 6, color: INK } })}</frame>;

const A = { H1: 0, H2: 2.37, H3: 3.23, H3b: 5.4, H4: 7.99, H5: 10.09, H6: 12.1, H6b: 14.45, H7: 16.18, H8: 17.44, H8b: 18.93, H9: 21.65, H10: 23.75, H11: 25.72, H12: 28.73 };
export const T = 28.93;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const POV = (car) => look([car[0] + 0.3, 1.25, car[1] + 0.35], [car[0] + 22, 1.4, car[1] + 0.35], 64);
const LANE = 1.7;
const ON1 = (t) => cl((t - 1.95) / 0.25);
export const C = {
  H1: (t) => ({ ...look([-0.6, 1.6, 7.9], [2.6, 1.4, 10.6], 56), cave: [ON1(t), 1, 1], camL: 22 }),
  H2: (t) => ({ ...look([-7 + t * 0.6, 2.0, 1.5], [3, 2.6, 9], 62), cave: 1 }),
  H3: (t) => { const car = [-210 + t * 24, LANE]; return { ...look([car[0] - 8, 2.6, LANE - 0.6], [car[0] + 10, 1.2, LANE], 58), car, cave: 1 }; },
  H3b: (t) => { const car = [-150 + t * 20, LANE]; return { ...POV(car), car, pov: 1, cave: 1 }; },
  H4: (t) => ({ ...look([-49, 1.8, 0.6], [-40, 2.8, 0.9], 50), cave: 1 }),
  H5: (t) => { const car = [-54 + t * 12, LANE]; return { ...POV(car), car, pov: 1, cave: 1 }; },
  H6: (t) => ({ ...look([-2.6, 1.6, 2.0], [0.6, 1.4, 3.8], 52), carved: 0, cave: 0 }),
  H6b: (t) => ({ ...look([-7 + t * 0.6, 2.0, 1.5], [3, 2.6, 9], 62), cave: [cl((t - 0.62) / 0.2), 1, 1] }),
  H7: (t) => { const car = [20 + t * 18, LANE]; return { ...POV(car), car, pov: 1, cave: 1 }; },
  H8: (t) => { const car = [68 + t * 15, LANE]; return { ...look([car[0] - 7, 2.6, LANE - 0.8], [car[0] + 8, 1.4, LANE], 60), car, cave: 1 }; },
  H8b: (t) => { const car = [92 + t * 5, LANE]; return { ...POV(car), car, pov: 1, cave: 1 }; },
  H9: (t) => { const x = -30 + t * 110; return { ...look([x, 2.6, 0.4], [x + 20, 2.0, 0.4], 62), cave: 1 }; },
  H10: (t) => ({ ...look([-300 + t * 1.5, 3.6, -9], [-262, 5.8, 0], 56), outside: 1, car: [-296 + t * 11, LANE], cave: 1 }),
  H11: (t) => ({ ...look([-5.5 + t * 0.3, 1.6, -10.5], [-5.5, 0.4, 2.0], 62), cave: 1, jam: 1, signDown: 1 }),
};
const zz = (t) => Zz(430, 520, t);
export const SHOTS = [
  // 0.00 the engineer drills the rock in a dark cave — and switches on the dawn
  { name: "H1", at: A.H1, scene: "tun", p: C.H1, cam: (t) => ({ s: 1.0, x: t < 1.95 ? Math.sin(t * 70) * 6 : 0, y: t < 1.95 ? Math.sin(t * 53) * 5 : 0 }),
    mid: (t) => { const c = C.H1(t), st = stand(c, 2.2, 0, 10.4, 1.75), tip = toS(st, 560, 300 + 0); return [...(t < 1.95 ? ROCKS(tip, t, 9, -1) : []), ENG(c, [2.2, 0, 10.4], { handR: H_DRILL, face: t < 1.95 ? { eyes: "squint", brows: "angry", mouth: "flat" } : { eyes: "shock", brows: "up", mouth: "o" }, pose: mix(idle(t, 1), { r: ARM_FWD, l: [[212, 440], [290, 470], [350, 470], [400, 460]], bob: t < 1.95 ? Math.sin(t * 60) * 6 : 0 }) })]; },
    top: (t) => [<Label x={60} y={180} w={960} size={44} text="РАССВЕТ ВНУТРИ СКАЛЫ" bg="#8AC8FF" s={1} rot={-3} />, t < 1.95 ? <Boom x={420} y={1330} text="ДЫДЫДЫДЫ!" s={Math.floor(t * 8) % 2 ? 1 : 0.92} col="#FFFFFF" rot={5} size={80} w={600} /> : <Boom x={240} y={1330} text="ЩЁЛК!" s={pop(t, 1.95, 9)} col="#8AC8FF" rot={-5} size={110} w={600} />] },
  // 2.37 wide: the blue cave inside the mountain
  { name: "H2", at: A.H2, scene: "tun", p: C.H2, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.H2(t); return [ENG(c, [2.2, 0, 10.4], { handR: H_DRILL, face: { eyes: "smug", brows: "up", mouth: "grin" }, pose: mix(idle(t, 1), { r: CHEST, l: HIPS }) })]; } },
  // 3.23 the tunnel: 24 km of the same grey walls (chase cam, lamps whizzing)
  { name: "H3", at: A.H3, scene: "tun", p: C.H3, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={290} y={300} w={500} size={64} text="24 КМ" bg="#FFFFFF" s={pop(t, 0.9, 9)} rot={-3} />] },
  // 5.40 inside: the driver nods off
  { name: "H3b", at: A.H3b, scene: "tun", p: C.H3b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} sleep={key([[0, 0], [1.0, 0.5], [1.4, 0.1], [2.2, 1]], t)} />, ...zz(t)] },
  // 7.99 the boss hangs a sign «НЕ СПАТЬ!»
  { name: "H4", at: A.H4, scene: "tun", p: C.H4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.H4(t); return [BOSS(c, [-44.5, 0, 1.3], { face: { eyes: "smug", brows: "smug", mouth: "grin", stache: true }, pose: mix(idle(t, 2), { r: UPA, l: HIPS }) })]; },
    top: (t) => [<Boom x={560} y={1300} text="ГОТОВО!" s={pop(t, 1.2, 9)} col="#FFFFFF" rot={5} size={80} w={440} />] },
  // 10.09 cars drive under it... and fall asleep anyway
  { name: "H5", at: A.H5, scene: "tun", p: C.H5, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} sleep={key([[0, 0.3], [0.8, 0.2], [1.3, 1]], t)} />, ...(t > 1.0 ? zz(t) : [])] },
  // 12.10 the engineer takes a jackhammer to the tunnel wall
  { name: "H6", at: A.H6, scene: "tun", p: C.H6, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 70) * 7, y: Math.sin(t * 53) * 6 }),
    mid: (t) => { const c = C.H6(t), st = stand(c, 0.2, 0, 3.4, 1.75), tip = toS(st, 560, 300); return [...ROCKS(tip, t, 10, -1), ENG(c, [0.2, 0, 3.4], { handR: H_DRILL, face: { eyes: "squint", brows: "angry", mouth: "flat", sweat: true }, pose: mix(idle(t, 1), { r: ARM_FWD, l: [[212, 440], [290, 470], [350, 470], [400, 460]], bob: Math.sin(t * 60) * 6 }) })]; },
    top: (t) => [<Boom x={120} y={300} text="ДЫДЫДЫДЫ!" s={Math.floor(t * 8) % 2 ? 1 : 0.92} col="#FFFFFF" rot={-4} size={100} w={840} />] },
  // 14.45 the carved cave — switch: blue dawn ×3
  { name: "H6b", at: A.H6b, scene: "tun", p: C.H6b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.H6b(t); return [ENG(c, [2.2, 0, 10.4], { face: t > 0.62 ? { eyes: "happy", brows: "up", mouth: "grin" } : { eyes: "open", brows: "flat", mouth: "flat" }, pose: mix(idle(t, 1), { r: t > 0.5 ? UPA : HIPS, l: HIPS }) })]; },
    top: (t) => [<Boom x={240} y={300} text="ЩЁЛК!" s={pop(t, 0.62, 0.7)} col="#8AC8FF" rot={-5} size={110} w={600} />, <Label x={340} y={300} w={400} size={70} text="×3" bg="#FFE45C" s={pop(t, 1.3, 9)} rot={-4} />] },
  // 16.18 driver nods off again
  { name: "H7", at: A.H7, scene: "tun", p: C.H7, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Cab t={t} sleep={key([[0, 0.2], [0.6, 0.7], [1.1, 1]], t)} />, ...zz(t)] },
  // 17.44 the car rolls into the blue cave
  { name: "H8", at: A.H8, scene: "tun", p: C.H8, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }) },
  // 18.93 blue floods the cab — the brain thinks it's morning — eyes open
  { name: "H8b", at: A.H8b, scene: "tun", p: C.H8b, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const w = t > 1.76; return [<Cab t={t} sleep={w ? 0 : 1} wake={w && t < 2.2} face={w && t >= 2.2 ? { eyes: "happy", brows: "up", mouth: "grin" } : null} />, TINT(0.22), BUBBLE(520, 380, t > 0.3 && t < 1.8 ? pop(t, 0.3, 9) : 0, t), ...(w ? [] : zz(t)), <Boom x={560} y={900} text="УТРО?!" s={w ? pop(t, 1.76, 9) : 0} col="#FFE45C" rot={6} size={90} w={440} />]; } },
  // 21.65 every 6 km — a new dawn (fly-through)
  { name: "H9", at: A.H9, scene: "tun", p: C.H9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }) },
  // 23.75 the real Lærdal tunnel, Norway
  { name: "H10", at: A.H10, scene: "tun", p: C.H10, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }) },
  // 25.72 the problem: everyone stops in the caves to take photos; the boss is stuck honking
  { name: "H11", at: A.H11, scene: "tun", p: C.H11, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.H11(t); return [
      T1(c, [-3.9, 0, -4.6], { flip: true, handR: H_PHONE, pose: mix(idle(t, 1), { r: SELFIE, l: [[212, 440], [150, 400], [120, 330], [150, 270]] }) }),
      T2(c, [-6.3, 0, -4.0], { flip: false, handR: H_PHONE, pose: mix(idle(t, 3), { r: ARM_FWD, l: HIPS }) }),
      T3(c, [-5.1, 0, -6.4], { flip: false, handR: H_PHONE, pose: mix(idle(t, 4), { r: SELFIE, l: UPA }) }),
      BOSS(c, [-7.6, 0, -2.6], { face: { eyes: "squint", brows: "angry", mouth: "talk", talk: [[0, 9]], stache: true, sweat: true }, pose: mix(idle(t, 2), { r: [[212, 440], [150, 380], [110, 300], [130, 230]], l: HIPS, bob: Math.abs(Math.sin(t * 7)) * -14 }) })]; },
    top: (t) => [<Boom x={560} y={760} text="БИП-БИП!" s={Math.floor(t * 3) % 2 ? 1 : 0.9} col="#FF5A4A" rot={-6} size={80} w={460} />, <Flash a={(t > 2.2 && t < 2.28) || (t > 2.6 && t < 2.68) ? 0.75 : 0} col="#FFFFFF" />, <Boom x={300} y={300} text="ЧИЗ!" s={pop(t, 2.2, 9)} col="#FFFFFF" rot={4} size={110} w={480} />] },
  // 28.73 loop to the start
  { name: "H12", at: A.H12, scene: "tun", p: () => C.H1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), mid: () => SHOTS[0].mid(0), top: () => SHOTS[0].top(0) },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
