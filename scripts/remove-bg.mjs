import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

async function removeBg() {
  const input = path.join(root, 'public', 'logo.jpeg');
  const output = path.join(root, 'public', 'logo.png');

  const image = sharp(input);
  const { width, height } = await image.metadata();

  const raw = await image.raw().toBuffer();
  const channels = 3;

  // Sample corner pixels to detect background color
  const bgR = raw[0], bgG = raw[1], bgB = raw[2];

  const threshold = 40;
  const alphaBuffer = Buffer.alloc(width * height * 4);

  for (let i = 0; i < width * height; i++) {
    const r = raw[i * channels];
    const g = raw[i * channels + 1];
    const b = raw[i * channels + 2];

    const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);

    alphaBuffer[i * 4] = r;
    alphaBuffer[i * 4 + 1] = g;
    alphaBuffer[i * 4 + 2] = b;

    if (diff < threshold) {
      alphaBuffer[i * 4 + 3] = 0; // transparent
    } else if (diff < threshold + 30) {
      // smooth edge transition
      alphaBuffer[i * 4 + 3] = Math.round(((diff - threshold) / 30) * 255);
    } else {
      alphaBuffer[i * 4 + 3] = 255; // opaque
    }
  }

  await sharp(alphaBuffer, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(output);

  console.log('Logo background removed -> public/logo.png');
}

removeBg().catch(console.error);
