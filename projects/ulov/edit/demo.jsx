import { Toon, OUTFIT, INK } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx";
import { armSeq, armLoop, stand as idle, walk, crouch, kneeUp, along, mix } from "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs";
OUTFIT.worker = { body: "#F28C1A", shade: "#C06A10", hat: null };
OUTFIT.boss = { body: "#2A3346", shade: "#1A2130", hat: null, tie: "#C8302C" };
const P_ = (d, o = {}) => <path d={d} x={0} y={0} {...o} />;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const proj = (c, X, Y, Z) => { const ro = [c.cx, c.cy, c.cz], ww = nrm(sub([c.tx, c.ty, c.tz], ro)), uu = nrm(crs(ww, [0, 1, 0])), vv = crs(uu, ww), d = sub([X, Y, Z], ro), z = dot(d, ww), f = 1 / Math.tan((c.fov ?? 50) * Math.PI / 360); return { px: 540 + dot(d, uu) / z * f * 960, py: 960 - dot(d, vv) / z * f * 960, z, f }; };
const stand = (c, X, Y, Z, H = 1.7) => { const p = proj(c, X, Y, Z), s = H * p.f * 960 / (p.z * 985); return { x: p.px - 300, y: p.py - 500 - 485 * s, s }; };
const xr = (z) => (z < 0 ? -0.0016 * z * z : 0), yr = (z) => 0.12 * z;
const RA = 0.5236, RD = [Math.sin(RA), 0, -Math.cos(RA)], RN = [-RD[2], 0, RD[0]];
const ramp0 = () => [xr(-6) + 3.6, yr(-6), -6], rampP = (t) => { const p = ramp0(); return [p[0] + RD[0] * t, p[1] + 0.02 * t, p[2] + RD[2] * t]; };
const onRamp = (t, side) => { const p = rampP(t); return [p[0] + RN[0] * side, p[1], p[2] + RN[2] * side]; };
// shovel held at the hand, pointing along the forearm (+x), blade down-forward
const SHOVEL = [P_("M260 300 L460 300", { stroke: { width: 14, color: "#8A5A30", cap: "round" } }), P_("M450 270 C500 260 530 300 520 340 C490 350 460 335 455 320 Z", { fill: "#9AA0AA", stroke: { width: 7, color: INK } })];
export const T = 4; export const CAP_Y = 1330;
const cam = (t) => { const e = onRamp(1.5, -3.2), g = onRamp(8, -0.6); return { cx: e[0], cy: e[1] + 1.7, cz: e[2], tx: g[0], ty: g[1] + 1.2, tz: g[2], fov: 52, grade: 2, dz: 16, tilt: 0.85 }; };
export const SHOTS = [{ name: "D", at: 0, scene: "mtn", p: cam, cam: () => ({ s: 1, x: 0, y: 0 }), mid: (t) => { const c = cam(t);
  const w = along(t, 0, 1.6, onRamp(11, 1.8), onRamp(6.2, -1.6)); const dig = t > 1.6 ? ((t - 1.6) % 0.9) / 0.9 : 0;
  const pose = w[3] ? mix(walk(t, 1.8), { r: [[212, 440], [170, 540], [230, 560], [290, 540]], l: [[212, 440], [180, 520], [210, 560], [260, 560]] })
    : mix(crouch(dig < 0.5 ? dig : 1 - dig), { lean: dig < 0.5 ? 14 : -4, r: armSeq(dig, [[0, [[212, 440], [150, 560], [180, 680], [240, 720]]], [0.5, [[212, 440], [150, 560], [180, 680], [240, 720]]], [0.75, [[212, 440], [120, 420], [150, 300], [220, 240]]], [1, [[212, 440], [150, 560], [180, 680], [240, 720]]]]), l: [[212, 440], [200, 540], [240, 600], [290, 600]] });
  return [<Toon env="skin" {...stand(c, w[0], w[1], w[2], 1.7)} o="worker" dur={4} flip={w[3]} face={{ eyes: "open", brows: "angry", mouth: "teeth", look: [1, 0.5] }} pose={pose} handR={SHOVEL}
    hold={[P_("M170 120 C170 30 430 30 430 120 Z", { fill: "#F2C21A", stroke: { width: 8, color: INK } })]} />,
    <Toon env="skin" {...stand(c, ...onRamp(9, 1.4), 1.75)} o="boss" dur={4} tint="#8A4AB8" face={{ eyes: "squint", brows: "angry", mouth: "teeth", look: [-1, 0] }} pose={mix(kneeUp(t > 2 ? 1 : 0), { r: [[212, 440], [120, 420], [110, 330], [138, 246]] })} />]; } }];
