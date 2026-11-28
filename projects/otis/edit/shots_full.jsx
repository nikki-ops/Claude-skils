// «Отис» — 16 shots on the Dipper voice. Sets: Three.js (scenes3.js), characters: 2D Toon. Times = sentence starts of audio/segments.json.
import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";

OUTFIT.otis = { body: "#2E2A3A", shade: "#1C1926", hat: null, tie: "#C9302C" };
OUTFIT.helper = { body: "#4CC24A", shade: "#2F9A33", hat: "straw", overalls: true };

const lerp = (a, b, u) => a + (b - a) * u;
const cl = (u) => (u < 0 ? 0 : u > 1 ? 1 : u);
const ease = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const key = (kf, t) => { if (t <= kf[0][0]) return kf[0][1]; for (let i = 0; i < kf.length - 1; i++) { const [a, va] = kf[i], [b, vb] = kf[i + 1]; if (t < b) return lerp(va, vb, ease((t - a) / (b - a))); } return kf[kf.length - 1][1]; };
const pop = (t, t0, len = 0.6) => (t < t0 || t > t0 + len ? 0 : t < t0 + 0.08 ? (t - t0) / 0.08 * 1.25 : t < t0 + 0.16 ? lerp(1.25, 1.0, (t - t0 - 0.08) / 0.08) : 1);
const circ = (cx, cy, rx, ry = rx) => { const k = 0.5523, ox = rx * k, oy = ry * k; return `M${cx} ${cy - ry} C${cx + ox} ${cy - ry} ${cx + rx} ${cy - oy} ${cx + rx} ${cy} C${cx + rx} ${cy + oy} ${cx + ox} ${cy + ry} ${cx} ${cy + ry} C${cx - ox} ${cy + ry} ${cx - rx} ${cy + oy} ${cx - rx} ${cy} C${cx - rx} ${cy - oy} ${cx - ox} ${cy - ry} ${cx} ${cy - ry} Z`; };
const P_ = (d, o = {}) => <path d={d} x={0} y={0} {...o} />;
const S = (s, r = 0) => [{ property: "scale", from: s, to: s, at: 0, duration: 0.02 }, { property: "rotation", from: r, to: r, at: 0, duration: 0.02 }];

// --- projection that matches the Three.js PerspectiveCamera (vertical fov, 1080x1920) ---
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const proj = (c, X, Y, Z) => { const ro = [c.cx, c.cy, c.cz], ww = nrm(sub([c.tx, c.ty, c.tz], ro)), uu = nrm(crs(ww, [0, 1, 0])), vv = crs(uu, ww), d = sub([X, Y, Z], ro), z = dot(d, ww), f = 1 / Math.tan((c.fov ?? 50) * Math.PI / 360);
  return { px: 540 + dot(d, uu) / z * f * 960, py: 960 - dot(d, vv) / z * f * 960, z, f }; };
const stand = (c, X, Y, Z, H = 1.6) => { const p = proj(c, X, Y, Z), s = H * p.f * 960 / (p.z * 985); return { x: p.px - 300, y: p.py - 500 - 485 * s, s }; };

// --- props & lettering ---
const BEARD = [P_("M230 300 C240 380 360 380 370 300 C350 340 250 340 230 300 Z", { fill: "#5A4030", stroke: { width: 7, color: INK } })];
const TOPHAT = (dx = 0, dy = 0, r = 0) => [<frame x={dx} y={dy} width={600} height={1000} layout="none" origin="center" animate={S(1, r)}>
  <rect x={150} y={88} width={300} height={34} radius={14} fill="#1E1A22" strokeColor={INK} strokeWidth={8} />
  <rect x={200} y={-60} width={200} height={156} radius={10} fill="#2A2430" strokeColor={INK} strokeWidth={8} />
  <rect x={200} y={60} width={200} height={26} fill="#C9302C" /></frame>];
const AXE = (rot = 0) => [<frame x={330} y={150} width={400} height={500} layout="none" origin="center" animate={S(1, rot)}>
  {P_("M60 470 L250 40", { stroke: { width: 20, color: "#8A5A30", cap: "round" } })}
  {P_("M210 40 C260 -10 350 10 360 80 C310 70 270 90 250 130 Z", { fill: "#B8BCC6", stroke: { width: 8, color: INK } })}</frame>];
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
function Door({ x, y, s = 1, open = 0 }) {   // modern elevator doors with the name plate
  const g = 150 * open;
  return <frame x={x} y={y} width={700} height={1000} layout="none" origin="center" animate={S(s)}>
    <rect x={10} y={14} width={700} height={1000} radius={24} fill="#1E1418" />
    <rect x={0} y={0} width={700} height={1000} radius={24} fill="#8A8E98" strokeColor={INK} strokeWidth={9} />
    <rect x={40} y={150} width={620} height={820} fill="#FFE9B8" />
    <rect x={40 - g} y={150} width={310} height={820} fill="#C4C8D0" strokeColor={INK} strokeWidth={6} />
    <rect x={350 + g} y={150} width={310} height={820} fill="#C4C8D0" strokeColor={INK} strokeWidth={6} />
    <rect x={210} y={40} width={280} height={80} radius={10} fill="#1E2430" />
    <text x={210} y={52} width={280} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={54} color="#F2F2F2">OTIS</text>
  </frame>;
}
const CROWD = ["skeptic", "sailor", "red", "old", "bookie"];

const A = { S1: 0, S2: 4.13, S3: 6.30, S4: 8.16, S5: 10.28, S6: 11.36, S7: 13.44, S8: 14.68, S9: 16.04, S10: 25.22, S11: 27.04, S12: 28.80, S13: 31.03, S14: 31.89, S15: 34.57, S16: 37.17 };
export const T = 40.3;
export const CAP_Y = 1330;
const UP = 9;   // platform height for the stunt

export const C = {
  S1: (t) => { const pl = key([[0, 2.4], [3.2, UP]], t); return { cx: key([[0, 1.4], [4.1, 1.0]], t), cy: pl + key([[0, 0.6], [4.1, 1.0]], t), cz: key([[0, 2.6], [4.1, 2.2]], t), tx: -0.3, ty: pl + 1.45, tz: 0.35, fov: 50, plat: pl }; },
  S2: (t) => ({ cx: key([[0, 7.0], [2.2, 6.2]], t), cy: 5.6, cz: key([[0, 7.0], [2.2, 6.4]], t), tx: 0, ty: 4.8, tz: 0, fov: 60, plat: UP }),
  S3: (t) => ({ cx: 1.8, cy: key([[0, 8.0], [1.9, 9.0]], t), cz: 3.2, tx: 0, ty: 11.5, tz: 0, fov: 50, plat: 6.5, crate: 1 }),
  S4: (t) => ({ cx: 4.0, cy: 2.2, cz: 6.0, tx: 0, ty: 4.0, tz: 0, fov: 55, crate: 1, cut: 1, cutT: t, plat: Math.max(0, 7 - 4.9 * t * t * 1.4), shake: t > 1.3 && t < 1.7 ? 1 : 0 }),
  S5: (t) => ({ cx: 0.5, cy: 1.6, cz: 7.5, tx: 0, ty: 1.4, tz: 0, fov: 50, crate: 1, cut: 1, cutT: 2, plat: 0 }),
  S6: (t) => ({ cx: key([[0, -0.3], [2.0, 0.2]], t), cy: 1.2, cz: 6.2, tx: 0, ty: key([[0, 3.2], [2.0, 3.5]], t), tz: 0, fov: 60, plat: UP }),
  S7: (t) => ({ cx: key([[0, 3.9], [1.2, 3.7]], t), cy: 10.6, cz: key([[0, 2.6], [1.2, 2.3]], t), tx: 2.5, ty: 11.5, tz: 0.4, fov: 50, plat: UP }),
  S8: (t) => ({ cx: 0.5, cy: UP + 1.2, cz: key([[0, 2.6], [1.3, 2.2]], t), tx: -0.3, ty: UP + 1.6, tz: 0.35, fov: 48, plat: UP }),
  S9: (t) => { const ph = t < 1.7 ? 1 : t < 4.24 ? 2 : t < 6.05 ? 3 : 4, cut = ph === 4 ? 1 : 0;
    return { cx: key([[0, 4.6], [9.2, -3.4]], t), cy: UP + key([[0, 1.8], [9.2, 3.0]], t), cz: key([[0, 5.6], [9.2, 5.2]], t), tx: 0, ty: UP + 2.2, tz: -0.2, fov: 55,
      plat: UP - (cut ? key([[6.05, 0], [6.6, 0.25]], t) : 0), cut, cutT: Math.max(0, t - 6.05), pawl: cut ? key([[6.1, 0], [6.6, 1]], t) : 0, hl: ph === 4 ? 3 : ph }; },
  S10: (t) => ({ cx: 4.6, cy: UP + 1.9, cz: 3.4, tx: 2.1, ty: UP + 2.7, tz: 0.2, fov: 50, plat: UP, cut: t > 0.83 ? 1 : 0, cutT: Math.max(0, t - 0.83), shake: t > 0.83 && t < 1.1 ? 0.5 : 0 }),
  S11: (t) => ({ cx: -2.4, cy: UP + 0.9, cz: 5.4, tx: 0, ty: UP + 1.2, tz: 0, fov: 50, plat: UP - key([[0, 0], [0.5, 0.3]], t), cut: 1, cutT: 1.5, pawl: key([[0.2, 0], [0.5, 1]], t), shake: t < 0.9 ? 1 - t : 0 }),
  S12: (t) => ({ cx: 0.6, cy: UP + 0.9, cz: key([[0, 2.7], [2.2, 2.3]], t), tx: -0.3, ty: UP + 1.4, tz: 0.35, fov: 48, plat: UP - 0.3, cut: 1, cutT: 2, pawl: 1 }),
  S13: (t) => ({ cx: 0.2, cy: 1.2, cz: 6.2, tx: 0, ty: 3.3, tz: 0, fov: 60, plat: UP - 0.3, cut: 1, cutT: 2, pawl: 1 }),
  S14: (t) => ({ cx: 0, cy: key([[0, 4], [2.7, 12]], t), cz: 24, tx: 0, ty: key([[0, 14], [2.7, 24]], t), tz: -40, fov: 60 }),
  S15: (t) => ({ cx: 0, cy: 12, cz: 24, tx: 0, ty: 24, tz: -40, fov: 60 }),
  S16: (t) => ({ cx: key([[0, 1.0], [3.1, 0.6]], t), cy: UP + 0.9, cz: key([[0, 3.0], [3.1, 2.6]], t), tx: -0.3, ty: UP + 1.4, tz: 0.35, fov: 48, plat: UP - 0.3, cut: 1, cutT: 2, pawl: 1 }),
};
// Otis standing on the deck (deck top = plat + 0.16), slightly left of centre so the rope stays visible
const OTIS = (c, extra = {}) => { const p = stand(c, -0.35, (c.plat ?? 0) + 0.16, 0.35, 1.7); return <Toon env="skin" {...p} o="otis" dur={4} face={{ eyes: "smug", brows: "smug", mouth: "smirk", stache: true }} hold={[...BEARD, ...TOPHAT()]} {...extra} />; };
const crowd = (c, faces, n = 5, z = 3.4, laugh = false, x0 = -2.4, dx = 1.2) => CROWD.slice(0, n).map((o, i) => [o, i]).sort((a, b) => (a[1] % 2) - (b[1] % 2)).map(([o, i]) => <Toon env="skin" {...stand(c, x0 + i * dx, 0, z - (i % 2) * 0.7)} o={o} dur={4} face={faces(i)} laugh={laugh} />);

export const SHOTS = [
  // 0.00 hook: the platform rises under the dome, he shouts «Рубите трос!»
  { name: "S1", at: A.S1, scene: "hall", capY: 1660, blur: 7, p: C.S1, cam: (t) => ({ s: key([[0, 1.0], [4.1, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [OTIS(C.S1(t), { face: t < 2.5 ? { eyes: "smug", brows: "up", mouth: "smirk", stache: true } : { eyes: "open", brows: "angry", mouth: "teeth", stache: true }, arms: { r: ["down", "up", 2.5] } })],
    top: (t) => [<Boom x={230} y={240} text="РУБИТЕ ТРОС!" s={pop(t, 2.6, 2)} rot={-6} size={96} w={640} />] },
  // 4.13 New York, 1854
  { name: "S2", at: A.S2, scene: "hall", blur: 2, p: C.S2, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.2, 1.05]], t), x: 0, y: 0 }),
    mid: (t) => [OTIS(C.S2(t)), ...crowd(C.S2(t), () => ({ eyes: "open", brows: "up", mouth: "o" }), 5, 2.4, false, 0.6)],
    top: (t) => [<Label x={190} y={260} w={700} size={66} text="НЬЮ-ЙОРК, 1854" bg="#FFE45C" s={pop(t, 0.2, 3)} rot={-3} />] },
  // 6.30 hoists hung on one rope
  { name: "S3", at: A.S3, scene: "hall", p: C.S3, enter: "fade", cam: (t) => ({ s: key([[0, 1.0], [1.9, 1.08]], t), x: 0, y: 0 }),
    top: (t) => [<Label x={170} y={300} w={740} size={58} text="ОДНА ВЕРЁВКА" bg="#FFFFFF" s={pop(t, 0.4, 3)} rot={3} />] },
  // 8.16 it snaps — the load falls
  { name: "S4", at: A.S4, scene: "hall", p: C.S4, enter: "cut", cam: (t) => ({ s: 1.04, x: t > 1.3 && t < 1.7 ? Math.sin(t * 60) * 14 : 0, y: 0 }),
    top: (t) => [<Boom x={230} y={220} text="ТРЫНЬ!" s={pop(t, 0.0, 0.6) * 0.8} col="#FFFFFF" rot={6} />, <Boom x={230} y={1000} text="БАХ!" s={pop(t, 1.3, 0.8) * 1.2} rot={-8} />] },
  // 10.28 people were never carried
  { name: "S5", at: A.S5, scene: "hall", p: C.S5, enter: "cut", cam: (t) => ({ s: 1.04, x: 0, y: 0 }),
    top: (t) => [<Label x={150} y={300} w={780} size={62} text="ЛЮДЕЙ — НИ ЗА ЧТО" bg="#D21E34" fg="#FFFFFF" s={pop(t, 0.15, 3)} rot={-4} />] },
  // 11.36 the crowd waits for him to crash
  { name: "S6", at: A.S6, scene: "hall", blur: 5, p: C.S6, enter: "whip", cam: (t) => ({ s: key([[0, 1.0], [2.0, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [OTIS(C.S6(t)), ...crowd(C.S6(t), (i) => (i % 2 ? { eyes: "open", brows: "sad", mouth: "o", sweat: true } : { eyes: "happy", brows: "up", mouth: "grin" }), 5, 3.4, false, -1.6, 0.8)],
    top: (t) => [<Boom x={200} y={260} text="РАЗОБЬЁТСЯ!" s={pop(t, 0.9, 2)} col="#FFFFFF" rot={-5} size={92} />] },
  // 13.44 the helper raises the axe
  { name: "S7", at: A.S7, scene: "hall", capY: 1660, blur: 7, p: C.S7, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [1.2, 1.08]], t), x: 0, y: 0 }),
    mid: (t) => { const c = C.S7(t); return [OTIS(c, { face: { eyes: "smug", brows: "smug", mouth: "smirk", stache: true } }),
      <Toon env="skin" {...stand(c, 2.6, 10.06, 0.5, 1.6)} o="helper" dur={2} flip face={{ eyes: "squint", brows: "angry", mouth: "teeth" }} arms={{ r: ["down", "up", 0.1] }} hold={AXE(key([[0, 40], [0.5, -20]], t))} />]; } },
  // 14.68 but Otis had a secret
  { name: "S8", at: A.S8, scene: "hall", capY: 1660, blur: 8, p: C.S8, enter: "cut", cam: (t) => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => [OTIS(C.S8(t), { face: { eyes: "smug", brows: "smug", mouth: "grin", stache: true, blinks: [0.6] }, arms: { r: ["down", "point", 0.4] } })],
    top: (t) => [<Label x={210} y={250} w={660} size={66} text="СЕКРЕТ" bg="#FFE45C" s={pop(t, 0.5, 2)} rot={4} />] },
  // 16.04–25.20 blueprint: teeth → spring → catches hidden → rope cut, catches bite
  { name: "S9", at: A.S9, scene: "blue", p: C.S9, enter: "whip", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => { const lab = t < 1.7 ? "ЗУБЧАТЫЕ РЕЙКИ" : t < 4.24 ? "ПРУЖИНА" : t < 6.05 ? "ЗАЩЁЛКИ СПРЯТАНЫ" : "ТРОС ЛОПНУЛ → ЗАЩЁЛКИ В ЗУБЦЫ", t0 = t < 1.7 ? 0.1 : t < 4.24 ? 1.7 : t < 6.05 ? 4.24 : 6.05;
      return [<Label x={90} y={220} w={900} size={lab.length > 20 ? 40 : 56} text={lab} bg="#0B2440" fg="#9FE4FF" s={pop(t, t0, 9)} rot={0} />,
        t > 6.6 && t < 8 ? <Boom x={230} y={1050} text="КЛАЦ!" s={pop(t, 6.6, 1.4)} col="#FF8A3A" rot={-6} /> : null]; } },
  // 25.22 the axe falls, the rope splits
  { name: "S10", at: A.S10, scene: "hall", blur: 4, p: C.S10, enter: "cut", cam: (t) => ({ s: 1.04, x: t > 0.83 && t < 1.1 ? Math.sin(t * 70) * 12 : 0, y: 0 }),
    mid: (t) => { const c = C.S10(t); return [<Toon env="skin" {...stand(c, 2.6, 10.06, 0.5, 1.6)} o="helper" dur={2} flip face={{ eyes: "squint", brows: "angry", mouth: "teeth" }} arms={{ r: ["up", "fwd", 0.6] }} hold={AXE(key([[0, -20], [0.8, 110]], t))} />]; },
    top: (t) => [<Boom x={200} y={260} text="ХРЯСЬ!" s={pop(t, 0.83, 1.0) * 1.1} rot={-8} />] },
  // 27.04 the platform jerks… and stops
  { name: "S11", at: A.S11, scene: "hall", blur: 3, p: C.S11, enter: "cut", cam: (t) => ({ s: 1.04, x: t < 0.9 ? Math.sin(t * 50) * 10 * (1 - t) : 0, y: 0 }),
    mid: (t) => [OTIS(C.S11(t), { face: t < 1.0 ? { eyes: "shock", brows: "up", mouth: "o", stache: true } : { eyes: "smug", brows: "smug", mouth: "smirk", stache: true } })],
    top: (t) => [<Boom x={230} y={300} text="КЛАЦ!" s={pop(t, 0.35, 0.7)} col="#FFFFFF" rot={6} />, <Label x={260} y={1560} w={560} size={60} text="СТОИТ!" bg="#8FD06A" s={pop(t, 1.07, 2)} rot={-3} />] },
  // 28.80 he lifts his hat: «Всё в порядке, господа»
  { name: "S12", at: A.S12, scene: "hall", capY: 1660, blur: 8, p: C.S12, enter: "cut", cam: (t) => ({ s: key([[0, 1.0], [2.2, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => { const u = ease((t - 0.3) / 0.35); return [<Toon env="skin" {...stand(C.S12(t), -0.35, UP - 0.3 + 0.16, 0.35, 1.7)} o="otis" dur={3} face={{ eyes: "happy", brows: "up", mouth: "grin", stache: true }} arms={{ r: ["down", "up", 0.3] }}
      hold={[...BEARD, ...TOPHAT(lerp(0, 170, u), lerp(0, -40, u), lerp(0, 20, u))]} />]; } },
  // 31.03 the crowd cheers
  { name: "S13", at: A.S13, scene: "hall", blur: 5, p: C.S13, enter: "cut", cam: (t) => ({ s: 1.04, x: 0, y: 0 }),
    mid: (t) => [OTIS(C.S13(t)), ...crowd(C.S13(t), () => ({ eyes: "happy", brows: "up", mouth: "grin" }), 5, 3.4, true, -1.6, 0.8)],
    top: (t) => [<Boom x={230} y={260} text="УРА!" s={pop(t, 0.05, 1)} rot={-6} />] },
  // 31.89 three years later — the first passenger lift
  { name: "S14", at: A.S14, scene: "city", p: C.S14, enter: "fade", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Label x={90} y={300} w={900} size={44} text="1857 · ПЕРВЫЙ ЛИФТ ДЛЯ ЛЮДЕЙ" bg="#FFE45C" s={pop(t, 0.2, 3)} rot={-3} />] },
  // 34.57 his name is still on lifts all over the world
  { name: "S15", at: A.S15, scene: "city", p: C.S15, enter: "cut", cam: (t) => ({ s: 1.0, x: 0, y: 0 }),
    top: (t) => [<Door x={190} y={400} s={key([[0, 0.9], [2.5, 0.96]], t)} open={key([[1.2, 0], [2.4, 0.6]], t)} />] },
  // 37.17 bow, «реальная история», share call
  { name: "S16", at: A.S16, scene: "hall", capY: 1660, blur: 7, p: C.S16, enter: "fade", cam: (t) => ({ s: key([[0, 1.0], [3.1, 1.06]], t), x: 0, y: 0 }),
    mid: (t) => [OTIS(C.S16(t), { face: { eyes: "smug", brows: "smug", mouth: "smirk", stache: true, blinks: [0.7] }, arms: { r: ["down", "point", 1.3] } })],
    top: (t) => [<Label x={130} y={1600} w={820} size={60} text="РЕАЛЬНАЯ ИСТОРИЯ" bg="#FFE45C" s={pop(t, 0.1, 1.15)} rot={-3} />,
      t > 1.23 ? <frame x={190} y={170} width={700} height={300} layout="none" origin="center" animate={S(pop(t, 1.23, 3) * (1 + 0.04 * Math.sin(t * 9)), -4)}>
        <rect x={12} y={16} width={680} height={270} radius={40} fill="#1E1418" />
        <rect x={0} y={0} width={680} height={270} radius={40} fill="#4C9AE8" strokeColor={INK} strokeWidth={9} />
        {P_("M70 150 L230 70 L190 220 L160 165 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } })}{P_("M160 165 L230 70", { stroke: { width: 6, color: INK } })}
        <text x={230} y={50} width={430} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={70} color="#FFFFFF" strokeColor={INK} strokeWidth={5}>СКИНЬ</text>
        <text x={230} y={140} width={430} align="center" fontFamily="Montserrat" fontWeight={800} fontSize={70} color="#FFE45C" strokeColor={INK} strokeWidth={5}>ДРУГУ</text>
      </frame> : null] },
];
for (const s of SHOTS) s.enter = s.enter || "cut";
