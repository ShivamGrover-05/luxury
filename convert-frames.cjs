const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const srcDir = path.resolve('WhatsApp_Video_2026-10-28_at_16_55_28_frames');
const destDir = path.resolve('public/hero-frames');

const files = fs.readdirSync(srcDir)
  .filter(f => f.endsWith('.png'))
  .sort((a, b) => parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10));

console.log('Total files found:', files.length);

let count = 0;
for (const file of files) {
  const baseName = path.parse(file).name;
  const webpFile = path.join(destDir, baseName + '.webp');
  if (!fs.existsSync(webpFile)) {
    const srcFile = path.join(srcDir, file);
    execSync(`ffmpeg -v error -i "${srcFile}" -q:v 88 -c:v libwebp "${webpFile}" -y`);
  }
  count++;
  if (count % 25 === 0 || count === files.length) {
    console.log(`Converted ${count}/${files.length}`);
  }
}

// Generate the frame lists for both WebP and PNG
const webpFrames = files.map(f => '/hero-frames/' + path.parse(f).name + '.webp');
const pngFrames = files.map(f => '/hero-frames/' + f);

fs.writeFileSync('src/data/hero-frames.json', JSON.stringify({
  webp: webpFrames,
  png: pngFrames,
  totalFrames: files.length
}, null, 2));

console.log('Complete! Manifest written to src/data/hero-frames.json');
