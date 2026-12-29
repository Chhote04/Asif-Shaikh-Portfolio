
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const folders = ["public/demo", "public/images"];
const extensions = [".png", ".jpg", ".jpeg"];

async function compress(folder) {
  if (!fs.existsSync(folder)) return;

  const files = fs.readdirSync(folder);

  for (const file of files) {
    const input = path.join(folder, file);

    if (!extensions.includes(path.extname(file).toLowerCase())) continue;

    const output = input.replace(/\.(png|jpe?g)$/i, ".webp");

    await sharp(input)
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(output);

    const before = fs.statSync(input).size / 1024;
    const after = fs.statSync(output).size / 1024;

    console.log(
      `${file}: ${before.toFixed(0)} KB → ${after.toFixed(0)} KB`
    );
  }
}

for (const folder of folders) {
  await compress(folder);
}
