// Three.js sets: 'lab' (workshop x≈0, conference hall x≈20, ocean with the ice carrier x≈100) for «Авианосец изо льда»; 'field' (French countryside, inflatable tanks, HQ tent at x≈40) for «The Ghost Army». P: cube1 0..1 (ordinary ice shattered), steam, infl (0..1 tanks inflated), n (how many tanks)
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






const W = (c, r = 0.8) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const glow = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o });
function textTex(lines, w, h, fg, bg, font = 70) { return canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `900 ${font}px Montserrat, Arial Black, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; lines.forEach((l, i) => g.fillText(l, w / 2, h / (lines.length + 1) * (i + 1))); }); }
function buildLab() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x3a4a5a); scene.environment = envTex; scene.environmentIntensity = 0.45; scene.userData.bloom = [0.2, 0.85];
  const planks = canvasTex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) { g.fillStyle = r % 2 ? "#8a6a48" : "#9a7a52"; g.fillRect(0, r * 32, w, 32); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, r * 32, w, 2); } speck(g, w, h, 0.08, 1500); }, [10, 4]);
  mesh(scene, new THREE.PlaneGeometry(40, 10), new THREE.MeshStandardMaterial({ map: planks, roughness: 0.7 }), 10, 0, -1).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(40, 4, 0.1), W(0x6a7a6a, 0.9), 10, 2, -5); mesh(scene, new THREE.BoxGeometry(40, 0.1, 10), W(0x4a4a4a), 10, 4, -1);
  // workshop (x≈0): bench, bucket, sawdust sacks, chest freezer, blackboard, lamp
  mesh(scene, new THREE.BoxGeometry(3, 0.1, 1.2), W(0x7a5a3a, 0.6), 0, 0.95, -3.4); for (const x of [-1.4, 1.4]) mesh(scene, new THREE.BoxGeometry(0.1, 0.9, 1.1), W(0x5a3e26), x, 0.45, -3.4);
  const bucket = mesh(scene, new THREE.CylinderGeometry(0.3, 0.24, 0.5, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x9aa4b0, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide }), 0.3, 1.25, -3.2);
  mesh(scene, new THREE.CylinderGeometry(0.28, 0.28, 0.02, 20), W(0xc8a878, 0.9), 0.3, 1.42, -3.2, false);
  for (const [x, z] of [[-2.6, -3.6], [-2.0, -3.9], [-2.3, -3.1]]) { mesh(scene, new THREE.CylinderGeometry(0.35, 0.4, 0.8, 12), W(0xc8a870, 0.95), x, 0.4, z); }
  mesh(scene, new THREE.PlaneGeometry(1.2, 0.4), new THREE.MeshBasicMaterial({ map: textTex(["ОПИЛКИ"], 128, 40, "#3a2a1a", "#e8d8b0", 26) }), -2.3, 0.6, -2.69, false);
  mesh(scene, new THREE.BoxGeometry(1.6, 1.0, 0.9), W(0xe8eef4, 0.3), 2.8, 0.5, -3.6); mesh(scene, new THREE.BoxGeometry(1.62, 0.08, 0.92), W(0xd0d8e0, 0.3), 2.8, 1.02, -3.6);
  mesh(scene, new THREE.PlaneGeometry(2.4, 1.4), W(0x2a3a2a, 0.9), -0.4, 2.4, -4.94); mesh(scene, new THREE.PlaneGeometry(2.2, 1.2), new THREE.MeshBasicMaterial({ map: canvasTex(256, 140, (g) => { g.fillStyle = "#2a3a2a"; g.fillRect(0, 0, 256, 140); g.strokeStyle = "#e8f0e8"; g.lineWidth = 3; g.font = "700 22px Arial"; g.fillStyle = "#e8f0e8"; g.fillText("ЛЁД + 14% ОПИЛОК", 20, 40); g.strokeRect(30, 60, 120, 50); g.beginPath(); g.moveTo(150, 60); g.lineTo(200, 85); g.lineTo(150, 110); g.stroke(); }), transparent: true }), -0.4, 2.4, -4.92, false);
  const lampL = new THREE.PointLight(0xffd8a0, 2.0, 8, 1.4); lampL.position.set(0, 3.3, -2.5); scene.add(lampL); mesh(scene, new THREE.ConeGeometry(0.3, 0.25, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x3a5a3a, side: THREE.DoubleSide }), 0, 3.5, -2.5);
  // conference hall (x≈20): long table, chairs, flags, two ice cubes, wall map
  mesh(scene, new THREE.BoxGeometry(6, 0.1, 1.8), W(0x5a3a22, 0.4), 20, 0.85, -2.2); for (const x of [17.2, 22.8]) mesh(scene, new THREE.BoxGeometry(0.1, 0.8, 1.6), W(0x3a2416), x, 0.42, -2.2);
  const cubeM = new THREE.MeshStandardMaterial({ color: 0xcfe8f8, transparent: true, opacity: 0.85, roughness: 0.1 }), pykM = new THREE.MeshStandardMaterial({ color: 0xd8cbb0, roughness: 0.7 });
  const cube1 = mesh(scene, new THREE.BoxGeometry(0.4, 0.4, 0.4), cubeM, 19.2, 1.1, -1.8), cube2 = mesh(scene, new THREE.BoxGeometry(0.4, 0.4, 0.4), pykM, 20.8, 1.1, -1.8);
  const shards = Array.from({ length: 14 }, (_, k) => mesh(scene, new THREE.TetrahedronGeometry(0.08 + (k % 3) * 0.03), cubeM, 0, 0, 0, false));
  mesh(scene, new THREE.PlaneGeometry(3.6, 2.0), new THREE.MeshBasicMaterial({ map: canvasTex(256, 140, (g) => { g.fillStyle = "#c8d8e0"; g.fillRect(0, 0, 256, 140); g.fillStyle = "#e8dcb8"; g.beginPath(); g.ellipse(90, 70, 60, 40, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(190, 60, 40, 30, -0.2, 0, 7); g.fill(); g.strokeStyle = "#d21e34"; g.lineWidth = 3; g.beginPath(); g.moveTo(60, 110); g.lineTo(200, 30); g.stroke(); }) }), 20, 2.4, -4.94, false);
  for (const x of [16.5, 23.5]) { mesh(scene, new THREE.CylinderGeometry(0.03, 0.03, 2.4, 6), W(0xc8a040, 0.3), x, 1.2, -4.5); mesh(scene, new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshStandardMaterial({ map: canvasTex(64, 40, (g) => { g.fillStyle = "#2f5fa8"; g.fillRect(0, 0, 64, 40); g.strokeStyle = "#fff"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(64, 40); g.moveTo(64, 0); g.lineTo(0, 40); g.stroke(); g.strokeStyle = "#d21e34"; g.lineWidth = 3; g.stroke(); }), side: THREE.DoubleSide }), x + 0.46, 2.1, -4.5, false); }
  for (let k = 0; k < 5; k++) { const c = new THREE.Group(); c.position.set(17.8 + k * 1.1, 0, -3.4); scene.add(c); mesh(c, new THREE.BoxGeometry(0.5, 0.08, 0.5), W(0x5a2a1a), 0, 0.5, 0); mesh(c, new THREE.BoxGeometry(0.5, 0.8, 0.08), W(0x5a2a1a), 0, 0.9, -0.22); }
  const hallL = new THREE.PointLight(0xfff0d0, 2.2, 10, 1.3); hallL.position.set(20, 3.4, -1); scene.add(hallL);
  // ocean (x≈100): water + ice carrier + small planes
  const sea = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#2a5a8a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.25})`; g.fillRect(Math.random() * w, Math.random() * h, 12, 2); } }, [30, 30]);
  const water = mesh(scene, new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ map: sea, roughness: 0.3, metalness: 0.2 }), 100, -0.02, -100); water.rotation.x = -Math.PI / 2;
  const ship = new THREE.Group(); ship.position.set(100, 0, -40); scene.add(ship);
  mesh(ship, new THREE.BoxGeometry(60, 6, 12), new THREE.MeshStandardMaterial({ color: 0xdcecf6, roughness: 0.25 }), 0, 1, 0); mesh(ship, new THREE.BoxGeometry(58, 0.2, 11), W(0xb8c8d0, 0.4), 0, 4.1, 0);
  mesh(ship, new THREE.BoxGeometry(5, 4, 3), new THREE.MeshStandardMaterial({ color: 0xc8dcea, roughness: 0.3 }), 18, 6, -3.5); for (let i = 0; i < 20; i++) mesh(ship, new THREE.BoxGeometry(1.8, 0.05, 0.12), W(0xffffff), -26 + i * 2.6, 4.22, 0, false);
  for (let i = 0; i < 6; i++) { const pl = new THREE.Group(); pl.position.set(-20 + i * 6, 4.5, 2.5); ship.add(pl); mesh(pl, new THREE.BoxGeometry(2, 0.3, 0.4), W(0x6a7a5a), 0, 0, 0); mesh(pl, new THREE.BoxGeometry(0.4, 0.08, 2.6), W(0x6a7a5a), 0.1, 0.05, 0); }
  const sky = mesh(scene, new THREE.SphereGeometry(400, 24, 12), new THREE.MeshBasicMaterial({ color: 0x9ac8ec, side: THREE.BackSide }), 100, 0, -100, false);
  const steam = Array.from({ length: 10 }, () => { const sc = document.createElement("canvas"); sc.width = sc.height = 64; const g = sc.getContext("2d"); const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, "rgba(240,248,255,0.8)"); rg.addColorStop(1, "rgba(240,248,255,0)"); g.fillStyle = rg; g.fillRect(0, 0, 64, 64); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })); scene.add(s); return s; });
  scene.add(new THREE.HemisphereLight(0xe8f4ff, 0x8a7a60, 0.7));
  const key = new THREE.DirectionalLight(0xfff0dc, 1.3); key.position.set(10, 12, 10); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -10, right: 30, top: 10, bottom: -4, near: 1, far: 60 }); scene.add(key);
  return { scene, update: (P) => { const T = P.time || 0, c1 = P.cube1 || 0; cube1.visible = c1 < 0.05;
    shards.forEach((m, k) => { m.visible = c1 >= 0.05 && c1 < 1; const a = k * 2.399, u = c1; m.position.set(19.2 + Math.cos(a) * u * 1.2, Math.max(0.9, 1.1 + Math.sin(u * Math.PI) * 0.6 - u * 0.2), -1.8 + Math.sin(a) * u * 0.8); m.rotation.set(u * 9 + k, u * 7, 0); });
    const st = P.steam || 0; steam.forEach((s, k) => { s.visible = st > 0.01; const u = (T * 0.5 + k / 10) % 1; s.position.set(0.3 + Math.sin(k + T) * 0.15, 1.5 + u * 1.2, -3.2); const sz = 0.2 + u * 0.6; s.scale.set(sz, sz, 1); s.material.opacity = (1 - u) * st; });
  } };
}
function tank(col = 0x5a6a3a) { const g = new THREE.Group(); const m = W(col, 0.55);
  const hull = mesh(g, new THREE.BoxGeometry(4.2, 1.0, 2.4), m, 0, 0.9, 0); const tur = mesh(g, new THREE.SphereGeometry(0.9, 16, 10), m, -0.2, 1.7, 0); tur.scale.set(1.2, 0.6, 1);
  const gun = mesh(g, new THREE.CylinderGeometry(0.1, 0.12, 2.4, 10), m, 1.3, 1.75, 0); gun.rotation.z = Math.PI / 2;
  for (const z of [-1.25, 1.25]) { mesh(g, new THREE.BoxGeometry(4.4, 0.7, 0.4), W(0x2a2a2a, 0.9), 0, 0.4, z); for (let i = 0; i < 5; i++) mesh(g, new THREE.CylinderGeometry(0.28, 0.28, 0.42, 12), W(0x3a3a3a), -1.7 + i * 0.85, 0.35, z).rotation.x = Math.PI / 2; }
  mesh(g, new THREE.CircleGeometry(0.35, 5), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), 0, 1.05, 1.21, false);
  return g; }
function truck(col = 0x5a6a3a) { const g = new THREE.Group(); const m = W(col, 0.6); mesh(g, new THREE.BoxGeometry(1.6, 1.4, 2.0), m, 1.9, 1.0, 0); mesh(g, new THREE.BoxGeometry(3.2, 1.6, 2.1), W(0x6a7a4a, 0.9), -0.6, 1.3, 0); for (const [x, z] of [[1.8, 1], [1.8, -1], [-1.4, 1], [-1.4, -1]]) mesh(g, new THREE.CylinderGeometry(0.4, 0.4, 0.3, 14), W(0x1a1a1a), x, 0.4, z).rotation.x = Math.PI / 2; return g; }
function buildField() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xa8d0ec); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.12, 0.92]; scene.fog = new THREE.Fog(0xc8e0f0, 40, 140);
  const grass = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#7aa84a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 5000, "40,80,20"); }, [40, 40]);
  mesh(scene, new THREE.PlaneGeometry(300, 300), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 }), 0, 0, 0).rotation.x = -Math.PI / 2;
  for (const [x, z, r] of [[-40, -60, 30], [30, -70, 40], [80, -50, 25]]) { const hl = mesh(scene, new THREE.SphereGeometry(r, 24, 12), W(0x8ab858, 1), x, -r * 0.7, z); }
  const road = mesh(scene, new THREE.PlaneGeometry(4, 200), W(0xb89a6a, 1), 6, 0.01, 0, false); road.rotation.x = -Math.PI / 2;
  // farm: house, barn, hay bales, fence, cart
  mesh(scene, new THREE.BoxGeometry(5, 3.4, 4), W(0xe8dcc0, 0.9), -9, 1.7, -8); const fr = mesh(scene, new THREE.CylinderGeometry(0.01, 3.8, 2.2, 4), W(0xa85a3a, 0.8), -9, 4.5, -8); fr.rotation.y = Math.PI / 4; fr.scale.set(1, 1, 0.8);
  for (const x of [-10.2, -7.8]) mesh(scene, new THREE.BoxGeometry(0.7, 0.9, 0.06), W(0x3a5a3a), x, 2.0, -5.97); mesh(scene, new THREE.BoxGeometry(0.9, 1.8, 0.06), W(0x6a4428), -9, 0.9, -5.97);
  for (const [x, z] of [[-3, -6], [-1.8, -6.6], [-2.4, -5.2]]) mesh(scene, new THREE.CylinderGeometry(0.7, 0.7, 1.2, 16), W(0xe8c86a, 0.95), x, 0.6, z).rotation.z = Math.PI / 2;
  for (let k = 0; k < 18; k++) mesh(scene, new THREE.BoxGeometry(0.1, 1.0, 0.1), W(0x8a6a40), -14 + k * 1.2, 0.5, -3.2); mesh(scene, new THREE.BoxGeometry(21, 0.08, 0.06), W(0x8a6a40), -3.8, 0.8, -3.2);
  for (const [tx, tz] of [[-18, -10], [16, -12], [22, -6], [-24, 2], [28, 4]]) { mesh(scene, new THREE.CylinderGeometry(0.25, 0.35, 3.4, 8), W(0x6a4a30), tx, 1.7, tz); for (let k = 0; k < 5; k++) mesh(scene, new THREE.SphereGeometry(1.3, 10, 8), W(0x4a8a3a, 0.8), tx + Math.cos(k * 1.3) * 1.0, 4.0 + (k % 3) * 0.4, tz + Math.sin(k * 1.3) * 1.0); }
  // tanks: the hero tank (x 0), a row of inflatables (x 14..40)
  const hero = tank(); hero.position.set(0, 0, 0); hero.rotation.y = 0.3; scene.add(hero);
  const fakes = Array.from({ length: 12 }, (_, i) => { const t = tank(i % 3 ? 0x5a6a3a : 0x6a7a44); t.position.set(14 + (i % 6) * 5.5, 0, -6 - Math.floor(i / 6) * 6); t.rotation.y = -0.2; scene.add(t); return t; });
  const trucks = Array.from({ length: 3 }, (_, i) => { const t = truck(); t.position.set(16 + i * 7, 0, -18); scene.add(t); return t; });
  // speaker truck
  const spk = truck(0x4a5a34); spk.position.set(10, 0, 6); spk.rotation.y = -0.5; scene.add(spk); const horn = mesh(spk, new THREE.CylinderGeometry(0.2, 0.9, 1.4, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide }), -0.6, 2.8, 0); horn.rotation.z = Math.PI / 2;
  // HQ tent at x≈60: tent, map table, lamp
  const H0 = 60; mesh(scene, new THREE.BoxGeometry(8, 0.05, 6), W(0x6a5a3a), H0, 0.02, -2); const tent = mesh(scene, new THREE.CylinderGeometry(0.01, 5.5, 4, 4, 1, true), new THREE.MeshStandardMaterial({ color: 0x5a5a4a, roughness: 0.95, side: THREE.DoubleSide }), H0, 2, -3); tent.rotation.y = Math.PI / 4;
  mesh(scene, new THREE.BoxGeometry(2.6, 0.08, 1.6), W(0x6a4428, 0.6), H0, 0.9, -2.4); for (const [dx, dz] of [[-1.2, -0.7], [1.2, -0.7], [-1.2, 0.7], [1.2, 0.7]]) mesh(scene, new THREE.BoxGeometry(0.08, 0.88, 0.08), W(0x4a2e1a), H0 + dx, 0.44, -2.4 + dz);
  const mapT = canvasTex(256, 160, (g, w, h) => { g.fillStyle = "#e8dcb8"; g.fillRect(0, 0, w, h); g.strokeStyle = "#7a9a5a"; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(40 + i * 40, 80 + Math.sin(i) * 20, 30, 0, 7); g.stroke(); } g.fillStyle = "#2f5fa8"; g.fillRect(150, 50, 40, 14); g.fillRect(160, 72, 40, 14); g.fillStyle = "#d21e34"; g.beginPath(); g.moveTo(60, 120); g.lineTo(140, 70); g.lineTo(130, 90); g.fill(); });
  mesh(scene, new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshBasicMaterial({ map: mapT }), H0, 0.95, -2.4, false).rotation.x = -Math.PI / 2;
  const tl = new THREE.PointLight(0xffd8a0, 2.0, 8, 1.4); tl.position.set(H0, 2.6, -2); scene.add(tl);
  scene.add(new THREE.HemisphereLight(0xe8f4ff, 0x8a7a60, 0.8));
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.8); sun.position.set(-20, 30, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 70, top: 30, bottom: -20, near: 1, far: 120 }); scene.add(sun);
  return { scene, update: (P) => { const T = P.time || 0, inf = P.infl ?? 1, n = P.n ?? 12;
    hero.position.y = P.lift || 0; hero.rotation.z = Math.sin(T * 3) * 0.04 * (P.lift ? 1 : 0);
    fakes.forEach((t, i) => { t.visible = i < n; const s = Math.max(0.05, Math.min(1, inf * 1.3 - (i % 6) * 0.05)); t.scale.set(1, s, 1); });
    trucks.forEach((t) => (t.scale.y = Math.max(0.05, inf)));
    horn.scale.setScalar(1 + Math.sin(T * 30) * 0.04 * (P.speak || 0));
  } };
}
const BUILD = { lab: buildLab, field: buildField };
export function setup(canvas, ss = 1) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(ss); renderer.setSize(1080, 1920, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  pmrem = new THREE.PMREMGenerator(renderer); envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  let comp = null, rp = null, bloom = null; const cache = {}; const cam = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.1, 3000);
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
