// Three.js sets for «Отис»: hall (exhibition palace + elevator tower), blue (blueprint x-ray of the safety catch), city (skyline).
// P: camera {cx,cy,cz,tx,ty,tz,fov} + scene params: plat (platform height), cut (0/1 rope cut), pawl (0..1 catches out),
//    shake, crate (1 = old hoist with a crate, no catches), hl (blueprint highlight: 1 teeth, 2 spring, 3 pawls), dusk (city 0..1)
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

// ---------------- elevator tower (shared by hall and blueprint) ----------------
const TOP = 13.6;   // pulley height
function tower(root, M) {
  const g = new THREE.Group(); root.add(g);
  const RX = 1.45;
  for (const sx of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(0.22, TOP + 0.6, 0.3), M.rail, sx * RX, (TOP + 0.6) / 2, 0);           // guide rail
    mesh(g, new THREE.BoxGeometry(0.3, TOP + 0.6, 0.12), M.frame, sx * (RX + 0.2), (TOP + 0.6) / 2, -0.32);   // back post
  }
  // ratchet teeth on the inner faces of both rails
  const tg = new THREE.BufferGeometry(); const v = [0, 0, -0.1, 0, 0, 0.1, 0.13, 0.09, -0.1, 0.13, 0.09, 0.1, 0, 0.18, -0.1, 0, 0.18, 0.1];
  tg.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); tg.setIndex([0, 2, 1, 1, 2, 3, 2, 4, 3, 3, 4, 5, 0, 1, 4, 1, 5, 4]); tg.computeVertexNormals();
  const N = Math.floor(TOP / 0.18); const teeth = new THREE.InstancedMesh(tg, M.teeth, N * 2); const m4 = new THREE.Matrix4(); let k = 0;
  for (let i = 0; i < N; i++) for (const sx of [-1, 1]) { m4.makeRotationY(sx > 0 ? Math.PI : 0); m4.setPosition(sx * (RX - 0.11), 0.3 + i * 0.18, 0); teeth.setMatrixAt(k++, m4); }
  teeth.castShadow = true; g.add(teeth);
  // top beam + pulley wheel
  mesh(g, new THREE.BoxGeometry(RX * 2 + 0.8, 0.35, 0.5), M.frame, 0, TOP + 0.6, 0);
  const pul = mesh(g, new THREE.TorusGeometry(0.42, 0.08, 12, 40), M.iron, 0, TOP, 0.0); mesh(g, new THREE.CylinderGeometry(0.06, 0.06, 0.4, 12), M.iron, 0, TOP, 0).rotation.x = Math.PI / 2;
  for (let s = 0; s < 6; s++) { const sp = mesh(pul, new THREE.BoxGeometry(0.05, 0.8, 0.05), M.iron); sp.rotation.z = s / 6 * Math.PI; }
  // moving car: platform + side frame + crossbar with spring and catches
  const car = new THREE.Group(); g.add(car);
  mesh(car, new THREE.BoxGeometry(RX * 2 - 0.3, 0.16, 1.7), M.deck, 0, 0.08, 0);
  for (const sx of [-1, 1]) { mesh(car, new THREE.BoxGeometry(0.1, 2.5, 0.1), M.frame, sx * (RX - 0.32), 1.3, -0.3); mesh(car, new THREE.BoxGeometry(0.06, 0.06, 1.6), M.frame, sx * (RX - 0.32), 1.0, 0.45).visible = true; }
  mesh(car, new THREE.BoxGeometry(0.06, 0.06, 2.5), M.frame, 0, 1.0, 0.8).rotation.y = Math.PI / 2;   // front rail
  const cross = mesh(car, new THREE.BoxGeometry(RX * 2 - 0.5, 0.2, 0.25), M.frame, 0, 2.55, -0.3);
  // spring (helix) — compressed while the rope pulls, released when cut
  const springPts = (len) => { const p = []; for (let i = 0; i <= 120; i++) { const u = i / 120; p.push(new THREE.Vector3(Math.cos(u * Math.PI * 12) * 0.12 * (0.6 + len), 2.7 + u * 0.05, -0.3 + Math.sin(u * Math.PI * 12) * 0.12)); } return p; };
  const spring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(springPts(0)), 200, 0.025, 6), M.spring); spring.castShadow = true; car.add(spring);
  const pawls = [-1, 1].map((sx) => { const p = new THREE.Group(); p.position.set(sx * 0.5, 2.55, -0.3); car.add(p);
    const arm = mesh(p, new THREE.BoxGeometry(0.5, 0.1, 0.16), M.pawl, sx * 0.25, 0, 0); return { p, sx, arm }; });
  // rope: from pulley down to crossbar (upper part) + loose stub after the cut
  const rope = mesh(g, new THREE.CylinderGeometry(0.035, 0.035, 1, 10), M.rope, 0, 0, 0);
  const stub = mesh(car, new THREE.CylinderGeometry(0.035, 0.035, 0.7, 10), M.rope, 0.08, 2.95, -0.3); stub.rotation.z = 0.5;
  const crate = new THREE.Group(); car.add(crate);
  mesh(crate, new THREE.BoxGeometry(1.2, 1.0, 1.0), M.crate, 0, 0.66, 0); mesh(crate, new THREE.BoxGeometry(1.25, 0.08, 1.05), M.frame, 0, 0.66, 0);
  // details on the car: front/side railing with balusters, iron corner plates, rivets on the crossbar
  for (let i = 0; i <= 12; i++) mesh(car, new THREE.CylinderGeometry(0.018, 0.018, 0.9, 6), M.frame, -RX + 0.35 + i * (2 * RX - 0.7) / 12, 0.6, 0.8, false);
  for (const sx of [-1, 1]) for (let i = 0; i <= 6; i++) mesh(car, new THREE.CylinderGeometry(0.018, 0.018, 0.9, 6), M.frame, sx * (RX - 0.32), 0.6, -0.75 + i * 0.26, false);
  for (const sx of [-1, 1]) for (const sz of [-0.8, 0.8]) mesh(car, new THREE.BoxGeometry(0.22, 0.2, 0.04), M.iron, sx * (RX - 0.45), 0.2, sz, false);
  for (let i = 0; i < 10; i++) mesh(car, new THREE.SphereGeometry(0.022, 6, 4), M.teeth, -RX + 0.45 + i * (2 * RX - 0.9) / 9, 2.55, -0.17, false);
  // bolts + brackets along the rails
  const boltG = new THREE.CylinderGeometry(0.03, 0.03, 0.05, 6), bolts = new THREE.InstancedMesh(boltG, M.teeth, 2 * 70); let bk = 0; const bm = new THREE.Matrix4();
  for (let i = 0; i < 70; i++) for (const sx of [-1, 1]) { bm.makeRotationX(Math.PI / 2); bm.setPosition(sx * RX, 0.3 + i * 0.2, 0.16); bolts.setMatrixAt(bk++, bm); }
  g.add(bolts);
  for (let k = 1; k < 7; k++) for (const sx of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.5, 0.08, 0.08), M.frame, sx * (RX + 0.1), k * 2, -0.18, false).rotation.z = sx * 0.6;
  // exhibit banner on the top beam
  const ban = canvasTex(1024, 160, (c, w, h) => { c.fillStyle = "#5a1a14"; c.fillRect(0, 0, w, h); c.strokeStyle = "#d8b060"; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = "#f0d890"; c.font = "bold 74px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("E. G. OTIS — SAFETY ELEVATOR", w / 2, h / 2 + 4); });
  mesh(g, new THREE.PlaneGeometry(3.6, 0.56), new THREE.MeshStandardMaterial({ map: ban, roughness: 0.8, side: THREE.DoubleSide }), 0, TOP + 0.6, 0.27, false);
  return {
    g, car, rope, stub, spring, pawls, crate, teeth, update(P) {
      const y = P.plat ?? 0; car.position.y = y + (P.shake ? Math.sin(P.time * 70) * P.shake * 0.05 : 0); car.position.x = P.shake ? Math.sin(P.time * 53) * P.shake * 0.04 : 0;
      const cy = y + 2.65, cut = (P.cut ?? 0) > 0.5;
      const ropeBot = cut ? Math.min(TOP - 0.4, cy + 2.0 + (P.cutT ?? 0) * 6) : cy;     // upper piece whips up after the cut
      rope.scale.y = Math.max(0.01, TOP - ropeBot); rope.position.set(0, (TOP + ropeBot) / 2, -0.3);
      stub.visible = cut; crate.visible = !!P.crate;
      const pw = P.crate ? 0 : (P.pawl ?? 0);
      for (const q of pawls) { q.p.rotation.z = -q.sx * pw * 0.35; q.arm.position.x = q.sx * (0.25 + pw * 0.42); }
      spring.scale.set(1 + pw * 0.4, 1, 1 + pw * 0.4);
    },
  };
}

// ---------------- hall: iron-and-glass exhibition palace ----------------
function buildHall() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x2a221c); scene.fog = new THREE.Fog(0x31281f, 9, 42);
  scene.environment = envTex; scene.environmentIntensity = 0.22;
  const planks = canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < 16; i++) { const v = 0.8 + rnd() * 0.3; g.fillStyle = `rgb(${150 * v | 0},${104 * v | 0},${64 * v | 0})`; g.fillRect(0, i * 32, w, 32); g.fillStyle = "rgba(40,24,12,0.5)"; g.fillRect(0, i * 32, w, 2); for (let j = 0; j < 3; j++) g.fillRect(rnd() * w, i * 32, 2, 32); } speck(g, w, h, 0.15, 6000); }, [10, 10]);
  const cloth = (c1, c2) => canvasTex(64, 64, (g) => { g.fillStyle = c1; g.fillRect(0, 0, 64, 64); g.fillStyle = c2; for (let i = 0; i < 4; i++) g.fillRect(i * 16, 0, 8, 64); }, [2, 2]);
  const M = {
    rail: new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.7 }), frame: new THREE.MeshStandardMaterial({ color: 0x3a3330, metalness: 0.6, roughness: 0.45 }),
    teeth: new THREE.MeshStandardMaterial({ color: 0x9a9ea6, metalness: 1, roughness: 0.3 }), iron: new THREE.MeshStandardMaterial({ color: 0x2b2c30, metalness: 0.85, roughness: 0.35 }),
    deck: new THREE.MeshStandardMaterial({ map: planks, roughness: 0.75 }), spring: new THREE.MeshStandardMaterial({ color: 0xb9bcc4, metalness: 1, roughness: 0.25 }),
    pawl: new THREE.MeshStandardMaterial({ color: 0x6a6e76, metalness: 0.9, roughness: 0.35 }), rope: new THREE.MeshStandardMaterial({ color: 0xb79a6a, roughness: 0.9 }),
    crate: new THREE.MeshStandardMaterial({ color: 0xb08250, roughness: 0.8 }),
    floor: new THREE.MeshStandardMaterial({ map: planks, roughness: 0.8 }), col: new THREE.MeshStandardMaterial({ color: 0x5f7a86, metalness: 0.5, roughness: 0.5 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xd8e6f2, emissive: 0xdfe6ea, emissiveIntensity: 0.35, transparent: true, opacity: 0.55, roughness: 0.1, side: THREE.DoubleSide }),
  };
  mesh(scene, new THREE.PlaneGeometry(120, 120), M.floor).rotation.x = -Math.PI / 2;
  // ring of iron columns + gallery
  const R = 14;
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; mesh(scene, new THREE.CylinderGeometry(0.22, 0.28, 16, 16), M.col, Math.cos(a) * R, 8, Math.sin(a) * R); }
  const gal = mesh(scene, new THREE.TorusGeometry(R - 0.8, 0.5, 8, 64), M.col, 0, 7, 0); gal.rotation.x = Math.PI / 2; gal.scale.z = 0.4;
  for (let i = 0; i < 80; i++) { const a = i / 80 * Math.PI * 2; mesh(scene, new THREE.BoxGeometry(0.05, 0.8, 0.05), M.col, Math.cos(a) * (R - 1.4), 7.6, Math.sin(a) * (R - 1.4), false); }
  // outer wall: cream plaster with tall arched windows full of daylight
  const wallT = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = "#e6dcc4"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.08, 6000);
    for (let i = 0; i < 8; i++) { const x = i * 128 + 24; g.fillStyle = "#cfe2f2"; g.fillRect(x, 120, 80, 330); g.beginPath(); g.arc(x + 40, 120, 40, Math.PI, 0); g.fill();
      g.strokeStyle = "#5f7a86"; g.lineWidth = 6; g.strokeRect(x, 120, 80, 330); g.beginPath(); g.moveTo(x + 40, 80); g.lineTo(x + 40, 450); g.moveTo(x, 230); g.lineTo(x + 80, 230); g.moveTo(x, 340); g.lineTo(x + 80, 340); g.stroke(); }
    g.fillStyle = "#b8a888"; g.fillRect(0, 470, w, 42); }, [4, 1]);
  mesh(scene, new THREE.CylinderGeometry(R + 0.4, R + 0.4, 16, 64, 1, true), new THREE.MeshStandardMaterial({ map: wallT, color: 0x7a6e60, side: THREE.BackSide, roughness: 0.9 }), 0, 8, 0, false);
  // dome: glass shell + iron ribs
  const dome = mesh(scene, new THREE.SphereGeometry(R, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), M.glass, 0, 16, 0, false); dome.scale.y = 0.55;
  for (let i = 0; i < 24; i++) { const rib = mesh(scene, new THREE.TorusGeometry(R, 0.12, 6, 48, Math.PI), M.col, 0, 16, 0, false); rib.rotation.y = i / 24 * Math.PI; rib.scale.y = 0.55; }
  for (let k = 1; k < 4; k++) { const ring = mesh(scene, new THREE.TorusGeometry(R * Math.cos(k * 0.38), 0.1, 6, 64), M.col, 0, 16 + R * 0.55 * Math.sin(k * 0.38), 0, false); ring.rotation.x = Math.PI / 2; }
  // flags + exhibition stalls around
  const flagC = ["#C8231E", "#2F5FA8", "#F2C14E", "#3FA05A", "#FFFFFF"];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + 0.1; const f = mesh(scene, new THREE.PlaneGeometry(1.0, 1.8), new THREE.MeshStandardMaterial({ map: cloth(flagC[i % 5], flagC[(i + 2) % 5]), side: THREE.DoubleSide, roughness: 0.9 }), Math.cos(a) * (R - 1.2), 9.4, Math.sin(a) * (R - 1.2), false); f.lookAt(0, 9.4, 0); }
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.3; const x = Math.cos(a) * 9, z = Math.sin(a) * 9;
    mesh(scene, new THREE.BoxGeometry(2.2, 1.0, 1.2), new THREE.MeshStandardMaterial({ map: cloth(flagC[(i + 1) % 5], "#F4EEDC"), roughness: 0.85 }), x, 0.5, z).lookAt(0, 0.5, 0);
    mesh(scene, new THREE.CylinderGeometry(0.25 + rnd() * 0.2, 0.3, 0.8 + rnd(), 16), M.frame, x, 1.4, z); }
  // scaffold for the helper with the axe (deck top y=10.06, right of the tower)
  mesh(scene, new THREE.BoxGeometry(1.5, 0.12, 1.5), M.deck, 2.75, 10.0, 0.4);
  for (const [dx, dz] of [[-0.65, -0.65], [0.65, -0.65], [-0.65, 0.65], [0.65, 0.65]]) mesh(scene, new THREE.BoxGeometry(0.1, 10, 0.1), M.rail, 2.75 + dx, 5.0, 0.4 + dz);
  for (let k = 1; k < 5; k++) mesh(scene, new THREE.BoxGeometry(1.4, 0.06, 0.06), M.rail, 2.75, k * 2, 1.05, false);
  // red carpet ring + velvet rope barrier around the tower
  const carpet = mesh(scene, new THREE.RingGeometry(2.4, 4.2, 64), new THREE.MeshStandardMaterial({ color: 0x7a1c1c, roughness: 0.95 }), 0, 0.01, 0, false); carpet.rotation.x = -Math.PI / 2;
  const brass = new THREE.MeshStandardMaterial({ color: 0xc9a14a, metalness: 1, roughness: 0.3 }), velvet = new THREE.MeshStandardMaterial({ color: 0x9a1f2a, roughness: 0.8 });
  const NP = 14; for (let i = 0; i < NP; i++) { const a0 = i / NP * Math.PI * 2, a1 = (i + 1) / NP * Math.PI * 2, r = 4.0;
    mesh(scene, new THREE.CylinderGeometry(0.04, 0.09, 1.0, 12), brass, Math.cos(a0) * r, 0.5, Math.sin(a0) * r, false); mesh(scene, new THREE.SphereGeometry(0.07, 12, 8), brass, Math.cos(a0) * r, 1.03, Math.sin(a0) * r, false);
    const pts = [0, 0.5, 1].map((u) => { const a = a0 + (a1 - a0) * u; return new THREE.Vector3(Math.cos(a) * r, 0.95 - (u === 0.5 ? 0.18 : 0), Math.sin(a) * r); });
    mesh(scene, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.025, 6), velvet, 0, 0, 0, false); }
  // steam-engine exhibits with spinning flywheels
  const flywheels = [];
  for (const [ax, az, rot] of [[-7.5, -4.5, 0.6], [7.8, -3.8, -0.5], [-8.2, 4.2, 2.5]]) {
    const e = new THREE.Group(); e.position.set(ax, 0, az); e.rotation.y = rot; scene.add(e);
    mesh(e, new THREE.BoxGeometry(3.2, 0.5, 1.4), M.frame, 0, 0.25, 0);
    const boil = mesh(e, new THREE.CylinderGeometry(0.55, 0.55, 2.0, 24), M.iron, -0.6, 1.1, 0); boil.rotation.z = Math.PI / 2;
    mesh(e, new THREE.CylinderGeometry(0.12, 0.15, 1.4, 12), M.iron, -1.2, 2.2, 0); mesh(e, new THREE.SphereGeometry(0.22, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), brass, -0.3, 1.62, 0);
    const fw = new THREE.Group(); fw.position.set(1.1, 1.3, 0); e.add(fw); mesh(fw, new THREE.TorusGeometry(0.85, 0.09, 10, 40), M.iron); for (let k = 0; k < 8; k++) { const sp = mesh(fw, new THREE.BoxGeometry(0.06, 1.65, 0.06), M.iron); sp.rotation.z = k / 8 * Math.PI; }
    mesh(e, new THREE.BoxGeometry(0.2, 1.1, 0.2), M.frame, 1.1, 0.75, -0.25); mesh(e, new THREE.BoxGeometry(1.2, 0.06, 0.06), M.teeth, 0.45, 1.3, 0.12);
    flywheels.push(fw); }
  // crates, barrels, potted palms
  const crateM = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = "#9a6a3a"; c.fillRect(0, 0, w, h); c.fillStyle = "#6a4422"; for (let i = 0; i < 4; i++) c.fillRect(0, i * 32, w, 3); c.fillRect(0, 0, 8, h); c.fillRect(w - 8, 0, 8, h); c.strokeStyle = "#6a4422"; c.lineWidth = 8; c.beginPath(); c.moveTo(8, 8); c.lineTo(w - 8, h - 8); c.stroke(); }), roughness: 0.85 });
  for (const [x, z, sc, ry] of [[-3.4, -2.2, 0.9, 0.3], [-3.0, -3.1, 0.7, 0.9], [-3.3, -2.7, 0.6, 0.1], [5.5, 3.2, 0.8, 0.6], [5.9, 2.3, 0.6, 0.2]]) { const c = mesh(scene, new THREE.BoxGeometry(sc, sc, sc), crateM, x, sc / 2 + (sc < 0.65 ? 0.8 : 0), z); c.rotation.y = ry; }
  const barrelM = new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: 0.8 });
  for (const [x, z] of [[3.6, -2.6], [4.1, -2.1], [3.9, -3.2]]) { mesh(scene, new THREE.CylinderGeometry(0.36, 0.36, 0.95, 20), barrelM, x, 0.48, z); for (const y of [0.15, 0.8]) { const hp = mesh(scene, new THREE.TorusGeometry(0.37, 0.025, 6, 24), M.frame, x, y, z, false); hp.rotation.x = Math.PI / 2; } }
  const leaf = new THREE.MeshStandardMaterial({ color: 0x3f6a34, roughness: 0.7, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.5, x = Math.cos(a) * 11.5, z = Math.sin(a) * 11.5;
    mesh(scene, new THREE.CylinderGeometry(0.45, 0.32, 0.7, 16), new THREE.MeshStandardMaterial({ color: 0x8a4a2a, roughness: 0.8 }), x, 0.35, z);
    mesh(scene, new THREE.CylinderGeometry(0.05, 0.07, 1.6, 8), M.rail, x, 1.4, z);
    for (let k = 0; k < 8; k++) { const lf = mesh(scene, new THREE.PlaneGeometry(0.35, 1.5), leaf, x, 2.2, z, false); lf.rotation.set(-1.0 + rnd() * 0.3, k / 8 * Math.PI * 2, 0); lf.translateY(0.6); } }
  // central chandelier under the dome
  const ch = new THREE.Group(); ch.position.set(0, 21.5, 0); scene.add(ch);
  mesh(ch, new THREE.TorusGeometry(2.2, 0.06, 8, 48), brass, 0, 0, 0, false).rotation.x = Math.PI / 2;
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; mesh(ch, new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffe0a8 }), Math.cos(a) * 2.2, 0.15, Math.sin(a) * 2.2, false); }
  mesh(ch, new THREE.CylinderGeometry(0.02, 0.02, 3, 6), M.frame, 0, 1.5, 0, false);
  const chl = new THREE.PointLight(0xffc890, 30, 18, 1.6); chl.position.set(0, 20.5, 0); scene.add(chl);
  // steam puffs from the engines (soft sprites drifting up)
  const sc2 = document.createElement("canvas"); sc2.width = sc2.height = 128; const sg = sc2.getContext("2d"); const sr = sg.createRadialGradient(64, 64, 0, 64, 64, 64); sr.addColorStop(0, "rgba(235,230,225,0.55)"); sr.addColorStop(1, "rgba(235,230,225,0)"); sg.fillStyle = sr; sg.fillRect(0, 0, 128, 128);
  const steamTex = new THREE.CanvasTexture(sc2), puffs = [];
  for (const [ax, az] of [[-7.5, -4.5], [7.8, -3.8], [-8.2, 4.2]]) for (let k = 0; k < 6; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0.6 })); sp.userData = { ax, az, k }; scene.add(sp); puffs.push(sp); }
  const tw = tower(scene, M);
  scene.add(new THREE.HemisphereLight(0xffe2c0, 0x2a1e16, 0.28));
  // hanging gas lamps: warm pools of light + glowing bulbs (bloom picks them up)
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2, x = Math.cos(a) * 6.5, z = Math.sin(a) * 6.5;
    mesh(scene, new THREE.CylinderGeometry(0.015, 0.015, 7, 6), M.frame, x, 12.5, z, false);
    mesh(scene, new THREE.ConeGeometry(0.45, 0.35, 16, 1, true), M.frame, x, 9.1, z, false);
    mesh(scene, new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }), x, 8.9, z, false);
    const pl = new THREE.PointLight(0xffb46a, 22, 14, 1.6); pl.position.set(x, 8.7, z); scene.add(pl); }
  // dust in the air, catching the light
  const dc = document.createElement("canvas"); dc.width = dc.height = 64; const dg = dc.getContext("2d"); const rg = dg.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, "rgba(255,235,200,1)"); rg.addColorStop(1, "rgba(255,235,200,0)"); dg.fillStyle = rg; dg.fillRect(0, 0, 64, 64);
  const dpos = []; for (let i = 0; i < 2500; i++) dpos.push((rnd() - 0.5) * 16, rnd() * 15, (rnd() - 0.5) * 16);
  const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute("position", new THREE.Float32BufferAttribute(dpos, 3));
  const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ size: 0.025, map: new THREE.CanvasTexture(dc), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(dust);
  const sun = new THREE.DirectionalLight(0xffd8a8, 5.0); sun.position.set(6, 26, 4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 16, bottom: -6, near: 1, far: 60 }); sun.shadow.bias = -0.0004; scene.add(sun);
  return { scene, update: (P) => { tw.update(P); const T = P.time || 0; dust.rotation.y = T * 0.02; dust.position.y = -(T * 0.05 % 1);
    for (const fw of flywheels) fw.rotation.z = -T * 2.4;
    for (const sp of puffs) { const { ax, az, k } = sp.userData, u = (T * 0.35 + k / 6) % 1; sp.position.set(ax - 1.2 + Math.sin(u * 6 + k) * 0.3, 2.9 + u * 4, az); const sc = 0.6 + u * 2.4; sp.scale.set(sc, sc, 1); sp.material.opacity = 0.55 * (1 - u); } } };
}

// ---------------- blueprint: x-ray of the same tower ----------------
function buildBlue() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b2440); scene.fog = new THREE.Fog(0x0b2440, 14, 40);
  const ghost = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false });
  const HL = new THREE.MeshStandardMaterial({ color: 0xff8a3a, emissive: 0xff6a1a, emissiveIntensity: 0.9 });
  const M = { rail: ghost(0x6ad0ff, 0.22), frame: ghost(0x6ad0ff, 0.3), teeth: ghost(0x9fe4ff, 0.5), iron: ghost(0x6ad0ff, 0.4), deck: ghost(0x6ad0ff, 0.25), spring: ghost(0x9fe4ff, 0.6), pawl: ghost(0x9fe4ff, 0.6), rope: ghost(0xffffff, 0.7), crate: ghost(0x6ad0ff, 0.2) };
  const tw = tower(scene, M);
  // cyan edges on every part
  tw.g.traverse((o) => { if (o.isMesh && !o.isInstancedMesh) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 25), new THREE.LineBasicMaterial({ color: 0x9fe4ff, transparent: true, opacity: 0.55 })); o.add(e); } });
  const grid = new THREE.GridHelper(60, 60, 0x2f7fc0, 0x1a4f80); scene.add(grid);
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(3 + i * 2.5, 0.01, 4, 96), ghost(0x2f7fc0, 0.6)); r.position.set(0, 6, -6); scene.add(r); }
  scene.add(new THREE.AmbientLight(0xffffff, 1.2));
  const base = { teeth: tw.teeth.material, spring: tw.spring.material, pawl: tw.pawls[0].arm.material };
  return { scene, update: (P) => { tw.update(P);
    tw.teeth.material = P.hl === 1 ? HL : base.teeth; tw.spring.material = P.hl === 2 || P.hl === 3 ? HL : base.spring;
    for (const q of tw.pawls) q.arm.material = P.hl === 3 ? HL : base.pawl; } };
}

// ---------------- city: dusk skyline of elevators' grandchildren ----------------
function buildCity() {
  const scene = new THREE.Scene();
  const sky = canvasTex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1d2a5a"); gr.addColorStop(0.55, "#c86a6a"); gr.addColorStop(1, "#ffc27a"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  scene.background = sky; scene.fog = new THREE.Fog(0xc8807a, 30, 140);
  const win = canvasTex(64, 128, (g, w, h) => { g.fillStyle = "#2a2f45"; g.fillRect(0, 0, w, h); for (let y = 4; y < h; y += 10) for (let x = 4; x < w; x += 10) { g.fillStyle = rnd() < 0.45 ? "#ffd98a" : "#3a4466"; g.fillRect(x, y, 6, 6); } }, [1, 1]);
  const bm = new THREE.MeshStandardMaterial({ map: win, emissive: 0xffffff, emissiveMap: win, emissiveIntensity: 0.6, roughness: 0.6 });
  for (let i = 0; i < 70; i++) { const h = 8 + rnd() * 40 * (rnd() < 0.2 ? 1.8 : 1), w = 3 + rnd() * 4; const x = (rnd() - 0.5) * 120, z = -20 - rnd() * 80;
    const m = mesh(scene, new THREE.BoxGeometry(w, h, w), bm, x, h / 2, z, false); m.material = bm.clone(); m.material.map = win.clone(); m.material.map.repeat.set(w / 4, h / 8); m.material.emissiveMap = m.material.map; }
  mesh(scene, new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x2a2630, roughness: 0.9 })).rotation.x = -Math.PI / 2;
  scene.add(new THREE.HemisphereLight(0xffc8a0, 0x302838, 1.0));
  return { scene, update: () => {} };
}

const BUILD = { hall: buildHall, blue: buildBlue, city: buildCity };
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
