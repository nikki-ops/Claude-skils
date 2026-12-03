import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { chef } from "./chef.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const B = "/home/user/Claude-skils/projects/tgbump";
const shot = "data:image/png;base64," + readFileSync("/home/user/Claude-skils/projects/ulov2/render/nocap/f1360.png").toString("base64");
const rays = (cx, cy, n, col) => `<svg style="position:absolute;left:0;top:0" width="1080" height="1080">${Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, b = a + 6.283 / n / 2, R = 1600;
  return `<path d="M${cx} ${cy} L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R} L${cx + Math.cos(b) * R} ${cy + Math.sin(b) * R} Z" fill="${col}"/>`; }).join("")}</svg>`;
const html = `<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap">
<style>body{margin:0;width:1080px;height:1080px;overflow:hidden;font-family:Montserrat,sans-serif}
.t{font-weight:900;-webkit-text-stroke:14px #1E1418;paint-order:stroke fill;text-shadow:6px 8px 0 #1E1418;line-height:1.0;white-space:nowrap}</style></head><body>
<div style="position:absolute;inset:0;background:#FFE45C">${rays(760, 700, 18, "#FFD23A")}</div>
<div style="position:absolute;left:0;right:0;top:46px;text-align:center;transform:rotate(-2deg)">
  <div class="t" style="font-size:62px;color:#fff">МОЙ МУЛЬТИК ПОСМОТРЕЛИ</div>
  <div class="t" style="font-size:150px;color:#2AABEE;margin-top:10px">12 000 000</div>
  <div class="t" style="font-size:76px;color:#fff;margin-top:6px">РАЗ 😳</div>
</div>
<div style="position:absolute;left:70px;top:390px;width:330px;height:600px;border-radius:44px;background:#1E1418;border:8px solid #1E1418;transform:rotate(-6deg);box-shadow:12px 14px 0 rgba(30,20,24,.35);overflow:hidden">
  <div style="position:absolute;inset:10px;border-radius:34px;background:url(${shot}) center 40%/cover"></div>
  <div style="position:absolute;left:50%;top:18px;width:90px;height:22px;margin-left:-45px;border-radius:12px;background:#1E1418"></div>
  <div style="position:absolute;left:24px;bottom:30px;display:flex;align-items:center;gap:8px;color:#fff;font-weight:900;font-size:26px;text-shadow:2px 2px 0 #000">▶ Хитрый План</div>
</div>
<svg style="position:absolute;left:${800 - 100 * 1.8}px;top:${730 - 190 * 1.8}px" width="${200 * 1.8}" height="${290 * 1.8}" viewBox="-100 -190 200 290">${chef("grin")}</svg>
<div style="position:absolute;left:452px;top:470px;transform:rotate(-8deg)"><div class="t" style="font-size:54px;color:#fff;-webkit-text-stroke:10px #1E1418">КАК?</div></div>
<div style="position:absolute;left:432px;width:620px;top:900px;transform:rotate(-2deg);display:flex;flex-direction:column;align-items:center;gap:12px">
  <div style="display:inline-flex;align-items:center;gap:16px;background:#fff;border:7px solid #1E1418;border-radius:50px;padding:10px 28px 10px 14px;font-weight:900;font-size:38px;color:#1E1418;box-shadow:7px 9px 0 #1E1418;white-space:nowrap">
    <svg width="56" height="56" viewBox="-25 -25 50 50"><circle r="22" fill="#2AABEE"/><path d="M-13 1 L14 -10 L9 12 L2 6 L-2 11 L-3 4 Z" fill="#fff"/></svg>Кухня Хитрого Плана</div>
  <div style="font-weight:900;font-size:30px;color:#1E1418">рецепт мультиков — в Telegram</div>
</div>
</body></html>`;
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1080 } });
await pg.setContent(html); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(500);
await pg.screenshot({ path: B + "/publish/vk_post.png" }); await b.close(); console.log("ok");
