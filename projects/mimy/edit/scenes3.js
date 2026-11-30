// Three.js set for «Мимы»: city intersection. P: camera + light (0 red, 1 green), c1/c2/c3 = [x, z, yaw] cars (omit = hidden), crowd flag unused (2D)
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

function buildStreet() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8fd0f4); scene.environment = envTex; scene.environmentIntensity = 0.5; scene.userData.bloom = [0.12, 0.92];
  scene.fog = new THREE.Fog(0xbfe2f6, 30, 90);
  const asph = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#4a4a52"; g.fillRect(0, 0, w, h); speck(g, w, h, 0.25, 6000, "0,0,0"); speck(g, w, h, 0.12, 3000, "255,255,255"); }, [20, 4]);
  const road = mesh(scene, new THREE.PlaneGeometry(120, 9), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 }), 0, 0.001, -0.5); road.rotation.x = -Math.PI / 2;
  const cross = mesh(scene, new THREE.PlaneGeometry(9, 120), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 }), 0, 0.0005, -0.5); cross.rotation.x = -Math.PI / 2; // side street
  // zebra on the main road (x -2.4..-0.4) + lane dashes
  for (let i = 0; i < 9; i++) { const s = mesh(scene, new THREE.PlaneGeometry(1.8, 0.5), W(0xf4f4f0, 0.6), 7.0, 0.004, -4.3 + i * 0.95, false); s.rotation.x = -Math.PI / 2; }
  for (let i = -12; i < 12; i++) { if (Math.abs(i * 5) < 6) continue; const d = mesh(scene, new THREE.PlaneGeometry(2.4, 0.14), W(0xf2c14e, 0.6), i * 5, 0.004, -0.5, false); d.rotation.x = -Math.PI / 2; }
  // sidewalks (raised) on both sides, leaving the side street open
  const sw = W(0xcfc6b4, 0.85);
  for (const [x, w] of [[-34.5, 60], [34.5, 60]]) { mesh(scene, new THREE.BoxGeometry(w, 0.18, 6), sw, x, 0.09, 7.0); mesh(scene, new THREE.BoxGeometry(w, 0.18, 6), sw, x, 0.09, -7.0); }
  for (const x of [-34.5, 34.5]) for (const z of [4.05, -4.05]) mesh(scene, new THREE.BoxGeometry(60, 0.2, 0.15), W(0xe8e2d4, 0.6), x, 0.1, z);
  // buildings: colourful facades with windows + balconies, behind the far sidewalk
  const cols = ["#F2B23A", "#E86A7A", "#5ED5C6", "#B79AEA", "#8FD06A", "#F29A5A", "#6AB8EE", "#F4E2B8"];
  const facade = (c) => canvasTex(256, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); speck(g, w, h, 0.08, 1500); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { g.fillStyle = "#2a3a52"; g.fillRect(28 + k * 80, 30 + r * 80, 44, 54); g.fillStyle = "#ffffff"; g.fillRect(26 + k * 80, 84 + r * 80, 48, 6); g.fillStyle = "#7a5030"; g.fillRect(20 + k * 80, 26 + r * 80, 8, 62); g.fillRect(72 + k * 80, 26 + r * 80, 8, 62); } });
  let x = -40; let i = 0; while (x < 40) { const w = 6 + (i % 3) * 1.5, h = 7 + ((i * 7) % 4) * 1.6; if (Math.abs(x + w / 2) < 5) { x += w + 0.01; i++; continue; }
    const b = mesh(scene, new THREE.BoxGeometry(w, h, 5), new THREE.MeshStandardMaterial({ map: facade(cols[i % cols.length]), roughness: 0.9 }), x + w / 2, h / 2, -12.5); b.material.map.repeat.set(w / 6, h / 7);
    mesh(scene, new THREE.BoxGeometry(w + 0.3, 0.3, 5.3), W(0xf4f0e8), x + w / 2, h + 0.15, -12.5);
    for (let k = 0; k < Math.floor(w / 3); k++) { mesh(scene, new THREE.BoxGeometry(1.6, 0.12, 0.7), W(0xf4f0e8), x + 1.4 + k * 2.6, 3.4, -9.7); for (let r = 0; r < 5; r++) mesh(scene, new THREE.BoxGeometry(0.05, 0.6, 0.05), W(0x2a2a2a), x + 0.7 + k * 2.6 + r * 0.35, 3.75, -9.38); }
    const aw = mesh(scene, new THREE.BoxGeometry(w * 0.8, 0.08, 1.2), W(["#D21E34", "#2F5FA8", "#3FA860"][i % 3] === "#D21E34" ? 0xd21e34 : i % 3 === 1 ? 0x2f5fa8 : 0x3fa860, 0.7), x + w / 2, 2.7, -9.5); aw.rotation.x = 0.35;
    x += w + 0.01; i++; }
  // buildings on the near side far left/right (seen in reverse shots)
  for (const [bx, c] of [[-14, "#6AB8EE"], [14, "#F2B23A"], [-24, "#E86A7A"], [24, "#8FD06A"]]) { const b = mesh(scene, new THREE.BoxGeometry(8, 9, 5), new THREE.MeshStandardMaterial({ map: facade(c), roughness: 0.9 }), bx, 4.5, 12.5); b.material.map.repeat.set(8 / 6, 9 / 7); }
  // trees (palms) + benches + lamps
  for (const [tx, tz] of [[-18, 6.2], [18, 6.2], [-26, 6.2], [26, 6.2], [-10, -6.2], [10, -6.2], [-18, -6.2], [18, -6.2], [-26, -6.2], [26, -6.2]]) { mesh(scene, new THREE.CylinderGeometry(0.15, 0.22, 4.2, 8), W(0x8a6a40), tx, 2.1, tz); for (let k = 0; k < 7; k++) { const l = mesh(scene, new THREE.ConeGeometry(0.35, 2.4, 6), W(0x3f9a4a, 0.7), tx + Math.cos(k * 0.9) * 0.9, 4.1, tz + Math.sin(k * 0.9) * 0.9); l.rotation.set(Math.sin(k * 0.9) * 1.3, 0, -Math.cos(k * 0.9) * 1.3); } }
  for (const [lx, lz] of [[-12, 4.6], [16, 4.6], [-22, 4.6], [24, 4.6], [-6, -4.6], [6, -4.6], [-22, -4.6], [22, -4.6]]) { mesh(scene, new THREE.CylinderGeometry(0.07, 0.09, 5, 8), W(0x2a2a2e, 0.4), lx, 2.5, lz); mesh(scene, new THREE.BoxGeometry(0.9, 0.12, 0.3), W(0x2a2a2e, 0.4), lx, 5.0, lz + (lz > 0 ? -0.35 : 0.35)); }
  // traffic lights at the zebra (both sides), state from P.light
  const lights = [];
  for (const [lx, lz, ry] of [[4.4, 4.6, 0], [8.4, -4.6, Math.PI]]) { const g = new THREE.Group(); g.position.set(lx, 0, lz); g.rotation.y = ry; scene.add(g);
    mesh(g, new THREE.CylinderGeometry(0.08, 0.1, 3.2, 8), W(0x2a2a2e, 0.4), 0, 1.6, 0); mesh(g, new THREE.BoxGeometry(0.42, 1.2, 0.36), W(0x222226, 0.5), 0, 3.6, 0);
    const r = mesh(g, new THREE.SphereGeometry(0.13, 14, 10), glow(0xff2a2a), 0, 3.95, 0.19, false), y = mesh(g, new THREE.SphereGeometry(0.13, 14, 10), glow(0x4a3a10), 0, 3.6, 0.19, false), gr = mesh(g, new THREE.SphereGeometry(0.13, 14, 10), glow(0x103a1a), 0, 3.25, 0.19, false); lights.push([r, gr]); }
  // police booth (old traffic police kiosk) on the near sidewalk
  mesh(scene, new THREE.BoxGeometry(1.4, 2.3, 1.4), W(0x2f5fa8, 0.5), -4.5, 1.33, 6.5); mesh(scene, new THREE.BoxGeometry(1.6, 0.15, 1.6), W(0xf4f4f0), -4.5, 2.55, 6.5);
  mesh(scene, new THREE.BoxGeometry(1.0, 0.7, 0.05), W(0x9fc8e8, 0.05), -4.5, 1.7, 5.79, false);
  // scripted cars (c1..c3) + autonomous traffic
  const cars = [car(0xd21e34), car(0xf2c14e, "taxi"), car(0x2f8a4a)]; cars.forEach((c) => scene.add(c));
  const TR = [[0xf2c14e, "taxi"], [0x6ab8ee, "sedan"], [0xf2c14e, "taxi"], [0xe8e2d4, "sedan"], [0x3fa860, "bus"], [0xb84a6a, "sedan"], [0xf2c14e, "taxi"], [0x2a2a34, "sedan"]].map(([c, k]) => { const m = car(c, k); scene.add(m); return m; });
  const SIDE = [[0xf2c14e, "taxi"], [0x9aa0a8, "sedan"], [0xd8303c, "sedan"], [0xf2c14e, "taxi"]].map(([c, k]) => { const m = car(c, k); scene.add(m); return m; });
  // street furniture & details
  const metal = W(0x3a3a40, 0.4);
  for (const [hx, hz] of [[2.2, 4.6], [-9, -4.7], [14, 4.6]]) { mesh(scene, new THREE.CylinderGeometry(0.14, 0.17, 0.6, 12), W(0xd21e34, 0.4), hx, 0.48, hz); mesh(scene, new THREE.SphereGeometry(0.14, 12, 8), W(0xd21e34, 0.4), hx, 0.8, hz); for (const s2 of [-1, 1]) mesh(scene, new THREE.CylinderGeometry(0.05, 0.05, 0.12, 8), W(0xd21e34), hx + s2 * 0.18, 0.55, hz).rotation.z = Math.PI / 2; }
  for (const [bx, bz] of [[0.8, 4.7], [11.5, 4.7], [-7, -4.7], [12, -4.7]]) { mesh(scene, new THREE.CylinderGeometry(0.22, 0.18, 0.75, 12), W(0x3a8a4a, 0.5), bx, 0.55, bz); mesh(scene, new THREE.CylinderGeometry(0.24, 0.24, 0.06, 12), W(0x2a6a3a), bx, 0.95, bz); }
  // bus stop with an ad
  const bs = new THREE.Group(); bs.position.set(-3, 0.18, -6.0); scene.add(bs);
  mesh(bs, new THREE.BoxGeometry(3.2, 0.08, 1.3), W(0xdddddd, 0.3), 0, 2.4, 0); for (const x of [-1.5, 1.5]) mesh(bs, new THREE.BoxGeometry(0.08, 2.4, 0.08), metal, x, 1.2, -0.55);
  mesh(bs, new THREE.BoxGeometry(3.0, 2.0, 0.04), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.35, roughness: 0.05 }), 0, 1.25, -0.6);
  mesh(bs, new THREE.PlaneGeometry(1.0, 1.7), new THREE.MeshBasicMaterial({ map: textTex(["ICE", "CREAM", "🍦"], 128, 220, "#ffffff", "#e86a7a", 26) }), 1.0, 1.2, -0.57, false);
  mesh(bs, new THREE.BoxGeometry(2.4, 0.08, 0.4), W(0x8a5a30), -0.3, 0.5, -0.3);
  // shop signs + AC units + flower pots on the facades (z = -9.95)
  [["CAFÉ", "#2a2a34", "#f2c14e", -16], ["FARMACIA", "#ffffff", "#3fa860", -8], ["PANADERÍA", "#ffffff", "#c86a2a", 9], ["TACOS", "#ffffff", "#d21e34", 17], ["HOTEL", "#f2c14e", "#2f5fa8", 25]].forEach(([t, fg, bg, x]) => mesh(scene, new THREE.PlaneGeometry(3.2, 0.7), new THREE.MeshBasicMaterial({ map: textTex([t], 256, 56, fg, bg, 38) }), x, 2.25, -9.94, false));
  for (let k = 0; k < 18; k++) { const x = -36 + k * 4.3; if (Math.abs(x) < 5) continue; mesh(scene, new THREE.BoxGeometry(0.7, 0.45, 0.4), W(0xe8e8e8, 0.5), x, 5.6 + (k % 3) * 0.3, -9.8); }
  for (let k = 0; k < 24; k++) { const x = -38 + k * 3.2; if (Math.abs(x) < 5) continue; mesh(scene, new THREE.BoxGeometry(0.5, 0.25, 0.25), W(0xb86a3a), x, 3.6, -9.45); for (let f = 0; f < 3; f++) mesh(scene, new THREE.SphereGeometry(0.09, 8, 6), W([0xd21e34, 0xf2c14e, 0xe86a7a][f]), x - 0.15 + f * 0.15, 3.8, -9.45); }
  // bunting across the street + power cables
  for (let k = 0; k < 3; k++) { const x = -10 + k * 10; const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push(new THREE.Vector3(x, 6.5 - Math.sin(u * Math.PI) * 0.8, -9.6 + u * 19.2)); }
    mesh(scene, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.012, 4), W(0x222222), 0, 0, 0, false);
    for (let i = 1; i < 20; i++) { const p = pts[i]; const f = mesh(scene, new THREE.ConeGeometry(0.16, 0.36, 3), W([0xf2c14e, 0x2f5fa8, 0xd21e34][i % 3], 0.6), p.x, p.y - 0.18, p.z, false); f.rotation.x = Math.PI; } }
  // road arrows + manholes
  for (const ax of [-14, 18]) for (const az of [1.6, -2.6]) { const ar = mesh(scene, new THREE.PlaneGeometry(1.6, 0.5), new THREE.MeshBasicMaterial({ map: textTex([az > 0 ? "→" : "←"], 128, 40, "#f4f4f0", "#4a4a52", 40) }), ax, 0.006, az, false); ar.rotation.x = -Math.PI / 2; }
  for (const [mx, mz] of [[3.0, -1.6], [-6.5, 2.2], [12.5, -2.8]]) { const m = mesh(scene, new THREE.CylinderGeometry(0.38, 0.38, 0.02, 20), W(0x3a3a3a, 0.6), mx, 0.006, mz, false); }
  // parked scooters
  for (const [sx, sz] of [[-1.8, 4.9], [-1.0, 4.9]]) { const sg = new THREE.Group(); sg.position.set(sx, 0.18, sz); scene.add(sg); mesh(sg, new THREE.BoxGeometry(0.3, 0.35, 1.0), W(0x5ed5c6, 0.4), 0, 0.45, 0); mesh(sg, new THREE.CylinderGeometry(0.04, 0.04, 0.7, 6), metal, 0, 0.8, 0.45); for (const z of [-0.45, 0.45]) mesh(sg, new THREE.CylinderGeometry(0.2, 0.2, 0.1, 14), W(0x111111), 0, 0.2, z).rotation.z = Math.PI / 2; }
  // rooftop billboard
  mesh(scene, new THREE.PlaneGeometry(6, 2.2), new THREE.MeshBasicMaterial({ map: textTex(["SUPER COLA", "¡REFRESCANTE!"], 256, 96, "#ffffff", "#d21e34", 30) }), 4, 12.0, -10.2, false);
  for (const x of [2, 6]) mesh(scene, new THREE.BoxGeometry(0.1, 2.0, 0.1), metal, x, 10.4, -10.3);
  scene.add(new THREE.HemisphereLight(0xdff2ff, 0x9a8a70, 0.7));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.0); sun.position.set(-12, 20, 10); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 20, bottom: -14, near: 1, far: 70 }); scene.add(sun);
  return { scene, update: (P) => { const L = P.light || 0;
    lights.forEach(([r, g]) => { r.material.color.setHex(L < 0.5 ? 0xff2a2a : 0x4a1010); g.material.color.setHex(L < 0.5 ? 0x103a1a : 0x2aff6a); });
    const Tm = P.time || 0;
    const NT = !!P.notraffic;
    [P.c1, P.c2, P.c3].forEach((c, k) => { cars[k].visible = !!c; if (c) { const px = cars[k].position.x; cars[k].position.set(c[0], 0, c[1]); cars[k].rotation.y = c[2] || 0; cars[k].userData.wheels.forEach((w) => (w.rotation.z = -c[0] / 0.36)); } });
    // main road: far lane drives -x, near lane +x (near lane only when no scripted car); both keep moving (they have green when L=1, slow crawl when red far from the zebra)
    TR.forEach((m, k) => { const lane = k % 2 ? 1 : -1, sp = m.userData.len > 5 ? 6 : 9 + (k % 3) * 2, off = k * 17.3;
      const x = ((((Tm * sp * (L > 0.5 ? 1 : 0.35) + off) % 140) + 140) % 140) - 70; const X = lane > 0 ? x : -x; m.position.set(X, 0, lane > 0 ? 1.6 : -2.6); m.rotation.y = lane > 0 ? 0 : Math.PI;
      m.visible = !(lane > 0 && P.c1 && Math.abs(X - P.c1[0]) < 7) && !(Math.abs(X - 7) < 2.5 && L < 0.5) && !(Math.abs(X) < 5 && L < 0.5) && Math.hypot(X - P.cx, m.position.z - P.cz) > 7; if (NT && k % 2 === 1) m.visible = false; m.userData.wheels.forEach((w) => (w.rotation.z = -X * lane / 0.36)); });
    // side street (along z at x≈0): moves when the main light is red
    SIDE.forEach((m, k) => { const lane = k % 2 ? 1 : -1, z0 = ((((Tm * 9 * (L < 0.5 ? 1 : 0.15) + k * 23) % 90) + 90) % 90) - 45, Z = lane > 0 ? z0 : -z0;
      m.position.set(lane > 0 ? -2.0 : 2.0, 0, Z); m.rotation.y = lane > 0 ? -Math.PI / 2 : Math.PI / 2; m.visible = (Math.abs(Z) > 5.5 || L < 0.5) && Math.hypot(m.position.x - P.cx, Z - P.cz) > 7; if (NT) m.visible = false; m.userData.wheels.forEach((w) => (w.rotation.z = -Z * lane / 0.36)); });
  } };
}
const BUILD = { street: buildStreet };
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
