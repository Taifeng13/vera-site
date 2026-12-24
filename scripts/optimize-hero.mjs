// One-off asset preparation for the hero screen.
// Source PNGs live outside the repo (owner's materials folder) and are too heavy
// for the site; this script produces optimized WebP files in src/assets/img/.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const srcDir = 'C:/Users/Leonid/Documents/Сайт Веры/Hero';
const outDir = path.join(root, 'src/assets/img');

const jobs = [
  {
    input: `${srcDir}/Вера.png`,
    output: 'hero-portrait.webp',
    resize: 900,
    trim: { threshold: 16 },
  },
  {
    input: `${srcDir}/Карточка1.png`,
    output: 'hero-card-words.webp',
    resize: 720,
    trim: { threshold: 18 },
    inset: 0.02,
  },
  {
    input: `${srcDir}/Карточка2.png`,
    output: 'hero-card-path.webp',
    resize: 720,
    trim: { threshold: 18 },
    inset: 0.035,
  },
  {
    input: `${srcDir}/Карточка3.png`,
    output: 'hero-card-people.webp',
    resize: 720,
    trim: { threshold: 18 },
    inset: 0.03,
  },
];

for (const job of jobs) {
  let pipeline = sharp(job.input);
  if (job.trim) pipeline = pipeline.trim(job.trim);
  let buffer = await pipeline.toBuffer();
  if (job.inset) {
    const meta = await sharp(buffer).metadata();
    const dx = Math.round(meta.width * job.inset);
    const dy = Math.round(meta.height * job.inset);
    buffer = await sharp(buffer)
      .extract({
        left: dx,
        top: dy,
        width: meta.width - 2 * dx,
        height: meta.height - 2 * dy,
      })
      .toBuffer();
  }
  const out = sharp(buffer).resize({ width: job.resize, withoutEnlargement: true });
  const info = await out.webp({ quality: 82 }).toFile(path.join(outDir, job.output));
  console.log(`${job.output}: ${info.width}x${info.height}`);
}

// Group circle: amber line art on white -> amber lines with transparent background
// so it can sit directly on the dark ink strip.
const input = `${srcDir}/Группа 1.png`;
const img = sharp(input).resize({ width: 840, withoutEnlargement: true });
const { data, info } = await img.raw().ensureAlpha().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
  data[i + 3] = Math.max(0, Math.min(255, 255 - lum));
}
await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
  .webp({ quality: 90 })
  .toFile(path.join(outDir, 'group-circle.webp'));
console.log(`group-circle.webp: ${info.width}x${info.height} (recolored)`);
