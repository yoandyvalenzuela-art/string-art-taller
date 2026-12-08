// Build de la app web: genera dist/ listo para publicar.
// - Copia la app, el manifiesto y los iconos.
// - Incluye jsPDF dentro de la app (vendor/) para no depender del CDN y funcionar sin conexión.
// - Pone una versión única en el service worker para que los móviles reciban las actualizaciones.
// Uso: npm install && npm run build
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const OUT = 'dist';
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
const JSPDF = 'node_modules/jspdf/dist/jspdf.umd.min.js';
const STATIC = ['manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];

let version;
try { version = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); }
catch { version = Date.now().toString(36); }

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const f of STATIC) cpSync(f, `${OUT}/${f}`);
writeFileSync(`${OUT}/.nojekyll`, '');

let html = readFileSync('index.html', 'utf8');
let sw = readFileSync('sw.js', 'utf8').replace("'string-art-dev'", `'string-art-${version}'`);

if (existsSync(JSPDF)) {
  mkdirSync(`${OUT}/vendor`, { recursive: true });
  cpSync(JSPDF, `${OUT}/vendor/jspdf.umd.min.js`);
  if (!html.includes(CDN)) throw new Error('No encuentro el <script> de jsPDF en index.html');
  html = html.replace(CDN, 'vendor/jspdf.umd.min.js');
  sw = sw.replace("'./icon-512.png'];", "'./icon-512.png', './vendor/jspdf.umd.min.js'];");
  console.log('✓ jsPDF incluido en la app (vendor/)');
} else {
  console.warn('! jsPDF no está instalado (ejecuta npm install). Se usará el CDN.');
}

writeFileSync(`${OUT}/index.html`, html);
writeFileSync(`${OUT}/sw.js`, sw);
console.log(`✓ Build listo en ${OUT}/ (versión ${version})`);
