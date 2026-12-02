// Juliane Koepcke long-form, landscape 1920x1080. One shot list for RU and EN: times come from the language picked by WORDS (…/en/… → EN).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, stand as idle, walk, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
const EN = (process.env.WORDS || "").includes("/en/");
const tr = (ru, en) => (EN ? en : ru);
const lerp = (a, b, u) => a + (b - a) * u, cl = (u) => (u < 0 ? 0 : u > 1 ? 1 : u), ease = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const key = (kf, t) => { if (t <= kf[0][0]) return kf[0][1]; for (let i = 0; i < kf.length - 1; i++) { const [a, va] = kf[i], [b, vb] = kf[i + 1]; if (t < b) return lerp(va, vb, ease((t - a) / (b - a))); } return kf[kf.length - 1][1]; };
const pop = (t, t0, len = 0.6) => (t < t0 || t > t0 + len ? 0 : t < t0 + 0.08 ? (t - t0) / 0.08 * 1.25 : t < t0 + 0.16 ? lerp(1.25, 1.0, (t - t0 - 0.08) / 0.08) : 1);
const circ = (cx, cy, rx, ry = rx) => { const k = 0.5523, ox = rx * k, oy = ry * k; return `M${cx} ${cy - ry} C${cx + ox} ${cy - ry} ${cx + rx} ${cy - oy} ${cx + rx} ${cy} C${cx + rx} ${cy + oy} ${cx + ox} ${cy + ry} ${cx} ${cy + ry} C${cx - ox} ${cy + ry} ${cx - rx} ${cy + oy} ${cx - rx} ${cy} C${cx - rx} ${cy - oy} ${cx - ox} ${cy - ry} ${cx} ${cy - ry} Z`; };
const P_ = (d, o = {}) => <path d={d} x={0} y={0} {...o} />;
const S = (s, r = 0) => [{ property: "scale", from: s, to: s, at: 0, duration: 0.02 }, { property: "rotation", from: r, to: r, at: 0, duration: 0.02 }];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const proj = (c, X, Y, Z) => { const ro = [c.cx, c.cy, c.cz], ww = nrm(sub([c.tx, c.ty, c.tz], ro)), uu = nrm(crs(ww, [0, 1, 0])), vv = crs(uu, ww), d = sub([X, Y, Z], ro), z = dot(d, ww), f = 1 / Math.tan((c.fov ?? 50) * Math.PI / 360);
  return { px: 960 + dot(d, uu) / z * f * 540, py: 540 - dot(d, vv) / z * f * 540, z, f }; };
const stand = (c, X, Y, Z, H = 1.7) => { const p = proj(c, X, Y, Z), s = H * p.f * 540 / (p.z * 985); return { x: p.px - 300, y: p.py - 500 - 485 * s, s }; };
const toS = (st, lx, ly) => [st.x + 300 + (lx - 300) * st.s, st.y + 500 + (ly - 500) * st.s];
const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

function Boom({ x, y, text, s = 1, rot = -6, col = "#FFD34A", size = 96, w = 900 }) {
  if (s <= 0.01) return null;
  return <frame x={x} y={y} width={w} height={size * 1.8} layout="none" origin="center" animate={S(s, rot)}>
    <text x={6} y={10} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color="#1E1418">{text}</text>
    <text x={0} y={0} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color={col} strokeColor="#1E1418" strokeWidth={6}>{text}</text></frame>;
}
function Label({ x = 60, y = 50, text, s = 1, w = 520, bg = "#FFFFFF", fg = "#1E1418", size = 50, rot = -2 }) {
  if (s <= 0.01) return null;
  return <frame x={x} y={y} width={w} height={size * 1.7} layout="none" origin="center" animate={S(s, rot)}>
    <rect x={8} y={10} width={w} height={size * 1.6} radius={18} fill="#1E1418" /><rect x={0} y={0} width={w} height={size * 1.6} radius={18} fill={bg} strokeColor="#1E1418" strokeWidth={7} />
    <text x={0} y={size * 0.28} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color={fg}>{text}</text></frame>;
}
const BoomC = (t, t0, text, col = "#FFD34A", size = 96, y = 130, rot = -4, dx = 0) => { const w = Math.min(1700, text.length * size * 0.72 + 120); return <Boom x={960 - w / 2 + dx} y={y} w={w} text={text} s={pop(t, t0, 99)} col={col} size={size} rot={rot} />; };
const LabelL = (t, t0, text, bg = "#FFFFFF", size = 50, x = 60, y = 50) => { const w = Math.min(1500, text.length * size * 0.7 + 90); return <Label x={x} y={y} w={w} text={text} s={pop(t, t0, 99)} bg={bg} size={size} />; };
const Day = (t, n) => LabelL(t, 0.05, tr("ДЕНЬ " + n, "DAY " + n), "#FFE45C", 56);
const Flash = (a, col = "#F4F8FF") => (a > 0.01 ? <rect x={0} y={0} width={1920} height={1080} fill={col} opacity={a} /> : null);
const Black = (a) => (a > 0.01 ? <rect x={0} y={0} width={1920} height={1080} fill="#000000" opacity={Math.min(1, a)} /> : null);
const Bolt = ({ a, b, t, seed = 0, w = 12, col = "#FFF6A0" }) => { const n = 7, f = Math.floor(t * 15) + seed * 13; let d = `M${a[0]} ${a[1]}`;
  for (let i = 1; i < n; i++) { const u = i / n, nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny) || 1, o = (rnd(f + i) - 0.5) * 120; d += ` L${lerp(a[0], b[0], u) + nx / l * o} ${lerp(a[1], b[1], u) + ny / l * o}`; }
  d += ` L${b[0]} ${b[1]}`; return [P_(d, { stroke: { width: w + 12, color: "#1E1418", cap: "round", join: "round" } }), P_(d, { stroke: { width: w, color: col, cap: "round", join: "round" } })]; };
const Rain = (t, a = 0.5) => Array.from({ length: 70 }, (_, i) => { const x = (rnd(i) * 2200 + t * 300) % 2200 - 140, y = (rnd(i + 50) * 1300 + t * 2600) % 1300 - 150; return P_(`M${x} ${y} L${x - 30} ${y + 90}`, { stroke: { width: 4, color: "#CFE0FF", cap: "round" }, opacity: a }); });
const Speed = (t, a = 0.6) => Array.from({ length: 34 }, (_, i) => { const x = rnd(i * 3) * 1920, y = 1200 - ((rnd(i + 7) * 1400 + t * 3200) % 1500), l = 120 + rnd(i) * 200; return P_(`M${x} ${y} L${x} ${y + l}`, { stroke: { width: 5 + rnd(i + 2) * 6, color: "#FFFFFF", cap: "round" }, opacity: a * (0.4 + rnd(i + 9) * 0.6) }); });
const Sepia = () => [<rect x={0} y={0} width={1920} height={1080} fill="#B0844A" opacity={0.32} />, <rect x={0} y={0} width={1920} height={1080} fill="none" strokeColor="#3A2A1A" strokeWidth={60} opacity={0.35} />];
const Shake = (t, a = 10) => ({ s: 1.03, x: Math.sin(t * 70) * a, y: Math.cos(t * 55) * a * 0.6 });
const C0 = { s: 1, x: 0, y: 0 };
const Zzz = (x, y, t) => [0, 1, 2].map((i) => { const u = (t * 0.6 + i / 3) % 1; return <text x={x + u * 90} y={y - u * 160} width={120} fontFamily="Montserrat" fontWeight={800} fontSize={40 + u * 40} color="#FFFFFF" strokeColor="#1E1418" strokeWidth={5} opacity={1 - u}>Z</text>; });

// ---- poses ----
const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]];
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], SHOW = [[212, 440], [170, 520], [225, 545], [280, 530]], REACH = [[212, 440], [130, 460], [70, 470], [20, 450]];
const HUG = [[212, 440], [210, 480], [250, 490], [290, 470]], CHEER = [[212, 440], [140, 360], [130, 250], [150, 150]];
const EARS = [[212, 440], [140, 400], [130, 300], [170, 250]], MOUTH = [[212, 440], [150, 400], [170, 330], [235, 320]], WAVE = [[212, 440], [100, 440], [70, 360], [90, 280]];
const LIFT = [[212, 440], [150, 470], [140, 430], [160, 380]];
// ---- looks ----
OUTFIT.jul = { body: "#F4E6A8", shade: "#D6C482", hat: null };
OUTFIT.mom = { body: "#6AB8EE", shade: "#3A88C0", hat: null };
OUTFIT.dad = { body: "#C8A46A", shade: "#9A7A44", hat: "straw" };
OUTFIT.jul2 = { body: "#8FA05A", shade: "#6A7A3A", hat: null };
OUTFIT.lj1 = { body: "#C84A3A", shade: "#8A2A22", hat: "cap", plaid: true };
OUTFIT.lj2 = { body: "#5A7A3A", shade: "#3A5A2A", hat: "straw" };
OUTFIT.lj3 = { body: "#3A6AA8", shade: "#2A4A80", hat: null };
const EXTRA = [["#E86A7A", "#B84A5A"], ["#B79AEA", "#8A6CC4"], ["#F2C14E", "#C8962A"], ["#5ED5C6", "#3AA89A"], ["#E8C0D0", "#C090A8"], ["#8FD06A", "#5FA048"], ["#9AA0A8", "#6A7078"]];
EXTRA.forEach(([b, s], i) => (OUTFIT["ex" + i] = { body: b, shade: s, hat: null }));
const HAIR_J = [P_("M150 140 C140 20 460 20 450 140 C470 210 482 300 472 392 C446 384 430 330 432 210 C400 128 206 128 168 210 C170 330 154 384 128 392 C118 300 130 210 150 140 Z", { fill: "#F2D06A", stroke: { width: 8, color: INK, join: "round" } }), P_("M190 70 C250 40 330 40 410 80", { stroke: { width: 6, color: "#C8A040", cap: "round" } })];
const HAIR_J2 = [P_("M150 150 C140 20 460 20 450 150 C466 210 470 270 458 310 C440 300 432 260 434 200 C400 120 206 120 168 200 C170 260 160 300 142 310 C130 270 134 210 150 150 Z", { fill: "#C8A050", stroke: { width: 8, color: INK, join: "round" } })];
const HAIR_MOM = [P_("M150 150 C150 30 450 30 450 150 C420 100 360 90 300 92 C240 90 180 100 150 150 Z", { fill: "#6A4A2A", stroke: { width: 8, color: INK } }), P_(circ(300, 30, 56, 44), { fill: "#6A4A2A", stroke: { width: 8, color: INK } })];
const BEARD = [P_("M182 300 C186 420 414 420 418 300 C400 350 370 372 300 372 C230 372 200 350 182 300 Z", { fill: "#7A5232", stroke: { width: 7, color: INK } })];
const HAIR_K = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const MK = (o, H, hold, base, tint = null) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} tint={opt.tint || tint} face={{ ...base, ...opt.face }} hold={opt.hold || (typeof hold === "function" ? hold(opt) : hold)} anim={opt.anim || []} pose={opt.pose} handR={opt.handR || []} handL={opt.handL || []} />; };
const GIRL = MK("jul", 1.62, HAIR_J, { eyes: "open", brows: "flat", mouth: "flat" });
const MOM = MK("mom", 1.62, HAIR_MOM, { eyes: "open", brows: "flat", mouth: "smirk", glasses: true });
const DAD = MK("dad", 1.82, BEARD, { eyes: "open", brows: "flat", mouth: "flat", stache: true });
const JUL2 = MK("jul2", 1.66, HAIR_J2, { eyes: "happy", brows: "up", mouth: "smirk", glasses: true });
const LJ = ["lj1", "lj2", "lj3"].map((o, i) => MK(o, 1.74 + i * 0.05, i === 2 ? HAIR_K : [], { eyes: "open", brows: "flat", mouth: "flat", stache: i !== 1 }));
const EXT = EXTRA.map((_, i) => MK("ex" + i, 1.55 + (i % 3) * 0.08, i % 2 ? HAIR_K : [], { eyes: "open", brows: "up", mouth: "flat", glasses: i % 3 === 2 }));
// lying toon: rotate 90° around its middle, then drop to the floor
const lie = (F, c, Pp, opt = {}, H = 1.62) => F(c, [Pp[0], (Pp[1] || 0) - H * 0.4, Pp[2]], { ...opt, anim: [{ property: "rotation", from: opt.dir ?? 90, to: opt.dir ?? 90, at: 0, duration: 0.02 }] });
// sitting on the ground/floor: legs forward, hips dropped to the floor
const SITG = { legL: [[255, 690], [210, 720], [150, 740], [96, 736]], legR: [[345, 690], [300, 735], [240, 760], [186, 752]] };
const sitg = (F, c, Pp, opt = {}, H = 1.62) => F(c, [Pp[0], (Pp[1] || 0) - H * 0.28, Pp[2]], { ...opt, pose: { ...(opt.pose || {}), ...SITG } });

// ---- props (local toon px, hand at 300,300) ----
const H_CANDY = [<rect x={240} y={230} width={120} height={110} radius={14} fill="#E8407A" strokeColor={INK} strokeWidth={6} />, ...[[262, 262, "#FFE45C"], [300, 290, "#6AD0FF"], [336, 260, "#9AE070"], [282, 318, "#FFFFFF"], [330, 316, "#FF9A3A"]].map(([x, y, c]) => P_(circ(x, y, 13, 10), { fill: c, stroke: { width: 4, color: INK } }))];
const H_CANDY_E = [<rect x={240} y={330} width={120} height={60} radius={10} fill="#E8407A" strokeColor={INK} strokeWidth={6} />, P_("M250 330 L240 300 M300 330 L300 296 M350 330 L360 300", { stroke: { width: 5, color: INK, cap: "round" } })];
const H_CAN = [<rect x={230} y={220} width={130} height={160} radius={14} fill="#D21E34" strokeColor={INK} strokeWidth={7} />, <rect x={330} y={196} width={28} height={30} radius={6} fill="#C8C8C8" strokeColor={INK} strokeWidth={5} />, P_("M250 260 L340 260", { stroke: { width: 8, color: "#F2F2F2" } })];
const frog = (x, y, s, col, spot) => [P_(circ(x, y, 60 * s, 42 * s), { fill: col, stroke: { width: 6, color: INK } }), P_(circ(x - 30 * s, y - 38 * s, 18 * s), { fill: col, stroke: { width: 5, color: INK } }), P_(circ(x + 30 * s, y - 38 * s, 18 * s), { fill: col, stroke: { width: 5, color: INK } }),
  P_(circ(x - 30 * s, y - 40 * s, 8 * s), { fill: INK }), P_(circ(x + 30 * s, y - 40 * s, 8 * s), { fill: INK }), P_(`M${x - 26 * s} ${y + 6 * s} C${x - 10 * s} ${y + 20 * s} ${x + 10 * s} ${y + 20 * s} ${x + 26 * s} ${y + 6 * s}`, { stroke: { width: 5, color: INK, cap: "round" } }),
  ...(spot ? [[-25, 15], [20, 22], [35, -5], [-40, -8]].map(([dx, dy]) => P_(circ(x + dx * s, y + dy * s, 9 * s), { fill: spot })) : [])];
const H_FROG_P = frog(300, 280, 1, "#2F7AE8", "#1E1418"), H_FROG_OK = frog(300, 280, 1, "#7AC83A", null);
const H_JAR = [<rect x={240} y={200} width={120} height={150} radius={18} fill="#CFEFFF" strokeColor={INK} strokeWidth={6} opacity={0.9} />, <rect x={234} y={188} width={132} height={26} radius={6} fill="#8A5A30" strokeColor={INK} strokeWidth={5} />, ...frog(300, 300, 0.55, "#2F7AE8", "#1E1418")];
const H_NET = [P_("M300 300 L300 40", { stroke: { width: 10, color: "#8A5A30", cap: "round" } }), P_(circ(300, 0, 70, 50), { fill: "#FFFFFF", stroke: { width: 6, color: INK }, opacity: 0.8 })];
const H_BINO = [<rect x={236} y={250} width={56} height={80} radius={16} fill="#2A2A2A" strokeColor={INK} strokeWidth={5} />, <rect x={308} y={250} width={56} height={80} radius={16} fill="#2A2A2A" strokeColor={INK} strokeWidth={5} />, <rect x={286} y={270} width={28} height={24} fill="#4A4A4A" />];
const H_BOOK = [<rect x={240} y={240} width={120} height={150} radius={8} fill="#2F8A4A" strokeColor={INK} strokeWidth={6} />, <rect x={256} y={260} width={88} height={18} fill="#F2E6C8" />];
const Dog = (c, P, t, s0 = 1, wag = 0) => { const p = proj(c, P[0], P[1] || 0, P[2]), s = 0.55 * p.f * 540 / p.z / 220 * s0, w = Math.sin(t * 18) * 20 * wag;
  return <frame x={p.px - 130} y={p.py - 220} width={260} height={220} layout="none" origin="bottom" animate={S(s)}>
    {P_(`M210 120 C${240 + w} 90 ${250 + w} 60 ${236 + w} 40`, { stroke: { width: 14, color: INK, cap: "round" } })}
    {P_(circ(140, 140, 90, 50), { fill: "#B07A3A", stroke: { width: 7, color: INK } })}{P_("M80 170 L76 218 M120 180 L118 218 M170 180 L172 218 M205 165 L210 218", { stroke: { width: 16, color: INK, cap: "round" } })}
    {P_(circ(60, 90, 52, 44), { fill: "#B07A3A", stroke: { width: 7, color: INK } })}{P_("M30 60 C10 70 6 120 26 130 C40 110 40 80 36 62 Z M86 56 C110 62 116 110 98 122 C86 104 84 80 84 60 Z", { fill: "#7A4A22", stroke: { width: 5, color: INK } })}
    {P_(circ(46, 86, 6, 8), { fill: INK })}{P_(circ(72, 86, 6, 8), { fill: INK })}{P_(circ(58, 110, 12, 9), { fill: INK })}</frame>; };
const Snake = (x, y, t, s = 1) => { const ph = t * 6; let d = `M${x} ${y}`; for (let i = 1; i <= 8; i++) d += ` L${x + i * 30 * s} ${y + Math.sin(ph + i * 0.9) * 22 * s}`; const hx = x + 8 * 30 * s, hy = y + Math.sin(ph + 8 * 0.9) * 22 * s;
  return [P_(d, { stroke: { width: 34 * s, color: INK, cap: "round", join: "round" } }), P_(d, { stroke: { width: 24 * s, color: "#6AB83A", cap: "round", join: "round" } }), P_(circ(hx + 10 * s, hy, 26 * s, 18 * s), { fill: "#6AB83A", stroke: { width: 6, color: INK } }), P_(circ(hx + 18 * s, hy - 6 * s, 5 * s), { fill: INK }), P_(`M${hx + 34 * s} ${hy + 2} L${hx + 56 * s} ${hy + 6 * s} M${hx + 50 * s} ${hy + 6 * s} L${hx + 60 * s} ${hy - 2 * s}`, { stroke: { width: 5, color: "#D21E34", cap: "round" } })]; };
const Ray = (x, y, s = 1, a = 1) => [P_(`M${x - 90 * s} ${y} C${x - 40 * s} ${y - 50 * s} ${x + 40 * s} ${y - 50 * s} ${x + 90 * s} ${y} C${x + 40 * s} ${y + 40 * s} ${x - 40 * s} ${y + 40 * s} ${x - 90 * s} ${y} Z`, { fill: "#8A7A5A", stroke: { width: 6, color: INK }, opacity: a }), P_(`M${x - 80 * s} ${y + 6 * s} C${x - 150 * s} ${y + 10 * s} ${x - 200 * s} ${y - 10 * s} ${x - 240 * s} ${y + 6 * s}`, { stroke: { width: 8, color: INK, cap: "round" }, opacity: a }), ...[[-20, -12], [20, -12], [0, 10]].map(([dx, dy]) => P_(circ(x + dx * s, y + dy * s, 7 * s), { fill: "#5A4A3A", opacity: a }))];
const PlaneSil = (x, y, s = 1, a = 0.85) => [P_(`M${x - 200 * s} ${y} L${x + 200 * s} ${y} C${x + 230 * s} ${y} ${x + 230 * s} ${y + 22 * s} ${x + 200 * s} ${y + 22 * s} L${x - 200 * s} ${y + 22 * s} Z M${x - 20 * s} ${y + 10 * s} L${x + 60 * s} ${y - 120 * s} L${x + 90 * s} ${y - 120 * s} L${x + 50 * s} ${y + 10 * s} Z M${x - 20 * s} ${y + 12 * s} L${x + 60 * s} ${y + 140 * s} L${x + 90 * s} ${y + 140 * s} L${x + 50 * s} ${y + 12 * s} Z M${x - 190 * s} ${y + 6 * s} L${x - 210 * s} ${y - 50 * s} L${x - 180 * s} ${y - 50 * s} L${x - 160 * s} ${y + 6 * s} Z M${x - 190 * s} ${y + 16 * s} L${x - 210 * s} ${y + 70 * s} L${x - 180 * s} ${y + 70 * s} L${x - 160 * s} ${y + 16 * s} Z`, { fill: "#1E2A30", opacity: a })];
const Water = (c, X, Z, t, y0 = 0.05, col = "#5E9484") => { const p = proj(c, X, y0, Z); let d = `M-20 ${p.py}`; for (let x = 0; x <= 1960; x += 40) d += ` L${x} ${p.py + Math.sin(x * 0.02 + t * 4) * 8}`; d += ` L1960 1100 L-20 1100 Z`;
  return [P_(d, { fill: col, opacity: 0.9 }), ...[0, 1, 2, 3].map((i) => P_(`M${p.px - 260 + i * 130 + Math.sin(t * 3 + i) * 20} ${p.py + 30 + i * 14} l70 0`, { stroke: { width: 6, color: "#D8F0E8", cap: "round" }, opacity: 0.7 }))]; };
const Grid92 = (t, t0) => { const out = []; for (let i = 0; i < 92; i++) { const r = Math.floor(i / 23), k = i % 23, x = 960 - 23 * 34 + k * 68, y = 420 + r * 90, on = i === 57, a = cl((t - t0 - i * 0.008) / 0.15);
    if (a <= 0) continue; out.push(<rect x={x} y={y} width={50} height={64} radius={10} fill={on ? "#FFE45C" : "#3A4250"} strokeColor="#1E1418" strokeWidth={5} opacity={a} />, P_(circ(x + 25, y + 20, 11), { fill: on ? "#1E1418" : "#6A7280", opacity: a })); }
  return out; };
const WoundBugs = (st, t) => { const [x, y] = toS(st, 445, 560); return [P_(circ(x, y, 26 * st.s * 2, 18 * st.s * 2), { fill: "#7A2A2A", opacity: 0.8 }), ...[0, 1, 2].map((i) => P_(`M${x - 12 + i * 12} ${y - 6 + Math.sin(t * 9 + i) * 5} q6 -8 12 0`, { stroke: { width: 4, color: "#F4F0E0", cap: "round" } }))]; };

const look = (eye, tgt, fov = 50, extra = {}) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, grade: 2, ...extra });
const sZ = (x) => (x < 60 ? Math.sin(x * 0.18) * 0.6 : Math.sin(x * 0.05) * 1.5);
export const CAP_Y = 950, CAP_SIZE = 56;
export const T = EN ? 150.6 : 147.5;
// [ru, en] start times (word onsets), shots cut 0.12 s before the word
const TT = {
  J1: [0, 0], J2: [4.04, 4.1], J4: [6.6, 6.7], J5: [9.5, 9.07], J6: [11.3, 10.4], J7: [15.8, 14.5], J8: [19.1, 16.9], J9: [21.3, 18.9], J10: [22.6, 20.8], J11: [24.6, 23.7],
  J12: [27.2, 26.17], J13: [28.7, 27.5], J14: [31.82, 31.42], J15: [35.6, 34.88], J16: [37.3, 36.9], J17: [38.5, 38.0], J18: [41.0, 40.88], J19: [45.38, 44.6], J20: [48.8, 48.2], J21: [50.9, 49.9],
  J22: [56.92, 56.61], J23: [58.4, 58.3], J24: [62.9, 63.0], J25: [66.4, 66.6], J26: [70.6, 71.3], J27: [73.5, 73.6], J28: [74.9, 75.2], J29: [78.6, 79.0], J30: [83.26, 83.5], J31: [84.3, 84.5],
  J32: [87.52, 87.5], J33: [91.44, 91.08], J34: [96.0, 96.8], J35: [100.42, 101.9], J36: [103.5, 104.7], J37: [105.8, 107.0], J38: [108.1, 109.5], J39: [115.3, 117.12], J40: [117.3, 119.5], J41: [120.5, 122.1],
  J42: [124.1, 126.43], J43: [126.0, 128.3], J44: [127.9, 130.13], J45: [131.0, 133.48], J46: [133.8, 136.5], J47: [137.7, 140.8], J48: [140.2, 143.14], J49: [143.6, 146.4],
};
const AT = (n) => (n === "J1" ? 0 : TT[n][EN ? 1 : 0] - 0.12);
const sb = (n, ru, en) => (EN ? en : ru) - AT(n) - 0.05;   // sub-event time inside shot n

// ---------- camera/scene params ----------
const SKY = (o) => ({ grade: 2, ...o });
const orbitSeat = (Y, a, d = 3.2, h = 0.9, storm = 0.6, extra = {}) => ({ ...look([Math.cos(a) * d, Y + h, -Math.sin(a) * d], [0, Y + 0.75, 0], 50), seat: [0, Y, 0, a, 0], storm, ...extra });
const planeAt = (x, y, z = 0, yaw = 0, roll = 0) => [x, y, z, yaw, roll];
const CABIN = (eye, tgt, fov = 52, o = {}) => look(eye, tgt, fov, o);
const GSEAT = [-8.3, 0, -1.6], MSEAT = [-8.3, 0, -1.08];
const CRASH = (t, k = 0) => look([1.9 - t * 0.05, 0.8 + k, -0.9 + t * 0.06], [0.2, 0.35, -3.0], 50);
const STN = (t) => look([-60 + t * 0.06, 1.75, 5.2 - t * 0.08], [-60, 1.3, -6], 46);
const HUT_IN = (t) => look([125.4 - t * 0.03, 2.55, -10.3], [122.8, 1.5, -13.2], 52, { hutLight: 6 });

export const SHOTS = [
  // 0.0 HOOK: strapped into a row of seats, falling through a storm
  { name: "J1", at: AT("J1"), scene: "sky", p: (t) => orbitSeat(390 - t * 14, 0.35 + t * 0.35, 3.0, 0.9, 0.7), cam: (t) => Shake(t, 5),
    mid: (t) => { const c = orbitSeat(390 - t * 14, 0.35 + t * 0.35, 3.0, 0.9, 0.7); return [...Speed(t, 0.5), GIRL(c, [0.08, 390 - t * 14, 0], { sit: true, face: { eyes: "shock", brows: "up", mouth: "teeth", glasses: true }, pose: { r: UPA, l: UPA, bob: Math.sin(t * 40) * 5 } }), ...Rain(t, 0.35)]; },
    top: (t) => [LabelL(t, 0.3, tr("3 КМ", "2 MILES"), "#FFE45C", 64), LabelL(t, 2.6, tr("ВЫЖИЛА ✓", "SURVIVED ✓"), "#8AE08A", 56, 60, 170)] },
  // 4.0 she survived — eyes open under the seats … then the real nightmare: the jungle swallows the frame
  { name: "J2", at: AT("J2"), scene: "jungle", p: (t) => ({ ...look([1.9 - t * 0.25, 0.8 + t * 0.9, -0.9 + t * 0.9], [0.2, 0.35 + t * 0.25, -3.0], 50), dark: key([[0, 0.2], [2.4, 0.55]], t), shafts: 0.4 }), cam: () => C0,
    mid: (t) => { const c = look([1.9 - t * 0.25, 0.8 + t * 0.9, -0.9 + t * 0.9], [0.2, 0.35 + t * 0.25, -3.0], 50); return [lie(GIRL, c, [0.6, 0, -2.5], { face: { eyes: t < 0.35 ? "flat" : "open", brows: "up", mouth: "o", look: [0, -1] }, pose: { r: DOWN, l: DOWN } })]; },
    top: (t) => [] },
  // 6.6 Peru, Christmas Eve 1971 — the plane over the Amazon
  { name: "J4", at: AT("J4"), scene: "sky", p: (t) => SKY({ ...look([-40 + t * 26 + 22, 432, 46], [-40 + t * 26, 424, 0], 42), plane: planeAt(-40 + t * 26, 425, 0, 0, Math.sin(t) * 0.03), storm: 0 }), cam: () => C0,
    mid: () => [], top: (t) => [LabelL(t, 0.1, tr("ПЕРУ · 24.12.1971", "PERU · DEC 24, 1971"), "#FFFFFF", 52)] },
  // 9.5 she flies home with her mom
  { name: "J5", at: AT("J5"), scene: "cabin", p: (t) => CABIN([-10.3, 1.45, -1.34 + t * 0.03], [-8.3, 1.0, -1.34], 50), cam: () => C0,
    mid: (t) => { const c = CABIN([-10.3, 1.45, -1.34 + t * 0.03], [-8.3, 1.0, -1.34], 50); return [GIRL(c, GSEAT, { sit: true, face: { eyes: "happy", brows: "up", mouth: "smirk", glasses: true, look: [1, 0] }, pose: mix(idle(t, 1), { r: DOWN, l: DOWN }) }), MOM(c, MSEAT, { sit: true, face: { eyes: "happy", look: [-1, 0] }, pose: mix(idle(t, 2), { r: HUG, l: DOWN }) })]; },
    top: (t) => [LabelL(t, 0.2, tr("ДОМОЙ, К ПАПЕ", "HOME TO DAD"), "#FFFFFF", 50)] },
  // 11.3 parents are biologists, research station in the Amazon
  { name: "J6", at: AT("J6"), scene: "jungle", p: (t) => STN(t), cam: () => C0,
    mid: (t) => { const c = STN(t); return [DAD(c, [-61.7, 0, -4.0], { handR: H_NET, face: { eyes: "smug", look: [1, 0] }, pose: mix(idle(t, 1), { r: CHEER, l: HIPS }) }), MOM(c, [-58.4, 0, -3.9], { flip: true, handR: H_JAR, face: { eyes: "happy" }, pose: mix(idle(t, 2), { r: SHOW, l: HIPS }) })]; },
    top: (t) => [LabelL(t, 0.2, tr("РОДИТЕЛИ — БИОЛОГИ", "PARENTS: BIOLOGISTS"), "#FFFFFF", 50), LabelL(t, 1.5, tr("СТАНЦИЯ В ДЖУНГЛЯХ", "JUNGLE RESEARCH STATION"), "#9AE07A", 46, 60, 150)] },
  // 15.8 she grew up there: which frogs are poisonous
  { name: "J7", at: AT("J7"), scene: "jungle", p: (t) => look([-60, 1.35, 0.2 - t * 0.1], [-60, 1.15, -3.4], 44), cam: () => C0,
    mid: (t) => { const c = look([-60, 1.35, 0.2 - t * 0.1], [-60, 1.15, -3.4], 44); return [GIRL(c, [-60, 0, -2.9], { handR: H_FROG_P, handL: H_FROG_OK, face: { eyes: "smug", brows: "up", mouth: "smirk", glasses: true }, pose: mix(idle(t, 1), { r: REACH, l: REACH }) })]; },
    top: (t) => { const c = look([-60, 1.35, 0.2 - t * 0.1], [-60, 1.15, -3.4], 44), st = stand(c, -60, 0, -2.9, 1.62), [ax, ay] = toS(st, 580, 450), [bx] = toS(st, 20, 450);
      return [<Label x={ax - 150} y={ay - 330} w={300} size={46} text={tr("✗ ЯД", "✗ POISON")} bg="#FF7A6A" s={pop(t, 0.9, 99)} />, <Label x={bx - 110} y={ay - 330} w={220} size={46} text="✓ OK" bg="#9AE07A" s={pop(t, 1.4, 99)} />]; } },
  // 19.1 classmates in Lima think she's weird
  { name: "J8", at: AT("J8"), scene: "school", p: (t) => look([0.4, 1.6, 4.6 - t * 0.1], [0, 1.25, -1], 50), cam: () => C0,
    mid: (t) => { const c = look([0.4, 1.6, 4.6 - t * 0.1], [0, 1.25, -1], 50); return [EXT[0](c, [-3.3, 0, -0.9], { face: { eyes: "happy", mouth: "grin" }, pose: laughPose(t, 1) }), EXT[1](c, [-1.0, 0, -0.5], { face: { eyes: "smug", mouth: "grin" }, pose: mix(idle(t, 2), { r: REACH, l: HIPS }) }), EXT[2](c, [-2.2, 0, 0.4], { face: { eyes: "happy", mouth: "teeth" }, pose: laughPose(t + 0.3, 2) }),
      GIRL(c, [2.1, 0, -0.1], { flip: true, handR: H_JAR, face: { eyes: "happy", brows: "up", mouth: "smirk", glasses: true }, pose: mix(idle(t, 1), { r: SHOW, l: DOWN }) })]; },
    top: (t) => [LabelL(t, 0.1, tr("ЛИМА", "LIMA"), "#FFFFFF", 50), BoomC(t, 0.9, tr("СТРАННАЯ!", "WEIRD!"), "#FF9A6A", 100)] },
  // 21.3 the plane flies into a thunderstorm
  { name: "J9", at: AT("J9"), scene: "sky", p: (t) => SKY({ ...look([-20 + t * 24 + 34, 404, 30], [-20 + t * 24, 400, 0], 44), plane: planeAt(-20 + t * 24, 400, 0, 0, Math.sin(t * 3) * 0.12), storm: key([[0, 0.4], [0.8, 1]], t), flash: t > 0.7 && t < 0.85 ? 0.6 : 0 }), cam: (t) => Shake(t, 3),
    mid: (t) => [...(t > 0.7 && t < 0.95 ? Bolt({ a: [1500, -20], b: [1650, 520], t, seed: 2 }) : []), ...Rain(t, 0.55)], top: (t) => [LabelL(t, 0.3, tr("ГРОЗА", "THUNDERSTORM"), "#9AB0FF", 54)] },
  // 22.6 shaking, bags fall
  { name: "J10", at: AT("J10"), scene: "cabin", p: (t) => CABIN([-10.5, 1.9, 0.3], [0, 1.0, -0.2], 58, { bags: key([[0.4, 0], [1.6, 1.4]], t), bins: key([[0.2, 0], [0.5, 1]], t), flick: 1, flash: Math.sin(t * 9) > 0.92 ? 0.7 : 0 }), cam: (t) => Shake(t, 14),
    mid: (t) => { const c = CABIN([-10.5, 1.9, 0.3], [0, 1.0, -0.2], 58), F = { eyes: "shock", brows: "up", mouth: "teeth" }; return [EXT[3](c, [-5.15, 0, 1.6], { sit: true, face: F, pose: { r: UPA, l: UPA } }), EXT[4](c, [-6.6, 0, 0.56], { sit: true, face: F, pose: { r: MOUTH, l: DOWN } }), EXT[5](c, [-3.7, 0, 1.08], { sit: true, face: F, pose: { r: UPA, l: HUG } }),
      MOM(c, MSEAT, { sit: true, face: { ...F, look: [1, 0] }, pose: { r: HUG, l: DOWN } }), GIRL(c, GSEAT, { sit: true, face: { ...F, glasses: true }, pose: { r: UPA, l: DOWN, bob: Math.sin(t * 50) * 4 } }), EXT[6](c, [-6.6, 0, -1.08], { sit: true, face: F, pose: { r: UPA, l: UPA } })]; },
    top: (t) => [BoomC(t, 0.15, tr("ТРЯСКА!", "SHAKING!"), "#FFFFFF", 96)] },
  // 24.6 mom grabs her hand: "That's it. This is the end."
  { name: "J11", at: AT("J11"), scene: "cabin", p: (t) => CABIN([-9.6, 1.28, -0.75], [-8.3, 1.05, -1.45], 50, { flick: 1, flash: Math.sin(t * 7) > 0.95 ? 0.5 : 0 }), cam: (t) => Shake(t, 6),
    mid: (t) => { const c = CABIN([-9.6, 1.28, -0.75], [-8.3, 1.05, -1.45], 50); return [GIRL(c, GSEAT, { sit: true, face: { eyes: "shock", brows: "sad", mouth: "o", glasses: true, look: [1, 0] }, pose: { r: HUG, l: DOWN } }), MOM(c, MSEAT, { sit: true, face: { eyes: "open", brows: "sad", mouth: "talk", talk: [[0.2, 2.4]], look: [-1, 0] }, pose: { r: DOWN, l: REACH } })]; },
    top: (t) => [BoomC(t, sb("J11", 26.4, 25.4), tr("«ЭТО КОНЕЦ»", "\"THIS IS THE END\""), "#FFFFFF", 84)] },
  // 27.2 lightning strike
  { name: "J12", at: AT("J12"), scene: "sky", p: (t) => SKY({ ...look([10 + t * 20 + 26, 406, 44], [10 + t * 20, 400, 4], 46), plane: planeAt(10 + t * 20, 400, 0, 0, key([[0.3, 0], [1.4, -0.5]], t)), storm: 1, flash: t > 0.15 && t < 0.6 ? 1 - (t - 0.15) / 0.45 : 0 }), cam: (t) => (t > 0.15 ? Shake(t, 16) : C0),
    mid: (t) => { const c = look([10 + t * 20 + 26, 406, 44], [10 + t * 20, 400, 4], 46), w = proj(c, 10 + t * 20 + 1, 399.4, 14); return [...(t > 0.1 && t < 0.7 ? Bolt({ a: [w.px + 200, -40], b: [w.px, w.py], t, seed: 5, w: 18 }) : []), ...Rain(t, 0.5)]; },
    top: (t) => [Flash(t > 0.15 && t < 0.4 ? 0.85 : 0), BoomC(t, 0.2, tr("ВСПЫШКА", "FLASH"), "#FFF6A0", 110)] },
  // 28.7 she realizes: she's not in the plane — she's outside
  { name: "J13", at: AT("J13"), scene: "sky", p: (t) => orbitSeat(395 - t * 6, 2.2 - t * 0.12, 2.9, 0.75, 0.75), cam: (t) => Shake(t, 4),
    mid: (t) => { const c = orbitSeat(395 - t * 6, 2.2 - t * 0.12, 2.9, 0.75, 0.75); return [...Speed(t, 0.35), GIRL(c, [0.08, 395 - t * 6, 0], { sit: true, face: { eyes: t < 1.2 ? "open" : "shock", brows: "up", mouth: t < 1.2 ? "o" : "teeth", glasses: true, look: [t < 1.2 ? -1 : 1, 0] }, pose: { r: DOWN, l: DOWN, bob: Math.sin(t * 30) * 3 } }), ...Rain(t, 0.3)]; },
    top: (t) => [BoomC(t, sb("J13", 30.9, 30.3), tr("СНАРУЖИ?!", "OUTSIDE?!"), "#FFE45C", 100)] },
  // 31.8 falling, spinning like a helicopter
  { name: "J14", at: AT("J14"), scene: "sky", p: (t) => orbitSeat(370 - t * 60, 0.4 + t * 2.4, 3.4, 1.4, key([[0, 0.6], [3, 0.2]], t)), cam: (t) => Shake(t, 6),
    mid: (t) => { const c = orbitSeat(370 - t * 60, 0.4 + t * 2.4, 3.4, 1.4, 0.4); return [...Speed(t, 0.7), GIRL(c, [0.08, 370 - t * 60, 0], { sit: true, face: { eyes: "shock", brows: "up", mouth: "teeth", glasses: true }, pose: { r: UPA, l: UPA, bob: Math.sin(t * 40) * 4 } })]; },
    top: (t) => [LabelL(t, 0.05, String(Math.max(0, Math.round(3000 - t * 520))) + tr(" М", " M"), "#FFFFFF", 56), BoomC(t, sb("J14", 33.96, 33.75), tr("КАК ВЕРТОЛЁТ", "LIKE A HELICOPTER"), "#FFE45C", 90)] },
  // 35.6 below — jungle like broccoli
  { name: "J15", at: AT("J15"), scene: "sky", p: (t) => { const Y = 150 - t * 40; return { ...look([5.5, Y + 1.6, 0.6], [0, Y - 7, 0], 62), seat: [0, Y, 0, 0, 0], storm: 0.15 }; }, cam: () => C0,
    mid: (t) => { const Y = 150 - t * 40, c = look([5.5, Y + 1.6, 0.6], [0, Y - 7, 0], 62); return [...Speed(t, 0.5), GIRL(c, [0.08, Y, 0], { sit: true, face: { eyes: "shock", brows: "up", mouth: "o", look: [0, 1] }, pose: { r: UPA, l: UPA } })]; },
    top: (t) => [BoomC(t, 0.5, tr("БРОККОЛИ", "BROCCOLI"), "#9AE07A", 100, 140)] },
  // 37.3 darkness
  { name: "J16", at: AT("J16"), scene: "jungle", p: (t) => ({ ...CRASH(0), dark: 1 }), cam: () => C0, mid: () => [], top: (t) => [Black(1)] },
  // 38.5 she wakes up in the morning, under the seats, alone
  { name: "J17", at: AT("J17"), scene: "jungle", p: (t) => ({ ...CRASH(t), dark: key([[0, 0.8], [0.8, 0]], t) }), cam: () => C0,
    mid: (t) => { const c = CRASH(t); return t < 1.3 ? [lie(GIRL, c, [0.6, 0, -2.5], { face: { eyes: t < 0.5 ? "flat" : "open", brows: "up", mouth: "o", look: [0, -1] }, pose: { r: DOWN, l: DOWN } })] : [sitg(GIRL, c, [0.7, 0, -2.6], { face: { eyes: "open", brows: "sad", mouth: "o", look: [1, 0] }, pose: mix(idle(t, 1), { r: DOWN, l: HUG }) })]; },
    top: (t) => [LabelL(t, sb("J17", 40.5, 40.1), tr("ОДНА", "ALONE"), "#FFFFFF", 56)] },
  // 41.0 inventory: collarbone, eye, glasses, one sandal
  { name: "J18", at: AT("J18"), scene: "jungle", p: (t) => look([2.4, 1.3, 1.9 - t * 0.08], [1.0, 1.05, -1.6], 38), cam: () => C0,
    mid: (t) => { const c = look([2.4, 1.3, 1.9 - t * 0.08], [1.0, 1.05, -1.6], 38); return [GIRL(c, [1.0, 0, -1.6], { face: { eyes: "squint", brows: "sad", mouth: "flat", look: [1, 0] }, pose: mix(idle(t, 2), { r: HUG, l: DOWN, lean: -4 }) })]; },
    top: (t) => { const s = [[0, tr("✗ КЛЮЧИЦА", "✗ COLLARBONE")], [sb("J18", 42.04, 41.7), tr("✗ ГЛАЗ", "✗ ONE EYE")], [sb("J18", 42.81, 42.88), tr("✗ ОЧКИ", "✗ GLASSES")], [sb("J18", 43.74, 43.82), tr("1 САНДАЛИЯ", "1 SANDAL")]].filter((x) => t >= x[0]).pop();
      return [<Label x={1120} y={180} w={700} size={60} text={s[1]} bg={s[1][0] === "1" ? "#FFE45C" : "#FF8A7A"} s={pop(t, s[0], 99)} rot={-3} />]; } },
  // 45.4 no mom, no plane — only jungle for hundreds of km
  { name: "J19", at: AT("J19"), scene: "jungle", p: (t) => { const u = key([[0.9, 0], [3.2, 1]], t); return look([lerp(2.6, 10, u), lerp(1.4, 24, u), lerp(2.0, 20, u)], [0.9, lerp(1.1, 0, u), -1.6], lerp(46, 62, u)); }, cam: () => C0,
    mid: (t) => { const u = key([[0.9, 0], [3.2, 1]], t), c = look([lerp(2.6, 10, u), lerp(1.4, 24, u), lerp(2.0, 20, u)], [0.9, lerp(1.1, 0, u), -1.6], lerp(46, 62, u)); return [GIRL(c, [0.9, 0, -1.6], { face: { eyes: "open", brows: "sad", mouth: "teeth", look: [-1, -1] }, pose: mix(idle(t, 1), { r: MOUTH, l: MOUTH }) })]; },
    top: (t) => [BoomC(t, 0.1, tr("МАМА?!", "MOM?!"), "#FFFFFF", 96), LabelL(t, sb("J19", 46.81, 45.98), tr("СОТНИ КМ ДЖУНГЛЕЙ", "HUNDREDS OF MILES"), "#9AE07A", 52, 60, 880)] },
  // 48.8 anyone else would sit and wait for rescue
  { name: "J20", at: AT("J20"), scene: "jungle", p: (t) => CRASH(t, 0.3), cam: () => C0,
    mid: (t) => { const c = CRASH(t, 0.3); return [sitg(EXT[6], c, [1.0, 0, -2.4], { tint: "#B8B8B8", face: { eyes: "flat", brows: "sad", mouth: "flat", look: [0, 1] }, pose: { r: HUG, l: HUG, bob: Math.sin(t * 2) * 3 } })]; },
    top: (t) => [LabelL(t, 0.15, tr("ЖДАТЬ СПАСАТЕЛЕЙ", "WAIT FOR RESCUE"), "#FFFFFF", 52), BoomC(t, sb("J20", 50.9, 49.9) - 0.3, "✗", "#FF5A4A", 220, 300, 0)] },
  // 50.9 dad's rule: water → stream → river → people
  { name: "J21", at: AT("J21"), scene: "jungle", p: (t) => look([-60.5, 1.55, -0.2 - t * 0.04], [-61.5, 1.45, -4.2], 42), cam: () => C0,
    mid: (t) => { const c = look([-60.5, 1.55, -0.2 - t * 0.04], [-61.5, 1.45, -4.2], 42); return [DAD(c, [-61.5, 0, -3.6], { face: { eyes: "open", brows: "up", mouth: "talk", talk: [[0.2, 5.5]] }, pose: mix(idle(t, 1), { r: armLoop(t, [[0, SHOW], [0.7, REACH], [1.4, SHOW]]), l: HIPS }) })]; },
    top: (t) => { const s1 = sb("J21", 54.4, 53.8), s2 = sb("J21", 55.6, 55.3); const txt = t < s1 ? tr("ВОДА", "WATER") : t < s2 ? tr("РУЧЕЙ → РЕКА", "STREAM → RIVER") : tr("РЕКА → ЛЮДИ", "RIVER → PEOPLE");
      return [...Sepia(), LabelL(t, 0.1, tr("ПАПА:", "DAD:"), "#F2E6C8", 50), <Label x={560} y={170} w={800} size={64} text={txt} bg="#6AC8FF" s={pop(t, t < s1 ? 0.8 : t < s2 ? s1 : s2, 99)} rot={-2} />]; } },
  // 56.9 she hears running water
  { name: "J22", at: AT("J22"), scene: "jungle", p: (t) => look([2.8, 1.35, 0.6], [1.2, 1.15, -1.9], 42), cam: () => C0,
    mid: (t) => { const c = look([2.8, 1.35, 0.6], [1.2, 1.15, -1.9], 42); return [GIRL(c, [1.2, 0, -1.9], { face: { eyes: "open", brows: "up", mouth: "o", look: [1, 0] }, pose: mix(idle(t, 1), { r: EARS, l: DOWN, lean: 6 }) })]; },
    top: (t) => [BoomC(t, 0.3, tr("ЖУРЧАНИЕ", "GURGLE"), "#6AC8FF", 90, 160, 4)] },
  // 58.4 DAY 1: a stream and a bag of candy
  { name: "J23", at: AT("J23"), scene: "jungle", p: (t) => look([8.8, 1.45, 4.4], [6.0, 0.75, 0.3], 44), cam: () => C0,
    mid: (t) => { const c = look([8.8, 1.45, 4.4], [6.0, 0.75, 0.3], 44), g = sb("J23", 60.21, 60.5); return [GIRL(c, along(t, 0, 1.2, [4.6, 0, 1.4], [6.0, 0, 1.4]), { face: { eyes: t < g ? "open" : "happy", brows: "up", mouth: t < g ? "o" : "smirk", look: [1, 0] }, handR: t > g ? H_CANDY : [], pose: t < 1.2 ? mix(walk(t, 1, 0.7), { r: DOWN, l: DOWN }) : mix(idle(t, 1), { r: t > g ? SHOW : DOWN, l: DOWN }) })]; },
    top: (t) => [Day(t, 1), LabelL(t, sb("J23", 61.7, 61.4), tr("ВСЯ ЕДА", "ALL HER FOOD"), "#FF9AC8", 50, 60, 160)] },
  // 62.9 she walks in the water: snakes are visible there, not in the bushes
  { name: "J24", at: AT("J24"), scene: "jungle", p: (t) => look([11.5 + t * 0.6 + 1.2, 1.5, 4.6], [11.5 + t * 0.6, 0.75, 0], 46), cam: () => C0,
    mid: (t) => { const x = 11.5 + t * 0.6, c = look([x + 1.2, 1.5, 4.6], [x, 0.75, 0], 46), sn = proj(c, x - 2.2, 0.4, -3.2); return [...Snake(sn.px - 120, sn.py, t, 0.9), GIRL(c, [x, -0.18, sZ(x)], { face: { eyes: "smug", brows: "flat", mouth: "flat", look: [-1, 0] }, pose: mix(walk(t, 0.7, 0.6), { r: DOWN, l: HIPS }) }), ...Water(c, x, sZ(x) + 0.5, t, 0.05)]; },
    top: (t) => [LabelL(t, 0.4, tr("В ВОДЕ ЗМЕЮ ВИДНО", "SNAKES SHOW IN WATER"), "#6AC8FF", 50)] },
  // 66.4 she pokes the bottom with her sandal — stingrays swim away
  { name: "J25", at: AT("J25"), scene: "jungle", p: (t) => look([17.2, 0.55, 1.9], [16.0, 0.35, sZ(16)], 46), cam: () => C0,
    mid: (t) => { const c = look([17.2, 0.55, 1.9], [16.0, 0.35, sZ(16)], 46), p = proj(c, 15.8, 0.04, sZ(16)), u = cl((t - 1.0) / 2.5), k = Math.max(0, Math.sin(t * 4)); return [GIRL(c, [16.0, -0.1, sZ(16) - 0.2], { face: { eyes: "smug", mouth: "flat" }, pose: { ...kneeUp(k * 0.8), r: DOWN, l: HIPS } }), ...Water(c, 16, sZ(16) + 0.35, t, 0.04), ...Ray(p.px - 150 - u * 700, p.py + 60 + u * 40, 1.4, 1 - u * 0.6)]; },
    top: (t) => [BoomC(t, 0.5, tr("ТЫК-ТЫК", "POKE-POKE"), "#FFFFFF", 84, 200, -4, -480), LabelL(t, 1.4, tr("СКАТ УПЛЫВАЕТ", "STINGRAY: GONE"), "#FFE45C", 48)] },
  // 70.6 DAY 4: rescue planes overhead
  { name: "J26", at: AT("J26"), scene: "jungle", p: (t) => look([20, 1.5, 2.5], [23, 24, -4], 64), cam: (t) => Shake(t, 3),
    mid: (t) => [...PlaneSil(-300 + t * 900, 210 + t * 20, 1.1, 0.75)], top: (t) => [Day(t, 4), BoomC(t, 0.5, tr("ВЖЖЖЖ", "VROOOM"), "#FFFFFF", 90, 700, 4)] },
  // 73.5 she screams and waves
  { name: "J27", at: AT("J27"), scene: "jungle", p: (t) => look([24.2, 1.35, 4.2], [22.2, 1.3, 0], 44), cam: () => C0,
    mid: (t) => { const c = look([24.2, 1.35, 4.2], [22.2, 1.3, 0], 44); return [GIRL(c, [22.2, -0.15, sZ(22.2)], { face: { eyes: "shock", brows: "up", mouth: "teeth", look: [0, -1] }, pose: { r: armLoop(t, [[0, CHEER], [0.25, WAVE], [0.5, CHEER]]), l: armLoop(t + 0.12, [[0, CHEER], [0.25, WAVE], [0.5, CHEER]]), bob: Math.abs(Math.sin(t * 9)) * -12 } }), ...Water(c, 22.2, sZ(22.2) + 0.5, t)]; },
    top: (t) => [BoomC(t, 0.1, tr("Я ЗДЕСЬ!", "DOWN HERE!"), "#FFFFFF", 100)] },
  // 74.9 from above, the jungle is a roof — the planes leave
  { name: "J28", at: AT("J28"), scene: "sky", p: (t) => SKY({ ...look([-30 + t * 3, 100, 110], [-20 + t * 3, 10, 0], 50), plane: planeAt(-160 + t * 34, 50, 0, 0, 0), storm: 0 }), cam: () => C0,
    mid: (t) => { const c = look([-30 + t * 3, 100, 110], [-20 + t * 3, 10, 0], 50), p = proj(c, -20, 6, 10); return [P_(circ(p.px, p.py, 40, 26), { stroke: { width: 8, color: "#FFE45C" } }), P_(`M${p.px} ${p.py - 30} L${p.px} ${p.py - 150}`, { stroke: { width: 10, color: "#FFE45C", cap: "round" } }), <Label x={p.px - 140} y={p.py - 250} w={280} size={44} text={tr("ОНА ТУТ", "SHE'S HERE")} bg="#FFE45C" s={pop(t, 0.6, 99)} rot={0} />]; },
    top: (t) => [LabelL(t, 0.3, tr("СВЕРХУ — КРЫША", "FROM ABOVE: A ROOF"), "#FFFFFF", 52)] },
  // 78.6 she finds a row of seats — checks if mom is there. She isn't.
  { name: "J29", at: AT("J29"), scene: "jungle", p: (t) => look([32.2, 1.5, 1.4], [30.0, 0.8, -3.2], 46), cam: () => C0,
    mid: (t) => { const c = look([32.2, 1.5, 1.4], [30.0, 0.8, -3.2], 46), n = sb("J29", 82.5, 82.8); return [GIRL(c, along(t, 0, 1.5, [32.6, 0, -1.4], [31.0, 0, -2.6]), { flip: true, face: t < n ? { eyes: "open", brows: "up", mouth: "o", look: [-1, 0] } : { eyes: "squint", brows: "sad", mouth: "flat", look: [0, 1] }, pose: t < 1.5 ? mix(walk(t, 0.8, 0.6), { r: DOWN, l: DOWN }) : mix(idle(t, 1), { r: t < n ? REACH : DOWN, l: DOWN }) })]; },
    top: (t) => [LabelL(t, sb("J29", 82.5, 82.8), tr("МАМЫ НЕТ", "NOT MOM"), "#FFFFFF", 54)] },
  // 83.3 she keeps walking
  { name: "J30", at: AT("J30"), scene: "jungle", p: (t) => look([31.5, 1.55, 3.4], [37, 0.9, 0], 48), cam: () => C0,
    mid: (t) => { const c = look([31.5, 1.55, 3.4], [37, 0.9, 0], 48), x = 33.5 + t * 1.3; return [GIRL(c, [x, -0.15, sZ(x)], { face: { eyes: "flat", brows: "flat", mouth: "flat", look: [1, 0] }, pose: mix(walk(t, 0.9, 0.6), { r: DOWN, l: DOWN }) }), ...Water(c, x, sZ(x) + 0.6, t)]; }, top: () => [] },
  // 84.3 DAY 6: candy gone, the stream becomes a river
  { name: "J31", at: AT("J31"), scene: "jungle", p: (t) => look([58.0 + t * 0.2, 1.6, 5.2], [57.5, 1.0, 0], 46), cam: () => C0,
    mid: (t) => { const c = look([58.0 + t * 0.2, 1.6, 5.2], [57.5, 1.0, 0], 46); return [GIRL(c, [56.2, 0, 2.6], { face: { eyes: "squint", brows: "sad", mouth: "flat" }, handR: H_CANDY_E, pose: mix(idle(t, 1), { r: armLoop(t, [[0, SHOW], [0.2, LIFT], [0.4, SHOW]]), l: DOWN }) })]; },
    top: (t) => [Day(t, 6), LabelL(t, 0.7, tr("КОНФЕТ: 0", "CANDY: 0"), "#FF9AC8", 50, 60, 160)] },
  // 87.5 caimans on the banks
  { name: "J32", at: AT("J32"), scene: "jungle", p: (t) => look([70 + t * 1.4, 1.4, 10.0], [73.5 + t * 1.4, 0.3, 5.0], 50), cam: () => C0,
    mid: (t) => { const c = look([70 + t * 1.4, 1.4, 10.0], [73.5 + t * 1.4, 0.3, 5.0], 50); return [GIRL(c, [69.2, 0, 7.8], { face: { eyes: "open", brows: "flat", mouth: "flat", look: [1, 0] }, pose: mix(idle(t, 1), { r: DOWN, l: DOWN }) })]; },
    top: (t) => [LabelL(t, 0.2, tr("КАЙМАНЫ", "CAIMANS"), "#9AE07A", 56), LabelL(t, sb("J32", 88.9, 88.9), tr("ОБЫЧНО НЕ НАПАДАЮТ", "USUALLY DON'T ATTACK"), "#FFFFFF", 46, 60, 160)] },
  // 91.4 she gets in and floats downstream past them
  { name: "J33", at: AT("J33"), scene: "jungle", p: (t) => { const x = 72 + t * 1.6; return look([x + 2.6, 1.35, 4.2], [x + 0.4, 0.25, sZ(x)], 48); }, cam: () => C0,
    mid: (t) => { const x = 72 + t * 1.6, c = look([x + 2.6, 1.35, 4.2], [x + 0.4, 0.25, sZ(x)], 48); return [lie(GIRL, c, [x, 0.25, sZ(x)], { dir: -75, face: { eyes: "open", brows: "flat", mouth: "flat", look: [1, -1] }, pose: { r: REACH, l: DOWN } }), ...Water(c, x, sZ(x) + 0.05, t, 0.06, "#4E8070")]; },
    top: (t) => [LabelL(t, sb("J33", 94.22, 94.1), tr("ТЕЧЕНИЕ > НОГИ", "CURRENT > LEGS"), "#6AC8FF", 52)] },
  // 96.0 DAY 9: the wound, almost no strength
  { name: "J34", at: AT("J34"), scene: "jungle", p: (t) => look([110.2, 1.35, 10.4 - t * 0.06], [108.2, 0.85, 6.3], 40), cam: () => C0,
    mid: (t) => { const c = look([110.2, 1.35, 10.4 - t * 0.06], [108.2, 0.85, 6.3], 40), st = stand(c, 108.2, -0.45, 6.5, 1.62); return [sitg(GIRL, c, [108.2, 0, 6.5], { tint: "#E8C8A0", face: { eyes: "squint", brows: "sad", mouth: "flat", sweat: true }, pose: { r: HOLD, l: DOWN, lean: -5 } }), ...(t > sb("J34", 96.9, 97.5) ? WoundBugs(st, t) : [])]; },
    top: (t) => { const e = key([[0, 0.3], [3.5, 0.06]], t); return [Day(t, 9), <rect x={60} y={170} width={420} height={56} radius={14} fill="#1E1418" />, <rect x={68} y={178} width={404 * e} height={40} radius={10} fill="#FF5A4A" />, <text x={60} y={240} width={420} fontFamily="Montserrat" fontWeight={800} fontSize={34} color="#FFFFFF" strokeColor="#1E1418" strokeWidth={5}>{tr("СИЛЫ", "STRENGTH")}</text>]; } },
  // 100.4 and suddenly — a boat. A path. A hut.
  { name: "J35", at: AT("J35"), scene: "jungle", p: (t) => { const u = key([[0.9, 0], [2.6, 1]], t); return look([lerp(111.8, 117.5, u), 1.8, lerp(0.8, -3.0, u)], [lerp(118, 124, u), lerp(0.8, 2.0, u), lerp(-6.5, -12, u)], 50); }, cam: () => C0,
    mid: (t) => { const u = key([[0.9, 0], [2.6, 1]], t), c = look([lerp(111.8, 117.5, u), 1.8, lerp(0.8, -3.0, u)], [lerp(118, 124, u), lerp(0.8, 2.0, u), lerp(-6.5, -12, u)], 50); return [GIRL(c, [114.4, 0, -2.6], { face: { eyes: "shock", brows: "up", mouth: "o", look: [1, -1] }, pose: mix(idle(t, 1), { r: REACH, l: DOWN }) })]; },
    top: (t) => [BoomC(t, 0.2, tr("ЛОДКА!", "A BOAT!"), "#FFE45C", 100), LabelL(t, sb("J35", 102.9, 104.0), tr("ХИЖИНА", "A HUT"), "#FFFFFF", 52)] },
  // 103.5 nobody inside — but a can of gasoline
  { name: "J36", at: AT("J36"), scene: "jungle", p: (t) => HUT_IN(t), cam: () => C0,
    mid: (t) => { const c = HUT_IN(t), p = proj(c, 122.7, 1.9, -13.4); return t > sb("J36", 104.5, 105.6) ? [P_(circ(p.px, p.py + 40, 110, 140), { stroke: { width: 10, color: "#FFE45C" } })] : []; },
    top: (t) => [LabelL(t, 0.1, tr("НИКОГО", "NOBODY"), "#FFFFFF", 52), LabelL(t, sb("J36", 104.5, 105.6), tr("БЕНЗИН", "GASOLINE"), "#FF8A7A", 56, 60, 160)] },
  // 105.8 memory: that's how dad treated the dog
  { name: "J37", at: AT("J37"), scene: "jungle", p: (t) => look([-59.6, 1.4, -0.4], [-60.8, 0.9, -4.0], 44), cam: () => C0,
    mid: (t) => { const c = look([-59.6, 1.4, -0.4], [-60.8, 0.9, -4.0], 44); return [DAD(c, [-61.4, 0, -3.8], { handR: H_CAN, face: { eyes: "smug", brows: "flat", mouth: "flat", look: [1, 1] }, pose: mix(idle(t, 1), { r: HOLD, l: HIPS, lean: 8 }) }), Dog(c, [-60.3, 0, -3.3], t, 1, 1)]; },
    top: (t) => [...Sepia(), LabelL(t, 0.1, tr("ПАПА ЛЕЧИЛ СОБАКУ", "DAD TREATED THE DOG"), "#F2E6C8", 50)] },
  // 108.1 she pours gasoline into the wound; the maggots come out — dozens
  { name: "J38", at: AT("J38"), scene: "jungle", p: (t) => ({ ...look([125.1, 2.15, -10.7], [123.4, 1.65, -12.7], 46), can: 0, hutLight: 6 }), cam: (t) => (t > sb("J38", 109.6, 111.2) && t < sb("J38", 110.82, 112.9) ? Shake(t, 12) : C0),
    mid: (t) => { const c = look([125.1, 2.15, -10.7], [123.4, 1.65, -12.7], 46), st = stand(c, 123.4, 0.55, -12.7, 1.62), pain = t > sb("J38", 109.6, 111.2) && t < sb("J38", 110.82, 112.9);
      return [sitg(GIRL, c, [123.4, 1.0, -12.7], { handR: H_CAN, face: pain ? { eyes: "squint", brows: "angry", mouth: "teeth", sweat: true } : { eyes: "smug", brows: "angry", mouth: "flat" }, pose: { r: SHOW, l: HOLD, lean: pain ? Math.sin(t * 40) * 4 : -6 } }), ...(t > 0.6 ? WoundBugs(st, t) : [])]; },
    top: (t) => { const m = sb("J38", 110.82, 112.9), d = sb("J38", 114.54, 116.47); return [BoomC(t, sb("J38", 109.6, 111.2), tr("АААА!", "AAAAH!"), "#FF5A4A", 120), t > m ? <Label x={60} y={50} w={560} size={56} text={t < d ? tr("ЧЕРВИ: ", "MAGGOTS: ") + Math.min(35, 1 + Math.floor((t - m) * 9)) : tr("ДЕСЯТКИ", "DOZENS")} bg="#FFFFFF" s={1} rot={-2} /> : null]; } },
  // 115.3 she lies down and falls asleep
  { name: "J39", at: AT("J39"), scene: "jungle", p: (t) => ({ ...look([125.3, 2.4, -10.6], [123.3, 1.2, -12.6], 48), can: 0, hutLight: 2.5, dusk: 1, dark: 0.35 }), cam: () => C0,
    mid: (t) => { const c = look([125.3, 2.4, -10.6], [123.3, 1.2, -12.6], 48), p = proj(c, 123.2, 1.5, -12.4); return [lie(GIRL, c, [123.3, 1.0, -12.4], { face: { eyes: "flat", brows: "flat", mouth: "flat" }, pose: { r: DOWN, l: DOWN } }), ...Zzz(p.px + 120, p.py - 60, t)]; }, top: () => [] },
  // 117.3 DAY 11: voices — lumberjacks walk to the hut
  { name: "J40", at: AT("J40"), scene: "jungle", p: (t) => look([116.2, 1.7, -1.2], [122.0, 1.5, -9.5], 50), cam: () => C0,
    mid: (t) => { const c = look([116.2, 1.7, -1.2], [122.0, 1.5, -9.5], 50), u = t - sb("J40", 119.0, 120.8) + 0.8; return [0, 1, 2].map((i) => LJ[i](c, along(u - i * 0.35, 0, 2.6, [117.6 + i * 0.4, 0, -5.0 + i * 0.5], [121.8 + i * 0.4, 0, -8.6 + i * 0.3]), { face: { eyes: "open", brows: "flat", mouth: i === 0 ? "talk" : "flat", talk: [[0, 9]], look: [1, -1] }, pose: mix(walk(t + i * 0.3, 1, 0.6), { r: DOWN, l: DOWN }) })).reverse(); },
    top: (t) => [Day(t, 11), BoomC(t, 0.6, tr("«…ЭЙ?»", "\"…HELLO?\""), "#FFFFFF", 84)] },
  // 120.5 they see a girl on the floor — filthy, bruised, one sandal
  { name: "J41", at: AT("J41"), scene: "jungle", p: (t) => ({ ...look([122.9, 1.75, -13.3], [124.2, 1.9, -10.0], 50), can: 0 }), cam: () => C0,
    mid: (t) => { const c = look([122.9, 1.75, -13.3], [124.2, 1.9, -10.0], 50); return [LJ[1](c, [124.9, 1.0, -10.3], { flip: true, face: { eyes: "shock", brows: "up", mouth: "o" }, pose: { r: UPA, l: DOWN } }), LJ[0](c, [123.9, 1.0, -10.5], { face: { eyes: "shock", brows: "up", mouth: "o" }, pose: { r: DOWN, l: MOUTH } })]; },
    top: (t) => [LabelL(t, 0.3, tr("ГРЯЗНАЯ · В СИНЯКАХ", "FILTHY · BRUISED"), "#FFFFFF", 48)] },
  // 124.1 they think she's a river spirit
  { name: "J42", at: AT("J42"), scene: "jungle", p: (t) => ({ ...look([124.6, 1.75, -10.6], [123.3, 1.2, -12.5], 46), can: 0 }), cam: () => C0,
    mid: (t) => { const c = look([124.6, 1.75, -10.6], [123.3, 1.2, -12.5], 46), p = proj(c, 123.3, 1.8, -12.5); return [P_(circ(p.px, p.py, 260 + Math.sin(t * 6) * 15, 320), { fill: "#CFF4FF", opacity: 0.35 }), sitg(GIRL, c, [123.3, 1.0, -12.5], { tint: "#E0D8C8", face: { eyes: "open", brows: "sad", mouth: "flat" }, pose: { r: HUG, l: DOWN } })]; },
    top: (t) => [BoomC(t, 0.25, tr("РЕЧНОЙ ДУХ?!", "A RIVER SPIRIT?!"), "#CFF4FF", 84, 260, -4, 560)] },
  // 126.0 "I'm from the plane"
  { name: "J43", at: AT("J43"), scene: "jungle", p: (t) => ({ ...look([124.5, 1.55, -10.7], [123.3, 1.25, -12.5], 44), can: 0 }), cam: () => C0,
    mid: (t) => { const c = look([124.5, 1.55, -10.7], [123.3, 1.25, -12.5], 44); return [sitg(GIRL, c, [123.3, 1.0, -12.5], { face: { eyes: "open", brows: "up", mouth: "talk", talk: [[0.4, 1.6]] }, pose: { r: SHOW, l: DOWN } })]; },
    top: (t) => [BoomC(t, 0.35, tr("«Я ИЗ САМОЛЁТА»", "\"I WAS ON THE PLANE\""), "#FFFFFF", 64, 220, -4, 540)] },
  // 127.9 one of 92
  { name: "J44", at: AT("J44"), scene: "sky", p: (t) => SKY({ ...look([0, 110 - t * 3, 170], [0, 30, 0], 50), storm: 0 }), cam: () => C0,
    mid: () => [], top: (t) => [<rect x={0} y={0} width={1920} height={1080} fill="#0A1018" opacity={0.45} />, ...Grid92(t, 0.2), BoomC(t, 0.3, tr("1 ИЗ 92", "1 OF 92"), "#FFE45C", 130, 150, 0)] },
  // 131.0 years later: a biologist, like her parents
  { name: "J45", at: AT("J45"), scene: "jungle", p: (t) => look([-58.6, 1.55, 0.8 - t * 0.08], [-60.4, 1.25, -3.6], 44), cam: () => C0,
    mid: (t) => { const c = look([-58.6, 1.55, 0.8 - t * 0.08], [-60.4, 1.25, -3.6], 44); return [JUL2(c, [-60.4, 0, -3.3], { handR: H_BINO, handL: H_BOOK, pose: mix(idle(t, 1), { r: t < 1.4 ? MOUTH : SHOW, l: HOLD }) })]; },
    top: (t) => [LabelL(t, 0.2, tr("ЧЕРЕЗ МНОГО ЛЕТ", "YEARS LATER"), "#FFFFFF", 50), LabelL(t, 0.9, tr("БИОЛОГ", "BIOLOGIST"), "#9AE07A", 54, 60, 160)] },
  // 133.8 back in the same jungle; she runs the station where she grew up
  { name: "J46", at: AT("J46"), scene: "jungle", p: (t) => look([-55.5 - t * 0.4, 2.2 + t * 0.15, 4.5 - t * 0.3], [-59.5, 1.6, -6], 46), cam: () => C0,
    mid: (t) => { const c = look([-55.5 - t * 0.4, 2.2 + t * 0.15, 4.5 - t * 0.3], [-59.5, 1.6, -6], 46); return [JUL2(c, [-59.0, 0, -4.0], { face: { eyes: "happy", look: [0, -1] }, pose: mix(idle(t, 1), { r: WAVE, l: HIPS }) })]; },
    top: (t) => [LabelL(t, sb("J46", 135.38, 138.39), tr("РУКОВОДИТ СТАНЦИЕЙ", "RUNS THE STATION"), "#FFE45C", 50)] },
  // 137.7 the jungle didn't kill her — it saved her
  { name: "J47", at: AT("J47"), scene: "jungle", p: (t) => ({ ...look([40, 2.5 + t * 2.2, 13], [46, 4 + t * 1.2, -10], 55), dusk: 1, shafts: 2 }), cam: () => C0, mid: () => [],
    top: (t) => [BoomC(t, sb("J47", 139.0, 142.3), tr("СПАСЛИ", "SAVED HER"), "#9AE07A", 110, 160, -3)] },
  // 140.2 follow the water
  { name: "J48", at: AT("J48"), scene: "jungle", p: (t) => ({ ...look([96 + t * 2.4, 1.3, sZ(96 + t * 2.4) + 0.5], [130 + t * 2.4, 0.6, 0], 56), dusk: 0.6 }), cam: () => C0, mid: () => [],
    top: (t) => [BoomC(t, sb("J48", 141.9, 144.6), tr("ИДИ ЗА ВОДОЙ", "FOLLOW THE WATER"), "#6AC8FF", 120, 150, -3)] },
  // 143.6 her name is Juliane Koepcke — and she's still alive
  { name: "J49", at: AT("J49"), scene: "jungle", p: (t) => ({ ...look([-58.2, 1.6, 1.6 - t * 0.12], [-60.2, 1.35, -3.6], 42), dusk: 0.5 }), cam: () => C0,
    mid: (t) => { const c = look([-58.2, 1.6, 1.6 - t * 0.12], [-60.2, 1.35, -3.6], 42); return [JUL2(c, [-60.2, 0, -3.4], { face: { eyes: "happy", brows: "up", mouth: "smirk" }, handL: H_BOOK, pose: mix(idle(t, 1), { r: armLoop(t, [[0, WAVE], [0.4, CHEER], [0.8, WAVE]]), l: HOLD }) })]; },
    top: (t) => [<Label x={1020} y={150} w={840} size={64} text={tr("ДЖУЛИАНА КЁПКЕ", "JULIANE KOEPCKE")} bg="#FFFFFF" s={pop(t, 0.2, 99)} rot={-2} />, <Label x={1080} y={290} w={720} size={52} text={tr("ЖИВА ДО СИХ ПОР", "STILL ALIVE TODAY")} bg="#9AE07A" s={pop(t, sb("J49", 145.35, 148.48), 99)} rot={-2} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
