// Three.js sets for «Пришельцы»: yard (panel block, bench, garden; ded) and market (supermarket interior + freezer room at x≈20, exterior at x≈-30). P: ufo [x,y,z,s] (saucer), beam 0..1, ufo2 [x,y,z,s] (emperor's mothership), night 0/1, frost 0..1 (freezer door open)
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
function saucer(col = 0x9aa4b4, big = false) { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: col, metalness: 0.8, roughness: 0.25 });
  const disc = mesh(g, new THREE.SphereGeometry(3, 40, 16), m, 0, 0, 0); disc.scale.set(1, 0.22, 1);
  mesh(g, new THREE.TorusGeometry(3.0, 0.14, 10, 48), W(0x5a6478, 0.4), 0, 0, 0).rotation.x = Math.PI / 2;
  mesh(g, new THREE.SphereGeometry(1.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x8affc8, transparent: true, opacity: 0.55, roughness: 0.05 }), 0, 0.4, 0, false);
  const lights = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; lights.push(mesh(g, new THREE.SphereGeometry(0.16, 10, 8), glow(0xffe45c), Math.cos(a) * 2.75, -0.05, Math.sin(a) * 2.75, false)); }
  if (big) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; mesh(g, new THREE.CylinderGeometry(0.25, 0.4, 2.4, 10), m, Math.cos(a) * 2.2, -0.9, Math.sin(a) * 2.2); }
  const beam = mesh(g, new THREE.CylinderGeometry(1.0, 3.2, 1, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x9affd0, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }), 0, -0.5, 0, false); beam.geometry.translate(0, -0.5, 0);
  g.userData = { lights, beam }; return g; }
function setUfo(u, p, beam, T, groundY = 0) { u.visible = !!p; if (!p) return; u.position.set(p[0], p[1], p[2]); u.scale.setScalar(p[3] || 1); u.rotation.y = T * 0.8;
  u.userData.lights.forEach((l, i) => l.material.color.setHex(((Math.floor(T * 6) + i) % 3) ? 0xffe45c : 0xff5a4a)); const b = u.userData.beam; b.visible = beam > 0.01; b.scale.set(1, Math.max(0.1, (p[1] - groundY) / (p[3] || 1)), 1); b.material.opacity = 0.35 * beam; }
const panelT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#d8d4c8"; g.fillRect(0, 0, w, h); g.strokeStyle = "#b8b4a8"; g.lineWidth = 3; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = "#3a4a5a"; g.fillRect(c * 64 + 16, r * 64 + 14, 32, 34); g.fillStyle = "#f4f4f0"; g.fillRect(c * 64 + 31, r * 64 + 14, 2, 34); } speck(g, w, h, 0.08, 1500); }, [6, 5]);
function buildYard() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9ac8ec); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.3, 0.8]; scene.fog = new THREE.Fog(0xb8d8f0, 40, 120);
  const asph = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6a6a70"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 5000); }, [20, 20]);
  mesh(scene, new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.95 }), 0, 0, 0).rotation.x = -Math.PI / 2;
  const grass = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6a9a3a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 4000, "30,70,10"); }, [6, 6]);
  mesh(scene, new THREE.PlaneGeometry(30, 10), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 }), 0, 0.01, 6).rotation.x = -Math.PI / 2;
  // panel block (5 floors) with entrances and balconies
  const pb = mesh(scene, new THREE.BoxGeometry(36, 15, 10), new THREE.MeshStandardMaterial({ map: panelT, roughness: 0.9 }), 0, 7.5, -10);
  mesh(scene, new THREE.BoxGeometry(36.4, 0.4, 10.4), W(0x8a8a8a), 0, 15.2, -10);
  for (let f = 1; f < 5; f++) for (let k = 0; k < 6; k++) { const x = -14 + k * 5.6; mesh(scene, new THREE.BoxGeometry(2.6, 0.12, 1.0), W(0xc8c4b8), x, f * 3, -4.5); mesh(scene, new THREE.BoxGeometry(2.6, 0.9, 0.06), W([0x8aa0b8, 0xc8a878, 0xb8c8a0][(f + k) % 3], 0.7), x, f * 3 + 0.5, -4.0); }
  for (const x of [-9, 0, 9]) { mesh(scene, new THREE.BoxGeometry(1.4, 2.2, 0.1), W(0x5a4a3a), x, 1.1, -4.95); mesh(scene, new THREE.BoxGeometry(2.2, 0.1, 1.4), W(0x8a8a8a), x, 2.5, -4.4); mesh(scene, new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshBasicMaterial({ map: textTex([String(x / 9 + 2)], 64, 32, "#ffffff", "#2a4a8a", 22) }), x + 1.0, 2.3, -4.9, false); }
  // bench + garden beds + fence + trees + cars + swing
  const bench = new THREE.Group(); bench.position.set(-2.5, 0, -2.6); scene.add(bench); mesh(bench, new THREE.BoxGeometry(2.4, 0.08, 0.5), W(0x8a5a30, 0.6), 0, 0.5, 0); mesh(bench, new THREE.BoxGeometry(2.4, 0.5, 0.06), W(0x8a5a30, 0.6), 0, 0.8, -0.25); for (const dx of [-1, 1]) mesh(bench, new THREE.BoxGeometry(0.08, 0.5, 0.5), W(0x2a2a2a), dx, 0.25, 0);
  const soil = W(0x5a3a22, 1); for (let r = 0; r < 3; r++) { mesh(scene, new THREE.BoxGeometry(5, 0.25, 1.0), soil, 6, 0.12, 3 + r * 1.6); for (let k = 0; k < 8; k++) { mesh(scene, new THREE.SphereGeometry(0.22, 8, 6), W(0x3f8a3a, 0.8), 3.9 + k * 0.6, 0.38, 3 + r * 1.6); if (r === 1 && k % 2) mesh(scene, new THREE.SphereGeometry(0.11, 8, 6), W(0xd21e34, 0.5), 3.9 + k * 0.6, 0.55, 3 + r * 1.6 + 0.1); } }
  for (let k = 0; k < 14; k++) mesh(scene, new THREE.BoxGeometry(0.08, 0.8, 0.08), W(0x8a6a40), 2.8 + k * 0.5, 0.4, 1.8); mesh(scene, new THREE.BoxGeometry(7, 0.06, 0.05), W(0x8a6a40), 6.2, 0.65, 1.8);
  for (const [tx, tz] of [[-13, 2], [14, 0], [-8, 8], [12, 9]]) { mesh(scene, new THREE.CylinderGeometry(0.2, 0.28, 3, 8), W(0x6a4a30), tx, 1.5, tz); for (let k = 0; k < 5; k++) mesh(scene, new THREE.SphereGeometry(1.2, 10, 8), W(0x4a8a3a, 0.8), tx + Math.cos(k * 1.3) * 0.9, 3.6 + (k % 3) * 0.4, tz + Math.sin(k * 1.3) * 0.9); }
  for (const [cx, col] of [[-12, 0xd21e34], [-7, 0xf2f2ee], [10, 0x2f5fa8]]) { const c = new THREE.Group(); c.position.set(cx, 0, -1.2); scene.add(c); mesh(c, new THREE.BoxGeometry(3.8, 0.7, 1.7), W(col, 0.35), 0, 0.6, 0); mesh(c, new THREE.BoxGeometry(2.0, 0.6, 1.5), W(col, 0.35), -0.2, 1.2, 0); mesh(c, new THREE.BoxGeometry(2.02, 0.45, 1.52), W(0x223040, 0.1), -0.2, 1.22, 0, false); for (const [x, z] of [[-1.2, 0.85], [1.2, 0.85], [-1.2, -0.85], [1.2, -0.85]]) mesh(c, new THREE.CylinderGeometry(0.34, 0.34, 0.24, 14), W(0x111111), x, 0.34, z).rotation.x = Math.PI / 2; }
  mesh(scene, new THREE.BoxGeometry(0.1, 2.4, 0.1), W(0xd21e34), -6, 1.2, 4); mesh(scene, new THREE.BoxGeometry(0.1, 2.4, 0.1), W(0xd21e34), -4, 1.2, 4); mesh(scene, new THREE.BoxGeometry(2.2, 0.1, 0.1), W(0xd21e34), -5, 2.4, 4);
  const ufo = saucer(); scene.add(ufo);
  const hemi = new THREE.HemisphereLight(0xe8f4ff, 0x8a7a60, 0.8); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.7); sun.position.set(-15, 25, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -10, near: 1, far: 90 }); scene.add(sun);
  const uL = new THREE.PointLight(0x9affd0, 0, 30, 1.2); scene.add(uL);
  return { scene, update: (P) => { const T = P.time || 0; setUfo(ufo, P.ufo, P.beam || 0, T); if (P.ufo) uL.position.set(P.ufo[0], P.ufo[1] - 2, P.ufo[2]); uL.intensity = (P.beam || 0) * 6;
    const g = P.green || 0; scene.background.setHex(g ? 0x7ad8a8 : 0x9ac8ec); } };
}
function buildMarket() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9ac8ec); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.2, 0.85];
  const tile = canvasTex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { g.fillStyle = (r + c) % 2 ? "#e8e4dc" : "#d8d4cc"; g.fillRect(c * 32, r * 32, 32, 32); } }, [20, 6]);
  mesh(scene, new THREE.PlaneGeometry(60, 14), new THREE.MeshStandardMaterial({ map: tile, roughness: 0.4 }), 10, 0, -1).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(60, 4, 0.1), W(0xf4f0e8), 10, 2, -6); mesh(scene, new THREE.BoxGeometry(60, 0.1, 12), W(0xf6f6f4), 10, 4, 0);
  for (let x = -4; x < 36; x += 3) mesh(scene, new THREE.BoxGeometry(1.6, 0.04, 0.3), glow(0xf8fbff), x, 3.93, -1, false);
  // shelves with goods (x -4..12)
  const goodsC = [0xd21e34, 0xf2c14e, 0x2f8a4a, 0x2f5fa8, 0xe86a7a, 0xf29a3a];
  for (let row = 0; row < 3; row++) { const z = -4.5 + row * 2.4; for (let k = 0; k < 2; k++) { const x0 = -2 + k * 7; mesh(scene, new THREE.BoxGeometry(5, 1.9, 0.7), W(0xd8dce0, 0.5), x0, 0.95, z); for (let s = 0; s < 4; s++) for (let i = 0; i < 10; i++) mesh(scene, new THREE.BoxGeometry(0.4, 0.32, 0.28), W(goodsC[(i + s + row) % 6], 0.6), x0 - 2.2 + i * 0.49, 0.3 + s * 0.45, z + 0.38); } }
  // checkout
  mesh(scene, new THREE.BoxGeometry(2.2, 0.9, 0.8), W(0x5a6a7a, 0.4), -6.5, 0.45, 2.5); mesh(scene, new THREE.BoxGeometry(0.5, 0.4, 0.4), W(0x2a2a2e), -6.0, 1.1, 2.5);
  mesh(scene, new THREE.PlaneGeometry(4.5, 0.9), new THREE.MeshBasicMaterial({ map: textTex(["КОПЕЕЧКА"], 512, 96, "#ffffff", "#d21e34", 64) }), 4, 3.3, -5.94, false);
  // freezer room door (x=16) + interior (x 17..28)
  mesh(scene, new THREE.BoxGeometry(0.2, 4, 12), W(0xbfc8d0, 0.4), 16, 2, 0); const door = mesh(scene, new THREE.BoxGeometry(0.15, 2.6, 2.0), new THREE.MeshStandardMaterial({ color: 0xc8d4de, metalness: 0.7, roughness: 0.3 }), 0, 0, 0); door.geometry.translate(0, 1.3, 1.0); door.position.set(15.9, 0, -1.0);
  mesh(scene, new THREE.PlaneGeometry(1.4, 0.45), new THREE.MeshBasicMaterial({ map: textTex(["−20°C"], 128, 40, "#ffffff", "#2f5fa8", 28), side: THREE.DoubleSide }), 15.78, 2.9, 0, false).rotation.y = -Math.PI / 2;
  const frostT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#cfe6f4"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.35, 5000, "255,255,255"); });
  mesh(scene, new THREE.BoxGeometry(12, 4, 0.1), new THREE.MeshStandardMaterial({ map: frostT, roughness: 0.6 }), 22, 2, -6.05); mesh(scene, new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ map: frostT, roughness: 0.4 }), 22, 0.005, 0).rotation.x = -Math.PI / 2;
  const pelT = canvasTex(128, 96, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#2f5fa8"; g.fillRect(0, 0, w, 30); g.fillStyle = "#ffffff"; g.font = "900 20px Arial Black"; g.textAlign = "center"; g.fillText("ПЕЛЬМЕНИ", w / 2, 22); g.fillStyle = "#f2e2b8"; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(20 + (i % 3) * 44, 52 + Math.floor(i / 3) * 26, 16, 10, 0, 0, 7); g.fill(); } });
  for (const z of [-5.4, 5.0]) for (let s = 0; s < 4; s++) { mesh(scene, new THREE.BoxGeometry(11, 0.06, 0.8), W(0x9aa4b0, 0.3), 22, 0.4 + s * 0.9, z); for (let i = 0; i < 18; i++) mesh(scene, new THREE.BoxGeometry(0.5, 0.36, 0.5), new THREE.MeshStandardMaterial({ map: pelT, roughness: 0.6 }), 17.2 + i * 0.6, 0.62 + s * 0.9, z); }
  for (let i = 0; i < 12; i++) { const ic = mesh(scene, new THREE.ConeGeometry(0.06, 0.35, 6), new THREE.MeshStandardMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.85, roughness: 0.1 }), 17 + i, 3.8, -3 + (i % 3) * 2, false); ic.rotation.x = Math.PI; }
  const frostL = new THREE.PointLight(0xbfe6ff, 2.4, 14, 1.2); frostL.position.set(22, 3.5, 0); scene.add(frostL);
  // exterior at x≈-30: market facade, sign, sky
  const EX = -30; mesh(scene, new THREE.BoxGeometry(14, 5, 6), W(0xf4f0e8, 0.8), EX, 2.5, -8); mesh(scene, new THREE.PlaneGeometry(7, 1.2), new THREE.MeshBasicMaterial({ map: textTex(["КОПЕЕЧКА"], 512, 96, "#ffffff", "#d21e34", 64) }), EX, 4.2, -4.97, false);
  mesh(scene, new THREE.BoxGeometry(3, 2.6, 0.1), new THREE.MeshStandardMaterial({ color: 0x9fc8e8, transparent: true, opacity: 0.6, roughness: 0.05 }), EX, 1.3, -4.96);
  const asph = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6a6a70"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 5000); }, [20, 20]); mesh(scene, new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.95 }), EX, 0.003, 10).rotation.x = -Math.PI / 2;
  for (const [hx, hz, hh] of [[EX - 14, -10, 15], [EX + 14, -10, 12], [EX - 20, 4, 15], [EX + 20, 4, 15]]) mesh(scene, new THREE.BoxGeometry(8, hh, 8), new THREE.MeshStandardMaterial({ map: panelT, roughness: 0.9 }), hx, hh / 2, hz);
  const ufo = saucer(), mom = saucer(0x6a5a8a, true); scene.add(ufo, mom);
  const hemi = new THREE.HemisphereLight(0xe8f4ff, 0x8a8a90, 0.8); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff4e8, 1.3); key.position.set(-20, 20, 15); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -50, right: 30, top: 20, bottom: -6, near: 1, far: 90 }); scene.add(key);
  return { scene, update: (P) => { const T = P.time || 0; setUfo(ufo, P.ufo, P.beam || 0, T); setUfo(mom, P.ufo2, 0, T); door.rotation.y = -(P.frost || 0) * 1.6; } };
}

function buildYardN() {
  const Y = buildYard(); const scene = Y.scene;
  // lit windows of entrance 2 (x≈0) on the facade (z=-4.95), all floors
  const lw = [], dw = [];
  for (let f = 0; f < 5; f++) for (let k = 0; k < 8; k++) { const x = -15 + k * 4.3, on = Math.abs(x) < 2.5; const m = mesh(scene, new THREE.PlaneGeometry(1.0, 1.1), new THREE.MeshBasicMaterial({ color: 0x1e2430 }), x, 1.8 + f * 3, -4.94, false); (on ? lw : dw).push(m); }
  // garage + generator (x≈13)
  const gar = new THREE.Group(); gar.position.set(13, 0, 2); gar.rotation.y = -0.6; scene.add(gar);
  mesh(gar, new THREE.BoxGeometry(3.4, 2.6, 4), W(0x8a8a86, 0.8), 0, 1.3, 0); mesh(gar, new THREE.BoxGeometry(2.6, 2.1, 0.08), W(0x5a6a7a, 0.5), 0, 1.05, 2.02);
  const gen = new THREE.Group(); gen.position.set(0, 0, 2.9); gar.add(gen); mesh(gen, new THREE.BoxGeometry(1.2, 0.8, 0.8), W(0xd21e34, 0.5), 0, 0.4, 0); mesh(gen, new THREE.CylinderGeometry(0.25, 0.25, 0.7, 14), W(0x3a3a3a), 0, 0.5, 0.42).rotation.x = Math.PI / 2; mesh(gen, new THREE.BoxGeometry(0.3, 0.3, 0.3), W(0x2a2a2a), 0.4, 0.95, 0);
  
  // bathtubs on the roof (y=15.4) collecting rain
  const tubs = []; for (let i = 0; i < 6; i++) { const t = new THREE.Group(); t.position.set(-6 + i * 2.4, 15.4, -8.5); scene.add(t); mesh(t, new THREE.BoxGeometry(1.8, 0.6, 0.8), W(0xf4f4f0, 0.3), 0, 0.3, 0); mesh(t, new THREE.BoxGeometry(1.6, 0.02, 0.6), W(0x6ab8ee, 0.1), 0, 0.5, 0, false); tubs.push(t); }
  const col = mesh(scene, new THREE.PlaneGeometry(2.6, 14.4), new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.0, depthWrite: false }), 0, 7.4, -4.6, false);
  // armchair in the yard for the cat (x 0.6, z -1.2)
  const ach = new THREE.Group(); ach.position.set(0.6, 0, -1.4); scene.add(ach); const am = new THREE.MeshStandardMaterial({ color: 0x8a2a1a, roughness: 0.45 });
  mesh(ach, new THREE.BoxGeometry(1.1, 0.45, 0.9), am, 0, 0.45, 0); mesh(ach, new THREE.BoxGeometry(1.1, 1.0, 0.22), am, 0, 1.05, -0.38); for (const sx of [-0.55, 0.55]) mesh(ach, new THREE.BoxGeometry(0.2, 0.35, 0.9), am, sx, 0.8, 0);
  for (const [dx, dz] of [[-0.45, -0.35], [0.45, -0.35], [-0.45, 0.35], [0.45, 0.35]]) mesh(ach, new THREE.CylinderGeometry(0.04, 0.03, 0.25, 8), W(0x3a2416), dx, 0.12, dz);
  const night = new THREE.Color(0x141a2e), day = new THREE.Color(0x9ac8ec);
  return { scene, update: (P) => { Y.update(P); const N = P.night || 0, city = P.city ?? 1;
    scene.background = day.clone().lerp(night, N); scene.fog.color = scene.background; scene.environmentIntensity = 0.5 - 0.45 * N; col.material.opacity = N > 0.5 && P.lit ? 0.55 : 0;
    scene.traverse((o) => { if (o.isHemisphereLight) o.intensity = 0.8 - 0.62 * N; if (o.isDirectionalLight) o.intensity = 1.7 - 1.6 * N; });
    lw.forEach((m) => m.material.color.setHex(N > 0.5 || P.lit ? 0xffd27a : 0x1e2430)); dw.forEach((m) => m.material.color.setHex(N > 0.5 && city > 0.5 ? (Math.random() < 0 ? 0 : 0x1e2430) : 0x1e2430));
    tubs.forEach((t) => (t.visible = !!P.tubs)); ach.visible = !!P.chair;
  } };
}

const BUILD = { yard: buildYardN };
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
