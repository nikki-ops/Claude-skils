export const T = 3; export const CAP_Y = 1330;
const C = (o) => () => o;
export const SHOTS = [
 { name: "A", at: 0, scene: "hall", p: C({ cx: 6, cy: 2.2, cz: 11, tx: 0, ty: 6, tz: 0, fov: 55, plat: 9, pawl: 0 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "B", at: 1, scene: "blue", p: C({ cx: 3.5, cy: 10, cz: 5, tx: 0, ty: 10.6, tz: -0.3, fov: 45, plat: 8, pawl: 1, cut: 1, hl: 3 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "C", at: 2, scene: "city", p: C({ cx: 0, cy: 6, cz: 20, tx: 0, ty: 16, tz: -40, fov: 60 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
];
