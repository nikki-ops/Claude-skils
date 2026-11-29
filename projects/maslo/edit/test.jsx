export const T = 4; export const CAP_Y = 1330;
const C = (o) => () => o;
export const SHOTS = [
 { name: "A", at: 0, scene: "kitchen", p: C({ cx: 0.3, cy: 1.55, cz: 1.4, tx: 0, ty: 1.1, tz: -1.8, fov: 55, fire: 1, grade: 2 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "B", at: 1, scene: "kitchen", p: C({ cx: 0.3, cy: 1.5, cz: 1.6, tx: 0, ty: 1.6, tz: -1.8, fov: 60, ball: 1, soot: 0.6, grade: 2 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "C", at: 2, scene: "kitchen", p: C({ cx: 0.25, cy: 1.35, cz: -1.0, tx: 0, ty: 0.97, tz: -1.72, fov: 50, fire: 0.3, lid: 1, knob: 1, smoke: 1, grade: 2 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "D", at: 3, scene: "kitchen", p: C({ cx: -1.5, cy: 1.6, cz: 2.0, tx: 0.3, ty: 1.0, tz: -1.5, fov: 60, flour: 0.6, grade: 2 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
];
