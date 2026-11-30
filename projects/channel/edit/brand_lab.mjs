import { build } from "esbuild";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const S = "/tmp/claude-0/-home-user-Claude-skils/f621c769-eec0-5a82-826d-a72a98aff867/scratchpad";
const E = "/home/user/Claude-skils/projects/mayak/edit";
await build({ entryPoints: ["brand_lab.jsx"], bundle: true, platform: "node", format: "esm", outfile: S + "/brand_lab.mjs", jsxFactory: "__h", jsxFragment: "__F", inject: [E + "/h.mjs"], loader: { ".jsx": "jsx" } });
const B = await import(pathToFileURL(S + "/brand_lab.mjs").href + "?" + Date.now());
const { toSVG, svgDefs } = await import(pathToFileURL(E + "/svg.mjs").href);
const font = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap">`;
const st = `.t{font-family:Montserrat,sans-serif;font-weight:900;-webkit-text-stroke:18px #1E1418;paint-order:stroke fill;text-shadow:8px 10px 0 #1E1418;white-space:nowrap}`;
const grid = (w, h, c) => `background-color:#0B2440;background-image:linear-gradient(${c} 2px,transparent 2px),linear-gradient(90deg,${c} 2px,transparent 2px);background-size:80px 80px;width:${w}px;height:${h}px;overflow:hidden`;
const b = await chromium.launch(); const pg = await b.newPage();
await pg.setViewportSize({ width: 800, height: 800 });
await pg.setContent(`<html><head>${font}<style>body{margin:0}${st}</style></head><body style="${grid(800, 800, "#1A4F80")}">
<div style="position:absolute;left:40px;top:40px;width:720px;height:720px;border-radius:50%;background:radial-gradient(circle at 50% 45%,#FFE45C 0%,#FFB13B 70%,#F2783A 100%)"></div>
<svg width="800" height="800" viewBox="0 0 800 800" style="position:absolute;left:0;top:0"><defs>${svgDefs()}</defs>${toSVG(B.avatar, 0)}</svg></body></html>`);
await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400); await pg.screenshot({ path: "../out/avatar_lab.png" });
await pg.setViewportSize({ width: 2560, height: 1440 });
await pg.setContent(`<html><head>${font}<style>body{margin:0}${st}</style></head><body style="${grid(2560, 1440, "#1A4F80")}">
<svg width="2560" height="1440" viewBox="0 0 2560 1440" style="position:absolute;left:0;top:0"><defs>${svgDefs()}</defs>${toSVG(B.banner, 0)}</svg>
<div class="t" style="position:absolute;left:0;right:0;top:545px;text-align:center;font-size:170px;color:#FFE45C;transform:rotate(-2deg)">LOOPHOLE LAB</div>
<div class="t" style="position:absolute;left:0;right:0;top:785px;text-align:center;font-size:46px;color:#FFFFFF;-webkit-text-stroke:10px #1E1418;text-shadow:none">loopholes &amp; what-to-do hacks · new short daily</div>
</body></html>`);
await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400); await pg.screenshot({ path: "../out/banner_lab.png" });
await b.close(); console.log("ok");
