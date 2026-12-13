import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(root, "package.json"));
const sharp = require("sharp");

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#E8E6E1"/>
  <rect x="88" y="188" width="72" height="6" fill="#A81824"/>
  <text x="88" y="286" font-family="DejaVu Sans" font-size="78" font-weight="700" fill="#1F1F23">Heytor Victor</text>
  <text x="88" y="352" font-family="DejaVu Sans" font-size="36" fill="#A81824">Engenheiro de Software</text>
  <text x="88" y="404" font-family="DejaVu Sans" font-size="28" fill="#1F1F23">Software Engineer</text>
  <text x="88" y="500" font-family="DejaVu Sans" font-size="22" fill="#4A4A52">heytor.dev</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/og.png");
const meta = await sharp("public/og.png").metadata();
console.log(`${meta.width}x${meta.height} ${meta.size} bytes`);
