import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const B = "/home/user/Claude-skils/projects/tgbump";
const img = "data:image/png;base64," + readFileSync(B + "/render/clean/f0040.png").toString("base64");
const css = `body{margin:0;font-family:Montserrat,sans-serif;overflow:hidden}.t{font-weight:900;-webkit-text-stroke:14px #1E1418;paint-order:stroke fill;text-shadow:6px 8px 0 #1E1418;line-height:1.05}`;
const head = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap"><style>${css}</style>`;
const pages = [
  { out: "publish/tg_avatar.png", w: 640, h: 640, html: `<div style="width:640px;height:640px;background:#FFE45C;position:relative">
    <div style="position:absolute;left:-20px;top:-276px;width:680px;height:1209px;background:url(${img}) 0 0/680px 1209px"></div></div>` },
  { out: "publish/tg_banner.png", w: 1280, h: 720, html: `<div style="width:1280px;height:720px;background:#FFE45C;position:relative">
    <div style="position:absolute;right:0;top:0;width:560px;height:720px;background:url(${img}) -44px -244px/648px 1152px;border-left:10px solid #1E1418"></div>
    <div style="position:absolute;left:56px;top:90px;width:640px;transform:rotate(-3deg)">
      <div class="t" style="font-size:96px;color:#fff">МУЛЬТ<br><span style="color:#2AABEE">ФАБРИКА</span></div>
      <div class="t" style="margin-top:46px;font-size:44px;color:#fff;-webkit-text-stroke:10px #1E1418">Делаю мультики<br>на 12 млн просмотров.<br><span style="color:#FFE45C">Здесь показываю как.</span></div>
      <div style="margin-top:40px;display:inline-block;background:#2AABEE;border:6px solid #1E1418;border-radius:40px;padding:12px 30px;white-space:nowrap;font-weight:900;font-size:34px;color:#fff;box-shadow:6px 8px 0 #1E1418">Уроки · разборы · шаблоны</div>
    </div></div>` },
];
const b = await chromium.launch();
for (const p of pages) { const pg = await b.newPage({ viewport: { width: p.w, height: p.h } }); await pg.setContent(`<html><head>${head}</head><body>${p.html}</body></html>`); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400); await pg.screenshot({ path: B + "/" + p.out }); }
await b.close(); console.log("ok");
