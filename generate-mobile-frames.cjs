const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const srcDir = path.resolve('public/hero-frames');
const destDir = path.resolve('public/hero-frames/mobile');

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

const files = fs.readdirSync(srcDir)
  .filter(f => f.endsWith('.webp') && !f.includes('test'))
  .sort((a, b) => parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10));

console.log('Generating mobile frames for', files.length, 'images...');

let count = 0;
for (const file of files) {
  const destFile = path.join(destDir, file);
  if (!fs.existsSync(destFile)) {
    const srcFile = path.join(srcDir, file);
    execSync(`ffmpeg -v error -i "${srcFile}" -vf "scale=960:-1" -q:v 82 "${destFile}" -y`);
  }
  count++;
  if (count % 35 === 0 || count === files.length) {
    console.log(`Generated ${count}/${files.length} mobile frames`);
  }
}

// Update JSON manifest
const manifest = JSON.parse(fs.readFileSync('src/data/hero-frames.json', 'utf8'));
manifest.mobile = files.map(f => '/hero-frames/mobile/' + f);
fs.writeFileSync('src/data/hero-frames.json', JSON.stringify(manifest, null, 2));

console.log('Mobile frames generated successfully and manifest updated!');
