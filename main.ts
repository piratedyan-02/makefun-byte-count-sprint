// Byte Count Sprint: Fastest Node 22 Counter for make.fun (Node 22, stdlib only).
//
// Reads a text from stdin as raw bytes (up to 256 MiB, any byte including NUL
// and newlines) and writes every distinct byte value that occurs, one per line:
// the decimal byte value, a space, then its decimal count, lines sorted by
// ascending byte value. No network, no filesystem beyond stdin/stdout.
//
// Speed: a single read of stdin into one Buffer, one tight counting loop over
// a Uint32Array(256), and one small formatted write. No per-byte allocation,
// no string building over the input, no worker threads or child processes.
import { readFileSync } from "node:fs";

const buf = readFileSync(0);
const counts = new Uint32Array(256);
for (let i = 0; i < buf.length; i++) counts[buf[i]]++;

let out = "";
for (let b = 0; b < 256; b++) {
  if (counts[b] !== 0) out += `${b} ${counts[b]}\n`;
}
process.stdout.write(out);
