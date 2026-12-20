// Wraps public/icon-48.png into public/favicon.ico (the ICO format accepts a PNG payload).
// Usage: node tools/scripts/icons.mjs && node tools/scripts/favicon-ico.mjs && rm public/icon-48.png
import { readFile, writeFile } from "node:fs/promises";

const png = await readFile("public/icon-48.png");
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(48, 6); // width
header.writeUInt8(48, 7); // height
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18); // offset of the PNG data
await writeFile("public/favicon.ico", Buffer.concat([header, png]));
console.log("public/favicon.ico");
