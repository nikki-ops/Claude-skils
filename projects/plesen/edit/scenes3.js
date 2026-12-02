// Office set (from «Платное враньё») + kitchen x≈40 (fridge: P.fridge 0..1 open, P.nobag) + printer x≈25 (P.printer shake). Meeting room x≈0, open space x≈20, shop kiosk x≈40, cafe x≈50. P: chair (0 boss chair at head of table, 1 gone), clock (hour on the meeting-room clock)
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
function chair(col = 0x2a2a34) { const g = new THREE.Group(); const m = W(col, 0.5);
  mesh(g, new THREE.BoxGeometry(0.5, 0.1, 0.5), m, 0, 0.48, 0); mesh(g, new THREE.BoxGeometry(0.5, 0.55, 0.08), m, 0, 0.8, -0.22);
  mesh(g, new THREE.CylinderGeometry(0.03, 0.03, 0.4, 8), W(0x888888, 0.3), 0, 0.25, 0); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; mesh(g, new THREE.BoxGeometry(0.3, 0.03, 0.04), W(0x444444), Math.cos(a) * 0.14, 0.05, Math.sin(a) * 0.14).rotation.y = -a; } return g; }
function bossChair() { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0x5a2a1a, roughness: 0.35 });
  mesh(g, new THREE.BoxGeometry(0.75, 0.16, 0.7), m, 0, 0.52, 0); const b = mesh(g, new THREE.BoxGeometry(0.75, 1.1, 0.14), m, 0, 1.15, -0.3); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) mesh(g, new THREE.SphereGeometry(0.025, 6, 6), W(0xc8a040, 0.3), -0.22 + k * 0.22, 0.85 + r * 0.25, -0.22, false);
  for (const sx of [-0.4, 0.4]) mesh(g, new THREE.BoxGeometry(0.1, 0.12, 0.6), m, sx, 0.75, 0);
  mesh(g, new THREE.CylinderGeometry(0.05, 0.05, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.2 }), 0, 0.25, 0); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; mesh(g, new THREE.BoxGeometry(0.4, 0.04, 0.05), W(0x222222), Math.cos(a) * 0.18, 0.05, Math.sin(a) * 0.18).rotation.y = -a; } return g; }
function buildOffice() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xdfe8f0); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.12, 0.92];
  const carpet = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#5a6a7a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.18, 6000, "20,30,40"); for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(255,255,255,0.05)"; g.fillRect(x, 0, 32, h); } }, [12, 6]);
  mesh(scene, new THREE.PlaneGeometry(80, 16), new THREE.MeshStandardMaterial({ map: carpet, roughness: 0.95 }), 25, 0, -1).rotation.x = -Math.PI / 2;
  const wall = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#eef2f4"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.04, 800); }, [10, 2]);
  mesh(scene, new THREE.BoxGeometry(80, 3.4, 0.1), new THREE.MeshStandardMaterial({ map: wall, roughness: 0.9 }), 25, 1.7, -3.5);
  mesh(scene, new THREE.BoxGeometry(80, 0.1, 9), W(0xf6f6f4), 25, 3.4, -0.5);
  for (let x = -5; x < 60; x += 2.5) mesh(scene, new THREE.BoxGeometry(1.2, 0.04, 0.5), glow(0xf8fbff), x, 3.33, -1.0, false);
  const city = canvasTex(256, 160, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#8ac4ec"); gr.addColorStop(1, "#d8eefa"); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { const bh = 40 + (i * 37) % 90; g.fillStyle = ["#7a8aa0", "#8a9ab4", "#6a7a90"][i % 3]; g.fillRect(i * 19, h - bh, 17, bh); g.fillStyle = "#f2e8a0"; for (let y = h - bh + 6; y < h - 6; y += 12) g.fillRect(i * 19 + 4, y, 3, 4); } });
  // ---------- meeting room (x≈0) ----------
  for (const x of [-2.6, 0, 2.6]) { mesh(scene, new THREE.PlaneGeometry(2.3, 1.7), new THREE.MeshBasicMaterial({ map: city }), x, 1.9, -3.44, false); mesh(scene, new THREE.BoxGeometry(2.4, 0.06, 0.1), W(0x9aa0a8, 0.3), x, 1.03, -3.42); }
  mesh(scene, new THREE.BoxGeometry(5.2, 0.08, 1.6), new THREE.MeshStandardMaterial({ color: 0x6a4428, roughness: 0.3 }), 0, 0.76, -1.2);
  for (const x of [-2.2, 2.2]) mesh(scene, new THREE.BoxGeometry(0.1, 0.72, 1.2), W(0x4a3020), x, 0.38, -1.2);
  for (let k = 0; k < 4; k++) for (const z of [-2.25]) { const c = chair(); c.position.set(-1.8 + k * 1.2, 0, z); c.rotation.y = z < -1 ? 0 : Math.PI; scene.add(c); }
  const bc = bossChair(); bc.position.set(-3.1, 0, -1.2); bc.rotation.y = Math.PI / 2; scene.add(bc);
  for (let k = 0; k < 5; k++) { mesh(scene, new THREE.BoxGeometry(0.3, 0.01, 0.22), W(0xffffff), -1.8 + k * 0.9, 0.81, -1.5 + (k % 2) * 0.6, false); }
  mesh(scene, new THREE.CylinderGeometry(0.04, 0.04, 0.12, 10), W(0xd21e34), 0.6, 0.86, -1.1); mesh(scene, new THREE.CylinderGeometry(0.04, 0.04, 0.12, 10), W(0xffffff), -0.6, 0.86, -1.4);
  const wb = mesh(scene, new THREE.BoxGeometry(1.8, 1.1, 0.05), W(0xffffff, 0.2), 4.3, 1.6, -3.4);
  mesh(scene, new THREE.PlaneGeometry(1.6, 0.9), new THREE.MeshBasicMaterial({ map: canvasTex(256, 144, (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2f8a4a"; g.lineWidth = 6; g.beginPath(); g.moveTo(10, 120); g.lineTo(80, 90); g.lineTo(150, 100); g.lineTo(240, 20); g.stroke(); g.fillStyle = "#d21e34"; g.font = "900 26px Arial"; g.fillText("ПЛАН 2027", 20, 30); }) }), 4.3, 1.6, -3.37, false);
  const clk = new THREE.Group(); clk.position.set(-4.4, 2.6, -3.42); scene.add(clk); mesh(clk, new THREE.CylinderGeometry(0.3, 0.3, 0.05, 32), W(0xffffff), 0, 0, 0).rotation.x = Math.PI / 2; mesh(clk, new THREE.TorusGeometry(0.3, 0.025, 6, 32), W(0x2a2a2e), 0, 0, 0.03);
  const hh = new THREE.Group(), mh = new THREE.Group(); clk.add(hh, mh); hh.position.z = mh.position.z = 0.04; mesh(hh, new THREE.BoxGeometry(0.03, 0.15, 0.01), W(0x1e1418), 0, 0.07, 0, false); mesh(mh, new THREE.BoxGeometry(0.02, 0.22, 0.01), W(0x1e1418), 0, 0.1, 0, false);
  for (const [px, pz] of [[-4.6, -3.0], [5.6, -3.0]]) { mesh(scene, new THREE.CylinderGeometry(0.22, 0.18, 0.5, 12), W(0xf4f4f0, 0.4), px, 0.25, pz); for (let k = 0; k < 6; k++) { const l = mesh(scene, new THREE.ConeGeometry(0.12, 0.9, 5), W(0x3f9a4a, 0.7), px + Math.cos(k) * 0.15, 0.85, pz + Math.sin(k) * 0.15); l.rotation.set(Math.sin(k) * 0.5, 0, -Math.cos(k) * 0.5); } }
  mesh(scene, new THREE.BoxGeometry(0.4, 1.0, 0.4), W(0xe8eef4, 0.4), 5.4, 0.5, -1.0); mesh(scene, new THREE.CylinderGeometry(0.16, 0.16, 0.45, 14), new THREE.MeshStandardMaterial({ color: 0x8ac4ec, transparent: true, opacity: 0.6 }), 5.4, 1.23, -1.0);
  mesh(scene, new THREE.PlaneGeometry(1.4, 0.36), new THREE.MeshBasicMaterial({ map: textTex(["ПЛАНЁРКА"], 256, 64, "#ffffff", "#2a3a5a", 34) }), -1.4, 2.95, -3.43, false);
  // glass partition between meeting room and open space (x=7)
  mesh(scene, new THREE.BoxGeometry(0.05, 3.3, 6), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.18, roughness: 0.05 }), 7, 1.65, -0.5, false);
  // ---------- open space (x≈20) ----------
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const x = 15 + k * 2.4, z = -2.4 + r * 2.0;
    mesh(scene, new THREE.BoxGeometry(1.8, 0.06, 0.9), W(0xf4f0e8, 0.4), x, 0.75, z); for (const dx of [-0.85, 0.85]) mesh(scene, new THREE.BoxGeometry(0.05, 0.72, 0.85), W(0x9aa0a8), x + dx, 0.38, z);
    mesh(scene, new THREE.BoxGeometry(1.8, 0.5, 0.04), W(0x6a8aa8, 0.9), x, 1.03, z - 0.45);
    mesh(scene, new THREE.BoxGeometry(0.6, 0.38, 0.03), W(0x1a1a1e, 0.3), x, 1.12, z - 0.25); mesh(scene, new THREE.PlaneGeometry(0.55, 0.33), glow([0x3a6ab0, 0x2f8a4a, 0x8a5ab0, 0xd8803a][(r + k) % 4]), x, 1.12, z - 0.23, false);
    mesh(scene, new THREE.BoxGeometry(0.4, 0.02, 0.14), W(0x2a2a2a), x, 0.79, z + 0.05);
    const c = chair(); c.position.set(x, 0, z + 0.65); c.rotation.y = Math.PI; scene.add(c); }
  mesh(scene, new THREE.PlaneGeometry(2.4, 0.5), new THREE.MeshBasicMaterial({ map: textTex(["ОТДЕЛ ПРОДАЖ"], 256, 52, "#ffffff", "#d21e34", 30) }), 19, 2.7, -3.43, false);
  // ---------- office kitchen (x≈40): fridge with a swinging door, counter, microwave ----------
  const fr = new THREE.Group(); fr.position.set(39.0, 0, -2.9); scene.add(fr); const frM = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.25, metalness: 0.1 });
  mesh(fr, new THREE.BoxGeometry(0.06, 1.9, 0.7), frM, -0.45, 0.95, 0); mesh(fr, new THREE.BoxGeometry(0.06, 1.9, 0.7), frM, 0.45, 0.95, 0); mesh(fr, new THREE.BoxGeometry(0.96, 0.06, 0.7), frM, 0, 1.9, 0); mesh(fr, new THREE.BoxGeometry(0.96, 0.08, 0.7), frM, 0, 0.04, 0); mesh(fr, new THREE.BoxGeometry(0.96, 1.9, 0.05), frM, 0, 0.95, -0.33);
  mesh(fr, new THREE.PlaneGeometry(0.84, 1.8), glow(0xeaf6ff), 0, 0.95, -0.3, false);
  for (const y of [0.55, 1.0, 1.45]) mesh(fr, new THREE.BoxGeometry(0.84, 0.02, 0.6), new THREE.MeshStandardMaterial({ color: 0xcfe8f8, transparent: true, opacity: 0.6 }), 0, y, 0, false);
  for (const [x, y, c] of [[-0.25, 0.62, 0xd21e34], [0.2, 0.64, 0x2f8a4a], [-0.2, 1.52, 0xf2c14e], [0.22, 1.55, 0x2f5fa8], [0.25, 1.08, 0xe8e8e8]]) mesh(fr, new THREE.BoxGeometry(0.22, 0.16, 0.2), W(c, 0.5), x, y, -0.05);
  const bagT = canvasTex(128, 96, (g, w, h) => { g.fillStyle = "#f6f2ea"; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { g.fillStyle = ["#6aa83a", "#3f7a2a", "#9ac84a"][i % 3]; g.beginPath(); g.arc(12 + (i * 47) % 110, 14 + (i * 31) % 70, 7 + (i % 3) * 4, 0, 7); g.fill(); } });
  const bag = mesh(fr, new THREE.BoxGeometry(0.34, 0.2, 0.16), new THREE.MeshStandardMaterial({ map: bagT, roughness: 0.8 }), -0.15, 1.11, 0.05);
  const door = new THREE.Group(); door.position.set(-0.45, 0, 0.36); fr.add(door); mesh(door, new THREE.BoxGeometry(0.92, 1.86, 0.06), frM, 0.46, 0.95, 0); mesh(door, new THREE.BoxGeometry(0.04, 0.6, 0.05), W(0x9aa0a8, 0.3), 0.85, 1.2, 0.05);
  mesh(door, new THREE.PlaneGeometry(0.34, 0.26), new THREE.MeshBasicMaterial({ map: textTex(["ЛЁХА.", "НЕ ТРОГАТЬ!"], 128, 96, "#1e1418", "#ffe45c", 18) }), 0.45, 1.35, 0.035, false);
  mesh(scene, new THREE.BoxGeometry(2.0, 0.9, 0.6), W(0xe8dcc8, 0.6), 40.7, 0.45, -3.1); mesh(scene, new THREE.BoxGeometry(2.04, 0.05, 0.64), W(0x4a4a52, 0.3), 40.7, 0.92, -3.1);
  mesh(scene, new THREE.BoxGeometry(0.55, 0.32, 0.38), W(0x2a2a2e, 0.4), 40.2, 1.11, -3.15); mesh(scene, new THREE.PlaneGeometry(0.34, 0.22), glow(0x3a4a5a), 40.12, 1.11, -2.95, false);
  mesh(scene, new THREE.CylinderGeometry(0.1, 0.12, 0.26, 14), W(0xd21e34, 0.4), 41.1, 1.08, -3.1);
  for (let k = 0; k < 4; k++) mesh(scene, new THREE.CylinderGeometry(0.05, 0.045, 0.1, 12), W([0xffffff, 0xf2c14e, 0x6ab8ee, 0xffffff][k], 0.4), 41.4 + k * 0.12, 0.99, -2.95);
  mesh(scene, new THREE.PlaneGeometry(1.4, 0.45), new THREE.MeshBasicMaterial({ map: textTex(["КУХНЯ"], 256, 64, "#ffffff", "#2f8a4a", 34) }), 40, 2.95, -3.43, false);
  // printer in the open space
  const pr = new THREE.Group(); pr.position.set(25.3, 0, -2.9); scene.add(pr); mesh(pr, new THREE.BoxGeometry(0.8, 0.75, 0.55), W(0x9aa0a8, 0.6), 0, 0.37, 0); mesh(pr, new THREE.BoxGeometry(0.7, 0.35, 0.5), W(0xe8eaee, 0.4), 0, 0.93, 0); mesh(pr, new THREE.BoxGeometry(0.5, 0.02, 0.3), W(0xffffff), 0, 1.12, 0.25);
  // ---------- cafe (x≈50) ----------
  mesh(scene, new THREE.CylinderGeometry(0.45, 0.45, 0.04, 24), W(0xf4f0e8, 0.3), 50, 0.75, -1.4); mesh(scene, new THREE.CylinderGeometry(0.05, 0.05, 0.72, 8), W(0x2a2a2a), 50, 0.38, -1.4);
  mesh(scene, new THREE.CylinderGeometry(0.05, 0.04, 0.12, 10), W(0xffffff), 49.85, 0.83, -1.35); mesh(scene, new THREE.CylinderGeometry(0.05, 0.04, 0.12, 10), W(0xffffff), 50.15, 0.83, -1.45);
  mesh(scene, new THREE.CylinderGeometry(0.02, 0.03, 0.25, 8), W(0x3f9a4a), 50, 0.9, -1.6); mesh(scene, new THREE.SphereGeometry(0.06, 8, 6), W(0xd21e34), 50, 1.05, -1.6);
  for (const x of [48.8, 51.2]) { const c = chair(0x8a5a30); c.position.set(x, 0, -1.4); c.rotation.y = x < 50 ? Math.PI / 2 : -Math.PI / 2; scene.add(c); }
  for (let k = 0; k < 5; k++) mesh(scene, new THREE.SphereGeometry(0.05, 8, 6), glow([0xffe45c, 0xff8a4a, 0xffe45c, 0xff8a4a, 0xffe45c][k]), 48.6 + k * 0.7, 2.6 - Math.sin(k / 4 * Math.PI) * 0.3, -3.3, false);
  mesh(scene, new THREE.PlaneGeometry(1.6, 0.45), new THREE.MeshBasicMaterial({ map: textTex(["КАФЕ ♥"], 256, 64, "#ffffff", "#b84a6a", 34) }), 50, 2.95, -3.43, false);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a90, 0.75));
  const key = new THREE.DirectionalLight(0xfff4e8, 1.3); key.position.set(6, 9, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -10, right: 60, top: 10, bottom: -4, near: 1, far: 70 }); scene.add(key);
  return { scene, update: (P) => { const T = P.time || 0; door.rotation.y = -(P.fridge || 0) * 1.9; bag.visible = !P.nobag; pr.position.x = 25.3 + (P.printer ? Math.sin(T * 60) * 0.02 : 0); bc.visible = (P.chair || 0) < 0.5; const hr = P.clock ?? 10; mh.rotation.z = -(hr % 1) * Math.PI * 2; hh.rotation.z = -(hr / 12) * Math.PI * 2; } };
}
const BUILD = { office: buildOffice };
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
