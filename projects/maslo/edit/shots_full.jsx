// «Масло» — 17 shots on the Dipper voice (40 s). Three.js set: scenes3.js (kitchen). Characters: Vadik (blogger), Gena (neighbour), Zina (grandma).
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix, along, kneeUp } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";

OUTFIT.vadik = { body: "#5ED5C6", shade: "#3AA89A", hat: null };
OUTFIT.gena = { body: "#F2F2EE", shade: "#C8C8C0", hat: null };
OUTFIT.zina = { body: "#B84A6A", shade: "#8A3450", hat: null };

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
const Flash = ({ a, col = "#FFF4D0" }) => (a > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={col} opacity={a} /> : null);

// ---- looks & props ----
const SOOT = "#6E5A4E";
const HAIR_V = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
const HAIR_SMOKE = (t) => [0, 1, 2].map((i) => P_(`M${260 + i * 50} 60 C${250 + i * 50} ${20 - ((t * 60 + i * 20) % 40)} ${290 + i * 50} ${-20 - ((t * 60 + i * 20) % 40)} ${270 + i * 50} ${-60 - ((t * 60 + i * 20) % 40)}`, { stroke: { width: 10, color: "#8A8580", cap: "round" }, opacity: 0.7 }));
const CAP_G = [P_("M150 120 C150 20 450 20 450 120 Z", { fill: "#2F5FA8", stroke: { width: 8, color: INK } }), P_("M420 112 L540 120 L430 132 Z", { fill: "#2A5A99", stroke: { width: 6, color: INK } })];
const SHIRT_G = [P_("M200 440 L230 690 M400 440 L370 690", { stroke: { width: 18, color: "#2F5FA8", cap: "round" } })];
const SCARF = [P_("M140 175 C130 10 470 10 460 175 C430 120 170 120 140 175 Z", { fill: "#E8C14A", stroke: { width: 8, color: INK } }),
  ...[0, 1, 2, 3].map((i) => P_(circ(210 + i * 60, 70 + (i % 2) * 20, 11, 11), { fill: "#D21E34" })), P_("M140 175 C120 230 150 300 190 340", { stroke: { width: 14, color: "#E8C14A", cap: "round" } }), P_("M460 175 C480 230 450 300 410 340", { stroke: { width: 14, color: "#E8C14A", cap: "round" } }),
  P_("M140 175 C120 230 150 300 190 340 M460 175 C480 230 450 300 410 340", { stroke: { width: 4, color: INK } })];
const APRON = [P_("M220 470 L380 470 L400 690 L200 690 Z", { fill: "#F2F2EE", stroke: { width: 6, color: INK } }), ...[0, 1].map((i) => P_(circ(260 + i * 80, 560, 14, 14), { fill: "#5ED5C6" }))];
const H_MUG = [<rect x={270} y={240} width={80} height={95} radius={12} fill="#F2C14E" strokeColor={INK} strokeWidth={6} />, P_("M350 260 C385 262 385 312 350 314", { stroke: { width: 8, color: INK } }), <rect x={276} y={246} width={68} height={16} fill="#6AB8EE" />];
const H_SPAT = [P_("M250 300 L440 300", { stroke: { width: 12, color: "#8A5A30", cap: "round" } }), <rect x={430} y={270} width={80} height={60} radius={10} fill="#3A3A40" strokeColor={INK} strokeWidth={6} />];
const H_FLOUR = [<rect x={255} y={200} width={170} height={210} radius={14} fill="#F4EEDC" strokeColor={INK} strokeWidth={7} />, <text x={255} y={260} width={170} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#C0962E">МУКА</text>];
const H_TEA = [<rect x={280} y={260} width={70} height={70} radius={14} fill="#FFFFFF" strokeColor={INK} strokeWidth={6} />, P_("M350 275 C378 278 378 312 350 315", { stroke: { width: 7, color: INK } }), P_("M300 250 C305 225 325 235 320 210", { stroke: { width: 6, color: "#DDDDDD", cap: "round" } })];
const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]], FWD = [[212, 440], [120, 520], [70, 560], [20, 560]];
const HOLD = [[212, 440], [170, 540], [230, 560], [290, 540]], THROW = [[212, 440], [150, 420], [80, 380], [10, 360]];

const VADIK = (c, Pp, o = {}) => { const soot = o.soot; return <Toon env="skin" {...stand(c, Pp[0], 0, Pp[2], 1.7)} o="vadik" dur={4} tint={soot ? SOOT : null} flip={o.flip} face={{ eyes: "open", brows: soot ? "none" : "up", mouth: "grin", ...o.face }} hold={[...HAIR_V, ...(soot ? HAIR_SMOKE(o.t || 0) : [])]} pose={o.pose} handR={o.handR || []} />; };
const GENA = (c, Pp, o = {}) => <Toon env="skin" {...stand(c, Pp[0], 0, Pp[2], 1.75)} o="gena" dur={4} tint={o.soot ? SOOT : null} flip={o.flip} face={{ eyes: "open", brows: o.soot ? "none" : "angry", mouth: "teeth", stache: true, ...o.face }} hold={[...SHIRT_G, ...CAP_G]} pose={o.pose} handR={o.handR || []} />;
const ZINA = (c, Pp, o = {}) => <Toon env="skin" {...stand(c, Pp[0], 0, Pp[2], 1.5)} o="zina" dur={4} flip={o.flip} face={{ eyes: "smug", brows: "flat", mouth: "flat", glasses: true, ...o.face }} hold={[...APRON, ...SCARF]} pose={o.pose} handR={o.handR || []} handL={o.handL || []} />;

const A = { M1: 0, M2: 2.77, M3: 4.85, M4: 6.69, M5: 9.01, M6: 11.81, M7: 17.69, M8: 19.30, M9: 22.05, M10: 25.67, M11: 27.87, M12: 28.79, M13: 30.63, M14: 33.51, M15: 35.47, M16: 37.19, M17: 40.0 };
export const T = 40.15;
export const CAP_Y = 1330;
const G = { grade: 2 };
const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
const WIDE = (t, k = 0) => look([0.35 - k * 0.1, 1.5, 1.6 - k * 0.3], [0.05, 1.05, -1.8], 58);
const VPOS = [0.55, 0, -1.05];

export const C = {
  M1: (t) => ({ ...look([0.9 - t * 0.08, 1.45, 0.4 - t * 0.12], [0.1, 1.2, -1.7], 55), fire: 1 }),
  M2: (t) => ({ ...WIDE(t, t * 0.2), fire: 0 }),
  M3: (t) => ({ ...look([0.6, 1.4, 0.2 - t * 0.1], [0.1, 1.15, -1.7], 55), fire: key([[0, 0], [0.25, 1]], t) }),
  M4: (t) => ({ ...WIDE(t, 0.3), fire: 1 }),
  M5: (t) => ({ ...WIDE(t, 0), fire: t < 0.4 ? 1 : 0.6, ball: t < 0.35 ? 0 : key([[0.35, 0.2], [0.7, 1], [1.4, 0.8], [2.0, 0]], t), soot: key([[0.6, 0], [1.4, 0.6]], t) }),
  M7: (t) => ({ ...look([0.3, 1.4, 2.2], [0.05, 1.5, -1.8], 62), fire: 0.6, ball: key([[0, 0.3], [0.4, 1], [1.4, 0.9]], t), soot: 0.6 }),
  M8: (t) => ({ ...WIDE(t, 0.2), fire: 1, soot: 0.6 }),
  M9: (t) => ({ ...WIDE(t, 0.2), fire: t < 0.3 ? 1 : 0.7, flour: t < 0.25 ? 0 : key([[0.25, 0.1], [0.9, 1]], t), ball: t > 0.3 && t < 1.6 ? key([[0.3, 0.3], [0.6, 0.9], [1.6, 0]], t) : 0, soot: 0.8 }),
  M10: (t) => ({ ...WIDE(t, 0.1), fire: 1, soot: 0.8 }),
  M11: (t) => ({ ...look([0.05, 0.95, -1.15], [-0.05, 0.8, -1.63], 45), fire: 1, knob: key([[0.25, 0], [0.5, 1]], t), soot: 0.8 }),
  M12: (t) => ({ ...look([0.35, 1.45, -0.85], [0, 0.97, -1.72], 52), fire: 1, knob: 1, lid: key([[0.1, 0], [0.6, 1]], t), smoke: t > 0.6 ? 1 : 0, soot: 0.8 }),
  M13: (t) => ({ ...look([0.25, 1.32, -1.05], [0, 0.98, -1.72], 48), fire: 1, knob: 1, lid: 1, smoke: 1, soot: 0.8 }),
  M16: (t) => ({ ...WIDE(t, 0.15), fire: 1, knob: 1, lid: key([[1.0, 0], [1.5, 1]], t), smoke: t > 1.5 ? 1 : 0, soot: 0.8 }),
};
function Phone({ x, y, s = 1, children, rot = 0 }) {
  return <frame x={x} y={y} width={600} height={1080} layout="none" origin="center" animate={S(s, rot)}>
    <rect x={14} y={18} width={580} height={1060} radius={70} fill="#1E1418" /><rect x={0} y={0} width={580} height={1060} radius={70} fill="#2A2A36" strokeColor={INK} strokeWidth={9} />
    <rect x={26} y={70} width={528} height={920} radius={36} fill="#0E0E14" />{children}</frame>;
}
const views = (n) => n >= 1e6 ? "1 000 000" : Math.round(n).toLocaleString("ru-RU").replace(/,/g, " ");

export const SHOTS = [
  // 0.00 hook: Vadik swings a mug of water over the flaming pan
  { name: "M1", at: A.M1, scene: "kitchen", capY: 1700, p: C.M1, cam: (t) => ({ s: key([[0, 1.0], [2.7, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [VADIK(C.M1(t), [0.6, 0, -1.15], { face: { eyes: "squint", brows: "angry", mouth: "teeth", look: [-1, 0.5] }, handR: H_MUG, pose: mix(idle(t, 1), { lean: -6 + Math.sin(t * 9) * 3, r: armLoop(t, [[0, UPA], [0.35, THROW], [0.7, UPA]]), l: HIPS }) })],
    top: (t) => [<Label x={70} y={200} w={940} size={44} text="ЗАГОРЕЛОСЬ МАСЛО — ЧТО ДЕЛАТЬ?" bg="#FFE45C" s={pop(t, 0.1, 9)} rot={-3} />] },
  // 2.77 Vadik films «cooking like a chef»: talks to the phone, waves the spatula
  { name: "M2", at: A.M2, scene: "kitchen", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [VADIK(C.M2(t), VPOS, { face: { eyes: "happy", brows: "up", mouth: "talk", talk: [[0, 2]], look: [1, 0] }, handR: H_SPAT, pose: mix(idle(t, 2), { r: armLoop(t, [[0, HOLD], [0.3, UPA], [0.6, HOLD]]), l: gesture(t, 1, ["wave", "hip", "up", "hip"]) }) })],
    top: (t) => [<Label x={570} y={200} w={420} size={44} text="● REC" bg="#D21E34" fg="#FFFFFF" s={1} rot={3} />, <Label x={90} y={1550} w={900} size={46} text="«ГОТОВЛЮ КАК ШЕФ»" bg="#FFFFFF" s={pop(t, 0.3, 9)} rot={-2} />] },
  // 4.85 the oil flares up right in frame
  { name: "M3", at: A.M3, scene: "kitchen", capY: 1700, p: C.M3, enter: "cut", cam: (t) => ({ s: 1.04, x: t < 0.5 ? Math.sin(t * 70) * 8 : 0, y: 0 }),
    mid: (t) => [VADIK(C.M3(t), [0.45, 0, -1.15], { face: t < 0.2 ? { eyes: "happy", mouth: "grin" } : { eyes: "shock", brows: "up", mouth: "o", sweat: true, look: [-1, 0] }, handR: H_SPAT, pose: t < 0.2 ? idle(t) : mix(jump(cl((t - 0.2) / 0.5)), { lean: 10, r: UPA, l: UPA }) })],
    top: (t) => [<Boom x={100} y={260} text="ПЫХ!" s={pop(t, 0.15, 9)} col="#FF8A2A" rot={-8} size={130} />] },
  // 6.69 he grabs a mug of water and runs back: «Щас потушу!»
  { name: "M4", at: A.M4, scene: "kitchen", p: C.M4, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M4(t), w = along(t, 0.2, 1.4, [1.7, 0, -1.0], [0.55, 0, -1.05]); return [VADIK(c, w, { flip: w[3], face: { eyes: "open", brows: "angry", mouth: "teeth" }, handR: H_MUG, pose: w[3] ? mix(walk(t, 2.6, 1.2), { r: UPA }) : mix(idle(t, 1), { r: UPA, l: HIPS, lean: -4 }) })]; },
    top: (t) => [<Boom x={220} y={250} text="ЩАС ПОТУШУ!" s={pop(t, 0.6, 9)} col="#FFFFFF" rot={-5} size={96} />] },
  // 9.01 water hits the oil: FIREBALL; then Vadik sooty, no eyebrows
  { name: "M5", at: A.M5, scene: "kitchen", p: C.M5, enter: "cut", cam: (t) => ({ s: 1.02, x: t > 0.35 && t < 1.1 ? Math.sin(t * 80) * 14 : 0, y: t > 0.35 && t < 1.1 ? Math.sin(t * 67) * 8 : 0 }),
    mid: (t) => { const c = C.M5(t), burnt = t > 1.0; return [VADIK(c, VPOS, { soot: burnt, t, face: burnt ? { eyes: "shock", mouth: "o", look: [0, 0] } : { eyes: "squint", brows: "angry", mouth: "teeth" }, handR: t < 0.4 ? H_MUG : [], pose: t < 0.4 ? mix(idle(t), { r: armSeq(t, [[0, UPA], [0.3, THROW]]), lean: -8 }) : burnt ? mix(idle(t, 1), { r: DOWN, l: DOWN, lean: Math.sin(t * 3) * 2 }) : mix(jump(cl((t - 0.4) / 0.5)), { r: UPA, l: UPA, lean: 15 }) })]; },
    top: (t) => [<Boom x={140} y={200} text="БУ-У-УМ!" s={pop(t, 0.35, 1.0) * 1.2} col="#FF5A1A" rot={-6} size={130} />, <Flash a={t > 0.35 && t < 0.55 ? 0.7 * (1 - (t - 0.35) / 0.2) : 0} />,
      <Label x={250} y={1560} w={580} size={56} text="БЕЗ БРОВЕЙ" bg="#FFFFFF" s={pop(t, 1.9, 9)} rot={3} />] },
  // 11.81 explanation: cross-section of the pan — water sinks, boils, steam throws the oil up
  { name: "M6", at: A.M6, scene: "kitchen", p: C.M2, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const sink = cl((t - 0.3) / 1.0), boil = cl((t - 1.6) / 1.4), blow = cl((t - 3.2) / 1.6);
      const dropY = lerp(560, 1030, ease(sink)), dr = 34 + boil * 70;
      return [<rect x={0} y={0} width={1080} height={1920} fill="#0B2440" />,
        ...Array.from({ length: 14 }, (_, i) => <rect x={i * 80} y={0} width={2} height={1920} fill="#1A4F80" />), ...Array.from({ length: 24 }, (_, i) => <rect x={0} y={i * 80} width={1080} height={2} fill="#1A4F80" />),
        P_("M140 880 L940 880 L900 1120 L180 1120 Z", { fill: "#3A3A44", stroke: { width: 10, color: "#9FE4FF" } }),
        <rect x={190} y={900} width={700} height={190} fill="#E8A020" opacity={0.9} />,
        blow < 0.01 ? P_(circ(540, dropY, dr * 0.8, dr), { fill: "#6AC8FF", stroke: { width: 6, color: "#FFFFFF" } }) : null,
        boil > 0 && blow < 0.01 ? [0, 1, 2, 3].map((i) => P_(circ(540 + Math.sin(t * 9 + i) * dr, dropY - dr - 10 - i * 10, 10, 10), { fill: "#FFFFFF", opacity: 0.8 })) : null,
        blow > 0 ? <frame x={0} y={0} width={1080} height={1920} layout="none">{Array.from({ length: 18 }, (_, i) => { const a = -Math.PI / 2 + (i - 8.5) * 0.12, d = 120 + blow * 700; return P_(circ(540 + Math.cos(a) * d * 0.6, 900 + Math.sin(a) * d, 40 + blow * 50, 40 + blow * 50), { fill: i % 2 ? "#FF7A1A" : "#FFC24A", opacity: 0.9 }); })}</frame> : null,
        <Label x={90} y={240} w={900} size={44} text={t < 1.6 ? "ВОДА ТЯЖЕЛЕЕ МАСЛА" : t < 3.2 ? "ВСКИПАЕТ ЗА СЕКУНДУ" : "ПАР ВЫБРАСЫВАЕТ МАСЛО"} bg="#FFE45C" s={1} rot={-2} />,
        <text x={200} y={1150} width={300} fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#E8A020">масло</text>, blow < 0.01 ? <text x={600} y={dropY - 20} width={300} fontFamily="Montserrat" fontWeight={800} fontSize={40} color="#6AC8FF">вода</text> : null]; } },
  // 17.69 «огненный гриб до потолка»
  { name: "M7", at: A.M7, scene: "kitchen", p: C.M7, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 60) * 6, y: 0 }),
    top: (t) => [<Label x={170} y={220} w={740} size={58} text="ОГНЕННЫЙ ГРИБ" bg="#FF6A2A" fg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-3} />] },
  // 19.30 neighbour Gena bursts in with a bag of flour
  { name: "M8", at: A.M8, scene: "kitchen", p: C.M8, enter: "whip", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M8(t), g = along(t, 0, 1.0, [-2.4, 0, -0.6], [-0.35, 0, -1.0]); return [
      VADIK(c, [1.2, 0, -0.9], { soot: true, t, face: { eyes: "open", mouth: "flat", look: [-1, 0] }, pose: mix(idle(t, 1), { r: DOWN, l: DOWN }) }),
      GENA(c, g, { face: { eyes: "open", brows: "angry", mouth: "talk", talk: [[0.2, 2.6]], look: [1, 0] }, handR: H_FLOUR, pose: g[3] ? mix(walk(t, 2.6, 1.2), { r: HOLD }) : mix(idle(t, 3), { r: armLoop(t, [[0, HOLD], [0.3, UPA], [0.6, HOLD]]), l: gesture(t, 2, ["point", "up", "point"]) }) })]; },
    top: (t) => [<Boom x={160} y={220} text="МУКОЙ! МУКОЙ!" s={pop(t, 0.6, 9)} col="#FFFFFF" rot={-5} size={96} />] },
  // 22.05 flour into the fire: PUFF like gunpowder; Gena sooty too
  { name: "M9", at: A.M9, scene: "kitchen", p: C.M9, enter: "cut", cam: (t) => ({ s: 1.02, x: t > 0.3 && t < 1.0 ? Math.sin(t * 80) * 12 : 0, y: 0 }),
    mid: (t) => { const c = C.M9(t), burnt = t > 1.2; return [
      VADIK(c, [1.2, 0, -0.9], { soot: true, t, face: { eyes: burnt ? "happy" : "shock", mouth: burnt ? "grin" : "o", look: [-1, 0] }, pose: burnt ? laughPose(t, 1) : mix(idle(t, 1), { r: UPA, l: UPA }) }),
      GENA(c, [-0.35, 0, -1.0], { soot: burnt, face: burnt ? { eyes: "shock", mouth: "o" } : { eyes: "squint", brows: "angry", mouth: "teeth" }, handR: t < 0.3 ? H_FLOUR : [], pose: t < 0.3 ? mix(idle(t), { r: armSeq(t, [[0, HOLD], [0.25, THROW]]) }) : burnt ? mix(idle(t, 3), { r: DOWN, l: DOWN }) : mix(jump(cl((t - 0.3) / 0.5)), { r: UPA, l: UPA, lean: -15 }) })]; },
    top: (t) => [<Boom x={160} y={200} text="ПУФ!" s={pop(t, 0.3, 1.0) * 1.3} col="#FFFFFF" rot={8} size={140} />, <Flash a={t > 0.3 && t < 0.5 ? 0.8 * (1 - (t - 0.3) / 0.2) : 0} />,
      <Label x={140} y={1560} w={800} size={46} text="ГЕНА ТОЖЕ БЕЗ БРОВЕЙ" bg="#FFFFFF" s={pop(t, 2.1, 9)} rot={-3} />] },
  // 25.67 grandma Zina walks in, calm, with her tea
  { name: "M10", at: A.M10, scene: "kitchen", p: C.M10, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M10(t), z = along(t, 0, 1.8, [-2.4, 0, -0.5], [-0.2, 0, -1.05]); return [
      GENA(c, [-1.4, 0, -0.5], { soot: true, face: { eyes: "open", mouth: "o", look: [1, 0] }, pose: mix(idle(t, 3), { r: DOWN, l: DOWN }) }),
      VADIK(c, [1.25, 0, -0.8], { soot: true, t, face: { eyes: "open", mouth: "o", look: [-1, 0] }, pose: mix(idle(t, 1), { r: DOWN, l: DOWN }) }),
      ZINA(c, z, { face: { eyes: "smug", brows: "flat", mouth: "flat", glasses: true, blinks: [1.2] }, handR: H_TEA, pose: z[3] ? mix(walk(t, 1.0, 0.6), { r: HOLD }) : mix(idle(t, 2), { r: HOLD, l: HIPS }) })]; },
    top: (t) => [<Label x={230} y={220} w={620} size={58} text="БАБУШКА ЗИНА" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={-3} />] },
  // 27.87 close-up: she turns the knob off
  { name: "M11", at: A.M11, scene: "kitchen", p: C.M11, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [0.9, 1.05]], t), x: 0, y: 0 }),
    top: (t) => [P_(`M${key([[0, 1200], [0.25, 620]], t)} 1250 C${key([[0, 1100], [0.25, 560]], t)} 1150 ${key([[0, 1000], [0.25, 500]], t)} 1110 ${key([[0, 960], [0.25, 470]], t)} 1060`, { stroke: { width: 46, color: "#C8946A", cap: "round" } }),
      <Boom x={220} y={300} text="ЩЁЛК" s={pop(t, 0.35, 9)} col="#FFFFFF" rot={-6} size={100} />] },
  // 28.79 lid on: fire out; «Всё.»
  { name: "M12", at: A.M12, scene: "kitchen", p: C.M12, enter: "cut", cam: () => ({ s: 1.04, x: 0, y: 0 }),
    top: (t) => [<Boom x={220} y={300} text="ДЗЫНЬ" s={pop(t, 0.55, 9)} col="#FFFFFF" rot={6} size={100} />, <Label x={340} y={1560} w={400} size={80} text="ВСЁ." bg="#FFE45C" s={pop(t, 1.36, 9)} rot={-3} />] },
  // 30.63 why: no air — no fire
  { name: "M13", at: A.M13, scene: "kitchen", p: C.M13, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [2.8, 1.08]], t), x: 0, y: 0 }),
    top: (t) => [<Label x={110} y={220} w={860} size={56} text="НЕТ ВОЗДУХА — НЕТ ОГНЯ" bg="#FFFFFF" s={pop(t, 0.2, 9)} rot={-2} />,
      ...[0, 1, 2].map((i) => <frame x={180 + i * 270} y={430} width={200} height={200} layout="none" origin="center" animate={S(pop(t, 0.6 + i * 0.2, 9))}>
        {P_(circ(100, 100, 70, 70), { fill: "#BFE6FF", stroke: { width: 8, color: INK } })}<text x={0} y={70} width={200} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={52} color="#1E1418">O₂</text>
        {P_("M40 40 L160 160 M160 40 L40 160", { stroke: { width: 14, color: "#D21E34", cap: "round" } })}</frame>)] },
  // 33.51 the reel got a million views...
  { name: "M14", at: A.M14, scene: "kitchen", p: C.M2, enter: "whip", blur: 10, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Phone x={240} y={300} s={1.0} rot={-3}>
      <rect x={26} y={70} width={528} height={700} radius={36} fill="#3A3A4A" />{P_(circ(290, 420, 90, 90), { fill: "#FFFFFF", opacity: 0.85 })}{P_("M265 375 L330 420 L265 465 Z", { fill: "#1E1418" })}
      <text x={26} y={800} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={66} color="#FFFFFF">{views(key([[0, 1200], [1.6, 1000000]], t))}</text>
      <text x={26} y={890} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={34} color="#AAA4B4">просмотров</text></Phone>] },
  // 35.47 ...but not Vadik's: his reel has 12 views
  { name: "M15", at: A.M15, scene: "kitchen", p: C.M2, enter: "cut", blur: 10, cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => [VADIK(C.M2(t), [-0.35, 0, -0.7], { soot: true, t, face: { eyes: "open", brows: "none", mouth: "flat", sweat: true, look: [0.5, 0.5] }, pose: mix(crouch(0.2), { r: HOLD, l: DOWN, lean: 6 }) })],
    top: (t) => [<Phone x={560} y={520} s={0.62} rot={8}>
      <rect x={26} y={70} width={528} height={700} radius={36} fill="#5A4A40" /><text x={26} y={380} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={44} color="#FFFFFF">«ГОТОВЛЮ КАК ШЕФ»</text>
      <text x={26} y={800} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={80} color="#FF5A4A">12</text><text x={26} y={900} width={528} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={34} color="#AAA4B4">просмотров</text></Phone>] },
  // 37.19 the viral one: grandma puts the lid on, winks
  { name: "M16", at: A.M16, scene: "kitchen", p: C.M16, enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.M16(t); return [ZINA(c, [-0.2, 0, -1.05], { face: t > 1.8 ? { eyes: "smug", brows: "smug", mouth: "smirk", glasses: true, blinks: [2.2] } : { eyes: "smug", brows: "flat", mouth: "flat", glasses: true }, handR: H_TEA, pose: mix(idle(t, 2), { r: HOLD, l: armSeq(t, [[0.6, DOWN], [1.0, FWD], [1.6, DOWN]]) }) })]; },
    top: (t) => [<Label x={110} y={200} w={860} size={50} text="❤ 1 000 000 · БАБУШКА ЗИНА" bg="#FFFFFF" s={pop(t, 1.5, 9)} rot={-2} />] },
  // 40.0 loop: first frame
  { name: "M17", at: A.M17, scene: "kitchen", capY: 1700, p: () => C.M1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => [VADIK(C.M1(0), [0.6, 0, -1.15], { face: { eyes: "squint", brows: "angry", mouth: "teeth", look: [-1, 0.5] }, handR: H_MUG, pose: mix(idle(0, 1), { lean: -6, r: UPA, l: HIPS }) })],
    top: () => [<Label x={70} y={200} w={940} size={44} text="ЗАГОРЕЛОСЬ МАСЛО — ЧТО ДЕЛАТЬ?" bg="#FFE45C" s={1} rot={-3} />] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
