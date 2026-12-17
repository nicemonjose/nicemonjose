// Generates responsive portrait files and the 1200x630 Open Graph image.
// Run with: npm run images   (source files live in scripts/source)
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, "source", "nicemon-jose.jpg");
const out = path.join(root, "..", "public", "images");
await mkdir(out, { recursive: true });

// Portrait: keep the original URL (used by schema + old shares) and add modern formats.
await sharp(src).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, "nicemon-jose.jpg"));
for (const w of [480, 720, 900]) {
  await sharp(src).resize({ width: w }).avif({ quality: 52 }).toFile(path.join(out, `nicemon-jose-${w}.avif`));
  await sharp(src).resize({ width: w }).webp({ quality: 74 }).toFile(path.join(out, `nicemon-jose-${w}.webp`));
}

// Hero portrait: square, full colour, cropped from the top so the face sits high.
const heroSrc = path.join(root, "source", "nicemon-jose-hero.webp");
const hero = (w) => sharp(heroSrc).resize({ width: w, height: w, fit: "cover", position: "top" });
await hero(900).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(out, "nicemon-jose-hero.jpg"));
for (const w of [480, 720, 900]) {
  await hero(w).avif({ quality: 52 }).toFile(path.join(out, `nicemon-jose-hero-${w}.avif`));
  await hero(w).webp({ quality: 76 }).toFile(path.join(out, `nicemon-jose-hero-${w}.webp`));
}

// About portrait: 4:5, full colour, centred on the face.
const aboutSrc = path.join(root, "source", "nicemon-jose-about.webp");
const about = (w) => sharp(aboutSrc).resize({ width: w, height: Math.round(w * 1.25), fit: "cover", position: "centre" });
await about(900).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(out, "nicemon-jose-about.jpg"));
for (const w of [480, 720, 900]) {
  await about(w).avif({ quality: 52 }).toFile(path.join(out, `nicemon-jose-about-${w}.avif`));
  await about(w).webp({ quality: 76 }).toFile(path.join(out, `nicemon-jose-about-${w}.webp`));
}

// Open Graph image: ink canvas, portrait on the right, headline on the left.
const W = 1200, H = 630;
const portrait = await sharp(src).resize({ width: 470, height: 630, fit: "cover", position: "top" }).toBuffer();
const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="85%" cy="20%" r="60%"><stop offset="0" stop-color="#FF8A3D" stop-opacity=".35"/><stop offset="1" stop-color="#0B0D0C" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="5%" cy="95%" r="55%"><stop offset="0" stop-color="#3DDC97" stop-opacity=".22"/><stop offset="1" stop-color="#0B0D0C" stop-opacity="0"/></radialGradient>
    <linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#0B0D0C"/><stop offset="1" stop-color="#0B0D0C" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0B0D0C"/>
  <rect width="100%" height="100%" fill="url(#g1)"/>
  <rect width="100%" height="100%" fill="url(#g2)"/>
  <text x="72" y="118" font-family="Consolas, monospace" font-size="22" letter-spacing="4" fill="#3DDC97">SEO · AEO · GEO — KERALA, INDIA</text>
  <text x="72" y="240" font-family="Segoe UI, Arial, sans-serif" font-weight="700" letter-spacing="-2" font-size="64" fill="#F2EEE6">Ranked on Google.</text>
  <text x="72" y="320" font-family="Segoe UI, Arial, sans-serif" font-weight="700" letter-spacing="-2" font-size="64" fill="#FF8A3D">Cited by AI.</text>
  <text x="72" y="470" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="40" fill="#F2EEE6">Nicemon Jose</text>
  <text x="72" y="518" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#A7A398">7+ years · 60+ projects · India, UAE &amp; Qatar</text>
</svg>`;
const fade = Buffer.from(`<svg width="160" height="${H}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="#0B0D0C"/><stop offset="1" stop-color="#0B0D0C" stop-opacity="0"/></linearGradient></defs><rect width="160" height="${H}" fill="url(#f)"/></svg>`);
await sharp(Buffer.from(svg))
  .composite([
    { input: portrait, left: W - 470, top: 0 },
    { input: fade, left: W - 470, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(out, "nicemon-jose-og.jpg"));

console.log("Images written to public/images");

