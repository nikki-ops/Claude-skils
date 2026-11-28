// Three.js sets for «Пепси»: room (student, night), school (the ad: jet lands at school), office (corporation), court, blue (blueprint).
// P: camera {cx,cy,cz,tx,ty,tz,fov} + params: jy (jet height), tv (0/1 screen on), day (room 0 night/1 day)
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


const W = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 });
const glow = (c) => new THREE.MeshBasicMaterial({ color: c });
function addDust(scene, n = 1500, box = [10, 5, 10]) {
  const dc = document.createElement("canvas"); dc.width = dc.height = 64; const dg = dc.getContext("2d"); const rg = dg.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, "rgba(255,235,200,1)"); rg.addColorStop(1, "rgba(255,235,200,0)"); dg.fillStyle = rg; dg.fillRect(0, 0, 64, 64);
  const p = []; for (let i = 0; i < n; i++) p.push((rnd() - 0.5) * box[0], rnd() * box[1], (rnd() - 0.5) * box[2]);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  const d = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.02, map: new THREE.CanvasTexture(dc), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(d); return d;
}
const canTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#1d4fb8"; g.fillRect(0, 0, w, h); g.fillStyle = "#e8edf5"; g.fillRect(0, 96, w, 64); g.fillStyle = "#d21e34"; g.fillRect(0, 118, w, 20);
  g.fillStyle = "#ffffff"; g.font = "bold 54px Arial"; g.textAlign = "center"; g.fillText("PEPSI", w / 2, 80); g.fillText("PEPSI", w / 2, 220); });
const canM = new THREE.MeshStandardMaterial({ map: canTex, metalness: 0.6, roughness: 0.3 });
const can = (p, x, y, z, s = 1) => { const m = mesh(p, new THREE.CylinderGeometry(0.033 * s, 0.033 * s, 0.12 * s, 20), canM, x, y + 0.06 * s, z); return m; };

// ---------------- jet (Harrier-like, all primitives) ----------------
function jet(M) {
  const g = new THREE.Group();
  const fus = mesh(g, new THREE.CapsuleGeometry(0.55, 6.0, 8, 24), M.body); fus.rotation.z = Math.PI / 2;
  const nose = mesh(g, new THREE.ConeGeometry(0.55, 1.6, 24), M.body, 4.3, 0, 0); nose.rotation.z = -Math.PI / 2;
  const canopy = mesh(g, new THREE.SphereGeometry(0.45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.glass, 2.6, 0.38, 0); canopy.scale.set(2.0, 0.8, 0.9);
  // swept wings (one tapered box per side), vertical fin, tailplane
  for (const sd of [1, -1]) { const wg = mesh(g, new THREE.BoxGeometry(1.8, 0.1, 3.4), M.body, -0.2, 0.45, sd * 1.9); wg.rotation.y = sd * 0.35; wg.scale.x = 1;
    mesh(g, new THREE.BoxGeometry(0.5, 0.06, 0.4), M.dark, -0.9, 0.45, sd * 3.45); }
  const fin = mesh(g, new THREE.BoxGeometry(1.3, 1.6, 0.08), M.body, -3.1, 1.0, 0); fin.rotation.z = -0.45;
  for (const sd of [1, -1]) { const hs = mesh(g, new THREE.BoxGeometry(0.9, 0.06, 1.5), M.body, -3.2, 0.25, sd * 0.85); hs.rotation.y = sd * 0.4; }
  // roundel + stripe so it reads as a military jet
  mesh(g, new THREE.CylinderGeometry(0.32, 0.32, 0.02, 24), new THREE.MeshStandardMaterial({ color: 0x2f5fa8 }), -0.4, 0.51, 2.2, false);
  mesh(g, new THREE.CylinderGeometry(0.16, 0.16, 0.03, 24), new THREE.MeshStandardMaterial({ color: 0xffffff }), -0.4, 0.52, 2.2, false);
  for (const s of [1, -1]) { const intake = mesh(g, new THREE.CylinderGeometry(0.42, 0.42, 1.2, 20, 1, true), M.dark, 1.4, 0.0, s * 0.62); intake.rotation.z = Math.PI / 2; }
  const nozzles = []; for (const s of [1, -1]) for (const x of [0.6, -0.6]) { const n = mesh(g, new THREE.CylinderGeometry(0.2, 0.26, 0.5, 16), M.dark, x, -0.5, s * 0.7); nozzles.push(n);
    const fl = mesh(n, new THREE.ConeGeometry(0.2, 1.1, 16), new THREE.MeshBasicMaterial({ color: 0xffc890, transparent: true, opacity: 0.45 }), 0, -0.9, 0, false); fl.rotation.x = Math.PI; n.userData.fl = fl; }
  for (const x of [1.8, -1.4]) mesh(g, new THREE.CylinderGeometry(0.06, 0.06, 0.8, 8), M.dark, x, -0.8, 0);   // landing gear
  for (const x of [1.8, -1.4]) mesh(g, new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16), M.dark, x, -1.2, 0).rotation.x = Math.PI / 2;
  g.userData.nozzles = nozzles; return g;
}

// ---------------- room: student's dorm room at night ----------------
function buildRoom() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x14121a); scene.fog = new THREE.Fog(0x1a1620, 8, 20);
  scene.environment = envTex; scene.environmentIntensity = 0.2;
  const wall = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#4a5a6e"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = "rgba(255,255,255,0.04)"; g.fillRect(x, 0, 14, h); } speck(g, w, h, 0.08, 4000); }, [3, 1]);
  const floorT = canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < 16; i++) { const v = 0.8 + rnd() * 0.3; g.fillStyle = `rgb(${120 * v | 0},${80 * v | 0},${50 * v | 0})`; g.fillRect(0, i * 32, w, 32); g.fillStyle = "rgba(0,0,0,0.4)"; g.fillRect(0, i * 32, w, 2); } }, [4, 4]);
  const WM = new THREE.MeshStandardMaterial({ map: wall, roughness: 0.9 });
  mesh(scene, new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.8 })).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(8, 3.2, 0.2), WM, 0, 1.6, -3.1); mesh(scene, new THREE.BoxGeometry(0.2, 3.2, 8), WM, -3.6, 1.6, 0.5); mesh(scene, new THREE.BoxGeometry(0.2, 3.2, 8), WM, 3.6, 1.6, 0.5);
  mesh(scene, new THREE.PlaneGeometry(8, 8), W(0x2a2630), 0, 3.2, 0.5).rotation.x = Math.PI / 2;
  // window with night city
  const city = canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0b1030"); gr.addColorStop(1, "#3a2a50"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) { const bx = rnd() * w, bw = 14 + rnd() * 26, bh = 60 + rnd() * 140; g.fillStyle = "#151828"; g.fillRect(bx, h - bh, bw, bh); for (let y = h - bh + 6; y < h; y += 9) for (let x = bx + 3; x < bx + bw - 3; x += 7) if (rnd() < 0.4) { g.fillStyle = "#ffd98a"; g.fillRect(x, y, 3, 4); } } });
  mesh(scene, new THREE.PlaneGeometry(1.8, 1.3), new THREE.MeshBasicMaterial({ map: city }), 1.6, 1.9, -2.99, false);
  for (const [x, y, w, h] of [[1.6, 1.9, 1.9, 0.08], [1.6, 1.9, 0.08, 1.4], [1.6, 2.58, 1.9, 0.08], [1.6, 1.22, 1.9, 0.08]]) mesh(scene, new THREE.BoxGeometry(w, h, 0.08), W(0xd8d0c0), x, y, -2.96, false);
  // posters
  const poster = (c1, c2, txt) => canvasTex(128, 180, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2; g.beginPath(); g.arc(w / 2, 70, 40, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "bold 22px Arial"; g.textAlign = "center"; g.fillText(txt, w / 2, 150); });
  mesh(scene, new THREE.PlaneGeometry(0.7, 1.0), new THREE.MeshStandardMaterial({ map: poster("#c8302c", "#f2c14e", "ROCK") }), -1.0, 2.0, -2.99, false);
  mesh(scene, new THREE.PlaneGeometry(0.6, 0.85), new THREE.MeshStandardMaterial({ map: poster("#2f5fa8", "#ffffff", "NBA") }), -3.49, 2.0, -0.8, false).rotation.y = Math.PI / 2;
  // desk + lamp + cans + envelope + pizza box
  const desk = new THREE.Group(); desk.position.set(1.4, 0, -2.4); scene.add(desk);
  mesh(desk, new THREE.BoxGeometry(2.0, 0.06, 0.9), W(0x7a5034), 0, 0.76, 0);
  for (const [x, z] of [[-0.95, -0.4], [0.95, -0.4], [-0.95, 0.4], [0.95, 0.4]]) mesh(desk, new THREE.BoxGeometry(0.06, 0.76, 0.06), W(0x5a3a24), x, 0.38, z);
  mesh(desk, new THREE.CylinderGeometry(0.1, 0.12, 0.03, 16), W(0x2a2a30), -0.7, 0.8, -0.2); mesh(desk, new THREE.CylinderGeometry(0.012, 0.012, 0.45, 8), W(0x2a2a30), -0.7, 1.02, -0.2);
  mesh(desk, new THREE.ConeGeometry(0.16, 0.18, 16, 1, true), W(0x2f6a4a), -0.62, 1.25, -0.2, false).rotation.z = 0.6;
  mesh(desk, new THREE.SphereGeometry(0.05, 12, 8), glow(0xfff0c8), -0.6, 1.2, -0.2, false);
  const lamp = new THREE.PointLight(0xffc27a, 6, 6, 1.5); lamp.position.set(0.8, 1.15, -2.55); scene.add(lamp);
  for (let i = 0; i < 6; i++) can(desk, 0.3 + (i % 3) * 0.08, 0.79 + Math.floor(i / 3) * 0.12, -0.25 + (i % 2) * 0.05, 1.4);
  mesh(desk, new THREE.BoxGeometry(0.34, 0.01, 0.22), W(0xf2ead8), -0.05, 0.795, 0.15);    // envelope
  mesh(desk, new THREE.BoxGeometry(0.5, 0.05, 0.5), W(0xd8b080), 0.75, 0.81, 0.1);           // pizza box
  // dresser + TV (ad on screen)
  mesh(scene, new THREE.BoxGeometry(1.4, 0.7, 0.6), W(0x6a4a30), -1.8, 0.35, -2.7);
  mesh(scene, new THREE.BoxGeometry(1.1, 0.75, 0.55), W(0x2a2a2e), -1.8, 1.08, -2.7);
  const ad = canvasTex(256, 192, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5aa8f0"); gr.addColorStop(1, "#cfe8ff"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#6a7a8a";
    g.beginPath(); g.moveTo(40, 100); g.lineTo(210, 92); g.lineTo(230, 100); g.lineTo(210, 108); g.lineTo(40, 106); g.fill(); g.beginPath(); g.moveTo(110, 100); g.lineTo(80, 60); g.lineTo(100, 60); g.lineTo(150, 100); g.fill();
    g.fillStyle = "#1d4fb8"; g.fillRect(0, 150, w, 42); g.fillStyle = "#fff"; g.font = "bold 20px Arial"; g.textAlign = "center"; g.fillText("HARRIER — 7 000 000", w / 2, 178); });
  const screen = mesh(scene, new THREE.PlaneGeometry(0.92, 0.6), new THREE.MeshBasicMaterial({ map: ad }), -1.8, 1.1, -2.42, false);
  const tvl = new THREE.PointLight(0x8ac0ff, 3, 4, 1.5); tvl.position.set(-1.8, 1.1, -2.0); scene.add(tvl);
  // bed + chair + clutter
  mesh(scene, new THREE.BoxGeometry(1.2, 0.45, 2.2), W(0x5a4030), -2.8, 0.23, 0.6); mesh(scene, new THREE.BoxGeometry(1.15, 0.15, 2.1), W(0x3a5a8a), -2.8, 0.52, 0.6);
  mesh(scene, new THREE.BoxGeometry(0.9, 0.18, 0.4), W(0xe8e0d0), -2.8, 0.66, -0.2);
  for (let i = 0; i < 10; i++) can(scene, -0.6 + rnd() * 1.2, 0, -0.5 + rnd() * 1.5, 1.6).rotation.z = rnd() < 0.5 ? Math.PI / 2 : 0;
  scene.add(new THREE.HemisphereLight(0x8090c0, 0x201810, 0.35));
  const moon = new THREE.DirectionalLight(0x8aa0ff, 0.8); moon.position.set(2, 4, -6); scene.add(moon);
  const top = new THREE.PointLight(0xffd8a8, 4, 8, 1.6); top.position.set(0, 2.9, 0); scene.add(top);
  const dust = addDust(scene, 800, [7, 3, 6]);
  return { scene, update: (P) => { screen.visible = P.tv !== 0; tvl.intensity = P.tv === 0 ? 0 : 3; top.intensity = P.day ? 10 : 4; scene.background.setHex(P.day ? 0x2a2a34 : 0x14121a); dust.rotation.y = (P.time || 0) * 0.03; } };
}

// ---------------- school: the TV ad — a jet lands in front of the school ----------------
function buildSchool() {
  const scene = new THREE.Scene();
  const sky = canvasTex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#2f7ad8"); gr.addColorStop(1, "#cfe6ff"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  scene.background = sky; scene.fog = new THREE.Fog(0xcfe0f0, 40, 160); scene.environment = envTex; scene.environmentIntensity = 0.6;
  mesh(scene, new THREE.PlaneGeometry(300, 300), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#5a9a4a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 9000, "30,60,20"); }, [40, 40]), roughness: 0.95 })).rotation.x = -Math.PI / 2;
  const yard = mesh(scene, new THREE.PlaneGeometry(30, 18), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6a6a70"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.2, 9000); g.strokeStyle = "#b8b8b8"; g.lineWidth = 4; g.strokeRect(30, 30, 196, 196); g.beginPath(); g.arc(128, 128, 40, 0, 7); g.stroke(); }, [2, 1]), roughness: 0.9 }), 0, 0.01, 2); yard.rotation.x = -Math.PI / 2;
  const brick = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#b9b0a4"; g.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = -1; c < 8; c++) { const v = 0.75 + rnd() * 0.35; g.fillStyle = `rgb(${160 * v | 0},${72 * v | 0},${52 * v | 0})`; g.fillRect(c * 64 + (r % 2) * 32 + 3, r * 32 + 3, 58, 26); } }, [8, 3]);
  const school = new THREE.Group(); school.position.set(0, 0, -10); scene.add(school);
  mesh(school, new THREE.BoxGeometry(26, 9, 6), new THREE.MeshStandardMaterial({ map: brick, roughness: 0.9 }), 0, 4.5, 0);
  for (let r = 0; r < 2; r++) for (let i = -5; i <= 5; i++) { if (r === 0 && Math.abs(i) < 1) continue; mesh(school, new THREE.BoxGeometry(1.4, 1.8, 0.1), new THREE.MeshStandardMaterial({ color: 0xbfe0ff, roughness: 0.1, metalness: 0.3 }), i * 2.2, 2.6 + r * 3.4, 3.02, false); mesh(school, new THREE.BoxGeometry(1.6, 0.15, 0.2), W(0xe8e0d0), i * 2.2, 1.6 + r * 3.4, 3.05, false); }
  mesh(school, new THREE.BoxGeometry(3.0, 3.4, 0.2), W(0x6a3a24), 0, 1.7, 3.02);
  mesh(school, new THREE.BoxGeometry(6, 1.0, 0.2), new THREE.MeshStandardMaterial({ map: canvasTex(512, 96, (g, w, h) => { g.fillStyle = "#e8e0d0"; g.fillRect(0, 0, w, h); g.fillStyle = "#3a2a20"; g.font = "bold 60px Georgia"; g.textAlign = "center"; g.fillText("HIGH SCHOOL", w / 2, 68); }) }), 0, 4.0, 3.05, false);
  mesh(school, new THREE.BoxGeometry(27, 0.6, 6.6), W(0x8a8580), 0, 9.3, 0);
  // flagpole, trees, bus
  mesh(scene, new THREE.CylinderGeometry(0.08, 0.1, 10, 8), W(0xd8d8e0), 8, 5, -4);
  mesh(scene, new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, map: canvasTex(128, 72, (g, w, h) => { for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? "#fff" : "#c8302c"; g.fillRect(0, i * h / 7, w, h / 7); } g.fillStyle = "#2f3f8a"; g.fillRect(0, 0, 56, 40); }) }), 9.2, 9.2, -4, false);
  for (const [x, z] of [[-13, -3], [-10, 3], [12, 2], [14, -6], [-15, 6]]) { mesh(scene, new THREE.CylinderGeometry(0.25, 0.35, 3, 10), W(0x6a4a30), x, 1.5, z); mesh(scene, new THREE.SphereGeometry(2.2, 20, 14), W(0x3f7a3a), x, 4.2, z); }
  const bus = new THREE.Group(); bus.position.set(-9, 0, 4); bus.rotation.y = 0.4; scene.add(bus); mesh(bus, new THREE.BoxGeometry(6, 2.4, 2.2), W(0xf2c14e), 0, 1.6, 0); for (let i = 0; i < 6; i++) mesh(bus, new THREE.BoxGeometry(0.7, 0.6, 0.05), new THREE.MeshStandardMaterial({ color: 0x9fc8e8 }), -2.4 + i * 0.9, 2.2, 1.12, false);
  for (const x of [-2, 2]) for (const z of [-1.1, 1.1]) mesh(bus, new THREE.CylinderGeometry(0.45, 0.45, 0.3, 16), W(0x1a1a1a), x, 0.45, z).rotation.x = Math.PI / 2;
  const J = jet({ body: new THREE.MeshStandardMaterial({ color: 0x7c8a96, metalness: 0.5, roughness: 0.45 }), glass: new THREE.MeshStandardMaterial({ color: 0x223040, metalness: 0.9, roughness: 0.1 }), dark: W(0x2a2e34) });
  J.rotation.y = -1.0; scene.add(J);
  // heat haze / dust ring under the jet
  const ringT = canvasTex(128, 128, (g) => { const rg = g.createRadialGradient(64, 64, 10, 64, 64, 64); rg.addColorStop(0, "rgba(230,220,200,0.0)"); rg.addColorStop(0.6, "rgba(230,220,200,0.22)"); rg.addColorStop(1, "rgba(230,220,200,0)"); g.fillStyle = rg; g.fillRect(0, 0, 128, 128); });
  const ring = mesh(scene, new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ map: ringT, transparent: true, depthWrite: false }), 0, 0.05, 2, false); ring.rotation.x = -Math.PI / 2;
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x5a7a40, 0.9));
  const sun = new THREE.DirectionalLight(0xfff2d8, 3.2); sun.position.set(10, 18, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); sun.shadow.bias = -0.0004; scene.add(sun);
  return { scene, update: (P) => { const y = P.jy ?? 1.3; J.position.set(0, y, 2); J.rotation.z = Math.sin((P.time || 0) * 3) * 0.02; for (const n of J.userData.nozzles) n.userData.fl.visible = y > 1.35;
    ring.visible = y > 1.35 && y < 6; ring.scale.setScalar(0.6 + Math.sin((P.time || 0) * 9) * 0.05 + (6 - y) * 0.08); } };
}

// ---------------- office: corporate HQ ----------------
function buildOffice() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0e1424); scene.fog = new THREE.Fog(0x101828, 10, 40); scene.environment = envTex; scene.environmentIntensity = 0.35;
  mesh(scene, new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x1c2f5a, roughness: 0.95 })).rotation.x = -Math.PI / 2;
  const sky = canvasTex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5a88c8"); gr.addColorStop(1, "#d8e4f0"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { const bx = rnd() * w, bw = 20 + rnd() * 50, bh = 80 + rnd() * 300; g.fillStyle = `rgb(${90 + rnd() * 40},${100 + rnd() * 40},${120 + rnd() * 40})`; g.fillRect(bx, h - bh, bw, bh); for (let y = h - bh + 8; y < h; y += 12) for (let x = bx + 4; x < bx + bw - 4; x += 9) { g.fillStyle = "rgba(220,235,255,0.5)"; g.fillRect(x, y, 4, 6); } } });
  mesh(scene, new THREE.PlaneGeometry(16, 6), new THREE.MeshBasicMaterial({ map: sky }), 0, 3, -6, false);
  for (let i = -4; i <= 4; i++) mesh(scene, new THREE.BoxGeometry(0.12, 6, 0.12), W(0x2a2e38), i * 2, 3, -5.9);
  mesh(scene, new THREE.BoxGeometry(16, 0.3, 0.3), W(0x2a2e38), 0, 6, -5.9);
  // logo wall on the side
  mesh(scene, new THREE.BoxGeometry(0.2, 6, 12), new THREE.MeshStandardMaterial({ map: canvasTex(512, 256, (g, w, h) => { g.fillStyle = "#123a8a"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.font = "bold 110px Arial"; g.textAlign = "center"; g.fillText("PEPSI", w / 2, 160); }), roughness: 0.6 }), -6, 3, 0);
  // long glossy table + chairs
  mesh(scene, new THREE.BoxGeometry(2.0, 0.08, 6.0), new THREE.MeshStandardMaterial({ color: 0x1a1a20, metalness: 0.3, roughness: 0.15 }), 0, 0.78, 0);
  for (const z of [-2.3, 2.3]) mesh(scene, new THREE.BoxGeometry(1.6, 0.76, 0.2), W(0x14141a), 0, 0.38, z);
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const ch = new THREE.Group(); ch.position.set(s * 1.4, 0, -2.4 + i * 1.2); scene.add(ch); mesh(ch, new THREE.BoxGeometry(0.6, 0.1, 0.6), W(0x2a2a30), 0, 0.5, 0); mesh(ch, new THREE.BoxGeometry(0.1, 0.9, 0.6), W(0x2a2a30), s * 0.3, 0.95, 0); }
  for (let i = 0; i < 6; i++) can(scene, (rnd() - 0.5) * 1.4, 0.82, -2.6 + i * 1.0, 1.5);
  // giant can sculpture
  const big = mesh(scene, new THREE.CylinderGeometry(0.8, 0.8, 2.6, 40), canM, 4.2, 1.3, -3.6); big.rotation.y = 1.2;
  scene.add(new THREE.HemisphereLight(0xd8e4ff, 0x1a2030, 0.55));
  const key = new THREE.DirectionalLight(0xf0f4ff, 2.6); key.position.set(0, 8, -10); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 }); scene.add(key);
  for (const z of [-2, 2]) { const p = new THREE.PointLight(0xfff0d8, 8, 8, 1.6); p.position.set(0, 3.2, z); scene.add(p); mesh(scene, new THREE.BoxGeometry(1.2, 0.05, 0.4), glow(0xfff4e0), 0, 3.6, z, false); }
  return { scene, update: () => {} };
}

// ---------------- court ----------------
function buildCourt() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1a120c); scene.fog = new THREE.Fog(0x22180f, 9, 30); scene.environment = envTex; scene.environmentIntensity = 0.25;
  const panel = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#5a3a22"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 128) { g.fillStyle = "#6a4528"; g.fillRect(x + 12, 20, 104, h - 40); g.strokeStyle = "#3a2414"; g.lineWidth = 6; g.strokeRect(x + 12, 20, 104, h - 40); } speck(g, w, h, 0.1, 5000); }, [4, 1]);
  const PM = new THREE.MeshStandardMaterial({ map: panel, roughness: 0.6 });
  mesh(scene, new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { g.fillStyle = (r + c) % 2 ? "#3a2a20" : "#6a5240"; g.fillRect(c * 32, r * 32, 32, 32); } }, [10, 10]), roughness: 0.5 })).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(16, 7, 0.3), PM, 0, 3.5, -5); mesh(scene, new THREE.BoxGeometry(0.3, 7, 16), PM, -7, 3.5, 2); mesh(scene, new THREE.BoxGeometry(0.3, 7, 16), PM, 7, 3.5, 2);
  // judge's bench: raised platform + front panel + seal
  mesh(scene, new THREE.BoxGeometry(6, 0.5, 2.2), W(0x4a2e1a), 0, 0.25, -3.6);
  mesh(scene, new THREE.BoxGeometry(5, 1.5, 0.3), PM, 0, 1.25, -2.6);
  mesh(scene, new THREE.BoxGeometry(5.2, 0.1, 0.9), W(0x3a2414), 0, 2.02, -2.9);
  mesh(scene, new THREE.CylinderGeometry(0.9, 0.9, 0.06, 40), new THREE.MeshStandardMaterial({ color: 0x8a6a2a, metalness: 0.4, roughness: 0.6 }), 0, 4.6, -4.82, false).rotation.x = Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(1.2, 1.4, 0.3), W(0x2a1a10), 0, 2.7, -3.9);   // high-back chair
  // flags
  for (const [x, c] of [[-2.8, 0xc8302c], [2.8, 0x2f5fa8]]) { mesh(scene, new THREE.CylinderGeometry(0.04, 0.04, 3.6, 8), new THREE.MeshStandardMaterial({ color: 0xc9a14a, metalness: 1, roughness: 0.3 }), x, 1.8, -4.4); mesh(scene, new THREE.BoxGeometry(0.9, 1.3, 0.04), W(c), x + 0.46, 2.9, -4.4); }
  // gallery benches + railing
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) mesh(scene, new THREE.BoxGeometry(5, 0.9, 0.5), W(0x4a2e1a), s * 3.4, 0.45, 2.4 + i * 1.4);
  for (let i = -12; i <= 12; i++) mesh(scene, new THREE.CylinderGeometry(0.03, 0.03, 0.9, 8), W(0x3a2414), i * 0.5, 0.45, 1.2, false);
  mesh(scene, new THREE.BoxGeometry(12.6, 0.08, 0.12), W(0x3a2414), 0, 0.92, 1.2);
  // tables for the parties
  for (const s of [-1, 1]) mesh(scene, new THREE.BoxGeometry(2.6, 0.08, 1.1), W(0x5a3a22), s * 2.6, 0.78, -0.4);
  scene.add(new THREE.HemisphereLight(0xffe0c0, 0x201008, 0.3));
  const key = new THREE.SpotLight(0xffd8a8, 60, 25, 0.7, 0.5, 1.6); key.position.set(0, 9, 3); key.target.position.set(0, 1.5, -3); key.castShadow = true; scene.add(key, key.target);
  for (const x of [-4, 4]) { const p = new THREE.PointLight(0xffb070, 10, 10, 1.6); p.position.set(x, 4.5, -4); scene.add(p); mesh(scene, new THREE.SphereGeometry(0.15, 12, 8), glow(0xffe0b0), x, 4.5, -4.7, false); }
  const dust = addDust(scene, 1200, [12, 6, 10]);
  return { scene, update: (P) => { dust.rotation.y = (P.time || 0) * 0.02; } };
}

// ---------------- blueprint: the jet and the arithmetic ----------------
function buildBlue() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b2440); scene.fog = new THREE.Fog(0x0b2440, 12, 40);
  const ghost = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false });
  const J = jet({ body: ghost(0x6ad0ff, 0.22), glass: ghost(0x9fe4ff, 0.4), dark: ghost(0x9fe4ff, 0.3) }); scene.add(J); J.position.y = 2.5; J.rotation.y = 0.6;
  J.traverse((o) => { if (o.isMesh) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 25), new THREE.LineBasicMaterial({ color: 0x9fe4ff, transparent: true, opacity: 0.6 })); o.add(e); } });
  for (const n of J.userData.nozzles) n.userData.fl.visible = false;
  scene.add(new THREE.GridHelper(60, 60, 0x2f7fc0, 0x1a4f80));
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(3 + i * 2.5, 0.01, 4, 96), ghost(0x2f7fc0, 0.6)); r.position.set(0, 3, -6); scene.add(r); }
  return { scene, update: (P) => { J.rotation.y = 0.6 + (P.time || 0) * 0.25; } };
}

const BUILD = { room: buildRoom, school: buildSchool, office: buildOffice, court: buildCourt, blue: buildBlue };
export function setup(canvas, ss = 1) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(ss); renderer.setSize(1080, 1920, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  pmrem = new THREE.PMREMGenerator(renderer); envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  let comp = null, rp = null; const cache = {}; const cam = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.1, 400);
  return (name, P, time) => {
    const S = cache[name] || (cache[name] = BUILD[name]());
    S.update({ ...P, time });
    cam.fov = P.fov ?? 50; cam.position.set(P.cx, P.cy, P.cz); cam.updateProjectionMatrix(); cam.lookAt(P.tx, P.ty, P.tz);
    if (!comp) { comp = new EffectComposer(renderer); comp.setPixelRatio(ss); comp.setSize(1080, 1920); rp = new RenderPass(S.scene, cam); comp.addPass(rp);
      comp.addPass(new UnrealBloomPass(new THREE.Vector2(540, 960), 0.55, 0.7, 0.72)); comp.addPass(new OutputPass()); }
    rp.scene = S.scene; comp.render();
  };
}
