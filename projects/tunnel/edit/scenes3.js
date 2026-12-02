// «Синие пещеры»: tunnel along x (y up), caves at x=0,90,180 (blue dawn light), portal at x=-262 outside.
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


function buildTunnel() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x07070a); scene.environment = envTex; scene.environmentIntensity = 0.12; scene.userData.bloom = [0.7, 0.55]; scene.fog = new THREE.Fog(0x07070a, 25, 120);
  const rockT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6c6a66"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.35, 7000); speck(g, w, h, 0.15, 3000, "255,255,255"); g.strokeStyle = "rgba(20,20,20,0.5)"; g.lineWidth = 2; for (let k = 0; k < 14; k++) { g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let q = 0; q < 5; q++) { x += (rnd() - 0.5) * 60; y += rnd() * 40; g.lineTo(x, y); } g.stroke(); } }, [30, 3]);
  const rock = new THREE.MeshStandardMaterial({ map: rockT, roughness: 0.95, side: THREE.DoubleSide });
  const asph = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#3a3a40"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 6000); }, [60, 2]);
  mesh(scene, new THREE.PlaneGeometry(700, 9), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 }), -60, 0.001, 0).rotation.x = -Math.PI / 2;
  for (let i = -100; i < 60; i++) { const d = mesh(scene, new THREE.PlaneGeometry(2.4, 0.14), W(0xf4f4f0, 0.6), i * 5, 0.004, 0, false); d.rotation.x = -Math.PI / 2; }
  for (const z of [-3.4, 3.4]) { const e = mesh(scene, new THREE.PlaneGeometry(700, 0.14), W(0xf4f4f0, 0.6), -60, 0.004, z, false); e.rotation.x = -Math.PI / 2; }
  const R = 5.2, CAVES = [0, 90, 180], END = 262;
  const seg = (a, b) => { const L = b - a, m = mesh(scene, new THREE.CylinderGeometry(R, R, L, 28, 1, true, 0, Math.PI), rock, (a + b) / 2, 0, 0); m.rotation.z = Math.PI / 2; m.material = rock.clone(); m.material.map = rockT.clone(); m.material.map.repeat.set(L / 8, 3); m.material.map.needsUpdate = true; return m; };
  let a = -END; for (const c of CAVES) { seg(a, c - 14); a = c + 14; } seg(a, END);
  const plug = seg(-14, 14);
  // ceiling lamps every 10 m (not inside caves)
  const lampM = new THREE.MeshBasicMaterial({ color: 0xfff0c8 });
  for (let x = -END; x < END; x += 10) { if (CAVES.some((c) => Math.abs(x - c) < 15)) continue; for (const z of [-1.6, 1.6]) mesh(scene, new THREE.BoxGeometry(1.4, 0.08, 0.22), lampM, x, 4.9, z, false); }
  const caves = CAVES.map((cx) => { const g = new THREE.Group(); g.position.set(cx, 0, 0); scene.add(g);
    const dm = new THREE.MeshStandardMaterial({ map: rockT.clone(), roughness: 0.9, side: THREE.BackSide, emissive: 0x000000 }); dm.map.repeat.set(8, 4); dm.map.needsUpdate = true;
    const dome = mesh(g, new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), dm, 0, 0, 0); dome.scale.set(16, 9.5, 12.5);
    const fl = mesh(g, new THREE.CircleGeometry(1, 40), W(0x2a2a30, 0.95), 0, -0.01, 0); fl.rotation.x = -Math.PI / 2; fl.scale.set(16, 12.5, 1);
    const ringM = new THREE.MeshBasicMaterial({ color: 0x000000 }); const ring = mesh(g, new THREE.TorusGeometry(1, 0.012, 6, 64), ringM, 0, 0.7, 0, false); ring.rotation.x = Math.PI / 2; ring.scale.set(15.6, 12.1, 5);
    const ring2 = mesh(g, new THREE.TorusGeometry(1, 0.01, 6, 64), ringM, 0, 1.6, 0, false); ring2.rotation.x = Math.PI / 2; ring2.scale.set(15.0, 11.6, 4);
    const lights = [[-8, 6, 5], [8, 6, -5], [0, 7, 0]].map(([x, y, z]) => { const l = new THREE.PointLight(0x3a6cff, 0, 40, 1.2); l.position.set(x, y, z); g.add(l); return l; });
    return { g, dm, ringM, lights, cx }; });
  // sign «НЕ СПАТЬ!»
  const signT = textTex(["НЕ СПАТЬ!"], 512, 150, "#ffffff", "#d21e34", 96);
  const sign = new THREE.Group(); scene.add(sign); const sp = mesh(sign, new THREE.PlaneGeometry(3.2, 0.95), new THREE.MeshStandardMaterial({ map: signT, emissive: 0xffffff, emissiveMap: signT, emissiveIntensity: 0.5, side: THREE.DoubleSide }), 0, 0, 0, false); sp.rotation.y = -Math.PI / 2;
  for (const z of [-1.2, 1.2]) mesh(sign, new THREE.BoxGeometry(0.03, 0.8, 0.03), W(0x888888), 0, 0.85, z, false);
  // portal (outside, x = -END)
  const ps = new THREE.Shape(); ps.moveTo(-22, -1); ps.lineTo(22, -1); ps.lineTo(18, 12); ps.lineTo(-18, 12); ps.lineTo(-22, -1);
  const hole = new THREE.Path(); hole.moveTo(-R, -1); hole.lineTo(-R, 0); hole.absarc(0, 0, R, Math.PI, 0, true); hole.lineTo(R, -1); hole.lineTo(-R, -1); ps.holes.push(hole);
  const pw = mesh(scene, new THREE.ExtrudeGeometry(ps, { depth: 2, bevelEnabled: false }), rock, -END - 2, 0, 0); pw.rotation.y = Math.PI / 2;
  const portalG = new THREE.Group(); scene.add(portalG);
  const sky = canvasTex(64, 64, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 64, 64); });
  for (const [z, h, r] of [[-30, 34, 22], [5, 42, 26], [40, 30, 20]]) { mesh(portalG, new THREE.ConeGeometry(r, h, 7), W(0x5a6068, 0.95), -END + 18, h / 2 - 2, z); mesh(portalG, new THREE.ConeGeometry(r * 0.32, h * 0.32, 7), W(0xf4f6fa, 0.6), -END + 18, h - 2 - h * 0.16, z); }
  const grassT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#5a8a3a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 4000, "30,70,10"); }, [20, 20]);
  for (const z of [-30, 30]) { const m = mesh(portalG, new THREE.PlaneGeometry(80, 52), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 }), -END - 40, -0.02, z); m.rotation.x = -Math.PI / 2; }
  const boardT = textTex(["LÆRDALSTUNNELEN", "24,5 km"], 1400, 380, "#ffffff", "#1f5a3a", 118);
  const board = mesh(portalG, new THREE.PlaneGeometry(9, 2.44), new THREE.MeshBasicMaterial({ map: boardT, side: THREE.DoubleSide }), -END - 2.1, 7.6, 0, false); board.rotation.y = -Math.PI / 2;
  const flagT = canvasTex(220, 160, (g, w, h) => { g.fillStyle = "#ba0c2f"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.fillRect(60, 0, 40, h); g.fillRect(0, 60, w, 40); g.fillStyle = "#00205b"; g.fillRect(70, 0, 20, h); g.fillRect(0, 70, w, 20); });
  mesh(portalG, new THREE.CylinderGeometry(0.06, 0.06, 7, 8), W(0xdddddd, 0.3), -END - 6, 3.5, 7.5); const flag = mesh(portalG, new THREE.PlaneGeometry(2.2, 1.6, 10, 1), new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide }), -END - 6, 6.1, 6.4, false); flag.rotation.y = -Math.PI / 2;
  const fpos = flag.geometry.attributes.position, f0 = fpos.array.slice();
  // cars
  const car0 = car(0xd8303c); scene.add(car0); const hl = new THREE.SpotLight(0xfff2c0, 0, 40, 0.5, 0.5, 1); scene.add(hl); scene.add(hl.target);
  const jam = [[-6, 1.7, 0x2f5fa8], [1.5, 1.7, 0xf2c14e], [-3, -1.7, 0xe8e8e8], [5, -1.7, 0x3f9a4a], [-10.5, 1.7, 0x22222a]].map(([x, z, c]) => { const m = car(c); m.position.set(x, 0, z); scene.add(m); return m; });
  const camL = new THREE.PointLight(0xfff0d8, 0, 26, 1.3); scene.add(camL);
  const hemi = new THREE.HemisphereLight(0xc8d4e8, 0x40403a, 0.3); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 0); sun.position.set(-END - 60, 40, -30); sun.target.position.set(-END, 0, 0); scene.add(sun); scene.add(sun.target);
  const dark = new THREE.Color(0x07070a), day = new THREE.Color(0x9ac8ec);
  return { scene, update: (P) => { const T = P.time || 0, O = P.outside || 0;
    scene.background = dark.clone().lerp(day, O); scene.fog.color = scene.background; scene.fog.far = O ? 400 : 120; sun.intensity = 2.2 * O; hemi.intensity = 0.3 + 0.6 * O; portalG.visible = O > 0;
    for (let k = 0; k < fpos.count; k++) { const x = f0[k * 3]; fpos.array[k * 3 + 2] = Math.sin(T * 6 + x * 2.5) * 0.12 * (x + 1.1); } fpos.needsUpdate = true;
    camL.position.set(P.cx, P.cy + 0.6, P.cz); camL.intensity = (P.camL ?? 18) * (1 - O);
    plug.visible = !(P.carved ?? 1); caves[0].g.visible = !!(P.carved ?? 1);
    caves.forEach((cv, k) => { const on = Array.isArray(P.cave) ? P.cave[k] : (P.cave ?? 1); cv.dm.emissive.setRGB(0.012 * on, 0.04 * on, 0.14 * on); cv.ringM.color.setRGB(0.75 * on, 0.45 * on, 0.1 * on); cv.lights.forEach((l) => (l.intensity = 22 * on)); });
    const c = P.car; car0.visible = !!c && !P.pov; if (c) { car0.position.set(c[0], 0, c[1]); car0.rotation.y = 0; car0.userData.wheels.forEach((w) => (w.rotation.z = -c[0] / 0.36)); hl.intensity = 60 * (1 - O); hl.position.set(c[0] + 2.2, 0.8, c[1]); hl.target.position.set(c[0] + 20, 0, c[1]); } else hl.intensity = 0;
    jam.forEach((m) => (m.visible = !!P.jam));
    if (P.signDown) { sign.position.set(-9, 1.0, 10.2); sign.rotation.set(0, -0.6, 0.12); } else { sign.position.set(-40, 4.0, 0); sign.rotation.set(0, 0, Math.sin(T * 2) * 0.03); }
  } };
}
const BUILD = { tun: buildTunnel };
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
