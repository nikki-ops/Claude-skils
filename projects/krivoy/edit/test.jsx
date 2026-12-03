const look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, grade: 2 });
const V = [
  look([2.6, 1.5, 6.5], [0.6, 1.3, 0.5], 55),
  look([-18.5, 1.7, -12.5], [0, 1.2, 0], 40),
  { ...look([0.9, 1.5, 0.6], [-16, 1.0, -9.5], 40), fire: 1, aim: [0.1, 1.5, -0.1] },
  { ...look([-2.2, 1.4, -4.5], [-0.3, 1.4, 0.2], 50), chew: 0.6, fire: 1, dust: 1, aim: [-0.3, 1.5, -0.1], helmets: 4 },
  { ...look([1.6, 0.9, -2.2], [0.1, 0.3, 0.2], 45), krum: { x: 0.35, y: 0.3, z: 0.6, yaw: 0 }, chew: 0.4 },
  { ...look([-13.5, 1.6, -7.4], [-16, 1.0, -9.5], 50), boom: 0.35 },
];
export const T = V.length;
export const SHOTS = V.map((v, i) => ({ name: "v" + i, at: i, scene: "street", p: () => v, cam: () => ({ s: 1, x: 0, y: 0 }), enter: "cut" }));
