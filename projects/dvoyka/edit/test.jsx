const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, grade: 2 });
const V = [
  { ...look([1.2, 1.5, 3.0], [-0.2, 1.5, -4], 50), rule: 1, tw: 1, ans: 1 },
  { ...look([0.3, 1.8, -3.5], [0, 0.6, 3], 60), rule: 1 },
  { ...look([-4.5, 1.2, 1.0], [-1.5, 1.2, -3.0], 50), rule: 1, chalk: 0.3 },
  { ...look([3.6, 1.4, 6.5], [0.5, 1.0, 1.5], 55), rule: 1 },
];
export const T = V.length;
export const SHOTS = V.map((v, i) => ({ name: "v" + i, at: i, scene: "cls", p: () => v, cam: () => ({ s: 1, x: 0, y: 0 }), enter: "cut" }));
