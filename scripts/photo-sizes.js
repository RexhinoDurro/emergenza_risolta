/* Smaller copies of the photos (2026-12-09), so a phone does not download a 1600 px picture for a card a third of
   the screen wide: public/assets/photos/w<size>/<name>.webp for each of SIZES, made before every build
   (package.json) and not committed. content/media.js lists the sizes that exist in each <img srcset>.
   Uses sharp, which comes with Next.js; if it is missing the build goes on with the full-size photos. */
const fs = require('fs');
const path = require('path');

const DIR = path.resolve(__dirname, '..', 'public', 'assets', 'photos');
const { SIZES } = require('../content/photo-widths.js');
/* Speed (2026-12-22): a photo is made again when these change, not only when its original does. */
const WEBP = { quality: 64, effort: 6 };
const STAMP = JSON.stringify(WEBP);

async function main() {
  let sharp;
  try {
    sharp = require('sharp');
  } catch {
    console.log('photo sizes: sharp not available, full-size photos only');
    return;
  }
  let made = 0;
  const stamp = size => path.join(DIR, `w${size}`, '.made-with');
  const current = Object.fromEntries(SIZES.map(size => [size, fs.existsSync(stamp(size)) && fs.readFileSync(stamp(size), 'utf8') === STAMP]));
  for (const name of fs.readdirSync(DIR).filter(f => f.endsWith('.webp'))) {
    const source = path.join(DIR, name);
    const { width } = await sharp(source).metadata();
    for (const size of SIZES) {
      if (!width || width <= size * 1.15) continue;
      const outDir = path.join(DIR, `w${size}`);
      const out = path.join(outDir, name);
      if (current[size] && fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(source).mtimeMs) continue;
      fs.mkdirSync(outDir, { recursive: true });
      await sharp(source).resize({ width: size }).webp(WEBP).toFile(out);
      made += 1;
    }
  }
  for (const size of SIZES) if (fs.existsSync(path.dirname(stamp(size)))) fs.writeFileSync(stamp(size), STAMP);
  console.log(`photo sizes: ${made} made`);
}

main().catch(error => {
  console.log('photo sizes: skipped (' + error.message + ')');
});
