// Download all illustration assets from the current senkpsy.ru for future improvement.
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const outDir = 'C:/Users/Leonid/Documents/Сайт Веры/original-images';
const files = [
  'Vera.jpeg',
  'cbt.jpg',
  'coaching.jpg',
  'cover.jpg',
  'email-contact.png',
  'emdr.jpg',
  'events.jpg',
  'facilitation.jpg',
  'gr-coaching.jpg',
  'groupes.jpg',
  'india-qa.png',
  'indidvidual.jpg',
  'masterclassesl.png',
  'phone-contact.png',
  'playback.jpg',
  'psyhdrama.jpg',
  'sociodrama.jpg',
  'telegram-contact.png',
  'telegram-icon.png',
  'trainings.png',
];

for (const file of files) {
  const url = `https://senkpsy.ru/assets/images/${file}`;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.log(`FAIL ${file}: HTTP ${res.status}`);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(path.join(outDir, file), buf);
    console.log(`OK   ${file} (${(buf.length / 1024).toFixed(0)} KB)`);
  } catch (err) {
    console.log(`FAIL ${file}: ${err.message}`);
  }
}
