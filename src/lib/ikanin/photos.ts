const MAX_EDGE = 560;
const MAX_PHOTOS = 8;

export function photoLimit() {
  return MAX_PHOTOS;
}

export async function compressImage(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Foto tidak bisa dibaca."));
      image.src = url;
    });
    let width = img.naturalWidth || img.width;
    let height = img.naturalHeight || img.height;
    if (!width || !height) throw new Error("Foto tidak valid.");
    if (width > MAX_EDGE || height > MAX_EDGE) {
      const scale = Math.min(MAX_EDGE / width, MAX_EDGE / height);
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Gagal memproses foto.");
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", 0.52);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function filesToPhotos(files: FileList | File[], current: string[]) {
  const next = [...current];
  for (const file of Array.from(files)) {
    if (next.length >= MAX_PHOTOS) break;
    if (!file.type.startsWith("image/")) throw new Error("File bukan foto.");
    next.push(await compressImage(file));
  }
  return next;
}
