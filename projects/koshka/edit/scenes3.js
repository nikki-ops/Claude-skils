// «Кошачьи глаза»: road along x (lane z=+1.7) turning left at x≈26..30 into road 2 along -z (x=30); cliff + fence at x=34.3; studs along the centre.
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


function buildCliff() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9ac8ec); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.5, 0.6]; scene.fog = new THREE.Fog(0x9ac8ec, 60, 220);
  const asph = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#4a4a52"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 6000); speck(g, w, h, 0.1, 2500, "255,255,255"); }, [30, 2]);
  const asm = new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 });
  const r1 = mesh(scene, new THREE.PlaneGeometry(130, 8), asm, -39, 0.002, 0); r1.rotation.x = -Math.PI / 2;
  const asm2 = asm.clone(); asm2.map = asph.clone(); asm2.map.repeat.set(2, 30); asm2.map.needsUpdate = true;
  const r2 = mesh(scene, new THREE.PlaneGeometry(8, 120), asm2, 30, 0.003, -56); r2.rotation.x = -Math.PI / 2;
  const cor = mesh(scene, new THREE.PlaneGeometry(8, 8), asm, 30, 0.003, 0); cor.rotation.x = -Math.PI / 2;
  const grassT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#5a8a3a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 4000, "30,70,10"); }, [40, 40]);
  const gr = mesh(scene, new THREE.PlaneGeometry(240, 240), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 }), 34 - 120, -0.02, 0); gr.rotation.x = -Math.PI / 2;
  // cliff face + abyss beyond x = 34
  const rockT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6a625a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.35, 6000); g.strokeStyle = "rgba(20,20,20,0.5)"; g.lineWidth = 3; for (let k = 0; k < 16; k++) { g.beginPath(); let x = rnd() * w, y = 0; g.moveTo(x, y); for (let q = 0; q < 6; q++) { x += (rnd() - 0.5) * 50; y += 45; g.lineTo(x, y); } g.stroke(); } }, [20, 4]);
  const cf = mesh(scene, new THREE.PlaneGeometry(240, 60), new THREE.MeshStandardMaterial({ map: rockT, roughness: 1, side: THREE.DoubleSide }), 34.02, -30, 0); cf.rotation.y = Math.PI / 2;
  const ab = mesh(scene, new THREE.PlaneGeometry(400, 400), W(0x1a2a3a, 1), 234, -60, 0, false); ab.rotation.x = -Math.PI / 2;
  for (let k = 0; k < 6; k++) { const m = mesh(scene, new THREE.ConeGeometry(14 + k * 3, 30 + k * 6, 6), W(0x4a5a50, 1), 90 + k * 25, -60 + (30 + k * 6) / 2, -60 + k * 26, false); }
  // fence along the edge
  const wood = W(0x8a6a40, 0.9);
  for (let z = -40; z <= 10; z += 2.5) mesh(scene, new THREE.BoxGeometry(0.14, 1.2, 0.14), wood, 34.3, 0.6, z);
  for (const y of [0.55, 1.05]) mesh(scene, new THREE.BoxGeometry(0.08, 0.12, 50), wood, 34.3, y, -15);
  for (let i = -30; i < 30; i++) { const d = mesh(scene, new THREE.PlaneGeometry(2.4, 0.14), W(0xf4f4f0, 0.6), i * 5 - 70, 0.006, 0, false); d.rotation.x = -Math.PI / 2; if (i * 5 - 70 > 22) d.visible = false; }
  // trees on the inner side
  for (let i = -14; i < 4; i++) { const tx = i * 9 + 4, tz = 10 + (((i % 3) + 3) % 3) * 3; mesh(scene, new THREE.CylinderGeometry(0.2, 0.3, 3, 8), W(0x6a4a30), tx, 1.5, tz); for (let k = 0; k < 4; k++) mesh(scene, new THREE.SphereGeometry(1.2, 10, 8), W(0x3f7a3a, 0.8), tx + Math.cos(k * 1.6) * 0.8, 3.6 + (k % 2) * 0.5, tz + Math.sin(k * 1.6) * 0.8); }
  for (let i = 0; i < 8; i++) { const tx = 12 - i * 3, tz = -10 - i * 7; mesh(scene, new THREE.CylinderGeometry(0.2, 0.3, 3, 8), W(0x6a4a30), tx, 1.5, tz); for (let k = 0; k < 4; k++) mesh(scene, new THREE.SphereGeometry(1.2, 10, 8), W(0x3f7a3a, 0.8), tx + Math.cos(k * 1.6) * 0.8, 3.6 + (k % 2) * 0.5, tz + Math.sin(k * 1.6) * 0.8); }
  // studs ("cat's eyes"): along road 1 centre (z 0), the corner arc, then road 2 centre (x 30)
  const studPts = []; for (let x = -40; x <= 24; x += 3) studPts.push([x, 0]);
  for (let k = 1; k <= 5; k++) { const f = k / 6 * Math.PI / 2; studPts.push([26 + 4 * Math.sin(f), -4 + 4 * Math.cos(f)]); }
  for (let z = -4; z >= -70; z -= 3) studPts.push([30, z]);
  const eyeM = studPts.map(() => new THREE.MeshBasicMaterial({ color: 0x333333 }));
  const studs = studPts.map(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); mesh(g, new THREE.BoxGeometry(0.34, 0.08, 0.22), W(0x222226, 0.6), 0, 0.04, 0, false);
    for (const dz of [-0.06, 0.06]) mesh(g, new THREE.SphereGeometry(0.045, 10, 8), eyeM[i], 0, 0.08, dz, false); return g; });
  const studYaw = studPts.map((p, i) => { const q = studPts[Math.min(i + 1, studPts.length - 1)], pp = studPts[Math.max(i - 1, 0)]; return Math.atan2(-(q[1] - pp[1]), q[0] - pp[0]); }); studs.forEach((g, i) => (g.rotation.y = studYaw[i]));
  const cars = [car(0xc8302c), car(0x34466e)]; cars.forEach((c) => scene.add(c));
  const hls = cars.map(() => { const h = new THREE.SpotLight(0xfff2c0, 0, 45, 0.5, 0.45, 1); scene.add(h); scene.add(h.target); return h; });
  const pebbles = Array.from({ length: 8 }, () => mesh(scene, new THREE.DodecahedronGeometry(0.08 + rnd() * 0.06), W(0x7a726a, 1), 0, -100, 0, false));
  const hemi = new THREE.HemisphereLight(0xe8f4ff, 0x8a7a60, 0.75); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.8); sun.position.set(-20, 30, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 30, bottom: -20, near: 1, far: 120 }); scene.add(sun);
  const day = new THREE.Color(0x9ac8ec), night = new THREE.Color(0x232c3a);
  return { scene, update: (P) => { const T = P.time || 0, N = P.night || 0;
    scene.background = day.clone().lerp(night, N); scene.fog.color = scene.background; scene.fog.near = 60 - 54 * N; scene.fog.far = 220 - 180 * N; scene.environmentIntensity = 0.5 - 0.35 * N; hemi.intensity = 0.75 - 0.45 * N; hemi.color.setHex(N > 0.5 ? 0x8aa0d8 : 0xe8f4ff); sun.intensity = 1.8 - 1.7 * N;
    const sl = P.studs ?? 0, ns = studPts.length; eyeM.forEach((m, i) => { const on = Math.max(0, Math.min(1, sl * ns - i)); m.color.setRGB(0.2 + 0.8 * on * (P.flare ? 1.6 : 1), 0.2 + 0.62 * on * (P.flare ? 1.6 : 1), 0.2 - 0.12 * on); });
    studs.forEach((g, i) => { g.visible = (P.studsN ?? 999) > i; const k = P.studScale || 1; g.scale.set(k, k, k); });
    [P.car, P.car1].forEach((c, k) => { const m = cars[k], h = hls[k]; m.visible = !!c && !(k === 0 && P.pov) && !(k === 1 && P.pov1); if (c) { m.position.set(c[0], 0, c[1]); m.rotation.y = c[2] || 0; m.rotation.x = 0; m.rotation.z = (c[3] || 0); m.userData.wheels.forEach((w) => (w.rotation.z = -(c[4] ?? c[0]) / 0.36)); const fx = Math.cos(c[2] || 0), fz = -Math.sin(c[2] || 0); h.intensity = (P.hl ?? 70) * N; h.position.set(c[0] + fx * 2.2, 0.8, c[1] + fz * 2.2); h.target.position.set(c[0] + fx * 20, 0, c[1] + fz * 20); } else h.intensity = 0; });
    const pb = P.pebbles ?? -1; pebbles.forEach((p, k) => { if (pb < 0) { p.position.y = -100; return; } const u = pb - k * 0.08; p.position.set(34.2 + Math.max(0, u) * 0.6, u < 0 ? 0.05 : 0.05 - 4.9 * u * u, (P.pebZ ?? 1.7) + (k - 4) * 0.12); p.rotation.set(u * 9, u * 7, 0); });
  } };
}
const BUILD = { cliff: buildCliff };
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
