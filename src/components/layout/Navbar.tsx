"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, Globe02Icon } from "@/components/icons";
import { currencies, headerLinks } from "@/lib/nav";

/** Navbar — node 356:4425. */
export function Navbar() {
  const [currency, setCurrency] = useState(currencies[0]);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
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
    <header className="w-full bg-white">
      {/* Full-bleed like body-split below, so the rail and the content edge line up. */}
      <div className="flex h-20 w-full items-center gap-6 py-8 pr-8 pl-6">
        <div className="flex min-w-px flex-1 items-center gap-10">
          <Link href="/cloud/genel-bakis" aria-label="CloudBT" className="shrink-0 hover:opacity-80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/cloud-bt.svg" alt="CloudBT" width={125} height={23} className="block h-[22.853px] w-[125px]" />
          </Link>
          <nav className="flex shrink-0 items-center gap-10">
            {headerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[16px] text-heading decoration-2 underline-offset-[6px] hover:text-brand-accent hover:underline focus-visible:text-brand-accent focus-visible:underline focus-visible:outline-none active:text-brand-strong"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div ref={menuRef} className="relative -mr-4 flex h-full shrink-0 items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-haspopup="listbox"
            aria-expanded={open}
            className={`flex h-10 shrink-0 items-center justify-center gap-3 rounded-3xl px-4 py-3 hover:bg-hairline focus-visible:outline-2 focus-visible:outline-brand-accent ${
              open ? "bg-hairline" : ""
            }`}
          >
            <Globe02Icon size={20} className="text-heading" />
            <span className="text-[16px] font-medium text-[#525252]">{currency}</span>
            <ChevronDownIcon
              size={14}
              className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </button>

          {open && (
            <ul
              role="listbox"
              className="absolute top-[52px] right-0 z-50 w-[140px] overflow-hidden rounded-2xl border border-stroke bg-white p-1 shadow-[0_12px_28px_rgba(26,40,84,0.12)]"
            >
              {currencies.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={item === currency}
                    onClick={() => {
                      setCurrency(item);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-3xl px-4 py-2.5 text-left text-[14px] font-medium hover:bg-hairline ${
                      item === currency ? "text-brand-accent" : "text-ink"
                    }`}
                  >
                    {item}
                    {item === currency && <span className="size-1.5 rounded-full bg-brand-accent" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
