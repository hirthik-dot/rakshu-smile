import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const dirs = [
  path.join(root, "public", "images"),
  path.join(root, "images"),
];

const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const seen = new Set();
const images = [];

for (const dir of dirs) {
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    const ext = path.extname(file).toLowerCase();
    if (!exts.has(ext)) continue;
    const key = file.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const publicPath = dir.includes("public")
      ? `/images/${encodeURIComponent(file)}`
      : `/images/${encodeURIComponent(file)}`;
    images.push(publicPath);
  }
}

images.sort();

const out = `// Auto-generated — do not edit manually
export const RAKSHUU_IMAGES: string[] = ${JSON.stringify(images, null, 2)};

export const PLACEHOLDER = "She's hiding 🙈";

export function getImage(index: number): string {
  if (RAKSHUU_IMAGES.length === 0) return "";
  return RAKSHUU_IMAGES[index % RAKSHUU_IMAGES.length];
}

export function getImageCount(): number {
  return RAKSHUU_IMAGES.length;
}
`;

fs.mkdirSync(path.join(root, "src", "lib"), { recursive: true });
fs.writeFileSync(path.join(root, "src", "lib", "rakshuu-images.ts"), out);
console.log(`✨ Discovered ${images.length} Rakshuu photos`);
