export const T = 5; export const CAP_Y = 1330;
const C = (o) => () => o;
export const SHOTS = [
 { name: "A", at: 0, scene: "mtn", p: C({ cx: 30, cy: 22, cz: 40, tx: 10, ty: 0, tz: -20, fov: 55, fm: "road", fu: 20, dz: 10, tilt: 0.8, grade: 2 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "B", at: 1, scene: "mtn", p: C({ cx: 60, cy: 120, cz: 260, tx: -20, ty: -10, tz: -150, fov: 60, fm: "road", fu: 150, grade: 2 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "C", at: 2, scene: "mtn", p: C({ cx: 2, cy: 3, cz: 8, tx: 8, ty: 1, tz: -12, fov: 55, sm: "ramp", su: 18, ssink: 0.4, fountain: 1, fsrc: "svc", grade: 2 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "D", at: 3, scene: "mtn", p: C({ cx: 6, cy: 2, cz: 40, tx: 2, ty: 3, tz: 20, fov: 50, fm: "road", fu: 28, fglow: 1, smoke: 1, smokeOn: "fura", fspd: 5 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "E", at: 4, scene: "beach", p: C({ cx: 0, cy: 1.5, cz: 6, tx: 0, ty: 0.8, tz: 0, fov: 50 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
];
