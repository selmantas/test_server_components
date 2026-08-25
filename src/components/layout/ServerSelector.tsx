"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { useServer } from "@/components/layout/ServerContext";
import { servers } from "@/lib/nav";

/** server-selector-container — node 322:18347. */
export function ServerSelector() {
  const { server, setServer } = useServer();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative flex w-full shrink-0 flex-col gap-1.5">
      <p className="font-display text-[11px] font-semibold text-subtle uppercase">Sunucu Seçin</p>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between rounded-[31px] border bg-white px-3.5 py-2.5 text-left hover:border-brand-accent focus-visible:outline-2 focus-visible:outline-brand-accent ${
          open ? "border-brand-accent" : "border-stroke"
        }`}
      >
        <span className="truncate text-[13px] font-medium text-ink">{server}</span>
        <ChevronDownIcon
          size={14}
          className={`shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute top-[calc(100%+6px)] right-0 left-0 z-40 overflow-hidden rounded-2xl border border-stroke bg-white p-1 shadow-[0_12px_28px_rgba(26,40,84,0.12)]"
        >
          {servers.map((item) => (
            <li key={item}>
              <button
                type="button"
                role="option"
                aria-selected={item === server}
                onClick={() => {
                  setServer(item);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[31px] px-3.5 py-2.5 text-left text-[13px] font-medium hover:bg-hairline ${
                  item === server ? "text-brand-accent" : "text-ink"
                }`}
              >
                <span className="truncate">{item}</span>
                {item === server && <span className="size-1.5 shrink-0 rounded-full bg-brand-accent" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
