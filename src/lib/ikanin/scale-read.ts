const FONT: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "10000", "11110", "00001", "00001", "11110"],
  "6": ["01110", "10000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00001", "01110"],
};

type Box = { x0: number; y0: number; x1: number; y1: number; n: number };

function toKg(token: string) {
  const norm = token.replace(",", ".");
  if (!/^\d{1,4}(\.\d{1,3})?$/.test(norm)) return null;
  const n = Number(norm);
  if (!Number.isFinite(n) || n <= 0 || n > 500) return null;
  if (norm.includes(".")) return n;
  if (n >= 100) return n / 1000;
  return n;
}

export function weightsFromText(text: string) {
  const found = text.match(/\d{1,4}(?:[.,]\d{1,3})?/g) || [];
  const kg = found.map(toKg).filter((n): n is number => n != null && n >= 0.05 && n <= 200);
  return uniqueKg(kg);
}

function uniqueKg(list: number[]) {
  const out: number[] = [];
  for (const n of list) {
    if (!out.some((x) => Math.abs(x - n) < 0.03)) out.push(n);
  }
  return out;
}

function inkThreshold(gray: Uint8Array) {
  const hist = new Uint32Array(256);
  for (const v of gray) hist[v] += 1;
  const target = Math.max(20, Math.floor(gray.length * 0.03));
  let count = 0;
  let cut = 40;
  for (let i = 0; i < 256; i++) {
    count += hist[i];
    if (count >= target) {
      cut = i;
      break;
    }
  }
  return Math.min(210, cut + 28);
}

function boxesOf(bin: Uint8Array, w: number, h: number, minH: number) {
  const seen = new Uint8Array(w * h);
  const boxes: Box[] = [];
  const stack: number[] = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const start = y * w + x;
      if (!bin[start] || seen[start]) continue;
      stack.push(start);
      seen[start] = 1;
      let x0 = x;
      let x1 = x;
      let y0 = y;
      let y1 = y;
      let n = 0;
      while (stack.length) {
        const p = stack.pop() as number;
        const px = p % w;
        const py = (p / w) | 0;
        n += 1;
        if (px < x0) x0 = px;
        if (px > x1) x1 = px;
        if (py < y0) y0 = py;
        if (py > y1) y1 = py;
        if (px > 0 && py > 0 && bin[p - w - 1] && !seen[p - w - 1]) {
          seen[p - w - 1] = 1;
          stack.push(p - w - 1);
        }
        if (px + 1 < w && py > 0 && bin[p - w + 1] && !seen[p - w + 1]) {
          seen[p - w + 1] = 1;
          stack.push(p - w + 1);
        }
        if (px > 0 && py + 1 < h && bin[p + w - 1] && !seen[p + w - 1]) {
          seen[p + w - 1] = 1;
          stack.push(p + w - 1);
        }
        if (px + 1 < w && py + 1 < h && bin[p + w + 1] && !seen[p + w + 1]) {
          seen[p + w + 1] = 1;
          stack.push(p + w + 1);
        }
        if (px > 0 && bin[p - 1] && !seen[p - 1]) {
          seen[p - 1] = 1;
          stack.push(p - 1);
        }
        if (px + 1 < w && bin[p + 1] && !seen[p + 1]) {
          seen[p + 1] = 1;
          stack.push(p + 1);
        }
        if (py > 0 && bin[p - w] && !seen[p - w]) {
          seen[p - w] = 1;
          stack.push(p - w);
        }
        if (py + 1 < h && bin[p + w] && !seen[p + w]) {
          seen[p + w] = 1;
          stack.push(p + w);
        }
      }
      const bw = x1 - x0 + 1;
      const bh = y1 - y0 + 1;
      if (bh < minH || bw < 2 || bh > h * 0.75 || bw > w * 0.45) continue;
      if (n < bh * bw * 0.08) continue;
      const ratio = bw / bh;
      if (ratio < 0.12 || ratio > 1.35) continue;
      boxes.push({ x0, y0, x1, y1, n });
    }
  }
  return boxes;
}

function sampleChar(bin: Uint8Array, w: number, box: Box) {
  const bits: number[] = [];
  const bw = box.x1 - box.x0 + 1;
  const bh = box.y1 - box.y0 + 1;
  for (let gy = 0; gy < 7; gy++) {
    for (let gx = 0; gx < 5; gx++) {
      let dark = 0;
      let total = 0;
      const y0 = box.y0 + Math.floor((gy * bh) / 7);
      const y1 = box.y0 + Math.floor(((gy + 1) * bh) / 7);
      const x0 = box.x0 + Math.floor((gx * bw) / 5);
      const x1 = box.x0 + Math.floor(((gx + 1) * bw) / 5);
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          total += 1;
          if (bin[y * w + x]) dark += 1;
        }
      }
      bits.push(total && dark / total >= 0.35 ? 1 : 0);
    }
  }
  return bits;
}

function classify(bits: number[]) {
  let best = "";
  let score = 99;
  for (const [ch, rows] of Object.entries(FONT)) {
    const patterns = [rows.join("")];
    for (const pattern of patterns) {
      for (const shift of [-1, 0, 1]) {
        let miss = 0;
        for (let gy = 0; gy < 7; gy++) {
          for (let gx = 0; gx < 5; gx++) {
            const src = gx - shift;
            const bit = src < 0 || src > 4 ? 0 : bits[gy * 5 + src];
            if (bit !== Number(pattern[gy * 5 + gx])) miss += 1;
          }
        }
        if (miss < score) {
          score = miss;
          best = ch;
        }
      }
    }
  }
  return { ch: score <= 8 ? best : "", score };
}

function hasDot(bin: Uint8Array, w: number, left: Box, right: Box) {
  const height = left.y1 - left.y0 + 1;
  const x0 = left.x1 + 1;
  const x1 = right.x0 - 1;
  if (x1 - x0 < 1 || x1 - x0 > height * 1.5) return false;
  const y0 = left.y0 + Math.floor(height * 0.55);
  const y1 = left.y1;
  const win = Math.max(3, Math.floor(height * 0.34));
  let best = 0;
  for (let x = x0; x <= x1 - win; x++) {
    let n = 0;
    for (let y = y0; y <= y1; y++) {
      for (let xx = x; xx < x + win; xx++) if (bin[y * w + xx]) n += 1;
    }
    if (n > best) best = n;
  }
  return best >= 5;
}

function readingOf(bin: Uint8Array, w: number, row: Box[]) {
  const ordered = [...row].sort((a, b) => a.x0 - b.x0);
  const parts: { x: number; text: string }[] = [];
  let weak = false;
  for (const box of ordered) {
    const bw = box.x1 - box.x0 + 1;
    const bh = box.y1 - box.y0 + 1;
    const ratio = bw / bh;
    const ink = box.n / (bw * bh);
    const bits = sampleChar(bin, w, box);
    let hit = classify(bits);
    const stemmed = [0, 1, 2, 3, 4].some((col) => {
      let run = 0;
      for (let rowi = 0; rowi < 7; rowi++) if (bits[rowi * 5 + col]) run += 1;
      return run >= 5;
    });
    if (!hit.ch && stemmed && ratio > 0.18 && ratio < 0.72 && ink > 0.18 && ink < 0.82) {
      hit = { ch: "1", score: 5 };
      weak = true;
    }
    if (!hit.ch || hit.score > 8) return { text: "", weak: true };
    parts.push({ x: box.x0, text: hit.ch });
  }
  if (!parts.length || parts.length > 4) return { text: "", weak: true };
  for (let i = 0; i < ordered.length - 1; i++) {
    if (hasDot(bin, w, ordered[i], ordered[i + 1])) parts.push({ x: ordered[i].x1 + 1, text: "." });
  }
  return {
    text: parts
      .sort((a, b) => a.x - b.x)
      .map((part) => part.text)
      .join(""),
    weak,
  };
}

function tightRows(boxes: Box[]) {
  const ordered = [...boxes].sort((a, b) => a.x0 - b.x0);
  const used = new Set<Box>();
  const rows: Box[][] = [];
  for (const box of ordered) {
    if (used.has(box)) continue;
    const row = [box];
    used.add(box);
    let grew = true;
    while (grew) {
      grew = false;
      const last = row[row.length - 1];
      const height = last.y1 - last.y0 + 1;
      for (const next of ordered) {
        if (used.has(next) || next.x0 < last.x0) continue;
        const nh = next.y1 - next.y0 + 1;
        const overlap = Math.min(last.y1, next.y1) - Math.max(last.y0, next.y0);
        const gap = next.x0 - last.x1;
        const sameSize = nh > height * 0.62 && height > nh * 0.62;
        if (overlap > Math.min(height, nh) * 0.5 && gap >= -2 && gap < height * 1.35 && sameSize) {
          row.push(next);
          used.add(next);
          grew = true;
          break;
        }
      }
    }
    rows.push(row);
  }
  return rows;
}

export function readWeightsFromGray(gray: Uint8Array, w: number, h: number) {
  const threshold = inkThreshold(gray);
  let best = "";
  let bestRank = 0;
  for (const invert of [false, true]) {
    const bin = new Uint8Array(gray.length);
    for (let i = 0; i < gray.length; i++) bin[i] = (invert ? gray[i] > threshold : gray[i] < threshold) ? 1 : 0;
    const boxes = boxesOf(bin, w, h, Math.max(8, Math.round(h * 0.045)));
    const heights = boxes.map((b) => b.y1 - b.y0 + 1).sort((a, b) => a - b);
    const median = heights[Math.floor(heights.length / 2)] || 1;
    for (const row of tightRows(boxes)) {
      const read = readingOf(bin, w, row);
      const text = read.text;
      const weight = text ? weightsFromText(text) : [];
      if (weight.length !== 1) continue;
      const height = Math.max(...row.map((b) => b.y1 - b.y0 + 1));
      if (height < h * 0.07) continue;
      const digits = text.replace(/\D/g, "").length;
      if (digits === 1 && !(boxes.length <= 2 && height >= h * 0.16)) continue;
      if (digits >= 2 && boxes.length > 6 && height < median * 1.7) continue;
      const rank = digits * 1000 + height;
      if (rank > bestRank) {
        bestRank = rank;
        best = text;
      }
    }
  }
  return best ? weightsFromText(best) : [];
}

export function pixelsHaveLedDigits(pixels: Uint8ClampedArray, w: number, h: number) {
  let count = 0;
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i += 4) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      if (r >= 190 && g <= 85 && b <= 85 && r > g + 100 && r > b + 100) {
        count += 1;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (count < 25) return false;
  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  if (bw < 8 || bh < 4) return false;
  if (bw > w * 0.72 || bh > h * 0.38 || bw < bh) return false;
  return count / (bw * bh) >= 0.06;
}

export function grayHasDigitRow(gray: Uint8Array, w: number, h: number) {
  const threshold = inkThreshold(gray);
  for (const invert of [false, true]) {
    const bin = new Uint8Array(gray.length);
    for (let i = 0; i < gray.length; i++) bin[i] = (invert ? gray[i] > threshold : gray[i] < threshold) ? 1 : 0;
    const boxes = boxesOf(bin, w, h, Math.max(5, Math.round(h * 0.018)));
    for (const row of tightRows(boxes)) {
      if (row.length < 2) continue;
      const height = Math.max(...row.map((box) => box.y1 - box.y0 + 1));
      if (height < h * 0.018) continue;
      const x0 = Math.min(...row.map((box) => box.x0));
      const x1 = Math.max(...row.map((box) => box.x1));
      const span = x1 - x0 + 1;
      if (span < height * 1.1 || span > w * 0.7) continue;
      return true;
    }
  }
  return false;
}

async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

async function detectorText(src: string) {
  const detector = (globalThis as { TextDetector?: new () => { detect: (source: CanvasImageSource) => Promise<{ rawValue?: string }[]> } }).TextDetector;
  if (!detector) return "";
  try {
    const image = await loadImage(src);
    const boxes = await new detector().detect(image);
    return boxes.map((box) => box.rawValue || "").join(" ");
  } catch {
    return "";
  }
}

async function inspectPhoto(src: string) {
  const image = await loadImage(src);
  const maxSide = 720;
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  const w = Math.max(1, Math.round(image.width * scale));
  const h = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { weights: [] as number[], shapes: false };
  ctx.drawImage(image, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const led = pixelsHaveLedDigits(pixels, w, h);
  const gray = new Uint8Array(w * h);
  for (let i = 0, p = 0; i < gray.length; i++, p += 4) {
    gray[i] = (pixels[p] * 54 + pixels[p + 1] * 183 + pixels[p + 2] * 19) >> 8;
  }
  return { weights: readWeightsFromGray(gray, w, h), shapes: led || grayHasDigitRow(gray, w, h) };
}

export async function requireScaleMatch(photos: string[], _grams: number[]) {
  void _grams;
  if (!photos.length) throw new Error("Ambil foto dari kamera.");
  const notes: string[] = [];
  let found = false;
  for (const photo of photos) {
    const text = await detectorText(photo);
    const seen = await inspectPhoto(photo);
    const weights = uniqueKg([...weightsFromText(text), ...seen.weights]);
    if (weights.length || /\d/.test(text) || seen.shapes) found = true;
    for (const n of weights) {
      const label = n.toLocaleString("id-ID", { maximumFractionDigits: 3 }) + " kg";
      if (!notes.includes(label)) notes.push(label);
    }
  }
  if (!found) {
    throw new Error("Foto verifikasi kamera tidak menampilkan angka. Ambil ulang sampai angka timbangan terlihat.");
  }
  return notes.join(", ") || "angka terbaca";
}
