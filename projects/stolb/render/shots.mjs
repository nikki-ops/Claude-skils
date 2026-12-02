// h.mjs
function h(type, props, ...children) {
  if (typeof type === "function") return type({ ...props || {}, children: children.flat(Infinity) });
  return { type, props: props || {}, children: children.flat(Infinity).filter((c) => c != null && c !== false && c !== true) };
}
var __h = h;

// ../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/char.jsx
var INK = "#1E1418";
var LIMB = "#241E2C";
var f = (n) => Math.round(n * 10) / 10;
var circ = (cx, cy, rx, ry = rx) => {
  const k = 0.5523, ox = rx * k, oy = ry * k;
  return `M${f(cx)} ${f(cy - ry)} C${f(cx + ox)} ${f(cy - ry)} ${f(cx + rx)} ${f(cy - oy)} ${f(cx + rx)} ${f(cy)} C${f(cx + rx)} ${f(cy + oy)} ${f(cx + ox)} ${f(cy + ry)} ${f(cx)} ${f(cy + ry)} C${f(cx - ox)} ${f(cy + ry)} ${f(cx - rx)} ${f(cy + oy)} ${f(cx - rx)} ${f(cy)} C${f(cx - rx)} ${f(cy - oy)} ${f(cx - ox)} ${f(cy - ry)} ${f(cx)} ${f(cy - ry)} Z`;
};
var HR = [157, 150, 146, 142, 139, 137, 140, 144, 149, 149, 147, 151, 158, 162, 163, 164, 161, 154, 150, 152, 155, 159, 163, 163].map((r) => r * 1.19);
var HT = (deg) => 10 + 17 * Math.pow((1 + Math.cos((deg - 30) * Math.PI / 180)) / 2, 1.5);
var blob = (cx, cy, rf, sx = 1, sy = 1, dx = 0, dy = 0) => {
  const pts = [];
  for (let i = 0; i < 24; i++) {
    const a = i * 15 * Math.PI / 180, r = rf(i * 15, HR[i]);
    pts.push([cx + dx + Math.cos(a) * r * sx, cy + dy + Math.sin(a) * r * sy]);
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < 24; i++) {
    const p0 = pts[(i + 23) % 24], p1 = pts[i], p2 = pts[(i + 1) % 24], p3 = pts[(i + 2) % 24];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + " Z";
};
var HEAD_INK = blob(300, 250, (deg, r) => r + HT(deg));
var HEAD_FILL = blob(300, 250, (deg, r) => r);
var HEAD_LIT = blob(300, 250, (deg, r) => r * 0.9, 1, 1, -16, -14);
var P = (d, o = {}) => /* @__PURE__ */ __h("path", { d, x: 0, y: 0, width: 600, height: 1e3, ...o });
var win = (a, b, dur) => {
  if (a == null) return [];
  const k = [];
  if (a > 0) k.push({ at: 0, value: 0, easing: "hold" });
  k.push({ at: a, value: 1, easing: "hold" });
  if (b != null && b < dur) k.push({ at: b, value: 0, easing: "hold" });
  if (k.length < 2) k.push({ at: Math.min(dur, a + 0.01), value: 1, easing: "hold" });
  return [{ property: "opacity", keyframes: k }];
};
var blinkAnim = (blinks, dur) => {
  const kf = [{ at: 0, value: 0 }];
  for (const t of blinks) if (t > 0.05 && t + 0.12 < dur) kf.push({ at: t - 0.01, value: 0 }, { at: t + 0.03, value: 1 }, { at: t + 0.1, value: 0 });
  return kf.length > 1 ? [{ property: "morphProgress", keyframes: kf }] : [];
};
function Eyes({ kind, blinks, dur }) {
  const out = [];
  for (const x of [244, 352]) {
    const cy = 230, rx = 24;
    if (kind === "smug") {
      const d = `M${x - rx} ${cy - 4} L${x + rx} ${cy - 6} C${x + rx * 0.9} ${cy + 12} ${x + rx * 0.5} ${cy + 20} ${x} ${cy + 20} C${x - rx * 0.5} ${cy + 20} ${x - rx * 0.9} ${cy + 12} ${x - rx} ${cy - 4} Z`;
      const c = `M${x - rx} ${cy + 12} L${x + rx} ${cy + 12} C${x + rx} ${cy + 14} ${x + rx * 0.6} ${cy + 15} ${x} ${cy + 15} C${x - rx * 0.6} ${cy + 15} ${x - rx} ${cy + 14} ${x - rx} ${cy + 12} Z`;
      out.push(P(d, { fill: INK, morphTo: c, animate: blinkAnim(blinks, dur) }));
    } else if (kind === "open") {
      out.push(P(circ(x, cy, 17, 25), { fill: INK, morphTo: circ(x, cy + 6, 18, 2.5), animate: blinkAnim(blinks, dur) }));
    } else if (kind === "happy") {
      out.push(P(`M${x - 22} ${cy + 10} Q${x} ${cy - 22} ${x + 22} ${cy + 10}`, { stroke: { width: 11, color: INK, cap: "round" } }));
    } else if (kind === "shock") {
      out.push(P(circ(x, cy, 34, 36), { fill: "#FFFFFF", stroke: { width: 8, color: INK } }));
      out.push(P(circ(x, cy + 2, 9, 9), { fill: INK }));
    } else if (kind === "squint") {
      const s = x < 300 ? 1 : -1;
      out.push(P(`M${x - 18 * s} ${cy - 16} L${x + 16 * s} ${cy} L${x - 18 * s} ${cy + 16}`, { stroke: { width: 11, color: INK, cap: "round" } }));
    }
  }
  return out;
}
function Brows({ kind }) {
  if (kind === "none") return [];
  const s = { stroke: { width: 15, color: INK, cap: "round" } };
  const b = { smug: [[-6, 2], [-22, -8]], flat: [[0, 0], [0, 0]], up: [[-30, -24], [-30, -24]], angry: [[8, -14], [8, -14]], sad: [[-14, 10], [-14, 10]] }[kind] || [[0, 0], [0, 0]];
  return [244, 352].map((x, i) => {
    const y = 168 + b[i][0], tilt = (i === 0 ? 1 : -1) * b[i][1] * 0.5;
    return P(`M${x - 30} ${y + tilt + 4} Q${x - 4} ${y - 10} ${x + 30} ${y - tilt}`, s);
  });
}
var MOUTH_CLOSED = "M266 292 L322 292 C322 297 308 301 294 301 C280 301 266 297 266 292 Z";
var MOUTH_OPEN = "M260 282 L328 282 C328 318 310 332 294 332 C278 332 260 318 260 282 Z";
function Mouth({ kind, talk, dur }) {
  if (kind === "smirk") return [P("M252 312 Q276 322 304 296", { stroke: { width: 10, color: INK, cap: "round" } })];
  if (kind === "flat") return [P("M256 310 L302 306", { stroke: { width: 10, color: INK, cap: "round" } })];
  if (kind === "grin") return [P("M246 278 L346 278 C346 330 318 350 296 350 C274 350 246 330 246 278 Z", { fill: INK }), P(circ(296, 332, 24, 12), { fill: "#E86A7A" })];
  if (kind === "o") return [P(circ(296, 304, 17, 22), { fill: INK })];
  if (kind === "teeth") return [P("M252 282 L340 282 L336 318 L256 318 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } }), P("M254 300 L338 300", { stroke: { width: 5, color: INK } })];
  const kf = [{ at: 0, value: 0 }];
  let last = 0;
  for (const [a, b] of talk || []) {
    let t = Math.max(a, last + 0.02), on = 1;
    while (t < Math.min(b, dur - 0.05)) {
      kf.push({ at: f(t * 100) / 100, value: on ? 0.9 : 0.15 });
      on = !on;
      t += on ? 0.1 : 0.08;
    }
    if (t < dur - 0.03) kf.push({ at: f(t * 100) / 100, value: 0 });
    last = t;
  }
  return [P(MOUTH_CLOSED, { fill: INK, morphTo: MOUTH_OPEN, animate: kf.length > 1 ? [{ property: "morphProgress", keyframes: kf }] : [] })];
}
function Face({ e, dur }) {
  const lk = e.look || [0, 0];
  return [
    ...e.glow ? [/* @__PURE__ */ __h("rect", { x: 120, y: 196, width: 360, height: 70, radius: 30, fill: "#FBD563", opacity: 0.9, effects: [{ kind: "blur", params: { px: 9 } }] })] : [],
    /* @__PURE__ */ __h("frame", { x: lk[0] * 14, y: lk[1] * 10, width: 600, height: 1e3, layout: "none" }, Eyes({ kind: e.eyes || "smug", blinks: e.blinks || [], dur })),
    ...Brows({ kind: e.brows || "smug" }),
    ...Mouth({ kind: e.mouth || "smirk", talk: e.talk, dur }),
    ...e.glasses ? [P(circ(244, 232, 40, 40), { stroke: { width: 7, color: INK } }), P(circ(352, 232, 40, 40), { stroke: { width: 7, color: INK } }), P("M284 232 L312 232", { stroke: { width: 7, color: INK } })] : [],
    ...e.stache ? [P("M250 272 C268 256 288 264 296 272 C304 264 324 256 342 272 C324 280 268 280 250 272 Z", { fill: INK })] : [],
    ...e.sweat ? [P("M440 170 C460 200 470 215 455 228 C440 238 425 222 432 205 Z", { fill: "#9AD4FF", stroke: { width: 6, color: INK } })] : [],
    ...e.blush ? [P(circ(200, 286, 26, 14), { fill: "#F5A3B4" }), P(circ(398, 286, 26, 14), { fill: "#F5A3B4" })] : []
  ];
}
var HAT = {
  boater: () => [
    // brim: dark underside, lighter top plane, rim light on the right
    P("M112 108 C112 80 476 72 476 98 C476 126 112 134 112 108 Z", { fill: "#1E1A1E", stroke: { width: 8, color: INK } }),
    P("M128 104 C140 86 460 80 462 96 C430 90 160 96 128 112 Z", { fill: "#4A4448" }),
    P("M380 88 C430 86 462 90 466 100 C460 110 430 116 400 118 C440 108 452 100 380 88 Z", { fill: "#8A8496" }),
    // crown body (near-black) with a recessed glossy window
    P("M188 102 L180 26 C180 6 406 0 408 20 L412 96 C340 104 260 106 188 102 Z", { fill: "#2A2026", stroke: { width: 8, color: INK } }),
    P("M204 88 L198 34 C260 26 340 22 392 26 L396 84 C330 90 262 92 204 88 Z", { fill: "#6B4330" }),
    P("M201 64 C262 62 330 58 394 58 L396 84 C330 90 262 92 204 88 Z", { fill: "#E8DDB0" }),
    P("M201 64 C262 62 330 58 394 58 L394 62 C330 63 262 66 201 68 Z", { fill: "#B89A70" }),
    P(circ(232, 76, 26, 13), { fill: "#C9BE96", opacity: 0.8 }),
    P(circ(318, 44, 30, 8), { fill: "#8A5A44", opacity: 0.6 }),
    P("M206 36 L212 86 L218 86 L212 34 Z", { fill: "#FFFFFF", opacity: 0.12 }),
    P("M198 34 C260 26 340 22 392 26", { stroke: { width: 5, color: "#4A3C40" } }),
    // top rim highlight
    P("M196 14 C260 6 340 4 396 12", { stroke: { width: 5, color: "#5A5058", cap: "round" } })
  ],
  bowler: () => [P("M150 96 C150 76 450 76 450 96 C450 112 150 112 150 96 Z", { fill: "#4A2F25", stroke: { width: 8, color: INK } }), P("M192 96 C192 -10 408 -10 408 96 Z", { fill: "#5A3B2E", stroke: { width: 8, color: INK } }), P("M200 84 L400 84", { stroke: { width: 12, color: "#3A2219" } })],
  straw: () => [P("M80 110 C80 70 520 70 520 110 C520 140 80 140 80 110 Z", { fill: "#F2C14E", stroke: { width: 8, color: INK } }), P("M190 104 C190 0 410 0 410 104 Z", { fill: "#F5CD62", stroke: { width: 8, color: INK } }), /* @__PURE__ */ __h("rect", { x: 194, y: 74, width: 212, height: 24, fill: "#2B5FA8" })],
  visor: () => [P("M120 150 C160 70 440 70 480 150 L470 165 C430 105 170 105 130 165 Z", { fill: "#3FBF6A", stroke: { width: 8, color: INK } }), P("M150 150 C200 200 400 200 450 150 C420 190 180 190 150 150 Z", { fill: "#2E9A52", stroke: { width: 6, color: INK } })],
  beret: () => [P("M120 120 C110 20 470 0 480 110 C420 140 180 140 120 120 Z", { fill: "#D94055", stroke: { width: 8, color: INK } })],
  cap: () => [P("M150 120 C150 20 450 20 450 120 Z", { fill: "#2F6FB8", stroke: { width: 8, color: INK } }), P("M420 112 L540 120 L430 132 Z", { fill: "#2A5A99", stroke: { width: 6, color: INK } })]
};
var ARM = {
  lift: [[212, 440], [130, 330], [150, 120], [220, -20]],
  point: [[212, 440], [120, 470], [60, 420], [-20, 380]],
  slap: [[212, 440], [150, 560], [180, 680], [260, 720]],
  knock: [[212, 440], [100, 380], [40, 300], [-10, 240]],
  down: [[212, 440], [192, 540], [178, 630], [176, 700]],
  hip: [[212, 440], [120, 520], [120, 600], [190, 610]],
  up: [[212, 440], [120, 420], [110, 330], [138, 246]],
  wave: [[212, 440], [100, 440], [70, 360], [90, 280]],
  fwd: [[212, 440], [120, 520], [70, 560], [20, 560]],
  hold: [[212, 440], [170, 540], [220, 580], [270, 560]]
};
var mirrorArm = (a) => a.map(([x, y]) => [600 - x, y]);
var armD = (a) => `M${a[0][0]} ${a[0][1]} C${a[1][0]} ${a[1][1]} ${a[2][0]} ${a[2][1]} ${a[3][0]} ${a[3][1]}`;
function Arm({ side, from, to, at, dur, pts }) {
  if (pts) {
    const A3 = side === "r" ? mirrorArm(pts) : pts;
    return P(armD(A3), { stroke: { width: 22, color: LIMB, cap: "round" } });
  }
  let A2 = ARM[from], B = ARM[to || from];
  if (side === "r") {
    A2 = mirrorArm(A2);
    B = mirrorArm(B);
  }
  const anim = to && to !== from ? [{ property: "morphProgress", keyframes: [{ at: 0, value: 0, easing: "hold" }, { at: Math.max(0.01, at), value: 0, easing: [0.3, 1.4, 0.5, 1] }, { at: Math.min(dur - 0.01, at + 0.33), value: 1 }] }] : [];
  return P(armD(A2), { stroke: { width: 22, color: LIMB, cap: "round" }, morphTo: armD(B), animate: anim });
}
var OUTFIT = {
  hero: { body: "#7CECBE", shade: "#3FB89C", bodyIn: "#4DC5BF", shadeIn: "#2E968F", hat: "boater", bow: true },
  buddy: { body: "#4CC24A", shade: "#2F9A33", hat: "straw", overalls: true },
  skeptic: { body: "#C99A2E", shade: "#8A6418", hat: "bowler", plaid: true, tie: "#6C3FA0" },
  bookie: { body: "#B79AE8", shade: "#8A6CC4", hat: "visor", tie: "#3FBF6A" },
  old: { body: "#8F9BB8", shade: "#66708E", hat: null, tie: "#3A4060" },
  red: { body: "#2FA3A0", shade: "#1E7A78", hat: "beret" },
  sailor: { body: "#F2F2F2", shade: "#C9CCD8", hat: "cap", tie: "#2F6FB8" }
};
function Toon({ env = "out", x, y, s = 1, o = "hero", dur, face = {}, faces, arms = {}, sit = false, laugh = false, hold = [], flip = false, anim = [], pose = null, handR = [], handL = [], tint = null, shadow = true, details = true }) {
  const O0 = OUTFIT[o];
  const O = env === "in" ? { ...O0, body: O0.bodyIn || O0.body, shade: O0.shadeIn || O0.shade } : O0;
  const fs = faces || [{ at: 0, ...face }];
  const legD = (p) => `M${p[0][0]} ${p[0][1]} C${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]} ${p[3][0]} ${p[3][1]}`;
  const legs = pose && pose.legL ? [P(legD(pose.legL), { stroke: { width: 22, color: LIMB, cap: "round" } }), P(legD(pose.legR), { stroke: { width: 22, color: LIMB, cap: "round" } })] : sit ? [P("M250 690 C240 760 170 780 150 790 C140 860 150 930 160 985", { stroke: { width: 22, color: LIMB, cap: "round" } }), P("M350 690 C340 760 290 780 270 790 C262 860 268 930 276 985", { stroke: { width: 22, color: LIMB, cap: "round" } })] : [P("M255 690 C252 780 246 880 240 985", { stroke: { width: 22, color: LIMB, cap: "round" } }), P("M345 690 C348 780 354 880 360 985", { stroke: { width: 22, color: LIMB, cap: "round" } })];
  const body = [
    P("M180 450 C180 395 420 395 420 450 L440 655 C447 710 153 710 160 655 Z", { fill: O.body, stroke: { width: 9, color: INK } }),
    P("M350 418 C392 420 404 432 405 440 L438 655 C442 690 410 702 384 703 C410 640 396 500 350 418 Z", { fill: O.shade }),
    P("M180 450 C180 395 420 395 420 450 L440 655 C447 710 153 710 160 655 Z", { stroke: { width: 9, color: INK } })
  ];
  if (O.plaid) for (let i = 0; i < 6; i++) {
    body.splice(2, 0, P(`M${190 + i * 45} 410 L${178 + i * 48} 700`, { stroke: { width: 6, color: "#8A6418" } }), P(`M165 ${470 + i * 40} L435 ${470 + i * 40}`, { stroke: { width: 5, color: "#E0B24A" } }));
  }
  if (O.overalls) body.splice(2, 0, P("M205 520 L395 520 L425 660 C430 700 170 700 175 660 Z", { fill: "#2F6FB8" }), P("M225 520 L215 430 M375 520 L385 430", { stroke: { width: 16, color: "#2F6FB8", cap: "round" } }));
  if (details) body.push(
    P("M240 430 C270 452 330 452 360 430", { stroke: { width: 6, color: O.shade, cap: "round" } }),
    /* @__PURE__ */ __h("rect", { x: 198, y: 520, width: 62, height: 52, radius: 8, fill: "none", strokeColor: O.shade, strokeWidth: 5 }),
    /* @__PURE__ */ __h("rect", { x: 340, y: 520, width: 62, height: 52, radius: 8, fill: "none", strokeColor: O.shade, strokeWidth: 5 }),
    P("M168 640 C250 655 350 655 432 640", { stroke: { width: 9, color: O.shade, cap: "round" } })
  );
  if (O.tie) body.push(P("M300 425 L318 450 L310 560 L300 580 L290 560 L282 450 Z", { fill: O.tie, stroke: { width: 6, color: INK } }));
  const bowN = O.bow ? [
    P("M300 482 L208 440 C188 458 188 510 208 526 Z", { fill: "#E0283C", stroke: { width: 9, color: INK } }),
    P("M300 482 L392 440 C412 458 412 510 392 526 Z", { fill: "#E0283C", stroke: { width: 9, color: INK } }),
    P("M300 482 L262 466 C258 480 258 494 262 502 Z", { fill: "#B8182E" }),
    P("M300 482 L338 466 C342 480 342 494 338 502 Z", { fill: "#B8182E" }),
    P("M214 448 L270 470", { stroke: { width: 6, color: "#F3A0B0", cap: "round" } }),
    P("M386 448 L330 470", { stroke: { width: 6, color: "#F3A0B0", cap: "round" } }),
    ...[[232, 466, 12, 9], [244, 506, 12, 9], [208, 488, 8, 10], [270, 488, 7, 9], [368, 466, 12, 9], [356, 506, 12, 9], [392, 488, 8, 10], [330, 488, 7, 9]].map(([cx, cy, rx, ry]) => P(circ(cx, cy, rx, ry), { fill: "#F4F2F4" })),
    /* @__PURE__ */ __h("rect", { x: 276, y: 460, width: 48, height: 46, radius: 9, fill: "#D21E34", strokeColor: INK, strokeWidth: 7 }),
    P("M282 466 L318 466 L312 472 L288 472 L288 500 L282 500 Z", { fill: "#F06A7A" }),
    /* @__PURE__ */ __h("rect", { x: 290, y: 472, width: 22, height: 24, radius: 4, fill: "#C01428" })
  ] : [];
  const head = [
    P(HEAD_INK, { fill: "#1E1418" }),
    P(HEAD_FILL, { fill: tint ? tint : env === "skin" ? "#C8946A" : env === "out" ? "#DBD1ED" : env === "dusk" ? "#D9B8D8" : "#CFCDEA" }),
    P(HEAD_LIT, { fill: tint ? tint : env === "skin" ? "#F2CFA6" : env === "out" ? "#FCFAF8" : env === "dusk" ? "#FFE6DA" : "#E8EEF6", effects: [{ kind: "blur", params: { px: 14 } }] })
  ];
  const faceNodes = fs.map((e, i) => /* @__PURE__ */ __h("frame", { x: 0, y: 0, width: 600, height: 1e3, layout: "none", animate: win(i === 0 ? null : e.at, fs[i + 1] ? fs[i + 1].at : null, dur).length && i > 0 ? win(e.at, fs[i + 1] ? fs[i + 1].at : null, dur) : fs[i + 1] ? win(0, fs[i + 1].at, dur) : [] }, Face({ e: { ...e, blinks: (e.blinks || []).map((t) => t - (e.at || 0)) }, dur: dur - (e.at || 0) })));
  const hatK = O.hat && HAT[O.hat];
  const hat = hatK ? /* @__PURE__ */ __h(
    "frame",
    {
      x: 0,
      y: 0,
      width: 600,
      height: 1e3,
      layout: "none",
      origin: "center",
      animate: laugh ? [{ property: "offsetY", keyframes: [{ at: 0, value: 0 }, { at: 0.18, value: -70 }, { at: 0.36, value: 0 }], repeat: Math.max(2, Math.floor((dur - 0.02) / 0.36)) }] : []
    },
    hatK()
  ) : null;
  const arml = arms.l || ["down"], armr = arms.r || ["down"];
  const armFront = [Arm({ side: "l", from: arml[0], to: arml[1], at: arml[2] || 0, dur, pts: pose && pose.l }), Arm({ side: "r", from: armr[0], to: armr[1], at: armr[2] || 0, dur, pts: pose && pose.r })];
  const lean = pose ? [{ property: "rotation", from: pose.lean || 0, to: pose.lean || 0, at: 0, duration: 0.02 }, { property: "offsetY", from: pose.bob || 0, to: pose.bob || 0, at: 0, duration: 0.02 }] : [];
  const shake = laugh && dur > 0.5 ? [{ property: "offsetY", keyframes: [{ at: 0, value: 0 }, { at: 0.08, value: -10 }, { at: 0.16, value: 0 }], repeat: Math.max(2, Math.floor((dur - 0.02) / 0.16)) }] : [];
  const armPts = (side) => {
    const sp = pose && pose[side];
    let A2 = sp || ARM[(side === "l" ? arml : armr)[1] || (side === "l" ? arml : armr)[0]];
    if (side === "r") A2 = mirrorArm(A2);
    return A2;
  };
  const handNode = (side, nodes) => {
    if (!nodes || !nodes.length) return null;
    const A2 = armPts(side), [hx, hy] = A2[3], [px, py] = A2[2], ang = Math.atan2(hy - py, hx - px) * 180 / Math.PI;
    return /* @__PURE__ */ __h("frame", { x: hx - 300, y: hy - 300, width: 600, height: 600, layout: "none", origin: "center", animate: [{ property: "rotation", from: ang, to: ang, at: 0, duration: 0.02 }] }, nodes);
  };
  const shadowN = shadow ? [/* @__PURE__ */ __h("path", { d: circ(300, 988, 120, 22), x: 0, y: 0, fill: "#000000", opacity: 0.22 })] : [];
  return /* @__PURE__ */ __h(
    "frame",
    {
      x,
      y,
      width: 600,
      height: 1e3,
      layout: "none",
      origin: "center",
      animate: [{ property: "scale", from: flip ? -s : s, to: flip ? -s : s, at: 0, duration: dur }, ...anim]
    },
    shadowN,
    legs,
    /* @__PURE__ */ __h("frame", { x: 0, y: 0, width: 600, height: 1e3, layout: "none", origin: "center", animate: [...shake, ...lean] }, body, head, bowN, armFront, faceNodes, hat, hold, handNode("r", handR), handNode("l", handL))
  );
}

// ../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/motion.mjs
var lerp = (a, b, u) => a + (b - a) * u;
var cl = (u) => u < 0 ? 0 : u > 1 ? 1 : u;
var ease = (u) => {
  u = cl(u);
  return u * u * (3 - 2 * u);
};
var P2 = (p) => typeof p === "string" ? ARM[p] : p;
var mixPts = (A2, B, u) => A2.map((p, i) => [lerp(p[0], B[i][0], u), lerp(p[1], B[i][1], u)]);
function armSeq(t, seq) {
  if (t <= seq[0][0]) return P2(seq[0][1]);
  for (let i = 0; i < seq.length - 1; i++) {
    const [a, pa] = seq[i], [b, pb] = seq[i + 1];
    if (t < b) return mixPts(P2(pa), P2(pb), ease((t - a) / (b - a)));
  }
  return P2(seq[seq.length - 1][1]);
}
var pmod = (a, n) => (a % n + n) % n;
var armLoop = (t, seq) => armSeq(pmod(t, seq[seq.length - 1][0]), seq);
var leg = (hx, fx, fy, kneeOut) => [[hx, 690], [hx + kneeOut, 790], [fx + kneeOut * 0.4, 880], [fx, fy]];
function stand(t = 0, seed = 0) {
  const w = Math.sin(t * 1.6 + seed) * 10;
  return { legL: leg(255, 240 + w, 985, -6), legR: leg(345, 360 + w, 985, 6), lean: Math.sin(t * 1.6 + seed) * 2.5, bob: Math.sin(t * 3.2 + seed) * 4 };
}
function walk(t, speed = 1, stride = 1) {
  const ph = t * speed * Math.PI * 2, sL = Math.sin(ph), sR = Math.sin(ph + Math.PI);
  const lift = (s) => Math.max(0, -Math.cos(Math.asin(Math.max(-1, Math.min(1, s)))));
  return {
    legL: leg(255, 250 + sL * 70 * stride, 985 - Math.max(0, Math.cos(ph)) * 45 * stride, sL * 30),
    legR: leg(345, 350 + sR * 70 * stride, 985 - Math.max(0, Math.cos(ph + Math.PI)) * 45 * stride, sR * 30),
    lean: 4 * Math.min(speed, 2),
    bob: -Math.abs(Math.sin(ph)) * 18 * stride,
    l: mixPts(ARM.down, ARM.fwd, (sR + 1) / 2 * 0.6),
    r: mixPts(ARM.down, ARM.fwd, (sL + 1) / 2 * 0.6)
  };
}
function crouch(u) {
  const k = 90 * u;
  return { legL: leg(255, 225, 985, -k), legR: leg(345, 375, 985, k), bob: 70 * u, lean: 0 };
}
function laughPose(t, seed = 0) {
  const b = Math.abs(Math.sin(t * 9 + seed));
  return { ...stand(t, seed), lean: 8 + 6 * b, bob: 10 * b, r: mixPts(ARM.hip, ARM.slap, b), l: mixPts(ARM.down, ARM.hip, b) };
}
var mix = (...ps) => Object.assign({}, ...ps);
function along(t, t0, t1, A2, B) {
  const u = ease((t - t0) / (t1 - t0));
  return [A2[0] + (B[0] - A2[0]) * u, A2[1] + (B[1] - A2[1]) * u, A2[2] + (B[2] - A2[2]) * u, t > t0 && t < t1];
}
function kneeUp(u, side = "r") {
  const k = 120 * u, L = [[255, 690], [255 - 20, 760 - k * 0.6], [235, 880 - k], [240, 985 - k * 0.9]], Rr = [[345, 690], [345, 790], [356, 880], [360, 985]];
  return side === "r" ? { legL: [[255, 690], [252, 790], [244, 880], [240, 985]], legR: [[345, 690], [360 + k * 0.4, 760 - k * 0.6], [365 + k * 0.2, 880 - k], [360, 985 - k * 0.9]] } : { legL: L, legR: Rr };
}

// ../../stolb/edit/shots_full.jsx
OUTFIT.dor = { body: "#F26A1E", shade: "#C84E10", hat: null };
OUTFIT.boss = { body: "#3A3A4A", shade: "#26262E", hat: null, tie: "#D21E34" };
OUTFIT.drv = { body: "#6AB8EE", shade: "#3A88C0", hat: null };
var lerp2 = (a, b, u) => a + (b - a) * u;
var cl2 = (u) => u < 0 ? 0 : u > 1 ? 1 : u;
var ease2 = (u) => {
  u = cl2(u);
  return u * u * (3 - 2 * u);
};
var pop = (t, t0, len = 0.6) => t < t0 || t > t0 + len ? 0 : t < t0 + 0.08 ? (t - t0) / 0.08 * 1.25 : t < t0 + 0.16 ? lerp2(1.25, 1, (t - t0 - 0.08) / 0.08) : 1;
var circ2 = (cx, cy, rx, ry = rx) => {
  const k = 0.5523, ox = rx * k, oy = ry * k;
  return `M${cx} ${cy - ry} C${cx + ox} ${cy - ry} ${cx + rx} ${cy - oy} ${cx + rx} ${cy} C${cx + rx} ${cy + oy} ${cx + ox} ${cy + ry} ${cx} ${cy + ry} C${cx - ox} ${cy + ry} ${cx - rx} ${cy + oy} ${cx - rx} ${cy} C${cx - rx} ${cy - oy} ${cx - ox} ${cy - ry} ${cx} ${cy - ry} Z`;
};
var P_ = (d, o = {}) => /* @__PURE__ */ __h("path", { d, x: 0, y: 0, ...o });
var S = (s, r = 0) => [{ property: "scale", from: s, to: s, at: 0, duration: 0.02 }, { property: "rotation", from: r, to: r, at: 0, duration: 0.02 }];
var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var nrm = (a) => {
  const l = Math.hypot(...a);
  return a.map((v) => v / l);
};
var proj = (c, X, Y, Z) => {
  const ro = [c.cx, c.cy, c.cz], ww = nrm(sub([c.tx, c.ty, c.tz], ro)), uu = nrm(crs(ww, [0, 1, 0])), vv = crs(uu, ww), d = sub([X, Y, Z], ro), z = dot(d, ww), f2 = 1 / Math.tan((c.fov ?? 50) * Math.PI / 360);
  return { px: 540 + dot(d, uu) / z * f2 * 960, py: 960 - dot(d, vv) / z * f2 * 960, z, f: f2 };
};
var stand2 = (c, X, Y, Z, H = 1.7) => {
  const p = proj(c, X, Y, Z), s = H * p.f * 960 / (p.z * 985);
  return { x: p.px - 300, y: p.py - 500 - 485 * s, s };
};
var rnd = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
function Boom({ x, y, text, s = 1, rot = -8, col = "#FFD34A", size = 110, w = 640 }) {
  if (s <= 0.01) return null;
  return /* @__PURE__ */ __h("frame", { x, y, width: w, height: size * 1.8, layout: "none", origin: "center", animate: S(s, rot) }, /* @__PURE__ */ __h("text", { x: 6, y: 10, width: w, align: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: size, color: "#1E1418" }, text), /* @__PURE__ */ __h("text", { x: 0, y: 0, width: w, align: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: size, color: col, strokeColor: "#1E1418", strokeWidth: 6 }, text));
}
function Label({ x, y, text, s = 1, w = 520, bg = "#FFFFFF", fg = "#1E1418", size = 56, rot = 0 }) {
  if (s <= 0.01) return null;
  return /* @__PURE__ */ __h("frame", { x, y, width: w, height: size * 1.7, layout: "none", origin: "center", animate: S(s, rot) }, /* @__PURE__ */ __h("rect", { x: 8, y: 10, width: w, height: size * 1.6, radius: 18, fill: "#1E1418" }), /* @__PURE__ */ __h("rect", { x: 0, y: 0, width: w, height: size * 1.6, radius: 18, fill: bg, strokeColor: "#1E1418", strokeWidth: 7 }), /* @__PURE__ */ __h("text", { x: 0, y: size * 0.28, width: w, align: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: size, color: fg }, text));
}
var Flash = ({ a, col = "#E6F4FF" }) => a > 0.01 ? /* @__PURE__ */ __h("rect", { x: 0, y: 0, width: 1080, height: 1920, fill: col, opacity: a }) : null;
var toS = (st, lx, ly) => [st.x + 300 + (lx - 300) * st.s, st.y + 500 + (ly - 500) * st.s];
var DOWN = [[212, 440], [192, 540], [178, 630], [176, 700]];
var HIPS = [[212, 440], [120, 520], [120, 600], [190, 610]];
var UPA = [[212, 440], [120, 420], [110, 330], [138, 246]];
var CHEST = [[212, 440], [170, 520], [225, 545], [280, 530]];
var HARDHAT = [P_("M140 130 C140 20 460 20 460 130 Z", { fill: "#F2C14E", stroke: { width: 8, color: INK } }), P_("M110 130 L490 130", { stroke: { width: 14, color: "#E8A820", cap: "round" } }), P_("M300 30 L300 125", { stroke: { width: 8, color: "#E8A820" } })];
var VEST = [P_("M180 450 L420 450 L430 600 L170 600 Z", { fill: "#F2E01E", stroke: { width: 6, color: INK } }), P_("M175 520 L425 520", { stroke: { width: 14, color: "#E8E8E8" } })];
var WHITEHAT = [P_("M140 130 C140 20 460 20 460 130 Z", { fill: "#FFFFFF", stroke: { width: 8, color: INK } }), P_("M110 130 L490 130", { stroke: { width: 14, color: "#E8E8E8", cap: "round" } })];
var HAIR = [P_("M160 120 C170 30 290 10 330 60 C360 10 450 40 440 120 C400 80 360 100 330 90 C290 70 220 80 160 120 Z", { fill: "#2A1E1A", stroke: { width: 8, color: INK } })];
var PARTY = [P_("M240 120 L300 -60 L360 120 Z", { fill: "#E86A9A", stroke: { width: 6, color: INK, join: "round" } }), P_(circ2(300, -60, 16, 16), { fill: "#FFE45C", stroke: { width: 4, color: INK } })];
var H_PEN = [/* @__PURE__ */ __h("rect", { x: 250, y: 240, width: 110, height: 140, radius: 6, fill: "#FFFFFF", strokeColor: INK, strokeWidth: 6 }), P_("M370 300 L430 250", { stroke: { width: 8, color: "#2F5FA8", cap: "round" } })];
var H_CLOCK = [P_(circ2(300, 300, 44, 44), { fill: "#E2453C", stroke: { width: 6, color: INK } }), P_(circ2(300, 300, 30, 30), { fill: "#FBF4E2" }), P_(circ2(268, 258, 14, 14), { fill: "#C9962E", stroke: { width: 4, color: INK } }), P_(circ2(332, 258, 14, 14), { fill: "#C9962E", stroke: { width: 4, color: INK } })];
var H_CASH = [/* @__PURE__ */ __h("rect", { x: 260, y: 262, width: 110, height: 60, radius: 6, fill: "#8FD06A", strokeColor: INK, strokeWidth: 6 })];
var MK = (o, H, hold, base) => (c, Pp, opt = {}) => {
  const st = stand2(c, Pp[0], Pp[1] || 0, Pp[2], H);
  return /* @__PURE__ */ __h(Toon, { env: "skin", ...st, o, dur: 4, flip: opt.flip, sit: opt.sit, tint: opt.tint || null, face: { ...base, ...opt.face }, hold: typeof hold === "function" ? hold(opt) : hold, pose: opt.pose, handR: opt.handR || [], handL: opt.handL || [] });
};
var DOR = MK("dor", 1.75, [...VEST, ...HARDHAT], { eyes: "smug", brows: "up", mouth: "smirk" });
var BOSS = MK("boss", 1.78, (o) => o.band ? BANDAGE : o.party ? PARTY : WHITEHAT, { eyes: "smug", brows: "smug", mouth: "grin", stache: true });
var DRV = MK("drv", 1.7, HAIR, { eyes: "squint", brows: "flat", mouth: "flat" });
var jit = (t, a) => [(Math.sin(t * 83) + Math.sin(t * 131)) * a, (Math.cos(t * 97) + Math.sin(t * 61)) * a];
function Cab({ t, who = "drv", sleep = 0, shake = 0, wake = false, steer = 0, party = false, spill = 0, face: faceO = null, armR = null, extra = null }) {
  const [dx, dy] = jit(t, shake * 9), nod = sleep * (12 + Math.sin(t * 2.2) * 8), sw = Math.sin(t * 3) * 12 + shake * Math.sin(t * 40) * 35;
  const face = wake ? { eyes: "shock", brows: "up", mouth: "o", sweat: true } : sleep > 0.5 ? { eyes: "happy", brows: "flat", mouth: "o" } : { eyes: "open", brows: "flat", mouth: "flat" };
  const face2 = faceO || face, Q = who === "boss" ? "boss" : "drv", hold = who === "boss" ? party ? PARTY : WHITEHAT : HAIR;
  return /* @__PURE__ */ __h("frame", { x: dx, y: dy, width: 1080, height: 1920, layout: "none" }, /* @__PURE__ */ __h("rect", { x: -40, y: -40, width: 1160, height: 330, fill: "#1E1A22" }), /* @__PURE__ */ __h("rect", { x: -40, y: 270, width: 1160, height: 14, fill: "#2E2A34" }), P_("M1080 270 L1080 1300 L960 1300 L1010 270 Z", { fill: "#1E1A22" }), /* @__PURE__ */ __h("frame", { x: 1080 * 0.5 - 40, y: 270, width: 80, height: 200, layout: "none", origin: "top", animate: S(1, sw) }, /* @__PURE__ */ __h("rect", { x: 38, y: 0, width: 4, height: 90, fill: "#E8E8E8" }), P_("M40 90 L10 150 L25 150 L0 200 L80 200 L55 150 L70 150 Z", { fill: "#3F9A4A", stroke: { width: 4, color: INK } })), party ? [0, 1, 2].map((i) => [P_(`M${760 + i * 90} ${900 - i * 40} L${790 + i * 80} 1200`, { stroke: { width: 3, color: "#E8E8E8" } }), P_(circ2(760 + i * 90, 860 - i * 40 + Math.sin(t * 3 + i) * 10, 55, 68), { fill: ["#E86A9A", "#FFE45C", "#6AB8EE"][i], stroke: { width: 6, color: INK } })]).flat() : null, /* @__PURE__ */ __h(Toon, { env: "skin", x: -60, y: 470 + nod, s: 1.25, o: Q, dur: 4, sit: true, face: face2, hold, pose: { l: [[212, 440], [210, 560], [300, 600], [380, 560]], r: armR || [[388, 440], [420, 560], [400, 620], [380, 600]], lean: -nod * 0.6 }, anim: [{ property: "rotation", from: sleep * 10, to: sleep * 10, at: 0, duration: 0.02 }] }), /* @__PURE__ */ __h("rect", { x: -40, y: 1180, width: 1160, height: 800, fill: "#2A2A30" }), /* @__PURE__ */ __h("rect", { x: -40, y: 1170, width: 1160, height: 30, fill: "#3A3A42" }), [0, 1].map((i) => [P_(circ2(620 + i * 170, 1330, 66, 66), { fill: "#111116", stroke: { width: 6, color: "#6A6A74" } }), P_(`M${620 + i * 170} 1330 L${620 + i * 170 + Math.cos(-2.4 + (i ? 1.2 : 0.4) + shake * Math.sin(t * 50) * 0.3) * 52} ${1330 + Math.sin(-2.4 + (i ? 1.2 : 0.4)) * 52}`, { stroke: { width: 6, color: "#FF5A4A", cap: "round" } })]).flat(), /* @__PURE__ */ __h("rect", { x: 880, y: 1080, width: 70, height: 100, radius: 10, fill: "#FFFFFF", strokeColor: INK, strokeWidth: 5 }), spill > 0 ? P_(`M915 1080 C${900 - spill * 60} ${1020 - spill * 80} ${860 - spill * 140} ${1060 - spill * 30} ${820 - spill * 160} 1180`, { stroke: { width: 22, color: "#6A3A1A", cap: "round" }, opacity: 0.9 }) : null, /* @__PURE__ */ __h("frame", { x: 110, y: 960, width: 440, height: 440, layout: "none", origin: "center", animate: S(1, steer * 60 + shake * Math.sin(t * 45) * 8) }, P_(circ2(220, 220, 200, 200), { stroke: { width: 36, color: "#16161A" } }), P_("M30 220 L410 220 M220 220 L220 420", { stroke: { width: 30, color: "#16161A", cap: "round" } }), P_(circ2(220, 220, 44, 44), { fill: "#2A2A30", stroke: { width: 6, color: "#444" } })));
}
var H_WRENCH = [P_("M300 300 L300 170", { stroke: { width: 26, color: INK, cap: "round" } }), P_("M300 300 L300 170", { stroke: { width: 16, color: "#B8BCC4", cap: "round" } }), P_("M270 150 C270 110 330 110 330 150 L315 160 L315 140 L285 140 L285 160 Z", { fill: "#B8BCC4", stroke: { width: 6, color: INK } })];
var BANDAGE = [P_("M150 95 C200 60 400 60 450 95 L455 140 C400 110 200 110 145 140 Z", { fill: "#FFFFFF", stroke: { width: 6, color: INK } }), P_("M430 100 L480 70 M440 120 L490 120", { stroke: { width: 10, color: "#FFFFFF", cap: "round" } }), P_("M180 450 L420 590", { stroke: { width: 40, color: "#FFFFFF", cap: "round" } }), P_("M180 450 L420 590", { stroke: { width: 4, color: "#C8C8C8" } })];
var H_CAST = [/* @__PURE__ */ __h("rect", { x: 250, y: 250, width: 100, height: 110, radius: 30, fill: "#FFFFFF", strokeColor: INK, strokeWidth: 6 })];
var H_PAPER = [/* @__PURE__ */ __h("rect", { x: 230, y: 210, width: 140, height: 180, radius: 6, fill: "#FFFFFF", strokeColor: INK, strokeWidth: 6 }), P_("M255 250 L345 250 M255 280 L345 280 M255 310 L320 310", { stroke: { width: 5, color: "#9A9A9A" } })];
var PAIN = [[212, 440], [200, 560], [260, 700], [320, 760]];
var THUMB = [[388, 440], [440, 380], [470, 320], [480, 270]];
var BILLS = (t, t0) => t < t0 ? [] : Array.from({ length: 10 }, (_, k) => {
  const u = t - t0, x = 140 + rnd(k) * 800 + Math.sin(u * 3 + k) * 40, y = -80 + u * (420 + rnd(k + 9) * 260);
  return /* @__PURE__ */ __h("frame", { x, y, width: 120, height: 60, layout: "none", origin: "center", animate: S(1, Math.sin(u * 5 + k) * 40) }, /* @__PURE__ */ __h("rect", { x: 0, y: 0, width: 120, height: 60, radius: 6, fill: "#8FD06A", strokeColor: INK, strokeWidth: 5 }), /* @__PURE__ */ __h("text", { x: 0, y: 8, width: 120, align: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: 36, color: "#2F6A2A" }, "\u20BD"));
});
var GLINT = (c, t, on) => on <= 0 ? [] : [[0.3, 0.3], [0.3, -0.3], [-0.3, 0.3], [-0.3, -0.3]].map(([bx, bz], k) => {
  const p = proj(c, PX + bx, 0.55, BPZ + bz), a = 0.5 + 0.5 * Math.sin(t * 12 + k * 1.7), r = 26 + 22 * a;
  return P_(`M${p.px} ${p.py - r} L${p.px + 7} ${p.py - 7} L${p.px + r} ${p.py} L${p.px + 7} ${p.py + 7} L${p.px} ${p.py + r} L${p.px - 7} ${p.py + 7} L${p.px - r} ${p.py} L${p.px - 7} ${p.py - 7} Z`, { fill: "#FFF6C0", stroke: { width: 4, color: INK }, opacity: on });
});
var A = { S1: 0, S2: 3.12, S3: 5.62, S4: 7.97, S5: 12.29, S6: 13.79, S7: 15.24, S8: 18.43, S9: 20.34, S10: 23.23, S10b: 24.39, S11: 25.55, S11b: 27.23, S12: 28.93, S13: 30.36 };
var T = 30.56;
var CAP_Y = 1730;
var G = { grade: 2 };
var look = (eye, tgt, fov = 55) => ({ cx: eye[0], cy: eye[1], cz: eye[2], tx: tgt[0], ty: tgt[1], tz: tgt[2], fov, ...G });
var PX = 21;
var BPZ = 3.1;
var CX = -35;
var POV = (car) => look([car[0] + 0.3, 1.25, car[1] + 0.35], [car[0] + 22, 0.9, car[1] + 0.35], 64);
var v3 = (a, b, u) => [lerp2(a[0], b[0], u), lerp2(a[1], b[1], u), lerp2(a[2], b[2], u)];
var IMP = 0.33;
var car7 = (t) => [PX - 1.9 + t * 4.2, 2.5, 0];
var fly7 = (t) => 0.2 + 0.8 * cl2(t / 2.3);
var crashT = 22.75 - 20.34;
var car9 = (t) => [t < crashT ? CX - 2.35 - 8 * (crashT - t) : CX - 2.35, 2.5, 0];
var C = {
  S1: (t) => look([PX - 0.4 + t * 0.15, 1.2, 7.4 - t * 0.3], [PX - 0.4, 1.3, 3.1], 56),
  S2: (t) => look([PX - 0.35, 1.5, 8.8], [PX - 0.35, 1.4, 3.4], 62),
  S3: (t) => look([PX - 0.5, 1.4, 8.2], [PX - 0.3, 1.3, 3.2], 58),
  S4: (t) => {
    const u = ease2(cl2(t / 1));
    return { ...look(v3([PX - 0.7, 1.4, 7.4], [PX + 1, 1, 5], u), v3([PX - 0.5, 1.3, 3.2], [PX, 0.35, 3.1], u), 52), slip: t > 1.1 ? Math.max(0, Math.sin((t - 1.1) * 3)) * 0.3 : 0, glint: t > 2.7 ? 1 : 0 };
  },
  S5: (t) => ({ ...look([PX + 7, 1, 5.4], [PX - 6, 1, 2.4], 50), night: 1, car: [PX - 24 + t * 14, 2.5, 0] }),
  S6: (t) => ({ ...look([PX + 2.4, 0.8, 6.2], [PX - 0.4, 0.6, 2.8], 46), night: 1, car: [PX - 2.6 + t * 1.2, 2.5, 0], fly: cl2((t - IMP) / 1.12) * 0.2, bolts: cl2((t - IMP) / 1.1), puff: 0 }),
  S7: (t) => ({ ...look([PX + 3.5, 3.2, 16], [PX + 3.5, 2.4, 2.8], 50), night: 1, car: car7(t), fly: fly7(t), bolts: 1 + t, puff: t > 2.3 ? 1 - cl2((t - 2.3) / 0.9) : 0, puffAt: [PX + 1.5, BPZ - 0.4] }),
  S8: (t) => {
    const car = [PX + 14 + t * 8, 0.4, 0];
    return { ...POV(car), night: 1, car, pov: 1, fly: 1 };
  },
  S9: (t) => {
    const ex = Math.min(car9(t)[0] + 1.2, CX - 1.5);
    return { ...look([ex, 1.8, 9.4], [ex, 1.3, 2.8], 66), car1: car9(t), crumple: cl2((t - crashT) / 0.12), shake1: t > crashT && t < crashT + 0.5 ? 1 : 0, puff: t > crashT ? 0.8 : 0, puffAt: [CX - 0.8, 2.5] };
  },
  S10: (t) => ({ ...look([CX - 2.2 + t * 0.15, 1.6, 8.6], [CX - 1.4, 1, 2.8], 54), car1: [CX - 2.35, 2.5, 0], crumple: 1, puff: 1, puffAt: [CX - 0.8, 2.5] }),
  S10b: (t) => ({ ...look([CX - 3.6, 1.5, 8.6], [CX - 3.6, 1.2, 3], 54), car1: [CX - 2.35, 2.5, 0], crumple: 1, puff: 0.7, puffAt: [CX - 0.8, 2.5] }),
  S11: (t) => look([CX - 4.4, 1.5, 7.8], [CX - 4.4, 1.25, 3.4], 52),
  S11b: (t) => ({ ...look([PX + 6 + t * 3, 5.5, -5], [PX + 50 + t * 3, 1, 3.1], 50), row: cl2(t / 1.3) * 8 }),
  S12: (t) => ({ ...look([PX - 1.7, 1.5, 8.6], [PX - 1.7, 1.25, 3.3], 56), row: 8 })
};
var SHOTS = [
  // 0.00 the road worker tightens the bolts of a new shiny pole
  {
    name: "S1",
    at: A.S1,
    scene: "hwy",
    p: C.S1,
    cam: () => ({ s: 1, x: 0, y: 0 }),
    mid: (t) => {
      const c = C.S1(t);
      return [DOR(c, [PX - 0.95, 0, 3.5], { handR: H_WRENCH, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [1, 0.6] }, pose: t < 2.2 ? mix(crouch(0.55), { r: armLoop(t, [[0, [[212, 440], [250, 560], [330, 640], [390, 690]]], [0.22, [[212, 440], [260, 590], [350, 700], [400, 760]]], [0.44, [[212, 440], [250, 560], [330, 640], [390, 690]]]]), l: HIPS }) : mix(stand(t, 1), { r: [[212, 440], [300, 420], [370, 380], [420, 340]], l: HIPS }) })];
    },
    top: (t) => [/* @__PURE__ */ __h(Label, { x: 40, y: 180, w: 1e3, size: 42, text: "\u042D\u0422\u041E\u0422 \u0421\u0422\u041E\u041B\u0411 \u041B\u041E\u041C\u0410\u0415\u0422\u0421\u042F \u0421\u041F\u0415\u0426\u0418\u0410\u041B\u042C\u041D\u041E", bg: "#FFE45C", s: 1, rot: -3 }), t < 2.2 ? /* @__PURE__ */ __h(Boom, { x: 560, y: 1330, text: "\u0412\u0416\u0418\u041A-\u0412\u0416\u0418\u041A", s: Math.floor(t * 4) % 2 ? 1 : 0.9, col: "#FFFFFF", rot: 6, size: 70, w: 480 }) : null]
  },
  // 3.12 the boss walks in laughing: «straw poles?»
  {
    name: "S2",
    at: A.S2,
    scene: "hwy",
    p: C.S2,
    enter: "whip",
    cam: () => ({ s: 1, x: 0, y: 0 }),
    mid: (t) => {
      const c = C.S2(t), b = along(t, 0, 1, [PX - 4.2, 0, 3.7], [PX - 1.55, 0, 3.7]);
      return [
        DOR(c, [PX + 0.85, 0, 3.9], { flip: true, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: mix(stand(t, 1), { r: HIPS, l: HIPS }) }),
        BOSS(c, b, { face: t < 1 ? { eyes: "smug", brows: "smug", mouth: "grin", stache: true } : { eyes: "happy", brows: "up", mouth: "grin", stache: true }, pose: b[3] ? walk(t, 1.1, 0.6) : t < 1.6 ? mix(stand(t, 2), { r: [[212, 440], [300, 430], [380, 410], [450, 390]], l: HIPS }) : laughPose(t, 2) })
      ];
    },
    top: (t) => [/* @__PURE__ */ __h(Boom, { x: 120, y: 300, text: "\u0418\u0417 \u0421\u041E\u041B\u041E\u041C\u042B?!", s: pop(t, 1, 9), col: "#FFFFFF", rot: -4, size: 90, w: 840 })]
  },
  // 5.62 he kicks it — the pole doesn't budge — he hops holding his foot
  {
    name: "S3",
    at: A.S3,
    scene: "hwy",
    p: C.S3,
    enter: "cut",
    cam: (t) => ({ s: 1, x: t > 0.35 && t < 0.5 ? Math.sin(t * 120) * 12 : 0, y: 0 }),
    mid: (t) => {
      const c = C.S3(t), hop = t > 0.8 ? Math.abs(Math.sin(t * 9)) : 0, bx = PX - 0.75 - cl2((t - 0.8) / 1.5) * 0.45;
      return [
        DOR(c, [PX + 0.85, 0, 3.9], { flip: true, face: t > 0.4 ? { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] } : { eyes: "open", brows: "up", mouth: "o" }, pose: mix(stand(t, 1), { r: HIPS, l: HIPS }) }),
        BOSS(c, [bx, 0, 3.6], { face: t < 0.4 ? { eyes: "squint", brows: "angry", mouth: "grin", stache: true } : { eyes: "squint", brows: "sad", mouth: "o", sweat: true, stache: true }, pose: t < 0.25 ? mix(stand(t, 2), kneeUp(t / 0.25 * 0.5, "r"), { r: HIPS, l: HIPS }) : t < 0.8 ? mix(stand(t, 2), kneeUp(1, "r"), { r: HIPS, l: UPA }) : mix(stand(t, 2), kneeUp(1, "r"), { r: PAIN, l: UPA, bob: -hop * 60 }) })
      ];
    },
    top: (t) => [/* @__PURE__ */ __h(Boom, { x: 300, y: 1300, text: "\u0411\u0410\u041C!", s: pop(t, 0.35, 0.7), col: "#FFE45C", rot: -6, size: 120, w: 480 }), /* @__PURE__ */ __h(Boom, { x: 130, y: 300, text: "\u0410\u0419-\u0410\u0419-\u0410\u0419!", s: pop(t, 0.9, 9), col: "#FFFFFF", rot: 4, size: 100, w: 820 })]
  },
  // 7.97 the secret is at the bottom: slip plate + bolts
  {
    name: "S4",
    at: A.S4,
    scene: "hwy",
    p: C.S4,
    enter: "cut",
    cam: () => ({ s: 1, x: 0, y: 0 }),
    mid: (t) => {
      const c = C.S4(t);
      return t < 0.6 ? [BOSS(c, [PX - 1.6, 0, 3.6], { face: { eyes: "squint", brows: "sad", mouth: "o", sweat: true, stache: true }, pose: mix(stand(t, 2), kneeUp(1, "r"), { r: PAIN, l: UPA, bob: -Math.abs(Math.sin(t * 9)) * 60 }) })] : [];
    },
    top: (t) => {
      const c = C.S4(t);
      return [...GLINT(c, t, t > 2.7 ? 1 : 0), /* @__PURE__ */ __h(Boom, { x: 240, y: 300, text: "\u0421\u041A\u041E\u041B\u042C\u0417\u042C!", s: t > 1.1 && t < 2.6 ? pop(t, 1.1, 9) : 0, col: "#FFFFFF", rot: -4, size: 90, w: 600 })];
    }
  },
  // 12.29 night: a car comes straight at it
  { name: "S5", at: A.S5, scene: "hwy", p: C.S5, enter: "whip", cam: () => ({ s: 1, x: 0, y: 0 }), top: () => [] },
  // 13.79 impact: the plate shoots out, bolts fly (slow-mo)
  {
    name: "S6",
    at: A.S6,
    scene: "hwy",
    p: C.S6,
    enter: "cut",
    cam: (t) => ({ s: 1.04, x: t > IMP && t < IMP + 0.3 ? Math.sin(t * 110) * 14 : 0, y: 0 }),
    top: (t) => [/* @__PURE__ */ __h(Flash, { a: t > IMP && t < IMP + 0.12 ? 0.7 : 0, col: "#FFFFFF" }), /* @__PURE__ */ __h(Boom, { x: 240, y: 320, text: "\u0411\u0410\u0425!", s: pop(t, IMP, 9), col: "#FFE45C", rot: -6, size: 140, w: 600 })]
  },
  // 15.24 the pole snaps off, flips over the roof and lands behind (slow-mo)
  {
    name: "S7",
    at: A.S7,
    scene: "hwy",
    p: C.S7,
    enter: "cut",
    cam: (t) => ({ s: 1, x: t > 2.3 && t < 2.6 ? Math.sin(t * 100) * 10 : 0, y: 0 }),
    top: (t) => [/* @__PURE__ */ __h(Boom, { x: 150, y: 300, text: "\u0429\u0401\u041B\u041A!", s: pop(t, 0.15, 1.6), col: "#FFFFFF", rot: -5, size: 110, w: 560 }), /* @__PURE__ */ __h(Boom, { x: 380, y: 1320, text: "\u0411\u0423\u041C!", s: pop(t, 2.3, 9), col: "#FFE45C", rot: 5, size: 120, w: 480 })]
  },
  // 18.43 driver: shock -> fine; the coffee didn't even spill
  {
    name: "S8",
    at: A.S8,
    scene: "hwy",
    p: C.S8,
    enter: "cut",
    cam: () => ({ s: 1, x: 0, y: 0 }),
    top: (t) => [/* @__PURE__ */ __h(Cab, { t, wake: t < 0.8, shake: t < 0.4 ? 0.5 : 0, face: t >= 0.8 ? { eyes: "happy", brows: "up", mouth: "grin" } : null, armR: t > 1 ? THUMB : null }), /* @__PURE__ */ __h(Boom, { x: 600, y: 1e3, text: "\u0426\u0415\u041B \u2713", s: pop(t, 1.05, 9), col: "#8FD06A", rot: 6, size: 80, w: 420 })]
  },
  // 20.34 a week later the boss drives his black car into the old concrete pole
  {
    name: "S9",
    at: A.S9,
    scene: "hwy",
    p: C.S9,
    enter: "whip",
    cam: (t) => ({ s: 1, x: t > crashT && t < crashT + 0.4 ? Math.sin(t * 120) * 18 : 0, y: 0 }),
    top: (t) => [/* @__PURE__ */ __h(Label, { x: 190, y: 300, w: 700, size: 52, text: "\u0427\u0415\u0420\u0415\u0417 \u041D\u0415\u0414\u0415\u041B\u042E", bg: "#FFFFFF", s: pop(t, 0.05, 9), rot: -3 }), /* @__PURE__ */ __h(Flash, { a: t > crashT && t < crashT + 0.1 ? 0.75 : 0, col: "#FFFFFF" }), /* @__PURE__ */ __h(Boom, { x: 200, y: 1300, text: "\u0425\u0420\u042F\u0421\u042C!", s: pop(t, crashT, 9), col: "#FF5A4A", rot: -5, size: 130, w: 680 })]
  },
  // 23.23 the car is an accordion, the concrete pole stands
  { name: "S10", at: A.S10, scene: "hwy", p: C.S10, enter: "cut", cam: () => ({ s: 1, x: 0, y: 0 }), top: () => [] },
  // 24.39 the boss in casts and bandages
  {
    name: "S10b",
    at: A.S10b,
    scene: "hwy",
    p: C.S10b,
    enter: "cut",
    cam: () => ({ s: 1, x: 0, y: 0 }),
    mid: (t) => {
      const c = C.S10b(t);
      return [BOSS(c, [CX - 4.6, 0, 3.9], { band: true, handR: H_CAST, face: { eyes: "squint", brows: "sad", mouth: "flat", sweat: true, stache: true }, pose: mix(stand(t, 2), { r: CHEST, l: DOWN, lean: 6 + Math.sin(t * 3) * 4 }) })];
    },
    top: (t) => {
      const c = C.S10b(t), st = stand2(c, CX - 4.6, 0, 3.9, 1.78), h2 = toS(st, 300, 60);
      return [0, 1, 2].map((k) => {
        const a = t * 4 + k * 2.1;
        return /* @__PURE__ */ __h("text", { x: h2[0] + Math.cos(a) * 110 - 30, y: h2[1] + Math.sin(a) * 30 - 40, width: 80, fontFamily: "Montserrat", fontWeight: 800, fontSize: 60, color: "#FFE45C", strokeColor: INK, strokeWidth: 5 }, "\u2605");
      });
    }
  },
  // 25.55 next morning: signs with his left hand
  {
    name: "S11",
    at: A.S11,
    scene: "hwy",
    p: C.S11,
    enter: "whip",
    cam: () => ({ s: 1, x: 0, y: 0 }),
    mid: (t) => {
      const c = C.S11(t);
      return [
        DOR(c, [CX - 3.4, 0, 3.7], { flip: true, handR: H_PAPER, face: { eyes: "smug", brows: "up", mouth: "smirk", look: [-1, 0] }, pose: mix(stand(t, 1), { r: [[212, 440], [150, 500], [100, 520], [60, 510]], l: HIPS }) }),
        BOSS(c, [CX - 5.2, 0, 3.6], { band: true, handR: H_CAST, handL: H_PEN, face: { eyes: "squint", brows: "angry", mouth: "flat", sweat: true, stache: true }, pose: mix(stand(t, 2), { r: CHEST, l: armLoop(t, [[0, [[212, 440], [300, 460], [380, 470], [440, 450]]], [0.18, [[212, 440], [300, 470], [390, 490], [450, 480]]], [0.36, [[212, 440], [300, 460], [380, 470], [440, 450]]]]), lean: 8 }) })
      ];
    },
    top: (t) => [/* @__PURE__ */ __h(Boom, { x: 160, y: 300, text: "\u041F\u041E\u0414\u041F\u0418\u0421\u0410\u041D\u041E \u270D", s: pop(t, 1, 9), col: "#FFFFFF", rot: -4, size: 80, w: 760 })]
  },
  // 27.23 all poles — breakaway: a whole row pops up along the highway
  {
    name: "S11b",
    at: A.S11b,
    scene: "hwy",
    p: C.S11b,
    enter: "whip",
    cam: () => ({ s: 1, x: 0, y: 0 }),
    top: (t) => [/* @__PURE__ */ __h(Boom, { x: 120, y: 300, text: "\u0412\u0421\u0415 \u0421\u0422\u041E\u041B\u0411\u042B!", s: pop(t, 0.1, 9), col: "#8FD06A", rot: -4, size: 90, w: 840 })]
  },
  // 28.93 the road worker gets a bonus — money rain
  {
    name: "S12",
    at: A.S12,
    scene: "hwy",
    p: C.S12,
    enter: "cut",
    cam: () => ({ s: 1.03, x: 0, y: 0 }),
    mid: (t) => {
      const c = C.S12(t);
      return [
        BOSS(c, [PX - 2.5, 0, 3.8], { band: true, handR: H_CAST, handL: t < 0.5 ? H_CASH : [], face: { eyes: "open", brows: "sad", mouth: "flat", sweat: true, stache: true }, pose: mix(stand(t, 2), { r: CHEST, l: t < 0.5 ? [[212, 440], [300, 470], [380, 480], [440, 470]] : DOWN }) }),
        DOR(c, [PX - 0.9, 0, 3.8], { flip: true, handR: t > 0.4 ? H_CASH : [], face: { eyes: "happy", brows: "up", mouth: "grin" }, pose: t > 0.5 ? mix(stand(t, 1), { r: UPA, l: UPA, bob: -Math.abs(Math.sin(t * 8)) * 30 }) : mix(stand(t, 1), { r: [[212, 440], [150, 480], [100, 490], [60, 470]], l: HIPS }) })
      ];
    },
    top: (t) => [...BILLS(t, 0.5)]
  },
  // 30.36 loop back to the start
  {
    name: "S13",
    at: A.S13,
    scene: "hwy",
    p: () => C.S1(0),
    enter: "cut",
    cam: () => ({ s: 1, x: 0, y: 0 }),
    mid: () => SHOTS[0].mid(0),
    top: () => SHOTS[0].top(0)
  }
];
for (const s of SHOTS) s.enter = s.enter || "cut";
export {
  C,
  CAP_Y,
  SHOTS,
  T
};
