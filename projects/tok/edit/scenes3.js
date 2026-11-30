// Three.js set for «Ток»: Vadik's flat. P: camera + spark (0..1 sparks at the socket), flick (0..1 lamps flicker), breaker (0 on, 1 off: lights out), swd (0..1 screwdriver in socket)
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
export const SOCK = [-1.6, 0.95, -2.24], BOX = [2.95, 1.55, -2.22];

function buildFlat() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x2a2a30); scene.environment = envTex; scene.environmentIntensity = 0.35; scene.userData.bloom = [0.2, 0.9];
  const wallp = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#cfe0ee"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = "#b4cbe0"; g.fillRect(x, 0, 12, h); } for (let y = 16; y < h; y += 64) for (let x = 22; x < w; x += 64) { g.fillStyle = "#f4f8fb"; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); } }, [5, 2]);
  const floorT = canvasTex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) { g.fillStyle = r % 2 ? "#b07a48" : "#c08a55"; g.fillRect(0, r * 32, w, 32); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, r * 32, w, 2); for (let k = 0; k < 3; k++) g.fillRect(((r * 97 + k * 83) % 256), r * 32, 2, 32); } speck(g, w, h, 0.08, 1500); }, [6, 6]);
  const rugT = canvasTex(256, 160, (g, w, h) => { g.fillStyle = "#b8403a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#f2c14e"; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = "#2f5fa8"; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(40 + i * 44, h / 2); g.lineTo(62 + i * 44, h / 2 - 26); g.lineTo(84 + i * 44, h / 2); g.lineTo(62 + i * 44, h / 2 + 26); g.fill(); } });
  mesh(scene, new THREE.PlaneGeometry(16, 16), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.55 })).rotation.x = -Math.PI / 2;
  const rug = mesh(scene, new THREE.PlaneGeometry(3.0, 1.9), new THREE.MeshStandardMaterial({ map: rugT, roughness: 0.95 }), -0.1, 0.006, -0.9, false); rug.rotation.x = -Math.PI / 2;
  const wm = new THREE.MeshStandardMaterial({ map: wallp, roughness: 0.9 });
  // back wall with a doorway at x 1.7..2.6 (to the landing)
  mesh(scene, new THREE.BoxGeometry(4.9, 3.2, 0.1), wm, -0.75, 1.6, -2.3);
  mesh(scene, new THREE.BoxGeometry(2.2, 3.2, 0.1), wm, 3.7, 1.6, -2.3);
  mesh(scene, new THREE.BoxGeometry(0.9, 0.9, 0.1), wm, 2.15, 2.75, -2.3);
  for (const x of [1.68, 2.62]) mesh(scene, new THREE.BoxGeometry(0.08, 2.32, 0.14), W(0xf2efe8), x, 1.16, -2.28);
  mesh(scene, new THREE.BoxGeometry(1.02, 0.08, 0.14), W(0xf2efe8), 2.15, 2.32, -2.28);
  const door = mesh(scene, new THREE.BoxGeometry(0.88, 2.25, 0.05), W(0x8a5a30, 0.6), 0, 0, 0); door.geometry.translate(0.44, 1.125, 0); door.position.set(1.72, 0, -2.3); door.rotation.y = 1.9;
  mesh(door, new THREE.SphereGeometry(0.035, 10, 8), W(0xd8c060, 0.3), 0.78, 1.05, 0.05);
  // baseboard
  mesh(scene, new THREE.BoxGeometry(4.9, 0.1, 0.03), W(0xf2efe8), -0.75, 0.05, -2.24); mesh(scene, new THREE.BoxGeometry(2.2, 0.1, 0.03), W(0xf2efe8), 3.7, 0.05, -2.24);
  // landing behind the door: green-painted wall, stair rail, bulb
  mesh(scene, new THREE.BoxGeometry(3, 1.4, 0.1), W(0x3f7a5a, 0.7), 2.15, 0.7, -3.6); mesh(scene, new THREE.BoxGeometry(3, 1.8, 0.1), W(0xe6e0c8, 0.9), 2.15, 2.3, -3.6);
  for (const x of [0.7, 3.6]) mesh(scene, new THREE.BoxGeometry(0.1, 3.2, 1.4), W(0xe6e0c8, 0.9), x, 1.6, -2.95);
  mesh(scene, new THREE.BoxGeometry(1.6, 0.05, 0.05), W(0x5a3a28), 2.3, 0.95, -3.0).rotation.z = 0.35;
  for (let i = 0; i < 6; i++) mesh(scene, new THREE.BoxGeometry(0.025, 0.7, 0.025), W(0x2a2a2a), 1.65 + i * 0.27, 0.55 + i * 0.09, -3.0);
  const landB = mesh(scene, new THREE.SphereGeometry(0.07, 12, 10), glow(0xfff0b0), 2.15, 2.7, -3.2, false);
  const landL = new THREE.PointLight(0xffe0a0, 1.2, 4, 1.5); landL.position.set(2.15, 2.6, -3.1); scene.add(landL);
  // side wall + ceiling
  mesh(scene, new THREE.BoxGeometry(0.1, 3.2, 8), wm, -3.2, 1.6, 1);
  mesh(scene, new THREE.PlaneGeometry(12, 8), W(0xf6f2ea), 0.5, 3.2, 1).rotation.x = Math.PI / 2;
  // ceiling lamp: cord + bulb + shade
  mesh(scene, new THREE.CylinderGeometry(0.008, 0.008, 0.6, 6), W(0x1a1a1a), -0.2, 2.9, -1.0);
  const shade = mesh(scene, new THREE.ConeGeometry(0.28, 0.24, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2c14e, roughness: 0.6, side: THREE.DoubleSide }), -0.2, 2.55, -1.0);
  const bulb = mesh(scene, new THREE.SphereGeometry(0.07, 14, 10), glow(0xfff2c0), -0.2, 2.45, -1.0, false);
  const lampL = new THREE.PointLight(0xffe6b0, 2.2, 7, 1.3); lampL.position.set(-0.2, 2.35, -1.0); lampL.castShadow = true; lampL.shadow.mapSize.set(1024, 1024); scene.add(lampL);
  // socket on the back wall + plug cord of a lamp nearby
  mesh(scene, new THREE.BoxGeometry(0.16, 0.16, 0.03), W(0xf4f4f0, 0.4), SOCK[0], SOCK[1], SOCK[2]);
  for (const dx of [-0.03, 0.03]) mesh(scene, new THREE.CylinderGeometry(0.009, 0.009, 0.02, 8), W(0x111111), SOCK[0] + dx, SOCK[1], SOCK[2] + 0.02).rotation.x = Math.PI / 2;
  const swd = new THREE.Group(); scene.add(swd);
  mesh(swd, new THREE.CylinderGeometry(0.004, 0.004, 0.12, 8), W(0xc8ccd4, 0.2), 0, 0.06, 0); mesh(swd, new THREE.CylinderGeometry(0.018, 0.015, 0.11, 10), W(0xe0242c, 0.4), 0, 0.17, 0);
  // electrical panel (щиток) right of the door with a breaker lever
  mesh(scene, new THREE.BoxGeometry(0.5, 0.62, 0.1), W(0x9aa0a8, 0.4), BOX[0], BOX[1], BOX[2]);
  mesh(scene, new THREE.BoxGeometry(0.44, 0.56, 0.02), W(0x3a3e46, 0.45), BOX[0], BOX[1], BOX[2] + 0.06);
  for (let i = 0; i < 4; i++) mesh(scene, new THREE.BoxGeometry(0.07, 0.14, 0.04), W(0xf2f2ee, 0.4), BOX[0] - 0.15 + i * 0.1, BOX[1], BOX[2] + 0.08);
  const lever = mesh(scene, new THREE.BoxGeometry(0.06, 0.13, 0.05), W(0xd21e34, 0.4), 0, 0, 0); lever.geometry.translate(0, 0.065, 0); lever.position.set(BOX[0] + 0.05, BOX[1], BOX[2] + 0.11);
  const zap = mesh(scene, new THREE.PlaneGeometry(0.06, 0.06), glow(0xffe45c), BOX[0] + 0.15, BOX[1] + 0.22, BOX[2] + 0.07, false);
  // furniture: sofa, TV, shelf, plant, ring light on a tripod
  const sof = W(0x5a6ab8, 0.85); mesh(scene, new THREE.BoxGeometry(1.9, 0.42, 0.8), sof, -2.2, 0.21, 0.3).rotation.y = Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(0.22, 0.9, 1.9), sof, -2.95, 0.45, 0.3); for (const z of [-0.65, 1.25]) mesh(scene, new THREE.BoxGeometry(0.8, 0.6, 0.2), sof, -2.6, 0.3, z);
  mesh(scene, new THREE.BoxGeometry(1.3, 0.5, 0.4), W(0x6a4a30, 0.6), 0.25, 0.25, -2.05); const tv = mesh(scene, new THREE.BoxGeometry(1.0, 0.6, 0.05), W(0x111114, 0.3), 0.25, 0.85, -2.1);
  const tvS = mesh(scene, new THREE.PlaneGeometry(0.92, 0.52), glow(0x3a6ab0), 0.25, 0.85, -2.07, false);
  mesh(scene, new THREE.BoxGeometry(0.9, 1.8, 0.35), W(0x8a5a30, 0.7), -2.6, 0.9, -2.05);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) mesh(scene, new THREE.BoxGeometry(0.06, 0.26, 0.22), W([0xd21e34, 0xf2c14e, 0x5ed5c6, 0x2f5fa8, 0x8fd06a, 0xb79aea][(r + k) % 6]), -2.92 + k * 0.1, 0.22 + r * 0.42, -2.02);
  mesh(scene, new THREE.CylinderGeometry(0.12, 0.1, 0.26, 12), W(0xb86a3a), 1.2, 0.13, -1.95); mesh(scene, new THREE.SphereGeometry(0.28, 12, 8), W(0x4a8a3a), 1.2, 0.5, -1.95);
  const tri = new THREE.Group(); tri.position.set(-2.1, 0, -0.6); scene.add(tri);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const l = mesh(tri, new THREE.CylinderGeometry(0.012, 0.012, 1.0, 6), W(0x1a1a1a), Math.cos(a) * 0.1, 0.48, Math.sin(a) * 0.1); l.rotation.set(Math.sin(a) * 0.18, 0, -Math.cos(a) * 0.18); }
  mesh(tri, new THREE.CylinderGeometry(0.015, 0.015, 0.4, 6), W(0x1a1a1a), 0, 1.15, 0);
  const ring = mesh(tri, new THREE.TorusGeometry(0.22, 0.028, 12, 48), glow(0xe8e0d4), 0, 1.4, 0, false); ring.rotation.y = 1.2;
  mesh(tri, new THREE.BoxGeometry(0.07, 0.14, 0.01), W(0x1a1a1a), 0, 1.4, 0.01).rotation.y = 0.5;
  // wall clock + picture
  mesh(scene, new THREE.CylinderGeometry(0.16, 0.16, 0.02, 24), W(0xffffff), -0.9, 2.3, -2.24).rotation.x = Math.PI / 2;
  const picT = canvasTex(128, 96, (g, w, h) => { g.fillStyle = "#8fc8ee"; g.fillRect(0, 0, w, h); g.fillStyle = "#4a9a4a"; g.beginPath(); g.moveTo(0, h); g.lineTo(40, 40); g.lineTo(80, h); g.fill(); g.fillStyle = "#f2c14e"; g.beginPath(); g.arc(100, 24, 12, 0, 7); g.fill(); });
  mesh(scene, new THREE.BoxGeometry(0.7, 0.52, 0.03), W(0x6a4a30), 0.25, 1.85, -2.25); mesh(scene, new THREE.PlaneGeometry(0.62, 0.44), new THREE.MeshBasicMaterial({ map: picT }), 0.25, 1.85, -2.23, false);
  // sparks
  const sc = document.createElement("canvas"); sc.width = sc.height = 64; const sg = sc.getContext("2d"); const sr = sg.createRadialGradient(32, 32, 0, 32, 32, 32); sr.addColorStop(0, "rgba(255,255,230,1)"); sr.addColorStop(0.35, "rgba(255,220,80,0.9)"); sr.addColorStop(1, "rgba(255,160,0,0)"); sg.fillStyle = sr; sg.fillRect(0, 0, 64, 64);
  const sparkT = new THREE.CanvasTexture(sc); const sparks = Array.from({ length: 26 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkT, transparent: true, depthWrite: false })); scene.add(s); return s; });
  const sparkL = new THREE.PointLight(0xbfe0ff, 0, 4, 1.4); sparkL.position.set(SOCK[0], SOCK[1] + 0.1, SOCK[2] + 0.3); scene.add(sparkL);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8a6a50, 0.45); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0dc, 1.0); key.position.set(-3, 4, 4); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -5, right: 5, top: 4, bottom: -2, near: 0.5, far: 16 }); scene.add(key);
  return { scene, update: (P) => { const T = P.time || 0, sp = P.spark || 0, br = P.breaker || 0, fl = P.flick || 0;
    const fr = Math.floor(T * 30), on = br > 0.5 ? 0 : fl > 0 ? (((fr * 7919) % 5) < 2 ? 0.15 : 1) : 1;
    lampL.intensity = 2.2 * on; bulb.material.color.setHex(on > 0.5 ? 0xfff2c0 : 0x555044); landL.intensity = 1.2 * (br > 0.5 ? 0 : fl > 0 ? ((((fr + 2) * 104729) % 5) < 2 ? 0.1 : 1) : 1); landB.material.color.setHex(landL.intensity > 0.5 ? 0xfff0b0 : 0x555044);
    tvS.material.color.setHex(br > 0.5 ? 0x111114 : on > 0.5 ? 0x3a6ab0 : 0x1a2a40); ring.material.color.setHex(br > 0.5 ? 0x555555 : 0xe8e0d4);
    key.intensity = br > 0.5 ? 0.55 : 1.0 * (0.75 + 0.25 * on); hemi.intensity = br > 0.5 ? 0.3 : 0.45;
    lever.rotation.x = br * 2.6; zap.visible = br < 0.5;
    const sd = P.swd || 0; swd.visible = sd > 0.01; swd.position.set(SOCK[0] + 0.03, SOCK[1] + 0.02, SOCK[2] + 0.03 + (1 - sd) * 0.25); swd.rotation.set(Math.PI / 2 - 0.25, 0, 0.15);
    sparkL.intensity = sp * (((fr * 31) % 3) ? 4 : 1);
    sparks.forEach((s, k) => { if (sp < 0.02) { s.visible = false; return; } s.visible = true; const u = (T * 2.5 + k * 0.137) % 1, a = k * 2.399; s.position.set(SOCK[0] + Math.cos(a) * u * 0.45, SOCK[1] + Math.sin(a) * u * 0.35 + 0.05 - u * u * 0.3, SOCK[2] + 0.05 + u * 0.3); const sz = (0.09 - u * 0.06) * sp; s.scale.set(sz, sz, 1); s.material.opacity = 1 - u; });
  } };
}
const BUILD = { flat: buildFlat };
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
