// «Двойка обоим»: classroom. Board on the front wall z=-4 (x -2.6..2.6), teacher desk at (-3.3,0,-2.5), windows on the left wall x=-6,
// student desks: cols x = -2.6, 0, 2.6 (two seats at ±0.35), rows z = 0.6, 2.0, 3.4, 4.8 (desk centre; pupils sit at z+0.45).
// P: ans 0..1 (Vasya's answer "198" being written), tw 0..1 (teacher writes "200 — ЛОВУШКА! 198"), chalk 0..1 (chalk burst at the board), rule 0/1 (rule line on the board)
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

let renderer, pmrem, envTex;
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function canvasTex(w, h, draw, rep = [1, 1], color = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace; t.userData.canvas = c; return t;
}
const speck = (g, w, h, a, n = 4000, col = "0,0,0") => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${col},${rnd() * a})`; const s = 1 + rnd() * 3; g.fillRect(rnd() * w, rnd() * h, s, s); } };
const mesh = (parent, geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
const W = (c, r = 0.8, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const glow = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o });
export const COLS = [-2.6, 0, 2.6], ROWS = [0.6, 2.0, 3.4, 4.8];

function drawBoard(g, w, h, P) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); const K = h / 760; g.scale(K, K); w = w / K; h = 760;
  let sd = 3; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  g.fillStyle = "#2E5A44"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.03 + r() * 0.04})`; g.beginPath(); g.ellipse(r() * w, r() * h, 60 + r() * 160, 10 + r() * 30, r() * 3, 0, 7); g.fill(); }
  const chalk = (txt, x, y, size, col = "#F4F2E8", rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.font = `italic 700 ${size}px "Comic Sans MS", "Segoe Print", cursive, sans-serif`; g.fillStyle = col; g.globalAlpha = 0.92; g.fillText(txt, 0, 0); g.restore(); };
  if (P.rule) chalk("МУЛЬТФАБРИКА", 640, 110, 96, "#FFE07A", -0.01);
  chalk("Урок 1. Как сделать мультик", 60, 220, 60);
  chalk("1) Идея", 100, 330, 64); chalk("2) Голос", 100, 430, 64); chalk("3) Анимация", 100, 530, 64); chalk("4) 1 000 000 просмотров", 100, 630, 64, "#FFB0B0");
  chalk("Домашка: подписаться", 1360, 650, 50, "#BFE8FF");
  // eraser marks + chalk dust along the bottom
  g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(0, h - 30, w, 30);
}

function buildClass() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xd8e8f0); scene.environment = envTex; scene.environmentIntensity = 0.55;
  scene.userData.bloom = [0.35, 0.85]; scene.fog = new THREE.Fog(0xe8e0d0, 14, 40);
  const L = -6, R = 6, F = -4, B = 8, HT = 3.4;
  // floor: parquet
  const parq = canvasTex(512, 512, (g, w, h) => { for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 128) { const o = (y / 32) % 2 ? 64 : 0, v = rnd(); g.fillStyle = v < 0.3 ? "#a87a4a" : v < 0.6 ? "#b8885a" : "#9a6c40"; g.fillRect(x + o, y, 126, 30); g.fillRect(x + o - 128, y, 126, 30); }
    speck(g, w, h, 0.15, 3000); }, [6, 6]);
  mesh(scene, new THREE.PlaneGeometry(R - L, B - F), new THREE.MeshStandardMaterial({ map: parq, roughness: 0.55 }), 0, 0, (F + B) / 2).rotation.x = -Math.PI / 2;
  // walls: two-tone paint (green dado, cream top)
  const wallTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#EEE4C8"; g.fillRect(0, 0, w, h); g.fillStyle = "#8FB89A"; g.fillRect(0, h * 0.62, w, h * 0.38); g.fillStyle = "#6A9A7A"; g.fillRect(0, h * 0.62, w, 6); speck(g, w, h, 0.06, 6000); }, [1, 1]);
  const wallM = (len) => { const t = wallTex.clone(); t.needsUpdate = true; t.repeat.set(len / 4, 1); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }); };
  const wF = mesh(scene, new THREE.PlaneGeometry(R - L, HT), wallM(R - L), 0, HT / 2, F);
  const wB = mesh(scene, new THREE.PlaneGeometry(R - L, HT), wallM(R - L), 0, HT / 2, B); wB.rotation.y = Math.PI;
  const wR = mesh(scene, new THREE.PlaneGeometry(B - F, HT), wallM(B - F), R, HT / 2, (F + B) / 2); wR.rotation.y = -Math.PI / 2;
  // left wall with 3 big windows (wall pieces around holes)
  const wl = new THREE.Group(); wl.position.set(L, 0, 0); wl.rotation.y = Math.PI / 2; scene.add(wl); const wm = wallM(4);
  const winX = [-2.2, 1.6, 5.4]; // along z (local x = z)
  mesh(wl, new THREE.PlaneGeometry(B - F, 0.9), wm, -(F + B) / 2 * -1 - 0, 0.45, 0).position.set((F + B) / 2 * -1 * -1, 0.45, 0);
  const wlx = (z) => -z; // local x for world z (group rotated +90°: local x -> world -z)
  const piece = (z0, z1, y0, y1) => mesh(wl, new THREE.PlaneGeometry(Math.abs(z1 - z0), y1 - y0), new THREE.MeshStandardMaterial({ color: 0xEEE4C8, roughness: 0.9 }), wlx((z0 + z1) / 2), (y0 + y1) / 2, 0);
  wl.clear();
  mesh(wl, new THREE.PlaneGeometry(B - F, 0.95), new THREE.MeshStandardMaterial({ color: 0x8FB89A, roughness: 0.9 }), wlx((F + B) / 2), 0.475, 0);
  piece(F, B, 3.0, HT); let z0 = F; for (const wz of winX) { piece(z0, wz - 0.9, 0.95, 3.0); z0 = wz + 0.9; } piece(z0, B, 0.95, 3.0);
  const frameM = W(0xF4F4F0, 0.5), glassM = new THREE.MeshStandardMaterial({ color: 0xcfe6ff, roughness: 0.05, transparent: true, opacity: 0.25 });
  for (const wz of winX) { const g = new THREE.Group(); g.position.set(L, 1.975, wz); scene.add(g);
    mesh(g, new THREE.BoxGeometry(0.1, 2.05, 0.08), frameM, 0, 0, -0.9); mesh(g, new THREE.BoxGeometry(0.1, 2.05, 0.08), frameM, 0, 0, 0.9); mesh(g, new THREE.BoxGeometry(0.1, 0.08, 1.88), frameM, 0, 1.0, 0); mesh(g, new THREE.BoxGeometry(0.1, 0.08, 1.88), frameM, 0, -1.0, 0);
    mesh(g, new THREE.BoxGeometry(0.08, 2.0, 0.06), frameM, 0, 0, 0); mesh(g, new THREE.BoxGeometry(0.08, 0.06, 1.8), frameM, 0, 0.45, 0);
    mesh(g, new THREE.BoxGeometry(0.3, 0.06, 2.0), W(0xF0F0EA, 0.5), 0.12, -1.03, 0); // sill
    mesh(g, new THREE.PlaneGeometry(1.8, 2.0), glassM, 0.02, 0, 0, false).rotation.y = Math.PI / 2;
    // plant on the sill
    mesh(g, new THREE.CylinderGeometry(0.1, 0.08, 0.16, 10), W(0xC06A3A, 0.7), 0.14, -0.92, 0.5); for (let k = 0; k < 6; k++) { const l = mesh(g, new THREE.SphereGeometry(0.09, 8, 6), W(0x3F8A3A, 0.7), 0.14 + Math.cos(k) * 0.06, -0.78 + (k % 3) * 0.05, 0.5 + Math.sin(k) * 0.07); l.scale.set(1, 1.6, 0.6); }
    // curtains
    for (const s of [-1, 1]) { const c = mesh(g, new THREE.BoxGeometry(0.05, 2.4, 0.4), W(0xE8C060, 0.9), 0.25, 0.1, s * 1.15); c.rotation.x = s * 0.04; } }
  // outside: bright sky plane + trees silhouettes
  mesh(scene, new THREE.PlaneGeometry(40, 10), new THREE.MeshBasicMaterial({ map: canvasTex(512, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9ad0f4"); gr.addColorStop(1, "#e8f4fa"); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { g.fillStyle = "#6aa05a"; g.beginPath(); g.arc(rnd() * w, h * 0.85 + rnd() * 20, 14 + rnd() * 20, 0, 7); g.fill(); } }) }), L - 4, 2.5, 2, false).rotation.y = Math.PI / 2;
  // ceiling + lamps
  mesh(scene, new THREE.PlaneGeometry(R - L, B - F), W(0xF4F0E6, 0.95), 0, HT, (F + B) / 2).rotation.x = Math.PI / 2;
  for (const x of [-2.6, 2.6]) for (const z of [-1, 2.5, 6]) { mesh(scene, new THREE.BoxGeometry(1.4, 0.08, 0.3), W(0xdddddd, 0.4), x, HT - 0.05, z, false); mesh(scene, new THREE.BoxGeometry(1.3, 0.02, 0.22), glow(0xfff6dc), x, HT - 0.1, z, false); }
  // ---- board ----
  const bt = canvasTex(2200, 664, (g, w, h) => drawBoard(g, w, h, { rule: 1 })); const bc = bt.userData.canvas; const bctx = bc.getContext("2d");
  mesh(scene, new THREE.BoxGeometry(5.5, 1.75, 0.06), W(0x6a4a2a, 0.6), 0, 1.72, F + 0.03);
  const board = mesh(scene, new THREE.PlaneGeometry(5.3, 1.6), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.92 }), 0, 1.72, F + 0.07, false);
  mesh(scene, new THREE.BoxGeometry(5.4, 0.05, 0.14), W(0x8a6a4a, 0.6), 0, 0.88, F + 0.1); // chalk tray
  for (let k = 0; k < 4; k++) mesh(scene, new THREE.CylinderGeometry(0.012, 0.012, 0.08, 6), W(0xffffff, 0.9), -1.8 + k * 0.15, 0.92, F + 0.12).rotation.z = Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(0.2, 0.06, 0.08), W(0x5a3a2a, 0.8), 1.6, 0.93, F + 0.12); // eraser
  // portraits + clock + map + "ВПР" banner
  const portrait = (x, hue) => { mesh(scene, new THREE.BoxGeometry(0.55, 0.7, 0.04), W(0x6a4a2a, 0.6), x, 2.95, F + 0.03); mesh(scene, new THREE.PlaneGeometry(0.45, 0.6), new THREE.MeshStandardMaterial({ map: canvasTex(90, 120, (g, w, h) => { g.fillStyle = "#d8ccb0"; g.fillRect(0, 0, w, h); g.fillStyle = hue; g.beginPath(); g.ellipse(45, 50, 22, 28, 0, 0, 7); g.fill(); g.fillStyle = "#2a2a2a"; g.fillRect(15, 80, 60, 40); g.fillStyle = "#e0c0a0"; g.beginPath(); g.ellipse(45, 52, 15, 19, 0, 0, 7); g.fill(); }) }), x, 2.95, F + 0.06, false); };
  portrait(-1.6, "#8a8a8a"); portrait(-0.6, "#3a2a1a"); portrait(0.6, "#bcbcbc"); portrait(1.6, "#5a3a2a");
  mesh(scene, new THREE.CylinderGeometry(0.22, 0.22, 0.05, 24), W(0x222222, 0.4), 3.6, 2.7, F + 0.03).rotation.x = Math.PI / 2;
  mesh(scene, new THREE.CircleGeometry(0.19, 24), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 128, 128); g.strokeStyle = "#222"; g.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; g.beginPath(); g.moveTo(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50); g.lineTo(64 + Math.cos(a) * 58, 64 + Math.sin(a) * 58); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 24); g.moveTo(64, 64); g.lineTo(92, 74); g.stroke(); }) }), 3.6, 2.7, F + 0.06, false);
  mesh(scene, new THREE.PlaneGeometry(1.6, 1.1), new THREE.MeshStandardMaterial({ map: canvasTex(256, 176, (g, w, h) => { g.fillStyle = "#9ad0f0"; g.fillRect(0, 0, w, h); g.fillStyle = "#e8d890"; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 50, 15 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); } g.strokeStyle = "#5a3a2a"; g.lineWidth = 8; g.strokeRect(0, 0, w, h); }), roughness: 0.8 }), R - 0.02, 1.9, -1.5, false).rotation.y = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(2.4, 2.2, 0.5), W(0x8a6040, 0.7), -2.5, 1.1, B - 0.25); for (const x of [-3.1, -1.9]) mesh(scene, new THREE.BoxGeometry(0.04, 0.3, 0.04), W(0xd0b060, 0.3, 0.7), x + 0.5, 1.1, B - 0.52);
  for (const [x, c, t] of [[1.0, "#E8504A", "ВПР"], [2.6, "#3A7AD0", "МАТЕМАТИКА"], [4.2, "#40A060", "2×2=4"]]) mesh(scene, new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshStandardMaterial({ map: canvasTex(240, 160, (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(8, 8, w - 16, h - 16); g.fillStyle = "#fff"; g.font = "900 34px sans-serif"; g.textAlign = "center"; g.fillText(t, w / 2, h / 2 + 12); }), roughness: 0.8 }), x, 2.0, B - 0.02, false).rotation.y = Math.PI;
  // bookshelf on the right wall, radiator under windows
  const shelf = new THREE.Group(); shelf.position.set(R - 0.3, 0, 4.5); scene.add(shelf); mesh(shelf, new THREE.BoxGeometry(0.5, 2.0, 1.8), W(0x8a6040, 0.7), 0, 1.0, 0);
  for (let s = 0; s < 4; s++) for (let k = 0; k < 9; k++) mesh(shelf, new THREE.BoxGeometry(0.3, 0.3 + rnd() * 0.1, 0.12), W([0xc04040, 0x4060a0, 0x40a060, 0xe0c040, 0x804080][k % 5], 0.7), -0.25, 0.3 + s * 0.48, -0.75 + k * 0.18);
  for (const wz of winX) { for (let k = 0; k < 10; k++) mesh(scene, new THREE.BoxGeometry(0.08, 0.55, 0.06), W(0xF0F0EA, 0.4), L + 0.18, 0.45, wz - 0.6 + k * 0.13); }
  // ---- teacher desk ----
  const wood = W(0x9a6a3e, 0.55), woodD = W(0x7a4e2a, 0.6);
  const td = new THREE.Group(); td.position.set(-3.3, 0, -2.5); scene.add(td);
  mesh(td, new THREE.BoxGeometry(1.6, 0.06, 0.8), wood, 0, 0.78, 0); mesh(td, new THREE.BoxGeometry(1.55, 0.7, 0.04), woodD, 0, 0.42, 0.37); mesh(td, new THREE.BoxGeometry(0.5, 0.74, 0.75), woodD, 0.52, 0.38, 0);
  mesh(td, new THREE.BoxGeometry(0.42, 0.05, 0.3), W(0x2a4a8a, 0.6), -0.3, 0.83, 0.05); // journal
  for (let k = 0; k < 4; k++) mesh(td, new THREE.BoxGeometry(0.3, 0.04, 0.22), W([0xc04040, 0x4060a0, 0x40a060, 0xe0c040][k], 0.7), 0.4, 0.83 + k * 0.045, -0.1).rotation.y = k * 0.2;
  mesh(td, new THREE.CylinderGeometry(0.05, 0.05, 0.12, 10), W(0x3a6a9a, 0.5), -0.6, 0.87, -0.2); // pen cup
  mesh(td, new THREE.SphereGeometry(0.08, 10, 8), W(0xd04030, 0.4), 0.1, 0.89, -0.2); // apple
  // ---- pupil desks + chairs ----
  for (const cx of COLS) for (const rz of ROWS) { const d = new THREE.Group(); d.position.set(cx, 0, rz); scene.add(d);
    mesh(d, new THREE.BoxGeometry(1.2, 0.04, 0.5), wood, 0, 0.7, 0); mesh(d, new THREE.BoxGeometry(1.15, 0.35, 0.03), woodD, 0, 0.5, -0.24);
    for (const sx of [-0.56, 0.56]) mesh(d, new THREE.BoxGeometry(0.04, 0.7, 0.45), W(0x4a4a50, 0.5, 0.5), sx, 0.35, 0);
    for (const sx of [-0.3, 0.3]) { mesh(d, new THREE.BoxGeometry(0.22, 0.02, 0.3), W(0xf4f4f0, 0.9), sx, 0.73, 0.02).rotation.y = rnd() * 0.3 - 0.15; }
    for (const sx of [-0.32, 0.32]) { const ch = new THREE.Group(); ch.position.set(sx, 0, 0.5); d.add(ch); mesh(ch, new THREE.BoxGeometry(0.4, 0.04, 0.38), wood, 0, 0.42, 0); mesh(ch, new THREE.BoxGeometry(0.4, 0.32, 0.03), wood, 0, 0.68, 0.18);
      for (const [lx, lz] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]]) mesh(ch, new THREE.CylinderGeometry(0.015, 0.015, 0.42, 6), W(0x4a4a50, 0.5, 0.5), lx, 0.21, lz); }
    const bag = mesh(d, new THREE.BoxGeometry(0.3, 0.32, 0.14), W([0xd04060, 0x3a70c0, 0x40a060, 0xe0a030][Math.floor(rnd() * 4)], 0.7), 0.7, 0.16, 0.3); bag.rotation.y = 0.3; }
  // chalk burst particles at the board
  const chips = Array.from({ length: 26 }, (_, k) => { const m = mesh(scene, new THREE.BoxGeometry(0.03, 0.02, 0.02), W(0xffffff, 0.9), 0, -5, 0, false); m.userData.v = [(rnd() - 0.5) * 3.2, 0.5 + rnd() * 2.2, 0.6 + rnd() * 2.0]; return m; });
  const puffT = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  const dust = Array.from({ length: 10 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); scene.add(s); return s; });
  // window light: warm sun + beams
  const hemi = new THREE.HemisphereLight(0xf4f0ff, 0x9a8060, 0.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.4); sun.position.set(L - 8, 9, 3); sun.target.position.set(0, 0, 2); scene.add(sun.target); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 }); scene.add(sun);
  const fill = new THREE.PointLight(0xfff0dc, 8, 14, 1.6); fill.position.set(0, 3.0, 2); scene.add(fill);
  const beamM = new THREE.MeshBasicMaterial({ color: 0xfff4d0, transparent: true, opacity: 0.07, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  for (const wz of winX) { const b = mesh(scene, new THREE.PlaneGeometry(1.8, 6), beamM, L + 2.2, 1.3, wz + 0.3, false); b.rotation.set(0, Math.PI / 2, 0.85); }
  const motes = Array.from({ length: 40 }, (_, k) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, color: 0xfff4d0, transparent: true, opacity: 0.5, depthWrite: false })); s.scale.set(0.03, 0.03, 1); scene.add(s); s.userData.p = [L + 0.5 + rnd() * 3, 0.5 + rnd() * 2.5, -2 + rnd() * 9]; return s; });
  const lamp = new THREE.Group(); lamp.position.set(-3.65, 0.81, -2.6); scene.add(lamp);
  mesh(lamp, new THREE.CylinderGeometry(0.1, 0.12, 0.03, 16), W(0x2a5a3a, 0.4, 0.4), 0, 0.015, 0); mesh(lamp, new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), W(0xc8a040, 0.3, 0.8), 0, 0.22, 0);
  const shade = mesh(lamp, new THREE.ConeGeometry(0.16, 0.16, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a6a3a, roughness: 0.4, side: THREE.DoubleSide }), 0.08, 0.44, 0.05); shade.rotation.z = 0.5;
  const bulb = mesh(lamp, new THREE.SphereGeometry(0.04, 10, 8), glow(0xfff0b0), 0.1, 0.39, 0.05, false);
  const lampL = new THREE.PointLight(0xffc870, 0, 6, 1.4); lampL.position.set(-3.5, 1.15, -2.45); scene.add(lampL);
  const nb = []; for (let k = 0; k < 9; k++) { const m = mesh(scene, new THREE.BoxGeometry(0.21, 0.012, 0.3), W([0x3a70c0, 0x40a060, 0xe0a030, 0xd04060][k % 4], 0.8), -3.05 + (k % 3) * 0.002, 0.82 + k * 0.013, -2.35); m.rotation.y = (k % 3 - 1) * 0.08; nb.push(m); }
  const dayBg = new THREE.Color(0xd8e8f0), eveBg = new THREE.Color(0x1a2440);
  let key = "";
  return { scene, update: (P) => { const T = P.time || 0;
    const k = [P.rule ? 1 : 0].join(",");
    if (k !== key) { key = k; drawBoard(bctx, bc.width, bc.height, { rule: P.rule, tw: P.tw || 0, ans: P.ans || 0 }); bt.needsUpdate = true; }
    const c = P.chalk || 0, hit = P.chalkAt || [-0.6, 1.9];
    chips.forEach((m) => { if (c <= 0 || c >= 1) { m.visible = false; return; } m.visible = true; const u = c * 1.1, v = m.userData.v; m.position.set(hit[0] + v[0] * u, Math.max(0.01, hit[1] + v[1] * u - 4.9 * u * u), F + 0.12 + v[2] * u); m.rotation.set(u * 20 * v[0], u * 15, 0); });
    dust.forEach((s, i) => { s.visible = c > 0 && c < 1; const u = c; s.position.set(hit[0] + Math.cos(i * 2.4) * 0.3 * (1 + u * 2), hit[1] + Math.sin(i * 1.7) * 0.2 + u * 0.3, F + 0.2 + u * 0.4); const sz = 0.2 + u * 0.8; s.scale.set(sz, sz, 1); s.material.opacity = 0.7 * (1 - u); });
    const E = P.eve || 0; scene.background = dayBg.clone().lerp(eveBg, E); hemi.intensity = 0.9 - 0.75 * E; sun.intensity = 2.4 * (1 - E); fill.intensity = 8 * (1 - E) + 1.5 * E; beamM.opacity = 0.07 * (1 - E); lampL.intensity = 9 * E; bulb.visible = true; scene.environmentIntensity = 0.55 - 0.4 * E; scene.fog.color.set(E > 0.5 ? 0x1a1a24 : 0xe8e0d0);
    motes.forEach((s, i) => { const p = s.userData.p; s.position.set(p[0] + Math.sin(T * 0.3 + i) * 0.2, p[1] + Math.sin(T * 0.2 + i * 2) * 0.15, p[2]); });
  } };
}
const BUILD = { cls: buildClass };
export function setup(canvas, ss = 1) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(ss); renderer.setSize(1080, 1920, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  pmrem = new THREE.PMREMGenerator(renderer); envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  let comp = null, rp = null, bloom = null; const cache = {}; const cam = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.05, 300);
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
