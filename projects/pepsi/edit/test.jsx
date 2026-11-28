export const T = 2; export const CAP_Y = 1330;
const C = (o) => () => o;
export const SHOTS = [
 { name: "A", at: 0, scene: "school", p: C({ cx: 8, cy: 6, cz: 12, tx: 0, ty: 3.0, tz: 1, fov: 50, jy: 4.5 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
 { name: "B", at: 1, scene: "school", p: C({ cx: 6.5, cy: 3.5, cz: 8.5, tx: 0.5, ty: 1.5, tz: 1.5, fov: 50, jy: 1.3 }), cam: () => ({ s: 1, x: 0, y: 0 }) },
];
