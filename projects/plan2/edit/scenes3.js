// Three.js set for «План выживания #2/#3» (yard only, +nose/ear scanner, stink, smoke, dust, garlic cart, sign). Based on moroz: yard (panel block, bench, garden; ded) and market (supermarket interior + freezer room at x≈20, exterior at x≈-30). P: ufo [x,y,z,s] (saucer), beam 0..1, ufo2 [x,y,z,s] (emperor's mothership), night 0/1, frost 0..1 (freezer door open)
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
  // nose scanner + ear dish under the saucer
  const nose = new THREE.Group(); ufo.add(nose); const noseM = new THREE.MeshStandardMaterial({ color: 0xf2a0a8, roughness: 0.5 });
  const nz = mesh(nose, new THREE.SphereGeometry(0.9, 24, 16), noseM, 0, -1.1, 0.4); nz.scale.set(1, 1.3, 1.1);
  for (const dx of [-0.35, 0.35]) mesh(nose, new THREE.SphereGeometry(0.2, 12, 8), W(0x3a1a1a, 0.6), dx, -1.95, 0.75, false);
  const ear = new THREE.Group(); ufo.add(ear); mesh(ear, new THREE.CylinderGeometry(0.08, 0.08, 1.4, 8), W(0x9aa0a8, 0.3), 0, -1.1, 0);
  const dish = mesh(ear, new THREE.SphereGeometry(1.8, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2.6), new THREE.MeshStandardMaterial({ color: 0xd8dce4, metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide }), 0, -2.6, 0); dish.rotation.x = Math.PI;
  mesh(ear, new THREE.SphereGeometry(0.18, 10, 8), glow(0xff5a4a), 0, -2.4, 0, false);
  const spr = (c) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, color: c, transparent: true, opacity: 0, depthWrite: false })); scene.add(sp); return sp; };
  const puffT = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.6, "rgba(255,255,255,0.6)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  const stink = Array.from({ length: 26 }, () => spr(0x9ad83a)), smoke = Array.from({ length: 14 }, () => spr(0x3a3a3a)), dust = Array.from({ length: 12 }, () => spr(0xd8ccb8));
  // garlic cart
  const cart = new THREE.Group(); cart.position.set(1.6, 0, -2.2); scene.add(cart); mesh(cart, new THREE.BoxGeometry(1.4, 0.5, 0.8), W(0x8a5a30, 0.7), 0, 0.7, 0); for (const dx of [-0.5, 0.5]) mesh(cart, new THREE.CylinderGeometry(0.22, 0.22, 0.08, 14), W(0x2a2a2a), dx, 0.22, 0.42).rotation.x = Math.PI / 2;
  for (let k = 0; k < 14; k++) mesh(cart, new THREE.SphereGeometry(0.16, 10, 8), W(0xf4f0e4, 0.6), -0.5 + (k % 5) * 0.25, 1.0 + Math.floor(k / 5) * 0.12, -0.2 + (k % 3) * 0.2);
  // sign «ПЛАНЕТА НЕПРИГОДНА»
  const sign = new THREE.Group(); sign.position.set(3.2, 0, 1.0); scene.add(sign); mesh(sign, new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8), W(0x9aa0a8, 0.3), 0, 1.3, 0);
  mesh(sign, new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshBasicMaterial({ map: textTex(["ПЛАНЕТА", "НЕПРИГОДНА"], 512, 256, "#ffffff", "#5a3a8a", 70), side: THREE.DoubleSide }), 0, 2.4, 0.05, false);
  return { scene, update: (P) => { const T = P.time || 0; setUfo(ufo, P.ufo, P.beam || 0, T); if (P.ufo) uL.position.set(P.ufo[0], P.ufo[1] - 2, P.ufo[2]); uL.intensity = (P.beam || 0) * 6;
    if (P.ufo) ufo.rotation.y = P.spin === 0 ? 0 : T * 0.8;
    const sn = P.sniff || 0; nose.visible = !!P.nose; nz.scale.set(1 + 0.12 * sn * Math.abs(Math.sin(T * 10)), 1.3, 1.1 + 0.15 * sn * Math.abs(Math.sin(T * 10)));
    ear.visible = !!P.ear; const es = P.earShake || 0; dish.rotation.set(Math.PI + Math.sin(T * 40) * 0.25 * es, 0, Math.sin(T * 33) * 0.25 * es); ear.rotation.y = -ufo.rotation.y;
    const g = P.green || 0; scene.background.setHex(g ? 0x7ad8a8 : 0x9ac8ec);
    const st = P.stink || 0; stink.forEach((sp, k) => { const u = (T * 0.25 + k / 26) % 1, x = -16 + (k * 37 % 32), z = -4 + (k % 4); sp.position.set(x, 1 + u * 14, z); const sz = 2 + u * 4; sp.scale.set(sz, sz, 1); sp.material.opacity = 0.55 * st * Math.sin(u * Math.PI); });
    const sm = P.smoke || 0; smoke.forEach((sp, k) => { const u = (T * 0.9 + k / 14) % 1; if (!P.ufo) { sp.material.opacity = 0; return; } sp.position.set(P.ufo[0] + Math.sin(k * 2) * 0.6 * u, P.ufo[1] - 2.2 * (P.ufo[3] || 1) + u * 3, P.ufo[2] + 0.8 + Math.cos(k * 2) * 0.6 * u); const sz = (1.4 + u * 3.5) * (P.ufo[3] || 1); sp.scale.set(sz, sz, 1); sp.material.opacity = 0.9 * sm * (1 - u); });
    const du = P.dust || 0, dp = P.dustAt || [0, 0, 0]; dust.forEach((sp, k) => { const u = (T * 1.4 + k / 12) % 1; sp.position.set(dp[0] + Math.cos(k * 2.2) * (0.3 + u), dp[1] - u * 1.2 + Math.sin(k) * 0.3, dp[2] + 0.4 + u * 0.8); const sz = 0.4 + u * 1.0; sp.scale.set(sz, sz, 1); sp.material.opacity = 0.7 * du * (1 - u); });
    cart.visible = !!P.cart; sign.visible = !!P.sign; sign.scale.y = P.sign ? Math.min(1, P.sign) : 1; } };
}
const BUILD = { yard: buildYard };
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
