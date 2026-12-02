// anim3w: landscape (VW x VH, default 1920x1080) version of anim3.mjs
// anim3: like anim.mjs, but the 3D sets are Three.js scenes (SCENES3 module, served over http from the repo root).
// usage: SCR=<scratch dir> NODE_PATH=<global node_modules> node anim.mjs [from_frame to_frame]
import { build } from "esbuild";
import { pathToFileURL } from "node:url";
import { resolve, dirname, join } from "node:path";
// defaults let a plain `node anim.mjs` render the full film from projects/mayak/edit
if (!process.env.SHOTS) { process.env.SHOTS = "shots_full.jsx"; process.env.WORDS = process.env.WORDS || resolve("../audio/words.json"); }
process.env.SCR = resolve(process.env.SCR || "../render");
import { h } from "./h.mjs";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const S = process.env.SCR, FPS = 30; const VW = Number(process.env.VW || 1920), VH = Number(process.env.VH || 1080);
// supersampling: canvases at SS x resolution, shown at 1080x1920 (anti-aliasing of thin masts/ropes). Default 2 on GPU, 1 on CPU.
const SS = Number(process.env.SS || (process.env.GPU ? 2 : 1));
const SHOTS_SRC = process.env.SHOTS || "shots.jsx";
await build({ entryPoints: [SHOTS_SRC], bundle: true, platform: "node", format: "esm", outfile: S + "/shots.mjs", jsxFactory: "__h", jsxFragment: "__F", inject: ["h.mjs"], loader: { ".jsx": "jsx" } });
const MOD = await import(pathToFileURL(S + "/shots.mjs").href + "?" + Date.now());
const { SHOTS, T } = MOD;
const Cap = (s, y) => h("text", { x: 60, y: y ?? MOD.CAP_Y ?? 1303, width: VW - 120, align: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: MOD.CAP_SIZE ?? 70, color: "#FFFFFF", strokeColor: "#000000", strokeWidth: 5, shadow: { x: 3, y: 4, blur: 0, color: "#000000" } }, s);
let CAPS = MOD.CAPS || [];
if (process.env.WORDS) {            // 1-2 word cards, break at punctuation, 3 frames before the word
  const W = JSON.parse(readFileSync(process.env.WORDS, "utf8")); CAPS = []; let cur = [];
  for (const w of W) { cur.push(w); if (cur.length >= 2 || /[.,!?:;…»—]$/.test(w[0])) { CAPS.push(cur); cur = []; } }
  if (cur.length) CAPS.push(cur);
  CAPS = CAPS.map((c) => [Math.max(0, Math.round((c[0][1] - 0.1) * 30) / 30), c.map((x) => x[0]).join(" ")]);
}
const { toSVG, svgDefs, resetDefs } = await import("./svg.mjs?" + Date.now());
const TPL = "../../../.claude/skills/toon3d-shorts-higgsedit/templates/boat-lantern/edit3d/";
const LIB = readFileSync(TPL + "lib.glsl", "utf8");
// scenes: <name>.glsl next to the shots file, then here (mayak/edit), then the template; "booth" = mayak tavern
const SHOT_DIR = dirname(resolve(SHOTS_SRC));
const SCN = new Proxy({}, { get: (c, name) => { if (!(name in c)) { const f = name === "booth" ? "tavern" : name;
  const cands = [join(SHOT_DIR, f + ".glsl"), resolve(f + ".glsl"), resolve(TPL + f + ".glsl")]; const hit = cands.find((x) => existsSync(x));
  if (!hit) throw new Error("scene not found: " + name); c[name] = readFileSync(hit, "utf8"); } return c[name]; } });
mkdirSync(S + "/" + (process.env.OUT || "frames"), { recursive: true });



// On Windows use the installed Microsoft Edge (Chromium) unless CHANNEL says otherwise: no Playwright browser download needed.
const CHANNEL = process.env.CHANNEL ?? (process.platform === "win32" ? "msedge" : "");
const launchOpts = process.env.GPU ? { args: ["--ignore-gpu-blocklist", "--enable-gpu"] } : { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] };
if (CHANNEL) launchOpts.channel = CHANNEL;
const browser = await chromium.launch(launchOpts);
const page = await browser.newPage({ viewport: { width: VW, height: VH } });
const ROOT = resolve("../../..");
const PORT = Number(process.env.PORT || 8766);
const { spawn } = await import("node:child_process");
const srv = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], { cwd: ROOT, stdio: "ignore" });
await new Promise((r) => setTimeout(r, 800));
const SC3 = "/" + resolve(process.env.SCENES3).slice(ROOT.length + 1);
const shell = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@800&display=swap">
<script type="importmap">{"imports":{"three":"/projects/three_test/node_modules/three/build/three.module.js","three/addons/":"/projects/three_test/node_modules/three/examples/jsm/"}}</script>
<style>body{margin:0;background:#000;width:${VW}px;height:${VH}px;overflow:hidden}#cam{position:absolute;left:0;top:0;width:${VW}px;height:${VH}px;transform-origin:${VW/2}px ${VH/2}px}
canvas,svg{position:absolute;left:0;top:0}#cap{position:absolute;left:0;top:0}</style></head><body>
<div id="cam"><canvas id="bg" style="width:${VW}px;height:${VH}px"></canvas><div id="mid"></div><div id="top"></div></div><div id="vig" style="display:${process.env.NOVIG ? "none" : "block"};position:absolute;left:0;top:0;width:${VW}px;height:${VH}px;pointer-events:none;background:radial-gradient(ellipse 75% 60% at 50% 48%, rgba(0,0,0,0) 55%, rgba(10,6,4,0.55) 100%)"></div><div id="iris"></div><div id="cap"></div>
<script type="module">import { setup } from "${SC3}"; window.R = setup(document.getElementById("bg"), ${SS}); window.READY = true;</script>
</body></html>`;
const SH = resolve(process.env.SCR) + "/anim3.html"; writeFileSync(SH, shell);
await page.goto("http://127.0.0.1:" + PORT + "/" + SH.slice(ROOT.length + 1));
await page.waitForFunction(() => window.READY, null, { timeout: 120000 });
const svgWrap = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${VW}" height="${VH}" viewBox="0 0 ${VW} ${VH}"><defs>${svgDefs()}</defs>${inner}</svg>`;
const t0 = Date.now();
const LIST = process.argv[2] === "list" ? process.argv.slice(3).map(Number) : null;
const [f0, f1] = [Number(process.argv[2] ?? 0), Number(process.argv[3] ?? Math.round(T * FPS) - 1)];
for (const f of LIST ?? Array.from({ length: f1 - f0 + 1 }, (_, i) => f0 + i)) {
  const T_ = f / FPS; resetDefs();
  const sh = SHOTS.filter((s) => T_ >= s.at - 1e-6).pop();
  const t = T_ - sh.at;
  const P = sh.p(t);
  const cap = process.env.NOCAP ? null : CAPS.filter((c) => T_ >= c[0] - 1e-6).pop();
  const cam = sh.cam(t);
  let s = cam.s, blur = 0;
  let op = 1; if (sh.enter === "fade" && t < 0.27) op = 0.35 + 0.65 * t / 0.27;
  if (sh.enter === "whip" && t < 0.22) { const u = t / 0.22; s *= 1.18 - 0.18 * (1 - (1 - u) * (1 - u)); blur = 55 * (1 - u) * (1 - u); }
  const ir = sh.iris ? sh.iris(t) : null;
  await page.evaluate(({ P, sh, t, T_, mid, top, cap, s, cx, cy, blur, ir, op, VW, VH }) => {
    window.R(sh.scene, P, T_); document.getElementById('bg').style.filter = sh.blur ? 'blur(' + sh.blur / 2 + 'px)' : 'none';
    document.getElementById('mid').innerHTML = mid; document.getElementById('top').innerHTML = top; document.getElementById('cap').innerHTML = cap;
    const c = document.getElementById('cam'); const I = document.getElementById('iris');
    if (ir && ir.r < 1500) { const r = ir.r, cy0 = ir.cy || 860; const circ = (x) => `M${x - r} ${cy0} A${r} ${r} 0 1 0 ${x + r} ${cy0} A${r} ${r} 0 1 0 ${x - r} ${cy0} Z`;
      const d = ir.two ? circ(VW/2 - r * 0.62) + ' ' + circ(VW/2 + r * 0.62) : circ(VW/2);
      c.style.clipPath = `path('${d}')`; document.body.style.background = '#110b19';
      I.innerHTML = `<svg width="${VW}" height="${VH}" style="position:absolute;left:0;top:0"><path d="${d}" fill="none" stroke="#B8902F" stroke-width="14"/><path d="${d}" fill="none" stroke="#1E1418" stroke-width="5"/></svg>`; }
    else { c.style.clipPath = 'none'; I.innerHTML = ''; document.body.style.background = '#000'; } c.style.transform = 'translate(' + cx + 'px,' + cy + 'px) scale(' + s + ')'; c.style.filter = (blur > 0.5 ? 'blur(' + blur / 2 + 'px) ' : '') + (P.grade === 0 ? '' : P.grade === 2 ? 'contrast(1.06) saturate(1.15)' : 'contrast(1.08) saturate(0.86) sepia(0.06)'); c.style.opacity = op;
  }, { ir, P, sh: { name: sh.name, scene: sh.scene, blur: sh.blur }, t, T_, mid: svgWrap(toSVG(sh.mid ? sh.mid(t) : [], t)), top: svgWrap(toSVG(sh.top ? sh.top(t) : [], t)), cap: svgWrap(cap ? toSVG(Cap(cap[1], sh.capY), 0) : ""), s, cx: cam.x, cy: cam.y, blur, op, VW, VH });
  await page.screenshot({ path: `${S}/${process.env.OUT || "frames"}/f${String(f).padStart(4, "0")}.png` });
  if (f % 10 === 0) console.log(`frame ${f} (${sh.name} t=${t.toFixed(2)}) ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await browser.close(); srv.kill();
console.log("done", f0, f1);
