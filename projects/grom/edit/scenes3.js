// Three.js set for «Громоотвод»: old town square. Bell tower (-4,0,-6), town hall (5,0,-5), inventor's house (-11,0,-2), powder tower (12,0,-12), far belfries. P: night 0/1, flash 0..1 (lightning light), swing 0..1 (bells), rods 0/1 (rods on every roof), boom 0..1 (powder tower explosion)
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
export const BELL = [-4, 12.2, -6], POWDER = [26, 0, -4];
function buildTown() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9ac4e4); scene.environment = envTex; scene.environmentIntensity = 0.45; scene.userData.bloom = [0.25, 0.85];
  scene.fog = new THREE.Fog(0x9ac4e4, 30, 110);
  const cob = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#7a7064"; g.fillRect(0, 0, w, h); for (let r = 0; r < 12; r++) for (let c = 0; c < 10; c++) { g.fillStyle = ["#9a8e7c", "#8c806e", "#a49884"][(r * 7 + c) % 3]; g.beginPath(); g.ellipse(c * 26 + (r % 2) * 13 + 12, r * 22 + 11, 11, 9, 0, 0, 7); g.fill(); } }, [30, 30]);
  mesh(scene, new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ map: cob, roughness: 0.95 }), 0, 0, 0).rotation.x = -Math.PI / 2;
  const stone = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#c8b898"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(90,70,50,0.35)"; g.lineWidth = 3; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 32); g.lineTo(w, r * 32); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 64 + (r % 2) * 32; g.beginPath(); g.moveTo(x, r * 32); g.lineTo(x, r * 32 + 32); g.stroke(); } } speck(g, w, h, 0.1, 2000); });
  const SM = (rx, ry) => { const m = new THREE.MeshStandardMaterial({ map: stone.clone(), roughness: 0.9 }); m.map.needsUpdate = true; m.map.repeat.set(rx, ry); return m; };
  const roofM = W(0x8a3a2a, 0.8), woodM = W(0x5a3a22, 0.7), winLit = glow(0xffd27a), winDark = W(0x1e1a24, 0.6);
  const lit = [];
  const house = (x, z, w, h, d, col, rot = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
    mesh(g, new THREE.BoxGeometry(w, h, d), W(col, 0.9), 0, h / 2, 0); const r = mesh(g, new THREE.CylinderGeometry(0.01, Math.max(w, d) * 0.75, 2.2, 4), roofM, 0, h + 1.1, 0); r.rotation.y = Math.PI / 4; r.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
    for (let fl = 0; fl < Math.floor(h / 2.6); fl++) for (let k = 0; k < Math.floor(w / 1.6); k++) { const m = mesh(g, new THREE.BoxGeometry(0.6, 0.9, 0.05), winDark, -w / 2 + 0.9 + k * 1.6, 1.6 + fl * 2.6, d / 2 + 0.03, false); lit.push(m); }
    mesh(g, new THREE.BoxGeometry(0.9, 1.8, 0.06), woodM, 0, 0.9, d / 2 + 0.03); return g; };
  const rods = [];
  const addRod = (x, y, z, always = false) => { const r = mesh(scene, new THREE.CylinderGeometry(0.07, 0.1, 3.0, 8), new THREE.MeshStandardMaterial({ color: 0xc8ccd4, metalness: 0.9, roughness: 0.25 }), x, y + 1.5, z); mesh(r, new THREE.ConeGeometry(0.16, 0.4, 8), new THREE.MeshStandardMaterial({ color: 0xf2c14e, metalness: 0.9, roughness: 0.2 }), 0, 1.7, 0); r.userData.always = always; rods.push(r); return r; };
  // houses around the square
  [[-16, -8, 5, 7, 4, 0xe8c890], [-10.5, -9, 5, 8.5, 4, 0xd8a878], [10, -8, 5, 7.5, 4, 0xe8d8b0], [17, -9, 6, 9, 4, 0xc89878], [-17, 3, 4, 7, 5, 0xe0b888], [17, 4, 4, 8, 5, 0xe8c8a0], [-6, 10, 6, 7, 4, 0xd8b888], [6, 10, 6, 8, 4, 0xe8d0a8]].forEach(([x, z, w, h, d, c], i) => { house(x, z, w, h, d, c, z > 5 ? Math.PI : (x < -14 ? Math.PI / 2 : x > 14 ? -Math.PI / 2 : 0)); addRod(x, h + 2.2, z); });
  // inventor's house with a flat roof terrace + the first rod
  const inv = house(-11, -1.5, 4.5, 5, 4, 0xb8d0a0, Math.PI / 2); mesh(scene, new THREE.BoxGeometry(4.2, 0.2, 4.7), W(0x8a8070), -11, 5.1, -1.5);
  for (const [dx, dz] of [[-2.0, -2.2], [-2.0, 2.2], [2.0, -2.2], [2.0, 2.2]]) mesh(scene, new THREE.BoxGeometry(0.08, 0.7, 0.08), woodM, -11 + dx, 5.5, -1.5 + dz);
  const firstRod = addRod(-12.2, 5.2, -2.6, true);
  // bell tower
  const BT = new THREE.Group(); BT.position.set(BELL[0], 0, BELL[2]); scene.add(BT);
  mesh(BT, new THREE.BoxGeometry(3.4, 11, 3.4), SM(1.5, 4), 0, 5.5, 0);
  for (const [px, pz] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) mesh(BT, new THREE.BoxGeometry(0.4, 3.2, 0.4), SM(0.2, 1), px, 12.6, pz);
  mesh(BT, new THREE.BoxGeometry(3.6, 0.3, 3.6), SM(1.5, 0.2), 0, 11.0, 0); mesh(BT, new THREE.BoxGeometry(3.6, 0.3, 3.6), SM(1.5, 0.2), 0, 14.2, 0);
  const spire = mesh(BT, new THREE.ConeGeometry(2.6, 5, 4), W(0x3a5a6a, 0.6), 0, 16.9, 0); spire.rotation.y = Math.PI / 4;
  mesh(BT, new THREE.CylinderGeometry(0.04, 0.04, 1.4, 6), W(0xc8a040, 0.3), 0, 20.0, 0); mesh(BT, new THREE.BoxGeometry(0.6, 0.06, 0.06), W(0xc8a040, 0.3), 0, 20.3, 0);
  mesh(BT, new THREE.BoxGeometry(1.4, 2.4, 0.06), woodM, 0, 1.2, 1.73);
  const clockT = canvasTex(128, 128, (g, w, h) => { g.fillStyle = "#f4ead0"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = "#2a2a2a"; g.lineWidth = 6; g.stroke(); g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 20); g.moveTo(64, 64); g.lineTo(94, 64); g.stroke(); });
  mesh(BT, new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: clockT, transparent: true }), 0, 9.0, 1.72, false);
  const bellG = new THREE.Group(); bellG.position.set(0, 13.8, 0); BT.add(bellG);
  mesh(bellG, new THREE.BoxGeometry(2.6, 0.2, 0.2), woodM, 0, 0.15, 0);
  const bell = new THREE.Group(); bellG.add(bell); const bpts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; bpts.push(new THREE.Vector2(0.15 + Math.pow(u, 1.6) * 0.85 + (u > 0.9 ? (u - 0.9) * 1.5 : 0), -u * 1.5)); }
  mesh(bell, new THREE.LatheGeometry(bpts, 32), new THREE.MeshStandardMaterial({ color: 0xc8963a, metalness: 0.85, roughness: 0.3, side: THREE.DoubleSide }), 0, 0, 0);
  mesh(bell, new THREE.SphereGeometry(0.16, 12, 10), W(0x3a2a1a), 0, -1.35, 0);
  const rope = mesh(BT, new THREE.CylinderGeometry(0.03, 0.03, 2.6, 6), W(0xc8a870), 0.7, 12.4, 0.6);
  // belfry platform floor (ringer stands at y = 11.15)
  // town hall with a balcony
  const TH = new THREE.Group(); TH.position.set(5, 0, -5); scene.add(TH);
  mesh(TH, new THREE.BoxGeometry(7, 8, 4), SM(3, 3), 0, 4, 0); const thr = mesh(TH, new THREE.CylinderGeometry(0.01, 5.2, 2.4, 4), W(0x3a5a6a, 0.6), 0, 9.2, 0); thr.rotation.y = Math.PI / 4; thr.scale.set(1, 1, 0.6);
  mesh(TH, new THREE.BoxGeometry(3.6, 0.2, 1.4), SM(1, 0.2), 0, 4.1, 2.7); for (let k = 0; k < 9; k++) mesh(TH, new THREE.CylinderGeometry(0.06, 0.06, 0.7, 8), W(0xe8dcc0), -1.6 + k * 0.4, 4.55, 3.3); mesh(TH, new THREE.BoxGeometry(3.6, 0.1, 0.14), W(0xe8dcc0), 0, 4.95, 3.3);
  mesh(TH, new THREE.BoxGeometry(1.4, 2.2, 0.06), woodM, 0, 5.3, 2.03); mesh(TH, new THREE.PlaneGeometry(3.2, 0.6), new THREE.MeshBasicMaterial({ map: textTex(["РАТУША"], 256, 48, "#2a2a2a", "#e8dcc0", 34) }), 0, 7.2, 2.03, false);
  for (const sx of [-2.6, 2.6]) for (const sy of [1.6, 5.3]) { const m = mesh(TH, new THREE.BoxGeometry(0.9, 1.4, 0.06), winDark, sx, sy, 2.03, false); lit.push(m); }
  const flagT = canvasTex(64, 40, (g) => { g.fillStyle = "#d21e34"; g.fillRect(0, 0, 64, 40); g.fillStyle = "#f2c14e"; g.fillRect(0, 14, 64, 12); });
  mesh(TH, new THREE.CylinderGeometry(0.04, 0.04, 2.4, 6), W(0xdddddd), 0, 11.2, 0); const fl = mesh(TH, new THREE.PlaneGeometry(1.2, 0.75), new THREE.MeshBasicMaterial({ map: flagT, side: THREE.DoubleSide }), 0.62, 12.0, 0, false);
  // powder tower: round, door open, barrels inside
  const PT = new THREE.Group(); PT.position.set(POWDER[0], 0, POWDER[2]); scene.add(PT);
  const ptw = mesh(PT, new THREE.CylinderGeometry(2.4, 2.6, 10, 20, 1, true), new THREE.MeshStandardMaterial({ map: SM(3, 3).map, roughness: 0.9, side: THREE.DoubleSide }), 0, 5, 0);
  const ptr = mesh(PT, new THREE.ConeGeometry(3.0, 3.2, 20), W(0x5a4a3a, 0.8), 0, 11.6, 0); mesh(PT, new THREE.CylinderGeometry(2.4, 2.4, 0.2, 20), W(0x5a4a3a), 0, 0.1, 0);
  const barrels = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const b = mesh(PT, new THREE.CylinderGeometry(0.4, 0.42, 0.9, 12), W(0x7a4a22, 0.7), Math.cos(a) * 1.6, 0.5 + r * 0.95, Math.sin(a) * 1.6); barrels.push(b); }
  const ptSign = mesh(PT, new THREE.PlaneGeometry(1.6, 0.4), new THREE.MeshBasicMaterial({ map: textTex(["ПОРОХ"], 128, 32, "#ffffff", "#8a1e1e", 22) }), 0, 3.6, 2.62, false);
  const ptParts = [ptw, ptr, ptSign, ...barrels];
  // explosion: fire & smoke sprites + debris
  const fc = document.createElement("canvas"); fc.width = fc.height = 128; const fg = fc.getContext("2d"); const rg = fg.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, "rgba(255,240,170,1)"); rg.addColorStop(0.4, "rgba(255,140,30,0.95)"); rg.addColorStop(0.75, "rgba(200,40,0,0.6)"); rg.addColorStop(1, "rgba(80,20,0,0)"); fg.fillStyle = rg; fg.fillRect(0, 0, 128, 128);
  const fireT = new THREE.CanvasTexture(fc); const fire = Array.from({ length: 40 }, (_, k) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: fireT, transparent: true, depthWrite: false })); s.userData.k = k; scene.add(s); return s; });
  const debris = Array.from({ length: 30 }, (_, k) => { const m = mesh(scene, new THREE.BoxGeometry(0.4 + (k % 3) * 0.2, 0.3, 0.4), k % 2 ? W(0x7a4a22) : W(0xc8b898), 0, 0, 0); m.userData.k = k; return m; });
  const boomL = new THREE.PointLight(0xff8a30, 0, 80, 1.2); boomL.position.set(POWDER[0], 6, POWDER[2] + 2); scene.add(boomL);
  // far belfries on the horizon (for the «lightning picks the tallest towers» shot)
  const farB = []; [[-30, -40], [-12, -50], [8, -46], [28, -42], [42, -55]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); mesh(g, new THREE.BoxGeometry(3, 13, 3), SM(1, 4), 0, 6.5, 0); const s = mesh(g, new THREE.ConeGeometry(2.3, 5, 4), W(0x3a5a6a, 0.6), 0, 15.5, 0); s.rotation.y = Math.PI / 4; farB.push(g); });
  // lamps, well, cart
  for (const [lx, lz] of [[-6, 2], [2, 3], [9, 1]]) { mesh(scene, new THREE.CylinderGeometry(0.06, 0.09, 3.4, 8), W(0x2a2a2e, 0.4), lx, 1.7, lz); const l = mesh(scene, new THREE.BoxGeometry(0.34, 0.45, 0.34), winLit, lx, 3.6, lz, false); lit.push(l); }
  mesh(scene, new THREE.CylinderGeometry(1.0, 1.1, 0.9, 20), SM(1, 0.3), 0.5, 0.45, 1.5); mesh(scene, new THREE.CylinderGeometry(0.85, 0.85, 0.05, 20), W(0x2a4a6a, 0.1), 0.5, 0.88, 1.5);
  for (const sx of [-0.4, 1.4]) mesh(scene, new THREE.BoxGeometry(0.1, 1.6, 0.1), woodM, sx, 1.7, 1.5); mesh(scene, new THREE.BoxGeometry(2.0, 0.1, 0.1), woodM, 0.5, 2.5, 1.5);
  const hemi = new THREE.HemisphereLight(0xdff0ff, 0x8a7a60, 0.75); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.6); sun.position.set(-15, 25, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -10, near: 1, far: 90 }); scene.add(sun);
  const flashL = new THREE.DirectionalLight(0xdfe8ff, 0); flashL.position.set(5, 30, 10); scene.add(flashL);
  const ringL = new THREE.PointLight(0xffd8a0, 0, 8, 1.5); ringL.position.set(BELL[0], 12.2, BELL[2] + 1.2); scene.add(ringL);
  return { scene, update: (P) => { const T = P.time || 0, N = P.night || 0, F = P.flash || 0, B = P.boom || 0;
    const sky = new THREE.Color(N ? 0x1a2236 : 0x9ac4e4).lerp(new THREE.Color(0xc8d8ff), F * 0.6); scene.background = sky; scene.fog.color = sky;
    hemi.intensity = N ? 0.22 + F * 0.8 : 0.75; sun.intensity = N ? 0.05 : 1.6; flashL.intensity = F * 3.0; ringL.intensity = N ? 1.6 : 0;
    lit.forEach((m) => (m.material = N ? winLit : winDark));
    const sw = P.swing || 0; bell.rotation.z = Math.sin(T * 6) * 0.55 * sw; rope.position.y = 12.4 - Math.max(0, Math.sin(T * 6)) * 0.4 * sw;
    rods.forEach((r) => (r.visible = r.userData.always || (P.rods || 0) > 0.5));
    fl.rotation.y = Math.sin(T * 3) * 0.3;
    ptParts.forEach((m) => (m.visible = B < 0.15));
    boomL.intensity = B > 0.05 && B < 0.9 ? 40 * (1 - B) : 0;
    fire.forEach((s, i) => { if (B < 0.05 || B > 0.98) { s.visible = false; return; } s.visible = true; const k = i / fire.length, a = i * 2.399, r = B * (2 + k * 9), h = B * (2 + (1 - k) * 18);
      s.position.set(POWDER[0] + Math.cos(a) * r, 1 + h * (0.4 + k * 0.6), POWDER[2] + Math.sin(a) * r * 0.6); const sz = (3 + 9 * Math.sin(Math.min(1, B * 1.4) * Math.PI)) * (0.6 + 0.4 * k); s.scale.set(sz, sz, 1); s.material.opacity = 1 - B * 0.6; s.material.color.setHex(B > 0.6 && k > 0.5 ? 0x555048 : 0xffffff); });
    debris.forEach((m) => { const k = m.userData.k; if (B < 0.05) { m.visible = false; return; } m.visible = true; const a = k * 2.399, sp = 6 + (k % 5) * 3, u = B * 2.2; m.position.set(POWDER[0] + Math.cos(a) * sp * u, Math.max(0.2, 3 + 14 * u - 9.8 * u * u * 1.2), POWDER[2] + Math.sin(a) * sp * u * 0.6 + u * 4); m.rotation.set(u * 9 + k, u * 7, u * 5); });
  } };
}
const BUILD = { town: buildTown };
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
