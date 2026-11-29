// Three.js set for «Масло»: kitchen. P: camera + fire (0..1 pan fire), ball (0..1 fireball), flour (0..1 flour flash), lid (0..1 lid on pan), knob (0 on, 1 off), smoke (0..1), soot (0..1 wall soot), ring (ring light on)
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
export const PAN = [0.0, 0.97, -1.72];

function buildKitchen() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf2e8d8); scene.environment = envTex; scene.environmentIntensity = 0.35; scene.userData.bloom = [0.18, 0.92];
  const tiles = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, w, h); g.strokeStyle = "#c9c2b4"; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } }, [6, 3]);
  const wallp = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#f2d9a6"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = (y / 32) % 2 * 16; x < w; x += 32) { g.fillStyle = "#e6b96a"; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }, [4, 3]);
  const floorT = canvasTex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { g.fillStyle = (r + c) % 2 ? "#c9583c" : "#efe6d6"; g.fillRect(c * 32, r * 32, 32, 32); } }, [8, 8]);
  mesh(scene, new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.6 })).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(10, 3.2, 0.1), new THREE.MeshStandardMaterial({ map: wallp, roughness: 0.9 }), 0, 1.6, -2.3);
  mesh(scene, new THREE.BoxGeometry(5, 0.75, 0.06), new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.4 }), 0, 1.3, -2.24);   // backsplash
  mesh(scene, new THREE.BoxGeometry(0.1, 3.2, 8), new THREE.MeshStandardMaterial({ map: wallp, roughness: 0.9 }), -3.2, 1.6, 1);
  mesh(scene, new THREE.PlaneGeometry(10, 8), W(0xf6f2ea), 0, 3.2, 1).rotation.x = Math.PI / 2;
  // soot stain on the ceiling + wall above the stove
  const sootT = canvasTex(256, 256, (g) => { const rg = g.createRadialGradient(128, 128, 10, 128, 128, 128); rg.addColorStop(0, "rgba(20,14,10,0.9)"); rg.addColorStop(1, "rgba(20,14,10,0)"); g.fillStyle = rg; g.fillRect(0, 0, 256, 256); });
  const soot = mesh(scene, new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: sootT, transparent: true, depthWrite: false }), 0, 3.19, -1.6, false); soot.rotation.x = Math.PI / 2;
  const soot2 = mesh(scene, new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ map: sootT, transparent: true, depthWrite: false }), 0, 2.4, -2.24, false);
  // counters + cabinets
  const cab = W(0x6fa8c8, 0.6), top = W(0xe8e2d4, 0.4);
  for (const x of [-1.6, 1.6]) { mesh(scene, new THREE.BoxGeometry(2.4, 0.86, 0.6), cab, x, 0.43, -1.95); mesh(scene, new THREE.BoxGeometry(2.45, 0.05, 0.65), top, x, 0.885, -1.95); for (const dx of [-0.6, 0.6]) mesh(scene, new THREE.BoxGeometry(0.3, 0.04, 0.02), W(0xd8d8d8), x + dx, 0.75, -1.64); }
  for (const x of [-1.6, 1.6]) { mesh(scene, new THREE.BoxGeometry(2.4, 0.75, 0.35), cab, x, 2.25, -2.1); }
  // stove
  mesh(scene, new THREE.BoxGeometry(0.8, 0.88, 0.62), W(0xf2f2f0, 0.35), 0, 0.44, -1.95);
  mesh(scene, new THREE.BoxGeometry(0.8, 0.02, 0.62), W(0x222226, 0.3), 0, 0.89, -1.95);
  mesh(scene, new THREE.BoxGeometry(0.62, 0.36, 0.02), W(0x2a2a30, 0.2), 0, 0.42, -1.63);
  const knobs = []; for (let i = 0; i < 4; i++) { const k = mesh(scene, new THREE.CylinderGeometry(0.035, 0.035, 0.04, 16), W(0x2a2a30), -0.24 + i * 0.16, 0.8, -1.63); k.rotation.x = Math.PI / 2; mesh(k, new THREE.BoxGeometry(0.01, 0.05, 0.02), W(0xffffff), 0, 0.02, 0); knobs.push(k); }
  const burner = mesh(scene, new THREE.TorusGeometry(0.08, 0.012, 8, 24), glow(0x4a8cff), PAN[0], 0.905, PAN[2], false); burner.rotation.x = Math.PI / 2;
  // pan + oil
  const pan = new THREE.Group(); pan.position.set(PAN[0], PAN[1] - 0.05, PAN[2]); scene.add(pan);
  mesh(pan, new THREE.CylinderGeometry(0.17, 0.14, 0.06, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a2a2e, metalness: 0.7, roughness: 0.35, side: THREE.DoubleSide }), 0, 0.03, 0);
  mesh(pan, new THREE.CylinderGeometry(0.14, 0.14, 0.01, 32), W(0x2a2a2e), 0, 0.005, 0);
  const oil = mesh(pan, new THREE.CylinderGeometry(0.15, 0.15, 0.005, 32), new THREE.MeshStandardMaterial({ color: 0xd8a020, metalness: 0.2, roughness: 0.1, emissive: 0xff6a10, emissiveIntensity: 0 }), 0, 0.025, 0);
  const handle = mesh(pan, new THREE.BoxGeometry(0.28, 0.025, 0.04), W(0x1a1a1a), 0.3, 0.05, 0.05); handle.rotation.z = 0.12;
  const lid = new THREE.Group(); scene.add(lid);
  mesh(lid, new THREE.SphereGeometry(0.18, 32, 8, 0, Math.PI * 2, 0, Math.PI / 5), new THREE.MeshStandardMaterial({ color: 0xc8ccd4, metalness: 0.9, roughness: 0.2 }), 0, -0.135, 0);
  mesh(lid, new THREE.SphereGeometry(0.025, 12, 8), W(0x1a1a1a), 0, 0.05, 0);
  // fire: flame cones + glow sprites + light
  const fc = document.createElement("canvas"); fc.width = fc.height = 128; const fg = fc.getContext("2d"); const rg = fg.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, "rgba(255,230,120,1)"); rg.addColorStop(0.4, "rgba(255,120,20,0.95)"); rg.addColorStop(0.75, "rgba(220,40,0,0.6)"); rg.addColorStop(1, "rgba(160,20,0,0)"); fg.fillStyle = rg; fg.fillRect(0, 0, 128, 128);
  const fireT = new THREE.CanvasTexture(fc);
  const flames = Array.from({ length: 22 }, (_, k) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: fireT, transparent: true, depthWrite: false })); s.userData.k = k; scene.add(s); return s; });
  const fireL = new THREE.PointLight(0xff8a30, 0, 6, 1.4); fireL.position.set(PAN[0], PAN[1] + 0.4, PAN[2] + 0.2); scene.add(fireL);
  // flour cloud
  const sc = document.createElement("canvas"); sc.width = sc.height = 128; const sg = sc.getContext("2d"); const sr = sg.createRadialGradient(64, 64, 0, 64, 64, 64); sr.addColorStop(0, "rgba(255,255,250,0.95)"); sr.addColorStop(1, "rgba(255,255,250,0)"); sg.fillStyle = sr; sg.fillRect(0, 0, 128, 128);
  const puffT = new THREE.CanvasTexture(sc), puffs = Array.from({ length: 14 }, (_, k) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false })); scene.add(s); return s; });
  const smk = Array.from({ length: 10 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0x8a8580 })); scene.add(s); return s; });
  // ring light + phone on a tripod (Vadik's reel setup), right of the stove
  const tri = new THREE.Group(); tri.position.set(1.05, 0, -0.55); scene.add(tri);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const l = mesh(tri, new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6), W(0x1a1a1a), Math.cos(a) * 0.12, 0.62, Math.sin(a) * 0.12); l.rotation.set(Math.sin(a) * 0.18, 0, -Math.cos(a) * 0.18); }
  mesh(tri, new THREE.CylinderGeometry(0.015, 0.015, 0.6, 6), W(0x1a1a1a), 0, 1.5, 0);
  const ring = mesh(tri, new THREE.TorusGeometry(0.26, 0.03, 12, 48), glow(0xe8e0d4), 0, 1.85, 0, false); ring.rotation.y = -0.7;
  const ph = mesh(tri, new THREE.BoxGeometry(0.08, 0.16, 0.01), W(0x1a1a1a), 0, 1.85, 0.01); ph.rotation.y = -0.7;
  const ringL = new THREE.PointLight(0xfff2e0, 0.8, 3, 1.6); ringL.position.set(0.8, 1.85, -0.3); scene.add(ringL);
  // window + fridge + table + kettle + plant + clock
  const winT = canvasTex(128, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7ab8ee"); gr.addColorStop(1, "#d8ecfa"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#9fc88a"; g.fillRect(0, h * 0.75, w, h * 0.25); });
  mesh(scene, new THREE.PlaneGeometry(1.2, 1.0), new THREE.MeshBasicMaterial({ map: winT }), -3.14, 1.9, 0.2, false).rotation.y = Math.PI / 2;
  for (const [y, z, w, h] of [[1.9, 0.2, 0.06, 1.0], [1.9, 0.2, 1.25, 0.05], [2.42, 0.2, 1.25, 0.06], [1.38, 0.2, 1.25, 0.06]]) mesh(scene, new THREE.BoxGeometry(0.06, h, w), W(0xffffff), -3.12, y, z, false);
  mesh(scene, new THREE.BoxGeometry(0.75, 1.9, 0.7), W(0xeef0f2, 0.3), -2.6, 0.95, -1.85); mesh(scene, new THREE.BoxGeometry(0.03, 0.35, 0.04), W(0xaaaaaa), -2.3, 1.2, -1.48);
  for (let i = 0; i < 5; i++) mesh(scene, new THREE.BoxGeometry(0.12, 0.12, 0.005), W([0xf2c14e, 0xd21e34, 0x5ed5c6, 0x8fd06a, 0xb79aea][i]), -2.75 + (i % 3) * 0.14, 1.35 + Math.floor(i / 3) * 0.16, -1.49, false);
  mesh(scene, new THREE.CylinderGeometry(0.09, 0.1, 0.2, 16), W(0xd21e34, 0.4), 1.2, 0.99, -1.95);                           // kettle
  mesh(scene, new THREE.CylinderGeometry(0.07, 0.06, 0.14, 12), W(0xb86a3a), -1.1, 0.97, -2.0); mesh(scene, new THREE.SphereGeometry(0.13, 12, 8), W(0x4a8a3a), -1.1, 1.13, -2.0);
  mesh(scene, new THREE.CylinderGeometry(0.16, 0.16, 0.02, 24), W(0xffffff), 1.8, 2.75, -2.24).rotation.x = Math.PI / 2;
  // bottle of oil + mug + flour bag props on the counter
  mesh(scene, new THREE.CylinderGeometry(0.035, 0.04, 0.24, 12), new THREE.MeshStandardMaterial({ color: 0xe8b020, transparent: true, opacity: 0.8, roughness: 0.1 }), -0.6, 1.02, -1.85);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a6a50, 0.45));
  const key = new THREE.DirectionalLight(0xfff0dc, 1.3); key.position.set(-3, 4, 3); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2, near: 0.5, far: 15 }); scene.add(key);
  return { scene, update: (P) => { const T = P.time || 0, F = P.fire || 0, B = P.ball || 0, L = P.lid || 0;
    knobs[2].rotation.z = (P.knob || 0) * 1.6; burner.visible = (P.knob || 0) < 0.5;
    lid.position.set(PAN[0] + (1 - L) * 0.5, PAN[1] + 0.0 + (1 - L) * 0.35, PAN[2] + (1 - L) * 0.4); lid.rotation.z = (1 - L) * 0.9; lid.visible = L > 0.01;
    oil.material.emissiveIntensity = F * 1.5 * (1 - L);
    soot.material.opacity = P.soot || 0; soot2.material.opacity = (P.soot || 0) * 0.8;
    const flameH = L > 0.9 ? 0 : F * (1 - L), ballR = B;
    flames.forEach((s, i) => { const k = s.userData.k, a = k * 2.399, rr = (k % 5) / 5;
      if (ballR > 0.02) { const u = (k / flames.length), h = 0.2 + u * 2.0 * ballR; const spread = 0.15 + Math.sin(u * Math.PI) * 0.7 * ballR; s.position.set(PAN[0] + Math.cos(a + T * 2) * spread * (0.4 + rr), PAN[1] + h, PAN[2] + Math.sin(a) * spread * 0.4 + 0.05); const sz = (0.35 + 0.7 * Math.sin(u * Math.PI)) * ballR + 0.12; s.scale.set(sz, sz, 1); s.material.opacity = 0.95; s.visible = true; return; }
      if (flameH < 0.02) { s.visible = false; return; } s.visible = true;
      const ph = (T * 2.2 + k * 0.37) % 1, h = ph * 0.45 * flameH; s.position.set(PAN[0] + Math.cos(a) * 0.1 * rr, PAN[1] + 0.04 + h, PAN[2] + Math.sin(a) * 0.1 * rr); const sz = (0.22 - ph * 0.12) * (0.6 + flameH); s.scale.set(sz, sz * 1.4, 1); s.material.opacity = (1 - ph) * 0.95; });
    fireL.intensity = (flameH * 3 + ballR * 6) * (0.85 + 0.15 * Math.sin(T * 31)); fireL.position.y = PAN[1] + 0.3 + ballR * 1.2;
    const fl = P.flour || 0; puffs.forEach((s, k) => { if (fl < 0.02) { s.visible = false; return; } s.visible = true; const a = k * 2.4, u = fl; s.position.set(PAN[0] + Math.cos(a) * 0.9 * u, PAN[1] + 0.3 + (k % 4) * 0.35 * u, PAN[2] + 0.2 + Math.sin(a) * 0.5 * u); const sz = 0.3 + 1.2 * u; s.scale.set(sz, sz, 1); s.material.opacity = 0.85 * (1 - Math.max(0, u - 0.6) / 0.4); });
    const sm = P.smoke || 0; smk.forEach((s, k) => { if (sm < 0.02) { s.visible = false; return; } s.visible = true; const u = (T * 0.4 + k / smk.length) % 1; s.position.set(PAN[0] + Math.sin(u * 6 + k) * 0.08, PAN[1] + 0.1 + u * 1.2, PAN[2]); const sz = 0.08 + u * 0.4; s.scale.set(sz, sz, 1); s.material.opacity = 0.5 * (1 - u) * sm; });
    ring.visible = ringL.intensity > 0; ringL.intensity = P.ring === 0 ? 0 : 0.8;
  } };
}
const BUILD = { kitchen: buildKitchen };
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
