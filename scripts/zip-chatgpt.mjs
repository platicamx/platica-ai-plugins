import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync } from "node:zlib";
import { chatgptFiles, validateChatgpt } from "./validate-chatgpt.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "chatgpt");
const outDir = join(root, "dist");
const outFile = join(outDir, "platic-chatgpt.zip");

validateChatgpt(root);
mkdirSync(outDir, { recursive: true });

// ZIP stored with deflate, no extra dependencies. plugin.json stays at the archive root.
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

const locals = [];
const centrals = [];
let offset = 0;
for (const entry of chatgptFiles) {
  const data = readFileSync(join(source, entry));
  const name = Buffer.from(entry, "utf8");
  const crc = crc32(data);
  const compressed = deflateRawSync(data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0, 6);
  local.writeUInt16LE(8, 8);
  local.writeUInt16LE(0, 10);
  local.writeUInt16LE(0, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(compressed.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(name.length, 26);
  local.writeUInt16LE(0, 28);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(20, 4);
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(0, 8);
  central.writeUInt16LE(8, 10);
  central.writeUInt16LE(0, 12);
  central.writeUInt16LE(0, 14);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(compressed.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(name.length, 28);
  central.writeUInt16LE(0, 30);
  central.writeUInt16LE(0, 32);
  central.writeUInt16LE(0, 34);
  central.writeUInt16LE(0, 36);
  central.writeUInt32LE(0, 38);
  central.writeUInt32LE(offset, 42);
  locals.push(Buffer.concat([local, name, compressed]));
  centrals.push(Buffer.concat([central, name]));
  offset += local.length + name.length + compressed.length;
}
const centralStart = offset;
const centralBuf = Buffer.concat(centrals);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(0, 4);
end.writeUInt16LE(0, 6);
end.writeUInt16LE(chatgptFiles.length, 8);
end.writeUInt16LE(chatgptFiles.length, 10);
end.writeUInt32LE(centralBuf.length, 12);
end.writeUInt32LE(centralStart, 16);
end.writeUInt16LE(0, 20);
writeFileSync(outFile, Buffer.concat([...locals, centralBuf, end]));
console.log(outFile);
