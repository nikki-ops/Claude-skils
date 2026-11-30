// Three.js set for «Мимы»: city intersection. P: camera + light (0 red, 1 green), c1/c2/c3 = [x, z, yaw] cars (omit = hidden), crowd flag unused (2D)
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
function car(col) { const g = new THREE.Group(); const body = W(col, 0.35);
  mesh(g, new THREE.BoxGeometry(4.0, 0.7, 1.8), body, 0, 0.6, 0); mesh(g, new THREE.BoxGeometry(2.1, 0.62, 1.6), body, -0.2, 1.26, 0);
  const gl = new THREE.MeshStandardMaterial({ color: 0x9fc8e8, roughness: 0.05, metalness: 0.3 });
  mesh(g, new THREE.BoxGeometry(2.0, 0.5, 1.62), gl, -0.2, 1.27, 0, false); mesh(g, new THREE.BoxGeometry(0.06, 0.5, 1.5), gl, 0.86, 1.25, 0, false).rotation.z = -0.4;
  for (const [x, z] of [[-1.3, 0.85], [1.3, 0.85], [-1.3, -0.85], [1.3, -0.85]]) { const w = mesh(g, new THREE.CylinderGeometry(0.36, 0.36, 0.26, 18), W(0x1a1a1a, 0.9), x, 0.36, z); w.rotation.x = Math.PI / 2; mesh(g, new THREE.CylinderGeometry(0.18, 0.18, 0.28, 12), W(0xcccccc, 0.3), x, 0.36, z).rotation.x = Math.PI / 2; }
  for (const z of [-0.6, 0.6]) { mesh(g, new THREE.BoxGeometry(0.05, 0.16, 0.3), glow(0xfff4c0), 2.0, 0.72, z, false); mesh(g, new THREE.BoxGeometry(0.05, 0.14, 0.3), glow(0xd21e34), -2.0, 0.72, z, false); }
  mesh(g, new THREE.BoxGeometry(0.1, 0.18, 1.7), W(0xbbbbbb, 0.3), 2.02, 0.42, 0); mesh(g, new THREE.BoxGeometry(0.1, 0.18, 1.7), W(0xbbbbbb, 0.3), -2.02, 0.42, 0);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; }

function buildStreet() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8fd0f4); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.12, 0.92];
  scene.fog = new THREE.Fog(0xbfe2f6, 30, 90);
  const asph = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#4a4a52"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 6000, "0,0,0"); speck(g, w, h, 0.12, 3000, "255,255,255"); }, [20, 4]);
  const road = mesh(scene, new THREE.PlaneGeometry(120, 9), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 }), 0, 0.001, -0.5); road.rotation.x = -Math.PI / 2;
  const cross = mesh(scene, new THREE.PlaneGeometry(9, 120), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 }), 0, 0.0005, -0.5); cross.rotation.x = -Math.PI / 2; // side street
  // zebra on the main road (x -2.4..-0.4) + lane dashes
  for (let i = 0; i < 9; i++) { const s = mesh(scene, new THREE.PlaneGeometry(1.8, 0.5), W(0xf4f4f0, 0.6), 7.0, 0.004, -4.3 + i * 0.95, false); s.rotation.x = -Math.PI / 2; }
  for (let i = -12; i < 12; i++) { if (Math.abs(i * 5) < 6) continue; const d = mesh(scene, new THREE.PlaneGeometry(2.4, 0.14), W(0xf2c14e, 0.6), i * 5, 0.004, -0.5, false); d.rotation.x = -Math.PI / 2; }
  // sidewalks (raised) on both sides, leaving the side street open
  const sw = W(0xcfc6b4, 0.85);
  for (const [x, w] of [[-34.5, 60], [34.5, 60]]) { mesh(scene, new THREE.BoxGeometry(w, 0.18, 6), sw, x, 0.09, 7.0); mesh(scene, new THREE.BoxGeometry(w, 0.18, 6), sw, x, 0.09, -7.0); }
  for (const x of [-34.5, 34.5]) for (const z of [4.05, -4.05]) mesh(scene, new THREE.BoxGeometry(60, 0.2, 0.15), W(0xe8e2d4, 0.6), x, 0.1, z);
  // buildings: colourful facades with windows + balconies, behind the far sidewalk
  const cols = ["#F2B23A", "#E86A7A", "#5ED5C6", "#B79AEA", "#8FD06A", "#F29A5A", "#6AB8EE", "#F4E2B8"];
  const facade = (c) => canvasTex(256, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); speck(g, w, h, 0.08, 1500); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { g.fillStyle = "#2a3a52"; g.fillRect(28 + k * 80, 30 + r * 80, 44, 54); g.fillStyle = "#ffffff"; g.fillRect(26 + k * 80, 84 + r * 80, 48, 6); g.fillStyle = "#7a5030"; g.fillRect(20 + k * 80, 26 + r * 80, 8, 62); g.fillRect(72 + k * 80, 26 + r * 80, 8, 62); } });
  let x = -40; let i = 0; while (x < 40) { const w = 6 + (i % 3) * 1.5, h = 7 + ((i * 7) % 4) * 1.6; if (Math.abs(x + w / 2) < 5) { x += w + 0.01; i++; continue; }
    const b = mesh(scene, new THREE.BoxGeometry(w, h, 5), new THREE.MeshStandardMaterial({ map: facade(cols[i % cols.length]), roughness: 0.9 }), x + w / 2, h / 2, -12.5); b.material.map.repeat.set(w / 6, h / 7);
    mesh(scene, new THREE.BoxGeometry(w + 0.3, 0.3, 5.3), W(0xf4f0e8), x + w / 2, h + 0.15, -12.5);
    for (let k = 0; k < Math.floor(w / 3); k++) { mesh(scene, new THREE.BoxGeometry(1.6, 0.12, 0.7), W(0xf4f0e8), x + 1.4 + k * 2.6, 3.4, -9.7); for (let r = 0; r < 5; r++) mesh(scene, new THREE.BoxGeometry(0.05, 0.6, 0.05), W(0x2a2a2a), x + 0.7 + k * 2.6 + r * 0.35, 3.75, -9.38); }
    const aw = mesh(scene, new THREE.BoxGeometry(w * 0.8, 0.08, 1.2), W(["#D21E34", "#2F5FA8", "#3FA860"][i % 3] === "#D21E34" ? 0xd21e34 : i % 3 === 1 ? 0x2f5fa8 : 0x3fa860, 0.7), x + w / 2, 2.7, -9.5); aw.rotation.x = 0.35;
    x += w + 0.01; i++; }
  // buildings on the near side far left/right (seen in reverse shots)
  for (const [bx, c] of [[-14, "#6AB8EE"], [14, "#F2B23A"], [-24, "#E86A7A"], [24, "#8FD06A"]]) { const b = mesh(scene, new THREE.BoxGeometry(8, 9, 5), new THREE.MeshStandardMaterial({ map: facade(c), roughness: 0.9 }), bx, 4.5, 12.5); b.material.map.repeat.set(8 / 6, 9 / 7); }
  // trees (palms) + benches + lamps
  for (const [tx, tz] of [[-18, 6.2], [18, 6.2], [-26, 6.2], [26, 6.2], [-10, -6.2], [10, -6.2], [-18, -6.2], [18, -6.2], [-26, -6.2], [26, -6.2]]) { mesh(scene, new THREE.CylinderGeometry(0.15, 0.22, 4.2, 8), W(0x8a6a40), tx, 2.1, tz); for (let k = 0; k < 7; k++) { const l = mesh(scene, new THREE.ConeGeometry(0.35, 2.4, 6), W(0x3f9a4a, 0.7), tx + Math.cos(k * 0.9) * 0.9, 4.1, tz + Math.sin(k * 0.9) * 0.9); l.rotation.set(Math.sin(k * 0.9) * 1.3, 0, -Math.cos(k * 0.9) * 1.3); } }
  for (const [lx, lz] of [[-12, 4.6], [16, 4.6], [-22, 4.6], [24, 4.6], [-6, -4.6], [6, -4.6], [-22, -4.6], [22, -4.6]]) { mesh(scene, new THREE.CylinderGeometry(0.07, 0.09, 5, 8), W(0x2a2a2e, 0.4), lx, 2.5, lz); mesh(scene, new THREE.BoxGeometry(0.9, 0.12, 0.3), W(0x2a2a2e, 0.4), lx, 5.0, lz + (lz > 0 ? -0.35 : 0.35)); }
  // traffic lights at the zebra (both sides), state from P.light
  const lights = [];
  for (const [lx, lz, ry] of [[4.4, 4.6, 0], [8.4, -4.6, Math.PI]]) { const g = new THREE.Group(); g.position.set(lx, 0, lz); g.rotation.y = ry; scene.add(g);
    mesh(g, new THREE.CylinderGeometry(0.08, 0.1, 3.2, 8), W(0x2a2a2e, 0.4), 0, 1.6, 0); mesh(g, new THREE.BoxGeometry(0.42, 1.2, 0.36), W(0x222226, 0.5), 0, 3.6, 0);
    const r = mesh(g, new THREE.SphereGeometry(0.13, 14, 10), glow(0xff2a2a), 0, 3.95, 0.19, false), y = mesh(g, new THREE.SphereGeometry(0.13, 14, 10), glow(0x4a3a10), 0, 3.6, 0.19, false), gr = mesh(g, new THREE.SphereGeometry(0.13, 14, 10), glow(0x103a1a), 0, 3.25, 0.19, false); lights.push([r, gr]); }
  // police booth (old traffic police kiosk) on the near sidewalk
  mesh(scene, new THREE.BoxGeometry(1.4, 2.3, 1.4), W(0x2f5fa8, 0.5), -4.5, 1.33, 6.5); mesh(scene, new THREE.BoxGeometry(1.6, 0.15, 1.6), W(0xf4f4f0), -4.5, 2.55, 6.5);
  mesh(scene, new THREE.BoxGeometry(1.0, 0.7, 0.05), W(0x9fc8e8, 0.05), -4.5, 1.7, 5.79, false);
  // cars
  const cars = [car(0xd21e34), car(0xf2c14e), car(0x2f8a4a)]; cars.forEach((c) => scene.add(c));
  scene.add(new THREE.HemisphereLight(0xdff2ff, 0x9a8a70, 0.7));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.0); sun.position.set(-12, 20, 10); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 20, bottom: -14, near: 1, far: 70 }); scene.add(sun);
  return { scene, update: (P) => { const L = P.light || 0;
    lights.forEach(([r, g]) => { r.material.color.setHex(L < 0.5 ? 0xff2a2a : 0x4a1010); g.material.color.setHex(L < 0.5 ? 0x103a1a : 0x2aff6a); });
    [P.c1, P.c2, P.c3].forEach((c, k) => { cars[k].visible = !!c; if (c) { cars[k].position.set(c[0], 0, c[1]); cars[k].rotation.y = c[2] || 0; } });
  } };
}
const BUILD = { street: buildStreet };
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
