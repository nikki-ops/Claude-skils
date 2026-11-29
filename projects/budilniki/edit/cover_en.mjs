import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const B = "/home/user/Claude-skils/projects/budilniki";
const covers = [
  { img: B + "/render/nocap/f0045.png", out: B + "/publish_en/cover_A_en.png", top: "100 ALARM CLOCKS", bot: "AND NOT ONE FOR HIM", col: "#FFD34A", y: 300 },
  { img: B + "/render/nocap/f0572.png", out: B + "/publish_en/cover_B_en.png", top: "THE PROFESSOR", bot: "NEVER SLEPT AGAIN", col: "#FF6A7A", y: 300 },
  { img: B + "/render/nocap/f0045.png", out: B + "/publish_en/cover_TT_en.png", top: "100 ALARM CLOCKS", bot: "AND NOT ONE FOR HIM", col: "#FFD34A", y: 380 },
];
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
for (const c of covers) {
  await pg.setContent(`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap">
  <style>body{margin:0;width:1080px;height:1920px;background:url('data:image/png;base64,${readFileSync(c.img).toString("base64")}') center/cover;font-family:Montserrat,sans-serif}
  .box{position:absolute;left:30px;right:30px;top:${c.y}px;display:flex;flex-direction:column;align-items:center;gap:18px;transform:rotate(-3deg)}
  .t{text-align:center;font-weight:900;line-height:1.05;white-space:nowrap;-webkit-text-stroke:16px #1E1418;paint-order:stroke fill;text-shadow:6px 8px 0 #1E1418}
  .a{font-size:96px;color:${c.col}}.b{font-size:70px;color:#fff}</style></head>
  <body><div class="box"><div class="t a">${c.top}</div><div class="t b">${c.bot}</div></div></body></html>`);
  await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(500);
  await pg.screenshot({ path: c.out });
}
await b.close(); console.log("ok");
