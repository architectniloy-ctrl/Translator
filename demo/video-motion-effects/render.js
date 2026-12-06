// Renders index.html frame-by-frame with Playwright and pipes PNGs into ffmpeg.
// Usage: node render.js <output.mp4> [fps]   (set STILLS=1 to only save a few sample PNGs next to the output)
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

(async () => {
  const out = process.argv[2] || 'showreel.mp4';
  const fps = Number(process.argv[3] || 30);
  const html = 'file://' + path.resolve(__dirname, 'index.html');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('page error:', e.message));
  await page.goto(html);
  const total = await page.evaluate(() => window.TOTAL);

  if (process.env.STILLS) {
    for (const t of [0.5, 3.0, 4.0, 6.0, 8.5, 12.0, 20.0, 30.0, 45.0, 55.0, 60.0]) {
      await page.evaluate(x => window.renderAt(x), t);
      await page.screenshot({ path: `${out}-${t}.png` });
    }
    await browser.close();
    return;
  }

  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });

  const frames = Math.round(total * fps);
  for (let f = 0; f < frames; f++) {
    await page.evaluate(t => window.renderAt(t), f / fps);
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log(`done: ${out} (${frames} frames @ ${fps}fps, ${total.toFixed(1)}s)`);
})().catch(e => { console.error(e); process.exit(1); });
