// node render.js <scene.js[,ext.js]> <out.mp4> [--from s] [--to s] [--scale 1]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const [,, scene, out, ...rest] = process.argv;
const opt = {}; for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, '')] = parseFloat(rest[i + 1]);
const fontCss = ['oswald/700.css', 'montserrat/800.css', 'montserrat/900.css', 'montserrat/700.css', 'jetbrains-mono/400.css']
  .map(f => `<link rel="stylesheet" href="file://${path.resolve(__dirname, 'node_modules/@fontsource', f)}">`).join('');
const html = `<!doctype html><html><head><meta charset="utf-8">${fontCss}<style>html,body{margin:0;background:#000;overflow:hidden}</style></head>
<body><div id="v"></div><script src="file://${path.resolve(__dirname, 'lib.js')}"></script>${process.env.PRE ? `<script src="file://${path.resolve(process.env.PRE)}"></script>` : ''}${scene.split(',').map(f => `<script src="file://${path.resolve(f)}"></script>`).join('')}</body></html>`;
const tmp = path.join(__dirname, `.render${process.pid}.html`); fs.writeFileSync(tmp, html);
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: opt.scale || 1 });
  await page.goto('file://' + tmp);
  await page.evaluate(async () => { await document.fonts.load('700 40px Oswald', 'ӘҒҚҢӨҰҮҺІ'); await document.fonts.load('900 40px Montserrat', 'ӘҒҚҢӨҰҮҺІ₸'); await document.fonts.ready; });
  const dur = await page.evaluate(() => window.DURATION);
  if (process.env.STILLS) { // STILLS="t1,t2,..." → out = папка с png
    fs.mkdirSync(out, { recursive: true });
    for (const ts of process.env.STILLS.split(',')) { const t = parseFloat(ts);
      await page.evaluate(t => { document.getElementById('v').innerHTML = window.renderFrame(t); }, t);
      await page.screenshot({ path: path.join(out, `t${t.toFixed(2).padStart(8, '0')}.jpg`), type: 'jpeg', quality: 85 }); }
    await browser.close(); fs.unlinkSync(tmp); return; }
  const fps = 24, f0 = Math.round((opt.from || 0) * fps), f1 = Math.round((opt.to || dur) * fps);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = f0; f < f1; f++) {
    await page.evaluate(t => { document.getElementById('v').innerHTML = window.renderFrame(t); }, f / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close(); fs.unlinkSync(tmp);
  console.log('rendered', f1 - f0, 'frames →', out);
})();
