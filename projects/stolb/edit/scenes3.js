// «Столб, который ломается»: highway along x, breakaway pole at x=21 z=3.1, concrete pole at x=-35. P: night 0/1, car [x,z,yaw] (player car), shake 0..1, mill 0..1 (cutter running)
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
  const sh = mesh(scene, new THREE.PlaneGeometry(400, 1.6), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 }), 0, 0.002, 2.8); sh.rotation.x = -Math.PI / 2;
  const grass = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6a9a3a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 4000, "30,70,10"); }, [60, 10]);
  for (const [z, w] of [[12, 17], [-14, 20]]) { const m = mesh(scene, new THREE.PlaneGeometry(400, w), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 }), 0, -0.02, z); m.rotation.x = -Math.PI / 2; }
  for (let i = -20; i < 20; i++) { const tx = i * 11 + 5, tz = 10 + (((i % 3) + 3) % 3) * 2; mesh(scene, new THREE.CylinderGeometry(0.2, 0.3, 3, 8), W(0x6a4a30), tx, 1.5, tz); for (let k = 0; k < 4; k++) mesh(scene, new THREE.SphereGeometry(1.2, 10, 8), W(0x3f7a3a, 0.8), tx + Math.cos(k * 1.6) * 0.8, 3.6 + (k % 2) * 0.5, tz + Math.sin(k * 1.6) * 0.8); }
  for (const x of [-60, 60]) { mesh(scene, new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8), W(0x9aa0a8, 0.3), x, 1.3, 3.6); mesh(scene, new THREE.PlaneGeometry(1.6, 0.7), new THREE.MeshBasicMaterial({ map: textTex(["ТРАССА Р-22"], 256, 96, "#ffffff", "#2f5fa8", 44), side: THREE.DoubleSide }), x, 2.6, 3.62, false); }
  // ---- breakaway pole: concrete footing + fixed plate stay; slip plate + bolts + pole + lamp arm fly off ----
  const steel = new THREE.MeshStandardMaterial({ color: 0xc8ccd2, roughness: 0.3, metalness: 0.7 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfff2b0 });
  const boltMat = new THREE.MeshStandardMaterial({ color: 0xd8b040, roughness: 0.3, metalness: 0.8, emissive: 0x000000 });
  const mkBP = (x, z) => { const base = new THREE.Group(); base.position.set(x, 0, z); scene.add(base);
    mesh(base, new THREE.CylinderGeometry(0.55, 0.6, 0.3, 20), W(0xb0aca4, 0.9), 0, 0.15, 0); mesh(base, new THREE.BoxGeometry(0.9, 0.06, 0.9), W(0x6a6e74, 0.4), 0, 0.33, 0);
    const pg = new THREE.Group(); pg.position.set(x, 0.36, z); scene.add(pg);
    mesh(pg, new THREE.BoxGeometry(0.8, 0.06, 0.8), steel, 0, 0.03, 0);
    const bolts = []; for (const [bx, bz] of [[0.3, 0.3], [0.3, -0.3], [-0.3, 0.3], [-0.3, -0.3]]) bolts.push(mesh(pg, new THREE.CylinderGeometry(0.06, 0.06, 0.16, 10), boltMat, bx, 0.1, bz));
    mesh(pg, new THREE.CylinderGeometry(0.1, 0.16, 6.2, 14), steel, 0, 3.1, 0); mesh(pg, new THREE.BoxGeometry(0.1, 0.1, 1.8), steel, 0, 6.1, -0.85); const lamp = mesh(pg, new THREE.BoxGeometry(0.5, 0.14, 0.3), W(0x333338, 0.4), 0, 6.0, -1.7); mesh(pg, new THREE.BoxGeometry(0.42, 0.04, 0.24), lampMat, 0, 5.92, -1.7, false);
    for (let k = 0; k < 3; k++) mesh(pg, new THREE.BoxGeometry(0.02, 0.24, 0.36), W(k % 2 ? 0x111111 : 0xffffff, 0.5), 0, 1.0 + k * 0.24, -0.16, false);
    return { base, pg, bolts, x, z }; };
  const PX = 21, BPZ = 3.1; const bp = mkBP(PX, BPZ);
  const row = Array.from({ length: 8 }, (_, k) => mkBP(PX + 18 + k * 14, BPZ));
  const lampL = new THREE.PointLight(0xffe8a0, 0, 16, 1.4); lampL.position.set(PX, 5.6, BPZ - 1.7); scene.add(lampL);
  // concrete pole (old)
  const CX = -35; mesh(scene, new THREE.CylinderGeometry(0.2, 0.3, 8, 12), W(0x9c9a94, 0.95), CX, 4, BPZ); mesh(scene, new THREE.BoxGeometry(0.12, 0.12, 1.8), W(0x7a7874), CX, 7.6, BPZ - 0.8);
  for (let k = 0; k < 3; k++) mesh(scene, new THREE.CylinderGeometry(0.305, 0.305, 0.24, 12), W(k % 2 ? 0x111111 : 0xffffff, 0.6), CX, 0.8 + k * 0.24, BPZ, false);
  // decorative wooden poles far back
  for (let i = -20; i < 20; i++) { mesh(scene, new THREE.CylinderGeometry(0.14, 0.18, 8, 8), W(0x8a6a40), i * 14 + 3, 4, 9.2); mesh(scene, new THREE.BoxGeometry(0.1, 0.1, 1.6), W(0x5a4a30), i * 14 + 3, 7.6, 9.2); }
  const car0 = car(0xd8303c); scene.add(car0); const hl = new THREE.SpotLight(0xfff2c0, 0, 40, 0.5, 0.5, 1); scene.add(hl); scene.add(hl.target);
  const car1 = car(0x22222a); scene.add(car1);
  const crush = new THREE.Group(); car1.add(crush); const cm = new THREE.MeshStandardMaterial({ color: 0x2a2a32, roughness: 0.35, metalness: 0.4 });
  for (let k = 0; k < 5; k++) { const f = mesh(crush, new THREE.BoxGeometry(0.22, 0.62, 1.9), cm, 1.45 + k * 0.15, 0.7 + (k % 2) * 0.08, 0); f.rotation.z = (k % 2 ? 0.7 : -0.7); }
  const hood = mesh(crush, new THREE.BoxGeometry(1.1, 0.06, 1.7), cm, 1.2, 1.25, 0); hood.rotation.z = 0.55;
  for (const z of [-0.95, 0.95]) { const gl2 = mesh(crush, new THREE.PlaneGeometry(0.9, 0.5), new THREE.MeshBasicMaterial({ map: canvasTex(128, 64, (g, w, h) => { g.fillStyle = "rgba(0,0,0,0)"; g.clearRect(0, 0, w, h); g.strokeStyle = "#ffffff"; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(64, 32); g.lineTo(64 + Math.cos(i) * 70, 32 + Math.sin(i) * 40); g.stroke(); } }), transparent: true, side: THREE.DoubleSide }), 0.3, 1.2, z * 1.01, false); }
  const puffTex = canvasTex(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.6, "rgba(255,255,255,0.6)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const puff = Array.from({ length: 14 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: 0xe8e4dc, transparent: true, opacity: 0.6, depthWrite: false })); scene.add(s); return s; });
  const flyB = Array.from({ length: 4 }, () => mesh(scene, new THREE.CylinderGeometry(0.06, 0.06, 0.16, 10), boltMat, 0, -5, 0));
  const hemi = new THREE.HemisphereLight(0xe8f4ff, 0x8a7a60, 0.75); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.8); sun.position.set(-20, 30, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 30, bottom: -20, near: 1, far: 120 }); scene.add(sun);
  const day = new THREE.Color(0x9ac8ec), night = new THREE.Color(0x0e1426);
  return { scene, update: (P) => { const T = P.time || 0, N = P.night || 0;
    scene.background = day.clone().lerp(night, N); scene.fog.color = scene.background; scene.environmentIntensity = 0.5 - 0.3 * N; hemi.intensity = 0.75 - 0.35 * N; hemi.color.setHex(N > 0.5 ? 0x8aa0d8 : 0xe8f4ff); sun.intensity = 1.8 - 1.5 * N; sun.position.x = -20 + (P.sunx || 0); sun.shadow.camera.left = -40; 
    const c = P.car; car0.visible = !!c && !P.pov; if (c) { const sk = (P.shake || 0) * Math.sin(T * 90) * 0.06; car0.position.set(c[0], sk * 0.5 + Math.abs(sk), c[1]); car0.rotation.y = c[2] || 0; car0.rotation.z = sk; car0.userData.wheels.forEach((w) => (w.rotation.z = -c[0] / 0.36));
      hl.intensity = N * 60; hl.position.set(c[0] + 2.2, 0.8, c[1]); hl.target.position.set(c[0] + 20, 0, c[1]); } else hl.intensity = 0;
    const c1 = P.car1; car1.visible = !!c1; if (c1) { const cr = P.crumple || 0; car1.scale.set(1 - 0.38 * cr, 1 - 0.08 * cr, 1); car1.position.set(c1[0] + 2.05 * 0.38 * cr, 0, c1[1]); car1.rotation.y = c1[2] || 0; car1.rotation.z = cr * 0.05 + (P.shake1 || 0) * Math.sin(T * 70) * 0.04; car1.userData.wheels.forEach((w) => (w.rotation.z = -c1[0] / 0.36)); crush.visible = cr > 0.3; }
    // breakaway pole flight u 0..1 (base kicked forward & up over the roof, pole tumbles back and lands behind)
    const u = P.fly || 0, sl = P.slip || 0; bp.pg.position.set(PX + sl + u * 4.2, 0.36 + Math.sin(Math.PI * Math.min(u, 1)) * 2.3 * (u < 1 ? 1 : 0), BPZ - u * 0.4); bp.pg.rotation.set(u * 0.15, 0, u * 1.62);
    if (u >= 1) { bp.pg.position.y = 0.16; }
    const gl = P.glint || 0; boltMat.emissive.setRGB(gl * 0.9, gl * 0.7, gl * 0.2);
    lampL.intensity = N * 25 * (u > 0.05 ? 0 : 1); lampL.position.set(bp.pg.position.x, 5.6, BPZ - 1.7);
    row.forEach((r, k) => { const on = (P.row ?? 0) > k; r.base.visible = r.pg.visible = on; const s = on ? Math.min(1, ((P.row ?? 0) - k) * 2) : 0; r.pg.scale.set(1, Math.max(0.01, s), 1); });
    flyB.forEach((b, k) => { const fu = P.bolts || 0; b.visible = fu > 0; b.position.set(PX + 0.3 + fu * (2 + k * 0.8), 0.5 + Math.sin(Math.min(fu, 1) * Math.PI) * (1.2 + k * 0.3), BPZ + (k - 1.5) * 0.4 + fu * (k - 1.5) * 0.8); b.rotation.set(fu * 9 + k, fu * 5, 0); });
    const pf = P.puff || 0, pc = P.puffAt || [PX, BPZ]; puff.forEach((s, k) => { s.visible = pf > 0.01; const uu = (T * 0.8 + k / 14) % 1; s.position.set(pc[0] + Math.cos(k * 2.3) * (0.3 + uu * 1.4), 0.3 + uu * 1.6, pc[1] + Math.sin(k * 2.3) * (0.3 + uu * 1.2)); const sz = 0.4 + uu * 1.0; s.scale.set(sz, sz, 1); s.material.opacity = 0.6 * (1 - uu) * pf; });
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
