// Body motion for Toon (char.jsx): pass the result as <Toon pose={...}/>. Everything is computed per frame from t,
// so characters keep moving all the time (reference rule: nobody stands still).
import { ARM } from "./char.jsx";
const lerp = (a, b, u) => a + (b - a) * u, cl = (u) => (u < 0 ? 0 : u > 1 ? 1 : u), ease = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const P = (p) => (typeof p === "string" ? ARM[p] : p);
const mixPts = (A, B, u) => A.map((p, i) => [lerp(p[0], B[i][0], u), lerp(p[1], B[i][1], u)]);
// arm through a chain of poses: seq = [[time, "down"|"lift"|"point"|"slap"|"knock"|"hip"|"up"|"wave"|"fwd"|"hold"|pts], ...]
export function armSeq(t, seq) {
  if (t <= seq[0][0]) return P(seq[0][1]);
  for (let i = 0; i < seq.length - 1; i++) { const [a, pa] = seq[i], [b, pb] = seq[i + 1]; if (t < b) return mixPts(P(pa), P(pb), ease((t - a) / (b - a))); }
  return P(seq[seq.length - 1][1]);
}
// looping chain (period = last time)
const pmod = (a, n) => ((a % n) + n) % n;
export const armLoop = (t, seq) => armSeq(pmod(t, seq[seq.length - 1][0]), seq);
// talking hands: cycles gestures with a per-character seed
export function gesture(t, seed = 0, set = ["down", "hip", "wave", "point", "fwd", "down"]) {
  const per = 0.55, x = t / per + Math.abs(seed) * 1.37, k = Math.floor(x), u = ease((x - k) * 2);
  return mixPts(P(set[pmod(k, set.length)]), P(set[pmod(k + 1, set.length)]), u);
}
// legs: hip at (255|345, 690), feet at y≈985
const leg = (hx, fx, fy, kneeOut) => [[hx, 690], [hx + kneeOut, 790], [fx + kneeOut * 0.4, 880], [fx, fy]];
export function stand(t = 0, seed = 0) {      // idle: weight shift + breathing
  const w = Math.sin(t * 1.6 + seed) * 10;
  return { legL: leg(255, 240 + w, 985, -6), legR: leg(345, 360 + w, 985, 6), lean: Math.sin(t * 1.6 + seed) * 2.5, bob: Math.sin(t * 3.2 + seed) * 4 };
}
export function walk(t, speed = 1, stride = 1) {   // walk / run cycle (speed 2+ = run)
  const ph = t * speed * Math.PI * 2, sL = Math.sin(ph), sR = Math.sin(ph + Math.PI);
  const lift = (s) => Math.max(0, -Math.cos(Math.asin(Math.max(-1, Math.min(1, s))))) ;
  return { legL: leg(255, 250 + sL * 70 * stride, 985 - Math.max(0, Math.cos(ph)) * 45 * stride, sL * 30), legR: leg(345, 350 + sR * 70 * stride, 985 - Math.max(0, Math.cos(ph + Math.PI)) * 45 * stride, sR * 30),
    lean: 4 * Math.min(speed, 2), bob: -Math.abs(Math.sin(ph)) * 18 * stride, l: mixPts(ARM.down, ARM.fwd, (sR + 1) / 2 * 0.6), r: mixPts(ARM.down, ARM.fwd, (sL + 1) / 2 * 0.6) };
}
export function crouch(u) {                   // 0 stand .. 1 deep crouch (before a jump / slam)
  const k = 90 * u; return { legL: leg(255, 225, 985, -k), legR: leg(345, 375, 985, k), bob: 70 * u, lean: 0 };
}
export function jump(u) {                     // 0..1 airborne arc: legs tucked, body up
  const h = Math.sin(Math.PI * cl(u)); return { legL: leg(255, 235, 940 - 60 * h, -60 * h), legR: leg(345, 365, 940 - 60 * h, 60 * h), bob: -180 * h, lean: -5 * h };
}
export function laughPose(t, seed = 0) {      // doubled over laughing: lean + bounce + slapping knee
  const b = Math.abs(Math.sin(t * 9 + seed));
  return { ...stand(t, seed), lean: 8 + 6 * b, bob: 10 * b, r: mixPts(ARM.hip, ARM.slap, b), l: mixPts(ARM.down, ARM.hip, b) };
}
// merge helper: pose = mix(stand(t), { r: armSeq(...) })
export const mix = (...ps) => Object.assign({}, ...ps);
// move a character between two world points (feet), with ease; returns [x,y,z, moving]
export function along(t, t0, t1, A, B) { const u = ease((t - t0) / (t1 - t0)); return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u, t > t0 && t < t1]; }
// raise one knee (bend a stick over it, climb, kick): side "l"|"r", u 0..1
export function kneeUp(u, side = "r") { const k = 120 * u, L = [[255, 690], [255 - 20, 760 - k * 0.6], [235, 880 - k], [240, 985 - k * 0.9]], Rr = [[345, 690], [345, 790], [356, 880], [360, 985]];
  return side === "r" ? { legL: [[255, 690], [252, 790], [244, 880], [240, 985]], legR: [[345, 690], [360 + k * 0.4, 760 - k * 0.6], [365 + k * 0.2, 880 - k], [360, 985 - k * 0.9]] } : { legL: L, legR: Rr }; }
