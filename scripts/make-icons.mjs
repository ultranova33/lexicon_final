// Draws the Lexicon app icon (dark L with a flame on a sun yellow tile) and writes every PNG size.
import sharp from 'sharp';
const FLAME = 'M0 -34 C6 -18 22 -10 22 8 C22 22 12 32 0 32 C-12 32 -22 22 -22 8 C-22 -2 -16 -8 -12 -16 C-10 -8 -6 -6 -4 -8 C-6 -18 -4 -28 0 -34 Z';
const CORE = 'M0 -6 C4 2 12 6 12 16 C12 24 6 30 0 30 C-6 30 -12 24 -12 16 C-12 8 -4 6 0 -6 Z';
const mark = (L, F, C, core) => `
<path d="M30 44 H50 V72 H70 V88 H30 Z" fill="${L}"/>
<g transform="translate(40 26) scale(.6)"><path d="${FLAME}" fill="${F}" ${F === '#E8362B' ? 'stroke="#1D1A33" stroke-width="5" stroke-linejoin="round"' : ''}/><path d="${CORE}" fill="${C}" transform="translate(0 3) scale(.8)"/></g>`;
const svg = (scale, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${bg ? '<rect width="100" height="100" fill="#FFC53D"/>' : ''}<g transform="translate(50 50) scale(${scale}) translate(-50 -47)">${mark(bg ? '#1D1A33' : '#fff', bg ? '#E8362B' : '#fff', bg ? '#FBF5E9' : '#000', 0)}</g></svg>`;
const out = async (name, size, scale, bg = true) => sharp(Buffer.from(svg(scale, bg)), { density: 600 }).resize(size, size).png().toFile(`public/icons/${name}`);
await out('icon-512.png', 512, 1.0);
await out('icon-192.png', 192, 1.0);
await out('apple-touch-icon.png', 180, 1.0);
await out('maskable-512.png', 512, 0.72);
await out('favicon-32.png', 32, 1.0);
await out('favicon-48.png', 48, 1.0);
await out('badge-96.png', 96, 1.05, false);
console.log('icons written');
