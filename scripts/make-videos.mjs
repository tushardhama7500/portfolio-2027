// Records the animations in videos/scenes.js into public/videos/ (one MP4 and one poster each).
// Run it only after changing a scene:
//   npm install --no-save puppeteer
//   node scripts/make-videos.mjs [name ...]
// Set BROWSER_PATH to use a browser you already have. It must be able to record H.264.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'videos');
const SECONDS = 6;

const library = process.env.PUPPETEER_MODULE ?? 'puppeteer';
const { default: puppeteer } = await import(process.env.PUPPETEER_MODULE ? pathToFileURL(library).href : library);
const browser = await puppeteer.launch({ headless: true, executablePath: process.env.BROWSER_PATH });
const page = await browser.newPage();
await page.setContent('<canvas width="640" height="360"></canvas>');
const font = await readFile(join(root, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2'), 'base64');
await page.evaluate(async (data) => {
  const face = new FontFace('Archivo', `url(data:font/woff2;base64,${data})`, { weight: '100 900' });
  document.fonts.add(await face.load());
}, font);
await page.addScriptTag({ content: await readFile(join(root, 'scripts/videos/scenes.js'), 'utf8') });

await mkdir(out, { recursive: true });
const all = await page.evaluate(() => Object.keys(window.scenes));
for (const name of process.argv.length > 2 ? process.argv.slice(2) : all) {
  const { video, poster } = await page.evaluate(async (scene, seconds) => {
    const canvas = document.querySelector('canvas');
    const context = canvas.getContext('2d');
    window.draw(context, scene, 0.8);
    const still = canvas.toDataURL('image/webp', 0.82);
    window.draw(context, scene, 0);

    const recorder = new MediaRecorder(canvas.captureStream(30), {
      mimeType: 'video/mp4;codecs=avc1.4d401f',
      videoBitsPerSecond: 900_000,
    });
    const chunks = [];
    recorder.ondataavailable = (event) => chunks.push(event.data);
    const stopped = new Promise((resolve) => { recorder.onstop = resolve; });
    recorder.start();
    const start = performance.now();
    await new Promise((resolve) => {
      const frame = (now) => {
        const p = (now - start) / (seconds * 1000);
        if (p >= 1) return resolve();
        window.draw(context, scene, Math.max(p, 0));
        return requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
    recorder.stop();
    await stopped;
    const dataUrl = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(new Blob(chunks, { type: 'video/mp4' }));
    });
    return { video: dataUrl, poster: still };
  }, name, SECONDS);

  const bytes = (dataUrl) => Buffer.from(dataUrl.slice(dataUrl.indexOf('base64,') + 7), 'base64');
  await writeFile(join(out, `${name}.mp4`), bytes(video));
  await writeFile(join(out, `${name}.webp`), bytes(poster));
  console.log(name, `${Math.round(bytes(video).length / 1024)} KB`);
}
await browser.close();
