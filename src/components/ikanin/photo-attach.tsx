import { useRef, useState } from "react";
import { Camera, Images } from "lucide-react";
import { filesToPhotos, photoLimit } from "@/lib/ikanin/photos";
import { requireScaleMatch } from "@/lib/ikanin/scale-read";
import { PhotoZoom } from "./photo-zoom";

export function PhotoAttach({
  photos,
  onChange,
  required = false,
  hint,
  gallery = false,
  label,
  verify = false,
  verifyPhoto = "",
  onVerify,
}: {
  photos: string[];
  onChange: (photos: string[]) => void;
  required?: boolean;
  hint?: string;
  gallery?: boolean;
  label?: string;
  verify?: boolean;
  verifyPhoto?: string;
  onVerify?: (photo: string) => void;
}) {
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const limit = photoLimit();

  async function addFiles(list: FileList | null, fromGallery = false) {
    if (!list?.length) return;
    setBusy(true);
    setError("");
    try {
      if (!fromGallery && verify && onVerify) {
        const [shot] = await filesToPhotos(list, []);
        if (!shot) return;
        await requireScaleMatch([shot], []);
        onVerify(shot);
      } else {
        onChange(await filesToPhotos(list, photos));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : fromGallery ? "Foto galeri ditolak." : "Foto ditolak. Gunakan kamera.");
    } finally {
      setBusy(false);
      if (cameraRef.current) cameraRef.current.value = "";
      if (galleryRef.current) galleryRef.current.value = "";
    }
  }

  const galleryMax = verify ? Math.max(0, limit - 1) : limit;

  return (
    <div className="photo-attach">
      <div className="field-label">{label || (gallery ? "Dokumentasi" : "Dokumentasi kamera")} {required ? "*" : ""}</div>
      <p className="muted small">
        {verify
          ? `Foto pembeli boleh dari galeri. Foto terakhir wajib dari kamera dan wajib terlihat angkanya.`
          : gallery
            ? `Boleh dari kamera atau galeri. Maksimal ${limit} foto. Sekarang ${photos.length} foto.`
            : `Hanya kamera, bukan galeri. Boleh beberapa foto, maksimal ${limit}. Sekarang ${photos.length} foto.`}
        {hint ? " " + hint : ""}
      </p>
      <div className="photo-actions">
        {verify ? (
          <button className="button" type="button" disabled={busy || photos.length >= galleryMax} onClick={() => galleryRef.current?.click()}>
            <Images /> Dari galeri
          </button>
        ) : null}
        <button
          className="button primary"
          type="button"
          disabled={busy || (!verify && photos.length >= limit)}
          onClick={() => cameraRef.current?.click()}
        >
          <Camera /> {verify ? (verifyPhoto ? "Ulangi kamera" : "Verifikasi kamera") : photos.length ? "Ambil foto lagi" : "Ambil foto kamera"}
        </button>
        {!verify && gallery ? (
          <button className="button" type="button" disabled={busy || photos.length >= limit} onClick={() => galleryRef.current?.click()}>
            <Images /> Dari galeri
          </button>
        ) : null}
      </div>
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={(e) => void addFiles(e.target.files)}
      />
      {gallery || verify ? (
        <input
          ref={galleryRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp"
          multiple
          hidden
          onChange={(e) => void addFiles(e.target.files, true)}
        />
      ) : null}
      {error ? <p className="form-error">{error}</p> : null}
      {photos.length ? (
        <PhotoZoom photos={photos} alt={verify ? "Foto galeri" : "Foto"} className="photo-grid" onRemove={(i) => onChange(photos.filter((_, j) => j !== i))} />
      ) : verify ? (
        <p className="muted small">Belum ada foto galeri. Ini opsional.</p>
      ) : (
        <p className="muted small">{gallery ? "Belum ada foto. Ambil dari kamera atau pilih dari galeri." : `Belum ada foto kamera. Ambil 1–${limit} foto langsung dari kamera.`}</p>
      )}
      {verify ? (
        <div className="photo-verify">
          <div className="field-label">Foto terakhir · verifikasi kamera *</div>
          {verifyPhoto ? (
            <PhotoZoom photos={[verifyPhoto]} alt="Verifikasi kamera" className="photo-grid" onRemove={() => onVerify?.("")} />
          ) : (
            <p className="muted small">Belum ada. Tombol Verifikasi kamera membuka kamera HP, bukan galeri.</p>
          )}
        </div>
      ) : null}
    </div>
  );
}