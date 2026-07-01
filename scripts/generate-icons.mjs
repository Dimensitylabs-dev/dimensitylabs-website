// Script to generate PNG icon assets from SVG using sharp
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, '..', 'public');

const svgContent = readFileSync(join(publicDir, 'icon.svg'), 'utf-8');
const svgBuffer = Buffer.from(svgContent);

// Generate apple-icon.png (180x180)
await sharp(svgBuffer)
  .resize(180, 180)
  .png()
  .toFile(join(publicDir, 'apple-icon.png'));
console.log('✅ Generated apple-icon.png (180x180)');

// Generate icon-32x32 for favicon
await sharp(svgBuffer)
  .resize(32, 32)
  .png()
  .toFile(join(publicDir, 'icon-dark-32x32.png'));
console.log('✅ Generated icon-dark-32x32.png (32x32)');

// Generate 16x16
await sharp(svgBuffer)
  .resize(16, 16)
  .png()
  .toFile(join(publicDir, 'icon-16x16.png'));
console.log('✅ Generated icon-16x16.png (16x16)');

// Generate 512x512
await sharp(svgBuffer)
  .resize(512, 512)
  .png()
  .toFile(join(publicDir, 'icon-512x512.png'));
console.log('✅ Generated icon-512x512.png (512x512)');

console.log('\n🎉 All icons generated successfully!');
console.log('Note: Replace favicon.ico manually using the 32x32 PNG if needed.');
