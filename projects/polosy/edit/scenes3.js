// «Шумовые полосы»: highway along x, right shoulder at z≈+2.6 with rumble grooves, ditch + pole beyond. P: night 0/1, car [x,z,yaw] (player car), shake 0..1, mill 0..1 (cutter running)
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
function car(col, kind = "sedan") { const g = new THREE.Group(); const body = new THREE.MeshStandardMaterial({ color: col, roughness: 0.25, metalness: 0.35 });
  const L = kind === "bus" ? 9 : 4.1, Wd = kind === "bus" ? 2.4 : 1.8;
  // side profile -> extruded body with bevel (rounded)
  const sh = new THREE.Shape(); if (kind === "bus") { sh.moveTo(-4.5, 0.35); sh.lineTo(4.4, 0.35); sh.lineTo(4.5, 2.9); sh.lineTo(-4.5, 2.9); sh.lineTo(-4.5, 0.35); }
  else { sh.moveTo(-2.05, 0.32); sh.lineTo(2.05, 0.32); sh.quadraticCurveTo(2.12, 0.62, 2.0, 0.86); sh.lineTo(0.95, 0.98); sh.quadraticCurveTo(0.55, 1.5, 0.1, 1.52); sh.lineTo(-1.0, 1.52); sh.quadraticCurveTo(-1.55, 1.48, -1.8, 1.0); sh.lineTo(-2.05, 0.95); sh.quadraticCurveTo(-2.15, 0.6, -2.05, 0.32); }
  const geo = new THREE.ExtrudeGeometry(sh, { depth: Wd - 0.2, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 4, curveSegments: 16 }); geo.translate(0, 0, -(Wd - 0.2) / 2);
  mesh(g, geo, body, 0, 0, 0);
  const gl = new THREE.MeshStandardMaterial({ color: 0x223040, roughness: 0.05, metalness: 0.6 });
  if (kind === "bus") { for (let i = 0; i < 7; i++) for (const z of [-1, 1]) mesh(g, new THREE.BoxGeometry(1.0, 0.8, 0.02), gl, -3.6 + i * 1.15, 2.1, z * (Wd / 2 + 0.01), false); mesh(g, new THREE.BoxGeometry(0.02, 1.2, 2.0), gl, 4.56, 2.0, 0, false);
    mesh(g, new THREE.BoxGeometry(8.8, 0.12, Wd + 0.05), W(0xffffff, 0.4), 0, 1.45, 0); }
  else { // windows: side glass strips + windscreen + rear screen
    const ws = new THREE.Shape(); ws.moveTo(0.85, 1.0); ws.quadraticCurveTo(0.5, 1.44, 0.1, 1.44); ws.lineTo(-0.98, 1.44); ws.quadraticCurveTo(-1.42, 1.42, -1.62, 1.02); ws.lineTo(0.85, 1.0);
    for (const z of [-1, 1]) { const m = mesh(g, new THREE.ShapeGeometry(ws), gl, 0, 0, z * (Wd / 2 + 0.005), false); if (z < 0) m.rotation.y = Math.PI, m.position.x = 0, m.scale.x = -1; }
    mesh(g, new THREE.BoxGeometry(0.04, 1.0, 0.04), body, -0.35, 1.2, Wd / 2 + 0.01); mesh(g, new THREE.BoxGeometry(0.04, 1.0, 0.04), body, -0.35, 1.2, -Wd / 2 - 0.01);
    const sc = mesh(g, new THREE.PlaneGeometry(0.62, Wd - 0.3), gl, 0.55, 1.24, 0, false); sc.rotation.set(0, Math.PI / 2, 0); sc.rotation.z = 0; sc.rotateOnAxis(new THREE.Vector3(1, 0, 0), 0); sc.rotation.order = "YXZ"; sc.rotation.x = -0.95;
    // door seams + handles
    for (const z of [-1, 1]) { mesh(g, new THREE.BoxGeometry(0.02, 0.55, 0.01), W(0x111111), -0.35, 0.7, z * (Wd / 2 + 0.03), false); mesh(g, new THREE.BoxGeometry(0.02, 0.55, 0.01), W(0x111111), 0.75, 0.7, z * (Wd / 2 + 0.03), false);
      for (const x of [0.4, -0.75]) mesh(g, new THREE.BoxGeometry(0.16, 0.04, 0.03), W(0xdddddd, 0.2), x, 0.9, z * (Wd / 2 + 0.04), false);
      mesh(g, new THREE.BoxGeometry(0.12, 0.1, 0.18), body, 0.8, 1.05, z * (Wd / 2 + 0.12)); }
    if (kind === "taxi") { mesh(g, new THREE.BoxGeometry(0.5, 0.16, 0.3), W(0xffffff, 0.3), -0.45, 1.66, 0); for (const z of [-1, 1]) for (let k = 0; k < 6; k++) mesh(g, new THREE.BoxGeometry(0.12, 0.08, 0.01), W(k % 2 ? 0x111111 : 0xffffff), -1.5 + k * 0.12 + 0.6, 0.62, z * (Wd / 2 + 0.03), false); } }
  // bumpers, lights, plates, arches, wheels
  for (const sx of [-1, 1]) { mesh(g, new THREE.BoxGeometry(0.16, 0.2, Wd + 0.04), W(0x2a2a2e, 0.5), sx * (L / 2 + 0.05), 0.42, 0);
    for (const z of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.06, 0.14, 0.34), glow(sx > 0 ? 0xfff4c0 : 0xd21e34), sx * (L / 2 + 0.08), kind === "bus" ? 0.75 : 0.72, z * (Wd / 2 - 0.3), false);
    mesh(g, new THREE.BoxGeometry(0.03, 0.14, 0.46), W(0xf4f4f0, 0.4), sx * (L / 2 + 0.14), 0.44, 0, false); mesh(g, new THREE.BoxGeometry(0.035, 0.1, 0.4), W(0x2a2a40), sx * (L / 2 + 0.145), 0.44, 0, false); }
  const wheels = []; const wx = kind === "bus" ? [-3.2, 3.0] : [-1.35, 1.35];
  for (const x of wx) for (const z of [Wd / 2, -Wd / 2]) { const wg = new THREE.Group(); wg.position.set(x, 0.36, z * 0.98); g.add(wg);
    const t = mesh(wg, new THREE.CylinderGeometry(0.36, 0.36, 0.26, 22), W(0x161616, 0.9), 0, 0, 0); t.rotation.x = Math.PI / 2;
    const r = mesh(wg, new THREE.CylinderGeometry(0.2, 0.2, 0.28, 10), W(0xcfcfcf, 0.25), 0, 0, 0); r.rotation.x = Math.PI / 2;
    for (let k = 0; k < 5; k++) { const sp = mesh(wg, new THREE.BoxGeometry(0.05, 0.34, 0.02), W(0x8a8a8a, 0.3), 0, 0, z > 0 ? 0.15 : -0.15, false); sp.rotation.z = k * Math.PI / 5; }
    wheels.push(wg); const arch = mesh(g, new THREE.TorusGeometry(0.42, 0.05, 6, 16, Math.PI), W(0x111111), x, 0.36, z * 1.0, false); }
  g.userData.wheels = wheels; g.userData.len = L;
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; }
function textTex(lines, w, h, fg, bg, font = 70) { return canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `900 ${font}px Montserrat, Arial Black, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; lines.forEach((l, i) => g.fillText(l, w / 2, h / (lines.length + 1) * (i + 1))); }); }


function buildHighway() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9ac8ec); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.3, 0.8]; scene.fog = new THREE.Fog(0x9ac8ec, 40, 160);
  const asph = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#4a4a52"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 6000); speck(g, w, h, 0.1, 2500, "255,255,255"); }, [40, 3]);
  mesh(scene, new THREE.PlaneGeometry(400, 8), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 }), 0, 0.001, 0).rotation.x = -Math.PI / 2;
  for (let i = -80; i < 80; i++) { const d = mesh(scene, new THREE.PlaneGeometry(2.4, 0.14), W(0xf4f4f0, 0.6), i * 5, 0.004, 0, false); d.rotation.x = -Math.PI / 2; }
  for (const z of [-3.6, 2.0]) { const e = mesh(scene, new THREE.PlaneGeometry(400, 0.14), W(0xf4f4f0, 0.6), 0, 0.004, z, false); e.rotation.x = -Math.PI / 2; }
  // rumble grooves on the right shoulder (z 2.2..3.2): many thin dark bars across
  const grooves = new THREE.Group(); scene.add(grooves); const gm = W(0x2a2a30, 0.9);
  for (let i = -300; i < 300; i++) { const b = mesh(grooves, new THREE.BoxGeometry(0.14, 0.02, 0.9), gm, i * 0.35, 0.012, 2.7, false); }
  const sh = mesh(scene, new THREE.PlaneGeometry(400, 1.4), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 }), 0, 0.002, 2.7); sh.rotation.x = -Math.PI / 2;
  // grass, ditch, poles, trees, signs
  const grass = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6a9a3a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 4000, "30,70,10"); }, [60, 10]);
  for (const [z, w] of [[12, 17], [-14, 20]]) { const m = mesh(scene, new THREE.PlaneGeometry(400, w), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 }), 0, -0.02, z); m.rotation.x = -Math.PI / 2; }
  const ditch = mesh(scene, new THREE.PlaneGeometry(400, 2.2), W(0x4a6a2a, 1), 0, -0.6, 4.6, false); ditch.rotation.x = -Math.PI / 2 - 0.3;
  const poles = []; for (let i = -20; i < 20; i++) { const p = mesh(scene, new THREE.CylinderGeometry(0.14, 0.18, 8, 8), W(0x8a6a40), i * 14, 4, 5.8); poles.push(p); mesh(scene, new THREE.BoxGeometry(0.1, 0.1, 1.6), W(0x5a4a30), i * 14, 7.6, 5.8); }
  for (let i = -20; i < 20; i++) { const tx = i * 11 + 5, tz = 9 + (i % 3) * 2; mesh(scene, new THREE.CylinderGeometry(0.2, 0.3, 3, 8), W(0x6a4a30), tx, 1.5, tz); for (let k = 0; k < 4; k++) mesh(scene, new THREE.SphereGeometry(1.2, 10, 8), W(0x3f7a3a, 0.8), tx + Math.cos(k * 1.6) * 0.8, 3.6 + (k % 2) * 0.5, tz + Math.sin(k * 1.6) * 0.8); }
  for (const x of [-30, 30]) { mesh(scene, new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8), W(0x9aa0a8, 0.3), x, 1.3, 3.6); mesh(scene, new THREE.PlaneGeometry(1.6, 0.7), new THREE.MeshBasicMaterial({ map: textTex(["ТРАССА Р-22"], 256, 96, "#ffffff", "#2f5fa8", 44), side: THREE.DoubleSide }), x, 2.6, 3.62, false); }
  // road worker's cutting machine (x≈-10, on the shoulder)
  const mill = new THREE.Group(); mill.position.set(-10, 0, 2.7); scene.add(mill);
  mesh(mill, new THREE.BoxGeometry(2.2, 1.0, 1.4), W(0xf2a21e, 0.5), 0, 0.8, 0); mesh(mill, new THREE.BoxGeometry(0.8, 1.0, 1.0), W(0xf2a21e, 0.5), 0.5, 1.6, 0); const drum = mesh(mill, new THREE.CylinderGeometry(0.35, 0.35, 1.2, 16), W(0x3a3a3a, 0.4), -1.0, 0.35, 0); drum.rotation.x = Math.PI / 2;
  for (const [x, z] of [[0.7, 0.7], [0.7, -0.7]]) mesh(mill, new THREE.CylinderGeometry(0.3, 0.3, 0.2, 14), W(0x111111), x, 0.3, z).rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const c = mesh(scene, new THREE.ConeGeometry(0.18, 0.6, 12), W(0xf26a1e, 0.5), -16 + i * 2.2, 0.3, 2.0, false); }
  const dust = Array.from({ length: 12 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xc8c0b0, transparent: true, opacity: 0.6, depthWrite: false })); scene.add(s); return s; });
  const PX = 52; mesh(scene, new THREE.CylinderGeometry(0.2, 0.24, 8, 10), W(0x7a6a5a, 0.8), PX, 4, 3.9); mesh(scene, new THREE.BoxGeometry(0.12, 0.12, 1.8), W(0x5a4a30), PX, 7.6, 3.9);
  for (let k = 0; k < 4; k++) { const st = mesh(scene, new THREE.BoxGeometry(0.4, 0.06, 0.06), W(0xf4f4f0), PX, 1.0 + k * 0.6, 3.66, false); }
  const mills = [mill, ...[1, 2, 3].map((k) => { const m2 = mill.clone(); m2.position.set(-10 - k * 9, 0, 2.7); scene.add(m2); return m2; })];
  const car0 = car(0xd8303c); scene.add(car0); const hl = new THREE.SpotLight(0xfff2c0, 0, 40, 0.5, 0.5, 1); scene.add(hl); scene.add(hl.target);
  const hemi = new THREE.HemisphereLight(0xe8f4ff, 0x8a7a60, 0.75); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.8); sun.position.set(-20, 30, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 30, bottom: -20, near: 1, far: 120 }); scene.add(sun);
  const day = new THREE.Color(0x9ac8ec), night = new THREE.Color(0x0e1426);
  return { scene, update: (P) => { const T = P.time || 0, N = P.night || 0;
    scene.background = day.clone().lerp(night, N); scene.fog.color = scene.background; scene.environmentIntensity = 0.5 - 0.3 * N; hemi.intensity = 0.75 - 0.35 * N; hemi.color.setHex(N > 0.5 ? 0x8aa0d8 : 0xe8f4ff); sun.intensity = 1.8 - 1.5 * N;
    const c = P.car; car0.visible = !!c; if (c) { const sk = (P.shake || 0) * Math.sin(T * 90) * 0.06; car0.position.set(c[0], sk * 0.5 + Math.abs(sk), c[1]); car0.rotation.y = c[2] || 0; car0.rotation.z = sk; car0.userData.wheels.forEach((w) => (w.rotation.z = -c[0] / 0.36));
      hl.intensity = N * 60; hl.position.set(c[0] + 2.2, 0.8, c[1]); hl.target.position.set(c[0] + 20, 0, c[1] + (c[2] ? -Math.sin(c[2]) * 6 : 0)); }
    const cut = P.cut ?? 999; grooves.children.forEach((b) => (b.visible = b.position.x < cut));
    mills.forEach((m2, k) => (m2.visible = k === 0 || !!P.column)); if (P.column) mills.forEach((m2, k) => (m2.position.x = -10 - k * 9 + (P.millx || 0)));
    if (P.pov) car0.visible = false;
    const m = P.mill || 0; mill.position.x = (P.millpos ?? -10) + (P.millx || 0); dust.forEach((s, k) => { s.visible = m > 0.01; const u = (T * 1.5 + k / 12) % 1; s.position.set(mill.position.x - 1.2 - u * 1.5, 0.3 + u * 1.2, 2.7 + Math.sin(k * 2) * 0.4); const sz = 0.3 + u * 0.8; s.scale.set(sz, sz, 1); s.material.opacity = 0.6 * (1 - u) * m; });
  } };
}
const BUILD = { hwy: buildHighway };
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
