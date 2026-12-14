// Turns camera JPEGs into web-sized WebP for the site.
// Usage: node tools/photo-prep/prep.mjs <input folder> [output folder]   (output defaults to public/img/photos)
// - long edge capped at 2400px (never upscaled), WebP quality 82, EXIF rotation applied
// - all camera metadata dropped (GPS, serial numbers, etc.); only Artist + Copyright are written back
// Uses sharp, which comes with Astro, so there is nothing extra to install.
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const MAX = 2400, QUALITY = 82, OWNER = "Midnight Lite";
const [inDir, outDir = "public/img/photos"] = process.argv.slice(2);
if (!inDir) { console.error("Usage: node tools/photo-prep/prep.mjs <input folder> [output folder]"); process.exit(1); }

const files = (await readdir(inDir)).filter((f) => /\.(jpe?g|png|tiff?|webp)$/i.test(f));
if (!files.length) { console.error(`No images in ${inDir}`); process.exit(1); }
await mkdir(outDir, { recursive: true });

const copyright = `Copyright ${new Date().getFullYear()} ${OWNER}. All rights reserved.`;
for (const f of files) {
  const out = path.join(outDir, path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".webp");
  const info = await sharp(path.join(inDir, f))
    .rotate()
    .resize(MAX, MAX, { fit: "inside", withoutEnlargement: true })
    .withExif({ IFD0: { Artist: OWNER, Copyright: copyright } })
    .webp({ quality: QUALITY })
    .toFile(out);
  console.log(`${f} -> ${out}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}
