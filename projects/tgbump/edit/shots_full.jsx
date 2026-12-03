// «Кухня Хитрого Плана» — 1.6 s TG insert, Dipper: «Хочешь так же? Учу — в телеге!» Petya at the board with a phone (Telegram).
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
const CHEFHAT = [P_("M180 110 L190 70 L215 100 L240 68 L262 100 L288 68 L312 100 L338 68 L360 100 L385 70 L410 100 L420 110 Z", { fill: "#D8642A", stroke: { width: 6, color: INK, join: "round" } }),
  P_("M175 70 C105 66 110 -40 185 -28 C190 -110 330 -120 345 -36 C430 -56 450 66 425 70 Z", { fill: "#FFFFFF", stroke: { width: 9, color: INK, join: "round" } }),
  P_("M250 -40 C252 0 254 30 256 62 M330 -40 C328 0 326 30 326 62", { stroke: { width: 6, color: "#C8C8C8", cap: "round" } }),
  P_("M168 62 L432 62 L432 108 L168 108 Z", { fill: "#FFFFFF", stroke: { width: 9, color: INK, join: "round" } })];
const PETYA_CHEF = MK("petya", 1.38, CHEFHAT, { eyes: "smug", brows: "smug", mouth: "smirk" });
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

export const T = 1.6;
export const CAP_Y = 1730;
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, grade: 2 });
const PP = [0.5, 0, -3.1];
const CAM = (t) => ({ ...look([0.5, 1.05, -1.3 - t * 0.06], [0.5, 0.95, -3.2], 50), rule: 1 });
// phone at chest: screen with the Telegram mark (blue circle + paper plane)
const PLANE = (cx, cy, s) => `M${cx - 30 * s} ${cy + 2 * s} L${cx + 30 * s} ${cy - 22 * s} L${cx + 20 * s} ${cy + 26 * s} L${cx + 4 * s} ${cy + 14 * s} L${cx - 4 * s} ${cy + 24 * s} L${cx - 6 * s} ${cy + 8 * s} Z`;
const PHONE = (sh) => [
  <rect x={222 + sh} y={418} width={156} height={232} radius={22} fill="#1E1418" strokeColor={INK} strokeWidth={6} />,
  <rect x={232 + sh} y={432} width={136} height={204} radius={14} fill="#FFFFFF" />,
  P_(circ(300 + sh, 520, 50, 50), { fill: "#2AABEE", stroke: { width: 4, color: INK } }),
  P_(PLANE(300 + sh, 520, 1.1), { fill: "#FFFFFF" }),
  <rect x={252 + sh} y={588} width={96} height={16} radius={8} fill="#2AABEE" />];
const Brand = (t) => { const s = key([[0, 0.6], [0.12, 1.08], [0.22, 1]], t);
  return <frame x={70} y={1520} width={940} height={260} layout="none" origin="center" animate={S(s, -2)}>
    <rect x={12} y={16} width={916} height={150} radius={26} fill="#1E1418" />
    <rect x={0} y={0} width={916} height={150} radius={26} fill="#FFE45C" strokeColor={INK} strokeWidth={8} />
    <text x={0} y={38} width={916} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={64} color="#1E1418">КУХНЯ ХИТРОГО ПЛАНА</text>
    <rect x={168} y={168} width={580} height={78} radius={39} fill="#2AABEE" strokeColor={INK} strokeWidth={6} />
    <text x={168} y={182} width={580} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#FFFFFF">@hitryplan_kitchen</text>
  </frame>; };
export const SHOTS = [
  { name: "B1", at: 0, scene: "cls", p: CAM, enter: "cut", blur: 3, cam: (t) => ({ s: key([[0, 1.14], [0.28, 1.0]], t), x: 0, y: 0 }),
    mid: (t) => { const c = CAM(t), sh = t > 1.1 && t < 1.5 ? Math.sin(t * 60) * 6 : 0, late = t > 0.68;
      return [PETYA_CHEF(c, PP, { face: late ? { eyes: "happy", brows: "up", mouth: "grin" } : { eyes: "smug", brows: "up", mouth: "smirk", look: [0, 0] }, pose: mix(idle(t, 9), { r: CHESTG, l: CHESTG, lean: late ? Math.sin((t - 0.68) * 9) * 3 : 0 }), hold: PHONE(sh) })]; },
    top: (t) => globalThis.process?.env?.CLEAN ? [] : [<Flash a={key([[0, 0.7], [0.15, 0]], t)} />,
      <Boom x={60} y={250} text="ХОЧЕШЬ ТАК ЖЕ?" s={pop(t, 0.02, 0.66)} col="#FFFFFF" rot={-4} size={96} w={960} />,
      <Boom x={60} y={250} text="УЧУ — В ТЕЛЕГЕ!" s={pop(t, 0.68, 9)} col="#2AABEE" rot={3} size={96} w={960} />,
      Brand(t)] },
];
