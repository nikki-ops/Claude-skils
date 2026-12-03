// Three.js sets for «Улавливатель»: mtn (mountain road + escape ramp + city), beach (analogy).
// P: camera + fura {fm:"road"|"ramp", fu, fsink, fglow, fspd}, svc {sm, su, ssink, sglow}, dump {dz, tilt}, fountain, smoke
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
const glow = (c) => new THREE.MeshBasicMaterial({ color: c });
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const nz = (x, z) => Math.sin(x * 0.13 + z * 0.07) * 0.6 + Math.sin(x * 0.051 - z * 0.093) * 1.1 + Math.sin(x * 0.31 + z * 0.27) * 0.25;

// ---------------- road geometry (downhill toward -z) ----------------
export const xr = (z) => (z > 40 ? 22 * Math.sin((z - 40) / 28) * Math.min(1, (z - 40) / 25) : z < 0 ? -0.0016 * z * z : 0);
export const yr = (z) => (z > -200 ? 0.12 * z : -24 + (z + 200) * 0.01);
const RA = 0.5236, RD = [Math.sin(RA), 0, -Math.cos(RA)];   // ramp heads right (+x) and on (-z)
export const ramp0 = () => [xr(-6) + 3.6, yr(-6), -6];
export const rampP = (t) => { const p = ramp0(); return [p[0] + RD[0] * t, p[1] + 0.02 * t, p[2] + RD[2] * t]; };
const RAMP_LEN = 70;
function rampDist(x, z) { const p = ramp0(), dx = x - p[0], dz = z - p[2]; const t = Math.max(0, Math.min(RAMP_LEN, dx * RD[0] + dz * RD[2])); const qx = p[0] + RD[0] * t, qz = p[2] + RD[2] * t; return [Math.hypot(x - qx, z - qz), t]; }
function terrainH(x, z) {
  const zc = Math.max(-560, Math.min(320, z)), dx = x - xr(zc);
  let h = yr(zc) + (dx > 0 ? 0.55 * Math.max(0, dx - 6) : -0.3 * Math.max(0, -dx - 6)) + nz(x, z) * sstep(8, 30, Math.abs(dx));
  if (z < -230) h = Math.min(h, -24 + nz(x, z) * 0.3 + Math.max(0, x - 120) * 0.4);
  h += Math.max(0, x - 60) * 0.35 * sstep(-100, 200, z) + Math.max(0, -x - 120) * 0.25;           // ridges around
  const road = yr(zc) - 0.15; h = h + (road - h) * (1 - sstep(5, 11, Math.abs(dx)));
  const [rd, rt] = rampDist(x, z); if (rt > 0.5 || rd < 8) { const ry = rampP(rt)[1] - 0.25; h = h + (ry - h) * (1 - sstep(4.5, 9, rd)); }
  if (rt >= RAMP_LEN - 0.5) { const [ex, , ez] = rampP(RAMP_LEN); const d = Math.hypot(x - ex, z - ez); h += 4 * (1 - sstep(2, 9, d)); }   // end mound
  return h;
}

// ---------------- vehicles ----------------
function wheel(M, r = 0.55, w = 0.4) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 20), M.tire); tire.rotation.z = Math.PI / 2; g.add(tire);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.02, 14), M.rim); hub.rotation.z = Math.PI / 2; g.add(hub);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.42, r * 0.42, w + 0.04, 14), M.disc.clone()); disc.rotation.z = Math.PI / 2; g.add(disc);
  for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.06, 0.06), M.dark); b.position.set(0, Math.cos(k) * r * 0.3, Math.sin(k) * r * 0.3); g.add(b); }
  g.traverse((o) => { o.castShadow = true; }); g.userData.disc = disc; return g;
}
function fura(M, cabCol) {   // semi-truck pointing to -z (front at local -z)
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const cabM = new THREE.MeshStandardMaterial({ color: cabCol, metalness: 0.3, roughness: 0.4 });
  mesh(body, new THREE.BoxGeometry(2.5, 2.4, 2.4), cabM, 0, 2.1, -6.2);
  mesh(body, new THREE.BoxGeometry(2.5, 0.8, 0.9), cabM, 0, 3.6, -5.7);
  mesh(body, new THREE.BoxGeometry(2.3, 1.0, 0.05), M.glass, 0, 2.6, -7.43, false);
  for (const s of [-1, 1]) mesh(body, new THREE.BoxGeometry(0.05, 0.8, 1.2), M.glass, s * 1.26, 2.6, -6.4, false);
  mesh(body, new THREE.BoxGeometry(2.0, 0.7, 0.1), M.chrome, 0, 1.3, -7.45);                               // grille
  mesh(body, new THREE.BoxGeometry(2.6, 0.35, 0.3), M.dark, 0, 0.75, -7.5);                                // bumper
  for (const s of [-1, 1]) { mesh(body, new THREE.BoxGeometry(0.4, 0.2, 0.06), glow(0xfff4d8), s * 0.95, 1.05, -7.62, false); mesh(body, new THREE.CylinderGeometry(0.08, 0.08, 1.8, 10), M.chrome, s * 1.35, 3.0, -5.2); }
  mesh(body, new THREE.BoxGeometry(2.6, 3.0, 11.5), M.trailer, 0, 2.75, 1.0);                               // trailer box
  mesh(body, new THREE.BoxGeometry(2.4, 0.3, 14), M.dark, 0, 0.95, -1.0);                                  // chassis
  const wheels = [];
  for (const z of [-6.3, -3.0, -1.8, 4.5, 5.7, 6.9]) for (const s of [-1, 1]) { const w = wheel(M); w.position.set(s * 1.1, 0.55, z); body.add(w); wheels.push(w); }
  g.userData = { body, wheels }; return g;
}
function service(M) {         // small service pickup with orange beacon and a cab interior; front at -z
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const wm = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, metalness: 0.2, roughness: 0.45 });
  mesh(body, new THREE.BoxGeometry(2.1, 1.0, 5.6), wm, 0, 1.15, 0);
  mesh(body, new THREE.BoxGeometry(2.0, 0.95, 2.2), wm, 0, 2.1, -0.6);
  mesh(body, new THREE.BoxGeometry(2.12, 0.18, 5.62), new THREE.MeshStandardMaterial({ color: 0xf28c1a }), 0, 1.25, 0);   // stripe
  mesh(body, new THREE.BoxGeometry(1.9, 0.75, 0.05), M.glassC, 0, 2.15, -1.72, false);                       // windshield (clear)
  mesh(body, new THREE.BoxGeometry(0.5, 0.18, 0.3), glow(0xff9a1a), 0, 2.67, -0.6, false);                    // beacon
  mesh(body, new THREE.BoxGeometry(1.8, 0.35, 0.5), M.dark, 0, 1.75, -1.4, false);                           // dashboard
  const sw = mesh(body, new THREE.TorusGeometry(0.2, 0.03, 8, 24), M.dark, -0.45, 1.95, -1.1, false); sw.rotation.x = -0.9;
  mesh(body, new THREE.BoxGeometry(0.6, 0.5, 0.5), W(0x5a4030), -0.45, 1.5, -0.3, false);                     // seat
  const wheels = [];
  for (const z of [-1.8, 1.8]) for (const s of [-1, 1]) { const w = wheel(M, 0.45, 0.3); w.position.set(s * 1.0, 0.45, z); body.add(w); wheels.push(w); }
  g.userData = { body, wheels }; return g;
}
function dumpTruck(M) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const y = new THREE.MeshStandardMaterial({ color: 0xf2b21a, roughness: 0.5 });
  mesh(body, new THREE.BoxGeometry(2.4, 2.0, 2.0), y, 0, 1.9, -3.4); mesh(body, new THREE.BoxGeometry(2.2, 0.8, 0.05), M.glass, 0, 2.3, -4.42, false);
  mesh(body, new THREE.BoxGeometry(2.3, 0.3, 7), M.dark, 0, 0.9, -0.5);
  const bed = new THREE.Group(); bed.position.set(0, 1.1, 3.0); body.add(bed);
  const bm = new THREE.MeshStandardMaterial({ color: 0xd9971a, roughness: 0.6 });
  mesh(bed, new THREE.BoxGeometry(2.4, 0.15, 5), bm, 0, 0.1, -2.5); for (const s of [-1, 1]) mesh(bed, new THREE.BoxGeometry(0.12, 1.2, 5), bm, s * 1.15, 0.7, -2.5); mesh(bed, new THREE.BoxGeometry(2.4, 1.2, 0.12), bm, 0, 0.7, -5);
  mesh(bed, new THREE.BoxGeometry(2.2, 0.6, 4.6), M.gravelSolid, 0, 0.9, -2.5);
  for (const z of [-3.4, 1.2, 2.4]) for (const s of [-1, 1]) { const w = wheel(M); w.position.set(s * 1.1, 0.55, z); body.add(w); }
  g.userData = { body, bed }; return g;
}

function buildMtn() {
  const scene = new THREE.Scene();
  const sky = canvasTex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7a6ab8"); gr.addColorStop(0.45, "#e98a78"); gr.addColorStop(0.8, "#f8b070"); gr.addColorStop(1, "#ffe0a8"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  scene.background = sky; scene.fog = new THREE.Fog(0xf0a080, 400, 2000); scene.environment = envTex; scene.environmentIntensity = 0.25; scene.userData.bloom = [0, 1];
  const gravelT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#8d8679"; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = 90 + rnd() * 120 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 14})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 4, rnd() * 3, 0, 7); g.fill(); } }, [3, 18]);
  const M = {
    tire: W(0x1c1c1e, 0.9), rim: new THREE.MeshStandardMaterial({ color: 0xb8bcc4, metalness: 0.9, roughness: 0.3 }), dark: W(0x2a2a2e, 0.6),
    disc: new THREE.MeshStandardMaterial({ color: 0x55565c, metalness: 0.7, roughness: 0.4, emissive: 0xff3a10, emissiveIntensity: 0 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xdfe3ea, metalness: 1, roughness: 0.2 }), glass: new THREE.MeshStandardMaterial({ color: 0x4a6f92, metalness: 0.5, roughness: 0.12 }),
    glassC: new THREE.MeshStandardMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.12, roughness: 0.05 }),
    trailer: new THREE.MeshStandardMaterial({ map: canvasTex(512, 128, (g, w, h) => { g.fillStyle = "#eef0f2"; g.fillRect(0, 0, w, h); g.fillStyle = "#c8302c"; g.fillRect(0, 96, w, 12); g.fillStyle = "#2f5fa8"; g.font = "bold 56px Arial"; g.fillText("ГРУЗ", 30, 70); }), roughness: 0.5 }),
    gravelSolid: new THREE.MeshStandardMaterial({ map: gravelT, roughness: 1 }),
  };
  // terrain
  const tg = new THREE.PlaneGeometry(760, 920, 260, 320); tg.rotateX(-Math.PI / 2); tg.translate(-20, 0, -130);
  const pa = tg.attributes.position, cols = [];
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i), h = terrainH(x, z); pa.setY(i, h);
    const rock = Math.min(1, Math.max(0, (h - yr(Math.max(-200, Math.min(300, z))) - 8) / 30)), [rd] = rampDist(x, z);
    let c = [0.16 + 0.03 * Math.sin(x * 0.3), 0.42, 0.1]; c = c.map((v, k) => v * (1 - rock) + [0.55, 0.36, 0.2][k] * rock);
    if (z < -235) c = [0.45, 0.44, 0.42];
    if (rd < 6 && Math.abs(h - rampP(rampDist(x, z)[1])[1]) < 0.8) c = [0.42, 0.40, 0.36];
    cols.push(...c); }
  tg.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); tg.computeVertexNormals();
  mesh(scene, tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), 0, 0, 0, false).receiveShadow = true;
  // road ribbon
  const asph = canvasTex(256, 512, (g, w, h) => { g.fillStyle = "#3b3c40"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.18, 9000, "255,255,255"); g.fillStyle = "#f2f2ee"; g.fillRect(8, 0, 6, h); g.fillRect(w - 14, 0, 6, h); g.fillStyle = "#f2d24e"; g.fillRect(w / 2 - 3, 0, 6, h * 0.55); }, [1, 1]);
  const ribbon = (pts, width, tex, vScale, yOff) => { const pos = [], uv = [], idx = []; let acc = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L * width / 2, nzv = dx / L * width / 2;
      if (i) acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]);
      pos.push(pts[i][0] - nx, pts[i][1] + yOff, pts[i][2] - nzv, pts[i][0] + nx, pts[i][1] + yOff, pts[i][2] + nzv); uv.push(0, acc / vScale, 1, acc / vScale);
      if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: THREE.DoubleSide })); m.receiveShadow = true; scene.add(m); return m; };
  const roadPts = []; for (let z = 320; z >= -560; z -= 2) roadPts.push([xr(z), yr(z), z]);
  ribbon(roadPts, 8, asph, 24, 0.04);
  const rampPts = []; for (let t = -3; t <= RAMP_LEN; t += 1) rampPts.push(rampP(Math.max(0, t)).map((v, k) => (t < 0 && k === 1 ? v : v)));
  const gt = gravelT.clone(); gt.repeat.set(1, 1); ribbon(rampPts, 7, gt, 7, 0.06);
  // ramp curbs + end mound sand barrels
  const curbM = W(0xd8d4cc);
  for (let t = 2; t < RAMP_LEN; t += 4) for (const s of [-1, 1]) { const p = rampP(t); const b = mesh(scene, new THREE.BoxGeometry(0.3, 0.35, 3.6), curbM, p[0] + s * 3.7 * -RD[2], p[1] + 0.15, p[2] + s * 3.7 * RD[0]); b.rotation.y = Math.atan2(RD[0], RD[2]); }
  { const e = rampP(RAMP_LEN - 4); for (let k = -2; k <= 2; k++) { const b = mesh(scene, new THREE.CylinderGeometry(0.5, 0.5, 1.1, 14), W(0xf2c21a), e[0] + k * 1.2 * -RD[2], e[1] + 0.6, e[2] + k * 1.2 * RD[0]); } }
  // pebbles on the first 25 m of the ramp (close-ups)
  const pg = new THREE.DodecahedronGeometry(0.08, 0), peb = new THREE.InstancedMesh(pg, W(0x8a8378, 0.95), 5000), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), e3 = new THREE.Euler();
  for (let i = 0; i < 5000; i++) { const t = rnd() * 25, side = (rnd() - 0.5) * 6.4, p = rampP(t); const s = 0.5 + rnd() * 1.3; q.setFromEuler(e3.set(rnd() * 6, rnd() * 6, rnd() * 6)); sv.set(s, s * 0.7, s);
    m4.compose(new THREE.Vector3(p[0] + side * -RD[2], p[1] + 0.08, p[2] + side * RD[0]), q, sv); peb.setMatrixAt(i, m4); peb.setColorAt(i, new THREE.Color().setHSL(0.08, 0.06, 0.4 + rnd() * 0.25)); }
  peb.castShadow = true; scene.add(peb);
  // guardrail on the valley (left) side
  const railM = new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: 0.8, roughness: 0.35 });
  for (let z = 300; z > -200; z -= 4) { const x = xr(z) - 4.6; mesh(scene, new THREE.BoxGeometry(0.12, 0.9, 0.12), railM, x, yr(z) + 0.45, z, false); }
  { const pts = []; for (let z = 300; z > -200; z -= 2) pts.push(new THREE.Vector3(xr(z) - 4.6, yr(z) + 0.8, z)); mesh(scene, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.12, 6), railM, 0, 0, 0, false); }
  // signs
  const signTex = (draw) => canvasTex(256, 256, draw);
  const sign = (x, y, z, ry, tex, w = 2.2, h = 2.2) => { mesh(scene, new THREE.CylinderGeometry(0.06, 0.06, 3, 8), railM, x, y + 1.5, z); const s = mesh(scene, new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), x, y + 3 + h / 2 - 0.3, z); s.rotation.y = ry; const bk = mesh(scene, new THREE.PlaneGeometry(w, h), W(0x8a8e96), x, y + 3 + h / 2 - 0.3, z); bk.rotation.y = ry + Math.PI; bk.translateZ(0.02); };
  sign(xr(70) + 5.5, yr(70), 70, 0, signTex((g, w, h) => { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(w / 2, 10); g.lineTo(w - 10, h - 20); g.lineTo(10, h - 20); g.closePath(); g.fill(); g.lineWidth = 22; g.strokeStyle = "#d21e34"; g.stroke(); g.fillStyle = "#1e1418"; g.font = "bold 64px Arial"; g.textAlign = "center"; g.fillText("12%", w / 2, h - 60); }));
  const rs = rampP(2);
  sign(rs[0] + 4.8, rs[1], rs[2] - 2, -0.3, signTex((g, w, h) => { g.fillStyle = "#1d58b8"; g.fillRect(0, 0, w, h); g.strokeStyle = "#fff"; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = "#fff"; g.font = "bold 40px Arial"; g.textAlign = "center"; g.fillText("АВАРИЙНЫЙ", w / 2, 90); g.fillText("СЪЕЗД", w / 2, 140); g.beginPath(); g.moveTo(80, 220); g.lineTo(80, 175); g.lineTo(170, 175); g.lineWidth = 12; g.stroke(); }), 2.6, 2.6);
  // city below
  const winT = canvasTex(64, 128, (g, w, h) => { g.fillStyle = "#c9c3b6"; g.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 12) for (let x = 5; x < w; x += 12) { g.fillStyle = rnd() < 0.5 ? "#6f8fb0" : "#9fb8d0"; g.fillRect(x, y, 6, 7); } });
  for (let i = 0; i < 90; i++) { const x = -220 + rnd() * 330, z = -300 - rnd() * 240, hgt = 8 + rnd() * 40, w = 8 + rnd() * 10; const m = mesh(scene, new THREE.BoxGeometry(w, hgt, w), new THREE.MeshStandardMaterial({ map: winT, roughness: 0.8 }), x, -24 + hgt / 2, z, false); }
  // trees
  const tc = W(0x3f6f3a), tr = W(0x6a4a30);
  for (let i = 0; i < 260; i++) { const z = -220 + rnd() * 520, side = rnd() < 0.5 ? -1 : 1, x = xr(z) + side * (14 + rnd() * 90); const y = terrainH(x, z); if (Math.abs(rampDist(x, z)[0]) < 12) continue;
    mesh(scene, new THREE.CylinderGeometry(0.25, 0.35, 2, 6), tr, x, y + 1, z, false); mesh(scene, new THREE.ConeGeometry(1.8 + rnd(), 5 + rnd() * 3, 8), tc, x, y + 4.5, z, false); }
  // vehicles
  const F = fura(M, 0xc8302c), SV = service(M), DT = dumpTruck(M); scene.add(F, SV, DT);
  const place = (veh, mode, u, sink = 0, lane = 2.0) => {
    if (mode === "ramp") { const p = rampP(u), p2 = rampP(u + 1); veh.position.set(p[0], p[1] - sink, p[2]); veh.rotation.set(0, Math.atan2(-(p2[0] - p[0]), -(p2[2] - p[2])), 0); veh.userData.body.rotation.x = sink * 0.08; }
    else { const z = u, z2 = u - 1; const x = xr(z) + lane, x2 = xr(z2) + lane; veh.position.set(x, yr(z), z); veh.rotation.set(Math.atan2(yr(z) - yr(z2), 1) * 0.0, Math.atan2(-(x2 - x), -(z2 - z)), 0); veh.userData.body.rotation.x = -Math.atan(0.12) * (z > -200 ? 1 : 0); }
  };
  // gravel fountain + brake smoke sprites
  const sc = document.createElement("canvas"); sc.width = sc.height = 128; const sg = sc.getContext("2d"); const rg = sg.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, "rgba(200,200,200,0.7)"); rg.addColorStop(1, "rgba(200,200,200,0)"); sg.fillStyle = rg; sg.fillRect(0, 0, 128, 128);
  const smokeT = new THREE.CanvasTexture(sc), puffs = []; for (let k = 0; k < 16; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false })); scene.add(s); puffs.push(s); }
  const fGeo = new THREE.DodecahedronGeometry(0.12, 0), fount = new THREE.InstancedMesh(fGeo, W(0x8a8378), 400); scene.add(fount); const seeds = Array.from({ length: 400 }, () => [rnd() - 0.5, rnd(), rnd() - 0.5, rnd()]);
  const fall = new THREE.InstancedMesh(fGeo, W(0x8a8378), 300); scene.add(fall); const fseeds = Array.from({ length: 300 }, () => [rnd() - 0.5, rnd(), rnd() - 0.5]);
  scene.add(new THREE.HemisphereLight(0xffc8b0, 0x4a3040, 0.6));
  const sun = new THREE.DirectionalLight(0xffa868, 2.7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 300 }); sun.shadow.bias = -0.0005; scene.add(sun, sun.target);
  return { scene, update: (P) => { const T = P.time || 0;
    sun.position.set((P.tx ?? 0) + 95, (P.ty ?? 0) + 45, (P.tz ?? 0) + 30); sun.target.position.set(P.tx ?? 0, P.ty ?? 0, P.tz ?? 0);
    F.visible = P.fm != null; if (F.visible) place(F, P.fm, P.fu, P.fsink || 0);
    SV.visible = P.sm != null; if (SV.visible) { if (P.sm === "pt") { SV.position.set(P.spx, P.spy - (P.ssink || 0), P.spz); SV.rotation.set(0, P.syaw, 0); SV.userData.body.rotation.x = (P.ssink || 0) * 0.08; } else place(SV, P.sm, P.su, P.ssink || 0, 2.0); }
    DT.visible = P.dz != null; if (DT.visible) { const p = rampP(P.dz); DT.position.set(p[0], p[1], p[2]); DT.rotation.set(0, Math.atan2(-RD[0], -RD[2]), 0); DT.userData.bed.rotation.x = (P.tilt || 0) * 0.8; }
    for (const [veh, gl, spd] of [[F, P.fglow || 0, P.fspd || 0], [SV, P.sglow || 0, P.sspd || 0]]) for (const w of veh.userData.wheels) { w.userData.disc.material.emissiveIntensity = gl * 2.5; w.rotation.x = -T * spd * 3; }
    // smoke from wheels
    const src = (P.smoke || 0) > 0 ? (P.smokeOn === "svc" ? SV : F) : null;
    puffs.forEach((s, k) => { if (!src) { s.visible = false; return; } s.visible = true; const u = (T * 0.8 + k / puffs.length) % 1, w = src.userData.wheels[k % src.userData.wheels.length], wp = new THREE.Vector3(); w.getWorldPosition(wp);
      s.position.set(wp.x + (k % 2 ? 1 : -1) * u * 0.6, wp.y + u * 2.5, wp.z + u * 2.5); const sc2 = (0.8 + u * 3) * P.smoke; s.scale.set(sc2, sc2, 1); s.material.opacity = 0.6 * (1 - u) * P.smoke; });
    // gravel fountain around the truck that enters the ramp
    const fv = P.fountain || 0, fsrc = P.fsrc === "fura" ? F : SV; fount.visible = fv > 0;
    if (fv > 0) { const base = new THREE.Vector3(); fsrc.getWorldPosition(base);
      seeds.forEach(([a, b, c, d], i) => { const u = (T * 1.4 + d) % 1; m4.makeTranslation(base.x + a * 6 + a * u * 6, base.y + 0.3 + Math.sin(u * Math.PI) * (2 + b * 4) * fv, base.z + c * 6 + c * u * 6); fount.setMatrixAt(i, m4); }); fount.instanceMatrix.needsUpdate = true; }
    // gravel falling from the dump bed
    const ft = (P.tilt || 0) > 0.4; fall.visible = ft && DT.visible;
    if (fall.visible) { const bp = new THREE.Vector3(0, 0.6, 4.6); DT.localToWorld(bp); fseeds.forEach(([a, b, c], i) => { const u = (T * 1.2 + b) % 1; m4.makeTranslation(bp.x + a * 2, bp.y + 0.6 - u * u * 2.2, bp.z + c * 0.8 + u * 0.8); fall.setMatrixAt(i, m4); }); fall.instanceMatrix.needsUpdate = true; }
  } };
}

// ---------------- beach (analogy: feet sink in sand) ----------------
function buildBeach() {
  const scene = new THREE.Scene();
  scene.background = canvasTex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7a6ab8"); gr.addColorStop(0.5, "#f09080"); gr.addColorStop(1, "#ffe0a8"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  scene.environment = envTex; scene.environmentIntensity = 0.25; scene.userData.bloom = [0, 1];
  const sand = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#e8d29a"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.18, 20000, "120,90,40"); }, [20, 20]);
  const sg = new THREE.PlaneGeometry(200, 200, 120, 120); sg.rotateX(-Math.PI / 2); const pa = sg.attributes.position; for (let i = 0; i < pa.count; i++) pa.setY(i, Math.sin(pa.getX(i) * 0.6) * 0.06 + Math.sin(pa.getZ(i) * 0.9) * 0.05); sg.computeVertexNormals();
  mesh(scene, sg, new THREE.MeshStandardMaterial({ map: sand, roughness: 1 }), 0, 0, 0, false).receiveShadow = true;
  const sea = mesh(scene, new THREE.PlaneGeometry(400, 200), new THREE.MeshStandardMaterial({ color: 0x2f8fd0, metalness: 0.3, roughness: 0.15 }), 0, -0.1, -110, false); sea.rotation.x = -Math.PI / 2;
  // umbrella + footprints
  mesh(scene, new THREE.CylinderGeometry(0.04, 0.04, 2.4, 8), W(0xeeeeee), 3, 1.2, -4);
  const um = mesh(scene, new THREE.ConeGeometry(1.6, 0.6, 12), new THREE.MeshStandardMaterial({ color: 0xd21e34, roughness: 0.6 }), 3, 2.5, -4);
  for (let i = 0; i < 10; i++) { const fp = mesh(scene, new THREE.CircleGeometry(0.12, 12), W(0xc8b07a), -0.6 + (i % 2) * 0.4, 0.02, 2 - i * 0.9, false); fp.rotation.x = -Math.PI / 2; fp.scale.set(1, 1.8, 1); }
  scene.add(new THREE.HemisphereLight(0xffffff, 0xc8a060, 0.6));
  const sun = new THREE.DirectionalLight(0xffa868, 2.4); sun.position.set(14, 9, 6); sun.castShadow = true; scene.add(sun);
  return { scene, update: () => {} };
}

const BUILD = { mtn: buildMtn, beach: buildBeach };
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
