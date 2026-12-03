// «Кривой ствол»: ruined town crossing. Our brick corner at (0,0,0): building A x<0,z>0; alley x 0..5, z>0; main street z -12..0 along x;
// MG nest (sandbags + machine gun) at NEST, across the street. P: fire 0/1 (MG firing at P.aim), mgYaw, chew 0..1 (corner bricks gone),
// helmets 0..6 on the alley floor, krum {x,y,z,yaw,wave} curved rifle (3D), shot 0..1 bullet along the barrel to the gun, boom 0..1 gun explodes, dust 0..1
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

let renderer, pmrem, envTex;
const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function canvasTex(w, h, draw, rep = [1, 1], color = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace; return t;
}
const speck = (g, w, h, a, n = 4000, col = "0,0,0") => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${col},${rnd() * a})`; const s = 1 + rnd() * 3; g.fillRect(rnd() * w, rnd() * h, s, s); } };
const mesh = (parent, geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
const W = (c, r = 0.8, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const glow = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o });
export const NEST = [-16, 0, -9.5];

const brickTex = (base = "#9a4a34", rep = [4, 4]) => canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = "#6e6258"; g.fillRect(0, 0, w, h); const bh = 32, bw = 96;
  for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) { const x = c * bw + (r % 2 ? bw / 2 : 0), y = r * bh; const k = rnd();
    g.fillStyle = k < 0.15 ? "#7a3a2a" : k < 0.3 ? "#b0604a" : base; g.fillRect(x + 3, y + 3, bw - 6, bh - 6); g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(x + 3, y + bh - 9, bw - 6, 6); }
  speck(g, w, h, 0.25, 5000);
}, rep);
const plasterTex = (base, rep) => canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 0.18, 9000); speck(g, w, h, 0.12, 3000, "255,255,255");
  for (let i = 0; i < 10; i++) { g.fillStyle = "rgba(60,40,30,0.25)"; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 60, 10 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); } }, rep);
const cobbleTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#3e3a36"; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 16; r++) for (let c = -1; c < 17; c++) { const x = c * 32 + (r % 2 ? 16 : 0) + rnd() * 3, y = r * 32 + rnd() * 3, v = 78 + rnd() * 34;
    g.fillStyle = `rgb(${v},${v - 5},${v - 12})`; g.beginPath(); g.roundRect(x + 2, y + 2, 28, 28, 9); g.fill(); g.fillStyle = "rgba(255,255,255,0.06)"; g.beginPath(); g.ellipse(x + 12, y + 11, 7, 4, 0, 0, 7); g.fill(); }
  speck(g, w, h, 0.25, 6000); for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(40,30,20,0.18)"; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 30 + rnd() * 60, 20 + rnd() * 40, rnd() * 3, 0, 7); g.fill(); } }, [90, 70]);
const puffTex = () => canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.6, "rgba(255,255,255,0.5)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });

function house(scene, x0, x1, z0, z1, hgt, tex, cols, faces) { // box + window rows on the given faces ("n","e","w","s")
  const g = new THREE.Group(); scene.add(g);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 });
  mesh(g, new THREE.BoxGeometry(x1 - x0, hgt, z1 - z0), mat, (x0 + x1) / 2, hgt / 2, (z0 + z1) / 2);
  const dark = W(0x16110e, 0.9), frame = W(0x5a4030, 0.8), sill = W(0x8a8070, 0.9);
  const win = (px, py, pz, ry, broken) => { const w = new THREE.Group(); w.position.set(px, py, pz); w.rotation.y = ry; g.add(w);
    mesh(w, new THREE.PlaneGeometry(1.0, 1.5), dark, 0, 0, 0.01, false); for (const sx of [-0.52, 0.52]) mesh(w, new THREE.BoxGeometry(0.08, 1.6, 0.1), frame, sx, 0, 0.03);
    mesh(w, new THREE.BoxGeometry(1.2, 0.1, 0.22), sill, 0, -0.8, 0.08); mesh(w, new THREE.BoxGeometry(1.12, 0.12, 0.1), frame, 0, 0.78, 0.03);
    if (!broken) { mesh(w, new THREE.BoxGeometry(0.05, 1.5, 0.05), frame, 0, 0, 0.04, false); mesh(w, new THREE.BoxGeometry(1.0, 0.05, 0.05), frame, 0, 0.15, 0.04, false); }
    else { const s = new THREE.Shape(); s.moveTo(-0.5, 0.75); s.lineTo(-0.1, 0.75); s.lineTo(-0.3, 0.2); s.lineTo(-0.5, 0.35); const m = mesh(w, new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color: 0x8aa0b0, roughness: 0.1, metalness: 0.5, transparent: true, opacity: 0.6 }), 0, 0, 0.03, false); }
    for (const sx of [-1, 1]) { const sh = mesh(w, new THREE.BoxGeometry(0.5, 1.5, 0.05), W(sx > 0 ? 0x4a5a48 : 0x52604e, 0.9), sx * 0.8, 0, 0.12); sh.rotation.y = sx * (broken ? 0.9 : 0.4); } };
  for (const f of faces) { const len = f === "n" || f === "s" ? x1 - x0 : z1 - z0, n = Math.floor(len / cols);
    for (let i = 0; i < n; i++) for (let fl = 1; fl < hgt / 3 - 0.2; fl++) { const u = (i + 0.5) * cols; const br = rnd() < 0.35, y = fl * 3 + 0.4;
      if (f === "n") win(x0 + u, y, z0 - 0.01, Math.PI, br); if (f === "s") win(x0 + u, y, z1 + 0.01, 0, br);
      if (f === "e") win(x1 + 0.01, y, z0 + u, Math.PI / 2, br); if (f === "w") win(x0 - 0.01, y, z0 + u, -Math.PI / 2, br); } }
  // cornice
  mesh(g, new THREE.BoxGeometry(x1 - x0 + 0.5, 0.35, z1 - z0 + 0.5), W(0x7a6e62, 0.9), (x0 + x1) / 2, hgt + 0.1, (z0 + z1) / 2);
  return g;
}
function sandbag(parent, x, y, z, ry, mat) { const b = mesh(parent, new THREE.CapsuleGeometry(0.17, 0.42, 4, 10), mat, x, y, z); b.rotation.set(0, ry, Math.PI / 2); b.scale.set(1, 1, 0.62); return b; }
function helmetGeo() { const g = new THREE.SphereGeometry(0.16, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); return g; }

function buildStreet() {
  const scene = new THREE.Scene(); const SKY = 0xb8b0a0; scene.background = new THREE.Color(SKY); scene.environment = envTex; scene.environmentIntensity = 0.45;
  scene.userData.bloom = [0.45, 0.82]; scene.fog = new THREE.Fog(0xb4a890, 18, 75);
  // ground: cobble street + alley, sidewalk curbs
  const cob = new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.95 });
  mesh(scene, new THREE.PlaneGeometry(160, 120), cob, 0, 0, 0).rotation.x = -Math.PI / 2;
  const curb = W(0x8a8478, 0.9);
  mesh(scene, new THREE.BoxGeometry(80, 0.14, 1.4), curb, -40 + 0, 0.07, -0.7 + 0); // sidewalk under building A front (x<0)
  mesh(scene, new THREE.BoxGeometry(60, 0.14, 1.4), curb, 35, 0.07, -0.7);
  mesh(scene, new THREE.BoxGeometry(120, 0.14, 1.4), curb, 0, 0.07, -12.7 + 1.4);
  // buildings
  const bA = brickTex("#9a4a34", [25, 7.5]);
  house(scene, -30, 0, 0, 14, 9, bA, 3.2, ["n", "e"]);
  house(scene, 5, 22, 0, 14, 12, plasterTex("#b8a88a", [4, 4]), 3.0, ["n", "w"]);
  house(scene, -60, 30, -30, -12.6, 11, plasterTex("#a8a090", [8, 3]), 3.4, ["s"]);
  house(scene, -34, 5, 14, 30, 8, brickTex("#8a4a3a", [32, 6.7]), 3.2, ["s"]);
  // ruined far building: jagged top + holes
  const ruin = W(0x8a7e70, 0.95); for (let i = 0; i < 12; i++) mesh(scene, new THREE.BoxGeometry(2.2, 4 + rnd() * 7, 1.2), ruin, 32 + i * 2.2, 3, -10 + rnd() * 2);
  // corner bricks: a protruding brick skin on the north face of A near the corner (chewed by the gun), dark recess behind
  mesh(scene, new THREE.PlaneGeometry(1.7, 3.3), W(0x2a1a14, 1), -0.85, 1.65, -0.006, false).rotation.y = Math.PI;
  mesh(scene, new THREE.PlaneGeometry(1.0, 3.3), W(0x2a1a14, 1), 0.006, 1.65, 0.5, false).rotation.y = Math.PI / 2;
  const BW = 0.24, BH = 0.075, bricks = [];
  const bGeo = new THREE.BoxGeometry(BW - 0.02, BH - 0.015, 0.11), bMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  for (let r = 0; r < 44; r++) { for (let c = 0; c < 7; c++) { const x = -c * BW - (r % 2 ? BW / 2 : 0) - BW / 2 + 0.0; if (x < -1.7) continue; bricks.push([x, r * BH + BH / 2, -0.055, 0]); }
    for (let c = 0; c < 4; c++) { const z = c * BW + (r % 2 ? 0 : BW / 2) + BW / 2 + 0.02; bricks.push([0.055, r * BH + BH / 2, z, 1]); } }
  const inst = new THREE.InstancedMesh(bGeo, bMat, bricks.length); inst.castShadow = inst.receiveShadow = true; scene.add(inst);
  const dm = new THREE.Object3D(), col = new THREE.Color();
  // chew order: distance from a "head" point at the corner, plus noise
  const score = bricks.map(([x, y, z]) => Math.hypot(x, (y - 1.5) * 0.7, z) * 0.55 + rnd() * 0.45);
  const smax = Math.max(...score); bricks.forEach((b, i) => { score[i] /= smax; const k = rnd(); inst.setColorAt(i, col.setHex(k < 0.2 ? 0x7a3a2a : k < 0.4 ? 0xb0604a : 0x9a4a34)); });
  const setBricks = (u) => bricks.forEach(([x, y, z, side], i) => { const gone = score[i] < u * 0.62; dm.position.set(x, y, z); dm.rotation.set(0, side ? Math.PI / 2 : 0, 0); dm.scale.setScalar(gone ? 0.0001 : 1); dm.updateMatrix(); inst.setMatrixAt(i, dm.matrix); });
  setBricks(0); inst.instanceMatrix.needsUpdate = true;
  // debris under the corner
  const deb = Array.from({ length: 40 }, (_, k) => { const m = mesh(scene, new THREE.BoxGeometry(0.12 + rnd() * 0.1, 0.06, 0.08 + rnd() * 0.06), W(k % 3 ? 0x9a4a34 : 0x7a3a2a, 0.9), -rnd() * 1.4 + 0.3, 0.03, -0.2 - rnd() * 0.9); m.rotation.y = rnd() * 3; m.visible = false; return m; });
  // alley clutter: rifle crate (open, empty), sandbags, barrels, rubble, a cart
  const wood = new THREE.MeshStandardMaterial({ map: canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#8a6a40"; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(60,40,20,${0.2 + rnd() * 0.3})`; g.fillRect(0, i * 22 + 2, w, 2); } speck(g, w, h, 0.2, 2000); }), roughness: 0.85 });
  const crate = new THREE.Group(); crate.position.set(3.7, 0, 2.0); crate.rotation.y = -0.3; scene.add(crate);
  mesh(crate, new THREE.BoxGeometry(1.6, 0.06, 0.6), wood, 0, 0.05, 0); for (const z of [-0.3, 0.3]) mesh(crate, new THREE.BoxGeometry(1.6, 0.45, 0.05), wood, 0, 0.28, z); for (const x of [-0.8, 0.8]) mesh(crate, new THREE.BoxGeometry(0.05, 0.45, 0.6), wood, x, 0.28, 0);
  mesh(crate, new THREE.PlaneGeometry(1.5, 0.55), W(0xc8a860, 1), 0, 0.12, 0, false).rotation.x = -Math.PI / 2; // straw
  const lid = mesh(crate, new THREE.BoxGeometry(1.6, 0.05, 0.6), wood, 0, 0.62, 0.55); lid.rotation.x = 1.2;
  const bagM = new THREE.MeshStandardMaterial({ map: canvasTex(128, 64, (g, w, h) => { g.fillStyle = "#a89a72"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.3, 1500); g.strokeStyle = "rgba(60,50,30,0.5)"; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16 + 6, h); g.stroke(); } }), roughness: 1 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) sandbag(scene, 4.3 - r * 0.0, 0.14 + r * 0.24, 6.5 + i * 0.62 + r * 0.3, Math.PI / 2, bagM);
  const barrel = (x, z, c) => { mesh(scene, new THREE.CylinderGeometry(0.32, 0.32, 0.9, 16), W(c, 0.6, 0.3), x, 0.45, z); for (const y of [0.2, 0.7]) mesh(scene, new THREE.TorusGeometry(0.325, 0.02, 6, 20), W(0x333333, 0.5, 0.6), x, y, z).rotation.x = Math.PI / 2; };
  barrel(4.4, 1.6, 0x5a6a48); barrel(4.5, 2.3, 0x6a4a3a); barrel(-3.5, -0.9, 0x5a6a48);
  for (let i = 0; i < 30; i++) { const m = mesh(scene, new THREE.DodecahedronGeometry(0.1 + rnd() * 0.25, 0), W(rnd() < 0.5 ? 0x8a7e70 : 0x9a5a44, 1), 1 + rnd() * 3.8, 0.05, 9 + rnd() * 6); m.rotation.set(rnd() * 3, rnd() * 3, 0); }
  for (let i = 0; i < 40; i++) { const m = mesh(scene, new THREE.DodecahedronGeometry(0.1 + rnd() * 0.3, 0), W(rnd() < 0.5 ? 0x8a7e70 : 0x7a6a5a, 1), -30 + rnd() * 70, 0.05, -11 + rnd() * 2.5); m.rotation.set(rnd() * 3, rnd() * 3, 0); }
  // lamp post + burnt car on the street
  mesh(scene, new THREE.CylinderGeometry(0.07, 0.1, 4.5, 10), W(0x2a2a2a, 0.5, 0.6), 7.5, 2.25, -1.4); mesh(scene, new THREE.BoxGeometry(0.3, 0.4, 0.3), W(0x2a2a2a, 0.5, 0.6), 7.5, 4.5, -1.4);
  const car = new THREE.Group(); car.position.set(10, 0, -6); car.rotation.y = 0.4; scene.add(car); const cm = W(0x3a3430, 0.9, 0.2);
  mesh(car, new THREE.BoxGeometry(3.8, 0.7, 1.6), cm, 0, 0.6, 0); mesh(car, new THREE.BoxGeometry(2.0, 0.6, 1.5), cm, -0.3, 1.2, 0); for (const [x, z] of [[-1.2, 0.8], [1.2, 0.8], [-1.2, -0.8], [1.2, -0.8]]) mesh(car, new THREE.CylinderGeometry(0.3, 0.3, 0.2, 12), W(0x181818), x, 0.3, z).rotation.x = Math.PI / 2;
  // ---- MG nest ----
  const nest = new THREE.Group(); nest.position.set(...NEST); const yaw0 = Math.atan2(16, 9.5); nest.rotation.y = yaw0; scene.add(nest); // +z of nest -> towards the corner
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const a = -1.6 + (i + (r % 2) * 0.5) * 0.4; if (a > 1.6) continue; sandbag(nest, Math.sin(a) * 1.25, 0.15 + r * 0.25, Math.cos(a) * 1.25, a + Math.PI / 2, bagM); }
  const gun = new THREE.Group(); gun.position.set(0, 0.95, 0.35); nest.add(gun);
  const steel = W(0x2a2c2e, 0.45, 0.7), steel2 = W(0x3e4246, 0.5, 0.6);
  const parts = [];
  const part = (geo, mat, x, y, z, rx = 0) => { const m = mesh(gun, geo, mat, x, y, z); m.rotation.x = rx; m.userData.home = [x, y, z, rx]; m.userData.v = [(rnd() - 0.5) * 3, 2 + rnd() * 3, (rnd() - 0.5) * 3 - 1]; m.userData.spin = [(rnd() - 0.5) * 12, (rnd() - 0.5) * 12]; parts.push(m); return m; };
  part(new THREE.BoxGeometry(0.16, 0.18, 0.6), steel, 0, 0, -0.1);              // receiver
  part(new THREE.CylinderGeometry(0.06, 0.06, 0.75, 14), steel2, 0, 0.01, 0.55, Math.PI / 2); // jacket
  part(new THREE.CylinderGeometry(0.022, 0.022, 0.25, 8), steel, 0, 0.01, 1.03, Math.PI / 2); // muzzle
  part(new THREE.BoxGeometry(0.1, 0.12, 0.25), W(0x4a3020, 0.7), 0, -0.02, -0.5); // stock
  part(new THREE.BoxGeometry(0.2, 0.16, 0.12), W(0x4a5a38, 0.7), 0.16, -0.05, -0.05); // ammo box
  part(new THREE.BoxGeometry(0.04, 0.18, 0.03), steel, 0, 0.14, 0.05); // sight
  part(new THREE.CylinderGeometry(0.015, 0.015, 0.25, 6), steel, 0.05, -0.12, -0.3); // spring
  for (let k = 0; k < 3; k++) { const a = k * 2.1 + 0.5; const l = part(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 6), steel, Math.cos(a) * 0.22, -0.48, Math.sin(a) * 0.22 + 0.1); l.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45); l.userData.home[3] = l.rotation.x; l.userData.rz = l.rotation.z; }
  for (let k = 0; k < 8; k++) { part(new THREE.CylinderGeometry(0.018, 0.018, 0.09, 6), W(0xc8a040, 0.3, 0.8), 0.2 + k * 0.03, -0.12 - k * 0.04, -0.05 + k * 0.01); } // belt
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 2, 64, 64, 62); gr.addColorStop(0, "rgba(255,255,230,1)"); gr.addColorStop(0.3, "rgba(255,200,80,0.9)"); gr.addColorStop(1, "rgba(255,120,20,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.strokeStyle = "rgba(255,230,150,0.9)"; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.cos(i) * 64, 64 + Math.sin(i) * 64); g.stroke(); } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  flash.position.set(0, 0.01, 1.25); flash.scale.set(0.8, 0.8, 1); gun.add(flash);
  const mgL = new THREE.PointLight(0xffb050, 0, 8, 1.5); mgL.position.set(0, 0.2, 1.2); gun.add(mgL);
  // tracers
  const trM = glow(0xffd070); const tracers = Array.from({ length: 6 }, () => { const m = mesh(scene, new THREE.CylinderGeometry(0.025, 0.025, 1.2, 6), trM, 0, -5, 0, false); return m; });
  // impact puffs + flying chips
  const pT = puffTex(); const puffs = Array.from({ length: 24 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: pT, color: 0xc8a890, transparent: true, opacity: 0.6, depthWrite: false })); scene.add(s); return s; });
  const chips = Array.from({ length: 14 }, () => mesh(scene, new THREE.BoxGeometry(0.07, 0.04, 0.05), W(0x9a4a34, 0.9), 0, -5, 0, false));
  // helmets on the alley floor (shot off)
  const helM = W(0x4e5e34, 0.55, 0.2); const helPos = [[0.9, 0.6, 0.3], [1.5, 1.4, 2.4], [0.6, 1.9, 4.2], [2.1, 0.5, 1.2], [1.2, 2.6, 5.5], [2.4, 1.8, 0.4]];
  const helmets = helPos.map(([x, z, ry]) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set(0.0, ry, ry > 2 ? Math.PI : 0.3); scene.add(g); mesh(g, helmetGeo(), helM, 0, 0.0, 0); mesh(g, new THREE.TorusGeometry(0.17, 0.015, 6, 20), helM, 0, 0.005, 0).rotation.x = Math.PI / 2; const hole = mesh(g, new THREE.CircleGeometry(0.025, 10), W(0x111111), 0, 0.12, 0.1, false); hole.lookAt(0, 0.3, 0.3); g.visible = false; return g; });
  // the curved rifle (Krummlauf): body along -z in a group at the shooter, barrel bends left toward the gun, mirror on a stick
  const krum = new THREE.Group(); scene.add(krum); const kMat = W(0x2c2e30, 0.4, 0.75), stock = W(0x6a4428, 0.6);
  mesh(krum, new THREE.BoxGeometry(0.09, 0.14, 0.75), stock, 0, -0.02, 0.85); mesh(krum, new THREE.BoxGeometry(0.08, 0.1, 0.45), kMat, 0, 0, 0.3); mesh(krum, new THREE.BoxGeometry(0.03, 0.2, 0.06), kMat, 0, -0.12, 0.25);
  const KR = 0.5, KA = Math.atan2(16, 9.5) - 0.0; // bend angle from -z to the gun direction (left)
  const pts = []; pts.push(new THREE.Vector3(0, 0, 0.1)); for (let i = 0; i <= 16; i++) { const a = KA * i / 16; pts.push(new THREE.Vector3(-KR * (1 - Math.cos(a)), 0, -KR * Math.sin(a))); }
  const tipD = new THREE.Vector3(-Math.sin(KA), 0, -Math.cos(KA)); const last = pts[pts.length - 1]; const tip = last.clone().addScaledVector(tipD, 0.45); pts.push(tip);
  const curve = new THREE.CatmullRomCurve3(pts); mesh(krum, new THREE.TubeGeometry(curve, 48, 0.04, 10), kMat, 0, 0, 0);
  mesh(krum, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.slice(0, 12)), 24, 0.045, 10), W(0x3a3c3e, 0.5, 0.6), 0, 0, 0); // heavier bend sleeve
  const stick = mesh(krum, new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), kMat, last.x, 0.11, last.z);
  const mirror = new THREE.Group(); mirror.position.set(last.x, 0.24, last.z); mirror.rotation.y = -0.6; mirror.rotation.x = -0.2; krum.add(mirror);
  mesh(mirror, new THREE.CylinderGeometry(0.1, 0.1, 0.02, 20), W(0x8a6a3a, 0.4, 0.6), 0, 0, 0).rotation.x = Math.PI / 2;
  const glass = mesh(mirror, new THREE.CircleGeometry(0.088, 20), new THREE.MeshStandardMaterial({ color: 0xdfe8f0, roughness: 0.02, metalness: 1, emissive: 0x405060 }), 0, 0, 0.009, false);
  const kFlash = new THREE.Sprite(flash.material.clone()); kFlash.position.copy(tip); kFlash.scale.set(0.7, 0.7, 1); krum.add(kFlash);
  const bullet = new THREE.Sprite(new THREE.SpriteMaterial({ map: pT, color: 0xffe090, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); bullet.scale.set(0.25, 0.25, 1); scene.add(bullet);
  const bulletCore = mesh(scene, new THREE.SphereGeometry(0.035, 8, 6), glow(0xfff2c0), 0, -5, 0, false);
  // distant smoke columns
  const smoke = Array.from({ length: 30 }, (_, k) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: pT, color: 0x6a625a, transparent: true, opacity: 0.35, depthWrite: false })); scene.add(s); s.userData.k = k; return s; });
  // light: hazy overcast, warm low sun
  const hemi = new THREE.HemisphereLight(0xe8e0d0, 0x6a5a48, 0.8); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe0b0, 2.0); sun.position.set(22, 26, 14); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 25, bottom: -25, near: 1, far: 90 }); scene.add(sun);
  const nestW = new THREE.Vector3(), tmp = new THREE.Vector3();
  let lastChew = -1;
  return { scene, update: (P) => { const T = P.time || 0;
    // bricks
    const ch = P.chew || 0; if (ch !== lastChew) { setBricks(ch); inst.instanceMatrix.needsUpdate = true; lastChew = ch; }
    deb.forEach((d, k) => (d.visible = ch * 40 > k));
    helmets.forEach((h, k) => (h.visible = (P.helmets || 0) > k));
    // gun aim + fire
    gun.rotation.y = P.mgYaw || 0; gun.rotation.x = P.mgPitch || 0; gun.visible = !P.noMG;
    const fire = P.fire || 0, fl = fire > 0 && Math.floor(T * 30) % 2 === 0;
    flash.visible = fl && !P.noMG; flash.material.rotation = T * 7; mgL.intensity = fl ? 6 : 0;
    gun.position.z = 0.35 - (fl ? 0.03 : 0);
    gun.localToWorld(nestW.set(0, 0.01, 1.2));
    const aim = P.aim || [0.2, 1.6, -0.1];
    tracers.forEach((m, k) => { if (!fire) { m.visible = false; return; } m.visible = true; const u = ((T * 3.2 + k / 6) % 1); tmp.set(aim[0] + Math.sin(k * 3) * 0.3, aim[1] + Math.cos(k * 2) * 0.25, aim[2]);
      m.position.lerpVectors(nestW, tmp, u); m.lookAt(tmp); m.rotateX(Math.PI / 2); });
    puffs.forEach((s, k) => { const pf = P.dust || 0; s.visible = pf > 0.01; const u = (T * 1.4 + k / 24) % 1; const a = k * 2.39;
      s.position.set(aim[0] - 0.1 + Math.cos(a) * 0.6 * (k % 3) / 2, aim[1] + Math.sin(a * 1.3) * 0.7 + u * 0.4, aim[2] - 0.15 - u * 0.5); const sz = 0.25 + u * 0.9; s.scale.set(sz, sz, 1); s.material.opacity = 0.65 * (1 - u) * pf; });
    chips.forEach((c, k) => { const on = (P.dust || 0) > 0.3; c.visible = on; if (!on) return; const u = (T * 2.2 + k / 14) % 1; c.position.set(aim[0] - 0.2 - u * 1.2 * Math.cos(k), aim[1] + Math.sin(k) * 0.5 + u * 1.2 - u * u * 2.4, aim[2] - 0.1 - u * 1.5 * (0.5 + (k % 3) / 3)); c.rotation.set(T * 9 + k, T * 7, 0); });
    // explode
    const bo = P.boom || 0; parts.forEach((m) => { const [x, y, z, rx] = m.userData.home, v = m.userData.v; if (bo <= 0) { m.position.set(x, y, z); m.rotation.x = rx; if (m.userData.rz !== undefined) m.rotation.z = m.userData.rz; return; }
      const u = bo * 1.4; m.position.set(x + v[0] * u, Math.max(-0.9, y + v[1] * u - 4.9 * u * u), z + v[2] * u); m.rotation.x = rx + m.userData.spin[0] * u; m.rotation.z = (m.userData.rz || 0) + m.userData.spin[1] * u; });
    // curved rifle
    const k = P.krum; krum.visible = !!k; if (k) { krum.position.set(k.x, k.y, k.z); krum.rotation.y = (k.yaw || 0) + (k.wave ? Math.sin(T * 9) * 0.25 * k.wave : 0); krum.rotation.z = k.wave ? Math.sin(T * 9 + 1) * 0.12 * k.wave : 0; }
    kFlash.visible = (P.kflash || 0) > 0; kFlash.material.rotation = T * 9;
    const sh = P.shot; bullet.visible = bulletCore.visible = sh !== undefined && sh > 0 && sh < 1; if (bullet.visible) { krum.updateMatrixWorld();
      if (sh < 0.35) { const p = curve.getPointAt(Math.min(1, sh / 0.35)); krum.localToWorld(p); bullet.position.copy(p); }
      else { const p0 = krum.localToWorld(tip.clone()); const tg = new THREE.Vector3(NEST[0] + 0.35 * Math.sin(yaw0), 0.95, NEST[2] + 0.35 * Math.cos(yaw0)); bullet.position.lerpVectors(p0, tg, (sh - 0.35) / 0.65); }
      bulletCore.position.copy(bullet.position); }
    smoke.forEach((s) => { const kk = s.userData.k, col = kk % 3, u = (T * 0.05 + kk / 10) % 1; s.position.set([-40, 20, 45][col] + Math.sin(u * 6 + kk) * 2, 8 + u * 30, [-45, -50, 10][col]); const sz = 6 + u * 14; s.scale.set(sz, sz, 1); s.material.opacity = 0.4 * Math.sin(u * Math.PI); });
  } };
}

// blueprint set for "a barrel is just a pipe" is drawn in 2D; this file only has the street.
const BUILD = { street: buildStreet };
export function setup(canvas, ss = 1) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(ss); renderer.setSize(1080, 1920, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  pmrem = new THREE.PMREMGenerator(renderer); envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  let comp = null, rp = null, bloom = null; const cache = {}; const cam = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.05, 3000);
  return (name, P, time) => {
    const S = cache[name] || (cache[name] = BUILD[name]());
    S.update({ ...P, time });
    cam.fov = P.fov ?? 50; cam.position.set(P.cx, P.cy, P.cz); cam.updateProjectionMatrix(); cam.lookAt(P.tx, P.ty, P.tz);
    if (!comp) { comp = new EffectComposer(renderer); comp.setPixelRatio(ss); comp.setSize(1080, 1920); rp = new RenderPass(S.scene, cam); comp.addPass(rp);
      bloom = new UnrealBloomPass(new THREE.Vector2(540, 960), 0.55, 0.7, 0.72); comp.addPass(bloom); comp.addPass(new OutputPass()); }
    const bl = S.scene.userData.bloom || [0.55, 0.72]; bloom.strength = bl[0]; bloom.threshold = bl[1];
    rp.scene = S.scene; comp.render();
  };
}
