// «Пепси» — 14 shots on the Dipper voice. Sets: Three.js (scenes3.js), characters: 2D Toon (env "skin"). Loop: last frame = first frame.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";

OUTFIT.stud = { body: "#C8302C", shade: "#962220", hat: null };
OUTFIT.fr1 = { body: "#5B8DE8", shade: "#3A64B8", hat: "cap" };
OUTFIT.fr2 = { body: "#8FD06A", shade: "#5FA048", hat: null };
OUTFIT.fr3 = { body: "#F2C14E", shade: "#C0962E", hat: "beret" };
OUTFIT.inv = { body: "#5A6070", shade: "#3E4350", hat: null, tie: "#2F5FA8" };
OUTFIT.boss = { body: "#1C2A4A", shade: "#121C34", hat: null, tie: "#2F7BE0" };
OUTFIT.exec = { body: "#3A4256", shade: "#262C3C", hat: null, tie: "#C8302C" };
OUTFIT.lawyer = { body: "#6A4A30", shade: "#4A3220", hat: null, tie: "#F2C14E" };
OUTFIT.judge = { body: "#1A1A1E", shade: "#0E0E12", hat: null, tie: "#F2F2F2" };
OUTFIT.kid = { body: "#5ED5C6", shade: "#3AA89A", hat: "cap" };

const lerp = (a, b, u) => a + (b - a) * u;
const cl = (u) => (u < 0 ? 0 : u > 1 ? 1 : u);
const ease = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const key = (kf, t) => { if (t <= kf[0][0]) return kf[0][1]; for (let i = 0; i < kf.length - 1; i++) { const [a, va] = kf[i], [b, vb] = kf[i + 1]; if (t < b) return lerp(va, vb, ease((t - a) / (b - a))); } return kf[kf.length - 1][1]; };
const pop = (t, t0, len = 0.6) => (t < t0 || t > t0 + len ? 0 : t < t0 + 0.08 ? (t - t0) / 0.08 * 1.25 : t < t0 + 0.16 ? lerp(1.25, 1.0, (t - t0 - 0.08) / 0.08) : 1);
const circ = (cx, cy, rx, ry = rx) => { const k = 0.5523, ox = rx * k, oy = ry * k; return `M${cx} ${cy - ry} C${cx + ox} ${cy - ry} ${cx + rx} ${cy - oy} ${cx + rx} ${cy} C${cx + rx} ${cy + oy} ${cx + ox} ${cy + ry} ${cx} ${cy + ry} C${cx - ox} ${cy + ry} ${cx - rx} ${cy + oy} ${cx - rx} ${cy} C${cx - rx} ${cy - oy} ${cx - ox} ${cy - ry} ${cx} ${cy - ry} Z`; };
const P_ = (d, o = {}) => <path d={d} x={0} y={0} {...o} />;
const S = (s, r = 0) => [{ property: "scale", from: s, to: s, at: 0, duration: 0.02 }, { property: "rotation", from: r, to: r, at: 0, duration: 0.02 }];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const proj = (c, X, Y, Z) => { const ro = [c.cx, c.cy, c.cz], ww = nrm(sub([c.tx, c.ty, c.tz], ro)), uu = nrm(crs(ww, [0, 1, 0])), vv = crs(uu, ww), d = sub([X, Y, Z], ro), z = dot(d, ww), f = 1 / Math.tan((c.fov ?? 50) * Math.PI / 360);
  return { px: 540 + dot(d, uu) / z * f * 960, py: 960 - dot(d, vv) / z * f * 960, z, f }; };
const stand = (c, X, Y, Z, H = 1.6) => { const p = proj(c, X, Y, Z), s = H * p.f * 960 / (p.z * 985); return { x: p.px - 300, y: p.py - 500 - 485 * s, s }; };

// --- props & lettering ---
const HAIR = [P_("M170 110 C190 40 260 30 300 60 C330 20 400 30 420 90 C380 70 340 80 330 100 C300 70 230 70 170 110 Z", { fill: "#3A2A20", stroke: { width: 8, color: INK } })];
const GLASSES = { glasses: true };
const ARM_UP = [[212, 440], [120, 420], [110, 330], [138, 246]];
const ROBE = [P_("M240 430 L300 470 L360 430", { stroke: { width: 10, color: "#F2F2F2", cap: "round" } })];
const capProp = (x, y, s = 1, r = 0) => <frame x={x} y={y} width={120} height={120} layout="none" origin="center" animate={S(s, r)}>
  {P_(Array.from({ length: 21 }, (_, i) => { const a = i / 21 * Math.PI * 2, rr = i % 2 ? 50 : 58; return (i ? "L" : "M") + (60 + Math.cos(a) * rr).toFixed(1) + " " + (60 + Math.sin(a) * rr).toFixed(1); }).join("") + "Z", { fill: "#1D4FB8", stroke: { width: 6, color: INK } })}
  {P_(circ(60, 60, 30), { fill: "#E8EDF5" })}{P_("M32 60 C45 48 75 72 88 60", { stroke: { width: 8, color: "#D21E34", cap: "round" } })}</frame>;
function Paper({ x, y, w, h, s = 1, rot = 0, children }) {
  return <frame x={x} y={y} width={w} height={h} layout="none" origin="center" animate={S(s, rot)}>
    <rect x={12} y={16} width={w} height={h} radius={10} fill="#1E1418" /><rect x={0} y={0} width={w} height={h} radius={10} fill="#FBF6E6" strokeColor={INK} strokeWidth={7} />{children}</frame>;
}
const GAVEL = (rot = 0) => [<frame x={330} y={300} width={300} height={400} layout="none" origin="center" animate={S(1, rot)}>
  {P_("M150 380 L150 120", { stroke: { width: 18, color: "#6A4428", cap: "round" } })}<rect x={70} y={60} width={160} height={80} radius={16} fill="#8A5A30" strokeColor={INK} strokeWidth={8} /></frame>];
const Bench = () => <frame x={-40} y={1250} width={1160} height={700} layout="none">
  <rect x={0} y={0} width={1160} height={700} fill="#5A3A22" strokeColor={INK} strokeWidth={10} /><rect x={0} y={0} width={1160} height={60} fill="#3A2414" />
  {[0, 1, 2, 3].map((i) => <rect x={60 + i * 270} y={110} width={230} height={520} radius={10} fill="none" strokeColor="#3A2414" strokeWidth={10} />)}
  <path d={circ(580, 360, 110)} x={0} y={0} fill="#B8902F" stroke={{ width: 8, color: INK }} /><path d={circ(580, 360, 70)} x={0} y={0} stroke={{ width: 6, color: "#7A5A1A" }} /></frame>;
const T_ = (x, y, w, txt, size = 52, col = "#1E1418", align = "left") => <text x={x} y={y} width={w} align={align} fontFamily="Montserrat" fontWeight={800} fontSize={size} color={col}>{txt}</text>;
function Boom({ x, y, text, s = 1, rot = -8, col = "#FFD34A", size = 110, w = 620 }) {
  if (s <= 0.01) return null;
  return <frame x={x} y={y} width={w} height={size * 1.8} layout="none" origin="center" animate={S(s, rot)}>
    <text x={6} y={10} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color="#1E1418">{text}</text>
    <text x={0} y={0} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color={col} strokeColor="#1E1418" strokeWidth={6}>{text}</text>
  </frame>;
}
function Label({ x, y, text, s = 1, w = 520, bg = "#FFFFFF", fg = "#1E1418", size = 56, rot = 0 }) {
  if (s <= 0.01) return null;
  return <frame x={x} y={y} width={w} height={size * 1.7} layout="none" origin="center" animate={S(s, rot)}>
    <rect x={8} y={10} width={w} height={size * 1.6} radius={18} fill="#1E1418" />
    <rect x={0} y={0} width={w} height={size * 1.6} radius={18} fill={bg} strokeColor="#1E1418" strokeWidth={7} />
    <text x={0} y={size * 0.28} width={w} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={size} color={fg}>{text}</text>
  </frame>;
}
// TV frame + «РЕКЛАМА» tag so the ad reads as an ad
const TVFrame = () => [<rect x={-20} y={-20} width={1120} height={1960} radius={80} fill="none" strokeColor="#16141C" strokeWidth={90} />,
  <rect x={90} y={120} width={250} height={70} radius={12} fill="#D21E34" />, T_(90, 132, 250, "РЕКЛАМА", 40, "#FFFFFF", "center")];
const AdBar = ({ pts, s = 1 }) => <frame x={40} y={1500} width={1000} height={200} layout="none" origin="center" animate={S(s, -2)}>
  <rect x={10} y={14} width={1000} height={190} radius={24} fill="#1E1418" /><rect x={0} y={0} width={1000} height={190} radius={24} fill="#1D4FB8" strokeColor={INK} strokeWidth={8} />
  {T_(0, 22, 1000, "ИСТРЕБИТЕЛЬ", 54, "#FFFFFF", "center")}{T_(0, 92, 1000, pts + " БАЛЛОВ", 66, "#FFE45C", "center")}</frame>;

const A = { P1: 0, P2: 6.10, P3: 8.89, P3b: 10.35, P4: 11.33, P5: 14.31, P6: 18.97, P7: 22.29, P8: 24.32, P9: 27.17, P10: 29.51, P11: 33.91, P12: 34.78, P13: 36.23, P14: 38.42 };
export const T = 38.6;
export const CAP_Y = 1330;
const NIGHT = { tv: 1, day: 0 };

export const C = {
  P1: (t) => ({ ...NIGHT, cx: key([[0, -0.3], [6.1, -0.1]], t), cy: 1.45, cz: key([[0, 0.7], [6.1, 0.4]], t), tx: 0.7, ty: 1.05, tz: -2.4, fov: 55 }),
  P2: (t) => ({ cx: key([[0, 6], [2.8, 4.5]], t), cy: key([[0, 4.5], [2.8, 3.4]], t), cz: key([[0, 17], [2.8, 15]], t), tx: 0, ty: key([[0, 5.5], [2.8, 2.2]], t), tz: 1, fov: 52, jy: key([[0, 8.5], [2.6, 1.3]], t) }),
  P3: (t) => ({ cx: key([[0, 4.5], [2.4, 3.8]], t), cy: 3.0, cz: key([[0, 12], [2.4, 11]], t), tx: 0.2, ty: 1.9, tz: 1.5, fov: 50, jy: 1.3 }),
  P3b: (t) => ({ cx: -0.6, cy: 0.9, cz: key([[0, -1.3], [1.0, -1.6]], t), tx: 0.0, ty: 1.55, tz: -3.6, fov: 52 }),
  P4: (t) => ({ ...NIGHT, cx: 0.2, cy: 1.4, cz: 3.0, tx: -0.4, ty: 1.1, tz: -1.5, fov: 60 }),
  P5: (t) => ({ ...NIGHT, cx: 1.0, cy: 1.5, cz: -1.0, tx: 1.3, ty: 0.85, tz: -2.4, fov: 50 }),
  P6: (t) => ({ ...NIGHT, cx: key([[0, -0.1], [3.3, 0.1]], t), cy: 1.35, cz: key([[0, 0.3], [3.3, 0.0]], t), tx: 0.6, ty: 1.15, tz: -2.4, fov: 55 }),
  P7: (t) => ({ tv: 0, day: 1, cx: 0.3, cy: 1.4, cz: 3.4, tx: -0.2, ty: 1.1, tz: -1.5, fov: 62 }),
  P8: (t) => ({ cx: key([[0, 0.5], [2.8, 0.3]], t), cy: 1.0, cz: key([[0, -0.2], [2.8, -0.6]], t), tx: 0, ty: 1.45, tz: -3.6, fov: 58 }),
  P9: (t) => ({ cx: key([[0, 0.0], [2.3, 0.5]], t), cy: 1.3, cz: 4.4, tx: 0, ty: 1.4, tz: -1.5, fov: 60 }),
  P10: (t) => ({ cx: 0.3, cy: 1.6, cz: key([[0, -0.4], [4.4, -0.9]], t), tx: 0, ty: 2.4, tz: -3.6, fov: 50 }),
  P11: (t) => ({ cx: -1.6, cy: 1.3, cz: 1.4, tx: -2.6, ty: 1.3, tz: -0.6, fov: 50 }),
  P12: (t) => ({ cx: 0.8, cy: 0.9, cz: -1.5, tx: 0.0, ty: 1.55, tz: -3.6, fov: 52 }),
  P13: (t) => ({ cx: key([[0, 4.5], [2.2, 4.0]], t), cy: 3.0, cz: key([[0, 12], [2.2, 11.2]], t), tx: 0.2, ty: 1.9, tz: 1.5, fov: 50, jy: 1.3 }),
};
const STUD = (c, X, Z, extra = {}, t = 0) => <Toon env="skin" {...stand(c, X, 0, Z, 1.6)} o="stud" dur={4} face={{ eyes: "smug", brows: "smug", mouth: "smirk" }} hold={HAIR} pose={mix(idle(t, 1), { r: gesture(t, 3), l: armLoop(t, [[0, "down"], [1.2, "hip"], [2.4, "down"]]) })} {...extra} />;
const who = (c, o, X, Z, face, extra = {}, t = 0) => <Toon env="skin" {...stand(c, X, 0, Z, 1.6)} o={o} dur={4} face={face} pose={mix(idle(t, X * 3), { r: gesture(t, X * 2), l: armLoop(t + X, [[0, "down"], [0.9, "hip"], [1.8, "down"]]) })} {...extra} />;

export const SHOTS = [
  // 0.00 hook: caps drop into the envelope with the check; note «Пришлите мне истребитель»
  { name: "P1", at: A.P1, scene: "room", blur: 4, capY: 1680, p: C.P1, cam: (t) => ({ s: key([[0, 1.0], [6.1, 1.06]], t), x: t > 5.25 && t < 5.55 ? Math.sin(t * 80) * 12 : 0, y: 0 }),
    mid: (t) => [STUD(C.P1(t), 0.0, -1.85, { face: t < 5.2 ? { eyes: "squint", brows: "angry", mouth: "teeth" } : { eyes: "smug", brows: "smug", mouth: "grin" },
      pose: mix(t < 4.7 ? idle(t, 0) : crouch(key([[4.7, 0], [5.05, 0.6], [5.3, 0.2], [5.6, 0]], t)), { lean: t < 2.0 ? 6 + Math.sin(t * 26) * 3 : t < 4.7 ? 4 : key([[4.7, -6], [5.2, 14], [5.6, 4]], t),
        r: t < 2.0 ? armLoop(t, [[0, "fwd"], [0.06, "hold"], [0.12, "fwd"]]) : t < 4.7 ? armLoop(t, [[0, "hold"], [0.25, "fwd"], [0.5, "hold"]]) : armSeq(t, [[4.7, "hold"], [5.0, "lift"], [5.22, "slap"]]),
        l: t < 4.7 ? armLoop(t, [[0, "hip"], [1.5, "down"], [3, "hip"]]) : armSeq(t, [[4.7, "down"], [5.0, "up"], [5.3, "down"]]) }) }, t)],
    top: (t) => { const env = <Paper x={560} y={960 + (t > 5.25 && t < 5.45 ? 18 : 0)} w={440} h={t > 5.25 ? 250 : 280} rot={-4}>{P_("M0 0 L220 150 L440 0", { stroke: { width: 7, color: INK } })}</Paper>;
      const caps = Array.from({ length: 15 }, (_, i) => { const t0 = 0.15 + i * 0.12, u = cl((t - t0) / 0.45); return t < t0 ? null : capProp(700 + Math.sin(i * 2.3) * 120, lerp(380, 1050, u * u), u < 1 ? 0.9 : 0.6, u * 360 * (i % 2 ? 1 : -1)); });
      return [env, ...caps,
        t > 2.0 ? <Paper x={480} y={key([[2.0, 520], [2.4, 560]], t)} w={560} h={300} s={pop(t, 2.0, 9)} rot={3}>{T_(30, 26, 500, "ЧЕК", 40, "#6A6A7A")}{T_(30, 90, 500, "$ 700 008.50", 64, "#2E9E4E")}{P_("M40 230 C120 200 180 260 260 220", { stroke: { width: 6, color: INK } })}</Paper> : null,
        <Boom x={520} y={760} text="ХЛОП!" s={pop(t, 5.25, 0.6)} rot={8} />,
        t > 4.0 ? <Paper x={120} y={180} w={840} h={230} s={pop(t, 4.0, 9)} rot={-3}>{T_(20, 40, 800, "«ПРИШЛИТЕ МНЕ", 64, "#1E1418", "center")}{T_(20, 120, 800, "ИСТРЕБИТЕЛЬ»", 74, "#D21E34", "center")}</Paper> : null]; } },
  // 6.10 the ad: a schoolboy lands at school in a jet
  { name: "P2", at: A.P2, scene: "school", enter: "whip", p: C.P2, cam: (t) => ({ s: 1.02, x: Math.sin(t * 31) * 3, y: Math.sin(t * 27) * 3 }),
    mid: (t) => { const c = C.P2(t); return ["fr1", "fr2", "fr3", "kid"].map((o, i) => <Toon env="skin" {...stand(c, -3.2 + i * 1.3 + key([[0.8, 0], [2.6, 1.2]], t) * (i % 2 ? 1 : -1) * 0.3, 0, key([[0.8, -6.6], [2.6, -4.2]], t) + i * 0.3, 1.4)} o={o} dur={3} face={{ eyes: "open", brows: "up", mouth: "o" }} pose={mix(walk(t + i * 0.3, 2.4, 1.2), { r: armLoop(t + i * 0.2, [[0, "up"], [0.25, "wave"], [0.5, "up"]]) })} />); },
    top: (t) => [...TVFrame(), <Boom x={250} y={260} text="ВЖ-Ж-Ж!" s={pop(t, 0.2, 2.6) * 0.8} col="#FFFFFF" rot={-6} />] },
  // 8.89 «Истребитель — семь миллионов баллов»
  { name: "P3", at: A.P3, scene: "school", p: C.P3, cam: (t) => ({ s: key([[0, 1.0], [2.4, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const u = ease(t / 0.7), c = C.P3(t); return [<Toon env="skin" {...stand(c, lerp(0.6, 2.2, u), Math.sin(Math.PI * cl(t / 0.7)) * 1.2 + lerp(1.6, 0, u), lerp(1.8, 4.4, u), 1.4)} o="kid" dur={3} face={{ eyes: "happy", brows: "up", mouth: "grin" }} pose={t < 0.7 ? mix(jump(t / 0.7), { r: ARM_UP, l: ARM_UP }) : t < 0.9 ? crouch(key([[0.7, 0.7], [0.9, 0]], t)) : mix(idle(t, 2), { r: armLoop(t, [[0, "up"], [0.2, "wave"], [0.4, "up"]]), l: armLoop(t, [[0, "down"], [0.5, "hip"], [1, "down"]]) })} />]; },
    top: (t) => [...TVFrame(), <AdBar pts="7 000 000" s={pop(t, 0.4, 9)} />] },
  // 10.35 the villain: the boss watches his own ad and smirks (low angle)
  { name: "P3b", at: A.P3b, scene: "office", blur: 5, capY: 1700, p: C.P3b, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [1.0, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [<Toon env="skin" {...stand(C.P3b(t), 0.0, 0, -3.6, 1.7)} o="boss" dur={2} face={{ eyes: "smug", brows: "angry", mouth: "smirk", glasses: true, blinks: [0.6] }} pose={mix(idle(t, 5), { lean: -5 + Math.sin(t * 2) * 2, r: armLoop(t, [[0, "hold"], [0.45, "up"], [0.9, "hold"]]), l: [[212, 440], [120, 520], [120, 600], [190, 610]] })} hold={[<frame x={380} y={420} width={120} height={200} layout="none" animate={S(1)}><rect x={0} y={0} width={110} height={190} radius={18} fill="#1D4FB8" strokeColor={INK} strokeWidth={7} /><rect x={0} y={70} width={110} height={40} fill="#E8EDF5" /></frame>]} />],
    top: (t) => [<Label x={190} y={200} w={700} size={50} text="ГЛАВА КОРПОРАЦИИ" bg="#1D4FB8" fg="#FFFFFF" s={pop(t, 0.15, 3)} rot={-3} />] },
  // 11.33 friends laugh: «Да ты лопнешь раньше»
  { name: "P4", at: A.P4, scene: "room", blur: 3, p: C.P4, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [3, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.P4(t); return [who(c, "fr1", -1.5, -1.3, { eyes: "happy", brows: "up", mouth: "grin" }, { pose: laughPose(t, 0) }, t), who(c, "fr2", 0.9, -1.4, { eyes: "squint", brows: "up", mouth: "grin", blush: true }, { pose: laughPose(t, 1.7) }, t),
      STUD(c, -0.3, -0.6, { face: { eyes: "smug", brows: "smug", mouth: "smirk" } }, t), who(c, "fr3", 1.9, -0.6, { eyes: "open", brows: "up", mouth: "talk", talk: [[0.1, 2.8]] }, { pose: mix(idle(t, 4), { r: armLoop(t, [[0, "point"], [0.3, "fwd"], [0.6, "point"]]), l: "down" && [[212, 440], [192, 540], [178, 630], [176, 700]] }), hold: [capProp(400, 450, 0.8)] }, t)]; },
    top: (t) => [<Boom x={230} y={160} text="ХА-ХА-ХА" s={pop(t, 0.05, 3)} col="#FFFFFF" rot={-5} size={100} />, <Label x={110} y={360} w={860} size={50} text="«ДА ТЫ ЛОПНЕШЬ РАНЬШЕ»" bg="#FFFFFF" s={pop(t, 1.95, 3) * 0.95} rot={3} />] },
  // 14.31 the small print: buy missing points at 10 cents
  { name: "P5", at: A.P5, scene: "room", blur: 10, p: C.P5, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [4.6, 1.05]], t), x: 0, y: 0 }),
    top: (t) => { const hl = cl((t - 2.2) / 0.8); return [<Paper x={70} y={260} w={940} h={1140} rot={-2}>
      {T_(0, 40, 940, "ПРАВИЛА АКЦИИ", 60, "#1E1418", "center")}
      {[0, 1, 2, 3, 4].map((i) => <rect x={60} y={170 + i * 70} width={800 - (i % 2) * 160} height={22} radius={11} fill="#CFC8B4" />)}
      <rect x={40} y={560} width={860 * hl} height={250} radius={20} fill="#FFE45C" opacity={0.85} />
      {T_(60, 580, 820, "мелким шрифтом:", 40, "#6A6A7A")}{T_(60, 640, 820, "недостающие баллы", 58)}{T_(60, 720, 820, "можно докупить — 10¢", 58, "#D21E34")}
      {[0, 1, 2].map((i) => <rect x={60} y={880 + i * 70} width={700 - i * 140} height={22} radius={11} fill="#CFC8B4" />)}</Paper>,
      P_(`M${lerp(200, 900, hl)} ${830} l60 -40 l30 70 Z`, { fill: "#F2C14E", stroke: { width: 6, color: INK } })]; } },
  // 18.97 blueprint arithmetic: real jet 30 000 000 $, for him 700 000 $
  { name: "P6", at: A.P6, scene: "room", blur: 5, capY: 1700, p: C.P6, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [3.3, 1.07]], t), x: t > 1.9 && t < 2.1 ? Math.sin(t * 80) * 8 : 0, y: 0 }),
    mid: (t) => [STUD(C.P6(t), 0.45, -1.85, { face: t < 1.9 ? { eyes: "squint", brows: "angry", mouth: "teeth" } : { eyes: "smug", brows: "smug", mouth: "grin", blinks: [2.8] },
      pose: mix(idle(t, 3), { lean: t < 1.9 ? 8 + Math.sin(t * 30) * 2 : 0, r: t < 1.9 ? armLoop(t, [[0, "fwd"], [0.07, "hold"], [0.14, "fwd"]]) : [[212, 440], [120, 520], [120, 600], [190, 610]], l: t < 1.9 ? armLoop(t + 0.05, [[0, "hold"], [0.09, "fwd"], [0.18, "hold"]]) : [[212, 440], [120, 520], [120, 600], [190, 610]] }),
      hold: [...HAIR, <frame x={330} y={330} width={220} height={300} layout="none" origin="center" animate={S(1, -8)}>
        <rect x={0} y={0} width={200} height={280} radius={18} fill="#3A3A44" strokeColor={INK} strokeWidth={8} /><rect x={20} y={20} width={160} height={60} radius={6} fill="#B8E8B0" />
        {Array.from({ length: 12 }, (_, i) => <rect x={22 + (i % 3) * 54} y={100 + Math.floor(i / 3) * 44} width={44} height={34} radius={6} fill={i === 11 ? "#F28C3A" : "#E8E4DC"} />)}</frame>] }, t)],
    top: (t) => { const digits = ["7", "0", "×", "1", "0", "¢", "=", "$"]; return [
      ...digits.map((d, i) => { const t0 = 0.1 + i * 0.2, u = cl((t - t0) / 0.7); return t < t0 || u >= 1 ? null : <Boom x={420 + Math.sin(i * 2.1) * 260} y={900 - u * 520} text={d} s={0.55 * (1 - u * 0.3)} col="#B8E8B0" rot={(i % 2 ? 1 : -1) * 15} size={110} w={200} />; }),
      <Label x={150} y={180} w={780} size={74} text="$30 000 000" bg="#FFFFFF" fg="#1E1418" s={pop(t, 0.1, 9)} rot={-3} />,
      P_("M190 260 L900 230", { stroke: { width: 18, color: "#D21E34", cap: "round" }, opacity: t > 1.9 ? 1 : 0 }),
      <Label x={250} y={360} w={580} size={88} text="$700 000" bg="#FFE45C" fg="#2E9E4E" s={pop(t, 2.0, 9) * (1 + 0.05 * Math.sin(t * 10))} rot={4} />]; } },
  // 22.29 five investors, envelope sent
  { name: "P7", at: A.P7, scene: "room", blur: 3, p: C.P7, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [2, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.P7(t); return [...[-2.0, -1.0, 0.9, 1.8, 2.6].map((x, i) => who(c, "inv", x, -1.6 + (i % 2) * 0.4, { eyes: "smug", brows: "up", mouth: "smirk", glasses: i % 2 === 0 }, {}, t + i * 0.37)),
      STUD(c, 0, -0.6, { face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: t > 1.2 && t < 1.8 ? mix(jump((t - 1.2) / 0.6), { r: ARM_UP, l: ARM_UP }) : mix(idle(t, 1), { r: armLoop(t, [[0, "fwd"], [0.4, "hold"], [0.8, "fwd"]]) }) }, t)]; },
    top: (t) => [<Paper x={key([[1.2, 380], [1.9, 1300]], t)} y={key([[1.2, 700], [1.9, 120]], t)} w={300} h={190} rot={key([[1.2, -5], [1.9, 40]], t)}>{P_("M0 0 L150 100 L300 0", { stroke: { width: 6, color: INK } })}</Paper>,
      <Boom x={230} y={250} text="ОТПРАВЛЕНО!" s={pop(t, 1.3, 2)} col="#8FD06A" rot={-6} size={90} />] },
  // 24.32 corporation laughs, sends coupons
  { name: "P8", at: A.P8, scene: "office", blur: 3, p: C.P8, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.8, 1.06]], t), x: t > 1.0 && t < 1.3 ? Math.sin(t * 80) * 10 : 0, y: 0 }),
    mid: (t) => { const c = C.P8(t); return [who(c, "exec", -0.75, -4.2, { eyes: "happy", brows: "up", mouth: "grin", glasses: true }, { pose: laughPose(t, 0.5) }, t), who(c, "exec", 0.8, -4.3, { eyes: "squint", brows: "up", mouth: "grin" }, { pose: laughPose(t, 2.1) }, t),
      who(c, "boss", 0.0, -3.6, { eyes: "happy", brows: "angry", mouth: "grin", glasses: true }, { pose: t < 1.0 ? mix(laughPose(t, 1), { r: [[212, 440], [170, 540], [220, 580], [270, 560]], l: [[212, 440], [170, 540], [220, 580], [270, 560]] }) : mix(idle(t, 3), { lean: key([[1.0, 0], [1.2, -8], [1.6, 0]], t), r: armSeq(t, [[1.0, "hold"], [1.25, "up"], [1.8, "wave"]]), l: armSeq(t, [[1.0, "hold"], [1.25, "up"], [1.8, "hip"]]) }) }, t)]; },
    top: (t) => { const u = cl((t - 1.0) / 0.6); return [<Boom x={230} y={200} text="ХА-ХА!" s={pop(t, 0.05, 1.0)} col="#FFFFFF" rot={6} />,
      t < 1.0 ? <Paper x={400} y={1380} w={300} h={170} rot={-4}>{T_(0, 50, 300, "$700 000", 44, "#2E9E4E", "center")}</Paper> :
        [<Paper x={400 - u * 300} y={1380 - u * 200 + u * u * 500} w={150} h={170} rot={-4 - u * 60}>{T_(0, 50, 150, "$700", 40, "#2E9E4E", "center")}</Paper>,
         <Paper x={550 + u * 300} y={1380 - u * 240 + u * u * 520} w={150} h={170} rot={-4 + u * 70}>{T_(0, 50, 150, "000", 40, "#2E9E4E", "center")}</Paper>],
      <Boom x={250} y={620} text="ТР-Р-РЫК!" s={pop(t, 1.0, 0.7)} rot={-6} size={90} />,
      ...[0, 1, 2, 3].map((i) => t > 1.7 + i * 0.15 ? <Paper x={40 + i * 250} y={key([[1.7 + i * 0.15, 1900], [2.4 + i * 0.15, 1380 + (i % 2) * 140]], t)} w={260} h={140} rot={-12 + i * 9}>{T_(0, 22, 260, "КУПОН", 40, "#1D4FB8", "center")}{T_(0, 76, 260, "газировка", 30, "#6A6A7A", "center")}</Paper> : null)]; } },
  // 27.17 he hires a lawyer — and Pepsi sues first
  { name: "P9", at: A.P9, scene: "court", blur: 2, p: C.P9, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [2.3, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.P9(t); return [STUD(c, -1.1, 0.4, { face: { eyes: "open", brows: "angry", mouth: "flat" } }, t), who(c, "lawyer", -0.3, 0.2, { eyes: "smug", brows: "smug", mouth: "smirk", glasses: true }, { hold: [<rect x={380} y={560} width={160} height={120} radius={10} fill="#5A3A22" strokeColor={INK} strokeWidth={6} />] }, t),
      who(c, "boss", 1.1, 0.2, { eyes: "smug", brows: "angry", mouth: "smirk", glasses: true }, { flip: true, pose: mix(idle(t, 6), { lean: key([[0.8, 0], [1.0, -10], [1.3, 6], [1.6, 0]], t), r: armSeq(t, [[0.7, "down"], [0.95, "lift"], [1.15, "fwd"], [1.8, "point"]]) }) }, t)]; },
    top: (t) => [<Paper x={key([[1.03, 700], [1.35, 300]], t)} y={key([[1.03, 900], [1.35, 260]], t)} w={480} h={300} s={t > 1.03 ? key([[1.03, 0.3], [1.35, 1]], t) : 0} rot={key([[1.03, 40], [1.35, 4]], t)}>{T_(0, 40, 480, "ИСК", 90, "#D21E34", "center")}{T_(0, 170, 480, "ПЕПСИ — ПЕРВОЙ", 40, "#1E1418", "center")}</Paper>] },
  // 29.51 the judge: «Ни один разумный человек не поверил бы…»
  { name: "P10", at: A.P10, scene: "court", blur: 6, capY: 1720, p: C.P10, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: t > 4.15 && t < 4.35 ? Math.sin(t * 90) * 8 : 0 }),
    mid: (t) => [<Toon env="skin" {...stand(C.P10(t), 0, 1.35, -3.5, 1.7)} o="judge" dur={5} face={{ eyes: "smug", brows: "angry", mouth: "talk", talk: [[0.4, 4.0]], glasses: true }} hold={[...ROBE, ...GAVEL(key([[0, 0], [3.8, -50], [4.15, 30]], t))]} pose={mix(idle(t, 7), { lean: key([[3.8, -4], [4.15, 8], [4.5, 0]], t), r: armSeq(t, [[0, "fwd"], [3.6, "fwd"], [3.9, "up"], [4.15, "slap"]]), l: gesture(t, 2, ["down", "point", "fwd", "hip"]) })} />],
    top: (t) => [<Bench />, <Boom x={230} y={300} text="БАХ!" s={pop(t, 4.15, 0.6)} rot={-8} />,
      t > 2.1 && t < 3.1 ? <frame x={0} y={0} width={1080} height={1920} layout="none"><rect x={0} y={0} width={1080} height={1920} fill="#2A1C12" />
        <Toon env="skin" x={240} y={480} s={1.65} o="stud" dur={2} face={{ eyes: "open", brows: "up", mouth: "talk", talk: [[2.1, 3.0]] }} hold={HAIR} pose={mix(idle(t, 1), { lean: -6, r: armLoop(t, [[0, "fwd"], [0.25, "point"], [0.5, "fwd"]]), l: [[212, 440], [120, 520], [120, 600], [190, 610]] })} /></frame> : null] },
  // 33.91 the student lost
  { name: "P11", at: A.P11, scene: "court", blur: 6, capY: 1680, p: C.P11, enter: "cut", cam: (t) => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => [STUD(C.P11(t), -2.6, -0.4, { face: { eyes: "open", brows: "sad", mouth: "o", sweat: true }, pose: mix(crouch(key([[0, 0], [0.5, 0.35]], t)), { lean: key([[0, 0], [0.5, 12]], t), r: [[212, 440], [192, 540], [178, 630], [176, 700]], l: [[212, 440], [192, 540], [178, 630], [176, 700]] }) }, t)],
    top: (t) => [<Label x={230} y={260} w={620} size={66} text="ПРОИГРАЛ" bg="#D21E34" fg="#FFFFFF" s={pop(t, 0.1, 2)} rot={-5} />] },
  // 34.78 but Pepsi quietly reworks the ad
  { name: "P12", at: A.P12, scene: "office", blur: 5, capY: 1680, p: C.P12, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [1.45, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => [<Toon env="skin" {...stand(C.P12(t), 0.0, 0, -3.6, 1.65)} o="boss" dur={2} face={{ eyes: "smug", brows: "smug", mouth: "smirk", glasses: true, blinks: [0.8] }} pose={mix(idle(t, 8), { r: armSeq(t, [[0, "down"], [0.3, "point"], [0.8, "fwd"], [1.2, "point"]]), l: [[212, 440], [120, 520], [120, 600], [190, 610]] })} />],
    top: (t) => [<Paper x={560} y={500} w={440} h={300} rot={5}>{T_(0, 40, 440, "РЕКЛАМА v2", 40, "#1D4FB8", "center")}{T_(0, 130, 440, "7 000 000", 60, "#6A6A7A", "center")}{P_("M60 175 L380 165", { stroke: { width: 12, color: "#D21E34", cap: "round" }, opacity: t > 0.6 ? 1 : 0 })}</Paper>] },
  // 36.23 the new ad: 700 000 000 points
  { name: "P13", at: A.P13, scene: "school", p: C.P13, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.2, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => [<Toon env="skin" {...stand(C.P13(t), 2.2, 0, 4.4, 1.4)} o="kid" dur={3} face={{ eyes: "happy", brows: "up", mouth: "grin" }} pose={mix(idle(t, 2), { r: armLoop(t, [[0, "up"], [0.2, "wave"], [0.4, "up"]]) })} />],
    top: (t) => [...TVFrame(), <AdBar pts={t < 1.0 ? "7 000 000" : "700 000 000"} s={1 + 0.06 * pop(t, 1.0, 0.25)} />,
      t > 1.25 && t < 2.0 ? <frame x={0} y={0} width={1080} height={1920} layout="none"><rect x={0} y={0} width={1080} height={1920} fill="#14121A" />
        <Toon env="skin" x={240} y={470} s={1.7} o="stud" dur={2} face={{ eyes: "shock", brows: "up", mouth: "o", sweat: true }} hold={HAIR} pose={mix(crouch(0.1), { lean: -8, r: ARM_UP, l: ARM_UP })} />
        <Boom x={230} y={90} text="ЧТО?!" s={pop(t, 1.3, 0.7)} rot={-6} /></frame> : null] },
  // 38.42 loop back to frame 0
  { name: "P14", at: A.P14, scene: "room", blur: 4, capY: 1680, p: () => C.P1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [STUD(C.P1(0), 0.0, -1.85, { face: { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: mix(idle(0, 0), { lean: 6, r: armLoop(0, [[0, "fwd"], [0.06, "hold"], [0.12, "fwd"]]), l: armLoop(0, [[0, "hip"], [1.5, "down"], [3, "hip"]]) }) }, 0)],
    top: () => [<Paper x={560} y={960} w={440} h={280} rot={-4}>{P_("M0 0 L220 150 L440 0", { stroke: { width: 7, color: INK } })}</Paper>] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
