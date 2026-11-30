// Three.js set for «Choking» (Loophole Lab #1): American diner. P: camera + splash (0..1 coffee splash at the sheriff's mug), neon (0..1 sign flicker off)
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
export const MUG = [2.05, 1.08, -2.15];
function textTex(txt, w, h, col, bg = null, font = 120) { return canvasTex(w, h, (g) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } g.font = `900 ${font}px Montserrat, Arial Black, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = col; g.shadowBlur = 18; g.fillStyle = col; g.fillText(txt, w / 2, h / 2); }); }

function buildDiner() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1a2a3a); scene.environment = envTex; scene.environmentIntensity = 0.4; scene.userData.bloom = [0.35, 0.82];
  const floorT = canvasTex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { g.fillStyle = (r + c) % 2 ? "#1E1E22" : "#F2EEE4"; g.fillRect(c * 32, r * 32, 32, 32); } speck(g, w, h, 0.06, 1200); }, [10, 10]);
  mesh(scene, new THREE.PlaneGeometry(16, 16), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.35 })).rotation.x = -Math.PI / 2;
  // back wall: teal lower, cream upper with chrome strip
  mesh(scene, new THREE.BoxGeometry(12, 1.2, 0.1), W(0x3fb8b0, 0.5), 0.5, 0.6, -3.0); mesh(scene, new THREE.BoxGeometry(12, 2.2, 0.1), W(0xf4ead2, 0.85), 0.5, 2.3, -3.0);
  mesh(scene, new THREE.BoxGeometry(12, 0.06, 0.04), new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 1, roughness: 0.2 }), 0.5, 1.2, -2.94);
  // left wall with windows + booths
  mesh(scene, new THREE.BoxGeometry(0.1, 1.0, 9), W(0x3fb8b0, 0.5), -3.2, 0.5, 0.5); mesh(scene, new THREE.BoxGeometry(0.1, 0.6, 9), W(0xf4ead2), -3.2, 2.9, 0.5);
  const winT = canvasTex(128, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#ffb070"); gr.addColorStop(0.6, "#ffd9a0"); gr.addColorStop(1, "#8a9ab0"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#3a4250"; g.fillRect(0, h * 0.78, w, h * 0.22); g.fillStyle = "#e8c050"; g.fillRect(w * 0.6, h * 0.62, 24, 14); });
  for (const z of [-1.4, 0.6, 2.6]) { mesh(scene, new THREE.PlaneGeometry(1.7, 1.55), new THREE.MeshBasicMaterial({ map: winT }), -3.14, 1.78, z, false).rotation.y = Math.PI / 2; mesh(scene, new THREE.BoxGeometry(0.08, 1.6, 0.08), W(0xdddddd, 0.3), -3.12, 1.78, z + 0.88); }
  const red = W(0xd8303c, 0.45);
  for (const z of [-0.9, 1.1]) { mesh(scene, new THREE.BoxGeometry(0.9, 0.12, 1.3), W(0xf2f2ee, 0.3), -2.55, 0.75, z + 0.4); mesh(scene, new THREE.CylinderGeometry(0.05, 0.05, 0.7, 8), W(0xbbbbbb, 0.2), -2.55, 0.37, z + 0.4);
    for (const dz of [-0.45, 1.25]) { mesh(scene, new THREE.BoxGeometry(0.9, 0.45, 0.4), red, -2.55, 0.23, z + dz); mesh(scene, new THREE.BoxGeometry(0.9, 0.7, 0.14), red, -2.55, 0.8, z + dz + (dz < 0 ? -0.15 : 0.15)); } }
  // counter along the back with chrome trim + stools
  mesh(scene, new THREE.BoxGeometry(5.0, 1.0, 0.6), W(0xd8303c, 0.4), 0.9, 0.5, -2.3); mesh(scene, new THREE.BoxGeometry(5.1, 0.06, 0.75), W(0xf2f2ee, 0.25), 0.9, 1.03, -2.3);
  mesh(scene, new THREE.BoxGeometry(5.0, 0.05, 0.02), new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 1, roughness: 0.2 }), 0.9, 0.75, -1.99);
  for (let i = 0; i < 7; i++) { const x = -1.2 + i * 0.7; mesh(scene, new THREE.CylinderGeometry(0.04, 0.06, 0.7, 10), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.25 }), x, 0.35, -1.75); mesh(scene, new THREE.CylinderGeometry(0.2, 0.2, 0.09, 20), red, x, 0.74, -1.75); }
  // back bar: shelves, pie case, coffee machine, menu board, neon sign
  mesh(scene, new THREE.BoxGeometry(5.2, 0.04, 0.3), W(0x8a5a30), 0.9, 1.75, -2.88);
  for (let i = 0; i < 14; i++) mesh(scene, new THREE.CylinderGeometry(0.05, 0.05, 0.18, 10), W([0xf2c14e, 0xd21e34, 0x5ed5c6, 0xffffff][i % 4], 0.3), -1.3 + i * 0.33, 1.86, -2.85);
  const pie = mesh(scene, new THREE.BoxGeometry(0.6, 0.35, 0.4), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.35, roughness: 0.05 }), -0.5, 1.24, -2.35);
  for (let i = 0; i < 2; i++) mesh(scene, new THREE.CylinderGeometry(0.12, 0.12, 0.06, 16), W(0xe0a050), -0.62 + i * 0.25, 1.1, -2.35);
  mesh(scene, new THREE.BoxGeometry(0.45, 0.55, 0.35), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.3 }), 2.9, 1.33, -2.45);
  const menuT = canvasTex(512, 256, (g, w, h) => { g.fillStyle = "#1e1e22"; g.fillRect(0, 0, w, h); g.fillStyle = "#f2c14e"; g.font = "900 44px Arial Black, sans-serif"; g.fillText("MENU", 30, 55); g.fillStyle = "#ffffff"; g.font = "700 28px Arial, sans-serif"; ["BURGER ......... $6", "TRIPLE MONSTER .. $19", "PIE ............ $4", "COFFEE ......... $1"].forEach((s, i) => g.fillText(s, 30, 105 + i * 40)); });
  mesh(scene, new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshBasicMaterial({ map: menuT }), 2.6, 2.4, -2.94, false);
  const neon = mesh(scene, new THREE.PlaneGeometry(2.2, 0.62), new THREE.MeshBasicMaterial({ map: textTex("DINER", 512, 144, "#ff5aa8", null, 128), transparent: true, depthWrite: false }), -0.2, 2.55, -2.93, false);
  const neonL = new THREE.PointLight(0xff5aa8, 1.2, 4, 1.6); neonL.position.set(-0.2, 2.5, -2.5); scene.add(neonL);
  // jukebox on the right
  mesh(scene, new THREE.BoxGeometry(0.7, 1.4, 0.5), W(0x8a4a2a, 0.5), 3.9, 0.7, -2.6); const jk = mesh(scene, new THREE.SphereGeometry(0.35, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), glow(0xffb03a), 3.9, 1.4, -2.6, false);
  for (let i = 0; i < 3; i++) mesh(scene, new THREE.BoxGeometry(0.5, 0.04, 0.02), glow([0xff5aa8, 0x5ed5c6, 0xf2c14e][i]), 3.9, 0.5 + i * 0.25, -2.34, false);
  // ceiling + pendant lamps
  mesh(scene, new THREE.PlaneGeometry(14, 10), W(0xf6f2ea), 0.5, 3.4, 1).rotation.x = Math.PI / 2;
  for (const x of [-1.2, 0.6, 2.4]) { mesh(scene, new THREE.CylinderGeometry(0.006, 0.006, 0.7, 6), W(0x111111), x, 3.05, -1.6); mesh(scene, new THREE.ConeGeometry(0.22, 0.2, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xd8303c, roughness: 0.4, side: THREE.DoubleSide }), x, 2.65, -1.6); mesh(scene, new THREE.SphereGeometry(0.06, 10, 8), glow(0xfff2c0), x, 2.56, -1.6, false);
    const l = new THREE.PointLight(0xffe2b0, 1.3, 5, 1.4); l.position.set(x, 2.5, -1.6); scene.add(l); }
  // sheriff's coffee mug on the counter + splash sprites
  mesh(scene, new THREE.CylinderGeometry(0.055, 0.05, 0.12, 16), W(0xffffff, 0.3), MUG[0], MUG[1], MUG[2]);
  mesh(scene, new THREE.CylinderGeometry(0.05, 0.05, 0.005, 16), W(0x4a2a1a, 0.1), MUG[0], MUG[1] + 0.056, MUG[2]);
  const sc = document.createElement("canvas"); sc.width = sc.height = 64; const sg = sc.getContext("2d"); const sr = sg.createRadialGradient(32, 32, 0, 32, 32, 32); sr.addColorStop(0, "rgba(90,50,25,1)"); sr.addColorStop(0.7, "rgba(110,64,32,0.9)"); sr.addColorStop(1, "rgba(110,64,32,0)"); sg.fillStyle = sr; sg.fillRect(0, 0, 64, 64);
  const dT = new THREE.CanvasTexture(sc); const drops = Array.from({ length: 18 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dT, transparent: true, depthWrite: false })); scene.add(s); return s; });
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a6a50, 0.5));
  const key = new THREE.DirectionalLight(0xfff0dc, 1.15); key.position.set(-4, 5, 4); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -2, near: 0.5, far: 18 }); scene.add(key);
  return { scene, update: (P) => { const T = P.time || 0, sp = P.splash || 0;
    neon.material.opacity = (P.neon || 0) > 0 && (Math.floor(T * 30) % 5 < 2) ? 0.25 : 1; jk.material.color.setHSL(0.08 + 0.04 * Math.sin(T * 3), 1, 0.6);
    drops.forEach((s, k) => { if (sp < 0.02 || sp > 0.99) { s.visible = false; return; } s.visible = true; const a = k * 2.399, u = sp, r = 0.05 + u * 0.35 * (0.5 + (k % 3) / 3); s.position.set(MUG[0] + Math.cos(a) * r, MUG[1] + 0.08 + Math.sin(u * Math.PI) * (0.25 + (k % 4) * 0.06) - u * 0.1, MUG[2] + Math.sin(a) * r * 0.6 + 0.05); const sz = 0.05 + 0.03 * (k % 3); s.scale.set(sz, sz, 1); s.material.opacity = 1 - u * 0.6; });
  } };
}
const BUILD = { diner: buildDiner };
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
