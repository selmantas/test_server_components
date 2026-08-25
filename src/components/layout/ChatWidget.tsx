"use client";

import { useState } from "react";
import { MessageSquareIcon } from "@/components/icons";

/** chat-float — node 322:18302. */
export function AppShellChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Canlı destek"
          className="fixed right-6 bottom-[158px] z-50 flex w-[320px] flex-col overflow-hidden rounded-2xl border border-stroke bg-white shadow-[0_18px_40px_rgba(26,40,84,0.18)]"
        >
          <div className="flex items-center justify-between bg-brand px-4 py-3">
            <p className="font-display text-[14px] font-semibold text-brand-strong">Canlı Destek</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Sohbeti kapat"
              className="cursor-pointer rounded-full p-1 text-brand-strong hover:bg-black/10"
            >
              <svg width={16} height={16} viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col gap-2 px-4 py-4">
            <p className="text-[13px] text-muted">
              Merhaba! Sunucunuzla ilgili sorularınızı buradan iletebilirsiniz.
            </p>
            <input
              type="text"
              placeholder="Mesajınızı yazın…"
              className="mt-1 w-full rounded-xl border border-stroke px-3 py-2.5 text-[13px] text-ink outline-none placeholder:text-subtle focus:border-brand-accent"
            />
            <button
              type="button"
              className="mt-1 cursor-pointer rounded-xl bg-brand-accent px-4 py-2.5 font-display text-[13px] font-semibold text-white hover:bg-[#009c80] active:bg-[#008a71]"
            >
              Gönder
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Sohbeti kapat" : "Sohbeti aç"}
        className="chat-shadow fixed right-6 bottom-[90px] z-50 flex size-14 cursor-pointer items-center justify-center rounded-[28px] bg-chat text-black hover:scale-105 hover:bg-brand active:scale-95"
      >
        <MessageSquareIcon size={24} />
      </button>
    </>
  );
}
