import { createRequire } from "node:module";
import { chef } from "./chef.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const B = "/home/user/Claude-skils/projects/tgbump", H = process.env.HANDLE || "@hitryplan_kitchen";
const css = `body{margin:0;font-family:Montserrat,sans-serif;overflow:hidden}.t{font-weight:900;-webkit-text-stroke:14px #1E1418;paint-order:stroke fill;text-shadow:6px 8px 0 #1E1418;line-height:1.02}`;
const head = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap"><style>${css}</style>`;
const rays = (cx, cy, n = 16, col = "#FFD23A") => `<svg style="position:absolute;left:0;top:0" width="100%" height="100%">${Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, b = a + 6.283 / n / 2, R = 1400;
  return `<path d="M${cx} ${cy} L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R} L${cx + Math.cos(b) * R} ${cy + Math.sin(b) * R} Z" fill="${col}"/>`; }).join("")}</svg>`;
const petya = (x, y, s, mood) => `<svg style="position:absolute;left:${x - 100 * s}px;top:${y - 190 * s}px" width="${200 * s}" height="${290 * s}" viewBox="-100 -190 200 290">${chef(mood)}</svg>`;
const pages = [
  { out: "publish/tg_avatar.png", w: 640, h: 640, html: `<div style="width:640px;height:640px;background:#FFE45C;position:relative;overflow:hidden">${rays(320, 380)}
    <div style="position:absolute;left:90px;top:150px;width:460px;height:460px;border-radius:50%;background:#2AABEE;border:10px solid #1E1418;box-sizing:border-box"></div>
    ${petya(320, 390, 1.95, "wink")}</div>` },
  { out: "publish/tg_banner.png", w: 1280, h: 720, html: `<div style="width:1280px;height:720px;background:#FFE45C;position:relative;overflow:hidden">
    <div style="position:absolute;left:760px;top:0;width:520px;height:720px;background:#2AABEE;border-left:10px solid #1E1418;overflow:hidden">${rays(260, 420, 14, "#4ABBF0")}</div>
    ${petya(1020, 470, 2.4, "grin")}
    <div style="position:absolute;left:56px;top:70px;width:700px;transform:rotate(-2deg)">
      <div class="t" style="font-size:120px;color:#fff">КУХНЯ</div>
      <div class="t" style="font-size:70px;color:#2AABEE;margin-top:6px">ХИТРОГО ПЛАНА</div>
      <div class="t" style="margin-top:40px;font-size:42px;color:#fff;-webkit-text-stroke:10px #1E1418">Делаю мультики на 12 млн<br>просмотров. <span style="color:#FFE45C">Здесь — как.</span></div>
      <div style="margin-top:36px;display:inline-flex;align-items:center;gap:14px;background:#fff;border:6px solid #1E1418;border-radius:44px;padding:10px 30px 10px 14px;font-weight:900;font-size:40px;color:#1E1418;box-shadow:6px 8px 0 #1E1418;white-space:nowrap">
        <svg width="54" height="54" viewBox="-25 -25 50 50"><circle r="22" fill="#2AABEE"/><path d="M-13 1 L14 -10 L9 12 L2 6 L-2 11 L-3 4 Z" fill="#fff"/></svg>${H}</div>
      <div style="margin-top:26px;font-weight:900;font-size:34px;color:#1E1418">уроки · разборы · шаблоны</div>
    </div></div>` },
];
const b = await chromium.launch();
for (const p of pages) { const pg = await b.newPage({ viewport: { width: p.w, height: p.h } }); await pg.setContent(`<html><head>${head}</head><body>${p.html}</body></html>`); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400); await pg.screenshot({ path: B + "/" + p.out }); }
await b.close(); console.log("ok");
