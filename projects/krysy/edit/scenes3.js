// Three.js set for «Хвосты крыс»: old colonial street (x≈0) + rat farm outside the town (x≈60). P: cages (0 closed .. 1 open)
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
function buildTown() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf4d8a0); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.12, 0.92];
  scene.fog = new THREE.Fog(0xf2dcb0, 30, 90);
  const cob = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#8a7a64"; g.fillRect(0, 0, w, h); for (let r = 0; r < 12; r++) for (let c = 0; c < 10; c++) { g.fillStyle = ["#a8987e", "#9a8a72", "#b4a488"][(r * 7 + c) % 3]; g.beginPath(); g.ellipse(c * 26 + (r % 2) * 13 + 12, r * 22 + 11, 11, 9, 0, 0, 7); g.fill(); } }, [24, 4]);
  mesh(scene, new THREE.PlaneGeometry(120, 9), new THREE.MeshStandardMaterial({ map: cob, roughness: 0.95 }), 0, 0.001, -0.5).rotation.x = -Math.PI / 2;
  const sw = W(0xd8c8a8, 0.9); for (const z of [7, -7]) mesh(scene, new THREE.BoxGeometry(120, 0.18, 6), sw, 0, 0.09, z);
  for (const z of [4.05, -4.05]) mesh(scene, new THREE.BoxGeometry(120, 0.2, 0.15), W(0xb8a888, 0.7), 0, 0.1, z);
  // colonial facades: ochre/pastel, green shutters, balconies with railings, tiled roofs
  const cols = ["#F2C46A", "#E8A86A", "#F4E2B8", "#E89A8A", "#D8C88A", "#F2D48A"];
  const fac = (c) => canvasTex(256, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); speck(g, w, h, 0.1, 2500); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { const x = 30 + k * 80, y = 26 + r * 82; g.fillStyle = "#3a2a20"; g.fillRect(x, y, 40, 58); g.fillStyle = "#3f8a5a"; g.fillRect(x - 14, y, 13, 58); g.fillRect(x + 41, y, 13, 58); g.fillStyle = "rgba(0,0,0,0.25)"; for (let s = 0; s < 6; s++) { g.fillRect(x - 14, y + s * 10, 13, 2); g.fillRect(x + 41, y + s * 10, 13, 2); } g.fillStyle = "#fff4e0"; g.fillRect(x - 6, y - 8, 52, 6); } });
  let x = -40, i = 0; while (x < 40) { const w = 6 + (i % 3) * 1.2, h = 7.5 + (i % 2) * 1.5;
    const b = mesh(scene, new THREE.BoxGeometry(w, h, 5), new THREE.MeshStandardMaterial({ map: fac(cols[i % cols.length]), roughness: 0.9 }), x + w / 2, h / 2, -12.5); b.material.map.repeat.set(w / 6, h / 7.5);
    const roof = mesh(scene, new THREE.CylinderGeometry(0.01, 3.6, 2.0, 4, 1), W(0xb8503a, 0.8), x + w / 2, h + 1.0, -12.5); roof.rotation.y = Math.PI / 4; roof.scale.set(w / 5, 1, 1);
    for (let k = 0; k < Math.floor(w / 2.6); k++) { mesh(scene, new THREE.BoxGeometry(1.8, 0.12, 0.8), W(0xf4ead8), x + 1.4 + k * 2.6, 3.5, -9.6); for (let r = 0; r < 7; r++) mesh(scene, new THREE.BoxGeometry(0.04, 0.6, 0.04), W(0x2a2a2a), x + 0.55 + k * 2.6 + r * 0.28, 3.85, -9.25); mesh(scene, new THREE.BoxGeometry(1.8, 0.05, 0.05), W(0x2a2a2a), x + 1.4 + k * 2.6, 4.15, -9.25); }
    const aw = mesh(scene, new THREE.BoxGeometry(w * 0.8, 0.06, 1.3), W([0xd8303c, 0x3f8a5a, 0xe8b23a][i % 3], 0.8), x + w / 2, 2.6, -9.5); aw.rotation.x = 0.35;
    x += w + 0.01; i++; }
  for (const [bx, c] of [[-12, "#F2C46A"], [12, "#E8A86A"], [-22, "#F4E2B8"], [22, "#E89A8A"]]) { const b = mesh(scene, new THREE.BoxGeometry(8, 9, 5), new THREE.MeshStandardMaterial({ map: fac(c), roughness: 0.9 }), bx, 4.5, 12.5); b.material.map.repeat.set(8 / 6, 9 / 7.5); }
  // shop signs in French
  [["BOULANGERIE", -16], ["PHARMACIE", -6], ["CAFÉ", 6], ["HÔTEL", 16]].forEach(([t, x]) => mesh(scene, new THREE.PlaneGeometry(3.2, 0.6), new THREE.MeshBasicMaterial({ map: textTex([t], 256, 48, "#f4ead8", "#3a2a20", 30) }), x, 2.2, -9.94, false));
  // trees, gas lamps, sewer grates, crates, barrels, rickshaw
  for (const [tx, tz] of [[-18, -6.4], [-8, -6.4], [10, -6.4], [20, -6.4], [-14, 6.4], [14, 6.4]]) { mesh(scene, new THREE.CylinderGeometry(0.18, 0.26, 3.6, 8), W(0x6a4a30), tx, 1.8, tz); for (let k = 0; k < 5; k++) mesh(scene, new THREE.SphereGeometry(1.0 + (k % 2) * 0.3, 10, 8), W(0x4a8a3a, 0.8), tx + Math.cos(k * 1.3) * 0.8, 4.0 + (k % 3) * 0.4, tz + Math.sin(k * 1.3) * 0.8); }
  for (const lx of [-11, -2, 7, 17]) for (const lz of [-4.6, 4.6]) { mesh(scene, new THREE.CylinderGeometry(0.06, 0.09, 3.6, 8), W(0x2a2a2e, 0.4), lx, 1.8, lz); mesh(scene, new THREE.BoxGeometry(0.32, 0.45, 0.32), glow(0xffe8a0, 0.9), lx, 3.8, lz, false); mesh(scene, new THREE.ConeGeometry(0.3, 0.25, 4), W(0x2a2a2e), lx, 4.15, lz).rotation.y = Math.PI / 4; }
  for (const [gx, gz] of [[2, 3.6], [-6, -3.5], [9, 3.6]]) { const g2 = mesh(scene, new THREE.BoxGeometry(1.0, 0.02, 0.5), W(0x2a2a2a, 0.5), gx, 0.012, gz, false); for (let k = 0; k < 6; k++) mesh(scene, new THREE.BoxGeometry(0.04, 0.025, 0.46), W(0x111111), gx - 0.4 + k * 0.16, 0.02, gz, false); }
  for (const [cx, cz] of [[12, 5.3], [12.7, 5.7], [5, -5.4], [-9, 5.4]]) mesh(scene, new THREE.BoxGeometry(0.7, 0.6, 0.7), W(0xb8864a, 0.8), cx, 0.48, cz);
  for (const [cx, cz] of [[13.4, 5.4], [6, -5.6]]) mesh(scene, new THREE.CylinderGeometry(0.35, 0.38, 0.9, 14), W(0x7a5030, 0.7), cx, 0.63, cz);
  const rk = new THREE.Group(); rk.position.set(-15, 0.18, 6.2); rk.rotation.y = 0.4; scene.add(rk); mesh(rk, new THREE.BoxGeometry(1.2, 0.6, 0.9), W(0xd8303c, 0.5), 0, 0.9, 0); mesh(rk, new THREE.BoxGeometry(1.1, 0.7, 0.9), W(0x2a2a2a, 0.6), -0.2, 1.5, 0);
  for (const z of [-0.5, 0.5]) mesh(rk, new THREE.TorusGeometry(0.45, 0.04, 6, 20), W(0x2a2a2a), 0, 0.45, z); for (const z of [-0.3, 0.3]) mesh(rk, new THREE.CylinderGeometry(0.03, 0.03, 1.6, 6), W(0x8a5a30), 1.2, 0.6, z).rotation.z = 1.2;
  // tail collection booth on the near sidewalk: table + sign + scales
  mesh(scene, new THREE.BoxGeometry(2.4, 0.08, 1.0), W(0x8a5a30, 0.6), -4.5, 0.95, 6.3); for (const dx of [-1.1, 1.1]) mesh(scene, new THREE.BoxGeometry(0.08, 0.86, 0.9), W(0x6a4428), -4.5 + dx, 0.6, 6.3);
  mesh(scene, new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshBasicMaterial({ map: textTex(["ХВОСТЫ · 1¢"], 320, 80, "#1e1418", "#f4ead8", 44) }), -4.5, 2.2, 6.75, false).rotation.y = Math.PI;
  for (const dx of [-1.15, 1.15]) mesh(scene, new THREE.CylinderGeometry(0.04, 0.04, 1.3, 6), W(0x6a4428), -4.5 + dx, 1.6, 6.8);
  mesh(scene, new THREE.CylinderGeometry(0.25, 0.25, 0.05, 16), new THREE.MeshStandardMaterial({ color: 0xc8a040, metalness: 0.9, roughness: 0.3 }), -3.8, 1.2, 6.2); mesh(scene, new THREE.CylinderGeometry(0.03, 0.03, 0.25, 6), W(0x8a7a40), -3.8, 1.07, 6.2);
  // governor's balcony with flag (centre of the far side)
  mesh(scene, new THREE.BoxGeometry(3.4, 0.15, 1.4), W(0xf4ead8), 0.5, 3.4, -9.3); for (const sx of [-1.15, 2.15]) mesh(scene, new THREE.BoxGeometry(0.06, 0.8, 1.3), W(0xf4ead8), sx, 3.85, -9.3);
 mesh(scene, new THREE.CylinderGeometry(0.03, 0.03, 2.4, 6), W(0xdddddd), 2.0, 5.2, -9.7);
  const fl = mesh(scene, new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, map: canvasTex(96, 64, (g) => { g.fillStyle = "#2f5fa8"; g.fillRect(0, 0, 32, 64); g.fillStyle = "#ffffff"; g.fillRect(32, 0, 32, 64); g.fillStyle = "#d21e34"; g.fillRect(64, 0, 32, 64); }) }), 2.62, 5.95, -9.7, false);
  // ---------- rat farm outside the town (x≈60) ----------
  const F0 = 60; const grass = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#7aa84a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 5000, "40,80,20"); }, [10, 10]);
  mesh(scene, new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 }), F0, 0.02, 0).rotation.x = -Math.PI / 2;
  const barnT = canvasTex(128, 128, (g, w, h) => { g.fillStyle = "#a84a3a"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(0,0,0,0.25)"; for (let x2 = 0; x2 < w; x2 += 16) g.fillRect(x2, 0, 2, h); });
  mesh(scene, new THREE.BoxGeometry(6, 3.5, 4), new THREE.MeshStandardMaterial({ map: barnT, roughness: 0.9 }), F0 + 1, 1.75, -6); const br = mesh(scene, new THREE.CylinderGeometry(0.01, 4.4, 2.2, 4), W(0x5a3a2a, 0.8), F0 + 1, 4.6, -6); br.rotation.y = Math.PI / 4; br.scale.set(1.0, 1, 0.68);
  mesh(scene, new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshBasicMaterial({ map: textTex(["ФЕРМА"], 256, 48, "#f4ead8", "#3a2a20", 34) }), F0 + 1, 3.0, -3.98, false);
  for (let k = 0; k < 16; k++) { const fx = F0 - 9 + k * 1.2; mesh(scene, new THREE.BoxGeometry(0.1, 1.0, 0.1), W(0x8a6a40), fx, 0.5, 2.5); } mesh(scene, new THREE.BoxGeometry(19, 0.08, 0.06), W(0x8a6a40), F0, 0.8, 2.5); mesh(scene, new THREE.BoxGeometry(19, 0.08, 0.06), W(0x8a6a40), F0, 0.45, 2.5);
  const doors = [];
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const cx = F0 - 3.6 + k * 1.6, cz = -1.6 + r * 1.4, cy = 0.35;
    const g2 = new THREE.Group(); g2.position.set(cx, cy, cz); scene.add(g2); const bar = W(0x8a8a90, 0.4); mesh(g2, new THREE.BoxGeometry(1.24, 0.04, 0.84), bar, 0, 0.35, 0, false); for (let s2 = 0; s2 < 9; s2++) mesh(g2, new THREE.BoxGeometry(0.02, 0.7, 0.02), bar, -0.6 + s2 * 0.15, 0, -0.4, false); for (const sx of [-0.6, 0.6]) for (let s2 = 0; s2 < 6; s2++) mesh(g2, new THREE.BoxGeometry(0.02, 0.7, 0.02), bar, sx, 0, -0.4 + s2 * 0.16, false);
    mesh(g2, new THREE.BoxGeometry(1.2, 0.04, 0.8), W(0x6a4428), 0, -0.35, 0); for (let s = 0; s < 4; s++) mesh(g2, new THREE.BoxGeometry(0.02, 0.7, 0.02), W(0x8a8a90, 0.4), 0.15 + s * 0.15, 0, 0.4, false);
    const d = new THREE.Group(); d.position.set(-0.6, 0.35, 0.41); g2.add(d); for (let s = 0; s < 4; s++) mesh(d, new THREE.BoxGeometry(0.02, 0.7, 0.02), W(0x8a8a90, 0.4), 0.075 + s * 0.15, -0.35, 0, false); mesh(d, new THREE.BoxGeometry(0.62, 0.03, 0.02), W(0x8a8a90, 0.4), 0.3, -0.02, 0, false); doors.push(d); }
  scene.add(new THREE.HemisphereLight(0xfff2dc, 0x9a8a70, 0.75));
  const sun = new THREE.DirectionalLight(0xffe8c0, 2.0); sun.position.set(-12, 20, 10); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -25, right: 75, top: 20, bottom: -14, near: 1, far: 90 }); scene.add(sun);
  return { scene, update: (P) => { const T = P.time || 0; fl.rotation.y = Math.sin(T * 3) * 0.25; doors.forEach((d) => (d.rotation.x = -(P.cages || 0) * 1.6)); } };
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
