import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const B = "/home/user/Claude-skils/projects/jungle";
const covers = [
  { img: B + "/render/ru/nocap/f0075.png", out: B + "/publish/cover_ru_A.png", top: "3 КМ ВНИЗ", bot: "И ВЫЖИЛА", tag: "11 ДНЕЙ В ДЖУНГЛЯХ", fa: 170, fb: 130 },
  { img: B + "/render/ru/nocap/f0075.png", out: B + "/publish/cover_en_A.png", top: "2 MILES DOWN", bot: "AND SURVIVED", tag: "11 DAYS IN THE JUNGLE", fa: 118, fb: 100 },
];
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
for (const c of covers) {
  await pg.setContent(`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap">
  <style>body{margin:0;width:1920px;height:1080px;overflow:hidden;font-family:Montserrat,sans-serif;background:#000}
  .bg{position:absolute;left:0;top:0;width:1920px;height:1080px;background:url('data:image/png;base64,${readFileSync(c.img).toString("base64")}');background-size:2700px 1519px;background-position:0px -235px}
  .box{position:absolute;left:70px;top:230px;display:flex;flex-direction:column;align-items:flex-start;gap:24px;transform:rotate(-4deg)}
  .t{font-weight:900;line-height:1.0;white-space:nowrap;-webkit-text-stroke:22px #1E1418;paint-order:stroke fill;text-shadow:9px 12px 0 #1E1418}
  .a{font-size:${c.fa}px;color:#FFE45C}.b{font-size:${c.fb}px;color:#fff}
  .tag{position:absolute;left:80px;top:760px;background:#9AE07A;border:8px solid #1E1418;border-radius:22px;padding:10px 34px;font-size:62px;font-weight:900;color:#1E1418;box-shadow:10px 12px 0 #1E1418;transform:rotate(-2deg)}</style></head>
  <body><div class="bg"></div><div class="box"><div class="t a">${c.top}</div><div class="t b">${c.bot}</div></div><div class="tag">${c.tag}</div></body></html>`);
  await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(600);
  await pg.screenshot({ path: c.out });
}
await b.close(); console.log("ok");
