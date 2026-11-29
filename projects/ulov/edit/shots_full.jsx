// «Улавливатель» — 19 shots on the Dipper voice (51.3 s). Three.js set: scenes3.js (mtn, beach). Characters: 2D Toon + motion.mjs.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, gesture, stand as idle, walk, crouch, jump, laughPose, mix } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";

OUTFIT.worker = { body: "#F28C1A", shade: "#C06A10", hat: null };
OUTFIT.boss = { body: "#2A3346", shade: "#1A2130", hat: null, tie: "#C8302C" };
OUTFIT.dr1 = { body: "#5B8DE8", shade: "#3A64B8", hat: "cap" };
OUTFIT.dr2 = { body: "#8FD06A", shade: "#5FA048", hat: null };
OUTFIT.dr3 = { body: "#B79AE8", shade: "#8A70C0", hat: "visor" };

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

// same road math as scenes3.js
const xr = (z) => (z > 40 ? 22 * Math.sin((z - 40) / 28) * Math.min(1, (z - 40) / 25) : z < 0 ? -0.0016 * z * z : 0);
const yr = (z) => (z > -200 ? 0.12 * z : -24 + (z + 200) * 0.01);
const RA = 0.5236, RD = [Math.sin(RA), 0, -Math.cos(RA)], RN = [-RD[2], 0, RD[0]];
const ramp0 = () => [xr(-6) + 3.6, yr(-6), -6];
const rampP = (t) => { const p = ramp0(); return [p[0] + RD[0] * t, p[1] + 0.02 * t, p[2] + RD[2] * t]; };
const roadP = (z, lane = 2) => [xr(z) + lane, yr(z), z];
const onRamp = (t, side) => { const p = rampP(t); return [p[0] + RN[0] * side, p[1], p[2] + RN[2] * side]; };   // side: + right

// --- props / lettering ---
const HELMET = (col = "#F2C21A") => [P_("M170 120 C170 30 430 30 430 120 Z", { fill: col, stroke: { width: 8, color: INK } }), <rect x={150} y={108} width={300} height={26} radius={10} fill={col} strokeColor={INK} strokeWidth={7} />];
const VEST = [P_("M215 470 L230 690 M385 470 L370 690", { stroke: { width: 14, color: "#E8F0A0", cap: "round" } })];
const SHOVEL = (rot = 0) => [<frame x={340} y={360} width={300} height={500} layout="none" origin="center" animate={S(1, rot)}>{P_("M60 40 L220 420", { stroke: { width: 16, color: "#8A5A30", cap: "round" } })}{P_("M190 400 C220 390 260 430 250 480 C210 490 180 470 175 430 Z", { fill: "#9AA0AA", stroke: { width: 7, color: INK } })}</frame>];
const PHONE = [<rect x={380} y={470} width={100} height={160} radius={14} fill="#2A2A36" strokeColor={INK} strokeWidth={7} />, <rect x={392} y={484} width={76} height={120} radius={6} fill="#8FD0F0" />];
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
function Speedo({ x, y, v, s = 1, shake = 0 }) {
  const a = (-210 + (v / 160) * 240) * Math.PI / 180;
  return <frame x={x + shake} y={y} width={420} height={420} layout="none" origin="center" animate={S(s)}>
    {P_(circ(210, 210, 200), { fill: "#1E1A22", stroke: { width: 12, color: INK } })}{P_(circ(210, 210, 178), { stroke: { width: 6, color: "#55505E" } })}
    {Array.from({ length: 9 }, (_, i) => { const b = (-210 + i * 30) * Math.PI / 180; return P_(`M${210 + Math.cos(b) * 150} ${210 + Math.sin(b) * 150} L${210 + Math.cos(b) * 176} ${210 + Math.sin(b) * 176}`, { stroke: { width: 8, color: i >= 6 ? "#FF4A3A" : "#F2F2F2", cap: "round" } }); })}
    {P_(`M210 210 L${210 + Math.cos(a) * 150} ${210 + Math.sin(a) * 150}`, { stroke: { width: 12, color: "#FF4A3A", cap: "round" } })}{P_(circ(210, 210, 18), { fill: "#F2F2F2" })}
    <text x={0} y={270} width={420} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={72} color="#FFFFFF">{String(Math.round(v))}</text>
    <text x={0} y={350} width={420} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={30} color="#AAA4B4">км/ч</text></frame>;
}
const DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]], HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]], UPA = [[212, 440], [120, 420], [110, 330], [138, 246]], FWD = [[212, 440], [120, 520], [70, 560], [20, 560]];

const A = { U1: 0, U2: 2.75, U3: 4.81, U4: 8.59, U5: 11.52, U6: 15.10, U7: 16.38, U8: 18.86, U9: 21.68, U10: 22.89, U11: 24.50, U12: 28.34, U13: 31.18, U14: 33.79, U15: 36.08, U16: 37.67, U17: 39.31, U18: 42.59, U19: 47.01, U20: 48.29, U21: 51.35 };
export const T = 51.55;
export const CAP_Y = 1330;
const G = { grade: 2 };

// camera helpers
const look = (eye, tgt, fov = 50) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
export const C = {
  U1: (t) => { const e = onRamp(2.2 + t * 0.25, -2.4), g = onRamp(9, -0.8); return { ...look([e[0], e[1] + 1.7, e[2]], [g[0], g[1] + 1.3, g[2]], 52), dz: 16, tilt: 0.85 }; },
  U2: (t) => { const a = rampP(0), b = rampP(70); return { ...look([a[0] - 14, a[1] + key([[0, 9], [2, 12]], t), a[2] + 18], [lerp(a[0], b[0], 0.6), b[1] + 2, lerp(a[2], b[2], 0.6)], 55), dz: 13, tilt: 0 }; },
  U3: (t) => { const b = onRamp(6, 1.5), e = onRamp(9.2, -0.6); return { ...look([e[0], e[1] + 0.9, e[2]], [b[0], b[1] + 2.0, b[2]], 52), dz: 22, tilt: 0 }; },
  U4: (t) => { const s = rampP(2); return { ...look([s[0] - 6, s[1] + 2.2, s[2] + key([[0, 10], [2.9, 8.5]], t)], [s[0] + 3, s[1] + 2.4, s[2] - 2], 55) }; },
  U5: (t) => ({ ...look([key([[0, 80], [3.6, 60]], t), key([[0, 150], [3.6, 120]], t), 300], [-10, -20, -60], 58), fm: "road", fu: key([[0, 200], [3.6, 170]], t), fspd: 3 }),
  U6: (t) => { const z = key([[0, 90], [1.3, 76]], t), r = roadP(z); return { ...look([r[0] - 12, r[1] + 4, r[2] - 22], [r[0], r[1] + 2, r[2]], 50), fm: "road", fu: z, fspd: 3, fglow: key([[0, 0.2], [1.3, 0.6]], t) }; },
  U7: (t) => { const z = 60 - t * 6, r = roadP(z); return { ...look([r[0] + 2.6, r[1] + 0.9, r[2] - 6.6], [r[0] + 1.1, r[1] + 0.6, r[2] - 5.0], 45), fm: "road", fu: z, fspd: 6, fglow: key([[0, 0.6], [1.6, 1.2]], t), smoke: key([[0.4, 0], [1.6, 0.9]], t), smokeOn: "fura" }; },
  U8: (t) => { const z = key([[0, 48], [2.8, 10]], t), r = roadP(z); return { ...look([r[0] - 9, r[1] + 3, r[2] - 14 - t * 2], [r[0], r[1] + 2, r[2]], 55), fm: "road", fu: z, fspd: 12, fglow: 1.2, smoke: 0.8, smokeOn: "fura" }; },
  U9: (t) => { const w = onRamp(6, -1.5); return { ...look([w[0] - 1.2, w[1] + 1.5, w[2] + 3.4], [w[0], w[1] + 2.0, w[2]], 50) }; },
  U10: (t) => { const g = onRamp(key([[0, 3], [1.6, 4]], t), 0); return { ...look([g[0] - 0.6, g[1] + 0.9, g[2] + 1.6], [g[0] + 0.3, g[1] + 0.05, g[2] - 0.6], 50) }; },
  U11: (t) => ({ cx: 0.3, cy: 1.3, cz: key([[0, 4.2], [3.8, 3.6]], t), tx: 0, ty: 0.85, tz: 0, fov: 50, ...G }),
  U12: (t) => { const u = key([[0, 2], [2.8, 16]], t), p = rampP(u); return { ...look([p[0] - RN[0] * 11 - RD[0] * 5, p[1] + 3.2, p[2] - RN[2] * 11 - RD[2] * 5], [p[0], p[1] + 0.8, p[2]], 50), fm: "ramp", fu: u, fsink: key([[0, 0], [2.8, 0.55]], t), fspd: key([[0, 8], [2.8, 0]], t), fountain: key([[0, 1], [2.6, 0.2]], t), fsrc: "fura" }; },
  U13: (t) => { const b = onRamp(5, 1.2); return { ...look([b[0] - 1.4, b[1] + 1.0, b[2] + 3.0], [b[0], b[1] + 1.9, b[2]], 52) }; },
  U14: (t) => { const z = key([[0, 110], [2.3, 92]], t), r = roadP(z); return { ...look([r[0] - 8, r[1] + 3, r[2] - 15], [r[0], r[1] + 1.5, r[2]], 52), sm: "road", su: z, sspd: 4 }; },
  U15: (t) => { const z = 80 - t * 6, r = roadP(z); return { ...look([r[0] + 2.4, r[1] + 0.7, r[2] - 3.4], [r[0] + 1.0, r[1] + 0.45, r[2] - 1.8], 45), sm: "road", su: z, sspd: 6, sglow: 1.2, smoke: 1, smokeOn: "svc" }; },
  U16: (t) => { const z = 70 - t * 4, r = roadP(z); return { ...look([r[0] + 0.45, r[1] + 1.95, r[2] - 1.45], [r[0] - 0.45, r[1] + 1.85, r[2] + 0.2], 60), sm: "road", su: z, sspd: 8, sglow: 1.2 }; },
  U17: (t) => { const z = key([[0, 50], [3.3, 14]], t), r = roadP(z); return { ...look([r[0] + 0.2, r[1] + 2.3, r[2] - 1.2], [r[0] - 6, r[1] - 2, r[2] - 50], 62), sm: "road", su: z, sspd: 12, sglow: 1.2 }; },
  U18: (t) => { const onR = t > 0.9; const u = onR ? key([[0.9, 0], [3.8, 21]], t) : key([[0, 6], [0.9, -6]], t); const p = onR ? rampP(u) : roadP(u);
    return { ...look([p[0] - 10, p[1] + 4.5, p[2] + 12], [p[0], p[1] + 0.8, p[2]], 52), sm: onR ? "ramp" : "road", su: u, ssink: onR ? key([[1.2, 0], [3.7, 0.5]], t) : 0, sspd: onR ? key([[0.9, 10], [3.8, 0]], t) : 12, fountain: onR ? key([[0.9, 1], [3.6, 0.6], [4.4, 0]], t) : 0, fsrc: "svc", sglow: 1 }; },
  U19: (t) => { const p = rampP(21); return { ...look([p[0] + RD[0] * 9 - RN[0] * 3, p[1] + 1.8, p[2] + RD[2] * 9 - RN[2] * 3], [p[0] + RD[0] * 2, p[1] + 1.2, p[2] + RD[2] * 2], 50), sm: "ramp", su: 21, ssink: 0.5 }; },
  U20: (t) => C.U1(0 + t * 0.4),
};
const U1cam = C.U1;
const WORKER = (c, X, Y, Z, extra = {}, t = 0) => <Toon env="skin" {...stand(c, X, Y, Z, 1.7)} o="worker" dur={4} face={{ eyes: "smug", brows: "smug", mouth: "smirk" }} hold={[...HELMET(), ...VEST]} pose={mix(idle(t, 1), { r: gesture(t, 2), l: HIPS })} {...extra} />;
const BOSS = (c, X, Y, Z, extra = {}, t = 0) => <Toon env="skin" {...stand(c, X, Y, Z, 1.75)} o="boss" dur={4} face={{ eyes: "open", brows: "angry", mouth: "teeth", glasses: true }} hold={HELMET("#F2F2F2")} pose={mix(idle(t, 3), { r: gesture(t, 1, ["point", "fwd", "up", "point"]), l: HIPS })} {...extra} />;
const shovelPose = (t) => { const ph = (t % 1.0); return mix(crouch(ph < 0.5 ? ph * 0.6 : (1 - ph) * 0.6), { lean: ph < 0.5 ? 10 : -6, r: armSeq(ph, [[0, FWD], [0.45, DOWN], [0.7, UPA], [1, FWD]]), l: armSeq(ph, [[0, FWD], [0.45, DOWN], [0.7, "lift"], [1, FWD]]) }); };

export const SHOTS = [
  // 0.00 hook: worker shovels gravel from a tipping dump truck into the ramp
  { name: "U1", at: A.U1, scene: "mtn", capY: 1700, p: C.U1, cam: (t) => ({ s: key([[0, 1.0], [2.7, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.U1(t), w = onRamp(6.2, -1.6); return [WORKER(c, w[0], w[1], w[2], { face: { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: shovelPose(t), hold: [...HELMET(), ...VEST, ...SHOVEL(Math.sin(t * 6.28) * 25)] }, t)]; } },
  // 2.75 the ramp: 100 m of gravel into a dead end
  { name: "U2", at: A.U2, scene: "mtn", p: C.U2, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={290} y={250} w={500} size={70} text="100 М" bg="#FFE45C" s={pop(t, 0.2, 9)} rot={-4} />, <Label x={290} y={1560} w={500} size={64} text="ТУПИК" bg="#D21E34" fg="#FFFFFF" s={pop(t, 1.2, 9)} rot={3} />] },
  // 4.81 the boss yells
  { name: "U3", at: A.U3, scene: "mtn", capY: 1700, blur: 6, p: C.U3, cam: (t) => ({ s: 1.0, x: t > 2.64 && t < 2.9 ? Math.sin(t * 80) * 10 : 0, y: 0 }),
    mid: (t) => { const c = C.U3(t), b = onRamp(6, 1.5); return [BOSS(c, b[0], b[1], b[2], { pose: mix(idle(t, 3), { lean: Math.sin(t * 8) * 3, r: armLoop(t, [[0, "point"], [0.25, "up"], [0.5, "point"]]), l: armLoop(t + 0.2, [[0, "fwd"], [0.3, "hip"], [0.6, "fwd"]]) }) }, t)]; },
    top: (t) => [<Boom x={220} y={150} text="ДЕНЬГИ В ПЕСОК!" s={pop(t, 2.64, 9)} rot={-6} size={84} w={660} />] },
  // 8.59 drivers laugh and photograph the sign
  { name: "U4", at: A.U4, scene: "mtn", p: C.U4, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.9, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.U4(t), s = rampP(2); return [["dr1", -2.6, 0.5], ["dr2", -0.6, 1.8], ["dr3", 1.4, 0.6]].map(([o, dx, dz], i) =>
      <Toon env="skin" {...stand(c, s[0] - 3.2 + dx * 0.8, s[1], s[2] + 5.2 + dz * 0.4, 1.7)} o={o} dur={4} face={{ eyes: "happy", brows: "up", mouth: "grin" }} hold={i === 1 ? PHONE : []} pose={i === 1 ? mix(idle(t, 2), { r: [[212, 440], [170, 540], [220, 580], [270, 560]], lean: -4 }) : laughPose(t, i * 1.3)} />); },
    top: (t) => [<Boom x={230} y={170} text="ХА-ХА-ХА" s={pop(t, 0.1, 9)} col="#FFFFFF" rot={-5} />, (t > 1.6 && t < 1.75) || (t > 2.3 && t < 2.42) ? <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={0.7} /> : null] },
  // 11.52 serpentine, 12 km descent, city below
  { name: "U5", at: A.U5, scene: "mtn", p: C.U5, enter: "fade", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={190} y={230} w={700} size={60} text="12 КМ СПУСКА" bg="#FFFFFF" s={pop(t, 1.22, 9)} rot={-3} />, <Label x={300} y={1560} w={480} size={64} text="ГОРОД" bg="#FFE45C" s={pop(t, 2.69, 9)} rot={3} />] },
  // 15.10 a truck descends on the brakes
  { name: "U6", at: A.U6, scene: "mtn", p: C.U6, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }) },
  // 16.38 close-up: brake discs glow red, smoke
  { name: "U7", at: A.U7, scene: "mtn", p: C.U7, enter: "cut", cam: (t) => ({ s: 1.04, x: Math.sin(t * 40) * 3, y: 0 }),
    top: (t) => [<Boom x={220} y={240} text="ТОРМОЗА ГОРЯТ" s={pop(t, 0.3, 9) * 0.85} col="#FF6A3A" rot={-4} size={90} />] },
  // 18.86 the truck runs away: 100 → 120
  { name: "U8", at: A.U8, scene: "mtn", p: C.U8, enter: "whip", cam: (t) => ({ s: 1.02, x: Math.sin(t * 50) * 6, y: Math.sin(t * 43) * 4 }),
    top: (t) => [<Speedo x={330} y={200} v={t < 1.0 ? key([[0, 85], [1.0, 100]], t) : key([[1.0, 100], [2.1, 120]], t)} s={0.95} shake={Math.sin(t * 60) * 4} />] },
  // 21.68 but the worker had a secret
  { name: "U9", at: A.U9, scene: "mtn", capY: 1700, blur: 6, p: C.U9, enter: "cut", cam: (t) => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => { const c = C.U9(t), w = onRamp(6, -1.5); return [WORKER(c, w[0], w[1], w[2], { face: { eyes: "smug", brows: "smug", mouth: "grin", blinks: [0.6] }, pose: mix(idle(t, 2), { lean: -4, r: armSeq(t, [[0, "hip"], [0.4, "point"]]), l: HIPS }) }, t)]; },
    top: (t) => [<Label x={290} y={230} w={500} size={70} text="СЕКРЕТ" bg="#FFE45C" s={pop(t, 0.3, 9)} rot={4} />] },
  // 22.89 macro: loose, deep gravel
  { name: "U10", at: A.U10, scene: "mtn", p: C.U10, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.6, 1.08]], t), x: 0, y: 0 }),
    top: (t) => [<Label x={170} y={250} w={740} size={58} text="НЕ УТРАМБОВАН" bg="#FFFFFF" s={pop(t, 0.6, 9)} rot={-3} />] },
  // 24.50 beach analogy: run on sand — feet sink
  { name: "U11", at: A.U11, scene: "beach", p: C.U11, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.U11(t), sink = key([[1.97, 0], [3.0, 0.22]], t), st = stand(c, 0, -sink, 0, 1.7); return [
      <Toon env="skin" {...st} o="dr1" dur={4} face={t < 1.97 ? { eyes: "happy", brows: "up", mouth: "grin" } : { eyes: "shock", brows: "up", mouth: "o", sweat: true }} pose={walk(t, t < 1.97 ? 1.6 : 0.6, t < 1.97 ? 1 : 0.4)} />,
      P_(`M0 ${st.y + 500 + 400 * st.s} C300 ${st.y + 470 + 400 * st.s} 780 ${st.y + 470 + 400 * st.s} 1080 ${st.y + 500 + 400 * st.s} L1080 1920 L0 1920 Z`, { fill: "#E2C98E" })]; },
    top: (t) => [<Label x={220} y={240} w={640} size={60} text="КАК ПЕСОК" bg="#FFE45C" s={pop(t, 1.3, 9)} rot={-3} />, <Boom x={220} y={430} text="ВЯЗНУТ!" s={pop(t, 2.2, 9)} col="#FFFFFF" rot={6} size={96} />] },
  // 28.34 wheels sink — every stone takes speed away
  { name: "U12", at: A.U12, scene: "mtn", p: C.U12, enter: "whip", cam: (t) => ({ s: 1.02, x: Math.sin(t * 30) * 4 * (1 - cl(t / 2.8)), y: 0 }),
    top: (t) => [<Speedo x={600} y={170} v={key([[0, 110], [2.8, 0]], t)} s={0.6} />] },
  // 31.18 boss: pave it on Monday
  { name: "U13", at: A.U13, scene: "mtn", capY: 1700, blur: 6, p: C.U13, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.U13(t), b = onRamp(5, 1.2); return [BOSS(c, b[0], b[1], b[2], { face: { eyes: "smug", brows: "angry", mouth: "talk", talk: [[0.2, 2.4]], glasses: true }, pose: mix(idle(t, 3), { r: armSeq(t, [[0, "hip"], [0.5, "point"], [1.8, "fwd"]]), l: HIPS }) }, t)]; },
    top: (t) => [<Label x={170} y={230} w={740} size={50} text="ПН: ЗАКАТАТЬ АСФАЛЬТОМ" bg="#FFFFFF" s={pop(t, 0.8, 9)} rot={-3} />] },
  // 33.79 Friday: the boss drives down himself
  { name: "U14", at: A.U14, scene: "mtn", p: C.U14, enter: "fade", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={290} y={230} w={500} size={70} text="ПЯТНИЦА" bg="#FFE45C" s={pop(t, 0.2, 9)} rot={-4} />] },
  // 36.08 burning smell — smoke from his wheels
  { name: "U15", at: A.U15, scene: "mtn", p: C.U15, enter: "cut", cam: (t) => ({ s: 1.04, x: Math.sin(t * 40) * 3, y: 0 }),
    top: (t) => [<Boom x={220} y={240} text="ЗАПАХ ГАРИ" s={pop(t, 0.6, 9) * 0.9} col="#FF6A3A" rot={-4} size={96} />] },
  // 37.67 in the cab: brake pedal to the floor
  { name: "U16", at: A.U16, scene: "mtn", capY: 1720, p: C.U16, enter: "cut", cam: (t) => ({ s: 1.0, x: Math.sin(t * 50) * 6, y: 0 }),
    top: (t) => [<Toon env="skin" x={180} y={620} s={1.4} o="boss" dur={2} face={{ eyes: "shock", brows: "up", mouth: "o", glasses: true, sweat: true }} hold={HELMET("#F2F2F2")} pose={mix(crouch(key([[0.6, 0], [0.9, 0.3]], t)), { lean: -6, r: FWD, l: FWD })} />,
      P_(circ(540, 1460, 250, 250), { stroke: { width: 40, color: "#1E1A22" } }), P_("M290 1460 L790 1460 M540 1460 L540 1710", { stroke: { width: 30, color: "#1E1A22" } }),
      <Boom x={220} y={240} text="ТОРМОЗ В ПОЛ!" s={pop(t, 0.5, 9)} col="#FFFFFF" rot={-5} size={90} />] },
  // 39.31 110 km/h; city ahead; 41.19 the ramp on the right
  { name: "U17", at: A.U17, scene: "mtn", p: C.U17, enter: "whip", cam: (t) => ({ s: 1.0, x: Math.sin(t * 50) * 5, y: Math.sin(t * 41) * 3 }),
    top: (t) => [<Speedo x={60} y={1260} v={110} s={0.7} shake={Math.sin(t * 60) * 4} />, t > 1.88 ? P_(`M${760} ${key([[1.88, 900], [3.2, 1000]], t)} l120 0 l0 -60 l90 100 l-90 100 l0 -60 l-120 0 Z`, { fill: "#2E9E4E", stroke: { width: 8, color: INK } }) : null,
      <Label x={560} y={230} w={460} size={60} text="ТУПИК" bg="#2E9E4E" fg="#FFFFFF" s={pop(t, 1.88, 9)} rot={4} />] },
  // 42.59 he swerves in, gravel fountain, sinks to the hubs... and stops
  { name: "U18", at: A.U18, scene: "mtn", p: C.U18, enter: "cut", cam: (t) => ({ s: 1.02, x: t > 0.9 && t < 3.8 ? Math.sin(t * 60) * 8 * (1 - (t - 0.9) / 2.9) : 0, y: 0 }),
    top: (t) => [<Boom x={220} y={260} text="ХРУСТ!" s={pop(t, 0.85, 1.2)} col="#FFFFFF" rot={-6} />, <Label x={290} y={1560} w={500} size={66} text="СТОП." bg="#2E9E4E" fg="#FFFFFF" s={pop(t, 3.8, 9)} rot={-3} />] },
  // 47.01 one metre from the end
  { name: "U19", at: A.U19, scene: "mtn", capY: 1720, p: C.U19, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.3, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.U19(t), p = rampP(21), q = [p[0] - RN[0] * 1.9 + RD[0] * 4.2, p[1], p[2] - RN[2] * 1.9 + RD[2] * 4.2]; return [BOSS(c, q[0], q[1], q[2], { face: { eyes: "shock", brows: "up", mouth: "o", glasses: true, sweat: true }, pose: mix(crouch(0.25), { lean: 6, r: DOWN, l: DOWN }) }, t)]; },
    top: (t) => [<Label x={340} y={230} w={400} size={80} text="1 М" bg="#FFE45C" s={pop(t, 0.2, 9)} rot={-4} />] },
  // 48.29 Monday: no asphalt — more gravel (dump truck tips again, worker smug) -> loops into the first frame
  { name: "U20", at: A.U20, scene: "mtn", capY: 1700, p: (t) => C.U1(t * 0.9), enter: "fade", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    mid: (t) => { const c = C.U1(t * 0.9), w = onRamp(6.2, -1.6); return [WORKER(c, w[0], w[1], w[2], { face: { eyes: "smug", brows: "smug", mouth: "grin" }, pose: t < 1.2 ? mix(idle(t, 1), { r: armSeq(t, [[0, "hip"], [0.5, "wave"]]), l: HIPS }) : shovelPose(t), hold: [...HELMET(), ...VEST, ...SHOVEL(Math.sin(t * 6.28) * 25)] }, t)]; },
    top: (t) => [<Label x={190} y={230} w={700} size={64} text="ПН: ЕЩЁ ГРАВИЙ" bg="#FFE45C" s={pop(t, 1.79, 1.2)} rot={-3} />] },
  // 51.35 loop: first frame
  { name: "U21", at: A.U21, scene: "mtn", capY: 1700, p: () => C.U1(0), enter: "cut", cam: () => ({ s: 1.0, x: 0, y: 0 }),
    mid: () => { const c = C.U1(0), w = onRamp(6.2, -1.6); return [WORKER(c, w[0], w[1], w[2], { face: { eyes: "squint", brows: "angry", mouth: "teeth" }, pose: shovelPose(0), hold: [...HELMET(), ...VEST, ...SHOVEL(0)] }, 0)]; } },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
