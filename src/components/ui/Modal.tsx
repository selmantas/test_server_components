"use client";

import { useEffect } from "react";

type ModalProps = {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
  tone?: "brand" | "danger";
  children?: React.ReactNode;
};

export function Modal({
  open,
  title,
  description,
  confirmLabel,
  onConfirm,
  onClose,
  tone = "brand",
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(26,40,84,0.35)] px-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-[420px] rounded-2xl border border-hairline bg-white p-6 shadow-[0_24px_60px_rgba(26,40,84,0.25)]"
      >
        <h2 className="font-display text-[18px] font-semibold text-ink">{title}</h2>
        {description && <p className="mt-2 text-[13px] leading-[1.5] text-body">{description}</p>}
        {children && <div className="mt-4">{children}</div>}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[22px] border border-stroke bg-white px-4 py-2.5 font-display text-[13px] font-semibold text-muted hover:bg-hairline"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`cursor-pointer rounded-[22px] px-4 py-2.5 font-display text-[13px] font-semibold text-white ${
              tone === "danger"
                ? "bg-[#ff4c4c] hover:bg-[#e63f3f] active:bg-[#cc3636]"
                : "bg-brand-accent hover:bg-[#009c80] active:bg-[#008a71]"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
