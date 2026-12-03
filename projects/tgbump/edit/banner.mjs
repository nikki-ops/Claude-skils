// render banner.html frame by frame with transparent bg: node banner.mjs OUTDIR [fps] [t1 t2 ...]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { chef } from "./chef.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const B = "/home/user/Claude-skils/projects/tgbump";
const [out = B + "/render/banner", fpsA = "60", ...only] = process.argv.slice(2); const FPS = Number(fpsA), T = Number(process.env.DUR || 3.0);
// piecewise remap new time -> original 5.5 s timeline (intro/typing faster, readable hold kept)
const KN = [0, 0.5, 1.4, T - 0.4, T], KO = [0, 0.95, 3.25, 4.75, 5.5];
const remap = (t) => { for (let i = 0; i < KN.length - 1; i++) if (t <= KN[i + 1]) return KO[i] + (t - KN[i]) / (KN[i + 1] - KN[i]) * (KO[i + 1] - KO[i]); return 5.5; }; mkdirSync(out, { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
await pg.goto("file://" + B + "/edit/banner.html" + (process.env.MODE ? "?" + process.env.MODE : "")); await pg.evaluate(([c, h]) => { window.CHEF = c; if (h) { window.HANDLE = h; } }, [{ smug: chef("smug"), wink: chef("wink"), grin: chef("grin") }, process.env.HANDLE || ""]); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(600);
const ts = only.length ? only.map(Number) : Array.from({ length: Math.round(T * FPS) }, (_, i) => i / FPS);
for (let i = 0; i < ts.length; i++) { await pg.evaluate((t) => window.draw(t), process.env.DUR === "5.5" ? ts[i] : remap(ts[i])); await pg.screenshot({ path: `${out}/b${String(only.length ? Math.round(ts[i] * 100) : i).padStart(4, "0")}.png`, omitBackground: true }); }
await b.close(); console.log("ok", ts.length);
