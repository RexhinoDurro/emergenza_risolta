/* Copies the files MapLibre loads by itself into public/vendor/ (run before every build, see package.json):
   the map worker, which MapLibre 6 fetches from its own URL (lib/enhance.js calls setWorkerUrl with it).
   Taken from node_modules, so it always matches the installed version. */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const out = path.join(ROOT, 'public', 'vendor');
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'node_modules', 'maplibre-gl', 'dist', 'maplibre-gl-worker.mjs'), path.join(out, 'maplibre-gl-worker.mjs'));
console.log('copied: public/vendor/maplibre-gl-worker.mjs');
