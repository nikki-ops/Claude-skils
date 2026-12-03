// «Пальцы» — 24.91 s, Dipper. Class set reused from dvoyka (board: 9× table, rule КАЛЬКУЛЯТОРЫ ЗАПРЕЩЕНЫ), P.eve = evening lamp.
// Petya sits at (0.32, 1.1) (front desk, centre column), Vasya's seat next to him (-0.32, 1.1).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.mi = { body: "#B8344A", shade: "#8A2234", hat: null };
OUTFIT.vasya = { body: "#3A6FD0", shade: "#2A52A0", hat: null };
OUTFIT.petya = { body: "#F2B33A", shade: "#C88A20", hat: null };
const KIDC = [["#E86A9A", "#C04A78"], ["#40A060", "#2E7A46"], ["#8A6AD0", "#6A4AA8"], ["#E8703A", "#C0522A"], ["#3AB8C0", "#2A8A90"], ["#D04040", "#A02E2E"], ["#7A8A9A", "#5A6A7A"], ["#C0A040", "#907820"]];
KIDC.forEach(([b, s], i) => (OUTFIT["k" + i] = { body: b, shade: s, hat: null }));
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
const stand = (c, X, Y, Z, H = 1.7) => { const p = proj(c, X, Y, Z), s = H * p.f * 960 / (p.z * 985); return { x: p.px - 300, y: p.py - 500 - 485 * s, s, z: p.z }; };
const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const toS = (st, lx, ly) => [st.x + 300 + (lx - 300) * st.s, st.y + 500 + (ly - 500) * st.s];

function Boom({ x, y, text, s = 1, rot = -8, col = "#FFD34A", size = 110, w = 640 }) {
  if (s <= 0.01) return null;
  return <frame x={x} y={y} width={w} height={size * 1.8} layout="none" origin="center" animate={S(s, rot)}>
    <text x={6} y={10} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color="#1E1418">{text}</text>
    <text x={0} y={0} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color={col} strokeColor="#1E1418" strokeWidth={6}>{text}</text></frame>;
}
const Flash = ({ a, col = "#FFFFFF" }) => (a > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={col} opacity={a} /> : null);

// ---- looks ----
const BUN = [P_("M150 150 C140 40 460 40 450 150 C420 90 180 90 150 150 Z", { fill: "#9A9AA2", stroke: { width: 8, color: INK } }), P_(circ(300, 40, 70, 55), { fill: "#9A9AA2", stroke: { width: 8, color: INK } }), P_("M260 30 C290 10 320 15 340 40", { stroke: { width: 6, color: "#6A6A72", cap: "round" } })];
const COLLAR = [P_("M250 420 L300 470 L350 420 L330 410 L300 440 L270 410 Z", { fill: "#FFFFFF", stroke: { width: 5, color: INK } }), P_(circ(300, 480, 12, 10), { fill: "#E8D8C0", stroke: { width: 4, color: INK } })];
const HAIR = (col, kind = 0) => kind === 0 ? [P_("M160 130 C170 40 290 20 330 70 C360 20 450 50 440 130 C400 90 360 110 330 100 C290 80 220 90 160 130 Z", { fill: col, stroke: { width: 8, color: INK } })]
  : kind === 1 ? [P_("M170 110 L190 40 L230 95 L260 20 L300 90 L340 25 L365 95 L410 40 L430 110 Z", { fill: col, stroke: { width: 7, color: INK, join: "round" } })]
  : [P_("M150 160 C140 40 460 40 450 160 C420 100 180 100 150 160 Z", { fill: col, stroke: { width: 8, color: INK } }), P_(circ(130, 220, 34, 50), { fill: col, stroke: { width: 7, color: INK } }), P_(circ(470, 220, 34, 50), { fill: col, stroke: { width: 7, color: INK } })];
const HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]];
const LIFT = [[212, 440], [130, 330], [150, 120], [220, -20]], POINT = [[212, 440], [120, 470], [60, 420], [-20, 380]];
const MOUTHC = [[212, 440], [170, 400], [230, 330], [280, 300]], DESKA = [[212, 440], [190, 520], [230, 570], [270, 590]];
const CHESTG = [[212, 440], [180, 530], [215, 575], [255, 565]];
const MK = (o, H, hold, base) => (c, Pp, opt = {}) => { const st = stand(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return <Toon env="skin" {...st} o={o} dur={4} flip={opt.flip} sit={opt.sit} face={{ ...base, ...opt.face }} hold={[...(typeof hold === "function" ? hold(opt) : hold), ...(opt.hold || [])]} pose={opt.pose} anim={opt.anim || []} handR={opt.handR || []} handL={opt.handL || []} />; };
const MI = MK("mi", 1.68, [...COLLAR, ...BUN], { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true });
const VASYA = MK("vasya", 1.38, HAIR("#6A4A2A", 0), { eyes: "open", brows: "flat", mouth: "flat" });
const PETYA = MK("petya", 1.38, HAIR("#D8642A", 1), { eyes: "smug", brows: "smug", mouth: "smirk" });
const KID = (i) => MK("k" + (i % 8), 1.32 + (i % 3) * 0.04, HAIR(["#2A1E1A", "#E8C060", "#6A4A2A", "#1E1E2A"][i % 4], [0, 2, 1, 2, 0][i % 5]), { eyes: "open", brows: "flat", mouth: "flat" });
const SITY = -0.12;
// pupils in the seats (col, row, side) -> world feet point
const COLS = [-2.6, 0, 2.6], ROWS = [0.6, 2.0, 3.4, 4.8];
const seat = (ci, ri, sd) => [COLS[ci] + sd * 0.32, SITY, ROWS[ri] + 0.5];
const KIDS = []; let ki = 0; for (let ri = 0; ri < 4; ri++) for (let ci = 0; ci < 3; ci++) for (const sd of [-1, 1]) { if (ri === 0 && ci === 1) continue; if ((ri * 3 + ci + (sd > 0 ? 1 : 0)) % 5 === 3) continue; KIDS.push({ p: seat(ci, ri, sd), i: ki++ }); }
const PET = seat(1, 0, 1), VAS = seat(1, 0, -1);
// 2D desk (front panel + top) drawn over seated pupils, seen from the board side
const Desk2D = (c, cx, rz) => { const q = (pts) => pts.map(([x, y, z]) => { const p = proj(c, x, y, z); return `${p.px.toFixed(1)} ${p.py.toFixed(1)}`; });
  const top = q([[cx - 0.6, 0.72, rz - 0.25], [cx + 0.6, 0.72, rz - 0.25], [cx + 0.6, 0.72, rz + 0.25], [cx - 0.6, 0.72, rz + 0.25]]), fr = q([[cx - 0.6, 0.72, rz - 0.25], [cx + 0.6, 0.72, rz - 0.25], [cx + 0.58, 0.32, rz - 0.25], [cx - 0.58, 0.32, rz - 0.25]]);
  return [P_("M" + fr.join(" L") + " Z", { fill: "#7A4E2A", stroke: { width: 5, color: INK, join: "round" } }), P_("M" + top.join(" L") + " Z", { fill: "#B8844A", stroke: { width: 5, color: INK, join: "round" } })]; };
// draw a set of seated people + all desks sorted by depth (far first)
const Class = (c, people, t, skipDesk = null) => { const items = people.map((o) => ({ z: proj(c, o.p[0], 0.5, o.p[2]).z, n: o.n }));
  for (const cx of COLS) for (const rz of ROWS) { const z = proj(c, cx, 0.5, rz - 0.25).z; if (z > 0.3) items.push({ z, n: Desk2D(c, cx, rz) }); }
  return items.filter((o) => o.z > 0.25).sort((a, b) => b.z - a.z).map((o) => o.n).flat(); };
const kidsNodes = (c, t, opt = () => ({})) => KIDS.map((k) => ({ p: k.p, n: KID(k.i)(c, k.p, { sit: true, face: { blinks: [0.5 + rnd(k.i) * 2] }, pose: mix(idle(t, k.i), { r: DESKA, l: DESKA }), ...opt(k) }) }));
const Thought = (st, text, t, k = 0) => { const [x, y] = toS(st, 420, 40), b = Math.sin(t * 3 + k) * 6;
  return [P_(circ(x - 30, y + 60 + b, 12, 12), { fill: "#FFFFFF", stroke: { width: 4, color: INK } }), P_(circ(x + 40, y - 10 + b, 70 * Math.max(0.85, st.s * 1.3), 44 * Math.max(0.85, st.s * 1.3)), { fill: "#FFFFFF", stroke: { width: 5, color: INK } }),
    <text x={x - 60} y={y - 34 + b} width={200} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={Math.max(40, 50 * st.s * 1.3)} color="#1E1418">{text}</text>]; };
const Sweat = (st, t, n = 5) => Array.from({ length: n }, (_, i) => { const u = (t * 1.2 + i / n) % 1, [x, y] = toS(st, 300 + (i % 2 ? 160 : -160) + (i - 2) * 10, 140 + u * 260);
  return P_(`M${x} ${y - 22} C${x + 14} ${y} ${x + 14} ${y + 14} ${x} ${y + 16} C${x - 14} ${y + 14} ${x - 14} ${y} ${x} ${y - 22} Z`, { fill: "#9AD4FF", stroke: { width: 4, color: INK }, opacity: 1 - u * 0.5 }); });
// journal (2D close-up)
function Journal({ t, five = 0, two = 0, pen = null }) {
  const rows = [["Васильев В.", five ? "5" : ""], ["Иванов И.", "4"], ["Кузнецова А.", "3"], ["Петров П.", "5"], ["Смирнов Д.", "4"], ["Марья Ивановна", two ? "2" : ""]];
  return <frame x={60} y={360} width={960} height={1060} layout="none" origin="center" animate={S(1, -3)}>
    <rect x={14} y={18} width={940} height={1040} radius={14} fill="#1E1418" /><rect x={0} y={0} width={940} height={1040} radius={14} fill="#2A4A8A" strokeColor={INK} strokeWidth={7} />
    <rect x={30} y={30} width={880} height={980} radius={8} fill="#FBF6E8" strokeColor={INK} strokeWidth={5} />
    <text x={30} y={60} width={880} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={52} color="#2A4A8A">ЖУРНАЛ 6 «Б»</text>
    {rows.map(([n, g], i) => [<rect x={60} y={170 + i * 135} width={820} height={3} fill="#9AB0D0" />, <text x={70} y={195 + i * 135} width={560} fontFamily="Montserrat" fontWeight={800} fontSize={i === 5 ? 50 : 46} color={i === 5 ? "#B8344A" : "#2A2A3A"}>{n}</text>, <rect x={680} y={185 + i * 135} width={3} height={100} fill="#9AB0D0" />,
      g ? <frame x={700} y={160 + i * 135} width={160} height={140} layout="none" origin="center" animate={S(i === 5 ? Math.max(0.01, two) : i === 0 ? Math.max(0.01, five) : 1, -6)}><text x={0} y={0} width={160} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={120} color="#E02030">{g}</text></frame> : null])}
    {pen ? [P_(`M${pen[0]} ${pen[1]} L${pen[0] + 160} ${pen[1] - 160}`, { stroke: { width: 30, color: INK, cap: "round" } }), P_(`M${pen[0]} ${pen[1]} L${pen[0] + 160} ${pen[1] - 160}`, { stroke: { width: 20, color: "#E02030", cap: "round" } }), P_(circ(pen[0] + 190, pen[1] - 180, 70, 60), { fill: "#F2CFA6", stroke: { width: 7, color: INK } })] : null}
  </frame>;
}

// ---- hands: 10 fingers, finger `bent` (1..10) folded by u; nums = numbers over fingers; grp = 0..1 shows left/right groups with counts ----
const FING = (() => { const out = []; const L = [[-138, 150], [-69, 195], [0, 215], [69, 195]], th = 115;
  L.forEach(([x, l], i) => out.push({ h: -1, x, l, th: false })); out.push({ h: -1, x: 165, l: th, th: true });
  out.push({ h: 1, x: -165, l: th, th: true }); [[-69, 195], [0, 215], [69, 195], [138, 150]].forEach(([x, l]) => out.push({ h: 1, x, l, th: false })); return out; })();
function Hands({ cx = 540, cy = 1000, k = 1, bent = 0, u = 0, nums = 0, grp = 0, grpR = 0, flat = false, skin = "#F2CFA6", twitch = 0 }) {
  const out = []; const pc = (h) => cx + h * 262 * k;
  for (const h of [-1, 1]) out.push(<rect x={pc(h) - 172 * k} y={cy - 40 * k} width={344 * k} height={250 * k} radius={70 * k} fill={skin} strokeColor={INK} strokeWidth={9} />,
    <rect x={pc(h) - 120 * k} y={cy + 200 * k} width={240 * k} height={160 * k} radius={20 * k} fill={h < 0 ? "#F2B33A" : "#F2B33A"} strokeColor={INK} strokeWidth={8} />);
  FING.forEach((f, i) => { const n = i + 1, isB = n === bent, len = f.l * (isB ? 1 - 0.68 * u : 1) * (twitch && n === twitch ? 0.6 + 0.4 * Math.abs(Math.cos(u * 9)) : 1);
    const bx = pc(f.h) + f.x * k, by = cy + (f.th ? 60 : 0) * k, ang = f.th ? (f.h < 0 ? 0.3 : -0.3) : 0, tx = bx + Math.sin(ang) * len * k, ty = by - Math.cos(ang) * len * k;
    const left = bent && n < bent, right = bent && n > bent; const col = grp > 0.5 && left ? "#FFE08A" : grpR > 0.5 && right ? "#9AD8FF" : skin;
    out.push(P_(`M${bx} ${by} L${tx} ${ty}`, { stroke: { width: 66 * k, color: INK, cap: "round" } }), P_(`M${bx} ${by} L${tx} ${ty}`, { stroke: { width: 50 * k, color: isB ? "#D9A880" : col, cap: "round" } }));
    if (!isB) out.push(P_(`M${tx - 12 * k} ${ty + 6 * k} C${tx - 8 * k} ${ty - 10 * k} ${tx + 8 * k} ${ty - 10 * k} ${tx + 12 * k} ${ty + 6 * k}`, { stroke: { width: 4, color: "#C8946A", cap: "round" } }));
    if (isB && u > 0.5) out.push(P_(circ(tx, ty - 34 * k, 40 * k, 40 * k), { stroke: { width: 10, color: "#FF5A4A" } }));
    if (nums > 0.01) { const ny = cy - 290 * k; out.push(<frame x={bx - 40 * k} y={ny - 40 * k} width={80 * k} height={80 * k} layout="none" origin="center" animate={S(cl(nums * 10 - i * 0.6), 0)}>{P_(circ(40 * k, 40 * k, 34 * k, 34 * k), { fill: isB ? "#FF5A4A" : "#FFFFFF", stroke: { width: 5, color: INK } })}<text x={0} y={14 * k} width={80 * k} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={42 * k} color={isB ? "#FFFFFF" : "#1E1418"}>{String(n)}</text></frame>); } });
  return out;
}
const HandsTop = (t, o) => [<rect x={0} y={0} width={1080} height={1920} fill="#1E1418" opacity={0.25} />, ...Hands(o)];
const PENCASE = (u) => [<frame x={180} y={440} width={240} height={90} layout="none" origin="center" animate={S(1, u * 180)}><rect x={0} y={0} width={240} height={90} radius={30} fill="#3A70C0" strokeColor={INK} strokeWidth={7} /><rect x={20} y={38} width={200} height={10} fill="#C8D8F0" /></frame>];

// ---------- timing ----------
const A = { S1: 0, S2: 4.88, S3: 7.27, S4: 8.67, S5: 12.31, S6: 15.33, S7: 17.64, S7b: 18.54, S8: 20.42, S9: 20.94, S9b: 23.43, S10: 24.3 };
export const T = 24.91;
export const CAP_Y = 1730;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const MIA = [1.3, 0, 1.25];
const DESKV = (t) => ({ ...look([0.25, 1.55, 1.45], [0.25, 0.72, 0.6], 52), rule: 1 });
export const C = {
  S1: (t) => ({ ...look([1.05 - t * 0.03, 1.35, -1.45 + t * 0.05], [0.6, 1.1, 1.15], 58), rule: 1 }),
  S2: (t) => ({ ...look([1.1, 1.3, -1.0], [0.85, 1.05, 1.15], 54), rule: 1 }),
  S3: (t) => ({ ...look([0.0, 1.15, -0.55], [0.0, 0.98, 1.1], 50), rule: 1 }),
  S6: (t) => ({ ...look([1.1, 1.3, -1.1], [0.6, 1.05, 1.15], 56), rule: 1 }),
  S7: (t) => ({ ...look([1.0, 0.9, -0.2], [1.3, 1.55, 1.25], 48), rule: 1 }),
  S9: (t) => ({ ...look([-1.7 + t * 0.05, 1.2, -0.6], [-2.9, 1.0, -2.4], 48), rule: 1, eve: 1 }),
  S9b: (t) => ({ ...look([-2.4, 1.0, -1.7], [-2.75, 0.75, -2.35], 50), rule: 1, eve: 1 }),
};
const PetSit = (c, t, o = {}) => ({ p: PET, n: PETYA(c, PET, { sit: true, ...o }) });
const VasSit = (c, t, o = {}) => ({ p: VAS, n: VASYA(c, VAS, { sit: true, ...o }) });
const FINGERS = [[212, 440], [190, 540], [230, 610], [262, 640]];
const S1mid = (t) => { const c = C.S1(t); return [MI(c, MIA, { flip: true, face: t > 1.5 ? { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true, look: [-1, 0.5] } : { eyes: "open", brows: "angry", mouth: "flat", glasses: true, look: [-1, 0.5] }, pose: mix(idle(t, 1), { r: t > 1.5 ? POINT : HIPS, l: HIPS, lean: t > 1.5 ? -6 : 0 }) })]; };
const S1top = (t) => { const c = C.S1(t), st = stand(c, ...PET, 1.38), [hx, hy] = toS(st, 300, 545);
  return [...Class(c, [PetSit(c, t, { face: { eyes: "smug", brows: "flat", mouth: "smirk", look: [0, 0.6] }, pose: mix(idle(t, 9), { r: FINGERS, l: FINGERS }) }), VasSit(c, t, { face: { eyes: "open", brows: "up", mouth: "o", look: [1, 0] }, pose: mix(idle(t, 2), { r: DESKA, l: DESKA }) })], t),
    ...Hands({ cx: hx, cy: hy, k: 0.17 * st.s / 0.5, bent: 3 + (Math.floor(t * 2) % 5), u: 1 }),
    <Boom x={120} y={290} text="НАЙДУ — ДВОЙКА!" s={pop(t, 3.0, 9)} col="#FF5A4A" rot={-4} size={84} w={840} />]; };

export const SHOTS = [
  // 0.00 hook: Petya counts on his fingers at the test, the teacher looms and yells
  { name: "S1", at: A.S1, scene: "cls", p: C.S1, cam: () => ({ s: 1.0, x: 0, y: 0 }), mid: S1mid, top: S1top },
  // 4.88 she searches: desk, pencil case (shaken out), sleeves — empty
  { name: "S2", at: A.S2, scene: "cls", p: C.S2, enter: "whip", cam: (t) => ({ s: 1.0, x: t < 1.6 ? Math.sin(t * 50) * 4 : 0, y: 0 }),
    mid: (t) => { const c = C.S2(t), sh = Math.sin(t * 30) * 40; return [MI(c, MIA, { flip: true, face: t < 1.9 ? { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true, look: [-1, 0.5] } : { eyes: "open", brows: "sad", mouth: "o", glasses: true }, pose: t < 1.9 ? mix(crouch(0.3), { r: [[212, 440], [130, 480], [70 + sh * 0.3, 470 + sh], [10, 460 + sh]], l: [[212, 440], [150, 500], [100, 520 - sh], [40, 520 - sh]] }) : mix(idle(t, 1), { r: [[212, 440], [120, 440], [60, 400], [30, 360]], l: [[212, 440], [120, 440], [60, 400], [30, 360]] }), hold: t > 0.4 && t < 1.2 ? PENCASE(Math.sin(t * 20)) : [] })]; },
    top: (t) => { const c = C.S2(t), st = stand(c, ...PET, 1.38), out = [...Class(c, [PetSit(c, t, { face: { eyes: "smug", brows: "up", mouth: "smirk" }, pose: mix(idle(t, 9), { r: t > 1.0 && t < 1.9 ? UPA : DESKA, l: t > 1.0 && t < 1.9 ? UPA : DESKA }) }), VasSit(c, t, { face: { eyes: "open", brows: "up", mouth: "o", look: [1, 0] }, pose: mix(idle(t, 2), { r: DESKA, l: DESKA }) })], t)];
      if (t > 0.5 && t < 1.6) for (let i = 0; i < 6; i++) { const u = (t - 0.5) / 1.1, p = toS(st, 480 + i * 30, 300), x = p[0] + 140 + i * 30 + u * 200 * (i % 2 ? 1 : -0.5), y = p[1] - 200 + u * 700 - Math.sin(u * 3) * 200; out.push(<frame x={x} y={y} width={160} height={24} layout="none" origin="center" animate={S(1, u * 600 + i * 50)}><rect x={0} y={0} width={160} height={24} radius={6} fill={["#E8C040", "#E05050", "#4AA0E0"][i % 3]} strokeColor={INK} strokeWidth={5} /></frame>); }
      if (t > 1.1 && t < 1.9) { const u = (t - 1.1) / 0.8, p = toS(st, 120, 560); out.push(<frame x={p[0] - 40} y={p[1] + u * 300} width={80} height={50} layout="none" origin="center" animate={S(1, u * 300)}><rect x={0} y={0} width={80} height={50} radius={8} fill="#E86A9A" strokeColor={INK} strokeWidth={5} /></frame>); }
      out.push(<Boom x={150} y={300} text="ВЖУХ!" s={t < 1.9 ? 0.9 + 0.1 * Math.sin(t * 20) : 0} col="#FFFFFF" rot={-5} size={100} w={500} />, <Boom x={250} y={300} text="ПУСТО?!" s={pop(t, 1.95, 9)} col="#FFE45C" rot={4} size={100} w={600} />); return out; } },
  // 7.27 Vasya whispers «9×7?»
  { name: "S3", at: A.S3, scene: "cls", p: C.S3, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), blur: 4,
    top: (t) => { const c = C.S3(t); return [...Class(c, [PetSit(c, t, { face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: mix(idle(t, 9), { r: DESKA, l: DESKA }) }), VasSit(c, t, { face: { eyes: "open", brows: "sad", mouth: "o", look: [1, 0], sweat: true }, pose: mix(idle(t, 2), { r: [[212, 440], [160, 400], [220, 330], [270, 300]], l: DESKA, lean: 8 }) })], t),
      <Boom x={160} y={330} text="9 × 7 ?" s={pop(t, 0.1, 9)} col="#FFFFFF" rot={-4} size={110} w={500} />]; } },
  // 8.67 hands: fold the 7th finger; left 6, right 3 -> 63
  { name: "S4", at: A.S4, scene: "cls", p: DESKV, enter: "whip", blur: 7, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [...HandsTop(t, { cx: 540, cy: 1060, k: 1.0, bent: 7, u: key([[0.7, 0], [1.2, 1]], t), nums: key([[0, 0], [0.5, 1]], t), grp: t > 1.42 ? 1 : 0, grpR: t > 2.4 ? 1 : 0 }),
      <Boom x={60} y={330} text="6" s={pop(t, 1.45, 9)} col="#FFE08A" rot={-6} size={200} w={300} />, <Boom x={700} y={330} text="3" s={pop(t, 2.42, 9)} col="#9AD8FF" rot={6} size={200} w={300} />, <Boom x={290} y={360} text="= 63" s={pop(t, 2.97, 9)} col="#FFFFFF" rot={-3} size={150} w={500} />] },
  // 12.31 9×4: fold the 4th; left 3, right 6 -> 36
  { name: "S5", at: A.S5, scene: "cls", p: DESKV, enter: "cut", blur: 7, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [...HandsTop(t, { cx: 540, cy: 1060, k: 1.0, bent: 4, u: key([[0.8, 0], [1.25, 1]], t), nums: 1, grp: t > 1.62 ? 1 : 0, grpR: t > 2.12 ? 1 : 0 }),
      <Boom x={250} y={150} text="9 × 4" s={pop(t, 0.05, 9)} col="#FFFFFF" rot={-3} size={110} w={560} />,
      <Boom x={60} y={330} text="3" s={pop(t, 1.65, 9)} col="#FFE08A" rot={-6} size={200} w={300} />, <Boom x={700} y={330} text="6" s={pop(t, 2.15, 9)} col="#9AD8FF" rot={6} size={200} w={300} />, <Boom x={290} y={360} text="= 36" s={pop(t, 2.43, 9)} col="#FFFFFF" rot={-3} size={150} w={500} />] },
  // 15.33 the 9-times table is always with you: Petya wiggles his fingers, the teacher glares
  { name: "S6", at: A.S6, scene: "cls", p: C.S6, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S6(t); return [MI(c, MIA, { flip: true, face: { eyes: "squint", brows: "angry", mouth: "flat", glasses: true, look: [-1, 0.5], sweat: t > 1.2 }, pose: mix(idle(t, 1), { r: t > 1.4 ? [[212, 440], [130, 480], [60, 500], [0, 500]] : HIPS, l: HIPS }) })]; },
    top: (t) => { const c = C.S6(t), st = stand(c, ...PET, 1.38), [hx, hy] = toS(st, 300, 545); return [...Class(c, [PetSit(c, t, { face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: mix(idle(t, 9), { r: FINGERS, l: FINGERS }) }), VasSit(c, t, { face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: mix(idle(t, 2), { r: DESKA, l: DESKA }) })], t),
      ...Hands({ cx: hx, cy: hy, k: 0.17 * st.s / 0.5, bent: 1 + (Math.floor(t * 6) % 10), u: 1 })]; } },
  // 17.64 «Руки на стол!» — low angle
  { name: "S7", at: A.S7, scene: "cls", p: C.S7, enter: "cut", blur: 5, cam: () => ({ s: 1.0, x: Math.sin(Date.now() * 0) * 0, y: 0 }),
    mid: (t) => { const c = C.S7(t); return [MI(c, MIA, { flip: true, face: { eyes: "squint", brows: "angry", mouth: "teeth", glasses: true }, pose: mix(idle(t, 1), { r: POINT, l: HIPS, lean: Math.sin(t * 10) * 2 }) })]; },
    top: (t) => [<Boom x={150} y={300} text="РУКИ НА СТОЛ!" s={pop(t, 0.1, 9)} col="#FF5A4A" rot={-4} size={96} w={800} />] },
  // 18.54 hands flat on the desk — and the fingers keep counting
  { name: "S7b", at: A.S7b, scene: "cls", p: DESKV, enter: "cut", blur: 7, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [...HandsTop(t, { cx: 540, cy: 1100, k: 1.0, bent: 1 + (Math.floor(t * 4) % 10), u: 1 }), <Boom x={330} y={380} text="ТЫК-ТЫК" s={Math.floor(t * 4) % 2 ? 1 : 0.9} col="#FFFFFF" rot={5} size={90} w={460} />] },
  // 20.42 «Пятёрка»
  { name: "S8", at: A.S8, scene: "cls", p: C.S1, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), mid: (t) => S1mid(0), top: (t) => [...S1top(0), <rect x={0} y={0} width={1080} height={1920} fill="#000000" opacity={0.4} />, <Boom x={340} y={700} text="5" s={pop(t, 0.05, 9)} col="#E02030" rot={-8} size={460} w={400} />] },
  // 20.94 evening, desk lamp: she checks the notebooks…
  { name: "S9", at: A.S9, scene: "cls", p: C.S9, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.S9(t); return [MI(c, [-2.75, -0.25, -2.25], { sit: true, face: { eyes: "open", brows: "sad", mouth: "flat", glasses: true, look: [0.5, 1], blinks: [1.2] }, pose: mix(idle(t, 1), { r: CHESTG, l: CHESTG }), hold: [<rect x={200} y={500} width={200} height={130} radius={6} fill="#FBF6E8" strokeColor={INK} strokeWidth={6} />, P_("M220 540 L380 540 M220 570 L360 570 M220 600 L340 600", { stroke: { width: 5, color: "#9AB0D0" } })] })]; },
    top: (t) => [<rect x={0} y={0} width={1080} height={1920} fill="#0A1030" opacity={0.15} />, <Boom x={170} y={290} text="УЧИТЕЛЬСКАЯ" s={pop(t, 0.2, 9)} col="#FFE08A" rot={-3} size={70} w={740} />] },
  // 23.43 …and folds her fingers under the desk
  { name: "S9b", at: A.S9b, scene: "cls", p: C.S9b, enter: "cut", blur: 7, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<rect x={0} y={0} width={1080} height={1920} fill="#0A1030" opacity={0.25} />, ...Hands({ cx: 540, cy: 1080, k: 1.0, bent: 6, u: key([[0.05, 0], [0.4, 1]], t), skin: "#E8C098" }), <Boom x={300} y={360} text="9 × 6…" s={pop(t, 0.2, 9)} col="#FFE08A" rot={-4} size={110} w={480} />] },
  // 24.30 loop back to the start
  { name: "S10", at: A.S10, scene: "cls", p: () => C.S1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }), mid: () => S1mid(0), top: () => S1top(0) },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
