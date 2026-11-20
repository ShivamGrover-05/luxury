const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const desktopSrcDir = path.resolve('desktopnew_frame/desktopnew_frames');
const mobileSrcDir = path.resolve('moblienew_frame/moblie_gwr_video_mvp_frames');

const desktopDestDir = path.resolve('public/hero-frames/desktop');
const mobileDestDir = path.resolve('public/hero-frames/mobile');

// Ensure destination directories exist
fs.mkdirSync(desktopDestDir, { recursive: true });
fs.mkdirSync(mobileDestDir, { recursive: true });

// 1. Process Desktop frames
console.log('--- Processing Desktop Frames ---');
const desktopFiles = fs.readdirSync(desktopSrcDir)
  .filter(f => f.endsWith('.png'))
  .sort((a, b) => parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10));

console.log(`Found ${desktopFiles.length} desktop frames`);

let dCount = 0;
for (const file of desktopFiles) {
  const baseName = path.parse(file).name;
  const webpFile = path.join(desktopDestDir, baseName + '.webp');
  if (!fs.existsSync(webpFile)) {
    const srcFile = path.join(desktopSrcDir, file);
    execSync(`ffmpeg -v error -i "${srcFile}" -q:v 85 -c:v libwebp "${webpFile}" -y`);
  }
  dCount++;
  if (dCount % 30 === 0 || dCount === desktopFiles.length) {
    console.log(`Desktop progress: ${dCount}/${desktopFiles.length}`);
  }
}

// 2. Process Mobile frames
console.log('--- Processing Mobile Frames ---');
const mobileFiles = fs.readdirSync(mobileSrcDir)
  .filter(f => f.endsWith('.png'))
  .sort((a, b) => parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10));

console.log(`Found ${mobileFiles.length} mobile frames`);

let mCount = 0;
for (const file of mobileFiles) {
  const baseName = path.parse(file).name;
  const webpFile = path.join(mobileDestDir, baseName + '.webp');
  if (!fs.existsSync(webpFile)) {
    const srcFile = path.join(mobileSrcDir, file);
    execSync(`ffmpeg -v error -i "${srcFile}" -q:v 82 -c:v libwebp "${webpFile}" -y`);
  }
  mCount++;
  if (mCount % 30 === 0 || mCount === mobileFiles.length) {
    console.log(`Mobile progress: ${mCount}/${mobileFiles.length}`);
  }
}

// 3. Write manifest
const desktopManifest = desktopFiles.map(f => '/hero-frames/desktop/' + path.parse(f).name + '.webp');
const mobileManifest = mobileFiles.map(f => '/hero-frames/mobile/' + path.parse(f).name + '.webp');

const manifestData = {
  desktop: desktopManifest,
  mobile: mobileManifest,
  desktopTotal: desktopFiles.length,
  mobileTotal: mobileFiles.length,
  // Backwards compatibility fallbacks
  webp: desktopManifest,
  totalFrames: desktopFiles.length
};

fs.writeFileSync('src/data/hero-frames.json', JSON.stringify(manifestData, null, 2));
console.log('Manifest written to src/data/hero-frames.json successfully!');
