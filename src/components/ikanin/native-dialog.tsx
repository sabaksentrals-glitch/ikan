import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useIkanin } from "@/lib/ikanin/store";

export function NativeDialog({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
          onClose();
        }
      }}
    >
      {open ? children : null}
    </dialog>
  );
}

export function ModalHeader({ title, sub }: { title: string; sub?: string }) {
  const closeModal = useIkanin((s) => s.closeModal);
  return (
    <div className="modal-header">
      <div>
        <h2 id="modal-title">{title}</h2>
        {sub ? <p>{sub}</p> : null}
      </div>
      <button className="modal-close" type="button" onClick={closeModal} aria-label="Tutup dialog">
        <X />
      </button>
    </div>
  );
}
