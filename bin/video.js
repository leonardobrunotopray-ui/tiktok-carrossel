#!/usr/bin/env node
// Gera um vídeo curto (1080x1920, 30 fps, sem som) a partir de templates/video.html.
// Uso: node bin/video.js <id-da-animacao> <saida.mp4>
//      node bin/video.js <id> <pasta> --quadros 2,5,9   (só salva JPGs desses instantes, para conferir)
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

const [id, saida, flag, lista] = process.argv.slice(2);
const FPS = 30;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + path.join(__dirname, '..', 'templates', 'video.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const dur = await page.evaluate((i) => V[i].dur, id);

  if (flag === '--quadros') {
    fs.mkdirSync(saida, { recursive: true });
    for (const t of lista.split(',').map(Number)) {
      await page.evaluate(([i, tt]) => render(i, tt), [id, t]);
      await page.screenshot({ path: path.join(saida, `${id}_${t}.jpg`), type: 'jpeg', quality: 92 });
    }
    await browser.close();
    return;
  }

  const tmp = saida.replace(/\.mp4$/, '.tmp.mp4');
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', tmp],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(dur * FPS);
  for (let f = 0; f < total; f++) {
    await page.evaluate(([i, tt]) => render(i, tt), [id, f / FPS]);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  const code = await new Promise((r) => ff.on('close', r));
  await browser.close();
  if (code !== 0) { console.error('ffmpeg falhou'); process.exit(1); }
  fs.renameSync(tmp, saida);
  console.log(`${saida}: ${dur}s, ${total} quadros`);
})();
