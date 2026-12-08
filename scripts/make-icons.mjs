// Draws the app icons from Chip, the mascot. Run again if Chip changes.
import fs from 'node:fs';
import sharp from 'sharp';

const pins = [34, 50, 66].map((v) => `<rect x="9" y="${v - 4}" width="16" height="8" rx="3"/><rect x="75" y="${v - 4}" width="16" height="8" rx="3"/><rect x="${v - 4}" y="9" width="8" height="16" rx="3"/><rect x="${v - 4}" y="75" width="8" height="16" rx="3"/>`).join('');
const chip = `<g fill="#FFC53D" stroke="#1D1A33" stroke-width="2.5">${pins}</g><rect x="20" y="20" width="60" height="60" rx="13" fill="#2BD49A" stroke="#1D1A33" stroke-width="3.5"/><rect x="28" y="28" width="44" height="44" rx="9" fill="#1D1A33"/><path d="M36 46q5-7 10 0M54 46q5-7 10 0" fill="none" stroke="#7DFFD0" stroke-width="3.5" stroke-linecap="round"/><path d="M42 55q8 11 16 0z" fill="#7DFFD0" stroke="#7DFFD0" stroke-width="2.5" stroke-linejoin="round"/><circle cx="35" cy="57" r="3" fill="#FF8A8A"/><circle cx="65" cy="57" r="3" fill="#FF8A8A"/>`;
// `scale` leaves a safe margin for maskable icons
const svg = (size, scale) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100"><rect width="100" height="100" fill="#3140B8"/><g transform="translate(50 50) scale(${scale}) translate(-50 -50)">${chip}</g></svg>`;

fs.mkdirSync('public/icons', { recursive: true });
for (const [name, size, scale] of [['icon-192', 192, 1], ['icon-512', 512, 1], ['maskable-512', 512, 0.82], ['apple-touch-icon', 180, 0.95]]) {
  await sharp(Buffer.from(svg(size, scale))).png().toFile(`public/icons/${name}.png`);
  console.log(name);
}
// Android draws the status bar badge from the transparency alone, so it needs a plain white shape
const badge = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 100 100"><mask id="m"><rect width="100" height="100" fill="#000"/><g fill="#fff">${pins}<rect x="20" y="20" width="60" height="60" rx="13"/></g><path d="M34 47q7-10 14 0M52 47q7-10 14 0" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round"/><path d="M38 56q12 18 24 0z" fill="#000"/></mask><rect width="100" height="100" fill="#fff" mask="url(#m)"/></svg>`;
await sharp(Buffer.from(badge)).png().toFile('public/icons/badge-96.png');
console.log('badge-96');
