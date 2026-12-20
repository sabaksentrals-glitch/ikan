import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Eye, Minus, Plus, X } from "lucide-react";

export function PhotoZoom({
  photos,
  alt = "Foto dokumentasi",
  className = "photo-gallery",
  onRemove,
}: {
  photos: string[];
  alt?: string;
  className?: string;
  onRemove?: (index: number) => void;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (index == null) setScale(1);
  }, [index]);

  useEffect(() => {
    if (index == null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((cur) => (cur == null ? cur : (cur + 1) % photos.length));
      if (e.key === "ArrowLeft") setIndex((cur) => (cur == null ? cur : (cur - 1 + photos.length) % photos.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, photos.length]);

  if (!photos.length) return null;

  return (
    <>
      <div className={className}>
        {photos.map((src, i) => (
          <button className="photo-thumb" type="button" key={i} onClick={() => setIndex(i)} aria-label={"Perbesar " + alt + " " + (i + 1)}>
            <img src={src} alt={alt + " " + (i + 1)} />
            <span className="photo-eye">
              <Eye />
            </span>
            {onRemove ? (
              <span
                className="photo-remove"
                role="button"
                aria-label={"Hapus foto " + (i + 1)}
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(i);
                }}
              >
                <X />
              </span>
            ) : null}
          </button>
        ))}
      </div>
      {index != null && typeof document !== "undefined"
        ? createPortal(
            <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="Perbesar foto">
              <div className="photo-lightbox-bar">
                <strong>
                  {alt} {index + 1}/{photos.length}
                </strong>
                <div className="photo-lightbox-tools">
                  <button type="button" className="button icon-only" aria-label="Perkecil" onClick={() => setScale((n) => Math.max(1, +(n - 0.5).toFixed(1)))}>
                    <Minus />
                  </button>
                  <span>{Math.round(scale * 100)}%</span>
                  <button type="button" className="button icon-only" aria-label="Perbesar" onClick={() => setScale((n) => Math.min(4, +(n + 0.5).toFixed(1)))}>
                    <Plus />
                  </button>
                  <button type="button" className="button icon-only" aria-label="Tutup" onClick={() => setIndex(null)}>
                    <X />
                  </button>
                </div>
              </div>
              <div className="photo-lightbox-stage">
                {photos.length > 1 ? (
                  <button
                    type="button"
                    className="photo-nav prev"
                    aria-label="Foto sebelumnya"
                    onClick={() => {
                      setIndex((index - 1 + photos.length) % photos.length);
                      setScale(1);
                    }}
                  >
                    <ChevronLeft />
                  </button>
                ) : null}
                <img
                  src={photos[index]}
                  alt={alt + " " + (index + 1)}
                  style={{ transform: "scale(" + scale + ")" }}
                  onClick={() => setScale((n) => (n >= 2.5 ? 1 : +(n + 0.5).toFixed(1)))}
                />
                {photos.length > 1 ? (
                  <button
                    type="button"
                    className="photo-nav next"
                    aria-label="Foto berikutnya"
                    onClick={() => {
                      setIndex((index + 1) % photos.length);
                      setScale(1);
                    }}
                  >
                    <ChevronRight />
                  </button>
                ) : null}
              </div>
              <p className="photo-lightbox-hint">Ketuk foto atau tombol + untuk zoom. Geser untuk lihat detail.</p>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
