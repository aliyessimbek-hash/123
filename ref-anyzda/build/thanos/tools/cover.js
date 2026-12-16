// node tools/cover.js → out/cover.png, out/cover.jpg (YouTube мұқабасы 1920×1080)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.resolve(__dirname, 'cover.html'));
  await p.evaluate(async () => { await document.fonts.load('700 40px Oswald', 'ТАНОСҢ'); await document.fonts.load('900 40px Montserrat', 'ЖАС'); await document.fonts.ready; });
  await p.screenshot({ path: path.resolve(__dirname, '../out/cover.png') }); await b.close();
})();
