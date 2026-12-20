// @ts-nocheck
const MAX_BYTES = 4_500_000;

function fail(status, error) {
  const err = new Error(error);
  err.status = status;
  err.body = { error };
  return err;
}

export function sniffImage(bytes) {
  if (!bytes || bytes.length < 12) return "";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return "";
}

export function readDataImage(value) {
  const match = String(value || "").match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=\s]+)$/);
  if (!match) throw fail(415, "unsupported_media");
  const bytes = Buffer.from(match[2].replace(/\s/g, ""), "base64");
  const sniffed = sniffImage(bytes);
  if (!sniffed || sniffed !== match[1]) throw fail(415, "unsupported_media");
  if (bytes.length > MAX_BYTES) throw fail(413, "payload_too_large");
  return bytes;
}

export async function toWebp(bytes) {
  const sniffed = sniffImage(bytes);
  if (!sniffed) throw fail(415, "unsupported_media");
  if (bytes.length > MAX_BYTES) throw fail(413, "payload_too_large");
  const sharp = (await import("sharp")).default;
  const image = sharp(bytes, { failOn: "none", limitInputPixels: 40_000_000 });
  const meta = await image.metadata();
  const longest = Math.max(meta.width || 0, meta.height || 0);
  const pipeline = longest > 1600 ? image.resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }) : image;
  return pipeline.webp({ quality: 80 }).toBuffer();
}
