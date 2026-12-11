import * as fs from 'node:fs';

let inputPath: string;
let outputPath: string;
if (process.argv.length > 3) {
  inputPath = process.argv[2];
  outputPath = process.argv[3];
} else {
  const name = fs.readdirSync('/input')[0];
  inputPath = '/input/' + name;
  outputPath = '/output/' + name.slice(0, -3) + '.out';
}

const data = fs.readFileSync(inputPath);
const n = data.length;
let capacity = 1024;
let mask = capacity - 1;
let hashes = new Uint32Array(capacity);
let starts = new Uint32Array(capacity);
let ends = new Uint32Array(capacity);
let counts = new Uint32Array(capacity);
let slots = new Uint32Array(Math.min(n + 1, 1024));
let unique = 0;

function same(slot: number, start: number, end: number): boolean {
  let a = starts[slot];
  let b = ends[slot];
  if (b - a !== end - start) return false;
  while (a < b && data[a] === data[start]) {
    a++;
    start++;
  }
  return a === b;
}

function grow(): void {
  const oldHashes = hashes;
  const oldStarts = starts;
  const oldEnds = ends;
  const oldCounts = counts;
  capacity *= 2;
  mask = capacity - 1;
  hashes = new Uint32Array(capacity);
  starts = new Uint32Array(capacity);
  ends = new Uint32Array(capacity);
  counts = new Uint32Array(capacity);
  let slotAt = 0;
  for (let i = 0; i < oldHashes.length; i++) {
    const h = oldHashes[i];
    if (h === 0) continue;
    let p = h & mask;
    while (hashes[p] !== 0) p = (p + 1) & mask;
    hashes[p] = h;
    starts[p] = oldStarts[i];
    ends[p] = oldEnds[i];
    counts[p] = oldCounts[i];
    slots[slotAt++] = p;
  }
}

let lineStart = 0;
while (lineStart < n) {
  let lf = data.indexOf(10, lineStart);
  const hasLf = lf !== -1;
  let lineEnd = hasLf ? lf : n;
  if (hasLf && lineEnd > lineStart && data[lineEnd - 1] === 13) lineEnd--;
  let comma = data.indexOf(44, lineStart);
  let end = comma >= 0 && comma < lineEnd ? comma : lineEnd;

  let h = 2166136261;
  for (let i = lineStart; i < end; i++) h = Math.imul(h ^ data[i], 16777619);
  h >>>= 0;
  if (h === 0) h = 1;
  let p = h & mask;
  while (hashes[p] !== 0) {
    if (hashes[p] === h && same(p, lineStart, end)) break;
    p = (p + 1) & mask;
  }
  if (hashes[p] === 0) {
    if ((unique + 1) * 10 >= capacity * 7) {
      grow();
      p = h & mask;
      while (hashes[p] !== 0) p = (p + 1) & mask;
    }
    hashes[p] = h;
    starts[p] = lineStart;
    ends[p] = end;
    counts[p] = 1;
    unique++;
    if (unique > slots.length) {
      const next = new Uint32Array(slots.length * 2);
      next.set(slots);
      slots = next;
    }
    slots[unique - 1] = p;
  } else {
    counts[p]++;
  }
  if (!hasLf) break;
  lineStart = lf + 1;
}

function compareSlots(aSlot: number, bSlot: number): number {
  let a = starts[aSlot];
  let b = starts[bSlot];
  const ae = ends[aSlot];
  const be = ends[bSlot];
  while (a < ae && b < be) {
    const d = data[a] - data[b];
    if (d !== 0) return d;
    a++;
    b++;
  }
  return (ae - starts[aSlot]) - (be - starts[bSlot]);
}

const order: number[] = new Array(unique);
for (let i = 0; i < unique; i++) order[i] = slots[i];
order.sort(compareSlots);
const chunks: Buffer[] = new Array(unique * 2);
let outAt = 0;
let outputLength = 0;
for (let i = 0; i < unique; i++) {
  const slot = order[i];
  const value = data.subarray(starts[slot], ends[slot]);
  const suffix = Buffer.from(' ' + counts[slot] + '\n');
  chunks[outAt++] = value;
  chunks[outAt++] = suffix;
  outputLength += value.length + suffix.length;
}
fs.writeFileSync(outputPath, Buffer.concat(chunks, outputLength));
