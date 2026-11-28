// MMCPLAY1 (our code): read-only reader for an Electron .asar archive. Never writes into the archive.
import fs from 'node:fs';
import path from 'node:path';
export function readAsar(file) {
  const fd = fs.openSync(file, 'r'), b = Buffer.alloc(16); fs.readSync(fd, b, 0, 16, 0);
  const hsize = b.readUInt32LE(4), jlen = b.readUInt32LE(12), hb = Buffer.alloc(jlen); fs.readSync(fd, hb, 0, jlen, 16);
  const head = JSON.parse(hb.toString('utf8')), base = 8 + hsize, files = [];
  (function walk(n, p) { for (const [k, v] of Object.entries(n.files || {})) { const q = p ? p + '/' + k : k; if (v.files) walk(v, q); else files.push({ path: q, size: v.size, offset: v.offset, unpacked: !!v.unpacked }); } })(head, '');
  const read = (e) => { const buf = Buffer.alloc(e.size); fs.readSync(fd, buf, 0, e.size, base + +e.offset); return buf; };
  return { files, read, close: () => fs.closeSync(fd) };
}
export function extract(file, prefix, outdir) {
  const a = readAsar(file); let n = 0;
  for (const e of a.files) {
    if (!e.path.startsWith(prefix) || e.unpacked || e.path.includes('node_modules')) continue;
    const o = path.join(outdir, e.path); fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, a.read(e)); n++;
  }
  a.close(); return n;
}
