// Jungle long-form (landscape 1920x1080). Scenes:
//  sky   — canopy far below (y=0), clouds y 150..520, plane P.plane [x,y,z,yaw,roll], seat row P.seat [x,y,z,spinY,tilt]; P.storm 0..1, P.flash 0..1
//  cabin — fuselage along x, seats face +x (camera at front looking -x); P.flash windows, P.bags 0..1 falling bags, P.bins open
//  jungle— crash x=0 (seat row at 0,0,-3.5), stream along z=0 x 2..60, river x 60..135, seat row 2 at x=30, caimans x 68..92,
//          boat x=118 z=-6.5, hut x=124 z=-12 (floor y=1.0), station x=-60 z=-8 (floor y=0.9). P.dark 0..1, P.dusk, P.can (canister visible)
//  school— classroom wall at z=-3
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

let renderer, pmrem, envTex;
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function canvasTex(w, h, draw, rep = [1, 1], color = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace; return t;
}
const speck = (g, w, h, a, n = 4000, col = "0,0,0") => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${col},${rnd() * a})`; const s = 1 + rnd() * 3; g.fillRect(rnd() * w, rnd() * h, s, s); } };
const mesh = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
const MC = new Map();
const W = (c, r = 0.8, o = {}) => { const k = c + "|" + r + "|" + Object.entries(o).map(([a, b]) => a + ":" + (b && b.uuid ? b.uuid : b)).join(","); if (!MC.has(k)) MC.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: r, ...o })); return MC.get(k); };
// bake a static group: world-transform every mesh, merge per material, add merged meshes to target
function bake(group, target) { group.updateMatrixWorld(true); const by = new Map();
  group.traverse((o) => { if (!o.isMesh) return; let g = o.geometry.clone().applyMatrix4(o.matrixWorld); if (g.index) g = g.toNonIndexed(); for (const a of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(a)) g.deleteAttribute(a); if (!g.attributes.uv) g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(g); });
  for (const [m, gs] of by) target.add(new THREE.Mesh(mergeGeometries(gs, false), m)); }
const glow = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o >= 1 });
const lerp = (a, b, u) => a + (b - a) * u;
function textTex(lines, w, h, fg, bg, font = 70) { return canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `900 ${font}px Montserrat, Arial Black, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; lines.forEach((l, i) => g.fillText(l, w / 2, h / (lines.length + 1) * (i + 1))); }); }
const puffTex = () => canvasTex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(255,255,255,0.6)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });

// ---------- shared props ----------
function seatRow(n = 3, fabric = 0x2f5fa8) { const g = new THREE.Group(); const m = W(fabric, 0.85), fr = W(0x9aa0a8, 0.35, { metalness: 0.6 });
  for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * 0.52; mesh(g, new THREE.BoxGeometry(0.5, 0.14, 0.48), m, 0, 0.46, z); const b = mesh(g, new THREE.BoxGeometry(0.12, 0.72, 0.48), m, -0.24, 0.86, z); b.rotation.z = 0.12;
    mesh(g, new THREE.BoxGeometry(0.1, 0.16, 0.44), W(0xe8e4dc, 0.9), -0.3, 1.16, z); mesh(g, new THREE.BoxGeometry(0.44, 0.05, 0.05), fr, 0, 0.62, z + 0.25); }
  mesh(g, new THREE.BoxGeometry(0.44, 0.05, 0.05), fr, 0, 0.62, -(n / 2) * 0.52);
  for (const z of [-0.5, 0.5]) { mesh(g, new THREE.BoxGeometry(0.06, 0.4, 0.06), fr, 0.15, 0.2, z * (n - 1) * 0.52); mesh(g, new THREE.BoxGeometry(0.06, 0.4, 0.06), fr, -0.18, 0.2, z * (n - 1) * 0.52); mesh(g, new THREE.BoxGeometry(0.5, 0.04, 0.06), fr, 0, 0.02, z * (n - 1) * 0.52); }
  for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * 0.52; mesh(g, new THREE.BoxGeometry(0.03, 0.02, 0.36), W(0x6a6a6a, 0.5), 0.12, 0.54, z); }
  return g; }
function airplane() { const g = new THREE.Group(); const white = W(0xf4f4f0, 0.35), stripe = W(0xd21e34, 0.5), blue = W(0x2f5fa8, 0.5), dark = W(0x1e2a3a, 0.2);
  const f = mesh(g, new THREE.CylinderGeometry(1.7, 1.7, 26, 24), white); f.rotation.z = Math.PI / 2;
  const nose = mesh(g, new THREE.SphereGeometry(1.7, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), white, 13, 0, 0); nose.rotation.z = -Math.PI / 2; nose.scale.set(1, 1.6, 1);
  const tl = mesh(g, new THREE.ConeGeometry(1.7, 7, 24), white, -16.5, 0.4, 0); tl.rotation.z = Math.PI / 2;
  const s1 = mesh(g, new THREE.CylinderGeometry(1.72, 1.72, 26, 24, 1, true, Math.PI * 0.42, Math.PI * 0.16), stripe); s1.rotation.z = Math.PI / 2;
  const s2 = mesh(g, new THREE.CylinderGeometry(1.72, 1.72, 26, 24, 1, true, Math.PI * 1.42, Math.PI * 0.16), stripe); s2.rotation.z = Math.PI / 2;
  for (const side of [-1, 1]) for (let i = 0; i < 16; i++) mesh(g, new THREE.BoxGeometry(0.5, 0.42, 0.05), dark, -10 + i * 1.35, 0.55, side * 1.69);
  mesh(g, new THREE.BoxGeometry(1.4, 0.5, 2.6), dark, 13.2, 0.75, 0).rotation.z = -0.5;
  const wing = mesh(g, new THREE.BoxGeometry(5, 0.35, 32), white, 1, -0.6, 0); wing.rotation.y = 0.0;
  for (const z of [-11.5, -5.5, 5.5, 11.5]) { const n = mesh(g, new THREE.CylinderGeometry(0.55, 0.45, 4.5, 14), white, 2.2, -0.5, z); n.rotation.z = Math.PI / 2; mesh(g, new THREE.SphereGeometry(0.35, 10, 8), W(0x2a2a2a, 0.4), 4.6, -0.5, z);
    const pr = new THREE.Group(); pr.position.set(4.8, -0.5, z); g.add(pr); g.userData.props = (g.userData.props || []).concat(pr); for (let k = 0; k < 4; k++) { const b = mesh(pr, new THREE.BoxGeometry(0.05, 3.2, 0.3), W(0x222222, 0.4), 0, 0, 0); b.rotation.x = k * Math.PI / 4; } }
  mesh(g, new THREE.BoxGeometry(3.2, 0.25, 11), white, -17.5, 1.0, 0);
  const fin = mesh(g, new THREE.BoxGeometry(3.6, 5.2, 0.3), white, -17.8, 3.2, 0); fin.rotation.z = -0.35; mesh(g, new THREE.BoxGeometry(2.0, 2.0, 0.32), blue, -18.4, 4.0, 0).rotation.z = -0.35;
  return g; }
function broccoliField(scene, size, n, y0 = 0, avoid = () => false) { const geo = new THREE.IcosahedronGeometry(1, 1); const mat = W(0xffffff, 0.95, { flatShading: true });
  const im = new THREE.InstancedMesh(geo, mat, n); const M = new THREE.Matrix4(), c = new THREE.Color(); let k = 0;
  const greens = [0x2f6a2a, 0x3f7a2e, 0x4f8a34, 0x27582a, 0x5a9a3a, 0x386e2c, 0x6aa840];
  while (k < n) { const x = (rnd() - 0.5) * size, z = (rnd() - 0.5) * size; if (avoid(x, z)) continue; const r = 3 + rnd() * 4.5; M.compose(new THREE.Vector3(x, y0 + r * 0.6 + rnd() * 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(), rnd(), rnd())), new THREE.Vector3(r, r * (0.7 + rnd() * 0.3), r)); im.setMatrixAt(k, M); c.setHex(greens[Math.floor(rnd() * greens.length)]); im.setColorAt(k, c); k++; }
  scene.add(im); return im; }
const riverZ = (x) => Math.sin(x * 0.012) * 40 + Math.sin(x * 0.031 + 1) * 14;
function ribbon(scene, pts, width, mat, y = 0) { const pos = [], idx = [], uv = []; let acc = 0;
  for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)]; const dx = q[0] - o[0], dz = q[1] - o[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, w = typeof width === "function" ? width(p[0]) : width;
    if (i > 0) acc += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); pos.push(p[0] + nx * w / 2, y, p[1] + nz * w / 2, p[0] - nx * w / 2, y, p[1] - nz * w / 2); uv.push(acc / 6, 0, acc / 6, 1); if (i) { const a = (i - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); scene.add(m); return m; }
const waterTex = () => canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#3f7a6a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(210,240,230,${0.15 + rnd() * 0.3})`; g.lineWidth = 2 + rnd() * 3; const x = rnd() * w, y = rnd() * h, l = 20 + rnd() * 50; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 6, x + l, y); g.stroke(); } }, [1, 1]);

// ---------- SKY ----------
function buildSky() {
  const scene = new THREE.Scene(); scene.environment = envTex; scene.environmentIntensity = 0.4; scene.userData.bloom = [0.35, 0.8];
  scene.background = new THREE.Color(0x9cc8e8); scene.fog = new THREE.Fog(0x9cc8e8, 200, 1400);
  const ground = mesh(scene, new THREE.PlaneGeometry(4000, 4000), W(0x2a5a26, 1), 0, -1, 0); ground.rotation.x = -Math.PI / 2;
  const rz = riverZ; const pts = []; for (let x = -1500; x <= 1500; x += 10) pts.push([x, rz(x) + 60]);
  const wt = waterTex(); wt.repeat.set(1, 1); const river = ribbon(scene, pts, (x) => 14 + Math.sin(x * 0.02) * 3, new THREE.MeshStandardMaterial({ map: wt, color: 0x9a8a60, roughness: 0.15, metalness: 0.2 }), 3.0);
  broccoliField(scene, 900, 9000, 0, (x, z) => Math.abs(z - (riverZ(x) + 60)) < 10);
  // clouds
  const pt = puffTex(); const clouds = [];
  for (let i = 0; i < 340; i++) { const m = new THREE.SpriteMaterial({ map: pt, color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, fog: false }); const s = new THREE.Sprite(m);
    const r = 50 + rnd() * 90; s.scale.set(r * 2.4, r * 1.1, 1); s.position.set((rnd() - 0.5) * 1100, 130 + rnd() * 170, (rnd() - 0.5) * 1100); scene.add(s); clouds.push(s); }
  const plane = airplane(); scene.add(plane);
  const seat = seatRow(3); seat.scale.setScalar(1); scene.add(seat);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x3a5a30, 0.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff4e0, 1.6); sun.position.set(300, 800, 200); scene.add(sun);
  const bg0 = new THREE.Color(0x9cc8e8), bgS = new THREE.Color(0x2a3040), bgF = new THREE.Color(0xe6f0ff), cl0 = new THREE.Color(0xffffff), clS = new THREE.Color(0x5a6070);
  return { scene, update: (P) => { const T = P.time || 0, st = P.storm || 0, fl = P.flash || 0;
    const bg = bg0.clone().lerp(bgS, st).lerp(bgF, fl * 0.85); scene.background.copy(bg); scene.fog.color.copy(bg); scene.fog.near = lerp(500, 40, st); scene.fog.far = lerp(3000, 600, st);
    const cc = cl0.clone().lerp(clS, st).lerp(cl0, fl); for (const c of clouds) { c.material.color.copy(cc); c.material.opacity = 0.85 + st * 0.15; }
    hemi.intensity = lerp(0.9, 0.35, st) + fl * 2.5; sun.intensity = lerp(1.6, 0.25, st) + fl * 3;
    plane.visible = !!P.plane; if (P.plane) { const [x, y, z, yaw = 0, roll = 0] = P.plane; plane.position.set(x, y, z); plane.rotation.set(roll, yaw, P.planePitch || 0); for (const pr of plane.userData.props) pr.rotation.x = T * 40; }
    seat.visible = !!P.seat; if (P.seat) { const [x, y, z, sp = 0, tl = 0] = P.seat; seat.position.set(x, y, z); seat.rotation.set(tl, sp, 0); }
    wt.offset.x = -T * 0.05; } };
}

// ---------- CABIN ----------
function buildCabin() {
  const scene = new THREE.Scene(); scene.environment = envTex; scene.environmentIntensity = 0.45; scene.userData.bloom = [0.3, 0.85]; scene.background = new THREE.Color(0x101418);
  const wallT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#e8e2d4"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.05, 1500); for (let y = 0; y < h; y += 32) { g.fillStyle = "rgba(0,0,0,0.04)"; g.fillRect(0, y, w, 2); } }, [8, 2]);
  const tube = mesh(scene, new THREE.CylinderGeometry(2.1, 2.1, 22, 32, 1, true), new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.8, side: THREE.BackSide }), 0, 1.0, 0); tube.rotation.z = Math.PI / 2;
  const carpet = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#3a4a6a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.2, 5000, "10,20,40"); }, [10, 2]);
  mesh(scene, new THREE.PlaneGeometry(22, 3.9), W(0xffffff, 0.95, { map: carpet }), 0, 0, 0).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.CircleGeometry(2.1, 32), W(0xd8d0c0, 0.8), -10.9, 1.0, 0).rotation.y = Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(0.1, 1.9, 0.8), W(0x8a8070, 0.6), -10.85, 0.95, 0);
  mesh(scene, new THREE.CircleGeometry(2.1, 32), W(0xd8d0c0, 0.8), 10.9, 1.0, 0).rotation.y = -Math.PI / 2;
  const wins = [], winM = new THREE.MeshBasicMaterial({ color: 0x5a6a80 });
  for (const side of [-1, 1]) for (let i = 0; i < 12; i++) { const w = mesh(scene, new THREE.PlaneGeometry(0.34, 0.46), winM, -9 + i * 1.5, 1.35, side * 1.82); w.rotation.y = side > 0 ? Math.PI : 0; w.rotation.x = side * 0.35 * 0; wins.push(w);
      const fr = mesh(scene, new THREE.TorusGeometry(0.26, 0.04, 6, 20), W(0xcfc8b8, 0.6), -9 + i * 1.5, 1.35, side * 1.8); fr.rotation.y = Math.PI / 2 * 0 + (side > 0 ? Math.PI : 0); fr.scale.set(0.75, 1, 1); }
  const rows = [], RG = new THREE.Group(); for (let i = 0; i < 9; i++) { const x = -8 + i * 1.45; for (const side of [-1, 1]) { const r = seatRow(3, i % 2 ? 0x2f5fa8 : 0x2a5498); r.rotation.y = Math.PI; r.position.set(x, 0, side * 1.08); RG.add(r); rows.push(r); } } bake(RG, scene);
  const bins = []; for (const side of [-1, 1]) for (let i = 0; i < 7; i++) { const g = new THREE.Group(); g.position.set(-8 + i * 2.2, 2.25, side * 1.35); scene.add(g); mesh(g, new THREE.BoxGeometry(2.1, 0.45, 0.6), W(0xf0ece4, 0.5), 0, 0, 0);
    const d = new THREE.Group(); d.position.set(0, 0.22, -side * 0.3); g.add(d); const dm = mesh(d, new THREE.BoxGeometry(2.06, 0.44, 0.04), W(0xe4e0d8, 0.5), 0, -0.22, 0); bins.push({ d, side }); }
  const strip = []; for (let i = 0; i < 10; i++) strip.push(mesh(scene, new THREE.BoxGeometry(1.6, 0.04, 0.18), glow(0xfff2d8), -9 + i * 2, 2.9, 0));
  const bags = []; const bagCols = [0xd21e34, 0x2f8a4a, 0x8a5a30, 0x3a3a4a, 0xf2c14e, 0x6a4a8a];
  for (let i = 0; i < 9; i++) { const b = mesh(scene, new THREE.BoxGeometry(0.55, 0.36, 0.3), W(bagCols[i % 6], 0.7), 0, 0, 0); mesh(b, new THREE.BoxGeometry(0.25, 0.05, 0.05), W(0x1e1418, 0.5), 0, 0.22, 0); b.userData = { x: -6 + i * 1.3, z: (i % 2 ? 1 : -1) * (0.9 + rnd() * 0.5), d: rnd() * 0.4, r: rnd() * 6 }; bags.push(b); }
  const hemi = new THREE.HemisphereLight(0xfff6e8, 0x404050, 0.8); scene.add(hemi);
  const pl = new THREE.PointLight(0xfff0d8, 8, 14); pl.position.set(0, 2.6, 0); scene.add(pl);
  const flashL = new THREE.PointLight(0xdde8ff, 0, 30); flashL.position.set(0, 1.4, -3); scene.add(flashL);
  return { scene, update: (P) => { const T = P.time || 0, fl = P.flash || 0, fk = P.flick ? (Math.sin(T * 37) > 0.2 ? 1 : 0.25) : 1;
    winM.color.setRGB(lerp(0.2, 1, fl), lerp(0.24, 1, fl), lerp(0.3, 1, fl)); flashL.intensity = fl * 60; pl.intensity = 8 * fk; for (const s of strip) s.material.color.setRGB(fk, fk * 0.95, fk * 0.85); hemi.intensity = 0.8 * fk;
    const bo = P.bins || 0; for (const b of bins) b.d.rotation.x = b.side * bo * 1.6;
    const bg = P.bags; for (const b of bags) { b.visible = bg != null; if (bg == null) continue; const u = Math.max(0, Math.min(1, (bg - b.userData.d) / 0.6)); const y = lerp(2.2, 0.75, u * u) + (u >= 1 ? 0 : 0); b.position.set(b.userData.x, y, b.userData.z * lerp(1.2, 0.9, u)); b.rotation.set(u * b.userData.r, u * 2, u * b.userData.r * 0.5); }
  } };
}

// ---------- JUNGLE ----------
const streamW = (x) => (x < 60 ? 1.4 + Math.max(0, x - 2) / 58 * 3.2 : 10);
const sZ = (x) => (x < 60 ? Math.sin(x * 0.18) * 0.6 : Math.sin(x * 0.05) * 1.5);
function tree(scene, x, z, h, r, tex) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const tr = mesh(g, new THREE.CylinderGeometry(r * 0.75, r * 1.15, h, 9), new THREE.MeshStandardMaterial({ map: tex, color: 0xb8a890, roughness: 0.95 }), 0, h / 2, 0); tr.rotation.y = rnd() * 6;
  for (let k = 0; k < 4; k++) { const a = k * 1.57 + rnd(); const b = mesh(g, new THREE.BoxGeometry(0.12, 1.1, r * 1.6), W(0x5a4a38, 0.95), Math.cos(a) * r * 0.9, 0.5, Math.sin(a) * r * 0.9); b.rotation.y = -a; b.rotation.x = 0.0; b.rotation.z = 0; }
  const greens = [0x2a5a24, 0x34682a, 0x3f7a30, 0x24502a];
  for (let k = 0; k < 6; k++) { const s = mesh(g, new THREE.IcosahedronGeometry(1, 1), W(greens[k % 4], 0.95, { flatShading: true }), (rnd() - 0.5) * 4, h + (rnd() - 0.3) * 2, (rnd() - 0.5) * 4); s.scale.set(2.2 + rnd() * 2, 1.4 + rnd(), 2.2 + rnd() * 2); }
  return g; }
function fern(scene, x, z, s = 1, col = 0x3f8a34) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); const m = W(col, 0.85, { side: THREE.DoubleSide, flatShading: true });
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + rnd(); const l = mesh(g, new THREE.ConeGeometry(0.16 * s, 1.3 * s, 4), m, Math.cos(a) * 0.45 * s, 0.45 * s, Math.sin(a) * 0.45 * s); l.rotation.set(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1); l.scale.set(1, 1, 0.25); }
  return g; }
function bigLeaf(scene, x, y, z, s, ry, col = 0x3a7a2e) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.5, 0.3, 0.55, 1.2, 0, 1.8); sh.bezierCurveTo(-0.55, 1.2, -0.5, 0.3, 0, 0);
  const l = mesh(scene, new THREE.ShapeGeometry(sh, 8), W(col, 0.7, { side: THREE.DoubleSide }), x, y, z); l.scale.setScalar(s); l.rotation.set(-0.9 + rnd() * 0.5, ry, rnd() - 0.5); return l; }
function caiman(scene, x, z, ry) { const g = new THREE.Group(); g.position.set(x, 0.12, z); g.rotation.y = ry; g.scale.setScalar(1.35); scene.add(g); const m = W(0x5a7a2a, 0.6, { flatShading: true }), b = W(0x9aa050, 0.7);
  mesh(g, new THREE.CapsuleGeometry(0.32, 1.4, 4, 10), m, 0, 0.18, 0).rotation.z = Math.PI / 2; const t = mesh(g, new THREE.ConeGeometry(0.26, 1.8, 8), m, -1.6, 0.14, 0); t.rotation.z = Math.PI / 2;
  const head = new THREE.Group(); head.position.set(0.95, 0.2, 0); g.add(head); mesh(head, new THREE.BoxGeometry(0.9, 0.18, 0.34), m, 0.45, 0, 0); mesh(head, new THREE.BoxGeometry(0.85, 0.08, 0.3), b, 0.45, -0.12, 0);
  for (const s of [-1, 1]) { mesh(head, new THREE.SphereGeometry(0.1, 8, 6), W(0xffe040, 0.3, { emissive: 0x664400 }), 0.1, 0.14, s * 0.13); mesh(g, new THREE.BoxGeometry(0.12, 0.14, 0.4), m, 0.6, 0.02, s * 0.35); mesh(g, new THREE.BoxGeometry(0.12, 0.14, 0.4), m, -0.6, 0.02, s * 0.35); }
  for (let k = 0; k < 7; k++) mesh(g, new THREE.ConeGeometry(0.06, 0.14, 4), b, -0.8 + k * 0.25, 0.48, 0);
  g.userData.head = head; return g; }
function buildJungle() {
  const SC = new THREE.Scene(); SC.environment = envTex; SC.environmentIntensity = 0.35; SC.userData.bloom = [0.35, 0.78];
  let scene = new THREE.Group();
  const FOG = new THREE.Color(0x8aa884); SC.background = FOG.clone(); SC.fog = new THREE.FogExp2(FOG.clone(), 0.03);
  const soil = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#4a4024"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.35, 6000, "20,30,10"); for (let i = 0; i < 300; i++) { g.fillStyle = ["#6a5a2a", "#3f5a24", "#7a6a3a", "#2f4a1e"][i % 4]; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 8, 2 + rnd() * 4, rnd() * 3, 0, 7); g.fill(); } }, [60, 20]);
  mesh(scene, new THREE.PlaneGeometry(320, 120), W(0xffffff, 0.95, { map: soil }), 30, 0, -10).rotation.x = -Math.PI / 2;
  const bark = canvasTex(64, 256, (g, w, h) => { g.fillStyle = "#6a5a48"; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? "30,24,18" : "160,150,120"},${0.2 + rnd() * 0.3})`; g.fillRect(rnd() * w, 0, 1 + rnd() * 3, h); } speck(g, w, h, 0.3, 600); }, [2, 3]);
  // water: stream -> river
  const pts = []; for (let x = 1; x <= 140; x += 0.5) pts.push([x, sZ(x)]);
  const wt = waterTex(); const wm = new THREE.MeshStandardMaterial({ map: wt, color: 0xb8d0c0, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.92 });
  ribbon(scene, pts, (x) => streamW(x) + 1.4, W(0x5a4a2a, 0.9), 0.012); ribbon(scene, pts, streamW, wm, 0.04);
  for (let i = 0; i < 160; i++) { const x = 2 + rnd() * 136, side = rnd() > 0.5 ? 1 : -1, z = sZ(x) + side * (streamW(x) / 2 + 0.3 + rnd() * 0.4); mesh(scene, new THREE.DodecahedronGeometry(0.12 + rnd() * 0.25, 0), W(0x7a7468, 0.9, { flatShading: true }), x, 0.05, z); }
  // clearings
  const clear = [[-60, -8, 13], [124, -12, 7], [118, -6.5, 3], [0, -3.5, 3.2], [30, -3, 2.5]];
  const camBand = (x, z, pad) => (x > -3 && x < 140 && z > sZ(x) + streamW(x) / 2 + pad && z < 16) || (x > -76 && x < -44 && z > -4 && z < 16);
  const free = (x, z, m = 0) => Math.abs(z - sZ(x)) > streamW(x) / 2 + 1.4 + m && !clear.some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r + m) && !camBand(x, z, m > 1 ? 0 : 0.5);
  let n = 0; while (n < 260) { const x = -90 + rnd() * 240, z = -45 + rnd() * 60; if (!free(x, z, 1.5)) continue; tree(scene, x, z, 9 + rnd() * 10, 0.3 + rnd() * 0.45, bark); n++; }
  n = 0; while (n < 520) { const x = -85 + rnd() * 230, z = -35 + rnd() * 50; if (!free(x, z, 0.2)) continue; fern(scene, x, z, 0.7 + rnd() * 1.1, [0x3f8a34, 0x4f9a3a, 0x2f7a2a, 0x5aa842][n % 4]); n++; }
  n = 0; while (n < 260) { const x = -85 + rnd() * 230, z = -30 + rnd() * 42; if (!free(x, z, 0.4)) continue; bigLeaf(scene, x, 0.2 + rnd() * 1.4, z, 0.6 + rnd() * 0.8, rnd() * 6, [0x3a7a2e, 0x4a8a34, 0x2f6a2a][n % 3]); n++; }
  // lianas
  const lm = W(0x4a5a2a, 0.9); for (let i = 0; i < 120; i++) { const x = -80 + rnd() * 220, z = -30 + rnd() * 30, h = 6 + rnd() * 10; const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x, h + 6, z), new THREE.Vector3(x + rnd() - 0.5, h * 0.5 + 3, z + rnd() - 0.5), new THREE.Vector3(x + (rnd() - 0.5) * 2, 1.5 + rnd() * 3, z + (rnd() - 0.5))]); mesh(scene, new THREE.TubeGeometry(c, 12, 0.035, 5), lm); }
  // light shafts
  const shafts = []; const sm = new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  for (let i = 0; i < 40; i++) { const x = -70 + rnd() * 200, z = -20 + rnd() * 18; const s = mesh(scene, new THREE.CylinderGeometry(0.6, 1.6, 22, 12, 1, true), sm, x, 10, z); s.rotation.z = 0.25; s.rotation.x = 0.1; shafts.push(s); }
  // canopy roof (dark) so the sky barely shows
  for (let i = 0; i < 160; i++) { const s = mesh(scene, new THREE.IcosahedronGeometry(1, 1), W([0x24482a, 0x2a5424, 0x1e4020][i % 3], 1, { flatShading: true }), -90 + rnd() * 240, 20 + rnd() * 5, -45 + rnd() * 62); s.scale.set(5 + rnd() * 5, 2 + rnd() * 2, 5 + rnd() * 5); }
  // crash seat row (tipped over) + debris
  const crash = seatRow(3); crash.position.set(0, 0.05, -3.6); crash.rotation.set(0.12, 1.25, -0.1); scene.add(crash);
  for (let i = 0; i < 14; i++) { const d = mesh(scene, new THREE.BoxGeometry(0.2 + rnd() * 0.8, 0.04, 0.1 + rnd() * 0.5), W([0xe8e4dc, 0x9aa0a8, 0x2f5fa8][i % 3], 0.6, { metalness: 0.3 }), -3 + rnd() * 6, 0.03, -6 + rnd() * 4); d.rotation.y = rnd() * 6; }
  const row2 = seatRow(3, 0x2a5498); row2.position.set(30, 0.0, -3.6); row2.rotation.set(0, -0.4, 0.08); scene.add(row2);
  // caimans
  const cms = []; for (const [x, s, ry] of [[68, 1, 2.4], [73, -1, -0.3], [79, 1, 2.9], [84, -1, 0.4], [90, 1, 2.2], [96, -1, -0.6]]) cms.push(caiman(SC, x, sZ(x) + s * (6.0 + rnd()), ry));
  // boat + hut on stilts
  const boat = new THREE.Group(); boat.position.set(118, 0.1, -6.5); boat.rotation.y = 0.3; scene.add(boat); const wood = W(0x7a5a3a, 0.85);
  mesh(boat, new THREE.BoxGeometry(4.2, 0.3, 1.0), wood, 0, 0.15, 0); for (const s of [-1, 1]) mesh(boat, new THREE.BoxGeometry(4.4, 0.4, 0.08), wood, 0, 0.4, s * 0.52); mesh(boat, new THREE.BoxGeometry(0.1, 0.4, 1.0), wood, 2.1, 0.4, 0); mesh(boat, new THREE.BoxGeometry(0.1, 0.4, 1.0), wood, -2.1, 0.4, 0); mesh(boat, new THREE.BoxGeometry(0.3, 0.1, 1.0), wood, 0, 0.45, 0);
  const pathT = canvasTex(64, 64, (g, w, h) => { g.fillStyle = "#8a7448"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.3, 300); });
  mesh(scene, new THREE.PlaneGeometry(1.4, 7), W(0xffffff, 1, { map: pathT }), 121, 0.015, -9.5).rotation.set(-Math.PI / 2, 0, 0.5);
  const hut = new THREE.Group(); hut.position.set(124, 0, -12); scene.add(hut); const plank = canvasTex(256, 256, (g, w, h) => { for (let y = 0; y < h; y += 22) { g.fillStyle = ["#8a6a44", "#7a5a3a", "#9a7a50"][(y / 22) % 3]; g.fillRect(0, y, w, 21); g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(0, y + 21, w, 1); } speck(g, w, h, 0.2, 800); }, [2, 1]);
  const pm = W(0xffffff, 0.9, { map: plank, side: THREE.DoubleSide });
  for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2], [0, -2], [0, 2]]) mesh(hut, new THREE.CylinderGeometry(0.12, 0.12, 1.0, 8), wood, x, 0.5, z);
  mesh(hut, new THREE.BoxGeometry(4.4, 0.12, 4.4), pm, 0, 0.98, 0);
  mesh(hut, new THREE.BoxGeometry(4.4, 2.4, 0.1), pm, 0, 2.2, -2.2); mesh(hut, new THREE.BoxGeometry(0.1, 2.4, 4.4), pm, -2.2, 2.2, 0); mesh(hut, new THREE.BoxGeometry(0.1, 2.4, 4.4), pm, 2.2, 2.2, 0);
  mesh(hut, new THREE.BoxGeometry(1.6, 2.4, 0.1), pm, -1.4, 2.2, 2.2); mesh(hut, new THREE.BoxGeometry(1.6, 2.4, 0.1), pm, 1.4, 2.2, 2.2); mesh(hut, new THREE.BoxGeometry(1.2, 0.5, 0.1), pm, 0, 3.15, 2.2);
  const thatch = W(0xb89a5a, 1, { flatShading: true }); const r1 = mesh(hut, new THREE.BoxGeometry(5.2, 0.2, 3.2), thatch, 0, 4.0, -1.1); r1.rotation.x = 0.55; const r2 = mesh(hut, new THREE.BoxGeometry(5.2, 0.2, 3.2), thatch, 0, 4.0, 1.1); r2.rotation.x = -0.55;
  for (let k = 0; k < 4; k++) mesh(hut, new THREE.BoxGeometry(0.5, 0.12, 0.6), wood, 0, 0.15 + k * 0.25, 2.6 + k * 0.25 * 0 + 0.3 + k * 0.05);
  const can = new THREE.Group(); can.position.set(124 - 1.3, 1.04, -12 - 1.4); SC.add(can); mesh(can, new THREE.BoxGeometry(0.42, 0.55, 0.22), W(0xd21e34, 0.4, { metalness: 0.3 }), 0, 0.28, 0); mesh(can, new THREE.CylinderGeometry(0.05, 0.05, 0.12, 8), W(0xd8d8d8, 0.3, { metalness: 0.8 }), 0.12, 0.6, 0); mesh(can, new THREE.BoxGeometry(0.1, 0.05, 0.12), W(0x1e1418), -0.08, 0.6, 0);
  mesh(hut, new THREE.BoxGeometry(1.4, 0.06, 0.6), wood, 1.3, 1.6, -1.9); mesh(hut, new THREE.CylinderGeometry(0.15, 0.12, 0.3, 10), W(0x9a6a3a), 1.0, 1.78, -1.9);
  const sunHut = new THREE.PointLight(0xffe8b0, 0, 8); sunHut.position.set(124, 3.0, -10.6); scene.add(sunHut);
  // research station (clearing at x=-60)
  const st = new THREE.Group(); st.position.set(-60, 0, -12); scene.add(st);
  for (const [x, z] of [[-3, -2], [3, -2], [-3, 2], [3, 2]]) mesh(st, new THREE.CylinderGeometry(0.15, 0.15, 0.9, 8), wood, x, 0.45, z);
  mesh(st, new THREE.BoxGeometry(6.6, 0.12, 4.6), pm, 0, 0.9, 0); mesh(st, new THREE.BoxGeometry(6.6, 2.4, 0.1), pm, 0, 2.1, -2.3); mesh(st, new THREE.BoxGeometry(0.1, 2.4, 4.6), pm, -3.3, 2.1, 0); mesh(st, new THREE.BoxGeometry(0.1, 2.4, 4.6), pm, 3.3, 2.1, 0);
  const rf = mesh(st, new THREE.BoxGeometry(7.6, 0.12, 6), W(0x8a9a9a, 0.5, { metalness: 0.4 }), 0, 3.6, 0.4); rf.rotation.x = 0.18;
  for (let k = 0; k < 5; k++) mesh(st, new THREE.BoxGeometry(0.08, 0.9, 0.08), wood, -3 + k * 1.5, 1.4, 2.3); mesh(st, new THREE.BoxGeometry(6.6, 0.08, 0.08), wood, 0, 1.85, 2.3);
  mesh(st, new THREE.PlaneGeometry(2.2, 0.5), new THREE.MeshBasicMaterial({ map: textTex(["PANGUANA"], 256, 60, "#F2E6C8", "#4a3a22", 40) }), 0, 2.9, -2.24);
  const tbl = new THREE.Group(); tbl.position.set(-60, 0, -4.5); scene.add(tbl); mesh(tbl, new THREE.BoxGeometry(2.2, 0.08, 1.0), wood, 0, 0.8, 0); for (const [x, z] of [[-1, -0.4], [1, -0.4], [-1, 0.4], [1, 0.4]]) mesh(tbl, new THREE.BoxGeometry(0.08, 0.8, 0.08), wood, x, 0.4, z);
  for (let k = 0; k < 5; k++) { mesh(tbl, new THREE.CylinderGeometry(0.08, 0.08, 0.22, 10), new THREE.MeshStandardMaterial({ color: [0x8ad0e8, 0xa8e08a, 0xe8d08a][k % 3], transparent: true, opacity: 0.7, roughness: 0.1 }), -0.8 + k * 0.4, 0.95, -0.1); }
  mesh(tbl, new THREE.BoxGeometry(0.5, 0.04, 0.35), W(0xf4f0e0), 0.5, 0.86, 0.25);
  bake(scene, SC); scene = SC;
  // lights
  const hemi = new THREE.HemisphereLight(0xe8ffd8, 0x2a3a1a, 1.0); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0c0, 1.5); sun.position.set(40, 60, 30); scene.add(sun);
  const F0 = new THREE.Color(0x8aa884), FD = new THREE.Color(0x02040a), FS = new THREE.Color(0xd8a86a);
  return { scene, update: (P) => { const T = P.time || 0, dk = P.dark || 0, du = P.dusk || 0;
    const f = F0.clone().lerp(FS, du * 0.6).lerp(FD, dk); scene.background.copy(f); scene.fog.color.copy(f); scene.fog.density = P.fog ?? 0.03;
    hemi.intensity = lerp(1.0, 0.03, dk); sun.intensity = lerp(1.5, 0, dk); sun.color.setHex(du > 0.5 ? 0xffc080 : 0xfff0c0); sm.opacity = lerp(0.07, 0, dk) * (P.shafts ?? 1);
    wt.offset.x = -T * 0.25; can.visible = P.can !== 0; sunHut.intensity = P.hutLight ?? 6;
    for (let i = 0; i < cms.length; i++) cms[i].userData.head.rotation.z = Math.max(0, Math.sin(T * 0.8 + i)) * 0.25; } };
}

// ---------- SCHOOL (Lima) ----------
function buildSchool() {
  const scene = new THREE.Scene(); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.15, 0.9]; scene.background = new THREE.Color(0xe8e0d0);
  const fl = canvasTex(256, 256, (g, w, h) => { for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { g.fillStyle = (x + y) / 32 % 2 ? "#c8b894" : "#b8a684"; g.fillRect(x, y, 32, 32); } }, [10, 4]);
  mesh(scene, new THREE.PlaneGeometry(30, 14), W(0xffffff, 0.8, { map: fl }), 0, 0, 2).rotation.x = -Math.PI / 2;
  mesh(scene, new THREE.BoxGeometry(30, 4, 0.1), W(0xe8d8b0, 0.9), 0, 2, -3); mesh(scene, new THREE.BoxGeometry(30, 1.0, 0.12), W(0x6a8a6a, 0.8), 0, 0.5, -2.95);
  mesh(scene, new THREE.BoxGeometry(4.4, 1.6, 0.06), W(0x2a4a34, 0.9), -1, 1.9, -2.9); mesh(scene, new THREE.BoxGeometry(4.6, 0.1, 0.2), W(0x8a6a44), -1, 1.05, -2.85);
  mesh(scene, new THREE.PlaneGeometry(4.2, 1.4), new THREE.MeshBasicMaterial({ map: textTex(["LIMA · 1971", "2 + 2 = 4"], 512, 170, "#f4f4ec", "#2a4a34", 54) }), -1, 1.9, -2.86);
  for (const x of [4, 7]) { mesh(scene, new THREE.PlaneGeometry(2, 1.6), glow(0xcfeaff), x, 2.1, -2.94); mesh(scene, new THREE.BoxGeometry(2.1, 0.08, 0.2), W(0xf4f4f0), x, 1.28, -2.9); }
  for (let i = 0; i < 3; i++) { const x = -4 + i * 3.2; mesh(scene, new THREE.BoxGeometry(1.2, 0.06, 0.6), W(0x9a6a3a, 0.6), x, 0.72, -0.6); for (const [a, b] of [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]]) mesh(scene, new THREE.BoxGeometry(0.05, 0.72, 0.05), W(0x4a4a4a), x + a, 0.36, -0.6 + b); }
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a60, 0.9)); const d = new THREE.DirectionalLight(0xfff4e0, 1.2); d.position.set(5, 8, 6); scene.add(d);
  return { scene, update: () => {} };
}
const BUILD = { sky: buildSky, cabin: buildCabin, jungle: buildJungle, school: buildSchool };
export function setup(canvas, ss = 1) {
  const VW = 1920, VH = 1080;
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(ss); renderer.setSize(VW, VH, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  pmrem = new THREE.PMREMGenerator(renderer); envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  let comp = null, rp = null, bloom = null; const cache = {}; const cam = new THREE.PerspectiveCamera(50, VW / VH, 0.1, 5000);
  return (name, P, time) => {
    const S = cache[name] || (cache[name] = BUILD[name]());
    S.update({ ...P, time });
    cam.fov = P.fov ?? 50; cam.position.set(P.cx, P.cy, P.cz); cam.updateProjectionMatrix(); cam.lookAt(P.tx, P.ty, P.tz);
    if (!comp) { comp = new EffectComposer(renderer); comp.setPixelRatio(ss); comp.setSize(VW, VH); rp = new RenderPass(S.scene, cam); comp.addPass(rp);
      bloom = new UnrealBloomPass(new THREE.Vector2(VW / 2, VH / 2), 0.55, 0.7, 0.72); comp.addPass(bloom); comp.addPass(new OutputPass()); }
    const bl = S.scene.userData.bloom || [0.55, 0.72]; bloom.strength = bl[0]; bloom.threshold = bl[1];
    rp.scene = S.scene; comp.render();
  };
}
