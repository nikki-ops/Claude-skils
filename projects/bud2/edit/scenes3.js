// Three.js set for «Будильники 2»: dorm rooms (student 13 | Gromov) at x≈0, corridor at x≈20, auditorium at x≈50. P: night (0/1), lamp (desk lamp), drum (where: 0 student room, 1 at Gromov's door, 2 gone), clock (minutes after 9:00 on the auditorium clock), gdoor (0..1 Gromov's door open)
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
function drum() { const g = new THREE.Group();
  mesh(g, new THREE.CylinderGeometry(0.42, 0.42, 0.5, 32), W(0xd21e34, 0.35), 0, 0.25, 0); for (const y of [0.01, 0.49]) { mesh(g, new THREE.CylinderGeometry(0.44, 0.44, 0.05, 32), new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.9, roughness: 0.2 }), 0, y, 0); }
  mesh(g, new THREE.CylinderGeometry(0.41, 0.41, 0.01, 32), W(0xf4f0e8, 0.6), 0, 0.515, 0);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; mesh(g, new THREE.CylinderGeometry(0.012, 0.012, 0.48, 6), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.2 }), Math.cos(a) * 0.44, 0.25, Math.sin(a) * 0.44); }
  for (let i = 0; i < 2; i++) { const s = mesh(g, new THREE.CylinderGeometry(0.015, 0.02, 0.45, 8), W(0xd8b080, 0.5), -0.1 + i * 0.2, 0.54, 0.1); s.rotation.z = Math.PI / 2; s.rotation.y = 0.3 - i * 0.6; }
  return g; }

function buildDorm() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1a2030); scene.environment = envTex; scene.environmentIntensity = 0.35; scene.userData.bloom = [0.25, 0.85];
  const floorT = canvasTex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) { g.fillStyle = r % 2 ? "#a8743e" : "#b8824a"; g.fillRect(0, r * 32, w, 32); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, r * 32, w, 2); } speck(g, w, h, 0.08, 1500); }, [6, 6]);
  const wpS = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#f2d9a6"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = "#e6c27c"; g.fillRect(x, 0, 10, h); } }, [4, 2]);
  const wpG = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#b8c8e0"; g.fillRect(0, 0, w, h); for (let y = 16; y < h; y += 48) for (let x = 16; x < w; x += 48) { g.fillStyle = "#8ea4c8"; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } }, [4, 2]);
  const lino = canvasTex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { g.fillStyle = (r + c) % 2 ? "#8a9a7a" : "#a8b494"; g.fillRect(c * 32, r * 32, 32, 32); } speck(g, w, h, 0.1, 2000); }, [16, 3]);
  // ---------- rooms: student (x<0) | Gromov (x>0), back wall z=-3, open front ----------
  mesh(scene, new THREE.PlaneGeometry(9, 6), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.6 }), 0, 0, -1.0).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(4.2, 2.9, 0.1), new THREE.MeshStandardMaterial({ map: wpS, roughness: 0.9 }), -2.1, 1.45, -3.0);
  mesh(scene, new THREE.BoxGeometry(4.2, 2.9, 0.1), new THREE.MeshStandardMaterial({ map: wpG, roughness: 0.9 }), 2.1, 1.45, -3.0);
  const mid = mesh(scene, new THREE.BoxGeometry(0.16, 2.9, 4.2), W(0xe8e2d4, 0.9), 0, 1.45, -1.0);           // shared wall (cut face visible)
  mesh(scene, new THREE.BoxGeometry(0.17, 0.12, 4.21), W(0x7a5a3a), 0, 2.86, -1.0);
  for (const x of [-4.2, 4.2]) mesh(scene, new THREE.BoxGeometry(0.1, 2.9, 4.2), new THREE.MeshStandardMaterial({ map: x < 0 ? wpS : wpG, roughness: 0.9 }), x, 1.45, -1.0);
  mesh(scene, new THREE.BoxGeometry(8.6, 0.1, 4.3), W(0xf4f0e8), 0, 2.95, -1.0);
  // student's room: bed along the shared wall, desk + lamp, poster, shelf with the ×100 box (easter egg)
  const bed = (x, col, hs) => { mesh(scene, new THREE.BoxGeometry(2.0, 0.4, 0.95), W(0x8a5a30, 0.6), x, 0.2, -2.42); const bt = canvasTex(64, 64, (g) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = (r + c) % 2 ? col : "#f2c14e"; g.fillRect(c * 16, r * 16, 16, 16); } }, [4, 2]);
    mesh(scene, new THREE.BoxGeometry(1.6, 0.14, 0.92), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.9 }), x - hs * 0.15, 0.47, -2.4); mesh(scene, new THREE.BoxGeometry(0.35, 0.14, 0.7), W(0xffffff, 0.9), x + hs * 0.78, 0.5, -2.42); mesh(scene, new THREE.BoxGeometry(0.08, 0.85, 0.95), W(0x8a5a30, 0.6), x + hs * 1.0, 0.62, -2.42); };
  bed(-1.15, "#d84a3a", 1); bed(1.15, "#4a6ac8", -1);
  mesh(scene, new THREE.BoxGeometry(1.3, 0.06, 0.6), W(0x8a5a30, 0.5), -3.2, 0.78, -2.6); for (const x of [-3.8, -2.6]) mesh(scene, new THREE.BoxGeometry(0.06, 0.78, 0.55), W(0x6a4428), x, 0.39, -2.6);
  const lampS = mesh(scene, new THREE.ConeGeometry(0.14, 0.16, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x3fa860, side: THREE.DoubleSide }), -2.8, 1.25, -2.7); mesh(scene, new THREE.CylinderGeometry(0.01, 0.01, 0.42, 6), W(0x222222), -2.8, 1.02, -2.7);
  const lampL = new THREE.PointLight(0xffd8a0, 0, 4, 1.5); lampL.position.set(-2.8, 1.15, -2.6); scene.add(lampL);
  const posterT = canvasTex(128, 180, (g, w, h) => { g.fillStyle = "#1e1e2e"; g.fillRect(0, 0, w, h); g.fillStyle = "#e8b23a"; g.font = "900 26px Arial Black"; g.textAlign = "center"; g.fillText("ROCK", w / 2, 50); g.beginPath(); g.arc(w / 2, 115, 34, 0, 7); g.fillStyle = "#d21e34"; g.fill(); });
  mesh(scene, new THREE.PlaneGeometry(0.6, 0.85), new THREE.MeshBasicMaterial({ map: posterT }), -2.0, 1.9, -2.94, false);
  mesh(scene, new THREE.BoxGeometry(1.2, 0.04, 0.3), W(0x8a5a30), -3.3, 1.75, -2.85);
  const boxT = textTex(["×100"], 128, 96, "#5a3a20", "#c98e52", 40); mesh(scene, new THREE.BoxGeometry(0.5, 0.36, 0.3), new THREE.MeshStandardMaterial({ map: boxT, roughness: 0.9 }), -3.5, 1.95, -2.82);
  // Gromov's room: nightstand + alarm clock, bookshelf, portrait, rug
  mesh(scene, new THREE.BoxGeometry(0.5, 0.55, 0.45), W(0x6a4428, 0.6), 2.5, 0.28, -2.6);
  mesh(scene, new THREE.BoxGeometry(0.9, 2.0, 0.35), W(0x6a4428, 0.7), 3.5, 1.0, -2.8); for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) mesh(scene, new THREE.BoxGeometry(0.1, 0.32, 0.25), W([0x7a2a2a, 0x2a4a7a, 0x3a6a3a, 0x8a6a2a][(r + k) % 4], 0.7), 3.2 + k * 0.12, 0.25 + r * 0.48, -2.78);
  const portT = canvasTex(96, 128, (g, w, h) => { g.fillStyle = "#c8a86a"; g.fillRect(0, 0, w, h); g.fillStyle = "#f4ead8"; g.beginPath(); g.arc(w / 2, 50, 26, 0, 7); g.fill(); g.strokeStyle = "#222"; g.lineWidth = 4; g.beginPath(); g.arc(w / 2 - 10, 48, 7, 0, 7); g.stroke(); g.beginPath(); g.arc(w / 2 + 10, 48, 7, 0, 7); g.stroke(); g.fillStyle = "#4a3a2a"; g.fillRect(w / 2 - 14, 62, 28, 6); });
  mesh(scene, new THREE.BoxGeometry(0.55, 0.7, 0.04), W(0xc8a040, 0.3), 2.4, 1.9, -2.94); mesh(scene, new THREE.PlaneGeometry(0.45, 0.6), new THREE.MeshBasicMaterial({ map: portT }), 2.4, 1.9, -2.91, false);
  const rug = mesh(scene, new THREE.PlaneGeometry(1.6, 1.0), W(0x8a3a4a, 0.95), 2.3, 0.006, -0.9, false); rug.rotation.x = -Math.PI / 2;
  const dr = drum(); scene.add(dr);
  // windows on the outer walls (night sky / day)
  const winT = (night) => canvasTex(128, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, night ? "#0e1838" : "#8ac8f0"); gr.addColorStop(1, night ? "#24305a" : "#dff0fa"); g.fillStyle = gr; g.fillRect(0, 0, w, h); if (night) { g.fillStyle = "#fff6c0"; g.beginPath(); g.arc(90, 30, 12, 0, 7); g.fill(); for (let i = 0; i < 20; i++) g.fillRect((i * 53) % w, (i * 31) % 70, 2, 2); } });
  const wD = winT(0), wN = winT(1); const wins = [-4.14, 4.14].map((x) => { const m = mesh(scene, new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: wD }), x, 1.7, -1.3, false); m.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; return m; });
  const ceilL = [-2.1, 2.1].map((x) => { const l = new THREE.PointLight(0xfff0d8, 1.2, 6, 1.4); l.position.set(x, 2.6, -1.2); scene.add(l); mesh(scene, new THREE.SphereGeometry(0.12, 12, 8), glow(0xfff2c0), x, 2.82, -1.2, false); return l; });
  // ---------- corridor at x≈20: doors on the back wall z=-2 ----------
  const C0 = 20;
  mesh(scene, new THREE.PlaneGeometry(16, 4), new THREE.MeshStandardMaterial({ map: lino, roughness: 0.5 }), C0, 0.001, -0.5).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(16, 1.2, 0.1), W(0x5a8a7a, 0.6), C0, 0.6, -2.0); mesh(scene, new THREE.BoxGeometry(16, 1.7, 0.1), W(0xe8e2c8, 0.9), C0, 2.05, -2.0);
  mesh(scene, new THREE.BoxGeometry(16, 0.1, 4.5), W(0xf4f0e8), C0, 2.9, -0.5);
  const doors = []; [[C0 - 6, "11"], [C0 - 3, "12"], [C0, "ГРОМОВ"], [C0 + 3, "14"], [C0 + 6, "15"]].forEach(([x, n], i) => { const d = mesh(scene, new THREE.BoxGeometry(0.9, 2.05, 0.05), W([0x8a5a30, 0x7a4a28, 0x6a3a2a, 0x8a5a30, 0x7a4a28][i], 0.6), 0, 0, 0); d.geometry.translate(0.45, 1.025, 0); d.position.set(x - 0.45, 0, -1.95);
    mesh(d, new THREE.SphereGeometry(0.035, 10, 8), W(0xd8c060, 0.3), 0.8, 1.0, 0.05); mesh(d, new THREE.PlaneGeometry(n.length > 3 ? 0.6 : 0.24, 0.16), new THREE.MeshBasicMaterial({ map: textTex([n], n.length > 3 ? 192 : 64, 48, "#1e1418", "#f2c14e", n.length > 3 ? 30 : 30) }), 0.45, 1.6, 0.03, false);
    mesh(scene, new THREE.BoxGeometry(1.06, 2.15, 0.08), W(0xf2efe8), x, 1.075, -1.98); doors.push(d); });
  doors.forEach((d) => d.renderOrder = 1);
  const cl = [-5, 0, 5].map((dx) => { const l = new THREE.PointLight(0xe8f0ff, 1.1, 6, 1.4); l.position.set(C0 + dx, 2.7, -0.6); scene.add(l); mesh(scene, new THREE.BoxGeometry(1.0, 0.05, 0.25), glow(0xeef4ff), C0 + dx, 2.86, -0.6, false); return l; });
  mesh(scene, new THREE.BoxGeometry(0.5, 0.3, 0.05), new THREE.MeshBasicMaterial({ map: textTex(["ВЫХОД"], 128, 64, "#ffffff", "#2a9a4a", 30) }), C0 + 7.4, 2.5, -1.94, false);
  mesh(scene, new THREE.BoxGeometry(0.6, 0.9, 0.05), new THREE.MeshBasicMaterial({ map: textTex(["ТИШИНА", "после 23:00"], 128, 192, "#1e1418", "#f4f0e8", 22) }), C0 + 1.5, 1.6, -1.94, false);
  // ---------- auditorium at x≈50 ----------
  const A0 = 50;
  mesh(scene, new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.6 }), A0, 0.001, 0).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(14, 4, 0.1), W(0xe8dcc0, 0.9), A0, 2, -5.0);
  mesh(scene, new THREE.BoxGeometry(5, 1.6, 0.05), W(0x2a4a3a, 0.7), A0, 1.9, -4.94); mesh(scene, new THREE.BoxGeometry(5.1, 0.08, 0.15), W(0x8a5a30), A0, 1.08, -4.9);
  const boardT = canvasTex(512, 160, (g, w, h) => { g.fillStyle = "rgba(0,0,0,0)"; g.clearRect(0, 0, w, h); g.fillStyle = "#e8f0e8"; g.font = "700 46px Arial"; g.fillText("ЭКЗАМЕН. проф. Громов", 30, 70); g.fillText("∫ f(x) dx = ?", 30, 135); });
  mesh(scene, new THREE.PlaneGeometry(4.6, 1.4), new THREE.MeshBasicMaterial({ map: boardT, transparent: true }), A0, 1.95, -4.9, false);
  mesh(scene, new THREE.BoxGeometry(1.8, 0.8, 0.8), W(0x8a5a30, 0.6), A0 + 2.2, 0.4, -3.6); // teacher desk (empty)
  const chair = mesh(scene, new THREE.BoxGeometry(0.5, 0.9, 0.5), W(0x6a4428), A0 + 2.2, 0.45, -4.3);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { const z = -1.6 + r * 1.3, x = A0 - 3 + k * 3; mesh(scene, new THREE.BoxGeometry(2.4, 0.06, 0.6), W(0xa87a48, 0.5), x, 0.75 + r * 0.1, z); mesh(scene, new THREE.BoxGeometry(2.4, 0.75, 0.05), W(0x8a5a30), x, 0.38, z + 0.28); }
  // big wall clock: face + hands (minutes from P.clock)
  const clk = new THREE.Group(); clk.position.set(A0 - 4.5, 2.8, -4.92); scene.add(clk);
  mesh(clk, new THREE.CylinderGeometry(0.55, 0.55, 0.08, 40), W(0x2a2a2e, 0.4), 0, 0, 0).rotation.x = Math.PI / 2;
  mesh(clk, new THREE.CylinderGeometry(0.5, 0.5, 0.09, 40), W(0xfbf4e2, 0.6), 0, 0, 0.005).rotation.x = Math.PI / 2;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; mesh(clk, new THREE.BoxGeometry(0.03, i % 3 ? 0.06 : 0.11, 0.01), W(0x1e1418), Math.sin(a) * 0.42, Math.cos(a) * 0.42, 0.055, false).rotation.z = -a; }
  const hh = new THREE.Group(), mh = new THREE.Group(); clk.add(hh, mh); hh.position.z = mh.position.z = 0.06;
  mesh(hh, new THREE.BoxGeometry(0.045, 0.26, 0.01), W(0x1e1418), 0, 0.12, 0, false); mesh(mh, new THREE.BoxGeometry(0.03, 0.38, 0.01), W(0xd21e34), 0, 0.18, 0.005, false);
  for (const x of [A0 - 6.9, A0 + 6.9]) { const wm = mesh(scene, new THREE.PlaneGeometry(1.4, 1.6), new THREE.MeshBasicMaterial({ map: wD }), x, 2.2, -2, false); wm.rotation.y = x < A0 ? Math.PI / 2 : -Math.PI / 2; }
  mesh(scene, new THREE.BoxGeometry(0.1, 4, 10), W(0xe8dcc0, 0.9), A0 - 7, 2, 0); mesh(scene, new THREE.BoxGeometry(0.1, 4, 10), W(0xe8dcc0, 0.9), A0 + 7, 2, 0);
  const al = new THREE.PointLight(0xfff4e0, 1.4, 14, 1.2); al.position.set(A0, 3.6, -1); scene.add(al);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8a6a50, 0.5); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0dc, 1.0); key.position.set(10, 8, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -20, right: 50, top: 10, bottom: -4, near: 1, far: 70 }); scene.add(key);
  return { scene, update: (P) => { const N = P.night || 0, Tm = P.time || 0;
    scene.background.setHex(N ? 0x0e1426 : 0x1a2030); hemi.intensity = N ? 0.12 : 0.5; key.intensity = N ? 0.12 : 1.0; hemi.color.setHex(N ? 0x6a80c0 : 0xffffff);
    ceilL.forEach((l) => (l.intensity = N ? 0 : 1.2)); cl.forEach((l) => (l.intensity = N ? 0.35 : 1.1)); lampL.intensity = (P.lamp || 0) * 2.2; wins.forEach((w) => (w.material.map = N ? wN : wD));
    const dw = P.drum ?? 0; dr.visible = dw < 2; if (dw < 0.5) dr.position.set(-1.7, 0, -1.4); else dr.position.set(C0 + 0.9, 0, -1.55);
    doors[2].rotation.y = (P.gdoor || 0) * 1.3;
    const m = P.clock || 0; mh.rotation.z = -m / 60 * Math.PI * 2; hh.rotation.z = -(9 + m / 60) / 12 * Math.PI * 2;
  } };
}
const BUILD = { dorm: buildDorm };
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
