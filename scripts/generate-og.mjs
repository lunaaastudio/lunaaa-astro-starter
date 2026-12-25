#!/usr/bin/env node
// generate-og.mjs — build the default Open Graph share image.
//
// Composites public/hero-art.jpg with a title card and writes
// public/og/default.png (1200x630), the image used by the social meta tags.
//
// Usage:
//   npm run og
//   npm run build   (runs this first)

import { readFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_DIR = join(ROOT, "public", "og");
const OUT = join(OUT_DIR, "default.png");

const WIDTH = 1200;
const HEIGHT = 630;

const card = `<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b0714" stop-opacity="0.35"/>
      <stop offset="55%" stop-color="#0b0714" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#0b0714" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#scrim)"/>
  <rect x="72" y="150" width="64" height="4" fill="#c8b08c"/>
  <text x="72" y="268" font-family="Georgia, 'Times New Roman', serif" font-size="86" fill="#f6f2ea">Luna Chen</text>
  <text x="72" y="330" font-family="Helvetica, Arial, sans-serif" font-size="27" letter-spacing="7" fill="#c8b08c">GAME DESIGNER &#183; AI &#183; ART</text>
  <text x="72" y="404" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#f6f2ea" fill-opacity="0.72">Games, AI and human experience.</text>
  <text x="72" y="546" font-family="Helvetica, Arial, sans-serif" font-size="21" letter-spacing="4" fill="#f6f2ea" fill-opacity="0.55">LUNAAASTUDIO</text>
</svg>`;

mkdirSync(OUT_DIR, { recursive: true });

const base = await sharp(join(ROOT, "public", "hero-art.jpg"))
  .resize(WIDTH, HEIGHT, { fit: "cover", position: "attention" })
  .toBuffer();

await sharp(base)
  .composite([{ input: Buffer.from(card), top: 0, left: 0 }])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

const meta = await sharp(OUT).metadata();
console.log("Wrote " + OUT + " (" + meta.width + "x" + meta.height + ")");
